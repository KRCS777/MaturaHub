/* ==========================================================================
   MaturaHub — Rejestr 10 przedmiotów maturalnych i etapów planu nauki
   ========================================================================== */

(function (global) {
  'use strict';

  const SUBJECTS = [
    {
      slug: 'matematyka',
      name: 'Matematyka',
      groupLabel: 'Obowiązkowy',
      description:
        'Algebra, funkcje, geometria, kombinatoryka i rachunek prawdopodobieństwa w Formule 2023 i 2015.',
      levels: ['podstawowy', 'rozszerzony'],
      formulas: ['2023', '2015'],
      levelNote: 'Egzamin na poziomie podstawowym (obowiązkowy) oraz rozszerzonym.'
    },
    {
      slug: 'jezyk-polski',
      name: 'Język polski',
      groupLabel: 'Obowiązkowy',
      description:
        'Test językowy i historycznoliteracki (Arkusz 1) oraz wypracowanie (Arkusz 2) wraz z poziomem rozszerzonym.',
      levels: ['podstawowy', 'rozszerzony'],
      formulas: ['2023', '2015'],
      levelNote:
        'Poziom podstawowy Formuły 2023 (maj 2023–2026, Arkusz 1 i Arkusz 2 z wypracowaniem); poziom rozszerzony w przygotowaniu.'
    },
    {
      slug: 'jezyk-angielski',
      name: 'Język angielski',
      groupLabel: 'Obowiązkowy',
      description:
        'Rozumienie ze słuchu, rozumienie tekstów pisanych, środki językowe i wypowiedź pisemna.',
      levels: ['podstawowy', 'rozszerzony'],
      formulas: ['2023', '2015'],
      levelNote:
        'Poziom podstawowy Formuły 2023 (maj 2023–2026) dostępny z nagraniami audio CKE; poziom rozszerzony w przygotowaniu.'
    },
    {
      slug: 'biologia',
      name: 'Biologia',
      groupLabel: 'Dodatkowy',
      description:
        'Cytologia, genetyka, fizjologia człowieka, ewolucja, ekologia oraz zadania metodologiczne.',
      levels: ['rozszerzony'],
      formulas: ['2023', '2015'],
      levelNote: 'Przedmiot dodatkowy — zdawany wyłącznie na poziomie rozszerzonym.'
    },
    {
      slug: 'chemia',
      name: 'Chemia',
      groupLabel: 'Dodatkowy',
      description:
        'Stechiometria, budowa atomu, kinetyka, równowagi jonowe, elektrochemia i chemia organiczna.',
      levels: ['rozszerzony'],
      formulas: ['2023', '2015'],
      levelNote: 'Przedmiot dodatkowy — zdawany wyłącznie na poziomie rozszerzonym.'
    },
    {
      slug: 'fizyka',
      name: 'Fizyka',
      groupLabel: 'Dodatkowy',
      description:
        'Mechanika, termodynamika, elektromagnetyzm, optyka oraz fizyka współczesna i astronomia.',
      levels: ['rozszerzony'],
      formulas: ['2023', '2015'],
      levelNote: 'Przedmiot dodatkowy — zdawany wyłącznie na poziomie rozszerzonym.'
    },
    {
      slug: 'geografia',
      name: 'Geografia',
      groupLabel: 'Dodatkowy',
      description:
        'Geografia fizyczna, społeczno-ekonomiczna, czytanie map topograficznych i analiza danych.',
      levels: ['rozszerzony'],
      formulas: ['2023', '2015'],
      levelNote: 'Przedmiot dodatkowy — zdawany wyłącznie na poziomie rozszerzonym.'
    },
    {
      slug: 'historia',
      name: 'Historia',
      groupLabel: 'Dodatkowy',
      description:
        'Analiza źródeł pisanych, map, danych statystycznych oraz wypracowanie problemowe.',
      levels: ['rozszerzony'],
      formulas: ['2023', '2015'],
      levelNote: 'Przedmiot dodatkowy — zdawany wyłącznie na poziomie rozszerzonym.'
    },
    {
      slug: 'wiedza-o-spoleczenstwie',
      name: 'Wiedza o społeczeństwie',
      groupLabel: 'Dodatkowy',
      description:
        'Ustrój RP, prawo, stosunki międzynarodowe, socjologia oraz redagowanie pism.',
      levels: ['rozszerzony'],
      formulas: ['2023', '2015'],
      levelNote: 'Przedmiot dodatkowy — zdawany wyłącznie na poziomie rozszerzonym.'
    },
    {
      slug: 'informatyka',
      name: 'Informatyka',
      groupLabel: 'Dodatkowy',
      description:
        'Algorytmika, programowanie, bazy danych, arkusze kalkulacyjne oraz zadania teoretyczne.',
      levels: ['rozszerzony'],
      formulas: ['2023', '2015'],
      levelNote: 'Przedmiot dodatkowy — zdawany wyłącznie na poziomie rozszerzonym.'
    }
  ];

  const STUDY_PLAN_STAGES = [
    {
      id: 'baza-arkuszy',
      stage: 'Etap 1 · Aktywny',
      title: 'Baza oficjalnych arkuszy CKE',
      description:
        'Uporządkowany katalog oficjalnych arkuszy PDF i zasad oceniania z podziałem na formułę, poziom, rok i sesję.'
    },
    {
      id: 'baza-pozostalych',
      stage: 'Etap 2 · W kolejce',
      title: 'Uzupełnienie pozostałych 8 przedmiotów',
      description:
        'Sukcesywne dodawanie zweryfikowanych arkuszy dla języka angielskiego oraz przedmiotów dodatkowych.'
    },
    {
      id: 'baza-rozwiazan',
      stage: 'Etap 2 · Architektura gotowa',
      title: 'Rozwiązania zadań krok po kroku',
      description:
        'Rozpisanie zadań z arkuszy na treść, punktację, poprawną odpowiedź oraz zweryfikowane wyjaśnienie.'
    },
    {
      id: 'interaktywny-trening',
      stage: 'Etap 3 · Planowany',
      title: 'Interaktywne rozwiązywanie i czas próbny',
      description:
        'Praca nad arkuszem w przeglądarce z zegarem egzaminacyjnym i zapisywaniem postępów ucznia.'
    }
  ];

  function getSubjectBySlug(slug) {
    return (
      SUBJECTS.find(function (item) {
        return item.slug === slug;
      }) || null
    );
  }

  global.MaturaHub = global.MaturaHub || {};
  global.MaturaHub.SUBJECTS = SUBJECTS;
  global.MaturaHub.STUDY_PLAN_STAGES = STUDY_PLAN_STAGES;
  global.MaturaHub.getSubjectBySlug = getSubjectBySlug;
})(window);
