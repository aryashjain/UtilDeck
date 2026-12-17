// Focus mode for the notepad: covers the whole screen (browser fullscreen where allowed) and
// shows only the note, with its drawings inline. Esc, or the browser's own exit, leaves focus mode.

const FOCUS_CLASS = 'focus-mode';

export function initFocusMode() {
  const body = document.body;
  const focusBtn = document.getElementById('focusBtn');
  const exitBtn = document.getElementById('focusExit');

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
      document.querySelector('.nb-text')?.focus();
    } else {
      exitFullscreen();
    }
    window.dispatchEvent(new Event('resize'));
  }

  focusBtn.addEventListener('click', () => setFocus(!isFocused()));
  exitBtn.addEventListener('click', () => setFocus(false));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isFocused()) setFocus(false);
  });

  // The browser exits fullscreen on its own Esc press. Keep our state in step with that.
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && isFocused()) setFocus(false);
  });
}
