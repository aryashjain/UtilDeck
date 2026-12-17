// Focus mode for the notepad: hides the site chrome and the extra tabs, widens the page,
// and leaves only the notepad (or the drawing board) on screen. Esc exits.

const FOCUS_CLASS = 'focus-mode';

export function initFocusMode() {
  const body = document.body;
  const focusBtn = document.getElementById('focusBtn');
  const exitBtn = document.getElementById('focusExit');
  const focusTabs = document.querySelectorAll('[data-focus-tab]');
  const notepad = document.getElementById('notepad');

  function isFocused() {
    return body.classList.contains(FOCUS_CLASS);
  }

  function setFocus(on) {
    body.classList.toggle(FOCUS_CLASS, on);
    focusBtn.setAttribute('aria-pressed', String(on));
    focusBtn.textContent = on ? '🎯 Exit focus' : '🎯 Focus mode';
    if (on) {
      // Land the cursor in the notepad when it is the visible tab
      const editorActive = document.getElementById('editor').classList.contains('active');
      if (editorActive) notepad.focus();
    }
    syncFocusTabs();
    window.dispatchEvent(new Event('resize'));
  }

  // Highlight the focus-bar button for the tab that is showing
  function syncFocusTabs() {
    const active = document.querySelector('.tab-content.active')?.id;
    focusTabs.forEach(btn => {
      const on = btn.dataset.focusTab === active;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
  }

  focusBtn.addEventListener('click', () => setFocus(!isFocused()));
  exitBtn.addEventListener('click', () => setFocus(false));

  focusTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      // Reuse the page's own tab buttons so their handlers and states stay in sync
      document.querySelector(`.tab-btn[data-tab="${btn.dataset.focusTab}"]`)?.click();
      syncFocusTabs();
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isFocused()) setFocus(false);
  });

  // Keep the focus bar correct when a tab changes from anywhere on the page
  new MutationObserver(syncFocusTabs).observe(document.querySelector('.editor-section'), {
    attributes: true,
    attributeFilter: ['class'],
    subtree: true,
  });

  syncFocusTabs();
}
