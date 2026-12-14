/* ==========================================================================
   MaturaHub — Punkt startowy aplikacji
   ========================================================================== */

(function (global) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (global.MaturaHub && typeof global.MaturaHub.initRouter === 'function') {
      global.MaturaHub.initRouter();
    }
  });
})(window);
