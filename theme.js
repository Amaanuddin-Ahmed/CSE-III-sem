(function () {
  'use strict';

  const themeKey = 'mgit_theme';
  const legacyKey = 'mgit-theme';
  const root = document.documentElement;
  const button = document.getElementById('themeToggleBtn');

  function getTheme() {
    return root.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#0b1220' : '#eef4f7';
    if (button) {
      button.title = label;
      button.setAttribute('aria-label', label);
      button.setAttribute('aria-pressed', String(dark));
    }
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
  }

  function setTheme(value) {
    const theme = value === 'dark' ? 'dark' : 'light';
    try {
      localStorage.setItem(themeKey, theme);
      localStorage.setItem(legacyKey, theme);
    } catch (_) { /* Use the selected theme for this visit. */ }
    applyTheme(theme);
  }

  function toggleTheme() {
    setTheme(getTheme() === 'dark' ? 'light' : 'dark');
  }

  button?.addEventListener('click', toggleTheme);
  window.addEventListener('storage', (event) => {
    if (event.key === themeKey || event.key === legacyKey) {
      if (event.newValue === 'dark' || event.newValue === 'light') applyTheme(event.newValue);
    }
  });
  applyTheme(getTheme());
  window.ThemeManager = { getTheme, setTheme, toggleTheme };
})();
