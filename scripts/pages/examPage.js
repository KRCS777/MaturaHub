/* ==========================================================================
   MaturaHub — Interaktywny moduł rozwiązywania arkuszy
   Obsługuje:
   1. Wybór sposobu pracy z arkuszem (#/arkusz/:sheetId) + ręczne dodawanie zadań
   2. Tryb nauki (#/arkusz/:sheetId/nauka)
   3. Tryb egzaminacyjny z zegarem (#/arkusz/:sheetId/egzamin)
   4. Podsumowanie wyników i przegląd odpowiedzi (#/arkusz/:sheetId/wynik/:resultId)
   ========================================================================== */

(function (global) {
  'use strict';

  const MH = global.MaturaHub;

  let activeTimerInterval = null;
  let localPdfObjectUrl = null;
  let activeLightboxKeyHandler = null;

  let workspaceState = {
    sheetId: null,
    mode: 'nauka',
    currentIndex: 0,
    responses: {},
    manualScores: {},
    checkedMap: {},
    revealedMap: {},
    showPdfPanel: false,
    endTimestamp: null,
    durationMinutes: 180
  };

  let taskEditorOpen = false;

  function removeLightboxKeyListener() {
    if (activeLightboxKeyHandler) {
      document.removeEventListener('keydown', activeLightboxKeyHandler);
      activeLightboxKeyHandler = null;
    }
  }

  function stopActiveTimer() {
    if (activeTimerInterval !== null) {
      global.clearInterval(activeTimerInterval);
      activeTimerInterval = null;
    }
    removeLightboxKeyListener();
  }

  function formatDurationClock(totalSeconds) {
    const safe = Math.max(0, Math.floor(totalSeconds));
    const hrs = Math.floor(safe / 3600);
    const mins = Math.floor((safe % 3600) / 60);
    const secs = safe % 60;
    const pad = function (n) {
      return n < 10 ? '0' + n : String(n);
    };
    if (hrs > 0) {
      return pad(hrs) + ':' + pad(mins) + ':' + pad(secs);
    }
    return pad(mins) + ':' + pad(secs);
  }

  function getMainTaskNumber(taskNumber) {
    const raw = String(taskNumber || '').trim();
    if (!raw) return '0';
    const dotIdx = raw.indexOf('.');
    return dotIdx !== -1 ? raw.slice(0, dotIdx).trim() : raw;
  }

  function groupTasksByMainNumber(tasks) {
    const groups = [];
    const byMajor = Object.create(null);

    (tasks || []).forEach(function (task) {
      const major = getMainTaskNumber(task.taskNumber);
      if (!byMajor[major]) {
        byMajor[major] = {
          majorNumber: major,
          items: [],
          maxPoints: 0,
          isGrouped: false,
          pdfPages: [],
          requiresPdfReference: false,
          sharedAudioTask: null
        };
        groups.push(byMajor[major]);
      }
      const g = byMajor[major];
      g.items.push(task);
      g.maxPoints += Number(task.maxPoints || 0);
      if (g.items.length > 1 || String(task.taskNumber || '').indexOf('.') !== -1) {
        g.isGrouped = true;
      }
      if (task.pdfPage && g.pdfPages.indexOf(task.pdfPage) === -1) {
        g.pdfPages.push(task.pdfPage);
      }
      if (task.requiresPdfReference) {
        g.requiresPdfReference = true;
      }
      if (!g.sharedAudioTask && task.audioUrl) {
        g.sharedAudioTask = task;
      }
    });

    groups.forEach(function (g) {
      g.pdfPages.sort(function (a, b) {
        return a - b;
      });
    });

    return groups;
  }

  function formatGroupPdfLabel(pdfPages) {
    if (!pdfPages || pdfPages.length === 0) return '';
    if (pdfPages.length === 1) return 'Str. ' + pdfPages[0] + ' PDF';
    return 'Str. ' + pdfPages[0] + '–' + pdfPages[pdfPages.length - 1] + ' PDF';
  }

  function formatPassagesBodyHtml(text) {
    return String(text || '')
      .split(/\n{2,}/)
      .map(function (p) {
        return p.trim();
      })
      .filter(Boolean)
      .map(function (p) {
        return '<p>' + MH.escapeHtml(p).replace(/\n/g, '<br />') + '</p>';
      })
      .join('');
  }

  function formatTextWithItalics(rawText, italicSubstrings) {
    const safeText = MH.escapeHtml(String(rawText || ''));
    if (!Array.isArray(italicSubstrings) || italicSubstrings.length === 0) {
      return safeText;
    }
    const needles = italicSubstrings
      .map(function (s) {
        return MH.escapeHtml(String(s || '').trim());
      })
      .filter(Boolean)
      .sort(function (a, b) {
        return b.length - a.length;
      });
    if (needles.length === 0) return safeText;
    const escapedForRegex = needles.map(function (n) {
      return n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    });
    const re = new RegExp('(' + escapedForRegex.join('|') + ')', 'g');
    return safeText.replace(re, '<em>$1</em>');
  }

  function renderFootnotesBlock(footnotes) {
    const items = Array.isArray(footnotes)
      ? footnotes.filter(Boolean)
      : footnotes
        ? [String(footnotes)]
        : [];
    if (items.length === 0) return '';
    return (
      '<div class="passage-footnotes">' +
      items
        .map(function (fn) {
          return '<p class="passage-footnotes__item">' + MH.escapeHtml(fn) + '</p>';
        })
        .join('') +
      '</div>'
    );
  }

  function renderImageFigure(imgObj, defaultTitle) {
    if (!imgObj || !imgObj.src) return '';
    const alt = String(imgObj.alt || defaultTitle || 'Ilustracja do zadania').trim();
    const zoomTitle = String(defaultTitle || imgObj.caption || 'Podgląd ilustracji').trim();
    const zoomCredit = String(imgObj.source || imgObj.caption || '').trim();
    const captionHtml = imgObj.caption
      ? '<div class="task-image-figure__caption">' +
        formatTextWithItalics(imgObj.caption, imgObj.captionItalics) +
        '</div>'
      : '';
    const calloutHtml = imgObj.callout
      ? '<div class="task-image-figure__callout">' + MH.escapeHtml(imgObj.callout) + '</div>'
      : '';
    const sourceHtml = imgObj.source
      ? '<div class="passage-source">' +
        formatTextWithItalics(imgObj.source, imgObj.sourceItalics) +
        '</div>'
      : '';

    return (
      '<div class="task-image-card">' +
      '<figure class="task-image-figure">' +
      '<div class="task-image-figure__media">' +
      '<img class="task-image-img" src="' +
      MH.escapeHtml(imgObj.src) +
      '" alt="' +
      MH.escapeHtml(alt) +
      '" loading="lazy" role="button" tabindex="0" aria-label="Powiększ ilustrację: ' +
      MH.escapeHtml(alt) +
      '" data-zoom-src="' +
      MH.escapeHtml(imgObj.src) +
      '" data-zoom-alt="' +
      MH.escapeHtml(alt) +
      '" data-zoom-title="' +
      MH.escapeHtml(zoomTitle) +
      '" data-zoom-credit="' +
      MH.escapeHtml(zoomCredit) +
      '" />' +
      '</div>' +
      '<div class="task-image-figure__actions">' +
      '<button type="button" class="btn btn--secondary btn--sm task-image-zoom-btn" data-zoom-src="' +
      MH.escapeHtml(imgObj.src) +
      '" data-zoom-alt="' +
      MH.escapeHtml(alt) +
      '" data-zoom-title="' +
      MH.escapeHtml(zoomTitle) +
      '" data-zoom-credit="' +
      MH.escapeHtml(zoomCredit) +
      '">Powiększ ilustrację</button>' +
      '</div>' +
      calloutHtml +
      captionHtml +
      sourceHtml +
      '</figure>' +
      '</div>'
    );
  }

  function renderPassageBlocks(blocks, nestedMode) {
    if (!Array.isArray(blocks) || blocks.length === 0) return '';
    return (
      '<div class="passage-block-list">' +
      blocks
        .map(function (blk) {
          if (!blk) return '';
          const titleText = String(blk.title || '').trim();
          const titleHtml = titleText
            ? (blk.titleItalic === false
                ? MH.escapeHtml(titleText)
                : '<em>' + MH.escapeHtml(titleText) + '</em>') +
              (blk.titleSuperscript ? MH.escapeHtml(blk.titleSuperscript) : '')
            : '';
          const hasHeader = Boolean(blk.author || titleHtml || blk.subtitle);
          const headerHtml = hasHeader
            ? '<div class="passage-block__header">' +
              (blk.author
                ? '<div class="passage-block__author">' + MH.escapeHtml(blk.author) + '</div>'
                : '') +
              (titleHtml ? '<div class="passage-block__title">' + titleHtml + '</div>' : '') +
              (blk.subtitle
                ? '<div class="passage-block__subtitle">' + MH.escapeHtml(blk.subtitle) + '</div>'
                : '') +
              '</div>'
            : '';
          const defaultZoomTitle = [blk.label, blk.author, titleText].filter(Boolean).join(' · ');
          const sourceAlignCls =
            blk.sourceAlign === 'left' ? 'passage-source passage-source--left' : 'passage-source';
          return (
            '<div class="passage-block' +
            (nestedMode ? ' passage-block--nested' : '') +
            '">' +
            (blk.label
              ? '<div class="passage-block__label">' + MH.escapeHtml(blk.label) + '</div>'
              : '') +
            headerHtml +
            (blk.text
              ? '<div class="passage-block__body">' + formatPassagesBodyHtml(blk.text) + '</div>'
              : '') +
            (blk.image ? renderImageFigure(blk.image, defaultZoomTitle) : '') +
            (blk.afterNote
              ? '<div class="passage-block__afternote">' + MH.escapeHtml(blk.afterNote) + '</div>'
              : '') +
            (blk.source
              ? '<div class="' +
                sourceAlignCls +
                '">' +
                formatTextWithItalics(blk.source, blk.sourceItalics) +
                '</div>'
              : '') +
            renderFootnotesBlock(blk.footnotes) +
            '</div>'
          );
        })
        .join('') +
      '</div>'
    );
  }

  function renderPassageBox(title, bodyText, extraClass) {
    if (!bodyText) return '';
    const boxCls = extraClass || 'task-passage-box';
    const bodyCls = extraClass ? extraClass + '__body' : 'task-passage-box__body';
    return (
      '<div class="' +
      boxCls +
      '">' +
      (title
        ? '<div class="task-passage-box__title">' + MH.escapeHtml(title) + '</div>'
        : '') +
      '<div class="' +
      bodyCls +
      '">' +
      formatPassagesBodyHtml(bodyText) +
      '</div>' +
      '</div>'
    );
  }

  function renderTaskPassagesOrBlocks(task, nestedMode) {
    if (task && Array.isArray(task.passageBlocks) && task.passageBlocks.length > 0) {
      return renderPassageBlocks(task.passageBlocks, nestedMode);
    }
    return renderPassageBox(
      task.passageTitle,
      task.passage,
      nestedMode ? 'subtask-extra-passage' : ''
    );
  }

  function renderTaskTable(tableData, task, currentResp) {
    if (!tableData || !Array.isArray(tableData.headers) || !Array.isArray(tableData.rows)) {
      return '';
    }
    const isInteractive = Boolean(
      task && task.inputInTable && Array.isArray(task.subItems) && task.subItems.length > 0
    );
    const isPolish = Boolean(task && task.subjectSlug === 'jezyk-polski');
    const respObj = currentResp && typeof currentResp === 'object' ? currentResp : {};
    const tidAttr = task ? MH.escapeHtml(task.id) : '';
    const subById = Object.create(null);
    if (task && Array.isArray(task.subItems)) {
      task.subItems.forEach(function (s) {
        subById[s.id] = s;
      });
    }
    const key = task ? MH.getAnswerKeyForTask(task.id) : null;
    const neutralFallbackPh =
      key && key.isInterval
        ? 'Wpisz przedział...'
        : task && task.type === 'numeric'
          ? 'Wpisz liczbę...'
          : 'Wpisz odpowiedź...';

    const wrapCls = isInteractive ? 'table-wrap table-wrap--task-form' : 'table-wrap';
    const tblCls = isInteractive ? 'data-table data-table--task-form' : 'data-table';

    return (
      '<div class="' +
      wrapCls +
      '"><table class="' +
      tblCls +
      '"><thead><tr>' +
      tableData.headers
        .map(function (h) {
          return '<th>' + MH.escapeHtml(h) + '</th>';
        })
        .join('') +
      '</tr></thead><tbody>' +
      tableData.rows
        .map(function (r) {
          return (
            '<tr>' +
            r
              .map(function (cell, colIdx) {
                const headerLabel = tableData.headers[colIdx] || '';
                const labelAttr = headerLabel ? ' data-label="' + MH.escapeHtml(headerLabel) + '"' : '';

                if (cell && typeof cell === 'object' && cell.subId) {
                  const sub = subById[cell.subId] || { id: cell.subId, label: headerLabel || cell.subId };
                  const subInputId = 'input-' + task.id + '-' + sub.id;
                  const ph = cell.placeholder || sub.placeholder || neutralFallbackPh;
                  const ariaText = cell.ariaLabel || sub.label || headerLabel || 'Odpowiedź';
                  const inputExtraCls = task.type === 'numeric' ? ' mono' : '';
                  return (
                    '<td class="task-table-cell task-table-cell--input"' +
                    labelAttr +
                    '>' +
                    '<label class="sr-only" for="' +
                    MH.escapeHtml(subInputId) +
                    '">' +
                    MH.escapeHtml(ariaText) +
                    '</label>' +
                    '<input id="' +
                    MH.escapeHtml(subInputId) +
                    '" class="field__control table-cell-input' +
                    inputExtraCls +
                    '" type="text" data-task-id="' +
                    tidAttr +
                    '" data-sub-input="' +
                    MH.escapeHtml(sub.id) +
                    '" placeholder="' +
                    MH.escapeHtml(ph) +
                    '" value="' +
                    MH.escapeHtml(respObj[sub.id] || '') +
                    '" />' +
                    '</td>'
                  );
                }

                if (cell && typeof cell === 'object') {
                  const textHtml = cell.text
                    ? cell.italic
                      ? '<div class="task-table-cell__text' +
                        (cell.poem ? ' task-table-cell__text--poem' : '') +
                        '"><em>' +
                        MH.escapeHtml(cell.text).replace(/\n/g, '<br />') +
                        '</em></div>'
                      : '<div class="task-table-cell__text' +
                        (cell.poem ? ' task-table-cell__text--poem' : '') +
                        '">' +
                        formatPassagesBodyHtml(cell.text) +
                        '</div>'
                    : '';
                  return (
                    '<td class="task-table-cell"' +
                    labelAttr +
                    '>' +
                    '<div class="task-table-cell--multiline">' +
                    (cell.title
                      ? '<div class="task-table-cell__title">' + MH.escapeHtml(cell.title) + '</div>'
                      : '') +
                    textHtml +
                    (cell.author
                      ? '<div class="task-table-cell__author">' + MH.escapeHtml(cell.author) + '</div>'
                      : '') +
                    (cell.source
                      ? '<div class="task-table-cell__source">' +
                        formatTextWithItalics(cell.source, cell.sourceItalics) +
                        '</div>'
                      : '') +
                    '</div>' +
                    '</td>'
                  );
                }

                if (isInteractive || isPolish) {
                  const cellStr = String(cell || '');
                  const isShortCode = cellStr.trim().length <= 4;
                  const tdCls = isShortCode ? 'task-table-cell task-table-cell--code' : 'task-table-cell';
                  return (
                    '<td class="' +
                    tdCls +
                    '"' +
                    labelAttr +
                    '>' +
                    MH.escapeHtml(cellStr).replace(/\n/g, '<br />') +
                    '</td>'
                  );
                }

                return '<td class="mono">' + MH.escapeHtml(cell) + '</td>';
              })
              .join('') +
            '</tr>'
          );
        })
        .join('') +
      '</tbody></table></div>'
    );
  }

  function renderMediaBox(figureSvg, tableData, figureImages, task, currentResp) {
    const imgs = Array.isArray(figureImages) ? figureImages.filter(Boolean) : [];
    if (!figureSvg && !tableData && imgs.length === 0) return '';
    return (
      '<div class="task-figure-box">' +
      (figureSvg || '') +
      imgs
        .map(function (img) {
          return renderImageFigure(img, '');
        })
        .join('') +
      (tableData ? renderTaskTable(tableData, task, currentResp) : '') +
      '</div>'
    );
  }

  function renderEssayTopicsAndRequirements(task) {
    let html = '';
    if (Array.isArray(task.essayTopics) && task.essayTopics.length > 0) {
      html +=
        '<div class="essay-topics-grid">' +
        task.essayTopics
          .map(function (topic, idx) {
            return (
              '<article class="essay-topic-card">' +
              '<div class="essay-topic-card__title">' +
              MH.escapeHtml(topic.label || 'Temat ' + (idx + 1)) +
              '</div>' +
              '<div class="essay-topic-card__prompt">' +
              formatPassagesBodyHtml(topic.prompt || '') +
              '</div>' +
              '</article>'
            );
          })
          .join('') +
        '</div>';
    }
    if (Array.isArray(task.requirements) && task.requirements.length > 0) {
      html +=
        '<div class="essay-requirements-box">' +
        '<div class="essay-requirements-box__title">Wymagania i wskazówki CKE dla wypracowania</div>' +
        '<ul class="essay-requirements-box__list">' +
        task.requirements
          .map(function (req) {
            return '<li>' + MH.escapeHtml(req) + '</li>';
          })
          .join('') +
        '</ul>' +
        '</div>';
    }
    return html;
  }

  function isTaskAnswered(task, resp) {
    if (resp === null || resp === undefined) return false;
    if (task.type === 'multiple_choice') {
      return Array.isArray(resp) && resp.length > 0;
    }
    if (task.type === 'true_false_multi') {
      if (typeof resp !== 'object') return false;
      return (task.statements || []).some(function (st) {
        return Boolean(resp[st.id]);
      });
    }
    if (
      (task.type === 'numeric' || task.type === 'text' || task.type === 'open') &&
      Array.isArray(task.subItems) &&
      task.subItems.length > 0
    ) {
      if (typeof resp !== 'object') return false;
      return task.subItems.some(function (sub) {
        return String(resp[sub.id] || '').trim() !== '';
      });
    }
    return String(resp).trim() !== '';
  }

  function formatUserResponseForDisplay(task, resp) {
    if (!isTaskAnswered(task, resp)) return 'Brak odpowiedzi';
    if (task.type === 'multiple_choice') return resp.join(', ');
    if (task.type === 'true_false_multi') {
      return (task.statements || [])
        .map(function (st, idx) {
          return idx + 1 + ': ' + (resp[st.id] || '—');
        })
        .join(' | ');
    }
    if (
      (task.type === 'numeric' || task.type === 'text' || task.type === 'open') &&
      Array.isArray(task.subItems) &&
      task.subItems.length > 0
    ) {
      return task.subItems
        .map(function (sub, idx) {
          return idx + 1 + ': ' + (resp[sub.id] || '—');
        })
        .join(' | ');
    }
    return String(resp);
  }

  function computeResultSummary(tasks, responses, manualScores) {
    let earnedPoints = 0;
    let maxPoints = 0;
    let correctCount = 0;
    let wrongCount = 0;
    let needsReviewCount = 0;
    let unansweredCount = 0;
    const repeatTaskIds = [];
    const evaluations = {};

    tasks.forEach(function (task) {
      const resp = responses[task.id];
      const manual =
        manualScores && typeof manualScores[task.id] === 'number'
          ? manualScores[task.id]
          : undefined;
      const evalRes = MH.evaluateTaskAnswer(task, resp, manual);
      evaluations[task.id] = evalRes;
      maxPoints += Number(task.maxPoints || 0);

      if (evalRes.status === 'correct') {
        correctCount += 1;
        earnedPoints += Number(evalRes.earnedPoints || 0);
      } else if (evalRes.status === 'partial') {
        earnedPoints += Number(evalRes.earnedPoints || 0);
        repeatTaskIds.push(task.id);
      } else if (evalRes.status === 'wrong') {
        wrongCount += 1;
        repeatTaskIds.push(task.id);
      } else if (evalRes.status === 'unanswered') {
        unansweredCount += 1;
        repeatTaskIds.push(task.id);
      } else if (evalRes.status === 'needs_review' || evalRes.status === 'no_key') {
        needsReviewCount += 1;
        repeatTaskIds.push(task.id);
      }
    });

    const percentage = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 100) : 0;

    return {
      earnedPoints: earnedPoints,
      maxPoints: maxPoints,
      percentage: percentage,
      correctCount: correctCount,
      wrongCount: wrongCount,
      needsReviewCount: needsReviewCount,
      unansweredCount: unansweredCount,
      repeatTaskIds: repeatTaskIds,
      evaluations: evaluations
    };
  }

  function renderMissingSheetView() {
    return (
      '<section class="section section--last">' +
      '<div class="container">' +
      '<div class="empty-box">' +
      '<div class="empty-box__title">Nie znaleziono wybranego arkusza</div>' +
      '<p class="empty-box__desc">Sprawdź listę dostępnych arkuszy CKE lub wróć na stronę główną.</p>' +
      '<div style="margin-top:8px;"><a class="btn btn--primary btn--sm" href="#/arkusze">Przejdź do arkuszy</a></div>' +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  /* ========================================================================
     1. WIDOK WYBORU ARKUSZA (#/arkusz/:sheetId) + RĘCZNE DODAWANIE ZADAŃ
     ======================================================================== */
  function renderTaskBuilderForm() {
    if (!taskEditorOpen) return '';
    return (
      '<div class="editor-panel__body">' +
      '<form id="manual-task-form">' +
      '<div class="editor-form-grid">' +
      '<div class="field">' +
      '<label class="field__label" for="task-num">Numer zadania</label>' +
      '<input id="task-num" class="field__control mono" type="text" placeholder="np. 12 lub 14.1" required />' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="task-type">Typ zadania</label>' +
      '<select id="task-type" class="field__control" required>' +
      '<option value="single_choice">Jednokrotny wybór (A–D)</option>' +
      '<option value="multiple_choice">Wielokrotny wybór</option>' +
      '<option value="true_false_multi">Prawda / Fałsz (stwierdzenia)</option>' +
      '<option value="numeric">Odpowiedź liczbowa</option>' +
      '<option value="text">Odpowiedź tekstowa</option>' +
      '<option value="open">Zadanie otwarte (wymaga oceny)</option>' +
      '</select>' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="task-points">Maks. liczba punktów</label>' +
      '<input id="task-points" class="field__control mono" type="number" min="1" max="20" value="1" required />' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="task-pdf-page">Strona w oryginalnym PDF</label>' +
      '<input id="task-pdf-page" class="field__control mono" type="number" min="1" max="60" placeholder="np. 4" />' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="task-status">Źródło i status weryfikacji</label>' +
      '<select id="task-status" class="field__control">' +
      '<option value="official_cke">Oficjalna odpowiedź CKE</option>' +
      '<option value="editorial_verified">Opracowanie MaturaHub (bez klucza CKE)</option>' +
      '<option value="ai_unverified">Wyjaśnienie AI (nieweryfikowane)</option>' +
      '<option value="none">Brak odpowiedzi CKE i rozwiązania</option>' +
      '</select>' +
      '</div>' +
      '<div class="field">' +
      '<label class="field__label" for="task-answer">Poprawna odpowiedź / wzorzec</label>' +
      '<input id="task-answer" class="field__control" type="text" placeholder="np. B, albo A,C, albo PF, albo 4,5" />' +
      '</div>' +
      '</div>' +
      '<div class="field" style="margin-top:12px;">' +
      '<label class="field__label" for="task-prompt">Treść zadania</label>' +
      '<textarea id="task-prompt" class="open-textarea" style="min-height:90px;" placeholder="Wpisz treść zadania z arkusza CKE..." required></textarea>' +
      '</div>' +
      '<div class="field" style="margin-top:12px;">' +
      '<label class="field__label" for="task-options-raw">Opcje lub stwierdzenia (po jednej w linii, np. A: 16)</label>' +
      '<textarea id="task-options-raw" class="open-textarea" style="min-height:80px;" placeholder="A: opcja 1&#10;B: opcja 2&#10;C: opcja 3&#10;D: opcja 4"></textarea>' +
      '</div>' +
      '<div class="field" style="margin-top:12px;">' +
      '<label class="field__label" for="task-criteria">Kryteria oceniania CKE (po jednym w linii)</label>' +
      '<textarea id="task-criteria" class="open-textarea" style="min-height:70px;" placeholder="1 pkt – odpowiedź poprawna.&#10;0 pkt – odpowiedź niepoprawna."></textarea>' +
      '</div>' +
      '<div class="field" style="margin-top:12px;">' +
      '<label class="field__label" for="task-steps">Wyjaśnienie krok po kroku (po jednym etapie w linii)</label>' +
      '<textarea id="task-steps" class="open-textarea" style="min-height:70px;" placeholder="Krok 1...&#10;Krok 2..."></textarea>' +
      '</div>' +
      '<div class="editor-form-actions">' +
      '<span style="font-size:12.5px;color:var(--text-muted);">Zadanie zostanie zapisane lokalnie dla tego arkusza. Dla zadań bez klucza system nie przyzna punktów automatycznie.</span>' +
      '<button type="submit" class="btn btn--primary btn--sm">Zapisz zadanie</button>' +
      '</div>' +
      '</form>' +
      '</div>'
    );
  }

  function renderSheetHubPage(sheetId) {
    stopActiveTimer();
    const sheet = MH.getExamSheetById(decodeURIComponent(sheetId));
    if (!sheet) return renderMissingSheetView();

    const tasks = MH.getTasksForSheet(sheet.id);
    const totalPoints = tasks.reduce(function (acc, t) {
      return acc + Number(t.maxPoints || 0);
    }, 0);
    const learnSession = MH.loadActiveSession(sheet.id, 'nauka');
    const examSession = MH.loadActiveSession(sheet.id, 'egzamin');
    const history = MH.getResultsForSheet(sheet.id);
    const progress =
      typeof MH.getSheetProgressStatus === 'function'
        ? MH.getSheetProgressStatus(sheet.id)
        : null;
    const defaultMins = MH.getSheetDurationMinutes(sheet);

    const historyHtml =
      history.length > 0
        ? '<div class="section-head" style="margin-top:36px;margin-bottom:14px;">' +
          '<div><span class="section-kicker">Historia podejść</span><h2 class="section-title">Zapisane wyniki dla tego arkusza</h2></div>' +
          '</div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Tryb</th><th>Data</th><th>Wynik punktowy</th><th>Procent</th><th>Akcja</th></tr></thead><tbody>' +
          history
            .map(function (res) {
              return (
                '<tr>' +
                '<td data-label="Tryb">' +
                (res.mode === 'egzamin' ? 'Tryb egzaminacyjny' : 'Tryb nauki') +
                '</td>' +
                '<td data-label="Data" class="mono">' +
                MH.escapeHtml((res.finishedAt || '').slice(0, 16).replace('T', ' ')) +
                '</td>' +
                '<td data-label="Wynik" class="mono">' +
                res.summary.earnedPoints +
                ' / ' +
                res.summary.maxPoints +
                ' pkt</td>' +
                '<td data-label="Procent" class="mono">' +
                res.summary.percentage +
                '%</td>' +
                '<td data-label="Podsumowanie"><a class="action-link" href="#/arkusz/' +
                encodeURIComponent(sheet.id) +
                '/wynik/' +
                encodeURIComponent(res.id) +
                '">Zobacz przegląd</a></td>' +
                '</tr>'
              );
            })
            .join('') +
          '</tbody></table></div>'
        : '';

    const customTasksList = tasks.filter(function (t) {
      return Boolean(t.isCustom);
    });

    const customTasksHtml =
      customTasksList.length > 0
        ? '<div style="margin-top:16px;"><strong style="font-size:13px;">Zadania dodane ręcznie:</strong>' +
          '<div class="table-actions" style="margin-top:8px;">' +
          customTasksList
            .map(function (t) {
              return (
                '<button type="button" class="action-link action-link--muted" data-remove-custom-task="' +
                MH.escapeHtml(t.id) +
                '">Usuń Zad. ' +
                MH.escapeHtml(t.taskNumber) +
                '</button>'
              );
            })
            .join('') +
          '</div></div>'
        : '';

    return (
      '<section class="page-header">' +
      '<div class="container">' +
      '<nav class="breadcrumbs" aria-label="Ścieżka nawigacji">' +
      '<a href="#/">Strona główna</a><span>/</span>' +
      '<a href="#/przedmiot/' +
      MH.escapeHtml(sheet.subjectSlug) +
      '">' +
      MH.escapeHtml(sheet.subjectName) +
      '</a><span>/</span>' +
      '<span class="mono">' +
      MH.escapeHtml(sheet.code) +
      '</span>' +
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
      '<div class="page-header__meta">' +
      '<span class="tag mono">' +
      MH.escapeHtml(sheet.code) +
      '</span>' +
      '<span class="tag">' +
      tasks.length +
      ' zadań online (' +
      totalPoints +
      ' pkt)</span>' +
      (sheet.maxPoints
        ? '<span class="tag">Pełny arkusz CKE: ' + sheet.maxPoints + ' pkt · ' + defaultMins + ' min</span>'
        : '') +
      (progress && progress.state === 'completed'
        ? '<span class="tag tag--verified" id="hub-progress-tag">Ukończono: ' +
          progress.percentage +
          '% (' +
          progress.earnedPoints +
          ' / ' +
          progress.maxPoints +
          ' pkt)</span>'
        : progress && progress.state === 'in_progress'
          ? '<span class="tag" id="hub-progress-tag">W trakcie: ' +
            progress.answeredCount +
            ' / ' +
            progress.totalTasks +
            ' zadań</span>'
          : '<span class="tag" id="hub-progress-tag">Nierozwiązany (0%)</span>') +
      '</div>' +
      '</div>' +
      '<div class="table-actions">' +
      (tasks.length > 0 || (progress && progress.hasAnyProgress)
        ? '<button type="button" class="btn btn--secondary btn--sm" data-restart-sheet="' +
          MH.escapeHtml(sheet.id) +
          '">Rozpocznij od nowa</button>'
        : '') +
      '<a class="btn btn--secondary btn--sm" href="#/rozwiazania/' +
      encodeURIComponent(sheet.id) +
      '">Baza odpowiedzi (' +
      MH.getSolutionsForSheet(sheet.id).length +
      ')</a>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section class="section section--last">' +
      '<div class="container">' +
      '<div class="mode-grid">' +
      '<article class="mode-card">' +
      '<div>' +
      '<span class="mode-card__kicker">Opcja A · Dokumenty oficjalne</span>' +
      '<h2 class="mode-card__title">Otwórz oryginalny arkusz PDF CKE</h2>' +
      '<p class="mode-card__desc">' +
      'Przejdź bezpośrednio do oficjalnego pliku PDF opublikowanego przez Centralną Komisję Egzaminacyjną oraz oryginalnych zasad oceniania.' +
      '</p>' +
      '</div>' +
      '<div class="table-actions">' +
      (sheet.pdfUrl
        ? '<a class="btn btn--secondary btn--sm" href="' +
          MH.escapeHtml(sheet.pdfUrl) +
          '" target="_blank" rel="noopener noreferrer">Otwórz arkusz PDF ' +
          MH.getIcon('external') +
          '</a>'
        : '') +
      (sheet.scoringUrl
        ? '<a class="btn btn--secondary btn--sm" href="' +
          MH.escapeHtml(sheet.scoringUrl) +
          '" target="_blank" rel="noopener noreferrer">Zasady oceniania CKE ' +
          MH.getIcon('external') +
          '</a>'
        : '') +
      (sheet.sourceUrl
        ? '<a class="btn btn--ghost btn--sm" href="' +
          MH.escapeHtml(sheet.sourceUrl) +
          '" target="_blank" rel="noopener noreferrer">Źródło CKE</a>'
        : '') +
      '</div>' +
      '</article>' +
      '<article class="mode-card">' +
      '<div>' +
      '<span class="mode-card__kicker">Opcja B · Interfejs egzaminacyjny</span>' +
      '<h2 class="mode-card__title">Rozwiązuj online</h2>' +
      '<p class="mode-card__desc">' +
      (tasks.length > 0
        ? 'Wybierz tryb nauki (sprawdzanie na bieżąco i wyjaśnienia) albo tryb egzaminacyjny z zegarem i pełnym podsumowaniem.'
        : 'Ten arkusz nie ma jeszcze zdigitalizowanych zadań. Możesz otworzyć tryb online z podglądem PDF lub dodać zadania ręcznie poniżej.') +
      '</p>' +
      '<div class="mode-subgrid">' +
      '<div class="mode-option">' +
      '<div class="mode-option__title">Tryb nauki</div>' +
      '<p class="mode-option__desc">Sprawdzanie odpowiedzi przy każdym zadaniu, oficjalne kryteria CKE i wyjaśnienia krok po kroku.</p>' +
      '<a class="btn btn--primary btn--sm" href="#/arkusz/' +
      encodeURIComponent(sheet.id) +
      '/nauka">' +
      ((progress ? progress.hasLearnProgress : Boolean(learnSession)) ? 'Wznów naukę' : 'Rozpocznij naukę') +
      '</a>' +
      '</div>' +
      '<div class="mode-option">' +
      '<div class="mode-option__title">Tryb egzaminacyjny</div>' +
      '<p class="mode-option__desc">Zegar odliczający czas, brak podpowiedzi podczas rozwiązywania, autozapis i podsumowanie punktowe.</p>' +
      '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">' +
      '<label class="sr-only" for="exam-duration-select">Czas trwania</label>' +
      '<select id="exam-duration-select" class="field__control" style="height:32px;width:auto;font-size:12px;">' +
      '<option value="' +
      defaultMins +
      '">' +
      defaultMins +
      ' min (standard)</option>' +
      '<option value="60">60 min</option>' +
      '<option value="45">45 min</option>' +
      '<option value="15">15 min (krótka sesja)</option>' +
      '</select>' +
      '<button type="button" class="btn btn--primary btn--sm" id="start-exam-btn">' +
      ((progress ? progress.hasExamProgress : Boolean(examSession)) ? 'Wznów egzamin' : 'Start egzaminu') +
      '</button>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</article>' +
      '</div>' +
      '<div class="editor-panel">' +
      '<div class="editor-panel__head">' +
      '<div>' +
      '<strong style="font-size:14px;">Ręczne dodawanie i sprawdzanie zadań arkusza</strong>' +
      '<div style="font-size:12.5px;color:var(--text-muted);">Dodaj zweryfikowane zadania (zamknięte, liczbowe, tekstowe lub otwarte) wraz z kryteriami CKE.</div>' +
      '</div>' +
      '<button type="button" class="btn btn--secondary btn--sm" id="toggle-task-editor">' +
      (taskEditorOpen ? 'Zwiń formularz' : 'Dodaj zadanie ręcznie') +
      '</button>' +
      '</div>' +
      '<div id="task-editor-container">' +
      renderTaskBuilderForm() +
      '</div>' +
      '</div>' +
      customTasksHtml +
      historyHtml +
      '</div>' +
      '</section>'
    );
  }

  function bindSheetHubEvents(sheetId) {
    const decodedId = decodeURIComponent(sheetId);
    const sheet = MH.getExamSheetById(decodedId);
    if (!sheet) return;

    const startExamBtn = document.getElementById('start-exam-btn');
    const durationSelect = document.getElementById('exam-duration-select');
    const toggleBtn = document.getElementById('toggle-task-editor');
    const editorContainer = document.getElementById('task-editor-container');

    if (startExamBtn) {
      startExamBtn.addEventListener('click', function () {
        const mins = durationSelect ? Number(durationSelect.value) : MH.getSheetDurationMinutes(sheet);
        const existing = MH.loadActiveSession(sheet.id, 'egzamin');
        if (!existing) {
          MH.saveActiveSession(sheet.id, 'egzamin', {
            currentIndex: 0,
            responses: {},
            manualScores: {},
            durationMinutes: mins,
            endTimestamp: Date.now() + mins * 60 * 1000
          });
        }
        global.location.hash = '#/arkusz/' + encodeURIComponent(sheet.id) + '/egzamin';
      });
    }

    function bindForm() {
      const form = document.getElementById('manual-task-form');
      if (!form) return;
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const taskNum = document.getElementById('task-num').value.trim();
        const type = document.getElementById('task-type').value;
        const maxPoints = Number(document.getElementById('task-points').value) || 1;
        const pdfPageRaw = document.getElementById('task-pdf-page').value;
        const pdfPage = pdfPageRaw ? Number(pdfPageRaw) : null;
        const status = document.getElementById('task-status').value;
        const answerRaw = document.getElementById('task-answer').value.trim();
        const prompt = document.getElementById('task-prompt').value.trim();
        const optionsRaw = document.getElementById('task-options-raw').value.trim();
        const criteriaRaw = document.getElementById('task-criteria').value.trim();
        const stepsRaw = document.getElementById('task-steps').value.trim();

        const taskId = 'custom-task-' + Date.now();
        const existingCount = MH.getTasksForSheet(sheet.id).length;

        const newTask = {
          id: taskId,
          sheetId: sheet.id,
          taskNumber: taskNum,
          orderIndex: existingCount + 1,
          type: type,
          maxPoints: maxPoints,
          prompt: prompt,
          pdfPage: pdfPage,
          requiresPdfReference: Boolean(pdfPage),
          isCustom: true
        };

        if ((type === 'single_choice' || type === 'multiple_choice') && optionsRaw) {
          newTask.options = optionsRaw
            .split('\n')
            .map(function (line) {
              return line.trim();
            })
            .filter(Boolean)
            .map(function (line, idx) {
              const parts = line.split(':');
              if (parts.length >= 2) {
                return { key: parts[0].trim(), label: parts.slice(1).join(':').trim() };
              }
              return { key: String.fromCharCode(65 + idx), label: line };
            });
        } else if (type === 'true_false_multi' && optionsRaw) {
          newTask.statements = optionsRaw
            .split('\n')
            .map(function (line) {
              return line.trim();
            })
            .filter(Boolean)
            .map(function (line, idx) {
              return { id: 's' + (idx + 1), text: line };
            });
        }

        MH.addCustomTask(newTask);

        if (status !== 'none' && (answerRaw || criteriaRaw || stepsRaw)) {
          const criteriaList = criteriaRaw
            ? criteriaRaw
                .split('\n')
                .map(function (s) {
                  return s.trim();
                })
                .filter(Boolean)
            : [];
          const stepsList = stepsRaw
            ? stepsRaw
                .split('\n')
                .map(function (s) {
                  return s.trim();
                })
                .filter(Boolean)
            : [];
          const accepted = answerRaw
            ? answerRaw.split(',').map(function (s) {
                return s.trim();
              })
            : [];

          MH.saveCustomKey(taskId, {
            taskId: taskId,
            officialAnswer: answerRaw || null,
            acceptedValues: accepted,
            sourceType: status,
            sourceLabel:
              status === 'official_cke'
                ? 'Dodano ręcznie na podstawie CKE (' + sheet.code + ')'
                : 'Opracowanie MaturaHub (' + sheet.code + ')',
            scoringUrl: status === 'official_cke' ? sheet.scoringUrl || sheet.sourceUrl || '' : '',
            criteria: criteriaList,
            explanation:
              stepsList.length > 0
                ? {
                    verificationStatus: status,
                    summary: '',
                    steps: stepsList,
                    pointsBreakdown: 'Maksymalnie ' + maxPoints + ' pkt'
                  }
                : null
          });
        }

        taskEditorOpen = false;
        if (typeof MH.renderCurrentRoute === 'function') {
          MH.renderCurrentRoute();
        }
      });
    }

    if (toggleBtn && editorContainer) {
      toggleBtn.addEventListener('click', function () {
        taskEditorOpen = !taskEditorOpen;
        toggleBtn.textContent = taskEditorOpen ? 'Zwiń formularz' : 'Dodaj zadanie ręcznie';
        editorContainer.innerHTML = renderTaskBuilderForm();
        bindForm();
      });
    }

    document.querySelectorAll('[data-remove-custom-task]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const tid = btn.getAttribute('data-remove-custom-task');
        if (tid) {
          MH.removeCustomTask(tid);
          if (typeof MH.renderCurrentRoute === 'function') {
            MH.renderCurrentRoute();
          }
        }
      });
    });

    bindForm();
  }

  /* ========================================================================
     2. INTERAKTYWNY INTERFEJS ROZWIĄZYWANIA (TRYB NAUKI / EGZAMINACYJNY)
     ======================================================================== */
  function initWorkspaceState(sheet, mode) {
    const saved = MH.loadActiveSession(sheet.id, mode);
    const defaultDuration = MH.getSheetDurationMinutes(sheet);
    const tasks = MH.getTasksForSheet(sheet.id);
    const groups = groupTasksByMainNumber(tasks);

    if (saved) {
      workspaceState = {
        sheetId: sheet.id,
        mode: mode,
        currentIndex: Math.min(saved.currentIndex || 0, Math.max(0, groups.length - 1)),
        responses: saved.responses || {},
        manualScores: saved.manualScores || {},
        checkedMap: saved.checkedMap || {},
        revealedMap: saved.revealedMap || {},
        showPdfPanel: Boolean(saved.showPdfPanel),
        endTimestamp: saved.endTimestamp || Date.now() + defaultDuration * 60 * 1000,
        durationMinutes: saved.durationMinutes || defaultDuration
      };
    } else {
      workspaceState = {
        sheetId: sheet.id,
        mode: mode,
        currentIndex: 0,
        responses: {},
        manualScores: {},
        checkedMap: {},
        revealedMap: {},
        showPdfPanel: false,
        endTimestamp:
          mode === 'egzamin' ? Date.now() + defaultDuration * 60 * 1000 : null,
        durationMinutes: defaultDuration
      };
      persistWorkspaceSession();
    }
  }

  function persistWorkspaceSession() {
    if (!workspaceState.sheetId) return;
    MH.saveActiveSession(workspaceState.sheetId, workspaceState.mode, {
      currentIndex: workspaceState.currentIndex,
      responses: workspaceState.responses,
      manualScores: workspaceState.manualScores,
      checkedMap: workspaceState.checkedMap,
      revealedMap: workspaceState.revealedMap,
      showPdfPanel: workspaceState.showPdfPanel,
      endTimestamp: workspaceState.endTimestamp,
      durationMinutes: workspaceState.durationMinutes
    });
  }

  function countWords(text) {
    const trimmed = String(text || '').trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }

  function renderTaskInputArea(task, currentResp) {
    const tidAttr = MH.escapeHtml(task.id);

    if (task.type === 'single_choice') {
      return (
        '<div class="choice-list" role="radiogroup" aria-label="Wybierz jedną odpowiedź dla zadania ' +
        MH.escapeHtml(task.taskNumber) +
        '">' +
        (task.options || [])
          .map(function (opt) {
            const selected = currentResp === opt.key;
            const hasRichOption =
              (Array.isArray(opt.poemLines) && opt.poemLines.length > 0) || Boolean(opt.citation);
            let bodyHtml = '';
            if (hasRichOption) {
              const poemHtml =
                Array.isArray(opt.poemLines) && opt.poemLines.length > 0
                  ? '<div class="choice-item__poem">' +
                    opt.poemLines
                      .map(function (line) {
                        return MH.escapeHtml(line);
                      })
                      .join('<br />') +
                    '</div>'
                  : '<span>' + MH.escapeHtml(opt.label) + '</span>';
              const citationHtml = opt.citation
                ? '<div class="choice-item__citation">' +
                  formatTextWithItalics(opt.citation, opt.citationItalics) +
                  '</div>'
                : '';
              bodyHtml = '<span class="choice-item__body">' + poemHtml + citationHtml + '</span>';
            } else {
              bodyHtml = '<span>' + MH.escapeHtml(opt.label) + '</span>';
            }
            return (
              '<button type="button" class="choice-item' +
              (hasRichOption ? ' choice-item--multiline' : '') +
              (selected ? ' is-selected' : '') +
              '" data-task-id="' +
              tidAttr +
              '" data-choice-single="' +
              MH.escapeHtml(opt.key) +
              '" aria-pressed="' +
              String(selected) +
              '">' +
              '<span class="choice-item__key">' +
              MH.escapeHtml(opt.key) +
              '</span>' +
              bodyHtml +
              '</button>'
            );
          })
          .join('') +
        '</div>' +
        renderFootnotesBlock(task.afterOptionsFootnotes)
      );
    }

    if (task.type === 'multiple_choice') {
      const selectedArr = Array.isArray(currentResp) ? currentResp : [];
      return (
        '<div class="choice-list" role="group" aria-label="Wybierz wszystkie poprawne odpowiedzi dla zadania ' +
        MH.escapeHtml(task.taskNumber) +
        '">' +
        (task.options || [])
          .map(function (opt) {
            const selected = selectedArr.indexOf(opt.key) !== -1;
            return (
              '<button type="button" class="choice-item' +
              (selected ? ' is-selected' : '') +
              '" data-task-id="' +
              tidAttr +
              '" data-choice-multi="' +
              MH.escapeHtml(opt.key) +
              '" aria-pressed="' +
              String(selected) +
              '">' +
              '<span class="choice-item__key">' +
              MH.escapeHtml(opt.key) +
              '</span>' +
              '<span>' +
              MH.escapeHtml(opt.label) +
              '</span>' +
              '</button>'
            );
          })
          .join('') +
        '</div>'
      );
    }

    if (task.type === 'true_false_multi') {
      const respObj = currentResp && typeof currentResp === 'object' ? currentResp : {};
      return (
        '<div class="choice-list">' +
        (task.statements || [])
          .map(function (st) {
            const val = respObj[st.id] || '';
            return (
              '<div class="tf-row">' +
              '<span>' +
              MH.escapeHtml(st.text) +
              '</span>' +
              '<div class="tf-buttons">' +
              '<button type="button" class="tf-btn' +
              (val === 'P' ? ' is-selected' : '') +
              '" data-task-id="' +
              tidAttr +
              '" data-tf-id="' +
              MH.escapeHtml(st.id) +
              '" data-tf-val="P">P</button>' +
              '<button type="button" class="tf-btn' +
              (val === 'F' ? ' is-selected' : '') +
              '" data-task-id="' +
              tidAttr +
              '" data-tf-id="' +
              MH.escapeHtml(st.id) +
              '" data-tf-val="F">F</button>' +
              '</div>' +
              '</div>'
            );
          })
          .join('') +
        '</div>'
      );
    }

    function getNeutralPlaceholder(t) {
      const k = MH.getAnswerKeyForTask(t.id);
      if (k && k.isInterval) return 'Wpisz przedział...';
      return t.type === 'numeric' ? 'Wpisz liczbę...' : 'Wpisz odpowiedź...';
    }

    if (
      (task.type === 'numeric' || task.type === 'text' || task.type === 'open') &&
      Array.isArray(task.subItems) &&
      task.subItems.length > 0
    ) {
      if (task.inputInTable && task.tableData) {
        return '';
      }
      const respObj = currentResp && typeof currentResp === 'object' ? currentResp : {};
      const neutralFallbackPh = getNeutralPlaceholder(task);
      return (
        '<div class="choice-list">' +
        task.subItems
          .map(function (sub) {
            const subInputId = 'input-' + task.id + '-' + sub.id;
            return (
              '<div class="field">' +
              '<label class="field__label" for="' +
              MH.escapeHtml(subInputId) +
              '">' +
              MH.escapeHtml(sub.label) +
              '</label>' +
              '<input id="' +
              MH.escapeHtml(subInputId) +
              '" class="field__control mono" type="text" data-task-id="' +
              tidAttr +
              '" data-sub-input="' +
              MH.escapeHtml(sub.id) +
              '" placeholder="' +
              MH.escapeHtml(sub.placeholder || neutralFallbackPh) +
              '" value="' +
              MH.escapeHtml(respObj[sub.id] || '') +
              '" />' +
              '</div>'
            );
          })
          .join('') +
        '</div>'
      );
    }

    if (task.type === 'numeric' || task.type === 'text') {
      const neutralFallbackPh = getNeutralPlaceholder(task);
      const directInputId = 'input-direct-' + task.id;
      return (
        '<div class="field">' +
        '<label class="field__label" for="' +
        MH.escapeHtml(directInputId) +
        '">' +
        (task.type === 'numeric' ? 'Twoja odpowiedź liczbowa' : 'Twoja odpowiedź') +
        '</label>' +
        '<input id="' +
        MH.escapeHtml(directInputId) +
        '" class="field__control' +
        (task.type === 'numeric' ? ' mono' : '') +
        '" type="text" data-direct-input="' +
        tidAttr +
        '" placeholder="' +
        MH.escapeHtml(task.placeholder || neutralFallbackPh) +
        '" value="' +
        MH.escapeHtml(currentResp || '') +
        '" />' +
        '</div>'
      );
    }

    const openInputId = 'input-open-' + task.id;
    const openWcId = 'open-word-count-' + task.id;
    const openStatusId = 'open-word-status-' + task.id;
    const minWords = Number(task.minWords || 0);
    const currentWc = countWords(currentResp);
    const isLongEssay = minWords >= 200 || Number(task.maxPoints || 0) >= 20;

    const openLabel =
      task.openLabel ||
      (isLongEssay
        ? 'Twoje wypracowanie (zadanie otwarte — wypowiedź argumentacyjna)'
        : task.showWordCount
          ? 'Twoja wypowiedź pisemna (zadanie otwarte)'
          : 'Twoje rozwiązanie i odpowiedź (zadanie otwarte)');

    let minWordsHtml = '';
    if (minWords > 0) {
      const meets = currentWc >= minWords;
      minWordsHtml =
        '<span>Wymagane minimum CKE: <span class="mono">co najmniej ' +
        minWords +
        ' wyrazów</span></span>' +
        '<span id="' +
        MH.escapeHtml(openStatusId) +
        '" class="' +
        (meets ? 'word-count-status--ok' : 'word-count-status--short') +
        '">' +
        (meets
          ? 'Wymagana długość spełniona (≥ ' + minWords + ' wyrazów)'
          : 'Brakuje ' + (minWords - currentWc) + ' do minimum ' + minWords + ' wyrazów') +
        '</span>';
    } else if (task.wordCountRange) {
      minWordsHtml =
        '<span>Limit CKE: <span class="mono">' +
        MH.escapeHtml(task.wordCountRange) +
        '</span></span>';
    }

    /* open */
    return (
      '<div class="field">' +
      '<label class="field__label" for="' +
      MH.escapeHtml(openInputId) +
      '">' +
      MH.escapeHtml(openLabel) +
      '</label>' +
      '<textarea id="' +
      MH.escapeHtml(openInputId) +
      '" class="open-textarea' +
      (isLongEssay ? ' open-textarea--essay' : '') +
      '" data-open-input="' +
      tidAttr +
      '"' +
      (minWords > 0 ? ' data-min-words="' + minWords + '"' : '') +
      ' placeholder="' +
      MH.escapeHtml(
        task.placeholder ||
          (isLongEssay
            ? 'Wpisz numer wybranego tematu (np. Temat 1) i napisz wypracowanie zgodnie z wymaganiami CKE...'
            : 'Zapisz swój tok rozumowania, argumentację i odpowiedź...')
      ) +
      '">' +
      MH.escapeHtml(currentResp || '') +
      '</textarea>' +
      (task.showWordCount || minWords > 0
        ? '<div class="word-count-bar"><span>Liczba wyrazów: <strong class="mono" id="' +
          MH.escapeHtml(openWcId) +
          '">' +
          currentWc +
          '</strong></span>' +
          minWordsHtml +
          '</div>'
        : '') +
      '</div>'
    );
  }

  function renderSelfScorePicker(task, activeScore, isResultView) {
    const maxPts = Number(task.maxPoints || 1);
    const tid = MH.escapeHtml(task.id);
    if (maxPts <= 10) {
      return (
        '<div class="table-actions">' +
        Array.from({ length: maxPts + 1 }, function (_, pts) {
          const isSel = activeScore === pts;
          if (isResultView) {
            return (
              '<button type="button" class="action-link' +
              (isSel ? ' action-link--primary' : '') +
              '" data-result-score-task="' +
              tid +
              '" data-result-score-pts="' +
              pts +
              '">' +
              pts +
              ' pkt</button>'
            );
          }
          return (
            '<button type="button" class="action-link' +
            (isSel ? ' action-link--primary' : '') +
            '" data-task-id="' +
            tid +
            '" data-self-score="' +
            pts +
            '">' +
            pts +
            ' pkt</button>'
          );
        }).join('') +
        '</div>'
      );
    }

    const inputAttr = isResultView
      ? 'data-result-score-input="' + tid + '"'
      : 'data-self-score-input="' + tid + '"';
    const saveAttr = isResultView
      ? 'data-result-score-save="' + tid + '"'
      : 'data-self-score-save="' + tid + '"';
    const curVal = typeof activeScore === 'number' ? String(activeScore) : '';
    return (
      '<div class="table-actions" style="align-items:center;">' +
      '<input type="number" class="field__control mono" style="width:92px;height:32px;" min="0" max="' +
      maxPts +
      '" step="1" ' +
      inputAttr +
      ' value="' +
      MH.escapeHtml(curVal) +
      '" placeholder="0–' +
      maxPts +
      '" />' +
      '<button type="button" class="btn btn--secondary btn--sm" ' +
      saveAttr +
      '>Zapisz ocenę</button>' +
      '<span class="tag mono">' +
      (curVal !== '' ? curVal + ' / ' + maxPts + ' pkt' : 'Skala 0–' + maxPts + ' pkt') +
      '</span>' +
      '</div>'
    );
  }

  function renderLearnFeedback(task) {
    const key = MH.getAnswerKeyForTask(task.id);
    const isChecked = Boolean(workspaceState.checkedMap[task.id]);
    const isRevealed = Boolean(workspaceState.revealedMap[task.id]);

    if (!isChecked && !isRevealed) return '';

    const evalRes = isChecked
      ? MH.evaluateTaskAnswer(
          task,
          workspaceState.responses[task.id],
          workspaceState.manualScores[task.id]
        )
      : null;

    let boxClass = 'feedback-box';
    if (evalRes) {
      if (evalRes.status === 'correct') boxClass += ' feedback-box--correct';
      else if (evalRes.status === 'wrong' || evalRes.status === 'unanswered')
        boxClass += ' feedback-box--wrong';
      else if (evalRes.status === 'needs_review' || evalRes.status === 'partial')
        boxClass += ' feedback-box--review';
    }

    if (!key) {
      return (
        '<div class="' +
        boxClass +
        '">' +
        (evalRes
          ? '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
            '<strong>' +
            MH.escapeHtml(evalRes.message) +
            '</strong>' +
            '<span class="tag tag--pending">Brak klucza CKE</span>' +
            '</div>'
          : '') +
        '<div style="font-size:14px;"><strong>Oficjalna odpowiedź CKE:</strong> Brak oficjalnej odpowiedzi CKE dla tego zadania.</div>' +
        '<div style="font-size:13.5px;color:var(--text-secondary);"><strong>Rozwiązanie i wyjaśnienie:</strong> Rozwiązanie w przygotowaniu</div>' +
        '<div style="font-size:12px;color:var(--text-muted);">Źródło: Brak oficjalnych danych CKE w bazie dla tego zadania.</div>' +
        '</div>'
      );
    }

    const hasOfficialAnswer = key.sourceType === 'official_cke' && Boolean(key.officialAnswer);
    const keyStatus = MH.formatVerificationStatus(hasOfficialAnswer ? 'official_cke' : key.sourceType);
    const expStatus =
      key.explanation && key.explanation.verificationStatus
        ? MH.formatVerificationStatus(key.explanation.verificationStatus)
        : null;

    const criteriaHtml = (key.criteria || [])
      .map(function (c) {
        return '<li>' + MH.escapeHtml(c) + '</li>';
      })
      .join('');

    const stepsHtml =
      key.explanation && Array.isArray(key.explanation.steps) && key.explanation.steps.length > 0
        ? key.explanation.steps
            .map(function (st) {
              return '<li>' + MH.escapeHtml(st) + '</li>';
            })
            .join('')
        : '';

    const openHasAnswer = isTaskAnswered(task, workspaceState.responses[task.id]);
    const selfScoreControls =
      task.type === 'open' && hasOfficialAnswer
        ? openHasAnswer
          ? '<div style="margin-top:8px;padding-top:10px;border-top:1px solid var(--border-hairline);">' +
            '<span style="font-size:12.5px;font-weight:600;display:block;margin-bottom:6px;">Samoocena zadania otwartego według kryteriów CKE:</span>' +
            renderSelfScorePicker(task, workspaceState.manualScores[task.id], false) +
            '</div>'
          : '<div style="margin-top:8px;padding-top:10px;border-top:1px solid var(--border-hairline);font-size:12.5px;color:var(--text-secondary);">' +
            'Wpisz swoje rozwiązanie w polu powyżej, aby przypisać samoocenę (0–' +
            MH.escapeHtml(task.maxPoints) +
            ' pkt) według kryteriów CKE.' +
            '</div>'
        : '';

    return (
      '<div class="' +
      boxClass +
      '">' +
      (evalRes
        ? '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
          '<strong>' +
          MH.escapeHtml(evalRes.message) +
          '</strong>' +
          '<span class="tag mono">' +
          (evalRes.earnedPoints === null ? 'Do oceny' : evalRes.earnedPoints + ' / ' + evalRes.maxPoints + ' pkt') +
          '</span>' +
          '</div>'
        : '') +
      '<div class="table-actions">' +
      '<span class="tag ' +
      (hasOfficialAnswer ? 'tag--verified' : 'tag--pending') +
      '">' +
      MH.escapeHtml(hasOfficialAnswer ? keyStatus : 'Brak oficjalnej odpowiedzi CKE') +
      '</span>' +
      (stepsHtml && expStatus && expStatus !== keyStatus
        ? '<span class="tag">' + MH.escapeHtml(expStatus) + '</span>'
        : '') +
      '</div>' +
      '<div style="font-size:14px;"><strong>Oficjalna odpowiedź CKE:</strong> ' +
      (hasOfficialAnswer
        ? MH.escapeHtml(key.officialAnswer)
        : '<span style="color:var(--text-secondary);">Brak oficjalnej odpowiedzi CKE.</span>') +
      '</div>' +
      (!hasOfficialAnswer && key.officialAnswer
        ? '<div style="font-size:14px;"><strong>Proponowana odpowiedź (' +
          MH.escapeHtml(keyStatus) +
          '):</strong> ' +
          MH.escapeHtml(key.officialAnswer) +
          '</div>'
        : '') +
      (criteriaHtml
        ? '<div><strong style="font-size:13.5px;">Kryteria oceniania CKE:</strong><ul class="criteria-list">' +
          criteriaHtml +
          '</ul></div>'
        : '') +
      (stepsHtml
        ? '<div><strong style="font-size:13.5px;">Rozwiązanie i wyjaśnienie (' +
          MH.escapeHtml(expStatus || keyStatus) +
          '):</strong>' +
          (key.explanation && key.explanation.summary
            ? '<p style="font-size:13px;color:var(--text-secondary);margin-top:3px;">' +
              MH.escapeHtml(key.explanation.summary) +
              '</p>'
            : '') +
          '<ol class="solution-steps" style="margin-top:6px;">' +
          stepsHtml +
          '</ol></div>'
        : '<div style="font-size:13.5px;color:var(--text-secondary);"><strong>Rozwiązanie i wyjaśnienie:</strong> Rozwiązanie w przygotowaniu</div>') +
      selfScoreControls +
      '<div class="results-bar" style="margin-bottom:0;font-size:12px;">' +
      '<span>Źródło: ' +
      MH.escapeHtml(key.sourceLabel || (hasOfficialAnswer ? 'CKE' : 'Opracowanie MaturaHub')) +
      '</span>' +
      (key.scoringUrl
        ? '<a class="action-link" href="' +
          MH.escapeHtml(key.scoringUrl) +
          '" target="_blank" rel="noopener noreferrer">Zasady oceniania PDF ' +
          MH.getIcon('external') +
          '</a>'
        : '') +
      '</div>' +
      '</div>'
    );
  }

  function renderPdfReferencePanel(sheet, task) {
    const pageNum = task && task.pdfPage ? task.pdfPage : 1;
    const directPageUrl = sheet.pdfUrl ? sheet.pdfUrl + '#page=' + pageNum : '';

    return (
      '<aside class="pdf-ref-panel" aria-label="Oryginalny arkusz PDF CKE">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
      '<strong style="font-size:13.5px;">Oryginalna strona PDF CKE</strong>' +
      '<span class="tag mono">Str. ' +
      pageNum +
      '</span>' +
      '</div>' +
      '<p style="font-size:12.5px;color:var(--text-secondary);">' +
      'Serwer CKE blokuje bezpośrednie osadzanie zewnętrznych ramek (X-Frame-Options). Otwórz stronę ' +
      pageNum +
      ' w nowej karcie albo wczytaj pobrany plik PDF z dysku, aby wyświetlić go tutaj obok zadania.' +
      '</p>' +
      (directPageUrl
        ? '<a class="btn btn--secondary btn--sm" href="' +
          MH.escapeHtml(directPageUrl) +
          '" target="_blank" rel="noopener noreferrer">Otwórz str. ' +
          pageNum +
          ' w PDF CKE ' +
          MH.getIcon('external') +
          '</a>'
        : '') +
      '<div class="field">' +
      '<label class="field__label" for="local-pdf-loader">Wczytaj lokalny PDF obok zadania</label>' +
      '<input id="local-pdf-loader" type="file" accept="application/pdf" class="field__control" style="padding-top:6px;font-size:12px;" />' +
      '</div>' +
      (localPdfObjectUrl
        ? '<iframe class="pdf-embed-frame" src="' +
          MH.escapeHtml(localPdfObjectUrl + '#page=' + pageNum) +
          '" title="Podgląd lokalnego pliku PDF"></iframe>'
        : '') +
      '</aside>'
    );
  }

  function renderSolvePage(sheetId, mode) {
    stopActiveTimer();
    const sheet = MH.getExamSheetById(decodeURIComponent(sheetId));
    if (!sheet) return renderMissingSheetView();

    const safeMode = mode === 'egzamin' ? 'egzamin' : 'nauka';
    initWorkspaceState(sheet, safeMode);

    const tasks = MH.getTasksForSheet(sheet.id);

    if (tasks.length === 0) {
      return (
        '<section class="page-header">' +
        '<div class="container">' +
        '<div class="page-header__row">' +
        '<div>' +
        '<h1 class="page-header__title">' +
        MH.escapeHtml(sheet.subjectName) +
        ' (' +
        sheet.year +
        ') — Tryb online</h1>' +
        '<p class="page-header__desc">Brak zdigitalizowanych zadań dla arkusza <span class="mono">' +
        MH.escapeHtml(sheet.code) +
        '</span>.</p>' +
        '</div>' +
        '<a class="btn btn--secondary btn--sm" href="#/arkusz/' +
        encodeURIComponent(sheet.id) +
        '">Wróć do wyboru opcji</a>' +
        '</div>' +
        '</div>' +
        '</section>' +
        '<section class="section section--last">' +
        '<div class="container">' +
        '<div class="empty-box">' +
        '<div class="empty-box__title">Ten arkusz nie ma jeszcze wprowadzonych zadań online</div>' +
        '<p class="empty-box__desc">Nie generujemy fikcyjnych zadań. Możesz otworzyć oryginalny PDF CKE poniżej albo wrócić do widoku arkusza i dodać zadania ręcznie.</p>' +
        '<div class="table-actions" style="margin-top:8px;">' +
        '<a class="btn btn--primary btn--sm" href="#/arkusz/' +
        encodeURIComponent(sheet.id) +
        '">Dodaj zadania ręcznie</a>' +
        (sheet.pdfUrl
          ? '<a class="btn btn--secondary btn--sm" href="' +
            MH.escapeHtml(sheet.pdfUrl) +
            '" target="_blank" rel="noopener noreferrer">Otwórz oryginalny PDF CKE</a>'
          : '') +
        '</div>' +
        '</div>' +
        '</div>' +
        '</section>'
      );
    }

    const groups = groupTasksByMainNumber(tasks);
    const safeGroupIdx = Math.min(Math.max(0, workspaceState.currentIndex || 0), groups.length - 1);
    workspaceState.currentIndex = safeGroupIdx;
    const activeGroup = groups[safeGroupIdx] || groups[0];
    const groupItems = activeGroup.items;
    const isGroupMode = activeGroup.isGrouped;
    const representativeTask = groupItems[0];

    const answeredCount = tasks.filter(function (t) {
      return isTaskAnswered(t, workspaceState.responses[t.id]);
    }).length;
    const progressPct = tasks.length > 0 ? Math.round((answeredCount / tasks.length) * 100) : 0;
    const shouldShowPdf =
      workspaceState.showPdfPanel || Boolean(activeGroup.requiresPdfReference);

    const pillsHtml = groups
      .map(function (g, idx) {
        const isCurrent = idx === safeGroupIdx;
        const answeredInGroup = g.items.filter(function (item) {
          return isTaskAnswered(item, workspaceState.responses[item.id]);
        }).length;
        let cls = 'task-pill';
        if (answeredInGroup === g.items.length && g.items.length > 0) {
          cls += ' is-answered';
        } else if (answeredInGroup > 0) {
          cls += ' is-partial';
        }
        if (safeMode === 'nauka') {
          const evals = g.items
            .filter(function (item) {
              return Boolean(workspaceState.checkedMap[item.id]);
            })
            .map(function (item) {
              return MH.evaluateTaskAnswer(
                item,
                workspaceState.responses[item.id],
                workspaceState.manualScores[item.id]
              );
            });
          if (evals.length > 0) {
            const anyWrong = evals.some(function (ev) {
              return ev.status === 'wrong' || ev.status === 'unanswered';
            });
            const allCorrect =
              evals.length === g.items.length &&
              evals.every(function (ev) {
                return ev.status === 'correct';
              });
            if (anyWrong) cls += ' is-wrong';
            else if (allCorrect) cls += ' is-correct';
          }
        }
        if (isCurrent) cls += ' is-current';
        const pillTitle =
          g.items.length > 1
            ? 'Zadanie ' +
              g.majorNumber +
              ' (' +
              g.items[0].taskNumber +
              '–' +
              g.items[g.items.length - 1].taskNumber +
              ')'
            : 'Zadanie ' + g.majorNumber;
        return (
          '<button type="button" class="' +
          cls +
          '" data-goto-task="' +
          idx +
          '" title="' +
          MH.escapeHtml(pillTitle) +
          '">' +
          MH.escapeHtml(g.majorNumber) +
          '</button>'
        );
      })
      .join('');

    const remainingSecs =
      safeMode === 'egzamin' && workspaceState.endTimestamp
        ? Math.max(0, Math.floor((workspaceState.endTimestamp - Date.now()) / 1000))
        : 0;

    let stageContentHtml = '';
    if (activeGroup.sharedAudioTask && typeof MH.renderAudioPlayer === 'function') {
      stageContentHtml += MH.renderAudioPlayer(activeGroup.sharedAudioTask, sheet);
    }

    if (!isGroupMode) {
      const singleTask = representativeTask;
      const singleKey = MH.getAnswerKeyForTask(singleTask.id);
      const revealBtnLabel =
        singleKey && singleKey.sourceType === 'official_cke'
          ? 'Pokaż odpowiedź i wyjaśnienie CKE'
          : 'Pokaż odpowiedź i wyjaśnienie';

      stageContentHtml +=
        '<p class="task-stage__prompt">' +
        MH.escapeHtml(singleTask.prompt) +
        '</p>' +
        renderTaskPassagesOrBlocks(singleTask, false) +
        renderEssayTopicsAndRequirements(singleTask) +
        (singleTask.mathExpression
          ? '<div class="task-stage__math">' + MH.escapeHtml(singleTask.mathExpression) + '</div>'
          : '') +
        renderMediaBox(
          singleTask.figureSvg,
          singleTask.tableData,
          singleTask.figureImages,
          singleTask,
          workspaceState.responses[singleTask.id]
        ) +
        renderTaskInputArea(singleTask, workspaceState.responses[singleTask.id]) +
        (safeMode === 'nauka'
          ? '<div class="table-actions">' +
            '<button type="button" class="btn btn--primary btn--sm" id="check-current-task-btn" data-check-task="' +
            MH.escapeHtml(singleTask.id) +
            '">Sprawdź odpowiedź</button>' +
            '<button type="button" class="btn btn--secondary btn--sm" id="reveal-current-task-btn" data-reveal-task="' +
            MH.escapeHtml(singleTask.id) +
            '">' +
            (workspaceState.revealedMap[singleTask.id]
              ? 'Ukryj odpowiedź i wyjaśnienie'
              : revealBtnLabel) +
            '</button>' +
            '</div>' +
            renderLearnFeedback(singleTask)
          : '');
    } else {
      /* Zadanie wieloczęściowe z podpunktami (np. 4.1–4.4, 5.1–5.7, 12.1–12.3) */
      const prompts = groupItems.map(function (it) {
        return String(it.prompt || '').trim();
      });
      const allExactSamePrompt = prompts.every(function (p) {
        return p && p === prompts[0];
      });

      let sharedPrompt = '';
      let subPromptMode = 'full';
      if (allExactSamePrompt) {
        sharedPrompt = prompts[0];
        subPromptMode = 'none';
      } else {
        const firstSentences = prompts.map(function (p) {
          const m = p.match(/^[^.?!]+[.?!]/);
          return m ? m[0].trim() : '';
        });
        const commonSentence = firstSentences[0];
        const allShareFirstSentence =
          Boolean(commonSentence) &&
          firstSentences.every(function (s, idx) {
            return s === commonSentence && prompts[idx].length > s.length + 2;
          });
        if (allShareFirstSentence) {
          sharedPrompt = commonSentence;
          subPromptMode = 'remainder';
        }
      }

      if (sharedPrompt) {
        stageContentHtml += '<p class="task-stage__prompt">' + MH.escapeHtml(sharedPrompt) + '</p>';
      }

      /* Deduplikacja bloków tekstowych (passageBlocks) i klasycznego passage */
      const baseBlocks = Array.isArray(groupItems[0].passageBlocks)
        ? groupItems[0].passageBlocks
        : null;
      const baseBlocksKey = baseBlocks && baseBlocks.length > 0 ? JSON.stringify(baseBlocks) : '';
      const allShareBlocksPrefix =
        Boolean(baseBlocksKey) &&
        groupItems.every(function (it) {
          const cur = Array.isArray(it.passageBlocks) ? it.passageBlocks : [];
          return (
            cur.length >= baseBlocks.length &&
            JSON.stringify(cur.slice(0, baseBlocks.length)) === baseBlocksKey
          );
        });

      const basePassage = String(groupItems[0].passage || '').trim();
      const baseTitle = groupItems[0].passageTitle || '';
      const allShareBasePrefix =
        !allShareBlocksPrefix &&
        Boolean(basePassage) &&
        groupItems.every(function (it) {
          const p = String(it.passage || '').trim();
          return p === basePassage || p.indexOf(basePassage) === 0;
        });

      if (allShareBlocksPrefix) {
        stageContentHtml += renderPassageBlocks(baseBlocks, false);
      } else if (allShareBasePrefix) {
        stageContentHtml += renderPassageBox(baseTitle, basePassage);
      }

      const svgItems = groupItems
        .map(function (it) {
          return it.figureSvg || '';
        })
        .filter(Boolean);
      const allShareSvg =
        svgItems.length > 1 &&
        svgItems.every(function (svg) {
          return svg === svgItems[0];
        });

      const tableItems = groupItems
        .map(function (it) {
          return it.tableData && !it.inputInTable ? JSON.stringify(it.tableData) : '';
        })
        .filter(Boolean);
      const allShareTable =
        tableItems.length > 1 &&
        tableItems.every(function (tbl) {
          return tbl === tableItems[0];
        });

      const imgItems = groupItems
        .map(function (it) {
          return Array.isArray(it.figureImages) && it.figureImages.length > 0
            ? JSON.stringify(it.figureImages)
            : '';
        })
        .filter(Boolean);
      const allShareImgs =
        imgItems.length > 1 &&
        imgItems.every(function (im) {
          return im === imgItems[0];
        });

      if (allShareSvg || allShareTable || allShareImgs) {
        stageContentHtml += renderMediaBox(
          allShareSvg ? svgItems[0] : '',
          allShareTable ? JSON.parse(tableItems[0]) : null,
          allShareImgs ? JSON.parse(imgItems[0]) : null
        );
      }

      let lastRenderedExtra = '';
      let lastRenderedExtraBlocksKey = '';
      let lastInlinePassage = '';
      let lastInlineBlocksKey = '';
      let lastInlineSvg = allShareSvg ? svgItems[0] : '';
      let lastInlineTable = allShareTable ? tableItems[0] : '';
      let lastInlineImgs = allShareImgs ? imgItems[0] : '';

      stageContentHtml +=
        '<div class="subtask-list">' +
        groupItems
          .map(function (item) {
            let itemTopHtml = '';
            const curBlocks = Array.isArray(item.passageBlocks) ? item.passageBlocks : null;
            const curBlocksKey = curBlocks && curBlocks.length > 0 ? JSON.stringify(curBlocks) : '';
            const curPassage = String(item.passage || '').trim();

            if (allShareBlocksPrefix) {
              const extraBlocks = curBlocks ? curBlocks.slice(baseBlocks.length) : [];
              const extraKey = extraBlocks.length > 0 ? JSON.stringify(extraBlocks) : '';
              if (extraKey && extraKey !== lastRenderedExtraBlocksKey) {
                lastRenderedExtraBlocksKey = extraKey;
                itemTopHtml += renderPassageBlocks(extraBlocks, true);
              }
            } else if (curBlocksKey) {
              if (curBlocksKey !== lastInlineBlocksKey) {
                lastInlineBlocksKey = curBlocksKey;
                itemTopHtml += renderPassageBlocks(curBlocks, true);
              }
            } else if (allShareBasePrefix) {
              const suffix = curPassage === basePassage ? '' : curPassage.slice(basePassage.length).trim();
              if (suffix && suffix !== lastRenderedExtra) {
                lastRenderedExtra = suffix;
                itemTopHtml += renderPassageBox('', suffix, 'subtask-extra-passage');
              }
            } else if (curPassage && curPassage !== lastInlinePassage) {
              lastInlinePassage = curPassage;
              itemTopHtml += renderPassageBox(
                item.passageTitle || '',
                curPassage,
                'subtask-extra-passage'
              );
            }

            const curSvg = item.figureSvg || '';
            const curTableStr =
              item.tableData && !item.inputInTable ? JSON.stringify(item.tableData) : '';
            const curImgsStr =
              Array.isArray(item.figureImages) && item.figureImages.length > 0
                ? JSON.stringify(item.figureImages)
                : '';
            const showSvg = curSvg && curSvg !== lastInlineSvg ? curSvg : '';
            const showTable = curTableStr && curTableStr !== lastInlineTable ? item.tableData : null;
            const showImgs = curImgsStr && curImgsStr !== lastInlineImgs ? item.figureImages : null;
            if (curSvg) lastInlineSvg = curSvg;
            if (curTableStr) lastInlineTable = curTableStr;
            if (curImgsStr) lastInlineImgs = curImgsStr;
            if (showSvg || showTable || showImgs) {
              itemTopHtml += renderMediaBox(showSvg, showTable, showImgs);
            }

            let subPromptText = '';
            if (subPromptMode === 'full') {
              subPromptText = String(item.prompt || '').trim();
            } else if (subPromptMode === 'remainder') {
              subPromptText = String(item.prompt || '')
                .trim()
                .slice(sharedPrompt.length)
                .trim();
            }

            const isRev = Boolean(workspaceState.revealedMap[item.id]);
            const inlineInteractiveTableHtml =
              item.inputInTable && item.tableData
                ? renderMediaBox(
                    '',
                    item.tableData,
                    null,
                    item,
                    workspaceState.responses[item.id]
                  )
                : '';
            return (
              itemTopHtml +
              '<article class="subtask-card" id="subtask-' +
              MH.escapeHtml(item.id) +
              '">' +
              '<div class="subtask-card__head">' +
              '<strong class="subtask-card__num">Podpunkt ' +
              MH.escapeHtml(item.taskNumber) +
              '</strong>' +
              '<span class="tag mono">' +
              MH.escapeHtml(item.maxPoints) +
              ' pkt</span>' +
              '</div>' +
              (subPromptText
                ? '<div class="subtask-card__prompt">' + MH.escapeHtml(subPromptText) + '</div>'
                : '') +
              inlineInteractiveTableHtml +
              renderEssayTopicsAndRequirements(item) +
              (item.mathExpression
                ? '<div class="task-stage__math">' + MH.escapeHtml(item.mathExpression) + '</div>'
                : '') +
              renderTaskInputArea(item, workspaceState.responses[item.id]) +
              (safeMode === 'nauka'
                ? '<div class="table-actions">' +
                  '<button type="button" class="btn btn--primary btn--sm" data-check-task="' +
                  MH.escapeHtml(item.id) +
                  '">Sprawdź</button>' +
                  '<button type="button" class="btn btn--secondary btn--sm" data-reveal-task="' +
                  MH.escapeHtml(item.id) +
                  '">' +
                  (isRev ? 'Ukryj odpowiedź' : 'Pokaż odpowiedź') +
                  '</button>' +
                  '</div>' +
                  renderLearnFeedback(item)
                : '') +
              '</article>'
            );
          })
          .join('') +
        '</div>';

      if (safeMode === 'nauka') {
        const allRevealed = groupItems.every(function (it) {
          return Boolean(workspaceState.revealedMap[it.id]);
        });
        stageContentHtml +=
          '<div class="table-actions">' +
          '<button type="button" class="btn btn--primary btn--sm" id="check-group-tasks-btn">Sprawdź całe zadanie ' +
          MH.escapeHtml(activeGroup.majorNumber) +
          '</button>' +
          '<button type="button" class="btn btn--secondary btn--sm" id="reveal-group-tasks-btn">' +
          (allRevealed ? 'Ukryj wszystkie odpowiedzi' : 'Pokaż wszystkie odpowiedzi') +
          '</button>' +
          '</div>';
      }
    }

    const pdfBadgeLabel = formatGroupPdfLabel(activeGroup.pdfPages);

    return (
      '<div class="exam-topbar">' +
      '<div class="container">' +
      '<div class="exam-topbar__row">' +
      '<div class="exam-meta">' +
      '<span class="exam-meta__title">' +
      MH.escapeHtml(sheet.subjectName) +
      ' · ' +
      MH.escapeHtml(sheet.year) +
      ' · Formuła ' +
      MH.escapeHtml(sheet.formula) +
      ' · ' +
      MH.escapeHtml(MH.formatLevelLabel(sheet.level)) +
      '</span>' +
      '<span class="exam-meta__sub">' +
      (safeMode === 'egzamin'
        ? 'Tryb egzaminacyjny — odpowiedzi oraz podpowiedzi są zablokowane do czasu zakończenia'
        : 'Tryb nauki — możesz sprawdzać odpowiedzi i wyjaśnienia na bieżąco') +
      '</span>' +
      '</div>' +
      '<div class="exam-controls">' +
      (safeMode === 'egzamin'
        ? '<span id="exam-timer-display" class="exam-timer' +
          (remainingSecs <= 300 ? ' exam-timer--warning' : '') +
          '" aria-live="polite">' +
          formatDurationClock(remainingSecs) +
          '</span>'
        : '') +
      '<button type="button" class="btn btn--secondary btn--sm" id="toggle-pdf-panel-btn">' +
      (shouldShowPdf ? 'Ukryj panel PDF' : 'Panel PDF CKE') +
      '</button>' +
      '<button type="button" class="btn btn--primary btn--sm" id="finish-attempt-btn">' +
      (safeMode === 'egzamin' ? 'Zakończ egzamin' : 'Zakończ i podsumuj') +
      '</button>' +
      '</div>' +
      '</div>' +
      '<div class="exam-progress-wrap">' +
      '<div class="exam-progress-track"><div class="exam-progress-fill" style="width:' +
      progressPct +
      '%;"></div></div>' +
      '<span class="exam-progress-text">Zadanie ' +
      (safeGroupIdx + 1) +
      ' z ' +
      groups.length +
      ' · Postęp: ' +
      progressPct +
      '% · Zapisano odpowiedzi: ' +
      answeredCount +
      '/' +
      tasks.length +
      '</span>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<section class="exam-workspace">' +
      '<div class="container">' +
      '<div class="exam-grid' +
      (shouldShowPdf ? ' exam-grid--with-pdf' : '') +
      '">' +
      '<aside class="exam-nav-panel" aria-label="Nawigacja po zadaniach">' +
      '<div class="exam-nav-panel__title">Zadania w arkuszu</div>' +
      '<div class="task-pills">' +
      pillsHtml +
      '</div>' +
      '<a class="action-link action-link--muted" href="#/arkusz/' +
      encodeURIComponent(sheet.id) +
      '" style="justify-content:center;">Powrót do opcji arkusza</a>' +
      '</aside>' +
      '<div class="task-stage">' +
      '<div class="task-stage__head">' +
      '<h1 class="task-stage__num">Zadanie ' +
      MH.escapeHtml(activeGroup.majorNumber) +
      '</h1>' +
      '<div class="table-actions">' +
      '<span class="tag mono">Maks. ' +
      MH.escapeHtml(activeGroup.maxPoints) +
      ' pkt</span>' +
      (pdfBadgeLabel
        ? '<span class="tag mono">' + MH.escapeHtml(pdfBadgeLabel) + '</span>'
        : '') +
      '</div>' +
      '</div>' +
      stageContentHtml +
      '<div class="task-stage__footer">' +
      '<button type="button" class="btn btn--secondary btn--sm" id="prev-task-btn"' +
      (safeGroupIdx === 0 ? ' disabled' : '') +
      '>Poprzednie zadanie</button>' +
      '<button type="button" class="btn btn--secondary btn--sm" id="next-task-btn"' +
      (safeGroupIdx >= groups.length - 1 ? ' disabled' : '') +
      '>Następne zadanie</button>' +
      '</div>' +
      '</div>' +
      (shouldShowPdf ? renderPdfReferencePanel(sheet, representativeTask) : '') +
      '</div>' +
      '</div>' +
      '<div id="mh-image-lightbox" class="mh-lightbox" hidden role="dialog" aria-modal="true" aria-labelledby="mh-lightbox-title">' +
      '<div class="mh-lightbox__dialog">' +
      '<div class="mh-lightbox__head">' +
      '<span id="mh-lightbox-title" class="mh-lightbox__title">Powiększenie ilustracji</span>' +
      '<button type="button" class="btn btn--secondary btn--sm" id="mh-lightbox-close" aria-label="Zamknij podgląd">Zamknij</button>' +
      '</div>' +
      '<div class="mh-lightbox__body">' +
      '<img id="mh-lightbox-img" class="mh-lightbox__img" src="" alt="" />' +
      '</div>' +
      '<div id="mh-lightbox-foot" class="mh-lightbox__foot" hidden></div>' +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  function finishAttemptAndNavigate(sheet, autoExpired) {
    stopActiveTimer();
    const tasks = MH.getTasksForSheet(sheet.id);
    const summary = computeResultSummary(
      tasks,
      workspaceState.responses,
      workspaceState.manualScores
    );

    const resultRecord = {
      id: 'res-' + Date.now(),
      sheetId: sheet.id,
      mode: workspaceState.mode,
      finishedAt: new Date().toISOString(),
      autoExpired: Boolean(autoExpired),
      responses: Object.assign({}, workspaceState.responses),
      manualScores: Object.assign({}, workspaceState.manualScores),
      summary: summary
    };

    MH.saveCompletedResult(resultRecord);
    MH.clearActiveSession(sheet.id, workspaceState.mode);

    global.location.hash =
      '#/arkusz/' +
      encodeURIComponent(sheet.id) +
      '/wynik/' +
      encodeURIComponent(resultRecord.id);
  }

  function bindSolveEvents(sheetId, mode) {
    const sheet = MH.getExamSheetById(decodeURIComponent(sheetId));
    if (!sheet) return;

    const tasks = MH.getTasksForSheet(sheet.id);
    if (tasks.length === 0) return;

    const groups = groupTasksByMainNumber(tasks);
    const safeGroupIdx = Math.min(Math.max(0, workspaceState.currentIndex || 0), groups.length - 1);
    const activeGroup = groups[safeGroupIdx] || groups[0];
    const currentTask = activeGroup.items[0];
    const safeMode = mode === 'egzamin' ? 'egzamin' : 'nauka';

    function rerenderWorkspace() {
      const mainRoot = document.getElementById('app-main');
      if (!mainRoot) return;
      mainRoot.innerHTML = renderSolvePage(sheet.id, safeMode);
      bindSolveEvents(sheet.id, safeMode);
    }

    if (safeMode === 'egzamin' && workspaceState.endTimestamp) {
      activeTimerInterval = global.setInterval(function () {
        const timerEl = document.getElementById('exam-timer-display');
        const rem = Math.max(0, Math.floor((workspaceState.endTimestamp - Date.now()) / 1000));
        if (timerEl) {
          timerEl.textContent = formatDurationClock(rem);
          timerEl.classList.toggle('exam-timer--warning', rem <= 300);
        }
        if (rem <= 0) {
          finishAttemptAndNavigate(sheet, true);
        }
      }, 1000);
    }

    document.querySelectorAll('[data-goto-task]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = Number(btn.getAttribute('data-goto-task'));
        if (!isNaN(idx) && idx >= 0 && idx < groups.length) {
          workspaceState.currentIndex = idx;
          persistWorkspaceSession();
          rerenderWorkspace();
        }
      });
    });

    const prevBtn = document.getElementById('prev-task-btn');
    const nextBtn = document.getElementById('next-task-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (workspaceState.currentIndex > 0) {
          workspaceState.currentIndex -= 1;
          persistWorkspaceSession();
          rerenderWorkspace();
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (workspaceState.currentIndex < groups.length - 1) {
          workspaceState.currentIndex += 1;
          persistWorkspaceSession();
          rerenderWorkspace();
        }
      });
    }

    /* Obsługa odpowiedzi (obsługuje pojedyncze zadania i zgrupowane podpunkty) */
    document.querySelectorAll('[data-choice-single]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const tid = btn.getAttribute('data-task-id') || currentTask.id;
        workspaceState.responses[tid] = btn.getAttribute('data-choice-single');
        persistWorkspaceSession();
        rerenderWorkspace();
      });
    });

    document.querySelectorAll('[data-choice-multi]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const tid = btn.getAttribute('data-task-id') || currentTask.id;
        const key = btn.getAttribute('data-choice-multi');
        const prev = Array.isArray(workspaceState.responses[tid])
          ? workspaceState.responses[tid].slice()
          : [];
        const idx = prev.indexOf(key);
        if (idx === -1) prev.push(key);
        else prev.splice(idx, 1);
        workspaceState.responses[tid] = prev;
        persistWorkspaceSession();
        rerenderWorkspace();
      });
    });

    document.querySelectorAll('[data-tf-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const tid = btn.getAttribute('data-task-id') || currentTask.id;
        const stId = btn.getAttribute('data-tf-id');
        const val = btn.getAttribute('data-tf-val');
        const curr = Object.assign({}, workspaceState.responses[tid] || {});
        curr[stId] = val;
        workspaceState.responses[tid] = curr;
        persistWorkspaceSession();
        rerenderWorkspace();
      });
    });

    function updateLiveProgressLabel() {
      const label = document.querySelector('.exam-progress-text');
      const fill = document.querySelector('.exam-progress-fill');
      const answeredCount = tasks.filter(function (t) {
        return isTaskAnswered(t, workspaceState.responses[t.id]);
      }).length;
      const pct = tasks.length > 0 ? Math.round((answeredCount / tasks.length) * 100) : 0;
      if (fill) {
        fill.style.width = pct + '%';
      }
      if (label) {
        label.textContent =
          'Zadanie ' +
          (safeGroupIdx + 1) +
          ' z ' +
          groups.length +
          ' · Postęp: ' +
          pct +
          '% · Zapisano odpowiedzi: ' +
          answeredCount +
          '/' +
          tasks.length;
      }
    }

    document.querySelectorAll('[data-sub-input]').forEach(function (inp) {
      inp.addEventListener('input', function (e) {
        const tid = inp.getAttribute('data-task-id') || currentTask.id;
        const subId = inp.getAttribute('data-sub-input');
        const curr = Object.assign({}, workspaceState.responses[tid] || {});
        curr[subId] = e.target.value;
        workspaceState.responses[tid] = curr;
        persistWorkspaceSession();
        updateLiveProgressLabel();
      });
    });

    document.querySelectorAll('[data-direct-input]').forEach(function (directInp) {
      directInp.addEventListener('input', function (e) {
        const tid = directInp.getAttribute('data-direct-input') || currentTask.id;
        workspaceState.responses[tid] = e.target.value;
        persistWorkspaceSession();
        updateLiveProgressLabel();
      });
    });

    document.querySelectorAll('[data-open-input]').forEach(function (openArea) {
      openArea.addEventListener('input', function (e) {
        const tid = openArea.getAttribute('data-open-input') || currentTask.id;
        workspaceState.responses[tid] = e.target.value;
        const wc = countWords(e.target.value);
        const wcEl = document.getElementById('open-word-count-' + tid);
        if (wcEl) {
          wcEl.textContent = String(wc);
        }
        const statusEl = document.getElementById('open-word-status-' + tid);
        if (statusEl) {
          const minW = Number(openArea.getAttribute('data-min-words') || 0);
          if (minW > 0) {
            const meets = wc >= minW;
            statusEl.className = meets ? 'word-count-status--ok' : 'word-count-status--short';
            statusEl.textContent = meets
              ? 'Wymagana długość spełniona (≥ ' + minW + ' wyrazów)'
              : 'Brakuje ' + (minW - wc) + ' do minimum ' + minW + ' wyrazów';
          }
        }
        persistWorkspaceSession();
        updateLiveProgressLabel();
      });
    });

    if (activeGroup.sharedAudioTask && typeof MH.bindAudioPlayerEvents === 'function') {
      MH.bindAudioPlayerEvents(activeGroup.sharedAudioTask, sheet);
    }

    /* Tryb nauki: sprawdzanie i wyjaśnienia pojedynczego podpunktu lub całego zadania */
    document.querySelectorAll('[data-check-task]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const tid = btn.getAttribute('data-check-task') || currentTask.id;
        workspaceState.checkedMap[tid] = true;
        persistWorkspaceSession();
        rerenderWorkspace();
      });
    });

    document.querySelectorAll('[data-reveal-task]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const tid = btn.getAttribute('data-reveal-task') || currentTask.id;
        workspaceState.revealedMap[tid] = !workspaceState.revealedMap[tid];
        persistWorkspaceSession();
        rerenderWorkspace();
      });
    });

    const checkGroupBtn = document.getElementById('check-group-tasks-btn');
    if (checkGroupBtn) {
      checkGroupBtn.addEventListener('click', function () {
        activeGroup.items.forEach(function (item) {
          workspaceState.checkedMap[item.id] = true;
        });
        persistWorkspaceSession();
        rerenderWorkspace();
      });
    }

    const revealGroupBtn = document.getElementById('reveal-group-tasks-btn');
    if (revealGroupBtn) {
      revealGroupBtn.addEventListener('click', function () {
        const allRev = activeGroup.items.every(function (item) {
          return Boolean(workspaceState.revealedMap[item.id]);
        });
        activeGroup.items.forEach(function (item) {
          workspaceState.revealedMap[item.id] = !allRev;
        });
        persistWorkspaceSession();
        rerenderWorkspace();
      });
    }

    document.querySelectorAll('[data-self-score]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const tid = btn.getAttribute('data-task-id') || currentTask.id;
        workspaceState.manualScores[tid] = Number(btn.getAttribute('data-self-score'));
        workspaceState.checkedMap[tid] = true;
        persistWorkspaceSession();
        rerenderWorkspace();
      });
    });

    document.querySelectorAll('[data-self-score-save]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const tid = btn.getAttribute('data-self-score-save');
        const inp = document.querySelector('[data-self-score-input="' + tid + '"]');
        if (!tid || !inp) return;
        const targetTask = tasks.find(function (t) {
          return t.id === tid;
        });
        const maxPts = Number((targetTask && targetTask.maxPoints) || 35);
        const rawVal = Number(inp.value);
        if (!isNaN(rawVal)) {
          workspaceState.manualScores[tid] = Math.max(0, Math.min(maxPts, Math.round(rawVal)));
          workspaceState.checkedMap[tid] = true;
          persistWorkspaceSession();
          rerenderWorkspace();
        }
      });
    });

    /* Panel PDF */
    const togglePdfBtn = document.getElementById('toggle-pdf-panel-btn');
    if (togglePdfBtn) {
      togglePdfBtn.addEventListener('click', function () {
        workspaceState.showPdfPanel = !workspaceState.showPdfPanel;
        persistWorkspaceSession();
        rerenderWorkspace();
      });
    }

    const localPdfInput = document.getElementById('local-pdf-loader');
    if (localPdfInput) {
      localPdfInput.addEventListener('change', function (e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (localPdfObjectUrl) {
          URL.revokeObjectURL(localPdfObjectUrl);
        }
        localPdfObjectUrl = URL.createObjectURL(file);
        workspaceState.showPdfPanel = true;
        rerenderWorkspace();
      });
    }

    /* Powiększanie grafik w zadaniach (Lightbox) */
    const lightboxEl = document.getElementById('mh-image-lightbox');
    const lightboxImg = document.getElementById('mh-lightbox-img');
    const lightboxTitle = document.getElementById('mh-lightbox-title');
    const lightboxFoot = document.getElementById('mh-lightbox-foot');
    const lightboxClose = document.getElementById('mh-lightbox-close');
    let lastZoomTrigger = null;

    function closeLightboxModal() {
      if (!lightboxEl || lightboxEl.hasAttribute('hidden')) return;
      lightboxEl.setAttribute('hidden', '');
      if (lightboxImg) {
        lightboxImg.removeAttribute('src');
        lightboxImg.alt = '';
      }
      if (lastZoomTrigger && typeof lastZoomTrigger.focus === 'function') {
        lastZoomTrigger.focus();
      }
      lastZoomTrigger = null;
    }

    function openLightboxModal(triggerEl) {
      if (!lightboxEl || !lightboxImg) return;
      const src = triggerEl.getAttribute('data-zoom-src');
      if (!src) return;
      lastZoomTrigger = triggerEl;
      lightboxImg.src = src;
      lightboxImg.alt = triggerEl.getAttribute('data-zoom-alt') || 'Powiększona ilustracja';
      if (lightboxTitle) {
        lightboxTitle.textContent = triggerEl.getAttribute('data-zoom-title') || 'Podgląd ilustracji';
      }
      if (lightboxFoot) {
        const credit = triggerEl.getAttribute('data-zoom-credit') || '';
        lightboxFoot.textContent = credit;
        if (credit) {
          lightboxFoot.removeAttribute('hidden');
        } else {
          lightboxFoot.setAttribute('hidden', '');
        }
      }
      lightboxEl.removeAttribute('hidden');
      if (lightboxClose) {
        lightboxClose.focus();
      }
    }

    document.querySelectorAll('[data-zoom-src]').forEach(function (el) {
      el.addEventListener('click', function () {
        openLightboxModal(el);
      });
      if (el.tagName === 'IMG') {
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightboxModal(el);
          }
        });
      }
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightboxModal);
    }
    if (lightboxEl) {
      lightboxEl.addEventListener('click', function (e) {
        if (e.target === lightboxEl) {
          closeLightboxModal();
        }
      });
    }
    removeLightboxKeyListener();
    activeLightboxKeyHandler = function (e) {
      if (e.key === 'Escape') {
        closeLightboxModal();
      }
    };
    document.addEventListener('keydown', activeLightboxKeyHandler);

    /* Zakończenie */
    const finishBtn = document.getElementById('finish-attempt-btn');
    if (finishBtn) {
      finishBtn.addEventListener('click', function () {
        finishAttemptAndNavigate(sheet, false);
      });
    }
  }

  /* ========================================================================
     3. PODSUMOWANIE WYNIKÓW (#/arkusz/:sheetId/wynik/:resultId)
     ======================================================================== */
  function renderResultPage(sheetId, resultId) {
    stopActiveTimer();
    const sheet = MH.getExamSheetById(decodeURIComponent(sheetId));
    const result = MH.getResultById(decodeURIComponent(resultId));

    if (!sheet || !result) {
      return (
        '<section class="section section--last">' +
        '<div class="container">' +
        '<div class="empty-box">' +
        '<div class="empty-box__title">Nie znaleziono zapisanego wyniku</div>' +
        '<p class="empty-box__desc">Możesz wrócić do listy arkuszy i rozpocząć nowe podejście.</p>' +
        '<div style="margin-top:8px;"><a class="btn btn--primary btn--sm" href="#/arkusze">Przejdź do arkuszy</a></div>' +
        '</div>' +
        '</div>' +
        '</section>'
      );
    }

    const tasks = MH.getTasksForSheet(sheet.id);
    const summary = computeResultSummary(tasks, result.responses || {}, result.manualScores || {});

    const repeatHtml =
      summary.repeatTaskIds.length > 0
        ? '<div class="editorial-box" style="margin-bottom:24px;">' +
          '<div class="editorial-box__head">' +
          '<h2 class="editorial-box__title">Zadania do powtórki lub oceny</h2>' +
          '<span class="tag">' +
          summary.repeatTaskIds.length +
          ' zadań</span>' +
          '</div>' +
          '<div class="table-actions">' +
          summary.repeatTaskIds
            .map(function (tid) {
              const t = tasks.find(function (x) {
                return x.id === tid;
              });
              return t
                ? '<a class="action-link" href="#/arkusz/' +
                    encodeURIComponent(sheet.id) +
                    '/wynik/' +
                    encodeURIComponent(result.id) +
                    '" data-scroll-review="review-' +
                    MH.escapeHtml(t.id) +
                    '">Zadanie ' +
                    MH.escapeHtml(t.taskNumber) +
                    '</a>'
                : '';
            })
            .join('') +
          '</div>' +
          '</div>'
        : '';

    const reviewCards = tasks
      .map(function (task) {
        const resp = (result.responses || {})[task.id];
        const ev = summary.evaluations[task.id];
        const key = MH.getAnswerKeyForTask(task.id);

        const hasOfficialKey = Boolean(key) && key.sourceType === 'official_cke' && Boolean(key.officialAnswer);
        const expStatus =
          key && key.explanation && key.explanation.verificationStatus
            ? MH.formatVerificationStatus(key.explanation.verificationStatus)
            : null;

        let statusBadge = '<span class="tag">Brak</span>';
        if (ev.status === 'correct') statusBadge = '<span class="tag tag--correct">Poprawna</span>';
        else if (ev.status === 'wrong' || ev.status === 'unanswered')
          statusBadge = '<span class="tag tag--wrong">Błędna / brak</span>';
        else if (ev.status === 'partial')
          statusBadge = '<span class="tag tag--review">Częściowa</span>';
        else if (ev.status === 'needs_review')
          statusBadge = '<span class="tag tag--review">Wymaga oceny</span>';
        else if (ev.status === 'no_key')
          statusBadge = '<span class="tag tag--pending">Brak klucza CKE</span>';

        const openAnswered = isTaskAnswered(task, resp);
        const selfScoreHtml =
          task.type === 'open' && hasOfficialKey
            ? openAnswered
              ? '<div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-hairline);">' +
                '<span style="font-size:12.5px;font-weight:600;display:block;margin-bottom:6px;">Oceń zadanie otwarte na podstawie kryteriów CKE:</span>' +
                renderSelfScorePicker(task, (result.manualScores || {})[task.id], true) +
                '</div>'
              : '<div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-hairline);font-size:12.5px;color:var(--text-secondary);">' +
                'Nie wpisano odpowiedzi — zgodnie z zasadami oceniania CKE: 0 pkt.' +
                '</div>'
            : '';

        const stepsHtml =
          key && key.explanation && Array.isArray(key.explanation.steps) && key.explanation.steps.length > 0
            ? '<div><strong style="font-size:13.5px;">Rozwiązanie i wyjaśnienie (' +
              MH.escapeHtml(expStatus || MH.formatVerificationStatus(key.sourceType)) +
              '):</strong><ol class="solution-steps" style="margin-top:4px;">' +
              key.explanation.steps
                .map(function (st) {
                  return '<li>' + MH.escapeHtml(st) + '</li>';
                })
                .join('') +
              '</ol></div>'
            : '<div style="font-size:13.5px;color:var(--text-secondary);"><strong>Rozwiązanie i wyjaśnienie:</strong> Rozwiązanie w przygotowaniu</div>';

        const criteriaHtml =
          key && Array.isArray(key.criteria) && key.criteria.length > 0
            ? '<ul class="criteria-list">' +
              key.criteria
                .map(function (c) {
                  return '<li>' + MH.escapeHtml(c) + '</li>';
                })
                .join('') +
              '</ul>'
            : '';

        return (
          '<article class="solution-card" id="review-' +
          MH.escapeHtml(task.id) +
          '">' +
          '<div class="solution-card__head">' +
          '<strong>Zadanie ' +
          MH.escapeHtml(task.taskNumber) +
          ' (' +
          (ev.earnedPoints === null ? '—' : ev.earnedPoints) +
          ' / ' +
          ev.maxPoints +
          ' pkt)</strong>' +
          '<div class="table-actions">' +
          statusBadge +
          '<span class="tag">' +
          MH.escapeHtml(
            hasOfficialKey ? MH.formatVerificationStatus('official_cke') : 'Brak oficjalnej odpowiedzi CKE'
          ) +
          '</span>' +
          '</div>' +
          '</div>' +
          '<div class="solution-card__body">' +
          '<p>' +
          MH.escapeHtml(task.prompt) +
          (task.mathExpression ? ' <strong>' + MH.escapeHtml(task.mathExpression) + '</strong>' : '') +
          '</p>' +
          '<div><strong>Twoja odpowiedź:</strong> ' +
          MH.escapeHtml(formatUserResponseForDisplay(task, resp)) +
          '</div>' +
          '<div><strong>Oficjalna odpowiedź CKE:</strong> ' +
          (hasOfficialKey
            ? MH.escapeHtml(key.officialAnswer)
            : '<span style="color:var(--text-secondary);">Brak oficjalnej odpowiedzi CKE dla tego zadania.</span>') +
          '</div>' +
          (key && !hasOfficialKey && key.officialAnswer
            ? '<div><strong>Proponowana odpowiedź (' +
              MH.escapeHtml(MH.formatVerificationStatus(key.sourceType)) +
              '):</strong> ' +
              MH.escapeHtml(key.officialAnswer) +
              '</div>'
            : '') +
          criteriaHtml +
          stepsHtml +
          '<div style="font-size:12px;color:var(--text-muted);">Źródło: ' +
          MH.escapeHtml((key && key.sourceLabel) || 'Brak oficjalnych danych CKE') +
          '</div>' +
          selfScoreHtml +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    return (
      '<section class="page-header">' +
      '<div class="container">' +
      '<nav class="breadcrumbs" aria-label="Ścieżka nawigacji">' +
      '<a href="#/">Strona główna</a><span>/</span>' +
      '<a href="#/arkusz/' +
      encodeURIComponent(sheet.id) +
      '">' +
      MH.escapeHtml(sheet.code) +
      '</a><span>/</span>' +
      '<span>Podsumowanie</span>' +
      '</nav>' +
      '<div class="page-header__row">' +
      '<div>' +
      '<h1 class="page-header__title">Podsumowanie rozwiązania — ' +
      MH.escapeHtml(sheet.subjectName) +
      ' (' +
      sheet.year +
      ')</h1>' +
      '<p class="page-header__desc">' +
      (result.mode === 'egzamin' ? 'Tryb egzaminacyjny' : 'Tryb nauki') +
      (result.autoExpired ? ' (czas egzaminu upłynął)' : '') +
      ' · Arkusz <span class="mono">' +
      MH.escapeHtml(sheet.code) +
      '</span></p>' +
      '</div>' +
      '<div class="table-actions">' +
      '<a class="btn btn--primary btn--sm" href="#/arkusz/' +
      encodeURIComponent(sheet.id) +
      '">Rozwiąż ponownie</a>' +
      '<a class="btn btn--secondary btn--sm" href="#/arkusze">Inne arkusze</a>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section class="section section--last">' +
      '<div class="container">' +
      '<div class="notice-bar">' +
      'Wynik ma charakter orientacyjny i służy wyłącznie do samodzielnej nauki — nie stanowi oficjalnego wyniku egzaminu maturalnego CKE.' +
      '</div>' +
      '<div class="summary-grid">' +
      '<div class="summary-stat"><span class="summary-stat__label">Zdobyte punkty</span><span class="summary-stat__value">' +
      summary.earnedPoints +
      ' / ' +
      summary.maxPoints +
      '</span></div>' +
      '<div class="summary-stat"><span class="summary-stat__label">Wynik procentowy</span><span class="summary-stat__value">' +
      summary.percentage +
      '%</span></div>' +
      '<div class="summary-stat"><span class="summary-stat__label">Poprawne</span><span class="summary-stat__value">' +
      summary.correctCount +
      '</span></div>' +
      '<div class="summary-stat"><span class="summary-stat__label">Błędne / puste</span><span class="summary-stat__value">' +
      (summary.wrongCount + summary.unansweredCount) +
      '</span></div>' +
      '<div class="summary-stat"><span class="summary-stat__label">Do oceny ręcznej</span><span class="summary-stat__value">' +
      summary.needsReviewCount +
      '</span></div>' +
      '</div>' +
      repeatHtml +
      '<div class="section-head" style="margin-bottom:16px;">' +
      '<div><span class="section-kicker">Przegląd odpowiedzi</span><h2 class="section-title">Wszystkie zadania arkusza</h2></div>' +
      '</div>' +
      reviewCards +
      '</div>' +
      '</section>'
    );
  }

  function bindResultEvents(sheetId, resultId) {
    const decodedSheetId = decodeURIComponent(sheetId);
    const decodedResultId = decodeURIComponent(resultId);
    const sheet = MH.getExamSheetById(decodedSheetId);
    const result = MH.getResultById(decodedResultId);
    if (!sheet || !result) return;

    document.querySelectorAll('[data-scroll-review]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = link.getAttribute('data-scroll-review');
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    document.querySelectorAll('[data-result-score-task]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const taskId = btn.getAttribute('data-result-score-task');
        const pts = Number(btn.getAttribute('data-result-score-pts'));
        const nextManual = Object.assign({}, result.manualScores || {});
        nextManual[taskId] = pts;
        const tasks = MH.getTasksForSheet(sheet.id);
        const updatedSummary = computeResultSummary(tasks, result.responses || {}, nextManual);
        MH.updateResultManualScore(result.id, taskId, pts, updatedSummary);

        const mainRoot = document.getElementById('app-main');
        if (mainRoot) {
          mainRoot.innerHTML = renderResultPage(decodedSheetId, decodedResultId);
          bindResultEvents(decodedSheetId, decodedResultId);
        }
      });
    });
    document.querySelectorAll('[data-result-score-save]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const taskId = btn.getAttribute('data-result-score-save');
        const inp = document.querySelector('[data-result-score-input="' + taskId + '"]');
        if (!taskId || !inp) return;
        const tasks = MH.getTasksForSheet(sheet.id);
        const targetTask = tasks.find(function (t) {
          return t.id === taskId;
        });
        const maxPts = Number((targetTask && targetTask.maxPoints) || 35);
        const rawVal = Number(inp.value);
        if (isNaN(rawVal)) return;
        const pts = Math.max(0, Math.min(maxPts, Math.round(rawVal)));
        const nextManual = Object.assign({}, result.manualScores || {});
        nextManual[taskId] = pts;
        const updatedSummary = computeResultSummary(tasks, result.responses || {}, nextManual);
        MH.updateResultManualScore(result.id, taskId, pts, updatedSummary);

        const mainRoot = document.getElementById('app-main');
        if (mainRoot) {
          mainRoot.innerHTML = renderResultPage(decodedSheetId, decodedResultId);
          bindResultEvents(decodedSheetId, decodedResultId);
        }
      });
    });
  }

  function clearWorkspaceMemory(sheetId) {
    if (!sheetId || workspaceState.sheetId === sheetId) {
      stopActiveTimer();
      workspaceState = {
        sheetId: null,
        mode: 'nauka',
        currentIndex: 0,
        responses: {},
        manualScores: {},
        checkedMap: {},
        revealedMap: {},
        showPdfPanel: false,
        endTimestamp: null,
        durationMinutes: 180
      };
    }
  }

  MH.groupTasksForSheet = groupTasksByMainNumber;
  MH.stopActiveTimer = stopActiveTimer;
  MH.isTaskAnswered = isTaskAnswered;
  MH.clearWorkspaceMemory = clearWorkspaceMemory;
  MH.renderSheetHubPage = renderSheetHubPage;
  MH.bindSheetHubEvents = bindSheetHubEvents;
  MH.renderSolvePage = renderSolvePage;
  MH.bindSolveEvents = bindSolveEvents;
  MH.renderResultPage = renderResultPage;
  MH.bindResultEvents = bindResultEvents;
})(window);
