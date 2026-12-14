/* ==========================================================================
   MaturaHub — Minimalistyczny nagłówek i nawigacja
   Pozycje: Logo MaturaHub, Przedmioty, Arkusze, Plan nauki, O platformie.
   ========================================================================== */

(function (global) {
  'use strict';

  const MH = global.MaturaHub;

  function renderNavbar(currentRoute) {
    const allSheets = MH.getAllExamSheets();

    function countForSubject(slug) {
      return allSheets.filter(function (s) {
        return s.subjectSlug === slug;
      }).length;
    }

    const dropdownItems = MH.SUBJECTS.map(function (subject) {
      const cnt = countForSubject(subject.slug);
      return (
        '<a class="nav-dropdown__item" href="#/przedmiot/' +
        subject.slug +
        '" data-close-menus="true">' +
        '<span>' +
        subject.name +
        '</span>' +
        '<span class="nav-dropdown__meta">' +
        cnt +
        '</span>' +
        '</a>'
      );
    }).join('');

    const mobileSubjectLinks = MH.SUBJECTS.map(function (subject) {
      const isActive = currentRoute.path === '/przedmiot/' + subject.slug;
      const cnt = countForSubject(subject.slug);
      return (
        '<a class="mobile-drawer__link' +
        (isActive ? ' is-active' : '') +
        '" href="#/przedmiot/' +
        subject.slug +
        '" data-close-menus="true">' +
        '<span>' +
        subject.name +
        '</span>' +
        '<span class="nav-dropdown__meta">' +
        cnt +
        ' ark.</span>' +
        '</a>'
      );
    }).join('');

    const isSubjects = currentRoute.path.indexOf('/przedmiot/') === 0;
    const isSheets = currentRoute.path === '/arkusze';
    const isPlan = currentRoute.path === '/plan-nauki' || currentRoute.path === '/plan-rozwoju';
    const isAbout = currentRoute.path === '/o-platformie';

    return (
      '<header class="site-header">' +
      '<div class="container navbar">' +
      '<a class="brand" href="#/" aria-label="MaturaHub — Strona główna">' +
      '<span class="brand__mark">MH</span>' +
      '<span>MaturaHub</span>' +
      '</a>' +
      '<nav class="nav-links" aria-label="Nawigacja główna">' +
      '<div class="nav-dropdown" id="nav-subjects-dropdown">' +
      '<button type="button" class="nav-link' +
      (isSubjects ? ' is-active' : '') +
      '" id="nav-subjects-trigger" aria-expanded="false" aria-haspopup="true">' +
      '<span>Przedmioty</span>' +
      MH.getIcon('chevronDown') +
      '</button>' +
      '<div class="nav-dropdown__menu" role="menu" aria-label="Lista przedmiotów">' +
      '<div class="nav-dropdown__head">' +
      '<span>Przedmioty maturalne (10)</span>' +
      '<a href="#/?sekcja=przedmioty" data-close-menus="true">Pełna lista</a>' +
      '</div>' +
      '<div class="nav-dropdown__grid">' +
      dropdownItems +
      '</div>' +
      '</div>' +
      '</div>' +
      '<a class="nav-link' +
      (isSheets ? ' is-active' : '') +
      '" href="#/arkusze">Arkusze</a>' +
      '<a class="nav-link' +
      (isPlan ? ' is-active' : '') +
      '" href="#/plan-nauki">Plan nauki</a>' +
      '<a class="nav-link' +
      (isAbout ? ' is-active' : '') +
      '" href="#/o-platformie">O platformie</a>' +
      '</nav>' +
      '<div class="navbar-right">' +
      '<div class="nav-actions">' +
      '<a class="btn btn--primary btn--sm" href="#/arkusze">Przeglądaj arkusze</a>' +
      '</div>' +
      '<button type="button" class="theme-toggle" data-theme-toggle="true" aria-label="Przełącz motyw"></button>' +
      '<button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Otwórz menu">' +
      MH.getIcon('menu') +
      '</button>' +
      '</div>' +
      '</div>' +
      '</header>' +
      '<div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">' +
      '<div class="mobile-drawer__label">Nawigacja</div>' +
      '<div class="mobile-drawer__list">' +
      '<a class="mobile-drawer__link' +
      (currentRoute.path === '/' ? ' is-active' : '') +
      '" href="#/" data-close-menus="true">Strona główna</a>' +
      '<a class="mobile-drawer__link' +
      (isSheets ? ' is-active' : '') +
      '" href="#/arkusze" data-close-menus="true">Arkusze CKE</a>' +
      '<a class="mobile-drawer__link' +
      (isPlan ? ' is-active' : '') +
      '" href="#/plan-nauki" data-close-menus="true">Plan nauki</a>' +
      '<a class="mobile-drawer__link' +
      (isAbout ? ' is-active' : '') +
      '" href="#/o-platformie" data-close-menus="true">O platformie</a>' +
      '</div>' +
      '<div class="mobile-drawer__label">Przedmioty (10)</div>' +
      '<div class="mobile-drawer__list">' +
      mobileSubjectLinks +
      '</div>' +
      '</div>'
    );
  }

  function bindNavbarEvents() {
    const dropdown = document.getElementById('nav-subjects-dropdown');
    const trigger = document.getElementById('nav-subjects-trigger');
    const mobileBtn = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');

    function closeDropdown() {
      if (!dropdown || !trigger) return;
      dropdown.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
    }

    function closeMobileDrawer() {
      if (!mobileDrawer || !mobileBtn) return;
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileBtn.innerHTML = MH.getIcon('menu');
      document.body.style.overflow = '';
    }

    if (trigger && dropdown) {
      trigger.addEventListener('click', function (e) {
        e.stopPropagation();
        const willOpen = !dropdown.classList.contains('is-open');
        dropdown.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
      });
    }

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', function () {
        const willOpen = !mobileDrawer.classList.contains('is-open');
        mobileDrawer.classList.toggle('is-open', willOpen);
        mobileDrawer.setAttribute('aria-hidden', String(!willOpen));
        mobileBtn.setAttribute('aria-expanded', String(willOpen));
        mobileBtn.innerHTML = MH.getIcon(willOpen ? 'close' : 'menu');
        document.body.style.overflow = willOpen ? 'hidden' : '';
      });
    }

    document.querySelectorAll('[data-close-menus="true"]').forEach(function (el) {
      el.addEventListener('click', function () {
        closeDropdown();
        closeMobileDrawer();
      });
    });

    if (!global.__mhNavGlobalBound) {
      global.__mhNavGlobalBound = true;
      document.addEventListener('click', function (e) {
        const dd = document.getElementById('nav-subjects-dropdown');
        const tr = document.getElementById('nav-subjects-trigger');
        if (dd && tr && !dd.contains(e.target)) {
          dd.classList.remove('is-open');
          tr.setAttribute('aria-expanded', 'false');
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          const dd = document.getElementById('nav-subjects-dropdown');
          const tr = document.getElementById('nav-subjects-trigger');
          const drawer = document.getElementById('mobile-drawer');
          const btn = document.getElementById('mobile-menu-toggle');
          if (dd && tr) {
            dd.classList.remove('is-open');
            tr.setAttribute('aria-expanded', 'false');
          }
          if (drawer && btn) {
            drawer.classList.remove('is-open');
            drawer.setAttribute('aria-hidden', 'true');
            btn.setAttribute('aria-expanded', 'false');
            btn.innerHTML = MH.getIcon('menu');
            document.body.style.overflow = '';
          }
        }
      });
    }

    document.querySelectorAll('[data-theme-toggle="true"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (typeof MH.toggleTheme === 'function') {
          MH.toggleTheme();
        }
      });
    });

    if (typeof MH.syncThemeButtons === 'function') {
      MH.syncThemeButtons();
    }
  }

  MH.renderNavbar = renderNavbar;
  MH.bindNavbarEvents = bindNavbarEvents;
})(window);
