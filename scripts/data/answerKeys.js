/* ==========================================================================
   MaturaHub — Klucze odpowiedzi, kryteria oceniania CKE, wyjaśnienia i ewaluator
   Oddzielna warstwa danych gotowa do migracji do Supabase.
   Statusy weryfikacji:
     - 'official_cke': Oficjalna odpowiedź CKE
     - 'editorial_verified': Opracowanie MaturaHub
     - 'ai_unverified': Wyjaśnienie wygenerowane przez AI, jeszcze nieweryfikowane
     - 'none': Brak oficjalnej odpowiedzi CKE
   ========================================================================== */

(function (global) {
  'use strict';

  const CUSTOM_KEYS_STORAGE = 'maturahub_custom_answer_keys_v1';
  const SCORING_URL_2025 =
    'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf';

  const VERIFIED_ANSWER_KEYS = {
    'mmap-2025-p0-z1': {
      taskId: 'mmap-2025-p0-z1',
      officialAnswer: 'B',
      acceptedValues: ['B'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 2)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (B).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: {
        verificationStatus: 'editorial_verified',
        summary: 'Wyłączamy wspólny czynnik spod pierwiastka √32 = 4√2 i odejmujemy wyrazy podobne.',
        steps: [
          'Zapisujemy √32 = √(16 · 2) = 4√2.',
          'Obliczamy różnicę w nawiasie: 4√2 − √2 = 3√2.',
          'Podnosimy wynik do kwadratu: (3√2)² = 3² · (√2)² = 9 · 2 = 18.'
        ],
        pointsBreakdown: 'Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B).'
      }
    },
    'mmap-2025-p0-z2': {
      taskId: 'mmap-2025-p0-z2',
      officialAnswer: 'B',
      acceptedValues: ['B'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 3)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (B).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: {
        verificationStatus: 'editorial_verified',
        summary: 'Wyłączamy w liczniku najmniejszą potęgę 5¹² przed nawias i skracamy z mianownikiem.',
        steps: [
          'Licznik zapisujemy jako 5¹² · (1 + 5¹ + 5²) = 5¹² · (1 + 5 + 25).',
          'Po skróceniu 5¹² z licznika i mianownika otrzymujemy 1 + 5 + 25 = 31.'
        ],
        pointsBreakdown: 'Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B).'
      }
    },
    'mmap-2025-p0-z3': {
      taskId: 'mmap-2025-p0-z3',
      officialAnswer: 'A',
      acceptedValues: ['A'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 3)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (A).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: {
        verificationStatus: 'editorial_verified',
        summary: 'Korzystamy kolejno ze wzoru na logarytm potęgi oraz logarytm ilorazu.',
        steps: [
          'Przekształcamy drugi składnik: 2 log₃ 2 = log₃(2²) = log₃ 4.',
          'Obliczamy różnicę logarytmów o tej samej podstawie: log₃ 108 − log₃ 4 = log₃(108 / 4) = log₃ 27.',
          'Ponieważ 3³ = 27, otrzymujemy log₃ 27 = 3.'
        ],
        pointsBreakdown: 'Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A).'
      }
    },
    'mmap-2025-p0-z4': {
      taskId: 'mmap-2025-p0-z4',
      officialAnswer: 'C',
      acceptedValues: ['C'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 4)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (C).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: {
        verificationStatus: 'editorial_verified',
        summary: 'Rozpisujemy oba kwadraty ze wzorów skróconego mnożenia, pamiętając o zmianie znaków przy odejmowaniu.',
        steps: [
          '(3x + 2)² = 9x² + 12x + 4.',
          '(2x − 3)² = 4x² − 12x + 9.',
          'Odejmujemy: (9x² + 12x + 4) − (4x² − 12x + 9) = 5x² + 24x − 5.'
        ],
        pointsBreakdown: 'Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C).'
      }
    },
    'mmap-2025-p0-z5': {
      taskId: 'mmap-2025-p0-z5',
      officialAnswer: 'Dowód: dla n = 2l + 1 (l ∈ ℤ, l ≥ 0) wyrażenie 3n² + 2n + 7 = 4(3l² + 4l + 3).',
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 4–6)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '2 pkt – zapisanie, że n = 2l + 1, oraz przekształcenie wyrażenia 3n² + 2n + 7 do postaci 4(3l² + 4l + 3) (lub równoważny poprawny dowód z uzasadnieniem podzielności przez 4).',
        '1 pkt – zapisanie, że n = 2l + 1, oraz przekształcenie do 3(4l² + 4l + 1) + 2(2l + 1) + 7 (albo częściowe poprawne przekształcenie bez dokończenia dowodu).',
        '0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. sprawdzenie tylko dla wybranych wartości n), albo brak rozwiązania.'
      ],
      explanation: {
        verificationStatus: 'official_cke',
        summary: 'Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 6 zasad oceniania).',
        steps: [
          'Ponieważ liczba n jest nieparzysta, zapisujemy ją w postaci n = 2l + 1, gdzie l ∈ ℤ i l ≥ 0.',
          'Podstawiamy do wyrażenia: 3n² + 2n + 7 = 3(2l + 1)² + 2(2l + 1) + 7 = 3(4l² + 4l + 1) + 4l + 2 + 7.',
          'Upraszczamy: 12l² + 12l + 3 + 4l + 9 = 12l² + 16l + 12 = 4(3l² + 4l + 3).',
          'Ponieważ l ∈ ℤ, suma 3l² + 4l + 3 jest liczbą całkowitą, więc iloczyn 4(3l² + 4l + 3) jest podzielny przez 4.'
        ],
        pointsBreakdown: 'Wymaga ręcznej oceny według oficjalnych kryteriów CKE (0, 1 lub 2 pkt).'
      }
    },
    'mmap-2025-p0-z6': {
      taskId: 'mmap-2025-p0-z6',
      officialAnswer: 'D',
      acceptedValues: ['D'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 7)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (D).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: {
        verificationStatus: 'editorial_verified',
        summary: 'Rozwiązujemy nierówność liniową i sprawdzamy znak oraz domknięcie przedziału.',
        steps: [
          '3 − 2 + 4x ≥ 2x − 17 ⇒ 1 + 4x ≥ 2x − 17.',
          '2x ≥ −18 ⇒ x ≥ −9, czyli x ∈ [−9, +∞), co odpowiada rysunkowi D.'
        ],
        pointsBreakdown: 'Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D).'
      }
    },
    'mmap-2025-p0-z7': {
      taskId: 'mmap-2025-p0-z7',
      officialAnswer: 'A',
      acceptedValues: ['A'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 7)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (A).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: {
        verificationStatus: 'editorial_verified',
        summary: 'Iloczyn jest równy zero wtedy i tylko wtedy, gdy co najmniej jeden z jego czynników jest równy zero.',
        steps: [
          '2x = 0 ⇒ x = 0.',
          'x + 3 = 0 ⇒ x = −3.',
          'x² + 25 = 0 ⇒ x² = −25, co w zbiorze liczb rzeczywistych nie ma rozwiązań (x² ≥ 0).',
          'Zatem równanie ma dokładnie dwa rozwiązania rzeczywiste: (−3) oraz 0.'
        ],
        pointsBreakdown: 'Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A).'
      }
    },
    'mmap-2025-p0-z8': {
      taskId: 'mmap-2025-p0-z8',
      officialAnswer: 'C',
      acceptedValues: ['C'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 8)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (C).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: {
        verificationStatus: 'editorial_verified',
        summary: 'Rozkładamy licznik i mianownik na czynniki, a następnie skracamy dla x ≠ 0 i x ≠ −2.',
        steps: [
          'x² + x = x(x + 1) oraz x² + 4x + 4 = (x + 2)².',
          'Po wymnożeniu: [x(x + 1) / (x + 2)²] · [(x + 2) / x] = (x + 1) / (x + 2).'
        ],
        pointsBreakdown: 'Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C).'
      }
    },
    'mmap-2025-p0-z9': {
      taskId: 'mmap-2025-p0-z9',
      officialAnswer: '735 000 zł',
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 8–9)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '2 pkt – zastosowanie poprawnej metody i poprawny wynik: 735 000 zł.',
        '1 pkt – zapisanie układu równań pozwalającego obliczyć kwoty przyznane zespołom (x + y = 1 200 000 oraz 0,13x + 0,11y = 146 700) lub równania z jedną niewiadomą.',
        '0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.'
      ],
      explanation: {
        verificationStatus: 'official_cke',
        summary: 'Oficjalne przykładowe pełne rozwiązanie CKE (str. 9 zasad oceniania).',
        steps: [
          'Oznaczamy x – kwota przyznana zespołowi A, y – kwota przyznana zespołowi B.',
          'Z warunków zadania otrzymujemy układ równań: x + y = 1 200 000 oraz 0,13x + 0,11y = 146 700.',
          'Z pierwszego równania wyznaczamy y = 1 200 000 − x i podstawiamy do drugiego: 0,13x + 0,11(1 200 000 − x) = 146 700.',
          'Po uproszczeniu: 0,13x + 132 000 − 0,11x = 146 700 ⇒ 0,02x = 14 700 ⇒ x = 735 000 (zł).'
        ],
        pointsBreakdown: 'Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny poprawności zapisu obliczeń.'
      }
    },
    'mmap-2025-p0-z10': {
      taskId: 'mmap-2025-p0-z10',
      officialAnswer: 'x ∈ (1/3, 3/2)',
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 10–11)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '2 pkt – zastosowanie poprawnej metody i zapisanie zbioru rozwiązań nierówności: x ∈ (1/3, 3/2) albo poprawne przedstawienie na osi.',
        '1 pkt – obliczenie pierwiastków trójmianu kwadratowego 6x² − 11x + 3: x₁ = 1/3 oraz x₂ = 3/2.',
        '0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.'
      ],
      explanation: {
        verificationStatus: 'official_cke',
        summary: 'Oficjalne przykładowe pełne rozwiązanie CKE (str. 11 zasad oceniania).',
        steps: [
          'Zapisujemy nierówność w postaci 6x² − 11x + 3 < 0.',
          'Obliczamy wyróżnik trójmianu: Δ = (−11)² − 4 · 6 · 3 = 121 − 72 = 49.',
          'Wyznaczamy miejsca zerowe: x₁ = (11 − 7) / 12 = 1/3 oraz x₂ = (11 + 7) / 12 = 3/2.',
          'Ramiona paraboli skierowane są do góry, więc wartości ujemne funkcja przyjmuje dla x ∈ (1/3, 3/2).'
        ],
        pointsBreakdown: 'Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny zapisu obliczeń.'
      }
    },
    'mmap-2025-p0-z11': {
      taskId: 'mmap-2025-p0-z11',
      officialAnswer: '1. [-4, 4) | 2. (-3, 3] | 3. [-4, 3) | 4. [-2, 2]',
      isInterval: true,
      subAnswers: {
        s1: { accepted: ['[-4,4)'], label: 'Dziedzina funkcji f', points: 1 },
        s2: { accepted: ['(-3,3]'], label: 'Zbiór wartości funkcji f', points: 1 },
        s3: { accepted: ['[-4,3)'], label: 'Argumenty dla f(x) > 0', points: 1 },
        s4: { accepted: ['[-2,2]'], label: 'Rozwiązania f(x) = 3', points: 1 }
      },
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 12)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '4 pkt – poprawne uzupełnienie czterech zdań.',
        '3 pkt – poprawne uzupełnienie trzech zdań.',
        '2 pkt – poprawne uzupełnienie dwóch zdań.',
        '1 pkt – poprawne uzupełnienie jednego zdania.',
        '0 pkt – brak spełnienia powyższych kryteriów.'
      ],
      explanation: {
        verificationStatus: 'editorial_verified',
        summary: 'Odczytujemy kolejno przedziały z definicji oraz wykresu funkcji przedziałami.',
        steps: [
          'Dziedzina jest sumą przedziałów określoności: [−4, −2] ∪ (−2, 2] ∪ (2, 4) = [−4, 4).',
          'Dla x → 4⁻ mamy f(x) → −3 (wartość −3 nie jest osiągana), a maksymalna wartość to 3, więc ZW = (−3, 3].',
          'Funkcja przyjmuje wartości dodatnie dla x ∈ [−4, 3), ponieważ dla x = 3 mamy −3·3 + 9 = 0.',
          'Równanie f(x) = 3 zachodzi na odcinku stałym (−2, 2] oraz w punkcie x = −2 (−2 + 5 = 3), czyli na [−2, 2].'
        ],
        pointsBreakdown: '1 pkt za każde poprawnie uzupełnione zdanie (łącznie 0–4 pkt).'
      }
    },
    'mmap-2025-p0-z12-1': {
      taskId: 'mmap-2025-p0-z12-1',
      officialAnswer: 'f(x) = −1/3 · (x − 3)² + 6',
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 13–14)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '2 pkt – poprawna metoda i zapisanie wzoru funkcji f w postaci kanonicznej: f(x) = −1/3 (x − 3)² + 6.',
        '1 pkt – zapisanie wzoru funkcji w postaci f(x) = a(x − 3)² + 6 lub równania prowadzącego do wyznaczenia a, albo samo obliczenie a = −1/3.',
        '0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.'
      ],
      explanation: {
        verificationStatus: 'official_cke',
        summary: 'Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 13–14 zasad oceniania).',
        steps: [
          'Korzystamy ze wzoru na postać kanoniczną f(x) = a(x − p)² + q dla wierzchołka W = (3, 6): f(x) = a(x − 3)² + 6.',
          'Punkt (0, 3) należy do wykresu, więc f(0) = 3: a(0 − 3)² + 6 = 3.',
          'Stąd 9a = −3, czyli a = −1/3.',
          'Ostatecznie f(x) = −1/3 (x − 3)² + 6.'
        ],
        pointsBreakdown: 'Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny zapisu obliczeń.'
      }
    },
    'mmap-2025-p0-z12-2': {
      taskId: 'mmap-2025-p0-z12-2',
      officialAnswer: 'A',
      acceptedValues: ['A'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 15)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (A).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: null
    },
    'mmap-2025-p0-z12-3': {
      taskId: 'mmap-2025-p0-z12-3',
      officialAnswer: '6',
      acceptedValues: ['6'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 15)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (6).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: {
        verificationStatus: 'editorial_verified',
        summary: 'Przesunięcie wykresu o 3 jednostki w dół nie zmienia osi symetrii x = 3.',
        steps: [
          'Miejsca zerowe x₁ oraz x₂ funkcji g(x) = f(x) − 3 leżą symetrycznie względem prostej x = 3.',
          'Średnia arytmetyczna (x₁ + x₂) / 2 = 3, skąd x₁ + x₂ = 6.'
        ],
        pointsBreakdown: 'Zadanie krótkiej odpowiedzi (1 pkt).'
      }
    },
    'mmap-2025-p0-z13': {
      taskId: 'mmap-2025-p0-z13',
      officialAnswer: 'C',
      acceptedValues: ['C'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 16)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (C).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: null
    },
    'mmap-2025-p0-z14-1': {
      taskId: 'mmap-2025-p0-z14-1',
      officialAnswer: 'D',
      acceptedValues: ['D'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 16)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (D).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: {
        verificationStatus: 'editorial_verified',
        summary: 'Obliczamy kolejne wyrazy bezpośrednio ze wzoru rekurencyjnego.',
        steps: [
          'a₁ = 2.',
          'a₂ = 2·2 + 1 = 5.',
          'a₃ = 2·5 + 1 = 11.'
        ],
        pointsBreakdown: 'Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D).'
      }
    },
    'mmap-2025-p0-z14-2': {
      taskId: 'mmap-2025-p0-z14-2',
      officialAnswer: 'FF (s1: F, s2: F)',
      acceptedValues: ['FF'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 17)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (FF).',
        '0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi.'
      ],
      explanation: {
        verificationStatus: 'editorial_verified',
        summary: 'Porównujemy różnice i ilorazy trzech pierwszych wyrazów ciągu (2, 5, 11).',
        steps: [
          'Różnice: 5 − 2 = 3 oraz 11 − 5 = 6 (różne ⇒ ciąg nie jest arytmetyczny: F).',
          'Ilorazy: 5/2 = 2,5 oraz 11/5 = 2,2 (różne ⇒ ciąg nie jest geometryczny: F).'
        ],
        pointsBreakdown: '1 pkt wyłącznie za oba poprawne wskazania (FF).'
      }
    },
    'mmap-2025-p0-z15': {
      taskId: 'mmap-2025-p0-z15',
      officialAnswer: 'm = 5/2',
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 17–21)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '3 pkt – obliczenie i uzasadnienie, że jedyną wartością m, dla której ciąg (2m + 11, m² + 3, 5 − m) jest arytmetyczny i malejący, jest 5/2.',
        '2 pkt – wyznaczenie obu wartości m (m = −2 oraz m = 5/2) bez wskazania ciągu malejącego, albo zapisanie równania i rozwiązanie jednej z nierówności.',
        '1 pkt – zapisanie równania wiążącego wyrazy ciągu arytmetycznego albo układu równań z różnicą r.',
        '0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.'
      ],
      explanation: {
        verificationStatus: 'official_cke',
        summary: 'Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 19 zasad oceniania).',
        steps: [
          'Z własności ciągu arytmetycznego: (2m + 11 + 5 − m) / 2 = m² + 3 ⇒ m + 16 = 2m² + 6 ⇒ 2m² − m − 10 = 0.',
          'Wyróżnik Δ = (−1)² − 4·2·(−10) = 81, skąd m₁ = −2 oraz m₂ = 5/2.',
          'Dla m = −2 otrzymujemy ciąg (7, 7, 7), który jest stały (nie jest malejący).',
          'Dla m = 5/2 otrzymujemy ciąg (16, 37/4, 5/2), który jest malejący. Zatem m = 5/2.'
        ],
        pointsBreakdown: 'Zadanie otwarte (0–3 pkt) — wymaga samodzielnej oceny zapisu obliczeń.'
      }
    },
    'mmap-2025-p0-z16': {
      taskId: 'mmap-2025-p0-z16',
      officialAnswer: 'B',
      acceptedValues: ['B'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 22)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (B).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: null
    },
    'mmap-2025-p0-z17': {
      taskId: 'mmap-2025-p0-z17',
      officialAnswer: 'C',
      acceptedValues: ['C'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 22)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (C).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: null
    },
    'mmap-2025-p0-z18-1': {
      taskId: 'mmap-2025-p0-z18-1',
      officialAnswer: 'D',
      acceptedValues: ['D'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 23)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (D).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: {
        verificationStatus: 'editorial_verified',
        summary: 'Środkowa CD dzieli bok AB = 6 na dwa równe odcinki |AD| = |DB| = 3.',
        steps: [
          'W trójkącie prostokątnym ADC: |AD| = 3 oraz przeciwprostokątna |CD| = 5.',
          'Z twierdzenia Pitagorasa |AC| = √(5² − 3²) = 4.',
          'tg α = |AC| / |AD| = 4/3.'
        ],
        pointsBreakdown: 'Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D).'
      }
    },
    'mmap-2025-p0-z18-2': {
      taskId: 'mmap-2025-p0-z18-2',
      officialAnswer: 'A',
      acceptedValues: ['A'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 23)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (A).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: {
        verificationStatus: 'editorial_verified',
        summary: 'Wyznaczamy przeciwprostokątną BC dużego trójkąta ABC z twierdzenia Pitagorasa.',
        steps: [
          'Przyprostokątne mają długości |AC| = 4 oraz |AB| = 6.',
          '|BC| = √(4² + 6²) = √52 = 2√13.',
          'sin β = |AC| / |BC| = 4 / (2√13) = 2 / √13.'
        ],
        pointsBreakdown: 'Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A).'
      }
    },
    'mmap-2025-p0-z19': {
      taskId: 'mmap-2025-p0-z19',
      officialAnswer: 'C',
      acceptedValues: ['C'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 24)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (C).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: null
    },
    'mmap-2025-p0-z20': {
      taskId: 'mmap-2025-p0-z20',
      officialAnswer: 'B',
      acceptedValues: ['B'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 24)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (B).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: null
    },
    'mmap-2025-p0-z21': {
      taskId: 'mmap-2025-p0-z21',
      officialAnswer: 'FP (s1: F, s2: P)',
      acceptedValues: ['FP'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 25)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (FP).',
        '0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi.'
      ],
      explanation: {
        verificationStatus: 'editorial_verified',
        summary: 'Sprawdzamy długość trzeciego boku z twierdzenia cosinusów oraz pole trójkąta ze wzoru ½ · a · b · sin γ.',
        steps: [
          'Z tw. cosinusów: |AC|² = 11² + 12² − 2 · 11 · 12 · cos 60° = 121 + 144 − 132 = 133 ⇒ |AC| = √133 (≠ 11 i ≠ 12), więc trójkąt nie jest równoramienny (F).',
          'Pole trójkąta: P = ½ · 11 · 12 · sin 60° = 66 · (√3 / 2) = 33√3, więc drugie zdanie jest prawdziwe (P).'
        ],
        pointsBreakdown: '1 pkt wyłącznie za oba poprawne wskazania (FP).'
      }
    },
    'mmap-2025-p0-z22': {
      taskId: 'mmap-2025-p0-z22',
      officialAnswer: 'C',
      acceptedValues: ['C'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 25)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (C).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: null
    },
    'mmap-2025-p0-z23': {
      taskId: 'mmap-2025-p0-z23',
      officialAnswer: 'B',
      acceptedValues: ['B'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 26)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (B).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: null
    },
    'mmap-2025-p0-z24': {
      taskId: 'mmap-2025-p0-z24',
      officialAnswer: 'B',
      acceptedValues: ['B'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 26)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (B).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: null
    },
    'mmap-2025-p0-z25': {
      taskId: 'mmap-2025-p0-z25',
      officialAnswer: 'V = 64π',
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 27–30)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '3 pkt – zastosowanie poprawnej metody i poprawny wynik: V = 64π.',
        '2 pkt – zapisanie promienia podstawy r = 4√3 (lub r² = 48) oraz wysokości stożka H = 4.',
        '1 pkt – wyznaczenie jednej ze składowych (r = 4√3, r² = 48 albo H = 4) lub układu równań prowadzącego do nich.',
        '0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.'
      ],
      explanation: {
        verificationStatus: 'official_cke',
        summary: 'Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 28–29 zasad oceniania).',
        steps: [
          'Kąt rozwarcia stożka wynosi 120°, więc kąt między wysokością stożka a tworzącą ma miarę 60°.',
          'W trójkącie prostokątnym utworzonym przez wysokość H, promień r i tworzącą l = 8: r = 8 · sin 60° = 4√3 oraz H = 8 · cos 60° = 4.',
          'Objętość stożka: V = 1/3 · π · r² · H = 1/3 · π · (4√3)² · 4 = 1/3 · π · 48 · 4 = 64π.'
        ],
        pointsBreakdown: 'Zadanie otwarte (0–3 pkt) — wymaga samodzielnej oceny zapisu obliczeń.'
      }
    },
    'mmap-2025-p0-z26': {
      taskId: 'mmap-2025-p0-z26',
      officialAnswer: 'A',
      acceptedValues: ['A'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 31)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (A).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: null
    },
    'mmap-2025-p0-z27': {
      taskId: 'mmap-2025-p0-z27',
      officialAnswer: 'A',
      acceptedValues: ['A'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 31)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (A).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: null
    },
    'mmap-2025-p0-z28': {
      taskId: 'mmap-2025-p0-z28',
      officialAnswer: 'D',
      acceptedValues: ['D'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 32)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (D).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: {
        verificationStatus: 'editorial_verified',
        summary: 'Zliczamy wszystkie wyniki dwukrotnego rzutu kostką oraz pary dające sumę oczek 11.',
        steps: [
          'Liczba wszystkich możliwych wyników doświadczenia: |Ω| = 6 · 6 = 36.',
          'Zdarzeniu A sprzyjają dokładnie dwa wyniki: (5, 6) oraz (6, 5), więc |A| = 2.',
          'P(A) = 2/36.'
        ],
        pointsBreakdown: 'Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D).'
      }
    },
    'mmap-2025-p0-z29': {
      taskId: 'mmap-2025-p0-z29',
      officialAnswer: 'C',
      acceptedValues: ['C'],
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 32)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '1 pkt – odpowiedź poprawna (C).',
        '0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.'
      ],
      explanation: null
    },
    'mmap-2025-p0-z30': {
      taskId: 'mmap-2025-p0-z30',
      officialAnswer: '1. Mediana: 4,5 | 2. Dominanta: 6',
      subAnswers: {
        n1: { accepted: ['4,5', '4.5', '9/2'], label: 'Mediana', points: 1 },
        n2: { accepted: ['6'], label: 'Dominanta', points: 1 }
      },
      allowRounding: false,
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 33)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '2 pkt – poprawne uzupełnienie dwóch zdań (mediana = 4,5 oraz dominanta = 6).',
        '1 pkt – poprawne uzupełnienie jednego zdania.',
        '0 pkt – brak spełnienia powyższych kryteriów.',
        'Uwaga CKE: Nie akceptuje się zaokrągleń otrzymanych wyników.'
      ],
      explanation: {
        verificationStatus: 'editorial_verified',
        summary: 'Odczytujemy liczebności z diagramu (1, 3, 4, 4, 5, 7) dla 24 uczniów i wyznaczamy medianę oraz dominantę.',
        steps: [
          'Łączna liczba uczniów to 24 (liczba parzysta), więc mediana jest średnią arytmetyczną 12. i 13. oceny w uporządkowanym ciągu.',
          'Po zsumowaniu kolejnych liczebności: oceny 1–4 zajmują pozycje 1..12 (1 + 3 + 4 + 4 = 12), więc 12. wynik to 4, a 13. wynik to 5.',
          'Mediana: (4 + 5) / 2 = 4,5.',
          'Dominanta to ocena uzyskana przez największą liczbę uczniów: 7 uczniów otrzymało ocenę 6, więc dominanta wynosi 6.'
        ],
        pointsBreakdown: '1 pkt za poprawną medianę (4,5) + 1 pkt za poprawną dominantę (6).'
      }
    },
    'mmap-2025-p0-z31': {
      taskId: 'mmap-2025-p0-z31',
      officialAnswer: 'P(x) = −2x² + 22x + 88, dziedzina D = (0, 11), maksimum dla x = 11/2',
      sourceType: 'official_cke',
      sourceLabel: 'Zasady oceniania CKE MMAP-P0-100 (6 maja 2025, str. 33–36)',
      scoringUrl: SCORING_URL_2025,
      criteria: [
        '4 pkt – zastosowanie poprawnej metody i poprawne wyniki: P(x) = −2x² + 22x + 88 oraz D = (0, 11) oraz x = 11/2.',
        '3 pkt – wyznaczenie poprawnego wzoru P(x) oraz dziedziny D, albo wzoru P(x) i pierwszej współrzędnej wierzchołka x = 11/2.',
        '2 pkt – wyznaczenie poprawnego wzoru funkcji P(x) bez dziedziny, albo zależności między krawędziami i dziedziny D.',
        '1 pkt – zapisanie zależności |BF| + x + 4 = 15, pola całkowitego z użyciem x i |BF|, albo dziedziny D = (0, 11).',
        '0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.'
      ],
      explanation: {
        verificationStatus: 'official_cke',
        summary: 'Oficjalne przykładowe pełne rozwiązanie CKE (str. 35–36 zasad oceniania).',
        steps: [
          'Z warunku sumy długości krawędzi wychodzących z wierzchołka B: |AB| + |BC| + |BF| = 15 ⇒ x + 4 + |BF| = 15 ⇒ |BF| = 11 − x.',
          'Długości krawędzi muszą być dodatnie: x > 0 oraz 11 − x > 0, skąd dziedzina funkcji to D = (0, 11).',
          'Pole powierzchni całkowitej: P(x) = 2[4x + x(11 − x) + 4(11 − x)] = 2(−x² + 11x + 44) = −2x² + 22x + 88.',
          'Wierzchołek paraboli skierowanej ramionami w dół ma odciętą p = −22 / (2·(−2)) = 11/2 ∈ (0, 11), więc pole jest największe dla x = 11/2.'
        ],
        pointsBreakdown: 'Zadanie otwarte (0–4 pkt) — wymaga samodzielnej oceny zapisu obliczeń.'
      }
    }
  };

  function registerVerifiedAnswerKeys(keyMap) {
    if (!keyMap || typeof keyMap !== 'object') return;
    Object.keys(keyMap).forEach(function (taskId) {
      const entry = keyMap[taskId];
      if (!taskId || !entry || VERIFIED_ANSWER_KEYS[taskId]) return;
      VERIFIED_ANSWER_KEYS[taskId] = entry;
    });
  }

  function loadCustomKeys() {
    try {
      const raw = global.localStorage.getItem(CUSTOM_KEYS_STORAGE);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveCustomKey(taskId, keyObj) {
    const all = loadCustomKeys();
    all[taskId] = keyObj;
    try {
      global.localStorage.setItem(CUSTOM_KEYS_STORAGE, JSON.stringify(all));
    } catch (e) {
      /* Ignoruj brak dostępu do localStorage */
    }
  }

  function getAnswerKeyForTask(taskId) {
    if (VERIFIED_ANSWER_KEYS[taskId]) return VERIFIED_ANSWER_KEYS[taskId];
    const custom = loadCustomKeys();
    return custom[taskId] || null;
  }

  function formatVerificationStatus(status) {
    const map = {
      official_cke: 'Oficjalna odpowiedź CKE',
      editorial_verified: 'Opracowanie MaturaHub',
      ai_unverified: 'Wyjaśnienie wygenerowane przez AI, jeszcze nieweryfikowane',
      none: 'Brak oficjalnej odpowiedzi CKE'
    };
    return map[status] || 'Brak danych weryfikacji';
  }

  function normalizeDashes(str) {
    return String(str || '').replace(/[−–—]/g, '-');
  }

  function normalizeNumericText(val) {
    return normalizeDashes(val).trim().replace(/\s+/g, '').replace(/,/g, '.');
  }

  function normalizePlainText(val) {
    return String(val || '')
      .trim()
      .replace(/[’‘`]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/\s+/g, ' ')
      .replace(/[.!?]+$/g, '')
      .toLowerCase();
  }

  function getMathValidator() {
    return global.MaturaHub && global.MaturaHub.MathValidator ? global.MaturaHub.MathValidator : null;
  }

  function doesTaskAllowPiApprox(task, key) {
    const parts = [];
    if (task) {
      if (task.prompt) parts.push(task.prompt);
      if (task.mathExpression) parts.push(task.mathExpression);
    }
    if (key) {
      if (key.officialAnswer) parts.push(key.officialAnswer);
      if (Array.isArray(key.acceptedValues)) {
        key.acceptedValues.forEach(function (v) {
          if (v) parts.push(v);
        });
      }
      if (Array.isArray(key.criteria)) {
        key.criteria.forEach(function (c) {
          if (c) parts.push(c);
        });
      }
    }
    const combined = parts.join('\n');
    return /π\s*≈|≈\s*3[.,]14|(?:^|[^0-9/])3[.,]14(?![0-9/])|przyjmij\s*(?:że\s*)?π|przybliżen\w*[^.\n]*π/i.test(
      combined
    );
  }

  function formatNeedsReviewMessage(reason, defaultMsg) {
    if (reason === 'pi_approximation_needs_review') {
      return 'Użyto przybliżenia 3,14 zamiast dokładnej wartości π — zweryfikuj odpowiedź ręcznie według kryteriów CKE.';
    }
    return defaultMsg;
  }

  function isMathSubjectTask(task) {
    if (!task) return false;
    if (task.sheetId && /^mat-/.test(String(task.sheetId))) return true;
    const MH = global.MaturaHub;
    if (MH && typeof MH.getExamSheetById === 'function' && task.sheetId) {
      const sheet = MH.getExamSheetById(task.sheetId);
      if (sheet && sheet.subjectSlug === 'matematyka') return true;
    }
    return false;
  }

  function isChoiceLetterRule(acceptedList) {
    return (
      Array.isArray(acceptedList) &&
      acceptedList.length > 0 &&
      acceptedList.every(function (v) {
        return /^[A-Za-z]\.?$/.test(String(v || '').trim());
      })
    );
  }

  function parseIntervalSet(rawInput) {
    const MV = getMathValidator();
    return MV ? MV.parseIntervalSet(rawInput) : null;
  }

  function areIntervalSetsEqual(setA, setB) {
    const MV = getMathValidator();
    return MV ? MV.areIntervalSetsEqual(setA, setB) : false;
  }

  function matchesTextRule(rawInput, acceptedList, isInterval) {
    const candidates = Array.isArray(acceptedList) ? acceptedList : [];
    if (!isInterval) {
      const normUser = normalizePlainText(rawInput);
      return candidates.some(function (cand) {
        return normalizePlainText(cand) === normUser;
      });
    }

    const userSet = parseIntervalSet(rawInput);
    if (userSet) {
      return candidates.some(function (cand) {
        const candSet = parseIntervalSet(cand);
        return candSet ? areIntervalSetsEqual(userSet, candSet) : false;
      });
    }

    return false;
  }

  function isResponseEmpty(task, userResponse) {
    if (userResponse === null || userResponse === undefined) return true;
    if (task.type === 'multiple_choice') {
      return !Array.isArray(userResponse) || userResponse.length === 0;
    }
    if (task.type === 'true_false_multi') {
      if (!userResponse || typeof userResponse !== 'object') return true;
      return (task.statements || []).every(function (st) {
        return !userResponse[st.id];
      });
    }
    if (
      (task.type === 'numeric' || task.type === 'text' || task.type === 'open') &&
      Array.isArray(task.subItems) &&
      task.subItems.length > 0
    ) {
      if (!userResponse || typeof userResponse !== 'object') return true;
      return task.subItems.every(function (sub) {
        return String(userResponse[sub.id] || '').trim() === '';
      });
    }
    return String(userResponse).trim() === '';
  }

  /**
   * System automatycznego sprawdzania odpowiedzi:
   * - Gdy brak oficjalnej odpowiedzi CKE (brak klucza lub officialAnswer puste),
   *   zwraca status 'no_key' bez przyznawania fikcyjnych punktów.
   */
  function evaluateTaskAnswer(task, userResponse, manualScore) {
    const key = getAnswerKeyForTask(task.id);
    const maxPts = Number(task.maxPoints || 0);

    if (isResponseEmpty(task, userResponse)) {
      return {
        status: 'unanswered',
        earnedPoints: 0,
        maxPoints: maxPts,
        message: 'Nie udzielono odpowiedzi.'
      };
    }

    const hasOfficialOrVerifiedKey =
      Boolean(key) &&
      (Boolean(key.officialAnswer) || (key.subAnswers && Object.keys(key.subAnswers).length > 0));

    if (!hasOfficialOrVerifiedKey) {
      return {
        status: 'no_key',
        earnedPoints: null,
        maxPoints: maxPts,
        message: 'Brak oficjalnej odpowiedzi CKE — odpowiedź zapisana bez automatycznej punktacji.'
      };
    }

    const isOfficial = !key.sourceType || key.sourceType === 'official_cke';
    const allowPiApprox = doesTaskAllowPiApprox(task, key);

    if (!isOfficial) {
      /* Jeśli klucz nie pochodzi z CKE, dla zadań otwartych lub nieoficjalnych nie przyznajemy automatycznych punktów CKE */
      if (task.type === 'open') {
        return {
          status: 'no_key',
          earnedPoints: null,
          maxPoints: maxPts,
          message: 'Brak oficjalnych kryteriów CKE — zadanie wymaga weryfikacji.'
        };
      }
    }

    if (task.type === 'open') {
      if (typeof manualScore === 'number' && !isNaN(manualScore)) {
        const clamped = Math.max(0, Math.min(maxPts, manualScore));
        const status =
          clamped === maxPts ? 'correct' : clamped > 0 ? 'partial' : 'wrong';
        return {
          status: status,
          earnedPoints: clamped,
          maxPoints: maxPts,
          message: 'Oceniono ręcznie według kryteriów CKE (' + clamped + ' / ' + maxPts + ' pkt).'
        };
      }

      const MV = getMathValidator();
      if (isOfficial && isMathSubjectTask(task) && MV) {
        const mathCheck = MV.compareMathAnswers(
          userResponse,
          key.officialAnswer,
          key.acceptedValues,
          {
            taskType: 'open',
            tolerance: key.tolerance,
            isInterval: Boolean(key.isInterval),
            allowPiApprox: allowPiApprox
          }
        );
        if (mathCheck.outcome === 'equivalent') {
          const isProof = /^Dow[óo]d:/i.test(String(key.officialAnswer || '').trim());
          return {
            status: 'correct',
            earnedPoints: maxPts,
            maxPoints: maxPts,
            message: isProof
              ? 'Rozpoznano matematycznie równoważną postać odpowiedzi. Pamiętaj, że w zadaniu dowodowym CKE punktowane jest również pełne uzasadnienie.'
              : 'Poprawna odpowiedź (rozpoznano równoważność matematyczną z kryteriami CKE).'
          };
        }
        if (mathCheck.outcome === 'not_equivalent') {
          return {
            status: 'wrong',
            earnedPoints: 0,
            maxPoints: maxPts,
            message:
              'Niepoprawna odpowiedź matematyczna. Oficjalny wynik CKE: ' +
              key.officialAnswer +
              '. Jeśli masz poprawne etapy pośrednie, użyj samooceny poniżej.'
          };
        }
        return {
          status: 'needs_review',
          earnedPoints: null,
          maxPoints: maxPts,
          message: formatNeedsReviewMessage(
            mathCheck.reason,
            'Nie można jednoznacznie zweryfikować równoważności automatycznie (np. zapis słowny lub wieloetapowy) — sprawdź rozwiązanie ręcznie według kryteriów CKE.'
          )
        };
      }

      return {
        status: 'needs_review',
        earnedPoints: null,
        maxPoints: maxPts,
        message:
          'Zadanie otwarte wymaga ręcznego sprawdzenia na podstawie oficjalnych kryteriów oceniania.'
      };
    }

    if (task.type === 'single_choice') {
      const ok =
        String(userResponse).trim().toUpperCase() === String(key.officialAnswer).trim().toUpperCase();
      return {
        status: ok ? 'correct' : 'wrong',
        earnedPoints: ok ? maxPts : 0,
        maxPoints: maxPts,
        message: ok
          ? 'Poprawna odpowiedź (' + key.officialAnswer + ').'
          : 'Niepoprawna odpowiedź. ' +
            (isOfficial ? 'Oficjalna odpowiedź CKE: ' : 'Odpowiedź (Opracowanie MaturaHub): ') +
            key.officialAnswer +
            '.'
      };
    }

    if (task.type === 'multiple_choice') {
      const userSet = (Array.isArray(userResponse) ? userResponse : [])
        .map(function (v) {
          return String(v).trim().toUpperCase();
        })
        .sort();
      const targetSet = (Array.isArray(key.acceptedValues) ? key.acceptedValues : [])
        .map(function (v) {
          return String(v).trim().toUpperCase();
        })
        .sort();
      const ok =
        userSet.length > 0 &&
        userSet.length === targetSet.length &&
        userSet.every(function (v, idx) {
          return v === targetSet[idx];
        });
      return {
        status: ok ? 'correct' : 'wrong',
        earnedPoints: ok ? maxPts : 0,
        maxPoints: maxPts,
        message: ok
          ? 'Poprawny zestaw odpowiedzi.'
          : 'Niepoprawna lub niepełna odpowiedź. Poprawny zestaw: ' + targetSet.join(', ') + '.'
      };
    }

    if (task.type === 'true_false_multi') {
      const stmts = task.statements || [];
      const userString = stmts
        .map(function (st) {
          return (userResponse && userResponse[st.id]) || '?';
        })
        .join('');
      const accepted = key.acceptedValues || [];
      const ok = accepted.indexOf(userString) !== -1;
      let partialPts = 0;
      if (!ok && key.partialByMatchCount && accepted.length > 0) {
        let bestMatches = 0;
        accepted.forEach(function (cand) {
          let m = 0;
          for (let i = 0; i < stmts.length; i += 1) {
            if (userString[i] === cand[i]) m += 1;
          }
          if (m > bestMatches) bestMatches = m;
        });
        const mapped = key.partialByMatchCount[String(bestMatches)];
        if (typeof mapped === 'number' && mapped > 0) {
          partialPts = mapped;
        }
      }
      if (!ok && partialPts > 0) {
        return {
          status: 'partial',
          earnedPoints: partialPts,
          maxPoints: maxPts,
          message:
            'Częściowo poprawna odpowiedź (' +
            userString +
            ') — przyznano ' +
            partialPts +
            ' z ' +
            maxPts +
            ' pkt. ' +
            (isOfficial ? 'Zgodnie z CKE: ' : 'Według opracowania MaturaHub: ') +
            accepted.join(', ') +
            '.'
        };
      }
      return {
        status: ok ? 'correct' : 'wrong',
        earnedPoints: ok ? maxPts : 0,
        maxPoints: maxPts,
        message: ok
          ? 'Wszystkie stwierdzenia ocenione poprawnie (' + userString + ').'
          : 'Odpowiedź niepełna lub niepoprawna (' +
            userString +
            '). ' +
            (isOfficial ? 'Zgodnie z CKE: ' : 'Według opracowania MaturaHub: ') +
            accepted.join(', ') +
            '.'
      };
    }

    if (task.type === 'numeric') {
      const MV = getMathValidator();
      const useMath = isMathSubjectTask(task) && Boolean(MV);

      if (Array.isArray(task.subItems) && task.subItems.length > 0 && key.subAnswers) {
        let totalEarned = 0;
        let allCorrect = true;
        let anyNeedsReview = false;
        let reviewReason = null;
        task.subItems.forEach(function (sub) {
          const rule = key.subAnswers[sub.id];
          if (!rule) return;
          const rawSub = userResponse && userResponse[sub.id];
          if (useMath) {
            const cmp = MV.compareMathAnswers(rawSub, null, rule.accepted || [], {
              taskType: 'numeric',
              tolerance: key.tolerance,
              allowPiApprox: allowPiApprox
            });
            if (cmp.outcome === 'equivalent') {
              totalEarned += Number(rule.points || 1);
            } else if (cmp.outcome === 'needs_review') {
              allCorrect = false;
              anyNeedsReview = true;
              if (cmp.reason === 'pi_approximation_needs_review') reviewReason = cmp.reason;
            } else {
              allCorrect = false;
            }
          } else {
            const userVal = normalizeNumericText(rawSub);
            const acceptedNorm = (rule.accepted || []).map(normalizeNumericText);
            if (acceptedNorm.indexOf(userVal) !== -1) {
              totalEarned += Number(rule.points || 1);
            } else {
              allCorrect = false;
            }
          }
        });
        if (anyNeedsReview && totalEarned === 0) {
          return {
            status: 'needs_review',
            earnedPoints: null,
            maxPoints: maxPts,
            message: formatNeedsReviewMessage(
              reviewReason,
              'Nie można jednoznacznie rozstrzygnąć równoważności wpisu — sprawdź odpowiedź ręcznie.'
            )
          };
        }
        if (key.allRequired) {
          totalEarned = allCorrect ? maxPts : 0;
        }
        const status =
          totalEarned === maxPts && allCorrect
            ? 'correct'
            : totalEarned > 0
              ? 'partial'
              : 'wrong';
        return {
          status: status,
          earnedPoints: totalEarned,
          maxPoints: maxPts,
          message:
            status === 'correct'
              ? 'Wszystkie odpowiedzi liczbowe są poprawne.'
              : 'Przyznano ' + totalEarned + ' z ' + maxPts + ' pkt.'
        };
      }

      if (useMath) {
        const accepted =
          Array.isArray(key.acceptedValues) && key.acceptedValues.length > 0
            ? key.acceptedValues
            : null;
        const cmp = MV.compareMathAnswers(userResponse, key.officialAnswer, accepted, {
          taskType: 'numeric',
          tolerance: key.tolerance,
          allowPiApprox: allowPiApprox
        });
        if (cmp.outcome === 'needs_review') {
          return {
            status: 'needs_review',
            earnedPoints: null,
            maxPoints: maxPts,
            message: formatNeedsReviewMessage(
              cmp.reason,
              'Nie można jednoznacznie ustalić równoważności liczbowej — sprawdź ręcznie według klucza CKE.'
            )
          };
        }
        const okMath = cmp.outcome === 'equivalent';
        return {
          status: okMath ? 'correct' : 'wrong',
          earnedPoints: okMath ? maxPts : 0,
          maxPoints: maxPts,
          message: okMath
            ? 'Poprawna odpowiedź liczbowa.'
            : 'Niepoprawna odpowiedź. Oczekiwano: ' + key.officialAnswer + '.'
        };
      }

      const normUser = normalizeNumericText(userResponse);
      const acceptedList = (
        Array.isArray(key.acceptedValues) && key.acceptedValues.length > 0
          ? key.acceptedValues
          : [key.officialAnswer]
      ).map(normalizeNumericText);
      let ok = acceptedList.indexOf(normUser) !== -1;

      if (
        !ok &&
        typeof key.tolerance === 'number' &&
        !isNaN(Number(normUser)) &&
        !isNaN(Number(acceptedList[0]))
      ) {
        ok = Math.abs(Number(normUser) - Number(acceptedList[0])) <= key.tolerance;
      }

      return {
        status: ok ? 'correct' : 'wrong',
        earnedPoints: ok ? maxPts : 0,
        maxPoints: maxPts,
        message: ok
          ? 'Poprawna odpowiedź liczbowa.'
          : 'Niepoprawna odpowiedź. Oczekiwano: ' + key.officialAnswer + '.'
      };
    }

    if (task.type === 'text') {
      const isInterval = Boolean(key.isInterval);
      const MV = getMathValidator();
      const useMath = isMathSubjectTask(task) && Boolean(MV);

      if (Array.isArray(task.subItems) && task.subItems.length > 0 && key.subAnswers) {
        let totalEarned = 0;
        let allCorrect = true;
        let anyNeedsReview = false;
        let reviewReasonText = null;
        task.subItems.forEach(function (sub) {
          const rule = key.subAnswers[sub.id];
          if (!rule) return;
          const rawSub = userResponse && userResponse[sub.id];
          const acc = rule.accepted || [];
          if (useMath && !isChoiceLetterRule(acc)) {
            const cmp = MV.compareMathAnswers(rawSub, null, acc, {
              taskType: 'text',
              isInterval: isInterval,
              tolerance: key.tolerance,
              allowPiApprox: allowPiApprox
            });
            if (cmp.outcome === 'equivalent') {
              totalEarned += Number(rule.points || 1);
            } else if (cmp.outcome === 'needs_review') {
              allCorrect = false;
              anyNeedsReview = true;
              if (cmp.reason === 'pi_approximation_needs_review') reviewReasonText = cmp.reason;
            } else {
              allCorrect = false;
            }
          } else if (matchesTextRule(rawSub, acc, isInterval)) {
            totalEarned += Number(rule.points || 1);
          } else {
            allCorrect = false;
          }
        });
        if (anyNeedsReview && totalEarned === 0) {
          return {
            status: 'needs_review',
            earnedPoints: null,
            maxPoints: maxPts,
            message: formatNeedsReviewMessage(
              reviewReasonText,
              'Nie można jednoznacznie ustalić równoważności odpowiedzi — sprawdź odpowiedź ręcznie.'
            )
          };
        }
        if (key.allRequired) {
          totalEarned = allCorrect ? maxPts : 0;
        }
        const status =
          totalEarned === maxPts && allCorrect
            ? 'correct'
            : totalEarned > 0
              ? 'partial'
              : 'wrong';
        return {
          status: status,
          earnedPoints: totalEarned,
          maxPoints: maxPts,
          message:
            status === 'correct'
              ? 'Wszystkie uzupełnienia są poprawne.'
              : 'Przyznano ' +
                totalEarned +
                ' z ' +
                maxPts +
                (isOfficial ? ' pkt według kryteriów CKE.' : ' pkt (Opracowanie MaturaHub).')
        };
      }

      if (useMath) {
        const accepted =
          Array.isArray(key.acceptedValues) && key.acceptedValues.length > 0
            ? key.acceptedValues
            : null;
        const cmp = MV.compareMathAnswers(userResponse, key.officialAnswer, accepted, {
          taskType: 'text',
          isInterval: isInterval,
          tolerance: key.tolerance,
          allowPiApprox: allowPiApprox
        });
        if (cmp.outcome === 'needs_review') {
          return {
            status: 'needs_review',
            earnedPoints: null,
            maxPoints: maxPts,
            message: formatNeedsReviewMessage(
              cmp.reason,
              'Nie można jednoznacznie ustalić równoważności matematycznej — sprawdź ręcznie według kryteriów CKE.'
            )
          };
        }
        const okMath = cmp.outcome === 'equivalent';
        return {
          status: okMath ? 'correct' : 'wrong',
          earnedPoints: okMath ? maxPts : 0,
          maxPoints: maxPts,
          message: okMath
            ? isInterval
              ? 'Poprawny przedział.'
              : 'Poprawna odpowiedź matematyczna.'
            : 'Niepoprawna odpowiedź. ' +
              (isOfficial ? 'Oficjalny zapis: ' : 'Poprawny zapis (Opracowanie MaturaHub): ') +
              key.officialAnswer +
              '.'
        };
      }

      const fallbackAccepted =
        Array.isArray(key.acceptedValues) && key.acceptedValues.length > 0
          ? key.acceptedValues
          : [key.officialAnswer];
      const ok = matchesTextRule(userResponse, fallbackAccepted, isInterval);
      return {
        status: ok ? 'correct' : 'wrong',
        earnedPoints: ok ? maxPts : 0,
        maxPoints: maxPts,
        message: ok
          ? isInterval
            ? 'Poprawny przedział.'
            : 'Poprawna odpowiedź tekstowa.'
          : 'Niepoprawna odpowiedź. ' +
            (isOfficial ? 'Oficjalny zapis: ' : 'Poprawny zapis (Opracowanie MaturaHub): ') +
            key.officialAnswer +
            '.'
      };
    }

    return {
      status: 'needs_review',
      earnedPoints: null,
      maxPoints: maxPts,
      message: 'Zadanie wymaga ręcznej weryfikacji.'
    };
  }

  global.MaturaHub = global.MaturaHub || {};
  global.MaturaHub.registerVerifiedAnswerKeys = registerVerifiedAnswerKeys;
  global.MaturaHub.getAnswerKeyForTask = getAnswerKeyForTask;
  global.MaturaHub.saveCustomKey = saveCustomKey;
  global.MaturaHub.formatVerificationStatus = formatVerificationStatus;
  global.MaturaHub.evaluateTaskAnswer = evaluateTaskAnswer;
  global.MaturaHub.parseIntervalSet = parseIntervalSet;
  global.MaturaHub.areIntervalSetsEqual = areIntervalSetsEqual;
})(window);
