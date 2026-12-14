/* ==========================================================================
   MaturaHub — Podstrona przedmiotu
   Obsługuje: wybór formuły (2015 / 2023), poziomu, roku, sesji,
   otwieranie arkuszy PDF, zasad oceniania oraz rozwiązań.
   ========================================================================== */

(function (global) {
  'use strict';

  const MH = global.MaturaHub;

  let filters = {
    slug: null,
    formula: 'all',
    level: 'all',
    year: 'all',
    session: 'all'
  };

  function getSubjectSheets(subject) {
    return MH.getAllExamSheets()
      .filter(function (sheet) {
        if (sheet.subjectSlug !== subject.slug) return false;
        if (filters.formula !== 'all' && String(sheet.formula) !== filters.formula) return false;
        if (filters.level !== 'all' && sheet.level !== filters.level) return false;
        if (filters.year !== 'all' && String(sheet.year) !== filters.year) return false;
        if (filters.session !== 'all' && sheet.session !== filters.session) return false;
        return true;
      })
      .sort(function (a, b) {
        return b.year - a.year;
      });
  }

  function renderSubjectResults(subject) {
    const allForSubject = MH.getAllExamSheets().filter(function (s) {
      return s.subjectSlug === subject.slug;
    });
    const filtered = getSubjectSheets(subject);

    if (allForSubject.length === 0) {
      return (
        '<div class="empty-box">' +
        '<div class="empty-box__title">Baza arkuszy dla przedmiotu „' +
        MH.escapeHtml(subject.name) +
        '” oczekuje na uzupełnienie</div>' +
        '<p class="empty-box__desc">' +
        'Struktura przedmiotu (Formuła 2015 i Formuła 2023, poziomy oraz sesje) jest gotowa. Nie wyświetlamy fikcyjnych arkuszy — możesz dodać zweryfikowane linki CKE ręcznie w wyszukiwarce arkuszy lub skorzystać z oficjalnego archiwum.' +
        '</p>' +
        '<div class="table-actions" style="margin-top:8px;">' +
        '<a class="btn btn--primary btn--sm" href="#/arkusze">Dodaj rekord w wyszukiwarce</a>' +
        '<a class="btn btn--secondary btn--sm" href="' +
        MH.OFFICIAL_SOURCES.egzaminy +
        '" target="_blank" rel="noopener noreferrer">Otwórz egzaminy.gov.pl</a>' +
        '</div>' +
        '</div>'
      );
    }

    return (
      '<div class="results-bar">' +
      '<span>Znaleziono: <strong>' +
      filtered.length +
      '</strong> z ' +
      allForSubject.length +
      ' arkuszy</span>' +
      '<a class="action-link action-link--muted" href="#/arkusze">Pełna wyszukiwarka arkuszy</a>' +
      '</div>' +
      MH.renderSheetsTable(filtered, {
        showSubject: false,
        emptyTitle: 'Brak arkuszy dla wybranych filtrów',
        emptyDesc: 'Zmień wybraną formułę, poziom, rok lub sesję egzaminacyjną.'
      })
    );
  }

  function renderSubjectView(slug) {
    const subject = MH.getSubjectBySlug(slug);

    if (!subject) {
      return (
        '<section class="section section--last">' +
        '<div class="container">' +
        '<div class="empty-box">' +
        '<div class="empty-box__title">Nie znaleziono przedmiotu</div>' +
        '<p class="empty-box__desc">Wybrany przedmiot nie istnieje w katalogu MaturaHub.</p>' +
        '<div style="margin-top:8px;"><a class="btn btn--primary btn--sm" href="#/">Wróć na stronę główną</a></div>' +
        '</div>' +
        '</div>' +
        '</section>'
      );
    }

    if (filters.slug !== subject.slug) {
      filters = {
        slug: subject.slug,
        formula: 'all',
        level: subject.levels.length === 1 ? subject.levels[0] : 'all',
        year: 'all',
        session: 'all'
      };
    }

    const allForSubject = MH.getAllExamSheets().filter(function (s) {
      return s.subjectSlug === subject.slug;
    });

    const years = Array.from(
      new Set(
        [2025, 2024, 2023].concat(
          allForSubject.map(function (s) {
            return Number(s.year);
          })
        )
      )
    ).sort(function (a, b) {
      return b - a;
    });

    const levelOptions =
      (subject.levels.length > 1 ? '<option value="all">Wszystkie poziomy</option>' : '') +
      subject.levels
        .map(function (lvl) {
          const selected = filters.level === lvl ? ' selected' : '';
          return '<option value="' + lvl + '"' + selected + '>' + MH.formatLevelLabel(lvl) + '</option>';
        })
        .join('');

    const yearOptions =
      '<option value="all">Wszystkie lata</option>' +
      years
        .map(function (yr) {
          const selected = String(filters.year) === String(yr) ? ' selected' : '';
          return '<option value="' + yr + '"' + selected + '>' + yr + '</option>';
        })
        .join('');

    return (
      '<section class="page-header">' +
      '<div class="container">' +
      '<nav class="breadcrumbs" aria-label="Ścieżka nawigacji">' +
      '<a href="#/">Strona główna</a>' +
      '<span>/</span>' +
      '<a href="#/?sekcja=przedmioty">Przedmioty</a>' +
      '<span>/</span>' +
      '<span>' +
      MH.escapeHtml(subject.name) +
      '</span>' +
      '</nav>' +
      '<div class="page-header__row">' +
      '<div>' +
      '<h1 class="page-header__title">' +
      MH.escapeHtml(subject.name) +
      '</h1>' +
      '<p class="page-header__desc">' +
      MH.escapeHtml(subject.description) +
      '</p>' +
      '<div class="page-header__meta">' +
      '<span class="tag">' +
      MH.escapeHtml(subject.groupLabel) +
      '</span>' +
      '<span class="tag">' +
      MH.escapeHtml(subject.levelNote) +
      '</span>' +
      '<span class="tag mono">' +
      allForSubject.length +
      ' arkuszy w bazie</span>' +
      '</div>' +
      '</div>' +
      '<a class="btn btn--secondary btn--sm" href="#/arkusze">Wszystkie arkusze</a>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section class="section section--last">' +
      '<div class="container">' +
      '<div class="filter-bar" aria-label="Filtry arkuszy przedmiotu">' +
      '<div class="field">' +
      '<label class="field__label" for="sub-filter-formula">Formuła matury</label>' +
      '<select id="sub-filter-formula" class="field__control">' +
      '<option value="all">Wszystkie (2023 i 2015)</option>' +
      '<option value="2023"' +
      (filters.formula === '2023' ? ' selected' : '') +
      '>Formuła 2023</option>' +
      '<option value="2015"' +
      (filters.formula === '2015' ? ' selected' : '') +
      '>Formuła 2015</option>' +
      '</select>' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="sub-filter-level">Poziom</label>' +
      '<select id="sub-filter-level" class="field__control">' +
      levelOptions +
      '</select>' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="sub-filter-year">Rok</label>' +
      '<select id="sub-filter-year" class="field__control">' +
      yearOptions +
      '</select>' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="sub-filter-session">Sesja egzaminacyjna</label>' +
      '<select id="sub-filter-session" class="field__control">' +
      '<option value="all">Wszystkie sesje</option>' +
      '<option value="maj"' +
      (filters.session === 'maj' ? ' selected' : '') +
      '>Maj (termin główny)</option>' +
      '<option value="czerwiec"' +
      (filters.session === 'czerwiec' ? ' selected' : '') +
      '>Czerwiec (dodatkowy)</option>' +
      '<option value="sierpien"' +
      (filters.session === 'sierpien' ? ' selected' : '') +
      '>Sierpień (poprawkowy)</option>' +
      '<option value="probna"' +
      (filters.session === 'probna' ? ' selected' : '') +
      '>Próbna / diagnostyczna</option>' +
      '</select>' +
      '</div>' +
      '</div>' +
      '<div id="subject-results-container">' +
      renderSubjectResults(subject) +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  function bindSubjectEvents(slug) {
    const subject = MH.getSubjectBySlug(slug);
    if (!subject) return;

    const resultsEl = document.getElementById('subject-results-container');
    const formulaEl = document.getElementById('sub-filter-formula');
    const levelEl = document.getElementById('sub-filter-level');
    const yearEl = document.getElementById('sub-filter-year');
    const sessionEl = document.getElementById('sub-filter-session');

    function update() {
      if (!resultsEl) return;
      resultsEl.innerHTML = renderSubjectResults(subject);
    }

    if (formulaEl) {
      formulaEl.addEventListener('change', function (e) {
        filters.formula = e.target.value;
        update();
      });
    }
    if (levelEl) {
      levelEl.addEventListener('change', function (e) {
        filters.level = e.target.value;
        update();
      });
    }
    if (yearEl) {
      yearEl.addEventListener('change', function (e) {
        filters.year = e.target.value;
        update();
      });
    }
    if (sessionEl) {
      sessionEl.addEventListener('change', function (e) {
        filters.session = e.target.value;
        update();
      });
    }
  }

  MH.renderSubjectView = renderSubjectView;
  MH.bindSubjectEvents = bindSubjectEvents;
})(window);
