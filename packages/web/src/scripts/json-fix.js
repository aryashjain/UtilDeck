// Suggests repairs for broken JSON text. The scanner tracks strings, so it never changes characters inside a
// quoted value. Every repair is listed in plain words, and a fix is only offered when JSON.parse accepts the result.

const INVISIBLE = /[ ​-‍⁠﻿]/;
const DOUBLE_QUOTES = new Set(['"', '“', '”']);
const SINGLE_QUOTES = new Set(["'", '‘', '’']);
const WORD_VALUES = { True: 'true', False: 'false', None: 'null', undefined: 'null', NaN: 'null', Infinity: 'null' };

const MESSAGES = {
  bom: 'Removed the byte-order mark at the start of the text',
  invisible: 'Replaced invisible spaces with normal spaces',
  curly: 'Replaced curly quotes used as delimiters with straight double quotes',
  single: 'Changed single-quoted strings to double-quoted strings',
  comment: 'Removed comments (JSON does not allow them)',
  unquotedKey: 'Added quotes around unquoted keys',
  word: 'Changed Python or JavaScript values (True, False, None, undefined, NaN, Infinity) to JSON values',
  newline: 'Escaped line breaks inside strings',
  unclosedString: 'Closed a string that was never ended',
  missingComma: 'Added commas between values that were side by side',
  trailingComma: 'Removed trailing commas before } or ]',
  extraComma: 'Removed commas that had nothing before them',
  mismatched: 'Replaced a closing bracket that did not match its opening bracket',
  extraClose: 'Removed closing brackets that were never opened',
  missingClose: 'Added the closing brackets that were never written',
};

// Where the parser says the problem is, when the browser reports a position
function errorDetails(text, message) {
  const match = /position (\d+)/.exec(message);
  if (!match) return null;
  const position = Number(match[1]);
  const before = text.slice(0, position);
  const line = before.split('\n').length;
  const column = position - before.lastIndexOf('\n');
  const lines = text.split('\n');
  return { position, line, column, snippet: lines[line - 1] ?? '' };
}

function tryParse(text) {
  try {
    JSON.parse(text);
    return { valid: true };
  } catch (err) {
    return { valid: false, message: err.message };
  }
}

