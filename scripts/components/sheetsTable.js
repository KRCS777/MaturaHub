/* ==========================================================================
   MaturaHub — Wspólny komponent tabeli arkuszy egzaminacyjnych CKE
   ========================================================================== */

(function (global) {
  'use strict';

  const MH = global.MaturaHub;

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderSheetsTable(sheets, options) {
    const opts = options || {};
    const showSubjectCol = opts.showSubject !== false;
    const allowCustomManage = Boolean(opts.allowCustomManage);
    const getIcon = MH.getIcon;

    if (!sheets || sheets.length === 0) {
      return (
        '<div class="empty-box">' +
        '<div class="empty-box__title">' +
        escapeHtml(opts.emptyTitle || 'Brak arkuszy dla wybranych kryteriów') +
        '</div>' +
        '<p class="empty-box__desc">' +
        escapeHtml(
          opts.emptyDesc ||
            'Zmień wybrane filtry albo dodaj nowy zweryfikowany rekord CKE w wyszukiwarce arkuszy.'
        ) +
        '</p>' +
        '</div>'
      );
    }

    const rows = sheets
      .map(function (sheet) {
        const tasksCount =
          typeof MH.getTasksForSheet === 'function' ? MH.getTasksForSheet(sheet.id).length : 0;
        const solutionsCount = MH.getSolutionsForSheet(sheet.id).length;
        const progress =
          typeof MH.getSheetProgressStatus === 'function'
            ? MH.getSheetProgressStatus(sheet.id)
            : null;
        const isVerified = sheet.verificationStatus === 'zweryfikowany';
        const statusTag = isVerified
          ? '<span class="tag tag--verified">Zweryfikowany</span>'
          : '<span class="tag tag--pending">Oczekuje</span>';
        const progressTag =
          progress && progress.state === 'completed'
            ? '<span class="tag tag--verified">Ukończono · ' + escapeHtml(progress.percentage) + '%</span>'
            : progress && progress.state === 'in_progress'
              ? '<span class="tag">W trakcie · ' +
                escapeHtml(progress.answeredCount) +
                '/' +
                escapeHtml(progress.totalTasks) +
                '</span>'
              : '';

        const solveBtn =
          '<a class="action-link action-link--primary" href="#/arkusz/' +
          encodeURIComponent(sheet.id) +
          '">Rozwiązuj' +
          (tasksCount > 0 ? ' (' + tasksCount + ')' : '') +
          '</a>';

        const pdfBtn = sheet.pdfUrl
          ? '<a class="action-link" href="' +
            escapeHtml(sheet.pdfUrl) +
            '" target="_blank" rel="noopener noreferrer">PDF CKE ' +
            getIcon('external') +
            '</a>'
          : '<span class="tag tag--pending">Brak PDF</span>';

        const scoringBtn = sheet.scoringUrl
          ? '<a class="action-link" href="' +
            escapeHtml(sheet.scoringUrl) +
            '" target="_blank" rel="noopener noreferrer">Zasady oceniania ' +
            getIcon('external') +
            '</a>'
          : '<span class="tag tag--pending">Brak zasad</span>';

        const solutionsBtn =
          '<a class="action-link action-link--muted" href="#/rozwiazania/' +
          encodeURIComponent(sheet.id) +
          '">Odpowiedzi (' +
          solutionsCount +
          ')</a>';

        const restartBtn =
          tasksCount > 0 || (progress && progress.hasAnyProgress)
            ? '<button type="button" class="action-link action-link--muted" data-restart-sheet="' +
              escapeHtml(sheet.id) +
              '">Rozpocznij od nowa</button>'
            : '';

        const sourceLink = sheet.sourceUrl
          ? '<a class="action-link action-link--muted" href="' +
            escapeHtml(sheet.sourceUrl) +
            '" target="_blank" rel="noopener noreferrer">Źródło</a>'
          : '';

        const customControls =
          allowCustomManage && sheet.isCustom
            ? '<button type="button" class="action-link action-link--muted" data-toggle-verify="' +
              escapeHtml(sheet.id) +
              '">' +
              (isVerified ? 'Cofnij weryfikację' : 'Oznacz jako zweryfikowany') +
              '</button>' +
              '<button type="button" class="action-link action-link--muted" data-delete-custom="' +
              escapeHtml(sheet.id) +
              '">Usuń</button>'
            : '';

        return (
          '<tr>' +
          (showSubjectCol
            ? '<td data-label="Przedmiot">' +
              '<a class="table-title" href="#/przedmiot/' +
              escapeHtml(sheet.subjectSlug) +
              '">' +
              escapeHtml(sheet.subjectName) +
              '</a>' +
              '<span class="table-sub">' +
              escapeHtml(sheet.materialType) +
              ' · <span class="mono">' +
              escapeHtml(sheet.code) +
              '</span></span>' +
              '</td>'
            : '<td data-label="Materiał">' +
              '<span class="table-title">' +
              escapeHtml(sheet.materialType) +
              '</span>' +
              '<span class="table-sub mono">' +
              escapeHtml(sheet.code) +
              '</span>' +
              '</td>') +
          '<td data-label="Rok" class="mono">' +
          escapeHtml(sheet.year) +
          '</td>' +
          '<td data-label="Formuła"><span class="tag">Formuła ' +
          escapeHtml(sheet.formula) +
          '</span></td>' +
          '<td data-label="Poziom">' +
          escapeHtml(MH.formatLevelLabel(sheet.level)) +
          '</td>' +
          '<td data-label="Sesja">' +
          escapeHtml(MH.formatSessionLabel(sheet.session)) +
          '</td>' +
          '<td data-label="Status">' +
          '<div class="table-status-tags">' +
          statusTag +
          progressTag +
          '</div>' +
          '</td>' +
          '<td data-label="Materiały">' +
          '<div class="table-actions">' +
          solveBtn +
          pdfBtn +
          scoringBtn +
          solutionsBtn +
          restartBtn +
          sourceLink +
          customControls +
          '</div>' +
          '</td>' +
          '</tr>'
        );
      })
      .join('');

    return (
      '<div class="table-wrap">' +
      '<table class="data-table">' +
      '<thead>' +
      '<tr>' +
      '<th>' +
      (showSubjectCol ? 'Przedmiot / Materiał' : 'Materiał / Kod') +
      '</th>' +
      '<th>Rok</th>' +
      '<th>Formuła</th>' +
      '<th>Poziom</th>' +
      '<th>Sesja</th>' +
      '<th>Status</th>' +
      '<th>Dokumenty i rozwiązania</th>' +
      '</tr>' +
      '</thead>' +
      '<tbody>' +
      rows +
      '</tbody>' +
      '</table>' +
      '</div>'
    );
  }

  let pendingRestartSheetId = null;
  let lastRestartTrigger = null;

  function ensureRestartModal() {
    let modal = document.getElementById('mh-restart-modal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'mh-restart-modal';
    modal.className = 'mh-confirm-modal';
    modal.setAttribute('hidden', '');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'mh-restart-title');
    modal.setAttribute('aria-describedby', 'mh-restart-desc');
    modal.innerHTML =
      '<div class="mh-confirm-modal__dialog">' +
      '<div class="mh-confirm-modal__head">' +
      '<span id="mh-restart-sheet-meta" class="mh-confirm-modal__meta"></span>' +
      '<h2 id="mh-restart-title" class="mh-confirm-modal__title">Czy na pewno chcesz rozpocząć ten arkusz od nowa?</h2>' +
      '</div>' +
      '<p id="mh-restart-desc" class="mh-confirm-modal__desc">' +
      'Twoje dotychczasowe odpowiedzi i wynik z tego podejścia zostaną wyzerowane. Tej operacji nie można cofnąć.' +
      '</p>' +
      '<div class="mh-confirm-modal__actions">' +
      '<button type="button" class="btn btn--secondary btn--sm" id="mh-restart-cancel">Anuluj</button>' +
      '<button type="button" class="btn btn--primary btn--sm" id="mh-restart-confirm">Rozpocznij od nowa</button>' +
      '</div>' +
      '</div>';

    document.body.appendChild(modal);

    const cancelBtn = document.getElementById('mh-restart-cancel');
    const confirmBtn = document.getElementById('mh-restart-confirm');

    if (cancelBtn) {
      cancelBtn.addEventListener('click', closeRestartModal);
    }

    if (confirmBtn) {
      confirmBtn.addEventListener('click', executeSheetRestart);
    }

    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeRestartModal();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hasAttribute('hidden')) {
        closeRestartModal();
      }
    });

    return modal;
  }

  function openRestartConfirmModal(sheetId, triggerEl) {
    if (!sheetId) return;
    const modal = ensureRestartModal();
    const metaEl = document.getElementById('mh-restart-sheet-meta');
    const sheet =
      typeof MH.getExamSheetById === 'function' ? MH.getExamSheetById(sheetId) : null;

    pendingRestartSheetId = sheetId;
    lastRestartTrigger = triggerEl || null;

    if (metaEl) {
      metaEl.textContent = sheet
        ? sheet.subjectName + ' · ' + sheet.year + ' · ' + sheet.code
        : sheetId;
    }

    modal.removeAttribute('hidden');
    const cancelBtn = document.getElementById('mh-restart-cancel');
    if (cancelBtn && typeof cancelBtn.focus === 'function') {
      cancelBtn.focus();
    }
  }

  function closeRestartModal() {
    const modal = document.getElementById('mh-restart-modal');
    if (!modal || modal.hasAttribute('hidden')) return;
    modal.setAttribute('hidden', '');
    pendingRestartSheetId = null;
    if (lastRestartTrigger && typeof lastRestartTrigger.focus === 'function') {
      lastRestartTrigger.focus();
    }
    lastRestartTrigger = null;
  }

  function executeSheetRestart() {
    const sheetId = pendingRestartSheetId;
    if (!sheetId) return;

    const modal = document.getElementById('mh-restart-modal');
    if (modal) {
      modal.setAttribute('hidden', '');
    }
    pendingRestartSheetId = null;
    lastRestartTrigger = null;

    if (typeof MH.resetExamSheetProgress === 'function') {
      MH.resetExamSheetProgress(sheetId);
    }

    const tasksCount =
      typeof MH.getTasksForSheet === 'function' ? MH.getTasksForSheet(sheetId).length : 0;
    const targetHash =
      tasksCount > 0
        ? '#/arkusz/' + encodeURIComponent(sheetId) + '/nauka'
        : '#/arkusz/' + encodeURIComponent(sheetId);

    global.scrollTo(0, 0);
    if (global.location.hash === targetHash) {
      if (typeof MH.renderCurrentRoute === 'function') {
        MH.renderCurrentRoute();
      }
    } else {
      global.location.hash = targetHash;
    }
  }

  if (!document.__mhRestartBound) {
    document.__mhRestartBound = true;
    document.addEventListener('click', function (e) {
      const btn =
        e.target && typeof e.target.closest === 'function'
          ? e.target.closest('[data-restart-sheet]')
          : null;
      if (!btn) return;
      const sheetId = btn.getAttribute('data-restart-sheet');
      if (sheetId) {
        openRestartConfirmModal(sheetId, btn);
      }
    });
  }

  MH.escapeHtml = escapeHtml;
  MH.openRestartConfirmModal = openRestartConfirmModal;
  MH.renderSheetsTable = renderSheetsTable;
})(window);
