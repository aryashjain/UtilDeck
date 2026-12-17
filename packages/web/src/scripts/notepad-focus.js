// Focus mode for the notepad: covers the whole screen (browser fullscreen where allowed) and
// shows only the note and its sketch. Esc, or the browser's own exit, leaves focus mode.

const FOCUS_CLASS = 'focus-mode';

export function initFocusMode() {
  const body = document.body;
  const focusBtn = document.getElementById('focusBtn');
  const exitBtn = document.getElementById('focusExit');
  const sketchToggle = document.getElementById('sketchToggle');
  const sketchPanel = document.getElementById('sketchPanel');
  const notepad = document.getElementById('notepad');

  function isFocused() {
    return body.classList.contains(FOCUS_CLASS);
  }

  async function enterFullscreen() {
    try {
      await document.documentElement.requestFullscreen?.();
    } catch {
      // Fullscreen can be blocked (for example inside an iframe). The full-page focus layout still applies.
    }
  }

  async function exitFullscreen() {
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // Already left fullscreen
      }
    }
  }

  function setFocus(on) {
    body.classList.toggle(FOCUS_CLASS, on);
    focusBtn.setAttribute('aria-pressed', String(on));
    focusBtn.textContent = on ? '🎯 Exit focus' : '🎯 Focus mode';
    if (on) {
      enterFullscreen();
      sketchPanel.open = true;
      notepad.focus();
    } else {
      exitFullscreen();
    }
    syncSketchToggle();
    window.dispatchEvent(new Event('resize'));
  }

  function syncSketchToggle() {
    sketchToggle.setAttribute('aria-pressed', String(sketchPanel.open));
    sketchToggle.textContent = sketchPanel.open ? '🎨 Hide sketch' : '🎨 Show sketch';
  }

  focusBtn.addEventListener('click', () => setFocus(!isFocused()));
  exitBtn.addEventListener('click', () => setFocus(false));
  sketchToggle.addEventListener('click', () => {
    sketchPanel.open = !sketchPanel.open;
    syncSketchToggle();
  });
  sketchPanel.addEventListener('toggle', syncSketchToggle);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isFocused()) setFocus(false);
  });

  // The browser exits fullscreen on its own Esc press. Keep our state in step with that.
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && isFocused()) setFocus(false);
  });

  syncSketchToggle();
}