export function suggestFix(input) {
  const original = tryParse(input);
  if (original.valid) {
    return { valid: true, alreadyValid: true, fixed: input, changes: [] };
  }

  const counts = {};
  const examples = {};
  // Records each repair and, for the first few of each kind, where it happened and the text involved
  const bump = (key, index, token) => {
    counts[key] = (counts[key] || 0) + 1;
    const list = (examples[key] ||= []);
    if (list.length < 4) {
      const line = text.slice(0, Math.max(0, index)).split('\n').length;
      const shown = String(token ?? '').replace(/\s+/g, ' ').trim().slice(0, 30);
      list.push({ line, token: shown || '(end of text)' });
    }
  };
  const text = input;
  const out = [];
  const stack = [];
  let lastSig = -1; // index in out of the last non-space character emitted

  const lastChar = () => (lastSig >= 0 ? out[lastSig] : '');

  function emit(s) {
    out.push(s);
    if (!/\s/.test(s)) lastSig = out.length - 1;
  }

  // A value is ending (string, number, literal, closing bracket), so a new value needs a comma first
  function needsComma() {
    const c = lastChar();
    return c !== '' && c !== ',' && c !== ':' && c !== '{' && c !== '[';
  }

  function removeTrailingComma() {
    if (lastChar() === ',') {
      out[lastSig] = '';
      lastSig = -1;
      for (let k = out.length - 1; k >= 0; k--) {
        if (out[k] !== '' && !/\s/.test(out[k])) {
          lastSig = k;
          break;
        }
      }
      return true;
    }
    return false;
  }

  function nextSignificant(from) {
    let k = from;
    while (k < text.length && /\s/.test(text[k])) k++;
    return k < text.length ? text[k] : '';
  }

  // Reads a quoted string starting at index i. Returns the JSON text for it and the index after it.
  function readString(i) {
    const opener = text[i];
    const isSingle = SINGLE_QUOTES.has(opener);
    let body = '';
    let k = i + 1;
    let closed = false;
    while (k < text.length) {
      const c = text[k];
      if (c === '\\') {
        const next = text[k + 1] ?? '';
        if (isSingle && next === "'") body += "'";
        else body += c + next;
        k += 2;
        continue;
      }
      const isEnd = isSingle ? SINGLE_QUOTES.has(c) : DOUBLE_QUOTES.has(c);
      if (isEnd) {
        closed = true;
        k++;
        break;
      }
      if (c === '\n' || c === '\r') {
        body += '\\n';
        bump('newline', k, 'line break');
      } else if (c === '"' && isSingle) {
        body += '\\"';
      } else {
        body += c;
      }
      k++;
    }
    if (!closed) bump('unclosedString', i, text.slice(i, i + 30));
    if (isSingle) bump('single', i, text.slice(i, k));
    else if (opener !== '"') bump('curly', i, text.slice(i, k));
    return { json: `"${body}"`, end: k };
  }

  let i = 0;
  while (i < text.length) {
    let c = text[i];

    if (i === 0 && c === '﻿') {
      bump('bom', i, '\uFEFF');
      i++;
      continue;
    }
    if (INVISIBLE.test(c)) {
      bump('invisible', i, c);
      emit(' ');
      i++;
      continue;
    }
    if (/\s/.test(c)) {
      emit(c);
      i++;
      continue;
    }
    if (c === '/' && text[i + 1] === '/') {
      bump('comment', i, text.slice(i, i + 30));
      while (i < text.length && text[i] !== '\n') i++;
      continue;
    }
    if (c === '/' && text[i + 1] === '*') {
      bump('comment', i, text.slice(i, i + 30));
      const close = text.indexOf('*/', i + 2);
      i = close === -1 ? text.length : close + 2;
      continue;
    }

    if (DOUBLE_QUOTES.has(c) || SINGLE_QUOTES.has(c)) {
      const { json, end } = readString(i);
      // A string followed by a colon is a key; a string as a value may need a comma before it
      if (needsComma() && lastChar() !== ':') {
        emit(',');
        bump('missingComma', i, text.slice(i, i + 30));
      }
      emit(json);
      i = end;
      continue;
    }

    if (c === '{' || c === '[') {
      if (needsComma()) {
        emit(',');
        bump('missingComma', i, text.slice(i, i + 30));
      }
      stack.push(c);
      emit(c);
      i++;
      continue;
    }

    if (c === '}' || c === ']') {
      if (removeTrailingComma()) bump('trailingComma', i, text[i] ?? '');
      const opener = stack[stack.length - 1];
      const wanted = c === '}' ? '{' : '[';
      if (!opener) {
        bump('extraClose', i, c);
      } else if (opener === wanted) {
        stack.pop();
        emit(c);
      } else {
        bump('mismatched', i, c);
        stack.pop();
        emit(opener === '{' ? '}' : ']');
      }
      i++;
      continue;
    }

    if (c === ',') {
      const prev = lastChar();
      if (prev === '' || prev === ',' || prev === '{' || prev === '[' || prev === ':') {
        bump('extraComma', i, ',');
      } else {
        emit(',');
      }
      i++;
      continue;
    }

    if (c === ':') {
      emit(':');
      i++;
      continue;
    }

    // Numbers
    if (/[-+.\d]/.test(c)) {
      let k = i;
      while (k < text.length && /[-+.\deE]/.test(text[k])) k++;
      if (needsComma()) {
        emit(',');
        bump('missingComma', i, text.slice(i, i + 30));
      }
      emit(text.slice(i, k));
      i = k;
      continue;
    }

    // Words: unquoted keys, literals, or unknown text (left for the parser to report)
    if (/[A-Za-z_$]/.test(c)) {
      let k = i;
      while (k < text.length && /[\w$]/.test(text[k])) k++;
      const word = text.slice(i, k);
      if (nextSignificant(k) === ':' && !(word in WORD_VALUES) && !['true', 'false', 'null'].includes(word)) {
        if (needsComma()) {
          emit(',');
          bump('missingComma', i, text.slice(i, i + 30));
        }
        emit(`"${word}"`);
        bump('unquotedKey', i, word);
      } else {
        if (needsComma()) {
          emit(',');
          bump('missingComma', i, text.slice(i, i + 30));
        }
        if (word in WORD_VALUES) {
          emit(WORD_VALUES[word]);
          bump('word', i, word);
        } else {
          emit(word);
        }
      }
      i = k;
      continue;
    }

    // Anything else is kept as written; the final check reports it if it is not valid
    emit(c);
    i++;
  }

  // Close an unfinished string is handled in readString. Now close brackets that were left open.
  if (removeTrailingComma()) bump('trailingComma', i, text[i] ?? '');
  while (stack.length) {
    const opener = stack.pop();
    bump('missingClose', text.length, '');
    emit(opener === '{' ? '}' : ']');
  }

  const fixed = out.join('');
  const check = tryParse(fixed);
  const changes = Object.keys(counts).map(key => ({ key, text: MESSAGES[key], count: counts[key], examples: examples[key] }));

  return {
    valid: check.valid,
    alreadyValid: false,
    fixed,
    changes,
    error: original.message,
    details: errorDetails(input, original.message),
    remainingError: check.valid ? null : check.message,
  };
}
