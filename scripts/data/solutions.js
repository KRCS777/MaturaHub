/* ==========================================================================
   MaturaHub — Widokowy agregator zadań i rozwiązań
   Zwraca wszystkie zadania arkusza niezależnie od dostępności klucza CKE.
   ========================================================================== */

(function (global) {
  'use strict';

  const MH = (global.MaturaHub = global.MaturaHub || {});

  function getSolutionsForSheet(sheetId) {
    if (typeof MH.getTasksForSheet !== 'function' || typeof MH.getAnswerKeyForTask !== 'function') {
      return [];
    }

    const tasks = MH.getTasksForSheet(sheetId);
    return tasks.map(function (task) {
      const key = MH.getAnswerKeyForTask(task.id);
      const hasOfficialKey = Boolean(key) && key.sourceType === 'official_cke' && Boolean(key.officialAnswer);
      const hasExplanation =
        Boolean(key) &&
        Boolean(key.explanation) &&
        Array.isArray(key.explanation.steps) &&
        key.explanation.steps.length > 0;

      return {
        id: task.id,
        sheetId: task.sheetId,
        taskNumber: task.taskNumber,
        points: task.maxPoints,
        prompt: task.prompt + (task.mathExpression ? ' ' + task.mathExpression : ''),
        officialAnswer: hasOfficialKey ? key.officialAnswer : null,
        editorialAnswer:
          key && key.sourceType !== 'official_cke' && key.officialAnswer ? key.officialAnswer : null,
        criteria: (key && key.criteria) || [],
        steps: hasExplanation ? key.explanation.steps : [],
        summary: (key && key.explanation && key.explanation.summary) || '',
        pointsBreakdown: (key && key.explanation && key.explanation.pointsBreakdown) || '',
        sheetSource: (key && key.sourceLabel) || 'Brak oficjalnego źródła CKE',
        scoringUrl: (key && key.scoringUrl) || '',
        sourceType: (key && key.sourceType) || 'none',
        verificationStatus: hasExplanation
          ? key.explanation.verificationStatus
          : (key && key.sourceType) || 'none'
      };
    });
  }

  MH.getSolutionsForSheet = getSolutionsForSheet;
})(window);
