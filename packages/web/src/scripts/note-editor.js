// The notepad as a sequence of blocks: text blocks you type in, and drawing blocks you can sketch
// in, placed at the cursor. Blocks are saved in this browser. The API mimics a textarea
// (value, input event) so stats, export and share keep working on the plain text.

import { initWhiteboard } from './whiteboard.js';

const BLOCKS_KEY = 'toolkit_notepad_blocks';
const LEGACY_KEY = 'toolkit_notepad_content';
const SAVE_DELAY = 300;

export function createNoteEditor(container, options = {}) {
  const placeholder = options.placeholder || 'Start typing. Press Ctrl/⌘+Shift+D (or the Draw button) to sketch here.';
  const events = new EventTarget();
  let blocks = load();
  let saveTimer = null;
  let lastTextarea = null;
  const blockOf = new WeakMap(); // text box -> its block
  const caretOf = new WeakMap(); // text box -> caret position when it last lost focus

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(BLOCKS_KEY));
      if (saved && Array.isArray(saved.blocks) && saved.blocks.length) return saved.blocks;
    } catch {
      // Fall through to the legacy text
    }
    const legacy = localStorage.getItem(LEGACY_KEY);
    return [{ t: 'text', v: legacy || '' }];
  }

  function persist() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(BLOCKS_KEY, JSON.stringify({ v: 2, blocks }));
      } catch {
        // Storage full or disabled. The note still works for this visit.
      }
    }, SAVE_DELAY);
  }

  function changed() {
    persist();
    events.dispatchEvent(new Event('input'));
  }

  function autosize(ta) {
    ta.style.height = 'auto';
    ta.style.height = `${ta.scrollHeight}px`;
  }

  function textValue() {
    return blocks
      .filter(b => b.t === 'text')
      .map(b => b.v)
      .filter(v => v.length)
      .join('\n');
  }

  // Full redraw. Used when blocks are added or removed. Typing does not redraw, so the cursor stays put.
  function render() {
    container.replaceChildren();
    blocks.forEach((block, index) => {
      if (block.t === 'text') {
        const ta = document.createElement('textarea');
        ta.className = 'nb-text';
        ta.spellcheck = true;
        ta.value = block.v;
        blockOf.set(ta, block);
        ta.placeholder = index === 0 ? placeholder : '';
        ta.setAttribute('aria-label', 'Note text');
        ta.addEventListener('input', () => {
          block.v = ta.value;
          autosize(ta);
          changed();
        });
        ta.addEventListener('focus', () => {
          lastTextarea = ta;
        });
        // Remember where the caret was, so the Draw button (which takes focus) inserts there
        ta.addEventListener('blur', () => {
          caretOf.set(ta, ta.selectionStart);
        });
        ta.addEventListener('keydown', e => {
          if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'd') {
            e.preventDefault();
            insertDrawing(ta);
          }
        });
        container.append(ta);
        requestAnimationFrame(() => autosize(ta));
      } else {
        const wrap = document.createElement('div');
        wrap.className = 'nb-draw';
        const head = document.createElement('div');
        head.className = 'nb-draw-head';
        const label = document.createElement('span');
        label.textContent = '🎨 Drawing';
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'nb-draw-remove';
        remove.textContent = 'Remove drawing';
        remove.addEventListener('click', () => removeDrawing(index));
        head.append(label, remove);
        const board = document.createElement('div');
        wrap.append(head, board);
        container.append(wrap);
        initWhiteboard(board, {
          compact: true,
          shapes: block.shapes || [],
          onChange: shapes => {
            block.shapes = shapes;
            changed();
          },
        });
      }
    });
  }

  // Splits the text block at the cursor and puts a drawing between the two halves
  function insertDrawing(ta) {
    const target = blockOf.get(ta);
    if (!target) return;

    const cut = document.activeElement === ta ? ta.selectionStart : (caretOf.get(ta) ?? target.v.length);
    const before = target.v.slice(0, cut);
    const after = target.v.slice(cut);
    const at = blocks.indexOf(target);
    blocks.splice(at, 1, { t: 'text', v: before }, { t: 'draw', shapes: [] }, { t: 'text', v: after });
    changed();
    render();
    // Put the cursor in the text that follows the drawing
    const next = container.querySelectorAll('textarea.nb-text')[textIndexOf(at + 2)];
    next?.focus();
  }

  function textIndexOf(blockIndex) {
    return blocks.slice(0, blockIndex).filter(b => b.t === 'text').length;
  }

  // Removes a drawing and joins the text on either side, so the note stays one flow
  function removeDrawing(index) {
    const block = blocks[index];
    if (!block || block.t !== 'draw') return;
    if (block.shapes?.length && !window.confirm('Remove this drawing?')) return;
    const before = blocks[index - 1];
    const after = blocks[index + 1];
    if (before?.t === 'text' && after?.t === 'text') {
      const joined = before.v && after.v ? `${before.v}\n${after.v}` : before.v + after.v;
      blocks.splice(index - 1, 3, { t: 'text', v: joined });
    } else {
      blocks.splice(index, 1);
    }
    if (!blocks.some(b => b.t === 'text')) blocks.push({ t: 'text', v: '' });
    changed();
    render();
  }

  // Inserts a drawing at the cursor of the last text box used, or at the end
  function insertDrawingAtCursor() {
    const boxes = [...container.querySelectorAll('textarea.nb-text')];
    const ta = lastTextarea && container.contains(lastTextarea) ? lastTextarea : boxes[boxes.length - 1];
    if (ta) insertDrawing(ta);
  }

  render();

  return {
    get value() {
      return textValue();
    },
    // True when there is no text and no drawing content
    get isEmpty() {
      return blocks.every(b => (b.t === 'draw' ? !b.shapes?.length : !b.v.trim()));
    },
    set value(text) {
      blocks = [{ t: 'text', v: text || '' }];
      changed();
      render();
    },
    insertDrawing: insertDrawingAtCursor,
    focus() {
      container.querySelector('textarea.nb-text')?.focus();
    },
    addEventListener(type, fn) {
      events.addEventListener(type, fn);
    },
  };
}
