// JSON comparison: which values differ (by path) and which lines of the formatted JSON differ.

const isPlainObject = v => v !== null && typeof v === 'object' && !Array.isArray(v);

// Readable path for a key: $.user.name, $.items[2], $["first name"]
function childPath(path, key) {
  return /^[A-Za-z_$][\w$]*$/.test(key) ? `${path}.${key}` : `${path}[${JSON.stringify(key)}]`;
}

// Walks both values and returns every place they differ.
// Each difference has a path, a kind (added, removed or changed), and the two sub-values.
export function diffJson(left, right, path = '$', out = []) {
  if (isPlainObject(left) && isPlainObject(right)) {
    const keys = [...new Set([...Object.keys(left), ...Object.keys(right)])].sort();
    for (const key of keys) {
      const p = childPath(path, key);
      if (!(key in right)) out.push({ path: p, kind: 'removed', left: left[key], right: undefined });
      else if (!(key in left)) out.push({ path: p, kind: 'added', left: undefined, right: right[key] });
      else diffJson(left[key], right[key], p, out);
    }
    return out;
  }

  if (Array.isArray(left) && Array.isArray(right)) {
    const length = Math.max(left.length, right.length);
    for (let i = 0; i < length; i++) {
      const p = `${path}[${i}]`;
      if (i >= right.length) out.push({ path: p, kind: 'removed', left: left[i], right: undefined });
      else if (i >= left.length) out.push({ path: p, kind: 'added', left: undefined, right: right[i] });
      else diffJson(left[i], right[i], p, out);
    }
    return out;
  }

  // Different types (object vs array vs number, etc.) or different primitive values
  if (JSON.stringify(left) !== JSON.stringify(right)) {
    out.push({ path, kind: 'changed', left, right });
  }
  return out;
}

// Canonical text for line comparison: keys sorted, two-space indent, so key order never causes a false difference
export function canonicalLines(value) {
  const sortKeys = v => {
    if (Array.isArray(v)) return v.map(sortKeys);
    if (isPlainObject(v)) return Object.fromEntries(Object.keys(v).sort().map(k => [k, sortKeys(v[k])]));
    return v;
  };
  return JSON.stringify(sortKeys(value), null, 2).split('\n');
}

// Line diff using longest common subsequence. Returns ops: { type: 'same' | 'added' | 'removed', text }
export function lineDiff(a, b) {
  const n = a.length, m = b.length;
  const table = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      table[i][j] = a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const ops = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { ops.push({ type: 'same', text: a[i] }); i++; j++; }
    else if (table[i + 1][j] >= table[i][j + 1]) { ops.push({ type: 'removed', text: a[i] }); i++; }
    else { ops.push({ type: 'added', text: b[j] }); j++; }
  }
  while (i < n) ops.push({ type: 'removed', text: a[i++] });
  while (j < m) ops.push({ type: 'added', text: b[j++] });
  return ops;
}

// Characters that look like spaces or quotes but are not valid JSON. Found outside strings they break parsing.
const INVISIBLE = /[\u00A0\u200B-\u200D\u2060\uFEFF]/;
const SMART_QUOTE = /[\u201C\u201D\u2018\u2019]/;

// Points at the likely cause of an invalid JSON text: a colon with no value after it. Only offered when the
// parser reports a closing brace or bracket where a value should be, so unrelated errors get no misleading hint.
// Returns { line, snippet, hint } or null when nothing obvious is found.
export function locateError(text, message = '') {
  if (!/Unexpected token '[}\]]'/.test(message)) return null;
  const match = /:\s*(?=[,}\]])/.exec(text);
  if (!match) return null;
  const line = text.slice(0, match.index).split('\n').length;
  const snippet = text.split('\n')[line - 1].trim();
  return { line, snippet, hint: 'A value is missing after this colon.' };
}

// Parses JSON text. A leading byte-order mark is ignored: files and some copy-paste sources add one.
// Returns { value } or { error, message, line?, snippet?, hint? }. 'error' is the parser's own message;
// 'message' adds a plain explanation when an invisible or smart-quote character is the likely cause.
export function parseJsonText(text) {
  const clean = text.replace(/^\uFEFF/, '');
  try {
    return { value: JSON.parse(clean) };
  } catch (err) {
    let message = err.message;
    const bad = INVISIBLE.exec(clean);
    if (bad) {
      const code = bad[0].charCodeAt(0).toString(16).toUpperCase().padStart(4, '0');
      message += ` (the text contains an invisible character U+${code}; remove it if it is not inside a string)`;
    } else if (SMART_QUOTE.test(clean)) {
      message += ' (the text contains curly quotes; JSON needs straight double quotes)';
    }
    return { error: err.message, message, ...(locateError(clean, err.message) || {}) };
  }
}

// Parses both texts. Returns { left, right } values, or { error, side, line, snippet, hint } if either is not valid JSON.
export function parsePair(leftText, rightText) {
  const l = parseJsonText(leftText);
  if (l.error !== undefined) return { ...l, side: 'left', error: l.message };
  const r = parseJsonText(rightText);
  if (r.error !== undefined) return { ...r, side: 'right', error: r.message };
  return { left: l.value, right: r.value };
}

// Counts of each kind of difference, for the summary
export function summarize(diffs) {
  const counts = { added: 0, removed: 0, changed: 0 };
  for (const d of diffs) counts[d.kind] += 1;
  return { ...counts, total: diffs.length };
}

// Plain text report ready to paste into a message or ticket
export function formatReport(diffs) {
  if (diffs.length === 0) return 'JSON Compare: the two documents are identical.';
  const s = summarize(diffs);
  const lines = [
    'JSON Compare report',
    `Total differences: ${s.total}`,
    `Added: ${s.added}`,
    `Removed: ${s.removed}`,
    `Modified: ${s.changed}`,
    '',
    ...diffs.map(d => {
      if (d.kind === 'added') return `+ ${d.path} = ${JSON.stringify(d.right)}`;
      if (d.kind === 'removed') return `- ${d.path} (was ${JSON.stringify(d.left)})`;
      return `~ ${d.path}: ${JSON.stringify(d.left)} -> ${JSON.stringify(d.right)}`;
    }),
  ];
  return lines.join('\n');
}
