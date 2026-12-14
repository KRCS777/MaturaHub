/* ==========================================================================
   MaturaHub — Router po stronie klienta
   Trasy: /, /arkusze, /przedmiot/:slug, /arkusz/:sheetId[/nauka|/egzamin|/wynik/:resultId],
   /rozwiazania/:sheetId, /plan-nauki, /o-platformie
   ========================================================================== */

(function (global) {
  'use strict';

  const MH = global.MaturaHub;

  function parseRoute() {
    const rawHash = global.location.hash || '#/';
    const clean = rawHash.charAt(0) === '#' ? rawHash.slice(1) : rawHash;
    const parts = clean.split('?');
    const path = parts[0] || '/';
    const queryString = parts[1] || '';
    const params = new URLSearchParams(queryString);

    return {
      path: path,
      params: params
    };
  }

  function renderCurrentRoute() {
    if (typeof MH.stopActiveTimer === 'function') {
      MH.stopActiveTimer();
    }

    const route = parseRoute();
    const isSolveRoute =
      route.path.indexOf('/arkusz/') === 0 &&
      (/\/(?:nauka|egzamin)\/?$/.test(route.path));
    if (!isSolveRoute && typeof MH.stopAudioPlayback === 'function') {
      MH.stopAudioPlayback();
    }
    const headerRoot = document.getElementById('app-header');
    const mainRoot = document.getElementById('app-main');
    const footerRoot = document.getElementById('app-footer');

    if (!headerRoot || !mainRoot || !footerRoot) return;

    headerRoot.innerHTML = MH.renderNavbar(route);
    MH.bindNavbarEvents();

    if (route.path === '/' || route.path === '') {
      document.title = 'MaturaHub — Oficjalne arkusze maturalne CKE i przygotowanie do matury';
      mainRoot.innerHTML = MH.renderHomePage();
      MH.bindHomeEvents();
    } else if (route.path === '/arkusze') {
      document.title = 'Arkusze maturalne CKE — MaturaHub';
      mainRoot.innerHTML = MH.renderSheetsPage();
      MH.bindSheetsEvents();
    } else if (route.path === '/plan-nauki' || route.path === '/plan-rozwoju') {
      document.title = 'Plan nauki — MaturaHub';
      mainRoot.innerHTML = MH.renderRoadmapPage();
    } else if (route.path === '/o-platformie') {
      document.title = 'O platformie — MaturaHub';
      mainRoot.innerHTML = MH.renderAboutPage();
    } else if (route.path === '/rozwiazania') {
      document.title = 'Baza odpowiedzi i wyjaśnień — MaturaHub';
      mainRoot.innerHTML = MH.renderSolutionsPage(null);
    } else if (route.path.indexOf('/rozwiazania/') === 0) {
      const sheetId = route.path.replace('/rozwiazania/', '').replace(/\/+$/, '');
      document.title = 'Rozwiązania arkusza — MaturaHub';
      mainRoot.innerHTML = MH.renderSolutionsPage(sheetId);
    } else if (route.path.indexOf('/arkusz/') === 0) {
      const segments = route.path
        .replace('/arkusz/', '')
        .replace(/\/+$/, '')
        .split('/');
      const sheetId = segments[0] || '';
      const subAction = segments[1] || '';
      const subArg = segments[2] || '';
      const sheet = MH.getExamSheetById(decodeURIComponent(sheetId));

      if (subAction === 'nauka' || subAction === 'egzamin') {
        document.title =
          (sheet ? sheet.subjectName + ' (' + sheet.year + ')' : 'Arkusz') +
          (subAction === 'egzamin' ? ' — Tryb egzaminacyjny' : ' — Tryb nauki') +
          ' · MaturaHub';
        mainRoot.innerHTML = MH.renderSolvePage(sheetId, subAction);
        MH.bindSolveEvents(sheetId, subAction);
      } else if (subAction === 'wynik' && subArg) {
        document.title = 'Podsumowanie wyniku — MaturaHub';
        mainRoot.innerHTML = MH.renderResultPage(sheetId, subArg);
        MH.bindResultEvents(sheetId, subArg);
      } else {
        document.title =
          (sheet ? sheet.subjectName + ' ' + sheet.year : 'Arkusz') + ' · MaturaHub';
        mainRoot.innerHTML = MH.renderSheetHubPage(sheetId);
        MH.bindSheetHubEvents(sheetId);
      }
    } else if (route.path.indexOf('/przedmiot/') === 0) {
      const slug = route.path.replace('/przedmiot/', '').replace(/\/+$/, '');
      const subject = MH.getSubjectBySlug(slug);
      document.title = subject ? subject.name + ' — Arkusze CKE · MaturaHub' : 'Przedmiot — MaturaHub';
      mainRoot.innerHTML = MH.renderSubjectView(slug);
      MH.bindSubjectEvents(slug);
    } else {
      document.title = 'MaturaHub — Oficjalne arkusze maturalne CKE';
      mainRoot.innerHTML = MH.renderHomePage();
      MH.bindHomeEvents();
    }

    footerRoot.innerHTML = MH.renderFooter();

    const targetSection = route.params.get('sekcja');
    if (targetSection === 'przedmioty') {
      const sectionEl = document.getElementById('sekcja-przedmioty');
      if (sectionEl) {
        sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    global.scrollTo({ top: 0, behavior: 'auto' });
  }

  MH.renderCurrentRoute = renderCurrentRoute;
  MH.initRouter = function () {
    global.addEventListener('hashchange', renderCurrentRoute);
    renderCurrentRoute();
  };
})(window);
