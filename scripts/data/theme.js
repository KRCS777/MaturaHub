/* ==========================================================================
   MaturaHub — Zarządzanie motywem (Light / Dark Mode)
   Obsługuje zapis w localStorage, preferencje systemowe oraz synchronizację UI.
   ========================================================================== */

(function (global) {
  'use strict';

  const STORAGE_KEY = 'maturahub_theme';
  const MH = (global.MaturaHub = global.MaturaHub || {});

  function getSystemTheme() {
    if (global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function getTheme() {
    try {
      const saved = global.localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
    } catch (e) {
      /* Ignoruj brak dostępu do localStorage */
    }
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') {
      return attr;
    }
    return getSystemTheme();
  }

  function applyTheme(theme, persist) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
    document.documentElement.style.colorScheme = resolved;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', resolved === 'dark' ? '#111113' : '#ffffff');
    }

    if (persist) {
      try {
        global.localStorage.setItem(STORAGE_KEY, resolved);
      } catch (e) {
        /* Ignoruj brak dostępu do localStorage */
      }
    }

    syncThemeButtons();
  }

  function toggleTheme() {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
    return next;
  }

  function syncThemeButtons() {
    const current = getTheme();
    const isDark = current === 'dark';
    const label = isDark ? 'Przełącz na tryb jasny' : 'Przełącz na tryb ciemny';
    const iconHtml = MH.getIcon ? MH.getIcon(isDark ? 'sun' : 'moon') : '';

    document.querySelectorAll('[data-theme-toggle="true"]').forEach(function (btn) {
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
      btn.setAttribute('aria-pressed', String(isDark));
      btn.innerHTML = iconHtml;
    });
  }

  if (global.matchMedia) {
    const media = global.matchMedia('(prefers-color-scheme: dark)');
    if (media && typeof media.addEventListener === 'function') {
      media.addEventListener('change', function (e) {
        try {
          if (!global.localStorage.getItem(STORAGE_KEY)) {
            applyTheme(e.matches ? 'dark' : 'light', false);
          }
        } catch (err) {
          /* Ignoruj */
        }
      });
    }
  }

  MH.getTheme = getTheme;
  MH.applyTheme = applyTheme;
  MH.toggleTheme = toggleTheme;
  MH.syncThemeButtons = syncThemeButtons;
})(window);
