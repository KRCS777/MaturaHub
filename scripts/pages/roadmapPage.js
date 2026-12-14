/* ==========================================================================
   MaturaHub — Podstrona „Plan nauki”
   ========================================================================== */

(function (global) {
  'use strict';

  const MH = global.MaturaHub;

  function renderRoadmapPage() {
    const stageCards = MH.STUDY_PLAN_STAGES.map(function (item) {
      return (
        '<article class="editorial-box">' +
        '<div class="editorial-box__head">' +
        '<h2 class="editorial-box__title">' +
        MH.escapeHtml(item.title) +
        '</h2>' +
        '<span class="tag">' +
        MH.escapeHtml(item.stage) +
        '</span>' +
        '</div>' +
        '<p class="editorial-box__desc">' +
        MH.escapeHtml(item.description) +
        '</p>' +
        '</article>'
      );
    }).join('');

    return (
      '<section class="page-header">' +
      '<div class="container">' +
      '<nav class="breadcrumbs" aria-label="Ścieżka nawigacji">' +
      '<a href="#/">Strona główna</a>' +
      '<span>/</span>' +
      '<span>Plan nauki</span>' +
      '</nav>' +
      '<div class="page-header__row">' +
      '<div>' +
      '<h1 class="page-header__title">Plan nauki i harmonogram rozwoju</h1>' +
      '<p class="page-header__desc">' +
      'Przejrzysta ścieżka przygotowań do matury oraz etapy rozbudowy bazy przedmiotów, rozwiązań i narzędzi ćwiczeniowych.' +
      '</p>' +
      '</div>' +
      '<a class="btn btn--primary btn--sm" href="#/arkusze">Przejdź do arkuszy</a>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section class="section">' +
      '<div class="container">' +
      '<div class="section-head">' +
      '<div>' +
      '<span class="section-kicker">Rekomendowana kolejność pracy</span>' +
      '<h2 class="section-title">Jak efektywnie korzystać z arkuszy CKE</h2>' +
      '</div>' +
      '</div>' +
      '<div class="capabilities-grid">' +
      '<article class="capability-item">' +
      '<span class="capability-item__num">Krok 1</span>' +
      '<h3 class="capability-item__title">Rozwiąż arkusz w warunkach egzaminu</h3>' +
      '<p class="capability-item__desc">Wybierz arkusz z Formuły 2023 lub 2015, ustaw stoper zgodnie z czasem CKE i pracuj wyłącznie z kartą wzorów.</p>' +
      '</article>' +
      '<article class="capability-item">' +
      '<span class="capability-item__num">Krok 2</span>' +
      '<h3 class="capability-item__title">Sprawdź oficjalne zasady oceniania</h3>' +
      '<p class="capability-item__desc">Porównaj swój tok rozumowania z wymaganiami punktowymi z klucza CKE przy każdym arkuszu.</p>' +
      '</article>' +
      '<article class="capability-item">' +
      '<span class="capability-item__num">Krok 3</span>' +
      '<h3 class="capability-item__title">Wróć do trudnych działów</h3>' +
      '<p class="capability-item__desc">Zapisuj luki tematyczne i powtarzaj zadania z wcześniejszych roczników tego samego przedmiotu.</p>' +
      '</article>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section class="section section--subtle section--last">' +
      '<div class="container">' +
      '<div class="section-head">' +
      '<div>' +
      '<span class="section-kicker">Etapy budowy platformy</span>' +
      '<h2 class="section-title">Kolejne moduły MaturaHub</h2>' +
      '</div>' +
      '</div>' +
      '<div class="editorial-grid">' +
      stageCards +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  MH.renderRoadmapPage = renderRoadmapPage;
})(window);
