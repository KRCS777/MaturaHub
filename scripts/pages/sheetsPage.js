/* ==========================================================================
   MaturaHub — Wyszukiwarka arkuszy CKE + filtry + ręczne dodawanie rekordów
   ========================================================================== */

(function (global) {
  'use strict';

  const MH = global.MaturaHub;

  let queryState = {
    search: '',
    subject: 'all',
    year: 'all',
    formula: 'all',
    level: 'all',
    session: 'all',
    sortOrder: 'desc'
  };

  let editorOpen = false;

  function normalize(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ł/g, 'l');
  }

  function getFilteredSheets() {
    const q = normalize(queryState.search.trim());
    return MH.getAllExamSheets()
      .filter(function (sheet) {
        if (queryState.subject !== 'all' && sheet.subjectSlug !== queryState.subject) return false;
        if (queryState.year !== 'all' && String(sheet.year) !== queryState.year) return false;
        if (queryState.formula !== 'all' && String(sheet.formula) !== queryState.formula) return false;
        if (queryState.level !== 'all' && sheet.level !== queryState.level) return false;
        if (queryState.session !== 'all' && sheet.session !== queryState.session) return false;

        if (q) {
          const hay = normalize(
            [
              sheet.subjectName,
              sheet.code,
              sheet.materialType,
              sheet.year,
              sheet.formula,
              sheet.level,
              sheet.session
            ].join(' ')
          );
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      })
      .sort(function (a, b) {
        if (typeof MH.compareSheets === 'function') {
          return MH.compareSheets(a, b, queryState.sortOrder);
        }
        if (queryState.sortOrder === 'asc') {
          return a.year - b.year || a.subjectName.localeCompare(b.subjectName, 'pl');
        }
        return b.year - a.year || a.subjectName.localeCompare(b.subjectName, 'pl');
      });
  }

  function renderResultsBlock() {
    const filtered = getFilteredSheets();
    const total = MH.getAllExamSheets().length;

    return (
      '<div class="results-bar">' +
      '<span>Wyświetlono <strong>' +
      filtered.length +
      '</strong> z ' +
      total +
      ' arkuszy</span>' +
      '<button type="button" class="btn btn--ghost btn--sm" id="sheets-reset-filters">Wyczyść filtry</button>' +
      '</div>' +
      MH.renderSheetsTable(filtered, {
        showSubject: true,
        allowCustomManage: true,
        emptyTitle: 'Brak arkuszy spełniających wybrane kryteria',
        emptyDesc: 'Zmień parametry wyszukiwania lub dodaj własny zweryfikowany rekord poniżej.'
      })
    );
  }

  function renderEditorForm() {
    if (!editorOpen) return '';

    const subjectOpts = MH.SUBJECTS.map(function (s) {
      return '<option value="' + s.slug + '">' + MH.escapeHtml(s.name) + '</option>';
    }).join('');

    return (
      '<div class="editor-panel__body">' +
      '<form id="custom-sheet-form">' +
      '<div class="editor-form-grid">' +
      '<div class="field">' +
      '<label class="field__label" for="add-subject">Przedmiot</label>' +
      '<select id="add-subject" class="field__control" required>' +
      subjectOpts +
      '</select>' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="add-year">Rok</label>' +
      '<input id="add-year" class="field__control" type="number" min="2015" max="2030" value="2025" required />' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="add-formula">Formuła</label>' +
      '<select id="add-formula" class="field__control" required>' +
      '<option value="2023">Formuła 2023</option>' +
      '<option value="2015">Formuła 2015</option>' +
      '</select>' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="add-level">Poziom</label>' +
      '<select id="add-level" class="field__control" required>' +
      '<option value="podstawowy">Poziom podstawowy</option>' +
      '<option value="rozszerzony">Poziom rozszerzony</option>' +
      '</select>' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="add-session">Sesja</label>' +
      '<select id="add-session" class="field__control" required>' +
      '<option value="maj">Maj (termin główny)</option>' +
      '<option value="czerwiec">Czerwiec (dodatkowy)</option>' +
      '<option value="sierpien">Sierpień (poprawkowy)</option>' +
      '<option value="probna">Próbna / diagnostyczna</option>' +
      '</select>' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="add-code">Kod arkusza CKE</label>' +
      '<input id="add-code" class="field__control mono" type="text" placeholder="np. MBIP-R0-100-2505" required />' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="add-type">Typ materiału</label>' +
      '<input id="add-type" class="field__control" type="text" value="Arkusz egzaminacyjny" required />' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="add-pdf">Link do PDF arkusza (CKE/OKE)</label>' +
      '<input id="add-pdf" class="field__control" type="url" placeholder="https://cke.gov.pl/..." required />' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="add-scoring">Link do zasad oceniania (opcjonalnie)</label>' +
      '<input id="add-scoring" class="field__control" type="url" placeholder="https://cke.gov.pl/..." />' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="add-source">Link do strony źródłowej</label>' +
      '<input id="add-source" class="field__control" type="url" value="' +
      MH.OFFICIAL_SOURCES.egzaminy +
      '" required />' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="add-status">Status weryfikacji</label>' +
      '<select id="add-status" class="field__control">' +
      '<option value="oczekuje">Oczekuje na sprawdzenie źródła</option>' +
      '<option value="zweryfikowany">Zweryfikowany ręcznie</option>' +
      '</select>' +
      '</div>' +
      '</div>' +
      '<div class="editor-form-actions">' +
      '<span style="font-size:12.5px;color:var(--text-muted);">Rekordy zapisywane są lokalnie w przeglądarce (localStorage) z możliwością eksportu do JSON.</span>' +
      '<div class="table-actions">' +
      '<button type="button" class="btn btn--secondary btn--sm" id="export-sheets-json">Eksportuj bazę JSON</button>' +
      '<button type="submit" class="btn btn--primary btn--sm">Zapisz rekord</button>' +
      '</div>' +
      '</div>' +
      '</form>' +
      '</div>'
    );
  }

  function renderSheetsPage() {
    const allSheets = MH.getAllExamSheets();
    const availableYears = Array.from(
      new Set(
        allSheets.map(function (s) {
          return Number(s.year);
        })
      )
    ).sort(function (a, b) {
      return b - a;
    });

    const subjectOptions =
      '<option value="all">Wszystkie przedmioty</option>' +
      MH.SUBJECTS.map(function (s) {
        const selected = queryState.subject === s.slug ? ' selected' : '';
        return '<option value="' + s.slug + '"' + selected + '>' + MH.escapeHtml(s.name) + '</option>';
      }).join('');

    const yearOptions =
      '<option value="all">Wszystkie lata</option>' +
      availableYears
        .map(function (yr) {
          const selected = String(queryState.year) === String(yr) ? ' selected' : '';
          return '<option value="' + yr + '"' + selected + '>' + yr + '</option>';
        })
        .join('');

    return (
      '<section class="page-header">' +
      '<div class="container">' +
      '<nav class="breadcrumbs" aria-label="Ścieżka nawigacji">' +
      '<a href="#/">Strona główna</a>' +
      '<span>/</span>' +
      '<span>Arkusze CKE</span>' +
      '</nav>' +
      '<div class="page-header__row">' +
      '<div>' +
      '<h1 class="page-header__title">Baza i wyszukiwarka arkuszy CKE</h1>' +
      '<p class="page-header__desc">' +
      'Przeszukuj oficjalne arkusze maturalne według przedmiotu, roku, formuły, poziomu oraz sesji egzaminacyjnej.' +
      '</p>' +
      '</div>' +
      '<a class="btn btn--secondary btn--sm" href="' +
      MH.OFFICIAL_SOURCES.egzaminy +
      '" target="_blank" rel="noopener noreferrer">Źródło: egzaminy.gov.pl</a>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section class="section section--last">' +
      '<div class="container">' +
      '<div class="filter-bar" aria-label="Wyszukiwarka i filtry arkuszy">' +
      '<div class="field field--wide">' +
      '<label class="field__label" for="sheets-search">Szukaj (kod, przedmiot, typ)</label>' +
      '<input id="sheets-search" class="field__control" type="search" placeholder="np. MMAP, wypracowanie, 2025..." value="' +
      MH.escapeHtml(queryState.search) +
      '" />' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="sheets-subject">Przedmiot</label>' +
      '<select id="sheets-subject" class="field__control">' +
      subjectOptions +
      '</select>' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="sheets-year">Rok</label>' +
      '<select id="sheets-year" class="field__control">' +
      yearOptions +
      '</select>' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="sheets-formula">Formuła</label>' +
      '<select id="sheets-formula" class="field__control">' +
      '<option value="all">Wszystkie</option>' +
      '<option value="2023"' +
      (queryState.formula === '2023' ? ' selected' : '') +
      '>Formuła 2023</option>' +
      '<option value="2015"' +
      (queryState.formula === '2015' ? ' selected' : '') +
      '>Formuła 2015</option>' +
      '</select>' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="sheets-level">Poziom</label>' +
      '<select id="sheets-level" class="field__control">' +
      '<option value="all">Wszystkie</option>' +
      '<option value="podstawowy"' +
      (queryState.level === 'podstawowy' ? ' selected' : '') +
      '>Podstawowy</option>' +
      '<option value="rozszerzony"' +
      (queryState.level === 'rozszerzony' ? ' selected' : '') +
      '>Rozszerzony</option>' +
      '</select>' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="sheets-session">Sesja</label>' +
      '<select id="sheets-session" class="field__control">' +
      '<option value="all">Wszystkie</option>' +
      '<option value="maj"' +
      (queryState.session === 'maj' ? ' selected' : '') +
      '>Maj (główna)</option>' +
      '<option value="czerwiec"' +
      (queryState.session === 'czerwiec' ? ' selected' : '') +
      '>Czerwiec (dodatkowa)</option>' +
      '<option value="sierpien"' +
      (queryState.session === 'sierpien' ? ' selected' : '') +
      '>Sierpień (poprawkowa)</option>' +
      '<option value="probna"' +
      (queryState.session === 'probna' ? ' selected' : '') +
      '>Próbna</option>' +
      '</select>' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="sheets-sort">Sortowanie (rok)</label>' +
      '<select id="sheets-sort" class="field__control">' +
      '<option value="desc"' +
      (queryState.sortOrder === 'desc' ? ' selected' : '') +
      '>Od najnowszych</option>' +
      '<option value="asc"' +
      (queryState.sortOrder === 'asc' ? ' selected' : '') +
      '>Od najstarszych</option>' +
      '</select>' +
      '</div>' +
      '</div>' +
      '<div id="sheets-results-wrap">' +
      renderResultsBlock() +
      '</div>' +
      '<div class="editor-panel">' +
      '<div class="editor-panel__head">' +
      '<div>' +
      '<strong style="font-size:14px;">Ręczne dodawanie i weryfikacja rekordów</strong>' +
      '<div style="font-size:12.5px;color:var(--text-muted);">Mechanizm do uzupełniania pozostałych przedmiotów i sesji na podstawie oficjalnych linków CKE.</div>' +
      '</div>' +
      '<button type="button" class="btn btn--secondary btn--sm" id="toggle-editor-btn">' +
      (editorOpen ? 'Zwiń formularz' : 'Dodaj rekord arkusza') +
      '</button>' +
      '</div>' +
      '<div id="editor-form-container">' +
      renderEditorForm() +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  function bindSheetsEvents() {
    const resultsWrap = document.getElementById('sheets-results-wrap');
    const searchEl = document.getElementById('sheets-search');
    const subjectEl = document.getElementById('sheets-subject');
    const yearEl = document.getElementById('sheets-year');
    const formulaEl = document.getElementById('sheets-formula');
    const levelEl = document.getElementById('sheets-level');
    const sessionEl = document.getElementById('sheets-session');
    const sortEl = document.getElementById('sheets-sort');
    const toggleEditorBtn = document.getElementById('toggle-editor-btn');
    const editorContainer = document.getElementById('editor-form-container');

    function refreshResults() {
      if (!resultsWrap) return;
      resultsWrap.innerHTML = renderResultsBlock();
      bindDynamicResultActions();
    }

    function bindDynamicResultActions() {
      const resetBtn = document.getElementById('sheets-reset-filters');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          queryState = {
            search: '',
            subject: 'all',
            year: 'all',
            formula: 'all',
            level: 'all',
            session: 'all',
            sortOrder: 'desc'
          };
          if (searchEl) searchEl.value = '';
          if (subjectEl) subjectEl.value = 'all';
          if (yearEl) yearEl.value = 'all';
          if (formulaEl) formulaEl.value = 'all';
          if (levelEl) levelEl.value = 'all';
          if (sessionEl) sessionEl.value = 'all';
          if (sortEl) sortEl.value = 'desc';
          refreshResults();
        });
      }

      document.querySelectorAll('[data-toggle-verify]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-toggle-verify');
          if (id && MH.toggleCustomVerification(id)) {
            refreshResults();
          }
        });
      });

      document.querySelectorAll('[data-delete-custom]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-delete-custom');
          if (id) {
            MH.removeCustomExamSheet(id);
            refreshResults();
          }
        });
      });
    }

    function bindEditorFormEvents() {
      const form = document.getElementById('custom-sheet-form');
      const exportBtn = document.getElementById('export-sheets-json');

      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          const slug = document.getElementById('add-subject').value;
          const subject = MH.getSubjectBySlug(slug);
          const year = Number(document.getElementById('add-year').value);
          const formula = document.getElementById('add-formula').value;
          const level = document.getElementById('add-level').value;
          const session = document.getElementById('add-session').value;
          const code = document.getElementById('add-code').value.trim();
          const materialType = document.getElementById('add-type').value.trim();
          const pdfUrl = document.getElementById('add-pdf').value.trim();
          const scoringUrl = document.getElementById('add-scoring').value.trim();
          const sourceUrl = document.getElementById('add-source').value.trim();
          const verificationStatus = document.getElementById('add-status').value;

          const newRecord = {
            id: 'custom-' + Date.now(),
            code: code,
            subjectSlug: slug,
            subjectName: subject ? subject.name : slug,
            year: year,
            formula: formula,
            level: level,
            session: session,
            materialType: materialType,
            pdfUrl: pdfUrl,
            scoringUrl: scoringUrl,
            sourceName: 'Dodany ręcznie',
            sourceUrl: sourceUrl,
            verificationStatus: verificationStatus,
            verifiedAt:
              verificationStatus === 'zweryfikowany'
                ? new Date().toISOString().slice(0, 10)
                : null,
            isCustom: true
          };

          MH.addCustomExamSheet(newRecord);
          form.reset();
          refreshResults();
        });
      }

      if (exportBtn) {
        exportBtn.addEventListener('click', function () {
          const dataStr =
            'data:application/json;charset=utf-8,' +
            encodeURIComponent(JSON.stringify(MH.getAllExamSheets(), null, 2));
          const link = document.createElement('a');
          link.setAttribute('href', dataStr);
          link.setAttribute('download', 'maturahub-arkusze-cke.json');
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        });
      }
    }

    if (searchEl) {
      searchEl.addEventListener('input', function (e) {
        queryState.search = e.target.value;
        refreshResults();
      });
    }
    if (subjectEl) {
      subjectEl.addEventListener('change', function (e) {
        queryState.subject = e.target.value;
        refreshResults();
      });
    }
    if (yearEl) {
      yearEl.addEventListener('change', function (e) {
        queryState.year = e.target.value;
        refreshResults();
      });
    }
    if (formulaEl) {
      formulaEl.addEventListener('change', function (e) {
        queryState.formula = e.target.value;
        refreshResults();
      });
    }
    if (levelEl) {
      levelEl.addEventListener('change', function (e) {
        queryState.level = e.target.value;
        refreshResults();
      });
    }
    if (sessionEl) {
      sessionEl.addEventListener('change', function (e) {
        queryState.session = e.target.value;
        refreshResults();
      });
    }
    if (sortEl) {
      sortEl.addEventListener('change', function (e) {
        queryState.sortOrder = e.target.value;
        refreshResults();
      });
    }

    if (toggleEditorBtn && editorContainer) {
      toggleEditorBtn.addEventListener('click', function () {
        editorOpen = !editorOpen;
        toggleEditorBtn.textContent = editorOpen ? 'Zwiń formularz' : 'Dodaj rekord arkusza';
        editorContainer.innerHTML = renderEditorForm();
        bindEditorFormEvents();
      });
    }

    bindDynamicResultActions();
    bindEditorFormEvents();
  }

  MH.renderSheetsPage = renderSheetsPage;
  MH.bindSheetsEvents = bindSheetsEvents;
})(window);
