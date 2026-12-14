/* ==========================================================================
   MaturaHub — Repozytorium zadań egzaminacyjnych
   Pełna lista zadań niezależna od dostępności klucza odpowiedzi CKE.
   Zawiera kompletny zestaw 35 pozycji (Zadania 1–31, łącznie 50 pkt)
   zweryfikowanych z oryginalnego arkusza CKE MMAP-P0-100-A-2505 (6 maja 2025)
   oraz obsługę ręcznego dodawania zadań.
   ========================================================================== */

(function (global) {
  'use strict';

  const STORAGE_KEY = 'maturahub_custom_tasks_v1';
  const SHEET_ID_2025 = 'mat-2025-f2023-podst-maj-a';

  const SVG_PARABOLA_Z12 =
    '<svg viewBox="0 0 260 220" class="task-figure-svg" role="img" aria-label="Wykres funkcji kwadratowej f o wierzchołku (3, 6) przechodzący przez punkt (0, 3)">' +
    '<line x1="20" y1="165" x2="245" y2="165" stroke="currentColor" stroke-width="1.4"/>' +
    '<line x1="85" y1="15" x2="85" y2="205" stroke="currentColor" stroke-width="1.4"/>' +
    '<path d="M 45,195 Q 145,-40 215,85" fill="none" stroke="currentColor" stroke-width="2"/>' +
    '<circle cx="85" cy="105" r="3" fill="currentColor"/>' +
    '<circle cx="145" cy="45" r="3" fill="currentColor"/>' +
    '<text x="72" y="179" font-size="11" fill="currentColor">0</text>' +
    '<text x="142" y="179" font-size="11" fill="currentColor">3</text>' +
    '<text x="68" y="109" font-size="11" fill="currentColor">3</text>' +
    '<text x="68" y="49" font-size="11" fill="currentColor">6</text>' +
    '<text x="236" y="179" font-size="11" font-style="italic" fill="currentColor">x</text>' +
    '<text x="90" y="25" font-size="11" font-style="italic" fill="currentColor">y</text>' +
    '<text x="165" y="75" font-size="11" font-style="italic" fill="currentColor">y = f(x)</text>' +
    '</svg>';

  const SVG_TRIANGLE_Z18 =
    '<svg viewBox="0 0 300 185" class="task-figure-svg" role="img" aria-label="Trójkąt prostokątny ABC o przyprostokątnej AB = 6 i środkowej CD = 5">' +
    '<polygon points="45,155 255,155 45,30" fill="none" stroke="currentColor" stroke-width="2"/>' +
    '<line x1="45" y1="30" x2="150" y2="155" stroke="currentColor" stroke-width="1.6"/>' +
    '<rect x="45" y="141" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.2"/>' +
    '<circle cx="52" cy="148" r="1.5" fill="currentColor"/>' +
    '<path d="M 132,155 A 18,18 0 0 1 138,141" fill="none" stroke="currentColor" stroke-width="1.2"/>' +
    '<path d="M 230,155 A 25,25 0 0 1 234,142" fill="none" stroke="currentColor" stroke-width="1.2"/>' +
    '<text x="38" y="170" font-size="12" font-style="italic" fill="currentColor">A</text>' +
    '<text x="148" y="170" font-size="12" font-style="italic" fill="currentColor">D</text>' +
    '<text x="255" y="170" font-size="12" font-style="italic" fill="currentColor">B</text>' +
    '<text x="38" y="22" font-size="12" font-style="italic" fill="currentColor">C</text>' +
    '<text x="195" y="170" font-size="12" fill="currentColor">6</text>' +
    '<text x="104" y="88" font-size="12" fill="currentColor">5</text>' +
    '<text x="120" y="150" font-size="12" fill="currentColor">α</text>' +
    '<text x="218" y="150" font-size="12" fill="currentColor">β</text>' +
    '</svg>';

  const VERIFIED_TASKS = [
    {
      id: 'mmap-2025-p0-z1',
      sheetId: SHEET_ID_2025,
      taskNumber: '1',
      orderIndex: 1,
      type: 'single_choice',
      maxPoints: 1,
      prompt: 'Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Liczba (√32 − √2)² jest równa',
      options: [
        { key: 'A', label: '16' },
        { key: 'B', label: '18' },
        { key: 'C', label: '30' },
        { key: 'D', label: '34' }
      ],
      pdfPage: 4,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z2',
      sheetId: SHEET_ID_2025,
      taskNumber: '2',
      orderIndex: 2,
      type: 'single_choice',
      maxPoints: 1,
      prompt: 'Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Liczba (5¹² + 5¹³ + 5¹⁴) / 5¹² jest równa',
      options: [
        { key: 'A', label: '30' },
        { key: 'B', label: '31' },
        { key: 'C', label: '5¹²' },
        { key: 'D', label: '5²⁷' }
      ],
      pdfPage: 4,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z3',
      sheetId: SHEET_ID_2025,
      taskNumber: '3',
      orderIndex: 3,
      type: 'single_choice',
      maxPoints: 1,
      prompt: 'Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Liczba log₃ 108 − 2 log₃ 2 jest równa',
      options: [
        { key: 'A', label: '3' },
        { key: 'B', label: '9' },
        { key: 'C', label: 'log₃ 104' },
        { key: 'D', label: '2 log₃ 54' }
      ],
      pdfPage: 5,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z4',
      sheetId: SHEET_ID_2025,
      taskNumber: '4',
      orderIndex: 4,
      type: 'single_choice',
      maxPoints: 1,
      prompt: 'Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression:
        'Dla każdej liczby rzeczywistej x wartość wyrażenia (3x + 2)² − (2x − 3)² jest równa wartości wyrażenia',
      options: [
        { key: 'A', label: '5x² − 5' },
        { key: 'B', label: '5x² + 13' },
        { key: 'C', label: '5x² + 24x − 5' },
        { key: 'D', label: '5x² + 24x − 13' }
      ],
      pdfPage: 5,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z5',
      sheetId: SHEET_ID_2025,
      taskNumber: '5',
      orderIndex: 5,
      type: 'open',
      maxPoints: 2,
      prompt:
        'Wykaż, że dla każdej nieparzystej liczby naturalnej n liczba 3n² + 2n + 7 jest podzielna przez 4.',
      mathExpression: '',
      placeholder: 'Zapisz założenia, przekształcenia algebraiczne oraz uzasadnienie końcowe...',
      pdfPage: 6,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z6',
      sheetId: SHEET_ID_2025,
      taskNumber: '6',
      orderIndex: 6,
      type: 'single_choice',
      maxPoints: 1,
      prompt:
        'Na którym rysunku poprawnie zaznaczono na osi liczbowej zbiór wszystkich liczb rzeczywistych spełniających nierówność 3 − 2(1 − 2x) ≥ 2x − 17? Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: '3 − 2(1 − 2x) ≥ 2x − 17',
      figureSvg:
        '<svg viewBox="0 0 360 155" class="task-figure-svg" role="img" aria-label="Cztery osie liczbowe A, B, C, D dla zbiorów rozwiązań z krańcami w 3 lub minus 9">' +
        '<text x="8" y="25" font-size="12" font-weight="bold" fill="currentColor">A.</text>' +
        '<line x1="36" y1="22" x2="340" y2="22" stroke="currentColor" stroke-width="1.3"/>' +
        '<rect x="36" y="13" width="234" height="9" fill="currentColor" fill-opacity="0.25"/>' +
        '<circle cx="270" cy="22" r="3.5" fill="currentColor"/>' +
        '<text x="232" y="36" font-size="10" fill="currentColor">0  1</text>' +
        '<text x="267" y="36" font-size="10" fill="currentColor">3</text>' +
        '<text x="8" y="60" font-size="12" font-weight="bold" fill="currentColor">B.</text>' +
        '<line x1="36" y1="57" x2="340" y2="57" stroke="currentColor" stroke-width="1.3"/>' +
        '<rect x="270" y="48" width="66" height="9" fill="currentColor" fill-opacity="0.25"/>' +
        '<circle cx="270" cy="57" r="3.5" fill="currentColor"/>' +
        '<text x="232" y="71" font-size="10" fill="currentColor">0  1</text>' +
        '<text x="267" y="71" font-size="10" fill="currentColor">3</text>' +
        '<text x="8" y="95" font-size="12" font-weight="bold" fill="currentColor">C.</text>' +
        '<line x1="36" y1="92" x2="340" y2="92" stroke="currentColor" stroke-width="1.3"/>' +
        '<rect x="36" y="83" width="66" height="9" fill="currentColor" fill-opacity="0.25"/>' +
        '<circle cx="102" cy="92" r="3.5" fill="currentColor"/>' +
        '<text x="92" y="106" font-size="10" fill="currentColor">−9</text>' +
        '<text x="232" y="106" font-size="10" fill="currentColor">0  1</text>' +
        '<text x="8" y="130" font-size="12" font-weight="bold" fill="currentColor">D.</text>' +
        '<line x1="36" y1="127" x2="340" y2="127" stroke="currentColor" stroke-width="1.3"/>' +
        '<rect x="102" y="118" width="234" height="9" fill="currentColor" fill-opacity="0.25"/>' +
        '<circle cx="102" cy="127" r="3.5" fill="currentColor"/>' +
        '<text x="92" y="141" font-size="10" fill="currentColor">−9</text>' +
        '<text x="232" y="141" font-size="10" fill="currentColor">0  1</text>' +
        '</svg>',
      options: [
        { key: 'A', label: 'Rysunek A: przedział (−∞, 3]' },
        { key: 'B', label: 'Rysunek B: przedział [3, +∞)' },
        { key: 'C', label: 'Rysunek C: przedział (−∞, −9]' },
        { key: 'D', label: 'Rysunek D: przedział [−9, +∞)' }
      ],
      pdfPage: 7,
      requiresPdfReference: true
    },
    {
      id: 'mmap-2025-p0-z7',
      sheetId: SHEET_ID_2025,
      taskNumber: '7',
      orderIndex: 7,
      type: 'single_choice',
      maxPoints: 1,
      prompt: 'Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Równanie 2x(x + 3)(x² + 25) = 0 w zbiorze liczb rzeczywistych ma dokładnie',
      options: [
        { key: 'A', label: 'dwa rozwiązania: (−3) oraz 0.' },
        { key: 'B', label: 'dwa rozwiązania: (−3) oraz 2.' },
        { key: 'C', label: 'trzy rozwiązania: (−5), (−3) oraz 0.' },
        { key: 'D', label: 'cztery rozwiązania: (−5), (−3), 0 oraz 5.' }
      ],
      pdfPage: 8,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z8',
      sheetId: SHEET_ID_2025,
      taskNumber: '8',
      orderIndex: 8,
      type: 'single_choice',
      maxPoints: 1,
      prompt:
        'Dla każdej liczby rzeczywistej x różnej od (−2) oraz różnej od 0 wartość wyrażenia jest równa wartości wyrażenia:',
      mathExpression: '((x² + x) / (x² + 4x + 4)) · ((x + 2) / x)',
      options: [
        { key: 'A', label: '(x + 2) / (4x + 4)' },
        { key: 'B', label: '(x + 1) / (4x + 5)' },
        { key: 'C', label: '(x + 1) / (x + 2)' },
        { key: 'D', label: '2x / (x + 2)' }
      ],
      pdfPage: 8,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z9',
      sheetId: SHEET_ID_2025,
      taskNumber: '9',
      orderIndex: 9,
      type: 'open',
      maxPoints: 2,
      prompt:
        'Zarząd firmy wydzielił z budżetu kwotę 1 200 000 złotych łącznie na projekty badawcze dla dwóch zespołów: A i B. W pierwszym półroczu realizacji tych projektów oba zespoły wykorzystały łącznie 146 700 złotych – zespół A wykorzystał 13% przyznanych mu środków, a zespół B wykorzystał 11% przyznanych mu środków. Oblicz kwotę przyznaną zespołowi A na realizację projektu badawczego. Zapisz obliczenia.',
      mathExpression: '',
      placeholder: 'Zapisz układ równań, rozwiązanie oraz odpowiedź końcową (w zł)...',
      pdfPage: 9,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z10',
      sheetId: SHEET_ID_2025,
      taskNumber: '10',
      orderIndex: 10,
      type: 'open',
      maxPoints: 2,
      prompt: 'Rozwiąż nierówność. Zapisz obliczenia.',
      mathExpression: '3(2x² + 1) < 11x',
      placeholder: 'Przekształć nierówność do postaci ogólnej, wyznacz miejsca zerowe i przedział...',
      pdfPage: 10,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z11',
      sheetId: SHEET_ID_2025,
      taskNumber: '11',
      orderIndex: 11,
      type: 'text',
      maxPoints: 4,
      prompt:
        'Funkcja f jest określona następująco: dla x ∈ [−4, −2] wzór x + 5; dla x ∈ (−2, 2] wartość 3; dla x ∈ (2, 4) wzór −3x + 9. Wykres funkcji y = f(x) przedstawiono w układzie współrzędnych (x, y). Uzupełnij zdania, wpisując odpowiednie przedziały w wyznaczonych polach.',
      figureSvg:
        '<svg viewBox="0 0 260 230" class="task-figure-svg" role="img" aria-label="Wykres funkcji przedziałami: od (-4, 1) do (-2, 3), stała 3 na (-2, 2], od (2, 3) do otwartego punktu (4, -3)">' +
        '<line x1="20" y1="115" x2="245" y2="115" stroke="currentColor" stroke-width="1.3"/>' +
        '<line x1="125" y1="15" x2="125" y2="215" stroke="currentColor" stroke-width="1.3"/>' +
        '<polyline points="45,95 85,55 165,55 205,175" fill="none" stroke="currentColor" stroke-width="2"/>' +
        '<circle cx="45" cy="95" r="3.5" fill="currentColor"/>' +
        '<circle cx="205" cy="175" r="3.5" fill="var(--bg-surface, #ffffff)" stroke="currentColor" stroke-width="2"/>' +
        '<text x="36" y="129" font-size="10" fill="currentColor">−4</text>' +
        '<text x="76" y="129" font-size="10" fill="currentColor">−2</text>' +
        '<text x="162" y="129" font-size="10" fill="currentColor">2</text>' +
        '<text x="202" y="129" font-size="10" fill="currentColor">4</text>' +
        '<text x="112" y="59" font-size="10" fill="currentColor">3</text>' +
        '<text x="108" y="179" font-size="10" fill="currentColor">−3</text>' +
        '<text x="155" y="45" font-size="11" font-style="italic" fill="currentColor">y = f(x)</text>' +
        '</svg>',
      subItems: [
        { id: 's1', label: '1. Dziedziną funkcji f jest przedział:', placeholder: 'Wpisz przedział...' },
        { id: 's2', label: '2. Zbiorem wartości funkcji f jest przedział:', placeholder: 'Wpisz przedział...' },
        { id: 's3', label: '3. Zbiorem argumentów dla wartości dodatnich jest przedział:', placeholder: 'Wpisz przedział...' },
        { id: 's4', label: '4. Zbiorem rozwiązań równania f(x) = 3 jest przedział:', placeholder: 'Wpisz przedział...' }
      ],
      pdfPage: 11,
      requiresPdfReference: true
    },
    {
      id: 'mmap-2025-p0-z12-1',
      sheetId: SHEET_ID_2025,
      taskNumber: '12.1',
      orderIndex: 12,
      type: 'open',
      maxPoints: 2,
      prompt:
        'W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment paraboli, która jest wykresem funkcji kwadratowej f (zobacz rysunek). Wierzchołek tej paraboli ma współrzędne (3, 6). Ta parabola przecina oś Oy w punkcie o współrzędnych (0, 3). Wyznacz wzór funkcji f w postaci kanonicznej. Zapisz obliczenia.',
      figureSvg: SVG_PARABOLA_Z12,
      placeholder: 'Zapisz postać kanoniczną f(x) = a(x − p)² + q oraz oblicz współczynnik a...',
      pdfPage: 12,
      requiresPdfReference: true
    },
    {
      id: 'mmap-2025-p0-z12-2',
      sheetId: SHEET_ID_2025,
      taskNumber: '12.2',
      orderIndex: 13,
      type: 'single_choice',
      maxPoints: 1,
      prompt:
        'Funkcja kwadratowa f ma wykres o wierzchołku (3, 6) i przecina oś Oy w punkcie (0, 3). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Osią symetrii wykresu funkcji f jest prosta o równaniu',
      figureSvg: SVG_PARABOLA_Z12,
      options: [
        { key: 'A', label: 'x = 3' },
        { key: 'B', label: 'x = −3' },
        { key: 'C', label: 'y = 6' },
        { key: 'D', label: 'y = −6' }
      ],
      pdfPage: 13,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z12-3',
      sheetId: SHEET_ID_2025,
      taskNumber: '12.3',
      orderIndex: 14,
      type: 'numeric',
      maxPoints: 1,
      prompt:
        'Dla funkcji f z zadania 12 funkcja g jest określona dla każdej liczby rzeczywistej x wzorem g(x) = f(x) − 3. Liczby x₁ oraz x₂ są różnymi miejscami zerowymi funkcji g. Uzupełnij zdanie. Wpisz odpowiednią liczbę.',
      mathExpression: 'Suma x₁ + x₂ jest równa',
      figureSvg: SVG_PARABOLA_Z12,
      placeholder: 'Wpisz liczbę...',
      pdfPage: 13,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z13',
      sheetId: SHEET_ID_2025,
      taskNumber: '13',
      orderIndex: 15,
      type: 'single_choice',
      maxPoints: 1,
      prompt: 'Funkcja liniowa f jest określona wzorem f(x) = (3 − m)x − 4. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Funkcja f nie ma miejsca zerowego dla m równego',
      options: [
        { key: 'A', label: '(−3)' },
        { key: 'B', label: '0' },
        { key: 'C', label: '3' },
        { key: 'D', label: '4' }
      ],
      pdfPage: 14,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z14-1',
      sheetId: SHEET_ID_2025,
      taskNumber: '14.1',
      orderIndex: 16,
      type: 'single_choice',
      maxPoints: 1,
      prompt:
        'Ciąg (aₙ) jest określony następująco: a₁ = 2 oraz aₙ₊₁ = 2aₙ + 1 dla każdej liczby naturalnej n ≥ 1. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Trzeci wyraz ciągu (aₙ) jest równy',
      options: [
        { key: 'A', label: '4' },
        { key: 'B', label: '5' },
        { key: 'C', label: '7' },
        { key: 'D', label: '11' }
      ],
      pdfPage: 15,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z14-2',
      sheetId: SHEET_ID_2025,
      taskNumber: '14.2',
      orderIndex: 17,
      type: 'true_false_multi',
      maxPoints: 1,
      prompt:
        'Ciąg (aₙ) jest określony następująco: a₁ = 2 oraz aₙ₊₁ = 2aₙ + 1 dla każdej liczby naturalnej n ≥ 1. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.',
      statements: [
        { id: 's1', text: 'Ciąg (aₙ) jest arytmetyczny.' },
        { id: 's2', text: 'Ciąg (aₙ) jest geometryczny.' }
      ],
      pdfPage: 15,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z15',
      sheetId: SHEET_ID_2025,
      taskNumber: '15',
      orderIndex: 18,
      type: 'open',
      maxPoints: 3,
      prompt:
        'Wyznacz wartość m, dla której trzywyrazowy ciąg (2m + 11, m² + 3, 5 − m) jest arytmetyczny i malejący. Zapisz obliczenia.',
      mathExpression: '(2m + 11,  m² + 3,  5 − m)',
      placeholder: 'Zapisz równanie na średnią arytmetyczną wyrazów, oblicz m i sprawdź monotoniczność...',
      pdfPage: 16,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z16',
      sheetId: SHEET_ID_2025,
      taskNumber: '16',
      orderIndex: 19,
      type: 'single_choice',
      maxPoints: 1,
      prompt:
        'Dany jest ciąg geometryczny (aₙ) określony dla każdej liczby naturalnej n ≥ 1, w którym a₁ = 27 oraz a₂ = 9. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Czwarty wyraz ciągu (aₙ) jest równy',
      options: [
        { key: 'A', label: '1/3' },
        { key: 'B', label: '1' },
        { key: 'C', label: '3' },
        { key: 'D', label: '729' }
      ],
      pdfPage: 17,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z17',
      sheetId: SHEET_ID_2025,
      taskNumber: '17',
      orderIndex: 20,
      type: 'single_choice',
      maxPoints: 1,
      prompt: 'Kąt α jest ostry i spełnia warunek √3 tg α = 2 sin α. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Cosinus kąta α jest równy',
      options: [
        { key: 'A', label: '1/2' },
        { key: 'B', label: '√2 / 2' },
        { key: 'C', label: '√3 / 2' },
        { key: 'D', label: '√3 / 3' }
      ],
      pdfPage: 17,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z18-1',
      sheetId: SHEET_ID_2025,
      taskNumber: '18.1',
      orderIndex: 21,
      type: 'single_choice',
      maxPoints: 1,
      prompt:
        'Dany jest trójkąt prostokątny ABC, w którym bok BC jest przeciwprostokątną, przyprostokątna AB ma długość 6, a środkowa CD ma długość 5. Oznaczmy kąt ADC przez α, natomiast kąt ABC – przez β (zobacz rysunek).',
      mathExpression: 'Tangens kąta α jest równy',
      figureSvg: SVG_TRIANGLE_Z18,
      options: [
        { key: 'A', label: '2/3' },
        { key: 'B', label: '3/4' },
        { key: 'C', label: '4/5' },
        { key: 'D', label: '4/3' }
      ],
      pdfPage: 18,
      requiresPdfReference: true
    },
    {
      id: 'mmap-2025-p0-z18-2',
      sheetId: SHEET_ID_2025,
      taskNumber: '18.2',
      orderIndex: 22,
      type: 'single_choice',
      maxPoints: 1,
      prompt:
        'W trójkącie prostokątnym ABC z zadania 18 przyprostokątna AB = 6, środkowa CD = 5, a kąt ABC oznaczono przez β.',
      mathExpression: 'Sinus kąta β jest równy',
      figureSvg: SVG_TRIANGLE_Z18,
      options: [
        { key: 'A', label: '2 / √13' },
        { key: 'B', label: '3 / √13' },
        { key: 'C', label: '5 / (2√13)' },
        { key: 'D', label: '4/5' }
      ],
      pdfPage: 18,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z19',
      sheetId: SHEET_ID_2025,
      taskNumber: '19',
      orderIndex: 23,
      type: 'single_choice',
      maxPoints: 1,
      prompt:
        'Punkty A, B oraz C leżą na okręgu o środku w punkcie O. Miara kąta BCA jest równa 50° (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Miara kąta ostrego ABO jest równa',
      figureSvg:
        '<svg viewBox="0 0 220 220" class="task-figure-svg" role="img" aria-label="Okrąg o środku O z wpisanym trójkątem ABC i kątem BCA = 50 stopni">' +
        '<circle cx="110" cy="110" r="78" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
        '<polygon points="44,151 171,164 110,32" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
        '<polyline points="44,151 110,110 171,164" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
        '<circle cx="110" cy="110" r="2.5" fill="currentColor"/>' +
        '<text x="106" y="100" font-size="11" font-style="italic" fill="currentColor">O</text>' +
        '<text x="106" y="25" font-size="11" font-style="italic" fill="currentColor">C</text>' +
        '<text x="31" y="156" font-size="11" font-style="italic" fill="currentColor">A</text>' +
        '<text x="176" y="170" font-size="11" font-style="italic" fill="currentColor">B</text>' +
        '<text x="102" y="64" font-size="11" fill="currentColor">50°</text>' +
        '</svg>',
      options: [
        { key: 'A', label: '20°' },
        { key: 'B', label: '35°' },
        { key: 'C', label: '40°' },
        { key: 'D', label: '50°' }
      ],
      pdfPage: 19,
      requiresPdfReference: true
    },
    {
      id: 'mmap-2025-p0-z20',
      sheetId: SHEET_ID_2025,
      taskNumber: '20',
      orderIndex: 24,
      type: 'single_choice',
      maxPoints: 1,
      prompt:
        'W trójkącie równoramiennym ABC dane są: |AC| = |BC| = 4 i |AB| = 3. Na boku BC, między punktami B i C, wybrano taki punkt D, że trójkąty ABC i BDA są podobne (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Odcinek BD ma długość',
      figureSvg:
        '<svg viewBox="0 0 210 210" class="task-figure-svg" role="img" aria-label="Trójkąt równoramienny ABC o ramionach 4, podstawie 3 oraz odcinku AD">' +
        '<polygon points="50,180 160,180 105,30" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
        '<line x1="50" y1="180" x2="136" y2="114" stroke="currentColor" stroke-width="1.6"/>' +
        '<text x="38" y="186" font-size="11" font-style="italic" fill="currentColor">A</text>' +
        '<text x="165" y="186" font-size="11" font-style="italic" fill="currentColor">B</text>' +
        '<text x="102" y="22" font-size="11" font-style="italic" fill="currentColor">C</text>' +
        '<text x="142" y="114" font-size="11" font-style="italic" fill="currentColor">D</text>' +
        '<text x="64" y="106" font-size="11" fill="currentColor">4</text>' +
        '<text x="102" y="196" font-size="11" fill="currentColor">3</text>' +
        '</svg>',
      options: [
        { key: 'A', label: '2' },
        { key: 'B', label: '2,25' },
        { key: 'C', label: '2,5' },
        { key: 'D', label: '3' }
      ],
      pdfPage: 20,
      requiresPdfReference: true
    },
    {
      id: 'mmap-2025-p0-z21',
      sheetId: SHEET_ID_2025,
      taskNumber: '21',
      orderIndex: 25,
      type: 'true_false_multi',
      maxPoints: 1,
      prompt:
        'Dany jest trójkąt ABC, w którym |AB| = 11, |BC| = 12 oraz |∡ABC| = 60° (zobacz rysunek). Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.',
      figureSvg:
        '<svg viewBox="0 0 280 210" class="task-figure-svg" role="img" aria-label="Rysunek trójkąta ABC o bokach AB = 11, BC = 12 i kącie przy wierzchołku B równym 60 stopni">' +
        '<polygon points="40,175 235,175 130,30" fill="none" stroke="currentColor" stroke-width="2"/>' +
        '<path d="M 205,175 A 30,30 0 0 0 218,151" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
        '<text x="26" y="182" font-size="13" font-style="italic" fill="currentColor">A</text>' +
        '<text x="242" y="182" font-size="13" font-style="italic" fill="currentColor">B</text>' +
        '<text x="125" y="20" font-size="13" font-style="italic" fill="currentColor">C</text>' +
        '<text x="130" y="195" font-size="13" fill="currentColor">11</text>' +
        '<text x="192" y="100" font-size="13" fill="currentColor">12</text>' +
        '<text x="184" y="166" font-size="12" fill="currentColor">60°</text>' +
        '</svg>',
      statements: [
        { id: 's1', text: 'Trójkąt ABC jest równoramienny.' },
        { id: 's2', text: 'Pole trójkąta ABC jest równe 33√3.' }
      ],
      pdfPage: 21,
      requiresPdfReference: true
    },
    {
      id: 'mmap-2025-p0-z22',
      sheetId: SHEET_ID_2025,
      taskNumber: '22',
      orderIndex: 26,
      type: 'single_choice',
      maxPoints: 1,
      prompt:
        'W kartezjańskim układzie współrzędnych (x, y) dany jest kwadrat ABCD, w którym A = (4, −1). Przekątne tego kwadratu przecinają się w punkcie S = (1, 3). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Przekątna kwadratu ABCD ma długość',
      options: [
        { key: 'A', label: '5' },
        { key: 'B', label: '7' },
        { key: 'C', label: '10' },
        { key: 'D', label: '14' }
      ],
      pdfPage: 22,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z23',
      sheetId: SHEET_ID_2025,
      taskNumber: '23',
      orderIndex: 27,
      type: 'single_choice',
      maxPoints: 1,
      prompt:
        'W kartezjańskim układzie współrzędnych (x, y) proste k oraz l są określone równaniami k: y = (m − 2)x + 5 oraz l: y = −4x + (m + 3). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Proste k oraz l są równoległe, gdy liczba m jest równa',
      options: [
        { key: 'A', label: '(−4)' },
        { key: 'B', label: '(−2)' },
        { key: 'C', label: '2' },
        { key: 'D', label: '5' }
      ],
      pdfPage: 22,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z24',
      sheetId: SHEET_ID_2025,
      taskNumber: '24',
      orderIndex: 28,
      type: 'single_choice',
      maxPoints: 1,
      prompt:
        'W kartezjańskim układzie współrzędnych (x, y) punkt P = (0, 0) leży na okręgu O o środku w punkcie S = (2, 4). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Okrąg O jest określony równaniem',
      options: [
        { key: 'A', label: '(x − 2)² + (y − 4)² = 2√5' },
        { key: 'B', label: '(x − 2)² + (y − 4)² = 20' },
        { key: 'C', label: '(x + 2)² + (y + 4)² = 2√5' },
        { key: 'D', label: '(x + 2)² + (y + 4)² = 20' }
      ],
      pdfPage: 23,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z25',
      sheetId: SHEET_ID_2025,
      taskNumber: '25',
      orderIndex: 29,
      type: 'open',
      maxPoints: 3,
      prompt: 'Tworząca stożka ma długość 8. Kąt rozwarcia tego stożka ma miarę 120°. Oblicz objętość tego stożka. Zapisz obliczenia.',
      mathExpression: 'l = 8,  kąt rozwarcia = 120°',
      placeholder: 'Wyznacz promień podstawy r oraz wysokość H stożka, następnie oblicz objętość V...',
      pdfPage: 24,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z26',
      sheetId: SHEET_ID_2025,
      taskNumber: '26',
      orderIndex: 30,
      type: 'single_choice',
      maxPoints: 1,
      prompt: 'Objętość sześcianu jest równa 729. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Długość przekątnej tego sześcianu jest równa',
      options: [
        { key: 'A', label: '9√3' },
        { key: 'B', label: '9√2' },
        { key: 'C', label: '3√3' },
        { key: 'D', label: '3√2' }
      ],
      pdfPage: 25,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z27',
      sheetId: SHEET_ID_2025,
      taskNumber: '27',
      orderIndex: 31,
      type: 'single_choice',
      maxPoints: 1,
      prompt: 'Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression:
        'Wszystkich liczb naturalnych trzycyfrowych nieparzystych, w których zapisie dziesiętnym występuje dokładnie jeden raz cyfra 0, jest',
      options: [
        { key: 'A', label: '45' },
        { key: 'B', label: '50' },
        { key: 'C', label: '54' },
        { key: 'D', label: '81' }
      ],
      pdfPage: 25,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z28',
      sheetId: SHEET_ID_2025,
      taskNumber: '28',
      orderIndex: 32,
      type: 'single_choice',
      maxPoints: 1,
      prompt:
        'Doświadczenie losowe polega na dwukrotnym rzucie symetryczną sześcienną kostką do gry, która na każdej ściance ma inną liczbę oczek – od jednego oczka do sześciu oczek. Zdarzenie A polega na tym, że suma liczb wyrzuconych oczek będzie równa 11. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Prawdopodobieństwo zdarzenia A jest równe',
      options: [
        { key: 'A', label: '1/36' },
        { key: 'B', label: '6/36' },
        { key: 'C', label: '11/36' },
        { key: 'D', label: '2/36' }
      ],
      pdfPage: 26,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z29',
      sheetId: SHEET_ID_2025,
      taskNumber: '29',
      orderIndex: 33,
      type: 'single_choice',
      maxPoints: 1,
      prompt: 'Średnia arytmetyczna siedmiu liczb: 1, 2, 3, 4, 5, x, y, jest równa 3. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.',
      mathExpression: 'Suma x + y jest równa',
      options: [
        { key: 'A', label: '4' },
        { key: 'B', label: '5' },
        { key: 'C', label: '6' },
        { key: 'D', label: '7' }
      ],
      pdfPage: 26,
      requiresPdfReference: false
    },
    {
      id: 'mmap-2025-p0-z30',
      sheetId: SHEET_ID_2025,
      taskNumber: '30',
      orderIndex: 34,
      type: 'numeric',
      maxPoints: 2,
      prompt:
        'Na diagramie przedstawiono wyniki sprawdzianu z matematyki w pewnej klasie maturalnej liczącej 24 uczniów. Na osi poziomej podano oceny, które uzyskali uczniowie tej klasy, a na osi pionowej podano liczbę uczniów, którzy otrzymali daną ocenę. Uzupełnij zdania. Wpisz odpowiednie liczby, aby zdania były prawdziwe.',
      figureSvg:
        '<svg viewBox="0 0 380 210" class="task-figure-svg" role="img" aria-label="Diagram słupkowy wyników sprawdzianu: ocena 1 (1 uczeń), ocena 2 (3 uczniów), ocena 3 (4 uczniów), ocena 4 (4 uczniów), ocena 5 (5 uczniów), ocena 6 (7 uczniów)">' +
        '<line x1="56" y1="20" x2="56" y2="170" stroke="currentColor" stroke-width="1.5"/>' +
        '<line x1="56" y1="170" x2="356" y2="170" stroke="currentColor" stroke-width="1.5"/>' +
        '<line x1="56" y1="152" x2="356" y2="152" stroke="currentColor" stroke-opacity="0.2" stroke-width="1"/>' +
        '<line x1="56" y1="134" x2="356" y2="134" stroke="currentColor" stroke-opacity="0.2" stroke-width="1"/>' +
        '<line x1="56" y1="116" x2="356" y2="116" stroke="currentColor" stroke-opacity="0.2" stroke-width="1"/>' +
        '<line x1="56" y1="98" x2="356" y2="98" stroke="currentColor" stroke-opacity="0.2" stroke-width="1"/>' +
        '<line x1="56" y1="80" x2="356" y2="80" stroke="currentColor" stroke-opacity="0.2" stroke-width="1"/>' +
        '<line x1="56" y1="62" x2="356" y2="62" stroke="currentColor" stroke-opacity="0.2" stroke-width="1"/>' +
        '<line x1="56" y1="44" x2="356" y2="44" stroke="currentColor" stroke-opacity="0.2" stroke-width="1"/>' +
        '<line x1="56" y1="26" x2="356" y2="26" stroke="currentColor" stroke-opacity="0.2" stroke-width="1"/>' +
        '<text x="42" y="174" font-size="11" fill="currentColor">0</text>' +
        '<text x="42" y="156" font-size="11" fill="currentColor">1</text>' +
        '<text x="42" y="138" font-size="11" fill="currentColor">2</text>' +
        '<text x="42" y="120" font-size="11" fill="currentColor">3</text>' +
        '<text x="42" y="102" font-size="11" fill="currentColor">4</text>' +
        '<text x="42" y="84" font-size="11" fill="currentColor">5</text>' +
        '<text x="42" y="66" font-size="11" fill="currentColor">6</text>' +
        '<text x="42" y="48" font-size="11" fill="currentColor">7</text>' +
        '<text x="42" y="30" font-size="11" fill="currentColor">8</text>' +
        '<rect x="76" y="152" width="22" height="18" fill="currentColor" fill-opacity="0.28" stroke="currentColor"/>' +
        '<rect x="122" y="116" width="22" height="54" fill="currentColor" fill-opacity="0.28" stroke="currentColor"/>' +
        '<rect x="168" y="98" width="22" height="72" fill="currentColor" fill-opacity="0.28" stroke="currentColor"/>' +
        '<rect x="214" y="98" width="22" height="72" fill="currentColor" fill-opacity="0.28" stroke="currentColor"/>' +
        '<rect x="260" y="80" width="22" height="90" fill="currentColor" fill-opacity="0.28" stroke="currentColor"/>' +
        '<rect x="306" y="44" width="22" height="126" fill="currentColor" fill-opacity="0.28" stroke="currentColor"/>' +
        '<text x="84" y="186" font-size="11" fill="currentColor">1</text>' +
        '<text x="130" y="186" font-size="11" fill="currentColor">2</text>' +
        '<text x="176" y="186" font-size="11" fill="currentColor">3</text>' +
        '<text x="222" y="186" font-size="11" fill="currentColor">4</text>' +
        '<text x="268" y="186" font-size="11" fill="currentColor">5</text>' +
        '<text x="314" y="186" font-size="11" fill="currentColor">6</text>' +
        '<text x="8" y="94" font-size="10" fill="currentColor">uczniów</text>' +
        '<text x="190" y="203" font-size="10" fill="currentColor">ocena</text>' +
        '</svg>',
      tableData: {
        headers: ['Ocena', '1', '2', '3', '4', '5', '6'],
        rows: [['Liczba uczniów', '1', '3', '4', '4', '5', '7']]
      },
      subItems: [
        {
          id: 'n1',
          label: '1. Mediana ocen uzyskanych z tego sprawdzianu przez uczniów tej klasy jest równa:',
          placeholder: 'Wpisz liczbę...'
        },
        {
          id: 'n2',
          label: '2. Dominanta ocen uzyskanych z tego sprawdzianu przez uczniów tej klasy jest równa:',
          placeholder: 'Wpisz liczbę...'
        }
      ],
      pdfPage: 27,
      requiresPdfReference: true
    },
    {
      id: 'mmap-2025-p0-z31',
      sheetId: SHEET_ID_2025,
      taskNumber: '31',
      orderIndex: 35,
      type: 'open',
      maxPoints: 4,
      prompt:
        'Rozważamy wszystkie prostopadłościany ABCDEFGH, w których krawędź BC ma długość 4 oraz suma długości wszystkich krawędzi wychodzących z wierzchołka B jest równa 15 (zobacz rysunek). Niech P(x) oznacza funkcję pola powierzchni całkowitej takiego prostopadłościanu w zależności od długości x krawędzi AB. Wyznacz wzór i dziedzinę funkcji P. Oblicz długość x krawędzi AB tego z rozważanych prostopadłościanów, którego pole powierzchni całkowitej jest największe. Zapisz obliczenia.',
      figureSvg:
        '<svg viewBox="0 0 210 230" class="task-figure-svg" role="img" aria-label="Prostopadłościan ABCDEFGH o krawędzi AB = x oraz BC = 4">' +
        '<rect x="55" y="60" width="90" height="130" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
        '<polygon points="55,60 88,30 178,30 145,60" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
        '<polyline points="178,30 178,160 145,190" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
        '<polyline points="88,30 88,160 178,160" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,4"/>' +
        '<line x1="55" y1="190" x2="88" y2="160" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,4"/>' +
        '<text x="50" y="205" font-size="11" font-style="italic" fill="currentColor">A</text>' +
        '<text x="142" y="205" font-size="11" font-style="italic" fill="currentColor">B</text>' +
        '<text x="182" y="164" font-size="11" font-style="italic" fill="currentColor">C</text>' +
        '<text x="76" y="156" font-size="11" font-style="italic" fill="currentColor">D</text>' +
        '<text x="42" y="64" font-size="11" font-style="italic" fill="currentColor">E</text>' +
        '<text x="150" y="64" font-size="11" font-style="italic" fill="currentColor">F</text>' +
        '<text x="180" y="26" font-size="11" font-style="italic" fill="currentColor">G</text>' +
        '<text x="86" y="24" font-size="11" font-style="italic" fill="currentColor">H</text>' +
        '<text x="98" y="204" font-size="11" font-style="italic" fill="currentColor">x</text>' +
        '<text x="166" y="182" font-size="11" fill="currentColor">4</text>' +
        '</svg>',
      placeholder: 'Wyznacz |BF| = 11 − x, wzór funkcji P(x), dziedzinę D oraz argument maksimum x...',
      pdfPage: 28,
      requiresPdfReference: true
    }
  ];

  function loadCustomTasks() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustomTasks(list) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      /* Ignoruj brak dostępu do localStorage */
    }
  }

  function registerVerifiedTasks(list) {
    if (!Array.isArray(list)) return;
    const existingIds = Object.create(null);
    VERIFIED_TASKS.forEach(function (t) {
      if (t && t.id) existingIds[t.id] = true;
    });
    list.forEach(function (task) {
      if (!task || !task.id || existingIds[task.id]) return;
      existingIds[task.id] = true;
      VERIFIED_TASKS.push(task);
    });
  }

  function getAllTasks() {
    return VERIFIED_TASKS.concat(loadCustomTasks());
  }

  function getTasksForSheet(sheetId) {
    return getAllTasks()
      .filter(function (task) {
        return task.sheetId === sheetId;
      })
      .sort(function (a, b) {
        return (a.orderIndex || 999) - (b.orderIndex || 999);
      });
  }

  function addCustomTask(taskRecord) {
    const list = loadCustomTasks();
    list.push(taskRecord);
    saveCustomTasks(list);
    return taskRecord;
  }

  function removeCustomTask(taskId) {
    const list = loadCustomTasks().filter(function (item) {
      return item.id !== taskId;
    });
    saveCustomTasks(list);
  }

  global.MaturaHub = global.MaturaHub || {};
  global.MaturaHub.registerVerifiedTasks = registerVerifiedTasks;
  global.MaturaHub.getAllTasks = getAllTasks;
  global.MaturaHub.getTasksForSheet = getTasksForSheet;
  global.MaturaHub.addCustomTask = addCustomTask;
  global.MaturaHub.removeCustomTask = removeCustomTask;
  global.MaturaHub.loadCustomTasks = loadCustomTasks;
})(window);
