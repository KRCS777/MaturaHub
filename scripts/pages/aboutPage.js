/* ==========================================================================
   MaturaHub — Podstrona „O platformie”
   ========================================================================== */

(function (global) {
  'use strict';

  const MH = global.MaturaHub;

  function renderAboutPage() {
    const sheets = MH.getAllExamSheets();
    const verified = sheets.filter(function (s) {
      return s.verificationStatus === 'zweryfikowany';
    }).length;

    return (
      '<section class="page-header">' +
      '<div class="container">' +
      '<nav class="breadcrumbs" aria-label="Ścieżka nawigacji">' +
      '<a href="#/">Strona główna</a>' +
      '<span>/</span>' +
      '<span>O platformie</span>' +
      '</nav>' +
      '<div class="page-header__row">' +
      '<div>' +
      '<h1 class="page-header__title">O platformie MaturaHub</h1>' +
      '<p class="page-header__desc">' +
      'MaturaHub to minimalistyczna, szybka platforma porządkująca oficjalne materiały maturalne CKE w jednym miejscu.' +
      '</p>' +
      '</div>' +
      '<a class="btn btn--secondary btn--sm" href="#/arkusze">Przeglądaj arkusze</a>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section class="section">' +
      '<div class="container">' +
      '<div class="editorial-grid">' +
      '<article class="editorial-box">' +
      '<div class="editorial-box__head">' +
      '<h2 class="editorial-box__title">Zasady gromadzenia materiałów</h2>' +
      '<span class="tag tag--verified">' +
      verified +
      ' zweryfikowanych</span>' +
      '</div>' +
      '<p class="editorial-box__desc">' +
      'Wszystkie linki do arkuszy PDF oraz zasad oceniania kierują bezpośrednio do oficjalnych publikacji Centralnej Komisji Egzaminacyjnej. Nie kopiujemy ani nie generujemy fikcyjnych arkuszy.' +
      '</p>' +
      '</article>' +
      '<article class="editorial-box">' +
      '<div class="editorial-box__head">' +
      '<h2 class="editorial-box__title">Oficjalne źródła CKE</h2>' +
      '<span class="tag">Dokumentacja</span>' +
      '</div>' +
      '<p class="editorial-box__desc">' +
      'Głównym punktem odniesienia są portale rządowe oraz serwisy komisji egzaminacyjnych publikujące arkusze w Formule 2023 i Formule 2015.' +
      '</p>' +
      '<div class="table-actions" style="margin-top:6px;">' +
      '<a class="action-link" href="' +
      MH.OFFICIAL_SOURCES.egzaminy +
      '" target="_blank" rel="noopener noreferrer">egzaminy.gov.pl</a>' +
      '<a class="action-link" href="' +
      MH.OFFICIAL_SOURCES.ckeMain +
      '" target="_blank" rel="noopener noreferrer">cke.gov.pl</a>' +
      '</div>' +
      '</article>' +
      '<article class="editorial-box">' +
      '<div class="editorial-box__head">' +
      '<h2 class="editorial-box__title">Zakres aktualnej bazy</h2>' +
      '<span class="tag mono">2023–2025</span>' +
      '</div>' +
      '<p class="editorial-box__desc">' +
      'Na start baza zawiera zweryfikowane arkusze z matematyki i języka polskiego (Formuła 2023 i 2015). Pozostałe 8 przedmiotów posiada gotową strukturę pod dalsze uzupełnianie.' +
      '</p>' +
      '</article>' +
      '<article class="editorial-box">' +
      '<div class="editorial-box__head">' +
      '<h2 class="editorial-box__title">Kolejne etapy rozwoju</h2>' +
      '<span class="tag">Architektura</span>' +
      '</div>' +
      '<p class="editorial-box__desc">' +
      'Po zamknięciu podstawowej bazy arkuszy i rozwiązań krok po kroku planowane są moduły kont uczniów, zapisywania postępów oraz próbnych egzaminów z limitem czasu.' +
      '</p>' +
      '</article>' +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  MH.renderAboutPage = renderAboutPage;
})(window);
