/* ==========================================================================
   MaturaHub — Prosta stopka z linkami
   ========================================================================== */

(function (global) {
  'use strict';

  const MH = global.MaturaHub;

  function renderFooter() {
    const firstCol = MH.SUBJECTS.slice(0, 5);
    const secondCol = MH.SUBJECTS.slice(5, 10);

    function renderSubjectLinks(list) {
      return list
        .map(function (s) {
          return (
            '<li><a class="footer-col__link" href="#/przedmiot/' +
            s.slug +
            '">' +
            s.name +
            '</a></li>'
          );
        })
        .join('');
    }

    return (
      '<footer class="site-footer">' +
      '<div class="container">' +
      '<div class="footer-grid">' +
      '<div>' +
      '<a class="brand" href="#/">' +
      '<span class="brand__mark">MH</span>' +
      '<span>MaturaHub</span>' +
      '</a>' +
      '<p class="footer-desc">' +
      'Minimalistyczna platforma do przygotowań maturalnych. Oficjalne arkusze CKE i zasady oceniania dla Formuły 2023 oraz 2015.' +
      '</p>' +
      '</div>' +
      '<div>' +
      '<div class="footer-col__title">Przedmioty (1–5)</div>' +
      '<ul class="footer-col__list">' +
      renderSubjectLinks(firstCol) +
      '</ul>' +
      '</div>' +
      '<div>' +
      '<div class="footer-col__title">Przedmioty (6–10)</div>' +
      '<ul class="footer-col__list">' +
      renderSubjectLinks(secondCol) +
      '</ul>' +
      '</div>' +
      '<div>' +
      '<div class="footer-col__title">Platforma i źródła</div>' +
      '<ul class="footer-col__list">' +
      '<li><a class="footer-col__link" href="#/arkusze">Wyszukiwarka arkuszy</a></li>' +
      '<li><a class="footer-col__link" href="#/rozwiazania">Baza rozwiązań</a></li>' +
      '<li><a class="footer-col__link" href="#/plan-nauki">Plan nauki</a></li>' +
      '<li><a class="footer-col__link" href="#/o-platformie">O platformie</a></li>' +
      '<li><a class="footer-col__link" href="' +
      MH.OFFICIAL_SOURCES.egzaminy +
      '" target="_blank" rel="noopener noreferrer">egzaminy.gov.pl</a></li>' +
      '<li><a class="footer-col__link" href="' +
      MH.OFFICIAL_SOURCES.ckeMain +
      '" target="_blank" rel="noopener noreferrer">cke.gov.pl</a></li>' +
      '</ul>' +
      '</div>' +
      '</div>' +
      '<div class="footer-bottom">' +
      '<span>MaturaHub</span>' +
      '<span>Linki kierują bezpośrednio do oficjalnych publikacji CKE</span>' +
      '</div>' +
      '</div>' +
      '</footer>'
    );
  }

  MH.renderFooter = renderFooter;
})(window);
