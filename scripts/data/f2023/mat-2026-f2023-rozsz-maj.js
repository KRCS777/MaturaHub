(function (global) {
  'use strict';

  // Zweryfikowany arkusz: mat-2026-f2023-rozsz-maj
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mmap-2026-r0-z1",
    "sheetId": "mat-2026-f2023-rozsz-maj",
    "taskNumber": "1",
    "orderIndex": 1,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Oblicz granicę (z symbolem Newtona w liczniku). Zapisz obliczenia.",
    "mathExpression": "lim(n→+∞) [ binom(n + 2, n − 1) / ((1/2)n³ − 4n + 7) ]",
    "placeholder": "Rozpisz symbol Newtona za pomocą silni i oblicz granicę ilorazu wielomianów...",
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-r0-z2",
    "sheetId": "mat-2026-f2023-rozsz-maj",
    "taskNumber": "2",
    "orderIndex": 2,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Ze zbioru ośmiu liczb {1, 2, 3, 4, 5, 6, 7, 8} losujemy bez zwracania osiem razy po jednej liczbie. Wylosowane liczby ustawiamy w ciąg zgodnie z kolejnością losowania. Oblicz prawdopodobieństwo zdarzenia A polegającego na tym, że wylosowane liczby utworzą ciąg, w którym iloczyn każdych trzech kolejnych wyrazów będzie liczbą podzielną przez 3. Wynik podaj w postaci nieskracalnego ułamka zwykłego. Zapisz obliczenia.",
    "mathExpression": "",
    "placeholder": "Wyznacz |Ω| = 8!, określ położenie liczb 3 i 6 w ciągu sprzyjającym zdarzeniu A i oblicz P(A)...",
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-r0-z3",
    "sheetId": "mat-2026-f2023-rozsz-maj",
    "taskNumber": "3",
    "orderIndex": 3,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Wykaż, że dla każdej dodatniej liczby rzeczywistej x i dla każdej dodatniej liczby rzeczywistej y prawdziwa jest nierówność",
    "mathExpression": "1/x + 1/y ≤ x/y² + y/x²",
    "placeholder": "Zapisz założenia x > 0, y > 0, przekształć nierówność równoważnie i uzasadnij znak...",
    "pdfPage": 6,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-r0-z4",
    "sheetId": "mat-2026-f2023-rozsz-maj",
    "taskNumber": "4",
    "orderIndex": 4,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Punkty K i L są środkami – odpowiednio – boków AB i BC kwadratu ABCD o boku długości a. Punkt M jest takim punktem na boku BC, że odcinki DK i KM są prostopadłe. Odcinek AL przecina odcinki DK oraz DM w punktach – odpowiednio – P oraz Q (zobacz rysunek). Wykaż, że",
    "mathExpression": "|PQ| = (√5 / 5) · a",
    "figureSvg": "<svg viewBox=\"0 0 260 230\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Kwadrat ABCD o boku a ze środkami K na AB i L na BC, punktem M na BC takim że DK prostopadłe do KM, oraz odcinkiem AL przecinającym DK w P i DM w Q\"><rect x=\"50\" y=\"30\" width=\"160\" height=\"160\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"50\" y1=\"30\" x2=\"130\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"130\" y1=\"190\" x2=\"210\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"190\" x2=\"210\" y2=\"110\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"30\" x2=\"210\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M 121.1,172.1 A 20,20 0 0 1 147.9,181.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"133.2\" cy=\"180.5\" r=\"1.6\" fill=\"currentColor\"/><text x=\"44\" y=\"206\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"126\" y=\"206\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">K</text><text x=\"206\" y=\"206\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"206\" y=\"22\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"44\" y=\"22\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"218\" y=\"114\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">L</text><text x=\"218\" y=\"154\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">M</text><text x=\"117\" y=\"146\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">P</text><text x=\"174\" y=\"114\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">Q</text><text x=\"34\" y=\"114\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">a</text></svg>",
    "placeholder": "Uzasadnij przystawanie ΔDAK i ΔABL (lub użyj układu współrzędnych), wykaż AL ⊥ DK oraz AL ∥ KM i oblicz |PQ|...",
    "pdfPage": 8,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-r0-z5",
    "sheetId": "mat-2026-f2023-rozsz-maj",
    "taskNumber": "5",
    "orderIndex": 5,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Rozwiąż nierówność. Zapisz obliczenia.",
    "mathExpression": "|2x − 6| − |x² − 9| < 0",
    "placeholder": "Rozpatrz przedziały (−∞, −3), [−3, 3), [3, +∞) lub wyłącz wspólny czynnik |x − 3|...",
    "pdfPage": 10,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-r0-z6",
    "sheetId": "mat-2026-f2023-rozsz-maj",
    "taskNumber": "6",
    "orderIndex": 6,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Dany jest ciąg arytmetyczny (aₙ) o skończonej liczbie wyrazów. Liczba wyrazów tego ciągu jest większa od 6. Pierwszy wyraz tego ciągu jest równy 1, a ostatni wyraz tego ciągu jest równy (−2025). Drugi, trzeci i szósty wyraz tego ciągu tworzą – w podanej kolejności – ciąg geometryczny. Oblicz sumę wszystkich wyrazów ciągu (aₙ). Zapisz obliczenia.",
    "mathExpression": "a₁ = 1,   aₙ = −2025,   (a₂, a₃, a₆) — ciąg geometryczny",
    "placeholder": "Wyznacz różnicę r ciągu arytmetycznego z warunku (a₃)² = a₂ · a₆, wyklucz r = 0, oblicz n oraz sumę Sₙ...",
    "pdfPage": 12,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-r0-z7",
    "sheetId": "mat-2026-f2023-rozsz-maj",
    "taskNumber": "7",
    "orderIndex": 7,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Rozwiąż równanie. Zapisz obliczenia.",
    "mathExpression": "sin(6x) − 2 sin(2x) = 0",
    "placeholder": "Przekształć równanie (np. ze wzoru na różnicę sinusów lub sinus sumy) i wyznacz wszystkie serie rozwiązań dla k ∈ ℤ...",
    "pdfPage": 14,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-r0-z8",
    "sheetId": "mat-2026-f2023-rozsz-maj",
    "taskNumber": "8",
    "orderIndex": 8,
    "type": "open",
    "maxPoints": 4,
    "prompt": "W ostrosłupie prawidłowym trójkątnym ABCS podstawa ABC jest trójkątem równobocznym. Długość okręgu opisanego na podstawie ABC jest równa 6√2π, a cosinus kąta między krawędziami bocznymi SB i SC jest równy 5/9. Oblicz długość krawędzi podstawy ABC oraz cosinus kąta między ścianami bocznymi SAC i SBC tego ostrosłupa. Zapisz obliczenia.",
    "mathExpression": "2πR = 6√2π,   cos|∡BSC| = 5/9",
    "placeholder": "Oblicz długość a krawędzi podstawy z promienia R okręgu opisanego, wyznacz kąt dwuścienny β i oblicz cos β...",
    "pdfPage": 16,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-r0-z9",
    "sheetId": "mat-2026-f2023-rozsz-maj",
    "taskNumber": "9",
    "orderIndex": 9,
    "type": "open",
    "maxPoints": 5,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) punkty A = (1, −1) oraz B = (4, 0) są wierzchołkami trójkąta ABC, w którym |CA| = |CB|. Jedno z ramion trójkąta ABC zawiera się w prostej o równaniu x + 2y − 4 = 0. Na boku AC tego trójkąta obrano taki punkt M, że |AM| : |MC| = 1 : 4. Wyznacz równanie okręgu, który ma środek w punkcie M i przechodzi przez punkt C. Zapisz obliczenia.",
    "mathExpression": "A = (1, −1),   B = (4, 0),   |CA| = |CB|,   x + 2y − 4 = 0,   |AM| : |MC| = 1 : 4",
    "placeholder": "Sprawdź przynależność punktów A i B do prostej, wyznacz współrzędne C i M oraz równanie okręgu...",
    "pdfPage": 18,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-r0-z10",
    "sheetId": "mat-2026-f2023-rozsz-maj",
    "taskNumber": "10",
    "orderIndex": 10,
    "type": "open",
    "maxPoints": 5,
    "prompt": "Wyznacz wszystkie rzeczywiste wartości parametru m, gdzie m ≠ 0, dla których funkcja kwadratowa f określona wzorem f(x) = m² · x² − 2mx − m + 1 ma dwa różne miejsca zerowe x₁ oraz x₂ należące do przedziału (−2, 2). Zapisz obliczenia.",
    "mathExpression": "f(x) = m² · x² − 2mx − m + 1   (m ≠ 0),   x₁ ≠ x₂,   x₁, x₂ ∈ (−2, 2)",
    "placeholder": "Zapisz i rozwiąż układ warunków: f(p) < 0 (lub Δ > 0), p ∈ (−2, 2), f(−2) > 0, f(2) > 0 (lub wzory na x₁, x₂ / wzory Viète'a)...",
    "pdfPage": 20,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-r0-z11",
    "sheetId": "mat-2026-f2023-rozsz-maj",
    "taskNumber": "11",
    "orderIndex": 11,
    "type": "open",
    "maxPoints": 6,
    "prompt": "W czworokącie ABCD są dane: |AB| = 9, |AD| = 10 oraz |∡BAD| = 60°. W ten czworokąt wpisano okrąg oraz na tym czworokącie opisano okrąg (zobacz rysunek). Oblicz długości boków BC i CD oraz pole czworokąta ABCD. Zapisz obliczenia.",
    "mathExpression": "|AB| = 9,   |AD| = 10,   |∡BAD| = 60°",
    "figureSvg": "<svg viewBox=\"0 0 280 245\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Czworokąt ABCD o bokach AB = 9, AD = 10 i kącie BAD = 60 stopni, z wpisanym w niego okręgiem oraz opisanym na nim okręgiem\"><circle cx=\"135\" cy=\"130\" r=\"99.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><circle cx=\"162\" cy=\"124.8\" r=\"62.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"54,187.2 216,187.2 228.9,98.1 144,31.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M 76,187.2 A 22,22 0 0 0 65,168.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"38\" y=\"198\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"220\" y=\"198\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"236\" y=\"98\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"140\" y=\"20\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"132\" y=\"203\" font-size=\"12\" fill=\"currentColor\">9</text><text x=\"83\" y=\"102\" font-size=\"12\" fill=\"currentColor\">10</text><text x=\"78\" y=\"176\" font-size=\"11\" fill=\"currentColor\">60°</text></svg>",
    "placeholder": "Zastosuj własności czworokąta wpisanego i opisanego na okręgu, twierdzenie cosinusów do trójkątów ABD i BCD oraz oblicz pole...",
    "pdfPage": 24,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-r0-z12-1",
    "sheetId": "mat-2026-f2023-rozsz-maj",
    "taskNumber": "12.1",
    "orderIndex": 12,
    "type": "open",
    "maxPoints": 3,
    "prompt": "W projekcie ogrodu zaplanowano kwietnik w kształcie trójkąta równoramiennego o podstawie długości x metrów nieprzekraczającej 10 metrów. Na tym kwietniku ma znajdować się fontanna w kształcie koła o średnicy 4 metrów, które ma być styczne do każdego z boków trójkątnego kwietnika (zobacz rysunek). Projektantowi zależy, aby przy tak ustalonej wielkości fontanny pole tego kwietnika było najmniejsze. Wykaż, że pole P (wyrażone w metrach kwadratowych) trójkątnego kwietnika o podstawie długości x metrów jest określone wzorem",
    "mathExpression": "P(x) = 2x³ / (x² − 16)",
    "figureSvg": "<svg viewBox=\"0 0 260 215\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Trójkątny kwietnik równoramienny o podstawie x między ścieżkami ogrodowymi z wpisaną kolistą fontanną o średnicy 4 metrów\"><polygon points=\"95,175 165,175 130,50\" fill=\"currentColor\" fill-opacity=\"0.14\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"130\" cy=\"148.5\" r=\"26.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"5,4\"/><polyline points=\"40,175 80.5,175 120,33.8 120,15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polyline points=\"220,175 179.5,175 140,33.8 140,15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"40\" y1=\"189\" x2=\"220\" y2=\"189\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"126\" y=\"205\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">x</text></svg>",
    "placeholder": "Oznacz wysokość h i ramię b trójkąta równoramiennego, przyjmij r = 2 i wyznacz h w zależności od x...",
    "pdfPage": 28,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-r0-z12-2",
    "sheetId": "mat-2026-f2023-rozsz-maj",
    "taskNumber": "12.2",
    "orderIndex": 13,
    "type": "open",
    "maxPoints": 4,
    "prompt": "W projekcie ogrodu zaplanowano kwietnik w kształcie trójkąta równoramiennego o podstawie długości x metrów nieprzekraczającej 10 metrów, z wpisaną fontanną o średnicy 4 metrów. Pole P trójkątnego kwietnika o podstawie długości x metrów jest określone wzorem P(x) = 2x³ / (x² − 16) dla każdego x ∈ (4, 10]. Wyznacz długość x podstawy trójkątnego kwietnika, dla której pole tego kwietnika jest najmniejsze. Oblicz to najmniejsze pole. Zapisz obliczenia.",
    "mathExpression": "P(x) = 2x³ / (x² − 16)   dla każdego x ∈ (4, 10]",
    "placeholder": "Oblicz pochodną P'(x), wyznacz punkt krytyczny w przedziale (4, 10], uzasadnij minimum i oblicz najmniejsze pole...",
    "pdfPage": 30,
    "requiresPdfReference": false
  }
];

  const ANSWER_KEYS = {
  "mmap-2026-r0-z1": {
    "taskId": "mmap-2026-r0-z1",
    "officialAnswer": "1/3",
    "acceptedValues": [
      "1/3"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2026), str. 2–3",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_rozszerzony/MMAP-R0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i poprawny wynik: 1/3.",
      "1 pkt – zapisanie wyrażenia binom(n + 2, n − 1) w postaci (n − 1)! · n(n + 1)(n + 2) / ([n + 2 − (n − 1)]! · (n − 1)!) lub w postaci n(n + 1)(n + 2) / 6.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwaga: Jeżeli zdający zapisze symbol Newtona błędnie jako n(n + 1)(n + 2) / 3 lub n(n + 1)(n + 2), lub popełni błąd rachunkowy, ale otrzyma iloraz wielomianów stopnia trzeciego i konsekwentnie do popełnionego błędu obliczy granicę, to otrzymuje 1 punkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 2–3 zasad oceniania).",
      "steps": [
        "Stosujemy wzór na symbol Newtona dla każdej liczby naturalnej n ≥ 1: binom(n + 2, n − 1) = (n − 1)! · n(n + 1)(n + 2) / (3! · (n − 1)!) = n(n + 1)(n + 2) / 6.",
        "Podstawiamy otrzymane wyrażenie do granicy ciągu: lim(n→+∞) [ (n(n + 1)(n + 2) / 6) / ((1/2)n³ − 4n + 7) ].",
        "Wyłączamy n³ w liczniku i mianowniku: lim(n→+∞) [ n³ · (1 + 3/n + 2/n²) / (6n³ · (1/2 − 4/n² + 7/n³)) ].",
        "Po skróceniu przez n³ otrzymujemy lim(n→+∞) [ (1 + 3/n + 2/n²) / (6 · (1/2 − 4/n² + 7/n³)) ] = 1 / (6 · 1/2) = 1/3."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny poprawności zapisu obliczeń."
    }
  },
  "mmap-2026-r0-z2": {
    "taskId": "mmap-2026-r0-z2",
    "officialAnswer": "P(A) = 1/28",
    "acceptedValues": [
      "1/28",
      "P(A) = 1/28"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2026), str. 3–4",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_rozszerzony/MMAP-R0-100-2605-zasady.pdf",
    "criteria": [
      "3 pkt – zastosowanie poprawnej metody i poprawny wynik: 1/28.",
      "2 pkt – wyznaczenie liczby wszystkich zdarzeń elementarnych oraz wyznaczenie liczby wszystkich zdarzeń elementarnych sprzyjających zdarzeniu A, np. |Ω| = 8! oraz |A| = 2 · 6!.",
      "1 pkt – wyznaczenie liczby wszystkich zdarzeń elementarnych, np. |Ω| = 8! ALBO zapisanie, że trzecim i szóstym wyrazem ciągu sprzyjającego zdarzeniu A musi być liczba podzielna przez 3 ALBO wyznaczenie |A| = 2 · 6!.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwaga: Przy ustaleniu, że trzecim i szóstym wyrazem muszą być liczby podzielne przez 3, błędne |A| = 6! lub |A| = 2 · 2 · 6! z konsekwentnym dokończeniem daje 2 pkt; samo |Ω| = C(8, 2) lub |Ω| = 8 · 7 bez komentarza daje 0 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 3–4 zasad oceniania).",
      "steps": [
        "Zdarzeniami elementarnymi są wszystkie permutacje zbioru {1, 2, 3, 4, 5, 6, 7, 8}. W modelu klasycznym |Ω| = 8!.",
        "Iloczyn trzech liczb całkowitych jest podzielny przez 3 wtedy i tylko wtedy, gdy co najmniej jedna z nich dzieli się przez 3. W zbiorze {1, ..., 8} są dokładnie dwie liczby podzielne przez 3: 3 oraz 6.",
        "W ciągu (a₁, a₂, a₃, a₄, a₅, a₆, a₇, a₈) sprzyjającym zdarzeniu A jedna liczba podzielna przez 3 musi znajdować się wśród (a₁, a₂, a₃), a druga wśród (a₆, a₇, a₈). Zatem a₄ oraz a₅ nie dzielą się przez 3.",
        "Ponieważ iloczyny a₃ · a₄ · a₅ oraz a₄ · a₅ · a₆ są podzielne przez 3, to liczby a₃ i a₆ muszą być podzielne przez 3, czyli {a₃, a₆} = {3, 6}. Wtedy każda trójka kolejnych wyrazów zawiera 3 lub 6.",
        "Zdarzeniu A sprzyjają dokładnie ciągi mające 3 i 6 na pozycjach trzeciej i szóstej, więc |A| = 2 · 6!.",
        "Obliczamy prawdopodobieństwo: P(A) = |A| / |Ω| = (2 · 6!) / 8! = 2 / (8 · 7) = 1/28."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — wymaga samodzielnej oceny argumentacji i obliczeń."
    }
  },
  "mmap-2026-r0-z3": {
    "taskId": "mmap-2026-r0-z3",
    "officialAnswer": "Dowód: dla x > 0 i y > 0 nierówność jest równoważna (x + y)(x − y)² ≥ 0 (lub (x + y)(x − y)² / (x²y²) ≥ 0).",
    "acceptedValues": [
      "(x + y)(x − y)² ≥ 0"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2026), str. 4–8",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_rozszerzony/MMAP-R0-100-2605-zasady.pdf",
    "criteria": [
      "3 pkt – poprawne przekształcenia i przeprowadzenie pełnego rozumowania: przekształcenie nierówności do (x − y)² ≥ 0 (lub (x − y)²/(x²y²) ≥ 0) z komentarzem o nieujemności kwadratu ALBO do (x + y)(x − y)² ≥ 0 (lub przez x²y²) z uzasadnieniem dla x, y > 0 ALBO wyznaczenie minimum funkcji f(x) dla x = y.",
      "2 pkt – przekształcenie nierówności do postaci x² − 2xy + y² ≥ 0 (lub przez x²y²) ALBO do (x + y)(x − y)² ≥ 0 bez pełnego uzasadnienia ALBO obliczenie miejsca zerowego pochodnej f: x = y.",
      "1 pkt – przekształcenie nierówności do postaci W(x, y) ≥ 0 (np. x³ + y³ − xy² − x²y ≥ 0) lub przez x²y² ALBO do (x + y)(x² − xy + y²)/(x²y²) ≥ (x + y)/(xy) ALBO wyznaczenie pochodnej f'(x) = 1/y² − 2y/x³ + 1/x².",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. sprawdzenie tylko dla wybranych wartości x i y), albo brak rozwiązania.",
      "Uwaga: Przekształcenie do (x² − y²)(x − y) ≥ 0 z rozważeniem x > y i x < y przy pominięciu x = y daje 2 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – suma sześcianów, str. 5–6 zasad oceniania).",
      "steps": [
        "Z założenia x > 0 oraz y > 0, więc x²y² > 0. Mnożymy obie strony nierówności 1/x + 1/y ≤ x/y² + y/x² przez x²y² i otrzymujemy xy² + yx² ≤ x³ + y³.",
        "Stosujemy wzór na sumę sześcianów oraz wyłączamy xy po lewej stronie: xy(x + y) ≤ (x + y)(x² − xy + y²).",
        "Przenosimy wszystko na prawą stronę: 0 ≤ (x + y)(x² − 2xy + y²), czyli 0 ≤ (x + y)(x − y)².",
        "Ponieważ (x + y) jest dodatnie jako suma dwóch liczb dodatnich x i y, a (x − y)² jest nieujemne jako kwadrat liczby rzeczywistej, iloczyn (x + y)(x − y)² jest nieujemny.",
        "Zatem nierówność 0 ≤ (x + y)(x − y)² jest prawdziwa dla każdych x, y > 0, co oznacza prawdziwość wyjściowej nierówności 1/x + 1/y ≤ x/y² + y/x²."
      ],
      "pointsBreakdown": "Zadanie dowodowe (0–3 pkt) — wymaga samodzielnej oceny poprawności rozumowania (akceptowane także Sposoby II–IV)."
    }
  },
  "mmap-2026-r0-z4": {
    "taskId": "mmap-2026-r0-z4",
    "officialAnswer": "Dowód: |PQ| = (√5 / 5) · a (m.in. z przystawania ΔDAK i ΔABL oraz podobieństwa ΔDKM i ΔDPQ albo analitycznie: P = (2a/5, a/5), Q = (4a/5, 2a/5)).",
    "acceptedValues": [
      "|PQ| = (√5 / 5)a"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2026), str. 8–15",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_rozszerzony/MMAP-R0-100-2605-zasady.pdf",
    "criteria": [
      "3 pkt – poprawne przekształcenia i przeprowadzenie pełnego rozumowania.",
      "2 pkt – uzasadnienie, że AL i DK są prostopadłe (lub AL i KM są równoległe) oraz wyznaczenie poprawnego równania z niewiadomą |PQ|, ALBO przyjęcie AL ⊥ DK (lub AL ∥ KM) bez uzasadnienia i pełne dokończenie dowodu, ALBO obliczenie współrzędnych Q = (4a/5, 2a/5).",
      "1 pkt – uzasadnienie AL ⊥ DK (lub AL ∥ KM), ALBO obliczenie |KM| = (√5/4)a i jednego z boków |DK| = (√5/2)a, |DM| = (5/4)a, ALBO obliczenie jednego z odcinków |AP| = a/√5, |DP| = 2a/√5, |PK| = a/(2√5), ALBO P = (2a/5, a/5), ALBO uzasadnienie przystawania trójkątów EKD i MKD.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. błędne założenie |∡AKD| = 60°), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 9–10 zasad oceniania).",
      "steps": [
        "Oznaczmy |∡ADK| = α, wtedy |∡DKA| = 90° − α. Ponieważ |DA| = |AB| = a, |AK| = |BL| = a/2 i kąty DAK oraz ABL są proste, trójkąty DAK i ABL są przystające (cecha bkb). Zatem |∡BAL| = α oraz |∡ALB| = 90° − α.",
        "Kąty ostre trójkąta APK są równe α i 90° − α, więc trójkąt APK jest prostokątny (AL ⊥ DK) oraz podobny do trójkątów DAK i DPA.",
        "Z podobieństwa tych trójkątów: |AD|/|AK| = |AP|/|PK| = |DP|/|AP| = 2, skąd |DP| = 2|AP| = 4|PK|, a zatem |DK| = 5|PK|.",
        "Kąt DKM jest prosty i |∡KDM| = |∡PDQ|, więc trójkąty prostokątne DKM oraz DPQ są podobne w skali |DK|/|DP| = 5/4. Stąd |PQ| = (4/5)|KM|.",
        "Ponieważ trójkąt KBM jest podobny do trójkąta ABL w skali 1 : 2, to |KM| = (1/2)|AL| = (1/2)|DK| = (1/2)√(a² + (a/2)²) = (√5 / 4)a.",
        "Stąd |PQ| = (4/5) · (√5 / 4)a = (√5 / 5)a, co należało wykazać."
      ],
      "pointsBreakdown": "Zadanie dowodowe (0–3 pkt) — wymaga samodzielnej oceny poprawności rozumowania (akceptowane także Sposoby II–V)."
    }
  },
  "mmap-2026-r0-z5": {
    "taskId": "mmap-2026-r0-z5",
    "officialAnswer": "x ∈ (−∞, −5) ∪ (−1, 3) ∪ (3, +∞)",
    "acceptedValues": [
      "(-∞,-5)∪(-1,3)∪(3,+∞)",
      "x ∈ (−∞, −5) ∪ (−1, 3) ∪ (3, +∞)"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2026), str. 15–21",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_rozszerzony/MMAP-R0-100-2605-zasady.pdf",
    "criteria": [
      "4 pkt – zastosowanie poprawnej metody i poprawny wynik: x ∈ (−∞, −5) ∪ (−1, 3) ∪ (3, +∞).",
      "3 pkt – zapisanie trzech przedziałów (−∞, −3), [−3, 3), [3, +∞), opuszczenie modułów i rozwiązanie nierówności w dwóch z nich ALBO rozwiązanie 2 − |x + 3| < 0 ALBO zapisanie koniunkcji 2 − |x + 3| < 0 i x ≠ 3 ALBO przekształcenie do (x − 3)²(x + 1)(x + 5) > 0 ALBO rozpisanie 4 przypadków i rozwiązanie dwóch.",
      "2 pkt – zapisanie trzech przedziałów oraz nierówności bez modułów w każdym z nich ALBO zapisanie |x − 3| · (2 − |x + 3|) < 0 ALBO sprowadzenie do 1 < |x + 3|/2 (lub z założeniem x ≠ 3) ALBO wyznaczenie dwóch pierwiastków x⁴ − 22x² + 24x + 45 > 0 ALBO narysowanie wykresów f(x) = |2x − 6| i g(x) = |x² − 9|.",
      "1 pkt – zapisanie trzech przedziałów i opuszczenie modułów w jednym z nich ALBO rozwiązanie jednego przedziału ALBO zapisanie 2|x − 3| − |(x − 3)(x + 3)| < 0 lub (2x − 6)² < (x² − 9)².",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwaga: Brak wykluczenia x = 3 z rozwiązania lub rozpatrzenie tylko nierówności ostrych bez wyczerpania ℝ ogranicza ocenę do co najwyżej 3 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – przedziały oraz Sposób II – rozkład na czynniki, str. 18–19 zasad oceniania).",
      "steps": [
        "Wyznaczamy przedziały wyczerpujące zbiór ℝ względem miejsc zerowych wyrażeń pod wartością bezwzględną: (−∞, −3), [−3, 3) oraz [3, +∞).",
        "Przypadek 1 (x ∈ (−∞, −3)): −2x + 6 − x² + 9 < 0 ⇒ −x² − 2x + 15 < 0 ⇒ −(x + 5)(x − 3) < 0 ⇒ x ∈ (−∞, −5) ∪ (3, +∞). Po uwzględnieniu warunku x ∈ (−∞, −3) otrzymujemy x ∈ (−∞, −5).",
        "Przypadek 2 (x ∈ [−3, 3)): −2x + 6 + x² − 9 < 0 ⇒ x² − 2x − 3 < 0 ⇒ (x + 1)(x − 3) < 0 ⇒ x ∈ (−1, 3). Część wspólna z [−3, 3) to x ∈ (−1, 3).",
        "Przypadek 3 (x ∈ [3, +∞)): 2x − 6 − x² + 9 < 0 ⇒ −x² + 2x + 3 < 0 ⇒ −(x + 1)(x − 3) < 0 ⇒ x ∈ (−∞, −1) ∪ (3, +∞). Część wspólna z [3, +∞) to x ∈ (3, +∞).",
        "Alternatywnie (Sposób II): |2x − 6| − |x² − 9| = |x − 3| · (2 − |x + 3|) < 0 ⇔ x ≠ 3 ∧ |x + 3| > 2 ⇔ x ≠ 3 ∧ (x < −5 ∨ x > −1).",
        "Ostatecznie zbiorem rozwiązań jest (−∞, −5) ∪ (−1, 3) ∪ (3, +∞)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — wymaga samodzielnej oceny poprawności przekształceń i zapisu zbioru rozwiązań."
    }
  },
  "mmap-2026-r0-z6": {
    "taskId": "mmap-2026-r0-z6",
    "officialAnswer": "−1 026 168",
    "acceptedValues": [
      "-1026168",
      "−1 026 168"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2026), str. 21–24",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_rozszerzony/MMAP-R0-100-2605-zasady.pdf",
    "criteria": [
      "4 pkt – zastosowanie poprawnej metody i poprawny wynik: (−1 026 168).",
      "3 pkt – obliczenie liczby n wyrazów ciągu arytmetycznego: n = 1014.",
      "2 pkt – rozwiązanie równania z jedną niewiadomą r (r = 0 oraz r = −2) ALBO obliczenie r = −2 spełniającej warunki zadania ALBO wyznaczenie q = 1 oraz q = 3 (lub q = 3) ALBO obliczenie a₂ = −1 przy niestałości ciągu ALBO zapisanie równania z niewiadomą n.",
      "1 pkt – zapisanie równania z jedną niewiadomą r, np. (1 + 2r)² = (1 + r)(1 + 5r), ALBO równania z q: 3q − 3 = q² − q ALBO z a₂: a₂ = 1 + 2a₂ ALBO wyznaczenie r = −2026 / (n − 1).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. pomylenie ciągu arytmetycznego z geometrycznym lub przyjęcie r = −2 bez uzasadnienia), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 22–23 zasad oceniania).",
      "steps": [
        "Niech r oznacza różnicę ciągu arytmetycznego (aₙ). Ponieważ a₁ = 1, otrzymujemy: a₂ = 1 + r, a₃ = 1 + 2r, a₆ = 1 + 5r.",
        "Wyrazy (a₂, a₃, a₆) tworzą ciąg geometryczny, więc (a₃)² = a₂ · a₆, skąd (1 + 2r)² = (1 + r)(1 + 5r).",
        "Rozwiązujemy równanie: 1 + 4r + 4r² = 1 + 6r + 5r² ⇒ 0 = r² + 2r ⇒ r(r + 2) = 0, czyli r = 0 lub r = −2.",
        "Dla r = 0 warunki zadania nie są spełnione, gdyż a₁ = 1 ≠ −2025 = aₙ. Dla r = −2 mamy a₂ = −1, a₃ = −3, a₆ = −9 (ciąg geometryczny o ilorazie 3), więc r = −2 spełnia warunki.",
        "Obliczamy liczbę wyrazów n z aₙ = a₁ + (n − 1)r: −2025 = 1 + (n − 1) · (−2) ⇒ −2026 = −2(n − 1) ⇒ n = 1014.",
        "Obliczamy sumę wszystkich wyrazów: S₁₀₁₄ = ((1 + (−2025)) / 2) · 1014 = (−1012) · 1014 = −1 026 168."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — wymaga samodzielnej oceny uzasadnienia r = −2 i obliczeń."
    }
  },
  "mmap-2026-r0-z7": {
    "taskId": "mmap-2026-r0-z7",
    "officialAnswer": "x = πk/2 lub x = −π/12 + πk/2 lub x = π/12 + πk/2, gdzie k ∈ ℤ",
    "acceptedValues": [
      "x = πk/2, x = -π/12 + πk/2, x = π/12 + πk/2 (k ∈ ℤ)"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2026), str. 24–27",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_rozszerzony/MMAP-R0-100-2605-zasady.pdf",
    "criteria": [
      "4 pkt – zastosowanie poprawnej metody i poprawny wynik, np.: πk/2 oraz −π/12 + πk/2 oraz π/12 + πk/2, gdzie k ∈ ℤ (lub równoważnie z okresem πk: πk/2, ±π/12 + πk, ±5π/12 + πk).",
      "3 pkt – przekształcenie równania do postaci alternatywy równań trygonometrycznych i rozwiązanie jednego z równań tej alternatywy.",
      "2 pkt – przekształcenie równania do postaci alternatywy równań trygonometrycznych, np. sin(2x) = 0 lub cos²(2x) = 3/4 (albo 2 cos(4x) − 1 = 0, albo 4 sin²(2x) − 1 = 0).",
      "1 pkt – zastosowanie wzoru na sinus sumy: sin(4x)cos(2x) + cos(4x)sin(2x) − 2sin(2x) = 0 ALBO wzoru na różnicę sinusów: 2cos(4x)sin(2x) − sin(2x) = 0 ALBO wzoru na sinus potrojonego kąta: −4sin³(2x) + 3sin(2x) − 2sin(2x) = 0.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób II – poprzez różnicę sinusów, str. 27 zasad oceniania).",
      "steps": [
        "Zapisujemy równanie jako [sin(6x) − sin(2x)] − sin(2x) = 0 i stosujemy wzór na różnicę sinusów: 2 cos((6x + 2x)/2) · sin((6x − 2x)/2) − sin(2x) = 0.",
        "Upraszczamy i wyłączamy sin(2x) przed nawias: 2 cos(4x) sin(2x) − sin(2x) = 0 ⇒ sin(2x) · [2 cos(4x) − 1] = 0.",
        "Stąd sin(2x) = 0 lub cos(4x) = 1/2.",
        "Rozwiązujemy sin(2x) = 0: 2x = πk ⇒ x = πk/2, gdzie k ∈ ℤ.",
        "Rozwiązujemy cos(4x) = 1/2: 4x = π/3 + 2πk lub 4x = −π/3 + 2πk ⇒ x = π/12 + πk/2 lub x = −π/12 + πk/2, gdzie k ∈ ℤ.",
        "Rozwiązaniami równania są wszystkie liczby postaci πk/2, −π/12 + πk/2 oraz π/12 + πk/2, gdzie k ∈ ℤ (równoważnie w Sposobie I/III: πk/2, ±π/12 + πk, ±5π/12 + πk)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — wymaga samodzielnej oceny przekształceń trygonometrycznych i wszystkich serii rozwiązań."
    }
  },
  "mmap-2026-r0-z8": {
    "taskId": "mmap-2026-r0-z8",
    "officialAnswer": "a = 3√6 oraz cos β = 5/14",
    "acceptedValues": [
      "a = 3√6, cos β = 5/14"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2026), str. 28–34",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_rozszerzony/MMAP-R0-100-2605-zasady.pdf",
    "criteria": [
      "4 pkt – zastosowanie poprawnej metody i poprawny wynik: a = 3√6 oraz cos β = 5/14.",
      "3 pkt – obliczenie wysokości x ściany bocznej opuszczonej na krawędź boczną: x = √42 ALBO obliczenie sin(β/2) = 3/(2√7) ALBO obliczenie a = 3√6 i zapisanie zależności między funkcjami kątów α i β ALBO obliczenie cos β = 5/14.",
      "2 pkt – obliczenie a = 3√6 oraz cos(α/2) = √7/3 ALBO zapisanie związków x/a = √7/3 oraz sin(β/2) = |EB|/x ALBO obliczenie długości krawędzi bocznej b = 9√3/2 (lub b² = 243/4) ALBO zapisanie zależności między b i x (np. x/b = 2√14/9) ALBO zapisanie zależności między funkcjami kątów α i β.",
      "1 pkt – obliczenie długości krawędzi podstawy a = 3√6 ALBO obliczenie cos(α/2) = √7/3 ALBO sin α = 2√14/9 ALBO zastosowanie tw. cosinusów do trójkąta ABD (a² = 2x² − 2x² cos β) lub BCS (a² = 2b² − 2b² cos α) ALBO zapisanie zależności między a, x, α lub b, x, α.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. rozpatrywanie innej bryły niż ostrosłup prawidłowy trójkątny), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – z pominięciem krawędzi bocznej, str. 30–31 zasad oceniania).",
      "steps": [
        "Obliczamy promień R okręgu opisanego na podstawie ABC: 2πR = 6√2π ⇒ R = 3√2.",
        "Dla trójkąta równobocznego o boku a mamy R = a√3/3, więc a√3/3 = 3√2 ⇒ a = 3√6.",
        "Oznaczmy α = |∡BSC|, a przez D oznaczmy wspólny spodek wysokości ścian bocznych BCS (z wierzchołka B) oraz ACS (z wierzchołka A) na krawędzi bocznej SC. Szukany kąt dwuścienny β = |∡ADB|, a długości równych wysokości ścian wynoszą x = |AD| = |BD|.",
        "Ze wzoru na cosinus podwojonego kąta: cos α = 2 cos²(α/2) − 1 ⇒ 5/9 = 2 cos²(α/2) − 1 ⇒ cos²(α/2) = 7/9. Ponieważ α < 180°, mamy cos(α/2) = √7/3.",
        "Jeśli F jest środkiem BC, to |∡FCS| = 90° − α/2, skąd w trójkącie prostokątnym BDC mamy |∡CBD| = α/2. Zatem x/a = cos(α/2), czyli x = 3√6 · (√7/3) = √42.",
        "Stosujemy twierdzenie cosinusów do trójkąta ABD: a² = x² + x² − 2x² cos β ⇒ (3√6)² = 2 · 42 − 2 · 42 cos β ⇒ 54 = 84 − 84 cos β ⇒ cos β = 30/84 = 5/14."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — wymaga samodzielnej oceny interpretacji kąta dwuściennego i obliczeń (akceptowane także Sposoby II–IV)."
    }
  },
  "mmap-2026-r0-z9": {
    "taskId": "mmap-2026-r0-z9",
    "officialAnswer": "(x − 6/5)² + (y + 3/5)² = 16/5",
    "acceptedValues": [
      "(x - 6/5)^2 + (y + 3/5)^2 = 16/5",
      "(x − 6/5)² + (y + 3/5)² = 16/5"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2026), str. 34–39",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_rozszerzony/MMAP-R0-100-2605-zasady.pdf",
    "criteria": [
      "5 pkt – zastosowanie poprawnej metody i poprawny wynik: (x − 6/5)² + (y + 3/5)² = 16/5.",
      "4 pkt – obliczenie współrzędnych C = (2, 1) oraz M = (6/5, −3/5) ALBO obliczenie C = (2, 1) oraz |MC| = 4/√5 (w Sposobie II: M = (6/5, −3/5) oraz wektor AM = [1/5, 2/5] lub MC = [4/5, 8/5]).",
      "3 pkt – obliczenie współrzędnych punktu C = (2, 1) (z uzasadnieniem rachunkowym) ALBO zapisanie równania z jedną niewiadomą na współrzędną punktu C oraz wzorów na x_M, y_M w zależności od A i C.",
      "2 pkt – zapisanie równania z jedną niewiadomą (x_C lub y_C), np. 6x_C + 2(−½x_C + 2) − 14 = 0, ALBO wyznaczenie równania symetralnej boku AB i wzorów na x_M, y_M.",
      "1 pkt – wyznaczenie równania symetralnej boku AB: 6x + 2y − 14 = 0 ALBO zapisanie C = (x_C, −½x_C + 2) ALBO wyznaczenie x_M, y_M w zależności od współrzędnych A i C.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 36–37 zasad oceniania).",
      "steps": [
        "Sprawdzamy równanie x + 2y − 4 = 0: punkt A = (1, −1) nie spełnia równania (1 − 2 − 4 ≠ 0), natomiast punkt B = (4, 0) spełnia (4 + 0 − 4 = 0). Zatem w tej prostej zawiera się ramię BC.",
        "Niech C = (x_C, y_C). Z równania prostej BC mamy y_C = −½x_C + 2.",
        "Z warunku |CA| = |CB| (czyli |CA|² = |CB|²): (1 − x_C)² + (−1 − y_C)² = (4 − x_C)² + (0 − y_C)² ⇒ 1 − 2x_C + x_C² + 1 + 2y_C + y_C² = 16 − 8x_C + x_C² + y_C² ⇒ 6x_C + 2y_C − 14 = 0.",
        "Podstawiamy y_C = −½x_C + 2: 6x_C + 2(−½x_C + 2) − 14 = 0 ⇒ 5x_C = 10 ⇒ x_C = 2, stąd y_C = 1, czyli C = (2, 1).",
        "Ponieważ M leży na boku AC i |AM| : |MC| = 1 : 4, to wektor AM = (1/5) · AC = (1/5) · [2 − 1, 1 − (−1)] = [1/5, 2/5]. Stąd M = (1 + 1/5, −1 + 2/5) = (6/5, −3/5).",
        "Obliczamy kwadrat promienia okręgu o środku M przechodzącego przez C: r² = |MC|² = (2 − 6/5)² + (1 + 3/5)² = (4/5)² + (8/5)² = 80/25 = 16/5. Równanie okręgu ma postać (x − 6/5)² + (y + 3/5)² = 16/5."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–5 pkt) — wymaga samodzielnej oceny poprawności obliczeń (akceptowany także Sposób II z tw. Talesa)."
    }
  },
  "mmap-2026-r0-z10": {
    "taskId": "mmap-2026-r0-z10",
    "officialAnswer": "m ∈ (1, +∞)",
    "acceptedValues": [
      "(1,+∞)",
      "m ∈ (1, +∞)"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2026), str. 39–46",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_rozszerzony/MMAP-R0-100-2605-zasady.pdf",
    "criteria": [
      "5 pkt – zastosowanie poprawnej metody i poprawny wynik: m ∈ (1, +∞).",
      "4 pkt – rozwiązanie wszystkich pięciu warunków 1)–5): f(p) < 0 (lub q < 0, lub Δ > 0), p > −2, p < 2, f(−2) > 0, f(2) > 0 (lub równoważnych w Sposobie II / III).",
      "3 pkt – rozwiązanie czterech spośród warunków 1)–5).",
      "2 pkt – rozwiązanie trzech spośród warunków 1)–5) (lub w Sposobie II wyznaczenie m ∈ (0, +∞) i miejsc zerowych x₁, x₂ oraz rozwiązanie jednego z warunków −2 < x₁ < 2, −2 < x₂ < 2).",
      "1 pkt – zapisanie wszystkich warunków 1)–5) ALBO rozwiązanie jednego z warunków 1)–5) (w Sposobie II: wyznaczenie m ∈ (0, +∞) lub miejsc zerowych x₁, x₂).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (rozwiązywanie Δ ≥ 0 daje 0 pkt za tę część), albo brak rozwiązania.",
      "Uwaga: Niepełne rozwiązanie wszystkich 5 warunków lub błąd nierachunkowy ogranicza punktację do co najwyżej 3 punktów."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – interpretacja geometryczna, str. 42–43 zasad oceniania).",
      "steps": [
        "Ponieważ m ≠ 0, współczynnik przy x² jest dodatni (m² > 0), więc parabola ma ramiona skierowane w górę. Dwa różne miejsca zerowe należą do (−2, 2) wtedy i tylko wtedy, gdy: 1) f(p) < 0 (lub Δ > 0), 2) p > −2, 3) p < 2, 4) f(−2) > 0, 5) f(2) > 0.",
        "Odcięta wierzchołka wynosi p = −(−2m)/(2m²) = 1/m. Z warunku 1) f(1/m) < 0 mamy m²(1/m)² − 2m(1/m) − m + 1 < 0 ⇒ −m < 0 (i m ≠ 0) ⇒ m ∈ (0, +∞).",
        "Warunki 2) i 3) oznaczają −2 < 1/m < 2 ⇔ 1/|m| < 2 ⇔ |m| > 1/2 (i m ≠ 0), skąd m ∈ (−∞, −1/2) ∪ (1/2, +∞).",
        "Warunek 4) f(−2) > 0: 4m² + 4m − m + 1 > 0 ⇒ 4m² + 3m + 1 > 0 ⇒ (2m + 3/4)² + 7/16 > 0, co zachodzi dla każdego m ∈ ℝ.",
        "Warunek 5) f(2) > 0: 4m² − 4m − m + 1 > 0 ⇒ 4m² − 5m + 1 > 0 ⇒ 4(m − 1)(m − 1/4) > 0, skąd m ∈ (−∞, 1/4) ∪ (1, +∞).",
        "Wyznaczamy część wspólną rozwiązań warunków 1)–5) i założenia m ≠ 0: m ∈ (1, +∞)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–5 pkt) — wymaga samodzielnej oceny poprawności zapisu i rozwiązania wszystkich 5 warunków (akceptowane także Sposoby II i III)."
    }
  },
  "mmap-2026-r0-z11": {
    "taskId": "mmap-2026-r0-z11",
    "officialAnswer": "|BC| = 5, |CD| = 6 oraz P = 30√3",
    "acceptedValues": [
      "|BC| = 5, |CD| = 6, P = 30√3"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2026), str. 47–49",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_rozszerzony/MMAP-R0-100-2605-zasady.pdf",
    "criteria": [
      "6 pkt – zastosowanie poprawnej metody i poprawny wynik: |BC| = 5 i |CD| = 6 oraz P = 30√3.",
      "5 pkt – obliczenie długości boków BC oraz CD: |BC| = 5 oraz |CD| = 6.",
      "4 pkt – zapisanie równania z jedną niewiadomą (|BC| lub |CD|), np. 91 = |BC|² + (|BC| + 1)² − 2|BC|(|BC| + 1)cos 120°, ALBO zapisanie układu równań z dwiema niewiadomymi (|BC| i |CD|).",
      "3 pkt – spełnienie wszystkich warunków 1)–3) z kryterium za 1 pkt ALBO spełnienie 1) i 2) lub 2) i 3) oraz zastosowanie tw. cosinusów do trójkąta BCD.",
      "2 pkt – spełnienie dwóch spośród warunków 1)–3) z kryterium za 1 pkt.",
      "1 pkt – spełnienie jednego z warunków: 1) zastosowanie tw. o czworokącie opisanym (9 + |CD| = 10 + |BC|), 2) obliczenie/zapisanie |BD|² = 9² + 10² − 2·9·10·cos 60° (lub z wys. trójkąta), 3) wyznaczenie |∡BCD| = 120° z tw. o czworokącie wpisanym.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 48–49 zasad oceniania).",
      "steps": [
        "Oznaczmy x = |BC|, y = |CD| oraz d = |BD|. Ponieważ na czworokącie ABCD jest opisany okrąg, suma kątów przeciwległych wynosi 180°, więc 60° + |∡BCD| = 180°, skąd |∡BCD| = 120°.",
        "W czworokąt ABCD wpisano okrąg, więc sumy długości przeciwległych boków są równe: 9 + y = 10 + x, czyli y = x + 1.",
        "Stosujemy twierdzenie cosinusów do trójkąta ABD: d² = 9² + 10² − 2 · 9 · 10 · cos 60° = 81 + 100 − 90 = 91.",
        "Stosujemy twierdzenie cosinusów do trójkąta BCD: d² = x² + y² − 2xy cos 120° = x² + (x + 1)² + 2x(x + 1) · 1/2 = 3x² + 3x + 1.",
        "Porównujemy oba wyrażenia na d²: 3x² + 3x + 1 = 91 ⇒ 3x² + 3x − 90 = 0 ⇒ x² + x − 30 = 0 ⇒ x = 5 lub x = −6 ∉ (0, +∞). Stąd |BC| = 5 oraz |CD| = |BC| + 1 = 6.",
        "Pole czworokąta ABCD jest sumą pól trójkątów ABD i BCD: P = ½ · 9 · 10 · sin 60° + ½ · 5 · 6 · sin 120° = 45 · (√3/2) + 15 · (√3/2) = 30√3."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–6 pkt) — wymaga samodzielnej oceny poprawności zastosowania własności czworokątów i obliczeń."
    }
  },
  "mmap-2026-r0-z12-1": {
    "taskId": "mmap-2026-r0-z12-1",
    "officialAnswer": "Dowód: P(x) = 2x³ / (x² − 16)",
    "acceptedValues": [
      "P(x) = 2x³ / (x² − 16)"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2026), str. 49–55",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_rozszerzony/MMAP-R0-100-2605-zasady.pdf",
    "criteria": [
      "3 pkt – poprawne przekształcenia i przeprowadzenie pełnego rozumowania.",
      "2 pkt – spełnienie warunku z pierwszego myślnika za 1 pkt oraz zapisanie układu co najwyżej trzech równań niezależnych pozwalającego wyznaczyć h od x ALBO wyznaczenie tg(2α) = 4rx / (x² − 4r²) ALBO wyznaczenie zależności P² = (P/r)(P/r − x) · x²/4.",
      "1 pkt – zapisanie związku między h, x oraz jedną z wielkości b, |CE|, |CS|, np. b² = (½x)² + h², r/(h − r) = (½x)/b lub ½xh = r(½x + b), ALBO tg α = r/(½x) ALBO P = (b + ½x)r lub wzoru Herona ALBO długości boków trójkątów ADC i CES w zależności od x i h.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (przyjęcie promienia innego niż 2 i 4 ogranicza wynik do max 1 pkt), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 50–51 zasad oceniania).",
      "steps": [
        "Rozważmy trójkąt równoramienny ABC o podstawie AB długości x i wysokości CD długości h, w który wpisano okrąg o środku S i promieniu r = 4/2 = 2. Niech E będzie punktem styczności z ramieniem AC, a b = |AC|.",
        "Trójkąty prostokątne CES i CDA mają wspólny kąt przy wierzchołku C, więc są podobne. Stąd |SE|/|CS| = |AD|/|AC|, czyli 2 / (h − 2) = (x/2) / b ⇒ b = (1/4)x(h − 2).",
        "Z twierdzenia Pitagorasa dla trójkąta ADC: b² = (x/2)² + h², więc ((1/4)xh − (1/2)x)² = (1/4)x² + h².",
        "Po podniesieniu do kwadratu i redukcji wyrazów (1/4)x² otrzymujemy: (1/16)x²h² − (1/4)x²h = h².",
        "Dzielimy przez h > 0: h((1/16)x² − 1) = (1/4)x² ⇒ h(x² − 16) = 4x² ⇒ h = 4x² / (x² − 16).",
        "Wyznaczamy pole trójkąta ABC: P(x) = ½xh = ½ · x · 4x² / (x² − 16) = 2x³ / (x² − 16), co należało wykazać."
      ],
      "pointsBreakdown": "Zadanie dowodowe (0–3 pkt) — wymaga samodzielnej oceny poprawności wyprowadzenia (akceptowane także Sposoby II–IV)."
    }
  },
  "mmap-2026-r0-z12-2": {
    "taskId": "mmap-2026-r0-z12-2",
    "officialAnswer": "x = 4√3 m oraz P(4√3) = 12√3 m²",
    "acceptedValues": [
      "x = 4√3 m, P = 12√3 m²"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2026), str. 55–57",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_rozszerzony/MMAP-R0-100-2605-zasady.pdf",
    "criteria": [
      "4 pkt – uzasadnienie, że funkcja P przyjmuje wartość najmniejszą dla x = 4√3 (m), oraz obliczenie pola trójkątnego klombu o takiej podstawie: P(4√3) = 12√3 (m²).",
      "3 pkt – uzasadnienie (np. poprzez badanie monotoniczności funkcji w przedziale (4, 10]), że funkcja P przyjmuje wartość najmniejszą dla x = 4√3.",
      "2 pkt – obliczenie miejsca zerowego pochodnej funkcji P: x = 4√3.",
      "1 pkt – wyznaczenie pochodnej funkcji P, np. P'(x) = (6x²(x² − 16) − 2x³ · 2x) / (x² − 16)².",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. pochodna ilorazu jako iloraz pochodnych), albo brak rozwiązania.",
      "Uwaga: Rozpatrywanie dziedziny innej niż (4, 10] (np. ℝ₊ lub (4, +∞)) przy uzasadnieniu minimum ogranicza wynik do co najwyżej 3 pkt; brak uzasadnienia istnienia najmniejszej wartości daje max 2 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 56–57 zasad oceniania).",
      "steps": [
        "Wyznaczamy pochodną funkcji P(x) = 2x³ / (x² − 16) dla x ∈ (4, 10]: P'(x) = [6x²(x² − 16) − 2x³ · 2x] / (x² − 16)² = 2x²(x² − 48) / (x² − 16)².",
        "Obliczamy miejsca zerowe pochodnej w dziedzinie (4, 10]: 2x²(x² − 48) = 0 ⇒ x = 0 ∉ (4, 10] lub x = −4√3 ∉ (4, 10] lub x = 4√3 ∈ (4, 10].",
        "Badamy znak pochodnej w (4, 10]: ponieważ 2x² / (x² − 16)² > 0, nierówność P'(x) < 0 jest równoważna x² < 48 ∧ x ∈ (4, 10], czyli x ∈ (4, 4√3). Analogicznie P'(x) > 0 dla x ∈ (4√3, 10].",
        "Zatem funkcja P jest malejąca w przedziale (4, 4√3] oraz rosnąca w przedziale [4√3, 10], więc osiąga wartość najmniejszą w (4, 10] dla x = 4√3 (m).",
        "Obliczamy najmniejsze pole: P(4√3) = 2 · (4√3)³ / ((4√3)² − 16) = 2 · 192√3 / (48 − 16) = 384√3 / 32 = 12√3 (m²)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — wymaga samodzielnej oceny poprawności pochodnej, uzasadnienia minimum w dziedzinie (4, 10] oraz wyniku."
    }
  }
};

  if (typeof MH.registerVerifiedTasks === 'function') {
    MH.registerVerifiedTasks(TASKS);
  }
  if (typeof MH.registerVerifiedAnswerKeys === 'function') {
    MH.registerVerifiedAnswerKeys(ANSWER_KEYS);
  }
})(window);
