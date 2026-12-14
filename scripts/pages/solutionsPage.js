/* ==========================================================================
   MaturaHub — Widok rozwiązań, oficjalnych odpowiedzi i kryteriów CKE
   ========================================================================== */

(function (global) {
  'use strict';

  const MH = global.MaturaHub;

  function renderSchemaPreview() {
    return (
      '<div class="solution-card" style="margin-top:24px;">' +
      '<div class="solution-card__head">' +
      '<strong>Schemat rekordu zadania i rozwiązania</strong>' +
      '<span class="tag">Model gotowy</span>' +
      '</div>' +
      '<div class="solution-card__body">' +
      '<p style="font-size:13.5px;color:var(--text-secondary);">Każde zadanie posiada niezależne pola danych:</p>' +
      '<ol class="solution-steps">' +
      '<li><span class="mono">prompt</span> — treść zadania i dane wejściowe</li>' +
      '<li><span class="mono">officialAnswer</span> — oficjalna odpowiedź CKE (jeśli dostępna)</li>' +
      '<li><span class="mono">maxPoints</span> — maksymalna liczba punktów</li>' +
      '<li><span class="mono">criteria</span> — oficjalne kryteria oceniania CKE</li>' +
      '<li><span class="mono">explanation.steps</span> — rozwiązanie i wyjaśnienie krok po kroku (albo status „Rozwiązanie w przygotowaniu”)</li>' +
      '<li><span class="mono">sourceLabel / scoringUrl</span> — źródło odpowiedzi i link do zasad oceniania</li>' +
      '<li><span class="mono">verificationStatus</span> — oficjalna CKE / Opracowanie MaturaHub / AI nieweryfikowane</li>' +
      '</ol>' +
      '</div>' +
      '</div>'
    );
  }

  function renderSolutionsPage(sheetId) {
    if (!sheetId) {
      const sheetsWithTasks = MH.getAllExamSheets().filter(function (s) {
        return MH.getTasksForSheet(s.id).length > 0;
      });

      const quickLinks = sheetsWithTasks
        .map(function (s) {
          const cnt = MH.getTasksForSheet(s.id).length;
          return (
            '<div class="editorial-box">' +
            '<div class="editorial-box__head">' +
            '<h2 class="editorial-box__title">' +
            MH.escapeHtml(s.subjectName) +
            ' (' +
            MH.escapeHtml(s.year) +
            ')</h2>' +
            '<span class="tag tag--verified">' +
            cnt +
            ' zadań</span>' +
            '</div>' +
            '<p class="editorial-box__desc">' +
            MH.escapeHtml(s.materialType) +
            ' · <span class="mono">' +
            MH.escapeHtml(s.code) +
            '</span></p>' +
            '<div class="table-actions" style="margin-top:6px;">' +
            '<a class="btn btn--primary btn--sm" href="#/arkusz/' +
            encodeURIComponent(s.id) +
            '">Rozwiązuj online</a>' +
            '<a class="btn btn--secondary btn--sm" href="#/rozwiazania/' +
            encodeURIComponent(s.id) +
            '">Zobacz odpowiedzi CKE</a>' +
            '</div>' +
            '</div>'
          );
        })
        .join('');

      return (
        '<section class="page-header">' +
        '<div class="container">' +
        '<nav class="breadcrumbs" aria-label="Ścieżka nawigacji">' +
        '<a href="#/">Strona główna</a>' +
        '<span>/</span>' +
        '<span>Rozwiązania</span>' +
        '</nav>' +
        '<div class="page-header__row">' +
        '<div>' +
        '<h1 class="page-header__title">Baza odpowiedzi i wyjaśnień CKE</h1>' +
        '<p class="page-header__desc">' +
        'Oficjalne klucze odpowiedzi, kryteria oceniania CKE oraz zweryfikowane wyjaśnienia krok po kroku.' +
        '</p>' +
        '</div>' +
        '<a class="btn btn--primary btn--sm" href="#/arkusze">Przejdź do arkuszy</a>' +
        '</div>' +
        '</div>' +
        '</section>' +
        '<section class="section section--last">' +
        '<div class="container">' +
        (quickLinks
          ? '<div class="editorial-grid">' + quickLinks + '</div>'
          : '<div class="empty-box"><div class="empty-box__title">Brak opracowanych zadań</div></div>') +
        renderSchemaPreview() +
        '</div>' +
        '</section>'
      );
    }

    const sheet = MH.getExamSheetById(decodeURIComponent(sheetId));
    if (!sheet) {
      return (
        '<section class="section section--last">' +
        '<div class="container">' +
        '<div class="empty-box">' +
        '<div class="empty-box__title">Nie znaleziono wskazanego arkusza</div>' +
        '<p class="empty-box__desc">Sprawdź listę arkuszy i wybierz materiał z bazy.</p>' +
        '<div style="margin-top:8px;"><a class="btn btn--primary btn--sm" href="#/arkusze">Wróć do arkuszy</a></div>' +
        '</div>' +
        '</div>' +
        '</section>'
      );
    }

    const solutions = MH.getSolutionsForSheet(sheet.id);
    const listHtml =
      solutions.length > 0
        ? solutions
            .map(function (task) {
              const stepsHtml = (task.steps || [])
                .map(function (step) {
                  return '<li>' + MH.escapeHtml(step) + '</li>';
                })
                .join('');
              const criteriaHtml = (task.criteria || [])
                .map(function (c) {
                  return '<li>' + MH.escapeHtml(c) + '</li>';
                })
                .join('');

              const keyStatusLabel = MH.formatVerificationStatus(task.sourceType);
              const expStatusLabel = MH.formatVerificationStatus(task.verificationStatus);

              return (
                '<article class="solution-card">' +
                '<div class="solution-card__head">' +
                '<strong>Zadanie ' +
                MH.escapeHtml(task.taskNumber) +
                ' (0–' +
                MH.escapeHtml(task.points) +
                ' pkt)</strong>' +
                '<div class="table-actions">' +
                '<span class="tag ' +
                (task.officialAnswer ? 'tag--verified' : 'tag--pending') +
                '">' +
                MH.escapeHtml(keyStatusLabel) +
                '</span>' +
                (stepsHtml && task.verificationStatus !== task.sourceType
                  ? '<span class="tag">' + MH.escapeHtml(expStatusLabel) + '</span>'
                  : '') +
                '</div>' +
                '</div>' +
                '<div class="solution-card__body">' +
                '<p>' +
                MH.escapeHtml(task.prompt) +
                '</p>' +
                '<div><strong>Oficjalna odpowiedź CKE:</strong> ' +
                (task.officialAnswer
                  ? MH.escapeHtml(task.officialAnswer)
                  : '<span style="color:var(--text-secondary);">Brak oficjalnej odpowiedzi CKE dla tego zadania.</span>') +
                '</div>' +
                (task.editorialAnswer
                  ? '<div><strong>Proponowana odpowiedź (' +
                    MH.escapeHtml(keyStatusLabel) +
                    '):</strong> ' +
                    MH.escapeHtml(task.editorialAnswer) +
                    '</div>'
                  : '') +
                (criteriaHtml
                  ? '<div><strong>Kryteria oceniania CKE:</strong><ul class="criteria-list">' +
                    criteriaHtml +
                    '</ul></div>'
                  : '') +
                (stepsHtml
                  ? '<div><strong>Rozwiązanie i wyjaśnienie (' +
                    MH.escapeHtml(expStatusLabel) +
                    '):</strong>' +
                    (task.summary
                      ? '<p style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">' +
                        MH.escapeHtml(task.summary) +
                        '</p>'
                      : '') +
                    '<ol class="solution-steps" style="margin-top:6px;">' +
                    stepsHtml +
                    '</ol></div>'
                  : '<div><strong>Rozwiązanie i wyjaśnienie:</strong> <span style="color:var(--text-secondary);">Rozwiązanie w przygotowaniu</span></div>') +
                '<div class="results-bar" style="margin-bottom:0;padding-top:8px;border-top:1px solid var(--border-hairline);">' +
                '<span>Źródło: ' +
                MH.escapeHtml(task.sheetSource) +
                '</span>' +
                (task.scoringUrl
                  ? '<a class="action-link" href="' +
                    MH.escapeHtml(task.scoringUrl) +
                    '" target="_blank" rel="noopener noreferrer">Oryginalne zasady oceniania CKE ' +
                    MH.getIcon('external') +
                    '</a>'
                  : '') +
                '</div>' +
                '</div>' +
                '</article>'
              );
            })
            .join('')
        : '<div class="empty-box">' +
          '<div class="empty-box__title">Brak dodanych zadań dla arkusza ' +
          MH.escapeHtml(sheet.code) +
          '</div>' +
          '<p class="empty-box__desc">' +
          'Ten arkusz ma podpięte oficjalne pliki PDF CKE, natomiast zadania nie zostały jeszcze zdigitalizowane. Możesz dodać zadania ręcznie w widoku arkusza.' +
          '</p>' +
          '<div class="table-actions" style="margin-top:8px;">' +
          '<a class="btn btn--primary btn--sm" href="#/arkusz/' +
          encodeURIComponent(sheet.id) +
          '">Otwórz widok arkusza</a>' +
          (sheet.pdfUrl
            ? '<a class="btn btn--secondary btn--sm" href="' +
              MH.escapeHtml(sheet.pdfUrl) +
              '" target="_blank" rel="noopener noreferrer">Otwórz arkusz PDF</a>'
            : '') +
          (sheet.scoringUrl
            ? '<a class="btn btn--secondary btn--sm" href="' +
              MH.escapeHtml(sheet.scoringUrl) +
              '" target="_blank" rel="noopener noreferrer">Oficjalne zasady oceniania</a>'
            : '') +
          '</div>' +
          '</div>' +
          renderSchemaPreview();

    return (
      '<section class="page-header">' +
      '<div class="container">' +
      '<nav class="breadcrumbs" aria-label="Ścieżka nawigacji">' +
      '<a href="#/">Strona główna</a>' +
      '<span>/</span>' +
      '<a href="#/przedmiot/' +
      MH.escapeHtml(sheet.subjectSlug) +
      '">' +
      MH.escapeHtml(sheet.subjectName) +
      '</a>' +
      '<span>/</span>' +
      '<span>Rozwiązania (' +
      MH.escapeHtml(sheet.code) +
      ')</span>' +
      '</nav>' +
      '<div class="page-header__row">' +
      '<div>' +
      '<h1 class="page-header__title">' +
      MH.escapeHtml(sheet.subjectName) +
      ' — ' +
      MH.escapeHtml(sheet.materialType) +
      '</h1>' +
      '<p class="page-header__desc">' +
      'Rok ' +
      MH.escapeHtml(sheet.year) +
      ' · Formuła ' +
      MH.escapeHtml(sheet.formula) +
      ' · ' +
      MH.escapeHtml(MH.formatLevelLabel(sheet.level)) +
      ' · ' +
      MH.escapeHtml(MH.formatSessionLabel(sheet.session)) +
      '</p>' +
      '</div>' +
      '<div class="table-actions">' +
      '<a class="btn btn--primary btn--sm" href="#/arkusz/' +
      encodeURIComponent(sheet.id) +
      '">Rozwiązuj online</a>' +
      '<a class="btn btn--secondary btn--sm" href="#/przedmiot/' +
      MH.escapeHtml(sheet.subjectSlug) +
      '">Wróć do przedmiotu</a>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section class="section section--last">' +
      '<div class="container">' +
      listHtml +
      '</div>' +
      '</section>'
    );
  }

  MH.renderSolutionsPage = renderSolutionsPage;
})(window);
