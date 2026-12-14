/* ==========================================================================
   MaturaHub — Strona główna (Modern Editorial)
   1. Sekcja powitalna
   2. Sekcja 10 przedmiotów
   3. Sekcja najnowszych arkuszy CKE
   4. Sekcja możliwości platformy
   ========================================================================== */

(function (global) {
  'use strict';

  const MH = global.MaturaHub;

  function renderHomePage() {
    const allSheets = MH.getAllExamSheets();
    const verifiedCount = allSheets.filter(function (s) {
      return s.verificationStatus === 'zweryfikowany';
    }).length;

    const latestSheets = allSheets
      .slice()
      .sort(function (a, b) {
        return typeof MH.compareSheets === 'function'
          ? MH.compareSheets(a, b, 'desc')
          : b.year - a.year;
      })
      .slice(0, 6);

    const years = allSheets
      .map(function (s) {
        return Number(s.year);
      })
      .filter(function (yr) {
        return !isNaN(yr) && yr > 0;
      });
    const yearRangeLabel =
      years.length > 0 ? Math.min.apply(null, years) + '–' + Math.max.apply(null, years) : '—';

    const subjectRows = MH.SUBJECTS.map(function (subject) {
      const count = allSheets.filter(function (s) {
        return s.subjectSlug === subject.slug;
      }).length;

      const levelsText = subject.levels
        .map(function (l) {
          return l === 'podstawowy' ? 'Podstawowy' : 'Rozszerzony';
        })
        .join(' · ');

      return (
        '<a class="subject-row" href="#/przedmiot/' +
        subject.slug +
        '">' +
        '<div class="subject-row__main">' +
        '<span class="subject-row__title">' +
        MH.escapeHtml(subject.name) +
        '</span>' +
        '<span class="subject-row__meta">' +
        MH.escapeHtml(subject.groupLabel) +
        ' · ' +
        levelsText +
        '</span>' +
        '</div>' +
        '<div class="subject-row__right">' +
        '<span class="subject-row__count">' +
        count +
        ' ark.</span>' +
        '<span class="tag">Otwórz</span>' +
        '</div>' +
        '</a>'
      );
    }).join('');

    return (
      /* 1. SEKCJA POWITALNA */
      '<section class="hero">' +
      '<div class="container hero-layout">' +
      '<div>' +
      '<span class="hero__eyebrow">Platforma maturalna · Formuła 2023 i 2015</span>' +
      '<h1 class="hero__title">Oficjalne arkusze maturalne CKE i uporządkowana nauka do matury.</h1>' +
      '<p class="hero__desc">' +
      'MaturaHub gromadzi zweryfikowane arkusze egzaminacyjne, zasady oceniania oraz strukturę pod rozwiązania krok po kroku dla 10 przedmiotów maturalnych.' +
      '</p>' +
      '<div class="hero__actions">' +
      '<a class="btn btn--primary" href="#/arkusze">Przeglądaj arkusze</a>' +
      '<a class="btn btn--secondary" href="#/?sekcja=przedmioty" id="hero-choose-subject">Wybierz przedmiot</a>' +
      '</div>' +
      '</div>' +
      '<aside class="hero-summary" aria-label="Stan bazy MaturaHub">' +
      '<div class="hero-summary__item">' +
      '<span class="hero-summary__label">Przedmioty maturalne</span>' +
      '<span class="hero-summary__value">10</span>' +
      '</div>' +
      '<div class="hero-summary__item">' +
      '<span class="hero-summary__label">Zweryfikowane arkusze CKE</span>' +
      '<span class="hero-summary__value">' +
      verifiedCount +
      '</span>' +
      '</div>' +
      '<div class="hero-summary__item">' +
      '<span class="hero-summary__label">Zakres roczników</span>' +
      '<span class="hero-summary__value">' +
      MH.escapeHtml(yearRangeLabel) +
      '</span>' +
      '</div>' +
      '<div class="hero-summary__item">' +
      '<span class="hero-summary__label">Główne źródło</span>' +
      '<span class="hero-summary__value">CKE / egzaminy.gov.pl</span>' +
      '</div>' +
      '</aside>' +
      '</div>' +
      '</section>' +

      /* 2. SEKCJA PRZEDMIOTÓW */
      '<section class="section" id="sekcja-przedmioty">' +
      '<div class="container">' +
      '<div class="section-head">' +
      '<div>' +
      '<span class="section-kicker">Katalog przedmiotów</span>' +
      '<h2 class="section-title">Przedmioty maturalne</h2>' +
      '<p class="section-lead">Wybierz przedmiot, aby filtrować arkusze według formuły, poziomu, roku i sesji egzaminacyjnej.</p>' +
      '</div>' +
      '<a class="btn btn--secondary btn--sm" href="#/arkusze">Wyszukiwarka arkuszy</a>' +
      '</div>' +
      '<div class="subjects-directory">' +
      subjectRows +
      '</div>' +
      '</div>' +
      '</section>' +

      /* 3. SEKCJA NAJNOWSZYCH ARKUSZY */
      '<section class="section section--subtle">' +
      '<div class="container">' +
      '<div class="section-head">' +
      '<div>' +
      '<span class="section-kicker">Baza CKE · Matematyka, Język angielski i Język polski</span>' +
      '<h2 class="section-title">Najnowsze zweryfikowane arkusze</h2>' +
      '<p class="section-lead">Bezpośrednie odnośniki do oficjalnych plików PDF oraz zasad oceniania publikowanych przez CKE.</p>' +
      '</div>' +
      '<a class="btn btn--primary btn--sm" href="#/arkusze">Wszystkie arkusze (' +
      allSheets.length +
      ')</a>' +
      '</div>' +
      MH.renderSheetsTable(latestSheets, { showSubject: true }) +
      '</div>' +
      '</section>' +

      /* 4. SEKCJA MOŻLIWOŚCI PLATFORMY */
      '<section class="section section--last">' +
      '<div class="container">' +
      '<div class="section-head">' +
      '<div>' +
      '<span class="section-kicker">Architektura</span>' +
      '<h2 class="section-title">Jak działa MaturaHub</h2>' +
      '</div>' +
      '<a class="btn btn--ghost" href="#/o-platformie">Więcej o platformie</a>' +
      '</div>' +
      '<div class="capabilities-grid">' +
      '<article class="capability-item">' +
      '<span class="capability-item__num">01</span>' +
      '<h3 class="capability-item__title">Oficjalne źródła CKE</h3>' +
      '<p class="capability-item__desc">Każdy rekord zawiera kod arkusza, formułę, rok, sesję oraz bezpośrednie odnośniki do PDF i zasad oceniania ze źródła CKE.</p>' +
      '</article>' +
      '<article class="capability-item">' +
      '<span class="capability-item__num">02</span>' +
      '<h3 class="capability-item__title">Podział na Formułę 2023 i 2015</h3>' +
      '<p class="capability-item__desc">Szybkie zawężanie materiałów według formuły egzaminu, poziomu podstawowego lub rozszerzonego oraz sesji egzaminacyjnej.</p>' +
      '</article>' +
      '<article class="capability-item">' +
      '<span class="capability-item__num">03</span>' +
      '<h3 class="capability-item__title">Gotowość pod bazę rozwiązań</h3>' +
      '<p class="capability-item__desc">Każdy arkusz posiada przypisany widok zadań przygotowany na treść, punktację, poprawną odpowiedź i wyjaśnienie krok po kroku.</p>' +
      '</article>' +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  function bindHomeEvents() {
    const chooseBtn = document.getElementById('hero-choose-subject');
    if (chooseBtn) {
      chooseBtn.addEventListener('click', function (e) {
        const target = document.getElementById('sekcja-przedmioty');
        if (target && global.location.hash === '#/?sekcja=przedmioty') {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }

  MH.renderHomePage = renderHomePage;
  MH.bindHomeEvents = bindHomeEvents;
})(window);
