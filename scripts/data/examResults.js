/* ==========================================================================
   MaturaHub — Repozytorium sesji i wyników użytkowników
   Zaprojektowane jako czysta warstwa danych pod przyszłe podłączenie Supabase.
   ========================================================================== */

(function (global) {
  'use strict';

  const ACTIVE_SESSIONS_KEY = 'maturahub_active_sessions_v1';
  const COMPLETED_RESULTS_KEY = 'maturahub_completed_results_v1';
  const SHEET_RESETS_KEY = 'maturahub_sheet_resets_v1';

  function readJson(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* Ignoruj brak dostępu do localStorage */
    }
  }

  function sessionKey(sheetId, mode) {
    return sheetId + '::' + mode;
  }

  function isSessionTaskAnswered(task, resp) {
    if (global.MaturaHub && typeof global.MaturaHub.isTaskAnswered === 'function') {
      return global.MaturaHub.isTaskAnswered(task, resp);
    }
    if (resp === null || resp === undefined) return false;
    if (task.type === 'multiple_choice') {
      return Array.isArray(resp) && resp.length > 0;
    }
    if (task.type === 'true_false_multi') {
      return (
        typeof resp === 'object' &&
        (task.statements || []).some(function (st) {
          return Boolean(resp[st.id]);
        })
      );
    }
    if (Array.isArray(task.subItems) && task.subItems.length > 0) {
      return (
        typeof resp === 'object' &&
        task.subItems.some(function (sub) {
          return String(resp[sub.id] || '').trim() !== '';
        })
      );
    }
    return String(resp).trim() !== '';
  }

  function loadActiveSession(sheetId, mode) {
    const all = readJson(ACTIVE_SESSIONS_KEY, {});
    return all[sessionKey(sheetId, mode)] || null;
  }

  function saveActiveSession(sheetId, mode, sessionData) {
    const all = readJson(ACTIVE_SESSIONS_KEY, {});
    all[sessionKey(sheetId, mode)] = Object.assign({}, sessionData, {
      sheetId: sheetId,
      mode: mode,
      updatedAt: new Date().toISOString()
    });
    writeJson(ACTIVE_SESSIONS_KEY, all);
  }

  function clearActiveSession(sheetId, mode) {
    const all = readJson(ACTIVE_SESSIONS_KEY, {});
    delete all[sessionKey(sheetId, mode)];
    writeJson(ACTIVE_SESSIONS_KEY, all);
  }

  function getSheetResetTimestamp(sheetId) {
    const resets = readJson(SHEET_RESETS_KEY, {});
    return resets[sheetId] || null;
  }

  function getSheetProgressStatus(sheetId) {
    const MH = global.MaturaHub || {};
    const tasks = typeof MH.getTasksForSheet === 'function' ? MH.getTasksForSheet(sheetId) : [];
    const totalTasks = tasks.length;
    const learnSession = loadActiveSession(sheetId, 'nauka');
    const examSession = loadActiveSession(sheetId, 'egzamin');

    function countSessionAnswered(sessionObj) {
      if (!sessionObj || !sessionObj.responses || totalTasks === 0) return 0;
      return tasks.filter(function (t) {
        return isSessionTaskAnswered(t, sessionObj.responses[t.id]);
      }).length;
    }

    function hasSessionChecks(sessionObj) {
      if (!sessionObj) return false;
      const hasChecked = sessionObj.checkedMap && Object.keys(sessionObj.checkedMap).length > 0;
      const hasManual = sessionObj.manualScores && Object.keys(sessionObj.manualScores).length > 0;
      return Boolean(hasChecked || hasManual);
    }

    const learnAns = countSessionAnswered(learnSession);
    const examAns = countSessionAnswered(examSession);
    const hasLearnActivity = learnAns > 0 || hasSessionChecks(learnSession);
    const hasExamActivity = examAns > 0 || hasSessionChecks(examSession) || Boolean(examSession);
    const answeredCount = Math.max(learnAns, examAns);
    const activeInProgress = hasLearnActivity || hasExamActivity;

    const lastResetAt = getSheetResetTimestamp(sheetId);
    const history = getResultsForSheet(sheetId);
    const latestActiveResult =
      history.find(function (res) {
        return !lastResetAt || (res.finishedAt && res.finishedAt > lastResetAt);
      }) || null;

    if (activeInProgress) {
      return {
        state: 'in_progress',
        answeredCount: answeredCount,
        totalTasks: totalTasks,
        percentage: totalTasks > 0 ? Math.round((answeredCount / totalTasks) * 100) : 0,
        earnedPoints: null,
        maxPoints: null,
        hasLearnProgress: hasLearnActivity,
        hasExamProgress: hasExamActivity,
        hasAnyProgress: true
      };
    }

    if (latestActiveResult && latestActiveResult.summary) {
      return {
        state: 'completed',
        answeredCount: totalTasks,
        totalTasks: totalTasks,
        percentage: Number(latestActiveResult.summary.percentage || 0),
        earnedPoints: Number(latestActiveResult.summary.earnedPoints || 0),
        maxPoints: Number(latestActiveResult.summary.maxPoints || 0),
        hasLearnProgress: false,
        hasExamProgress: false,
        hasAnyProgress: true
      };
    }

    return {
      state: 'fresh',
      answeredCount: 0,
      totalTasks: totalTasks,
      percentage: 0,
      earnedPoints: null,
      maxPoints: null,
      hasLearnProgress: false,
      hasExamProgress: false,
      hasAnyProgress: false
    };
  }

  function resetExamSheetProgress(sheetId) {
    if (!sheetId) return false;
    const all = readJson(ACTIVE_SESSIONS_KEY, {});
    delete all[sessionKey(sheetId, 'nauka')];
    delete all[sessionKey(sheetId, 'egzamin')];
    writeJson(ACTIVE_SESSIONS_KEY, all);

    const resets = readJson(SHEET_RESETS_KEY, {});
    resets[sheetId] = new Date().toISOString();
    writeJson(SHEET_RESETS_KEY, resets);

    const MH = global.MaturaHub || {};
    if (typeof MH.clearWorkspaceMemory === 'function') {
      MH.clearWorkspaceMemory(sheetId);
    }
    if (typeof MH.stopAudioPlayback === 'function') {
      MH.stopAudioPlayback();
    }
    return true;
  }

  function saveCompletedResult(resultRecord) {
    const list = readJson(COMPLETED_RESULTS_KEY, []);
    list.unshift(resultRecord);
    writeJson(COMPLETED_RESULTS_KEY, list);
    return resultRecord;
  }

  function getResultById(resultId) {
    const list = readJson(COMPLETED_RESULTS_KEY, []);
    return (
      list.find(function (item) {
        return item.id === resultId;
      }) || null
    );
  }

  function getResultsForSheet(sheetId) {
    const list = readJson(COMPLETED_RESULTS_KEY, []);
    return list.filter(function (item) {
      return item.sheetId === sheetId;
    });
  }

  function updateResultManualScore(resultId, taskId, manualScore, updatedSummary) {
    const list = readJson(COMPLETED_RESULTS_KEY, []);
    const updated = list.map(function (item) {
      if (item.id !== resultId) return item;
      const nextManual = Object.assign({}, item.manualScores || {});
      nextManual[taskId] = manualScore;
      return Object.assign({}, item, {
        manualScores: nextManual,
        summary: updatedSummary || item.summary,
        updatedAt: new Date().toISOString()
      });
    });
    writeJson(COMPLETED_RESULTS_KEY, updated);
  }

  global.MaturaHub = global.MaturaHub || {};
  global.MaturaHub.loadActiveSession = loadActiveSession;
  global.MaturaHub.saveActiveSession = saveActiveSession;
  global.MaturaHub.clearActiveSession = clearActiveSession;
  global.MaturaHub.getSheetResetTimestamp = getSheetResetTimestamp;
  global.MaturaHub.getSheetProgressStatus = getSheetProgressStatus;
  global.MaturaHub.resetExamSheetProgress = resetExamSheetProgress;
  global.MaturaHub.saveCompletedResult = saveCompletedResult;
  global.MaturaHub.getResultById = getResultById;
  global.MaturaHub.getResultsForSheet = getResultsForSheet;
  global.MaturaHub.updateResultManualScore = updateResultManualScore;
})(window);
