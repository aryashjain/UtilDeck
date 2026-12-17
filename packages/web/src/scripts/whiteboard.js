// A small Excalidraw-style whiteboard: pen, shapes, inline text, dev icons, eraser,
// undo/redo and PNG export. Shapes are plain objects, so undo, redo and saving stay simple.

import { ICON_GROUPS, getIcon } from './dev-icons.js';

const STORAGE_KEY = 'toolkit_whiteboard_v1';
const MAX_HISTORY = 100;
const ICON_SIZE = 64;
const LINE_HEIGHT = 1.25;
const PALETTE = [
  { id: 'ink', label: 'Ink (follows theme)' },
  { id: '#e03131', label: 'Red' },
  { id: '#2f9e44', label: 'Green' },
  { id: '#1971c2', label: 'Blue' },
  { id: '#f08c00', label: 'Orange' },
  { id: '#6741d9', label: 'Purple' },
];
const TOOLS = [
  { id: 'pen', label: '✏️', title: 'Pen (freehand)' },
  { id: 'line', label: '╱', title: 'Line' },
  { id: 'arrow', label: '➚', title: 'Arrow' },
  { id: 'rect', label: '▭', title: 'Rectangle' },
  { id: 'ellipse', label: '◯', title: 'Ellipse' },
  { id: 'diamond', label: '◇', title: 'Diamond' },
  { id: 'text', label: 'T', title: 'Text (click the board and type)' },
  { id: 'eraser', label: '⌫', title: 'Eraser' },
];
const WIDTHS = [2, 4, 8];

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  children.forEach(c => node.append(c));
  return node;
}

function isDark() {
  return document.documentElement.classList.contains('dark-mode');
}

function resolveColor(color) {
  if (color === 'ink') return isDark() ? '#f5f5f5' : '#1a1a1a';
  return color;
}

function textSizeFor(width) {
  return 16 + width * 3;
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  let t = len2 ? ((px - x1) * dx + (py - y1) * dy) / len2 : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function bounds(shape) {
  const xs = shape.pts.map(p => p.x);
  const ys = shape.pts.map(p => p.y);
  return { minX: Math.min(...xs), minY: Math.min(...ys), maxX: Math.max(...xs), maxY: Math.max(...ys) };
}

// Size of a text block in canvas pixels
function textBox(ctx, shape) {
  ctx.save();
  ctx.font = `${shape.size}px system-ui, sans-serif`;
  const lines = shape.text.split('\n');
  const w = Math.max(...lines.map(l => ctx.measureText(l).width));
  ctx.restore();
  return { w, h: lines.length * shape.size * LINE_HEIGHT };
}

// Eraser: is the point on or near this shape?
function hitTest(shape, x, y, ctx) {
  const tol = 8 + shape.width;
  switch (shape.tool) {
    case 'pen': {
      if (shape.pts.length === 1) return Math.hypot(x - shape.pts[0].x, y - shape.pts[0].y) < tol;
      for (let i = 1; i < shape.pts.length; i++) {
        const a = shape.pts[i - 1];
        const b = shape.pts[i];
        if (distToSegment(x, y, a.x, a.y, b.x, b.y) < tol) return true;
      }
      return false;
    }
    case 'line':
    case 'arrow': {
      const [a, b] = shape.pts;
      return distToSegment(x, y, a.x, a.y, b.x, b.y) < tol;
    }
    case 'text': {
      const [p] = shape.pts;
      const { w, h } = textBox(ctx, shape);
      return x >= p.x - tol && x <= p.x + w + tol && y >= p.y - tol && y <= p.y + h + tol;
    }
    case 'icon': {
      const [p] = shape.pts;
      return x >= p.x - tol && x <= p.x + ICON_SIZE + tol && y >= p.y - tol && y <= p.y + ICON_SIZE + 22 + tol;
    }
    default: {
      const b = bounds(shape);
      return x >= b.minX - tol && x <= b.maxX + tol && y >= b.minY - tol && y <= b.maxY + tol;
    }
  }
}

// Icons are loaded once and cached. Redraw when an image arrives.
const imageCache = new Map();

function iconEntry(id, onLoad) {
  let entry = imageCache.get(id);
  if (entry) return entry;
  const icon = getIcon(id);
  entry = { img: new Image(), ok: false, failed: false };
  if (icon && !icon.src.startsWith('data:')) entry.img.crossOrigin = 'anonymous';
  entry.img.onload = () => {
    entry.ok = true;
    onLoad();
  };
  entry.img.onerror = () => {
    entry.failed = true;
    onLoad();
  };
  entry.img.src = icon ? icon.src : '';
  imageCache.set(id, entry);
  return entry;
}

function drawShape(ctx, shape, onImageLoad) {
  ctx.save();
  const stroke = resolveColor(shape.color);
  ctx.strokeStyle = stroke;
  ctx.fillStyle = stroke;
  ctx.lineWidth = shape.width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const [a, b] = shape.pts;

  switch (shape.tool) {
    case 'pen': {
      ctx.beginPath();
      ctx.moveTo(shape.pts[0].x, shape.pts[0].y);
      for (let i = 1; i < shape.pts.length; i++) ctx.lineTo(shape.pts[i].x, shape.pts[i].y);
      if (shape.pts.length === 1) ctx.lineTo(shape.pts[0].x + 0.1, shape.pts[0].y + 0.1);
      ctx.stroke();
      break;
    }
    case 'line': {
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      break;
    }
    case 'arrow': {
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      const angle = Math.atan2(b.y - a.y, b.x - a.x);
      const head = 12 + shape.width * 2;
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x - head * Math.cos(angle - Math.PI / 6), b.y - head * Math.sin(angle - Math.PI / 6));
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x - head * Math.cos(angle + Math.PI / 6), b.y - head * Math.sin(angle + Math.PI / 6));
      ctx.stroke();
      break;
    }
    case 'rect': {
      const bb = bounds(shape);
      ctx.strokeRect(bb.minX, bb.minY, bb.maxX - bb.minX, bb.maxY - bb.minY);
      break;
    }
    case 'ellipse': {
      const bb = bounds(shape);
      const rx = (bb.maxX - bb.minX) / 2;
      const ry = (bb.maxY - bb.minY) / 2;
      ctx.beginPath();
      ctx.ellipse(bb.minX + rx, bb.minY + ry, Math.max(rx, 0.1), Math.max(ry, 0.1), 0, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case 'diamond': {
      const bb = bounds(shape);
      const cx = (bb.minX + bb.maxX) / 2;
      const cy = (bb.minY + bb.maxY) / 2;
      ctx.beginPath();
      ctx.moveTo(cx, bb.minY);
      ctx.lineTo(bb.maxX, cy);
      ctx.lineTo(cx, bb.maxY);
      ctx.lineTo(bb.minX, cy);
      ctx.closePath();
      ctx.stroke();
      break;
    }
    case 'text': {
      ctx.font = `${shape.size}px system-ui, sans-serif`;
      ctx.textBaseline = 'top';
      shape.text.split('\n').forEach((line, i) => {
        ctx.fillText(line, a.x, a.y + i * shape.size * LINE_HEIGHT);
      });
      break;
    }
    case 'icon': {
      const entry = iconEntry(shape.iconId, onImageLoad);
      if (entry.ok) {
        ctx.drawImage(entry.img, a.x, a.y, ICON_SIZE, ICON_SIZE);
      } else {
        // Placeholder while the logo loads, or if it could not be loaded
        ctx.strokeStyle = resolveColor('ink');
        ctx.lineWidth = 2;
        ctx.strokeRect(a.x, a.y, ICON_SIZE, ICON_SIZE);
      }
      const label = getIcon(shape.iconId)?.label || shape.iconId;
      ctx.font = '13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = resolveColor('ink');
      ctx.fillText(label, a.x + ICON_SIZE / 2, a.y + ICON_SIZE + 4);
      break;
    }
    default:
      break;
  }
  ctx.restore();
}

function drawGrid(ctx, width, height) {
  ctx.save();
  ctx.fillStyle = isDark() ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
  for (let x = 24; x < width; x += 24) {
    for (let y = 24; y < height; y += 24) {
      ctx.fillRect(x, y, 1.5, 1.5);
    }
  }
  ctx.restore();
}

export function initWhiteboard(root) {
  root.classList.add('wb');
  const toolbar = el('div', { class: 'wb-toolbar' });
  const toolRow = el('div', { class: 'wb-group', role: 'group', 'aria-label': 'Tools' });
  const colorRow = el('div', { class: 'wb-group', role: 'group', 'aria-label': 'Colour' });
  const widthRow = el('div', { class: 'wb-group', role: 'group', 'aria-label': 'Stroke width' });
  const actionRow = el('div', { class: 'wb-group', role: 'group', 'aria-label': 'Actions' });
  toolbar.append(toolRow, colorRow, widthRow, actionRow);

  const iconPanel = el('div', { class: 'wb-icons', hidden: '' });
  const status = el('p', { class: 'wb-hint', 'aria-live': 'polite' });
  const wrap = el('div', { class: 'wb-canvas-wrap' });
  const canvas = el('canvas', { class: 'wb-canvas', role: 'img', 'aria-label': 'Drawing board. Use the tools above to draw.' });
  wrap.append(canvas);
  root.append(toolbar, iconPanel, wrap, status);

  const ctx = canvas.getContext('2d');
  let shapes = [];
  let undoStack = [];
  let redoStack = [];
  let tool = 'pen';
  let color = 'ink';
  let width = 4;
  let draft = null;
  let pendingIcon = null;
  let editor = null;
  let cssW = 0;
  let cssH = 0;

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) shapes = saved;
  } catch {
    shapes = [];
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(shapes));
    } catch {
      // Storage full or disabled. The drawing still works for this visit.
    }
  }

  function commit(next) {
    undoStack.push(shapes);
    if (undoStack.length > MAX_HISTORY) undoStack.shift();
    redoStack = [];
    shapes = next;
    save();
    updateButtons();
    redraw();
  }

  function redraw() {
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);
    ctx.fillStyle = getComputedStyle(root).getPropertyValue('--bg-primary').trim() || '#ffffff';
    ctx.fillRect(0, 0, cssW, cssH);
    drawGrid(ctx, cssW, cssH);
    shapes.forEach(s => drawShape(ctx, s, redraw));
    if (draft) drawShape(ctx, draft, redraw);
  }

  function resize() {
    const rect = wrap.getBoundingClientRect();
    cssW = Math.max(300, Math.floor(rect.width));
    cssH = Math.max(300, Math.floor(rect.height));
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(cssW * dpr);
    canvas.height = Math.floor(cssH * dpr);
    canvas.style.width = `${cssW}px`;
    canvas.style.height = `${cssH}px`;
    redraw();
    positionEditor();
  }

  function pos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function erase(p) {
    const hit = shapes.filter(s => hitTest(s, p.x, p.y, ctx));
    if (!hit.length) return;
    commit(shapes.filter(s => !hit.includes(s)));
  }

  // ---------- Inline text editor: type straight onto the board ----------
  function positionEditor() {
    if (!editor) return;
    editor.el.style.left = `${canvas.offsetLeft + editor.p.x}px`;
    editor.el.style.top = `${canvas.offsetTop + editor.p.y}px`;
  }

  function autosize() {
    const { el: ta, size } = editor;
    const lines = ta.value.split('\n');
    ta.rows = lines.length;
    const longest = Math.max(...lines.map(l => l.length));
    ta.style.width = `${Math.max(60, longest * size * 0.62 + 16)}px`;
  }

  function closeEditor(keep) {
    if (!editor) return;
    const current = editor;
    editor = null; // clear first, so the blur fired by removal does nothing
    const text = current.el.value.replace(/\s+$/, '');
    current.el.remove();
    if (keep && text.trim()) {
      commit([...shapes, { tool: 'text', color: current.color, width: current.width, size: current.size, pts: [current.p], text }]);
    }
  }

  function openEditor(p) {
    closeEditor(true);
    const size = textSizeFor(width);
    const ta = el('textarea', {
      class: 'wb-text-input',
      rows: '1',
      spellcheck: 'false',
      'aria-label': 'Text to add to the board',
    });
    ta.style.fontSize = `${size}px`;
    ta.style.lineHeight = String(LINE_HEIGHT);
    ta.style.color = resolveColor(color);
    wrap.append(ta);
    editor = { el: ta, p, size, color, width };
    positionEditor();
    autosize();
    ta.addEventListener('input', autosize);
    ta.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeEditor(true);
      }
    });
    ta.addEventListener('blur', () => closeEditor(true));
    requestAnimationFrame(() => ta.focus());
  }

  // ---------- Pointer handling ----------
  let pointerId = null;
  let erasing = false;

  canvas.addEventListener('pointerdown', e => {
    e.preventDefault(); // keep focus where it is, so an open text box commits on its own blur
    if (pointerId !== null) return;
    const p = pos(e);

    if (tool === 'text') {
      if (editor) closeEditor(true);
      openEditor(p);
      return;
    }
    if (pendingIcon) {
      // Centre the icon on the click
      commit([...shapes, { tool: 'icon', iconId: pendingIcon, color, width, pts: [{ x: p.x - ICON_SIZE / 2, y: p.y - ICON_SIZE / 2 }] }]);
      return;
    }
    if (editor) closeEditor(true);

    pointerId = e.pointerId;
    canvas.setPointerCapture(e.pointerId);
    if (tool === 'eraser') {
      erasing = true;
      erase(p);
      return;
    }
    draft = { tool, color, width, pts: [p] };
  });

  canvas.addEventListener('pointermove', e => {
    if (e.pointerId !== pointerId) return;
    const p = pos(e);
    if (erasing) {
      erase(p);
      return;
    }
    if (!draft) return;
    if (draft.tool === 'pen') draft.pts.push(p);
    else draft.pts = [draft.pts[0], p];
    redraw();
  });

  function endPointer(e) {
    if (e.pointerId !== pointerId) return;
    pointerId = null;
    erasing = false;
    if (draft) {
      const finished = draft;
      draft = null;
      const tooSmall = finished.tool !== 'pen' && finished.pts.length === 2 &&
        Math.hypot(finished.pts[1].x - finished.pts[0].x, finished.pts[1].y - finished.pts[0].y) < 2;
      if (!tooSmall) commit([...shapes, finished]);
      else redraw();
    }
  }
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);

  // ---------- Toolbar ----------
  function button(label, title, onClick, extra = '') {
    return el('button', {
      type: 'button',
      class: `wb-btn ${extra}`.trim(),
      title,
      'aria-label': title,
      onclick: onClick,
    }, [document.createTextNode(label)]);
  }

  function setStatus() {
    if (pendingIcon) {
      status.textContent = `Click the board to place ${getIcon(pendingIcon)?.label}. Press Esc to stop.`;
    } else if (tool === 'text') {
      status.textContent = 'Click the board and type. Press Esc or click away to finish.';
    } else {
      status.textContent = 'Tip: Ctrl/⌘+Z undoes, Ctrl/⌘+Shift+Z redoes. Your drawing is saved in this browser.';
    }
  }

  function renderToolbar() {
    toolRow.replaceChildren(...TOOLS.map(t => {
      const active = !pendingIcon && tool === t.id;
      const b = button(t.label, t.title, () => {
        pendingIcon = null;
        tool = t.id;
        renderToolbar();
      }, active ? 'is-active' : '');
      b.setAttribute('aria-pressed', String(active));
      return b;
    }));
    colorRow.replaceChildren(...PALETTE.map(p => {
      const sw = el('button', {
        type: 'button',
        class: `wb-swatch ${color === p.id ? 'is-active' : ''}`,
        title: p.label,
        'aria-label': p.label,
        'aria-pressed': String(color === p.id),
        onclick: () => {
          color = p.id;
          renderToolbar();
        },
      });
      sw.style.background = p.id === 'ink' ? (isDark() ? '#f5f5f5' : '#1a1a1a') : p.id;
      return sw;
    }));
    widthRow.replaceChildren(...WIDTHS.map(w => {
      const b = button(`${w}px`, `Stroke ${w}px`, () => {
        width = w;
        renderToolbar();
      }, width === w ? 'is-active' : '');
      b.setAttribute('aria-pressed', String(width === w));
      return b;
    }));
    iconsBtn.classList.toggle('is-active', !iconPanel.hidden);
    iconsBtn.setAttribute('aria-pressed', String(!iconPanel.hidden));
    updateButtons();
    setStatus();
  }

  function buildIconPanel() {
    iconPanel.replaceChildren(...ICON_GROUPS.map(group => {
      const section = el('div', { class: 'wb-icon-group' });
      section.append(el('h4', { class: 'wb-icon-title', text: group.name }));
      const grid = el('div', { class: 'wb-icon-grid' });
      group.icons.forEach(icon => {
        const b = el('button', {
          type: 'button',
          class: `wb-icon-btn ${pendingIcon === icon.id ? 'is-active' : ''}`,
          title: `Place ${icon.label}`,
          'aria-label': `Place ${icon.label}`,
          onclick: () => {
            pendingIcon = icon.id;
            tool = 'icon';
            buildIconPanel();
            renderToolbar();
          },
        });
        const img = el('img', { src: icon.src, alt: '', width: '32', height: '32', loading: 'lazy' });
        b.append(img, el('span', { text: icon.label }));
        grid.append(b);
      });
      section.append(grid);
      return section;
    }));
  }

  const iconsBtn = button('🧩 Dev icons', 'Show dev icons (databases, queues, Redis, Kafka and more)', () => {
    iconPanel.hidden = !iconPanel.hidden;
    if (!iconPanel.hidden) buildIconPanel();
    renderToolbar();
  }, '');

  const undoBtn = button('↶ Undo', 'Undo (Ctrl/⌘+Z)', () => undo(), '');
  const redoBtn = button('↷ Redo', 'Redo (Ctrl/⌘+Shift+Z)', () => redo(), '');
  const clearBtn = button('Clear', 'Clear the board', () => {
    if (shapes.length && window.confirm('Clear the whole drawing?')) commit([]);
  }, '');
  const exportBtn = button('Export PNG', 'Download as PNG', () => exportPng(), '');
  actionRow.append(iconsBtn, undoBtn, redoBtn, clearBtn, exportBtn);

  function updateButtons() {
    undoBtn.disabled = undoStack.length === 0;
    redoBtn.disabled = redoStack.length === 0;
  }

  function undo() {
    closeEditor(true);
    if (!undoStack.length) return;
    redoStack.push(shapes);
    shapes = undoStack.pop();
    save();
    updateButtons();
    redraw();
  }

  function redo() {
    closeEditor(true);
    if (!redoStack.length) return;
    undoStack.push(shapes);
    shapes = redoStack.pop();
    save();
    updateButtons();
    redraw();
  }

  function exportPng() {
    closeEditor(true);
    const scale = 2;
    const off = document.createElement('canvas');
    off.width = cssW * scale;
    off.height = cssH * scale;
    const octx = off.getContext('2d');
    octx.scale(scale, scale);
    octx.fillStyle = isDark() ? '#0a0a0a' : '#ffffff';
    octx.fillRect(0, 0, cssW, cssH);
    shapes.forEach(s => drawShape(octx, s, () => {}));
    try {
      const link = document.createElement('a');
      link.download = 'drawing.png';
      link.href = off.toDataURL('image/png');
      link.click();
    } catch {
      window.alert('Export failed: a logo could not be loaded for the image. Try again in a moment.');
    }
  }

  // ---------- Keyboard ----------
  document.addEventListener('keydown', e => {
    if (!root.offsetParent) return;
    if (e.target.matches?.('input, textarea, [contenteditable]')) return;
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      if (e.shiftKey) redo();
      else undo();
    } else if (e.key === 'Escape' && pendingIcon) {
      pendingIcon = null;
      tool = 'pen';
      buildIconPanel();
      renderToolbar();
    }
  });

  new ResizeObserver(resize).observe(wrap);
  // Ink colour and grid depend on the theme, so redraw whenever the dark-mode class changes
  new MutationObserver(() => {
    renderToolbar();
    redraw();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

  renderToolbar();
  resize();

  return { redraw };
}
