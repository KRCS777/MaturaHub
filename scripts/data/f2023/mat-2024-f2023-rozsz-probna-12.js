(function (global) {
  'use strict';

  // Zweryfikowany arkusz: mat-2024-f2023-rozsz-probna-12
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mmap-2024-r0-12-z1",
    "sheetId": "mat-2024-f2023-rozsz-probna-12",
    "taskNumber": "1",
    "orderIndex": 1,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Ładunek elektryczny zgromadzony w kondensatorze można opisać zależnością Q(t) = Q₀ · β^(−t) dla t ≥ 0, gdzie: Q₀ – ładunek elektryczny zgromadzony w kondensatorze w chwili początkowej (t = 0) wyrażony w milikulombach, Q – ładunek elektryczny zgromadzony w kondensatorze w chwili t (licząc od chwili początkowej) wyrażony w milikulombach, β – stała dodatnia, t – czas wyrażony w sekundach. Wiadomo, że w chwili t = 4 s w kondensatorze był zgromadzony ładunek 2 milikulombów, a w chwili t = 6 s – ładunek 18 milikulombów. Oblicz, ile milikulombów ładunku było zgromadzone w tym kondensatorze w chwili t = 5 s. Zapisz obliczenia.",
    "mathExpression": "Q(t) = Q₀ · β^(−t)   dla  t ≥ 0,   Q(4) = 2,   Q(6) = 18",
    "placeholder": "Ułóż układ równań dla t = 4 oraz t = 6, wyznacz wartość β⁻¹ (lub β) i oblicz Q(5)...",
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-12-z2",
    "sheetId": "mat-2024-f2023-rozsz-probna-12",
    "taskNumber": "2",
    "orderIndex": 2,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Okrąg O jest styczny do boków AC i BC trójkąta ABC oraz przecina bok AB tego trójkąta w punktach M oraz N, przy czym 0 < |AM| < |AN| < |AB|. Wykaż, że jeśli |AM| = |BN|, to trójkąt ABC jest równoramienny.",
    "mathExpression": "0 < |AM| < |AN| < |AB|,   |AM| = |BN|  ⇒  |AC| = |BC|",
    "placeholder": "Oznacz punkty styczności P ∈ AC i Q ∈ BC, wykorzystaj twierdzenie o stycznej i siecznej oraz odcinki stycznych z punktu C...",
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-12-z3",
    "sheetId": "mat-2024-f2023-rozsz-probna-12",
    "taskNumber": "3",
    "orderIndex": 3,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Iloczyn długości średnicy podstawy walca i wysokości walca jest równy 12√3. Pole powierzchni całkowitej tego walca jest równe 12π(√3 + 1). Oblicz objętość tego walca. Zapisz obliczenia.",
    "mathExpression": "2r · H = 12√3,   P_c = 12π(√3 + 1)",
    "placeholder": "Zapisz układ równań z r i H, podstaw r · H = 6√3 do wzoru na pole całkowite, wyznacz r i H, a następnie oblicz V = πr²H...",
    "pdfPage": 6,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-12-z4",
    "sheetId": "mat-2024-f2023-rozsz-probna-12",
    "taskNumber": "4",
    "orderIndex": 4,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Wykaż, że",
    "mathExpression": "1 / (log₂ 35 + 1) + 1 / (log₇ 140 − log₇ 2) + 1 / (log₅ 7 + log₅ 2 + 1) = 1",
    "placeholder": "Uprość każdy z mianowników do logarytmu liczby 70, zastosuj wzór 1 / logₐ b = log_b a i zsumuj logarytmy...",
    "pdfPage": 7,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-12-z5",
    "sheetId": "mat-2024-f2023-rozsz-probna-12",
    "taskNumber": "5",
    "orderIndex": 5,
    "type": "open",
    "maxPoints": 3,
    "prompt": "W pewnej lokalnej społeczności 35% osób ma wyższe wykształcenie. W tej społeczności językiem niemieckim dobrze włada 70% osób mających wyższe wykształcenie i 40% osób bez wyższego wykształcenia. Spośród członków tej społeczności wybieramy losowo jedną osobę. Oblicz prawdopodobieństwo zdarzenia polegającego na tym, że wybierzemy osobę z wyższym wykształceniem, jeżeli wiadomo, że ta osoba dobrze włada językiem niemieckim. Wynik zapisz w postaci ułamka dziesiętnego w zaokrągleniu do części setnych. Zapisz obliczenia.",
    "mathExpression": "P(W) = 0,35,   P(N | W) = 0,70,   P(N | W') = 0,40",
    "placeholder": "Oblicz prawdopodobieństwo całkowite P(N) znajomości języka niemieckiego i zastosuj wzór na prawdopodobieństwo warunkowe P(W | N)...",
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-12-z6",
    "sheetId": "mat-2024-f2023-rozsz-probna-12",
    "taskNumber": "6",
    "orderIndex": 6,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Rozwiąż równanie. Zapisz obliczenia.",
    "mathExpression": "|4x − 8| + |x − 2| = |2 − x| + |x + 2| + 4",
    "placeholder": "Zauważ, że |x − 2| = |2 − x| oraz |4x − 8| = 4|x − 2|, a następnie rozwiąż równanie w przedziałach (−∞, −2), [−2, 2) oraz [2, +∞)...",
    "pdfPage": 10,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-12-z7",
    "sheetId": "mat-2024-f2023-rozsz-probna-12",
    "taskNumber": "7",
    "orderIndex": 7,
    "type": "open",
    "maxPoints": 4,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) dane są: okrąg o równaniu (x + 1)² + (y − 3)² = 50 i punkty A = (6, 4) oraz B = (−6, 8). Punkt C leży na tym okręgu i |AC| = |BC|. Oblicz współrzędne punktu C. Rozważ wszystkie przypadki. Zapisz obliczenia.",
    "mathExpression": "(x + 1)² + (y − 3)² = 50,   A = (6, 4),   B = (−6, 8),   |AC| = |BC|",
    "placeholder": "Wyznacz równanie symetralnej odcinka AB i znajdź punkty jej przecięcia z okręgiem...",
    "pdfPage": 12,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-12-z8",
    "sheetId": "mat-2024-f2023-rozsz-probna-12",
    "taskNumber": "8",
    "orderIndex": 8,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Oblicz granicę, gdzie 1 + 3 + 5 + 7 + … + (2n + 1) jest sumą kolejnych liczb naturalnych nieparzystych. Zapisz obliczenia.",
    "mathExpression": "lim(n→+∞) [ (1 + 3 + 5 + 7 + … + (2n + 1)) / C(n, 2) ]",
    "placeholder": "Wyznacz liczbę wyrazów i sumę ciągu arytmetycznego w liczniku, rozpisz symbol Newtona w mianowniku i oblicz granicę przy n → +∞...",
    "pdfPage": 14,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-12-z9",
    "sheetId": "mat-2024-f2023-rozsz-probna-12",
    "taskNumber": "9",
    "orderIndex": 9,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Rozwiąż równanie w zbiorze [−π, 2π]. Zapisz obliczenia.",
    "mathExpression": "sin⁴ x = sin x · cos x − cos⁴ x,   x ∈ [−π, 2π]",
    "placeholder": "Przenieś cos⁴ x na lewą stronę, wykorzystaj tożsamość sin⁴ x + cos⁴ x = 1 − 2sin² x · cos² x i sprowadź do równania z sin(2x)...",
    "pdfPage": 16,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-12-z10",
    "sheetId": "mat-2024-f2023-rozsz-probna-12",
    "taskNumber": "10",
    "orderIndex": 10,
    "type": "open",
    "maxPoints": 5,
    "prompt": "Trzeci i piąty wyraz malejącego ciągu arytmetycznego (aₙ), określonego dla każdej liczby naturalnej n ≥ 1, spełniają warunek a₃ + a₅ = 10. Trzywyrazowy ciąg (2a₁ + 4, a₄ − 1, −(1/8)a₇) jest geometryczny. Oblicz wyrazy tego ciągu geometrycznego. Zapisz obliczenia.",
    "mathExpression": "a₃ + a₅ = 10,   (2a₁ + 4,  a₄ − 1,  −(1/8)a₇) — ciąg geometryczny",
    "placeholder": "Wyznacz a₄ ze związku a₃ + a₅ = 2a₄, uzależnij a₁ i a₇ od różnicy r < 0, zastosuj własność ciągu geometrycznego i odrzuć r ≥ 0...",
    "pdfPage": 18,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-12-z11",
    "sheetId": "mat-2024-f2023-rozsz-probna-12",
    "taskNumber": "11",
    "orderIndex": 11,
    "type": "open",
    "maxPoints": 5,
    "prompt": "Funkcja kwadratowa f zmiennej rzeczywistej x jest określona wzorem f(x) = x² − 3x − m² + m + 3. Wyznacz wszystkie wartości parametru m, dla których funkcja f ma dwa różne miejsca zerowe x₁, x₂ spełniające warunek |x₁² − x₂²| ≤ 12. Zapisz obliczenia.",
    "mathExpression": "f(x) = x² − 3x − m² + m + 3,   x₁ ≠ x₂,   |x₁² − x₂²| ≤ 12",
    "placeholder": "Rozwiąż warunek Δ > 0, zapisz |x₁² − x₂²| = |x₁ + x₂| · |x₁ − x₂| za pomocą wzorów Viète'a lub √Δ i wyznacz część wspólną...",
    "pdfPage": 20,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-12-z12",
    "sheetId": "mat-2024-f2023-rozsz-probna-12",
    "taskNumber": "12",
    "orderIndex": 12,
    "type": "open",
    "maxPoints": 5,
    "prompt": "W trójkącie ostrokątnym ABC miara kąta BAC jest dwa razy większa od miary kąta ABC. Punkt D jest środkiem boku AB. Niech α oznacza miarę kąta ABC, natomiast β – miarę kąta ADC (zobacz rysunek). Oblicz tg β / sin(2α). Zapisz obliczenia.",
    "mathExpression": "∠BAC = 2α,   ∠ABC = α,   |AD| = |DB|,   ∠ADC = β",
    "figureSvg": "<svg viewBox=\"0 0 270 195\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Trójkąt ostrokątny ABC o kącie 2α przy wierzchołku A i kącie α przy wierzchołku B, ze środkiem D boku AB oraz kątem ADC równym β\"><polygon points=\"45,165 235,165 76,40.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><line x1=\"76\" y1=\"40.8\" x2=\"140\" y2=\"165\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M 71.0,165.0 A 26.0,26.0 0 0 0 51.3,139.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M 114.0,165.0 A 26.0,26.0 0 0 1 128.1,141.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M 201.0,165.0 A 34.0,34.0 0 0 1 208.2,144.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"38\" y=\"181\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"136\" y=\"181\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"234\" y=\"181\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"72\" y=\"31\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"55\" y=\"158\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">2α</text><text x=\"121\" y=\"159\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">β</text><text x=\"211\" y=\"158\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">α</text></svg>",
    "placeholder": "Poprowadź wysokość CH na bok AB, wyraź długości AH i HB przez h i funkcje trygonometryczne kątów 2α oraz α, a następnie wyznacz tg β...",
    "pdfPage": 22,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-r0-12-z13-1",
    "sheetId": "mat-2024-f2023-rozsz-probna-12",
    "taskNumber": "13.1",
    "orderIndex": 13,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Funkcja f jest określona wzorem f(x) = (12x − 84) / (x − 8) dla każdego x ∈ (−∞, 8). W kartezjańskim układzie współrzędnych (x, y) rozważamy wszystkie czworokąty OBCD, w których: wierzchołek O ma współrzędne (0, 0), wierzchołki B oraz D są punktami przecięcia wykresu funkcji f z osią – odpowiednio – Ox i Oy, a wierzchołek C ma obie współrzędne dodatnie i leży na wykresie funkcji f (zobacz rysunek). Wykaż, że pole P czworokąta OBCD w zależności od pierwszej współrzędnej x punktu C jest określone wzorem",
    "mathExpression": "P(x) = (21 / 4) · (x² − 56) / (x − 8)",
    "figureSvg": "<svg viewBox=\"0 0 245 245\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji f(x) = (12x - 84)/(x - 8) w układzie współrzędnych z pionową asymptotą x = 8 oraz czworokątem OBCD, gdzie O = (0, 0), D leży na osi Oy, B na osi Ox, a C w pierwszej ćwiartce na wykresie funkcji f\"><polygon points=\"46,200 186,200 136,80 46,53\" fill=\"currentColor\" fill-opacity=\"0.08\" stroke=\"none\"/><line x1=\"16\" y1=\"200\" x2=\"232\" y2=\"200\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"236,200 229,196.5 229,203.5\" fill=\"currentColor\"/><line x1=\"46\" y1=\"232\" x2=\"46\" y2=\"14\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"46,10 42.5,17 49.5,17\" fill=\"currentColor\"/><line x1=\"66\" y1=\"196\" x2=\"66\" y2=\"204\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"42\" y1=\"186\" x2=\"50\" y2=\"186\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"18\" x2=\"206\" y2=\"226\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"30.0,51.1 34.0,51.5 38.0,52.0 42.0,52.5 46.0,53.0 50.0,53.5 54.0,54.1 58.0,54.7 62.0,55.3 66.0,56.0 70.0,56.7 74.0,57.5 78.0,58.3 82.0,59.1 86.0,60.0 90.0,61.0 94.0,62.0 98.0,63.1 102.0,64.3 106.0,65.6 110.0,67.0 114.0,68.5 118.0,70.2 122.0,72.0 126.0,74.0 130.0,76.2 134.0,78.7 138.0,81.4 142.0,84.5 146.0,88.0 150.0,92.0 154.0,96.6 158.0,102.0 162.0,108.4 166.0,116.0 170.0,125.3 174.0,137.0 178.0,152.0 182.0,172.0 186.0,200.0 189.0,227.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.0\" stroke-linejoin=\"round\"/><polyline points=\"46,53 136,80 186,200\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"46\" cy=\"53\" r=\"2.4\" fill=\"currentColor\"/><circle cx=\"136\" cy=\"80\" r=\"2.4\" fill=\"currentColor\"/><circle cx=\"186\" cy=\"200\" r=\"2.4\" fill=\"currentColor\"/><text x=\"33\" y=\"214\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">O</text><text x=\"33\" y=\"190\" font-size=\"11\" fill=\"currentColor\">1</text><text x=\"63\" y=\"216\" font-size=\"11\" fill=\"currentColor\">1</text><text x=\"231\" y=\"215\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"33\" y=\"18\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"32\" y=\"56\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"143\" y=\"75\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"175\" y=\"214\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"102\" y=\"48\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "placeholder": "Wyznacz współrzędne punktów B i D, podziel czworokąt OBCD przekątną OC na trójkąty OCD i OBC oraz zsumuj ich pola...",
    "pdfPage": 25,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-r0-12-z13-2",
    "sheetId": "mat-2024-f2023-rozsz-probna-12",
    "taskNumber": "13.2",
    "orderIndex": 14,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Funkcja f jest określona wzorem f(x) = (12x − 84) / (x − 8) dla każdego x ∈ (−∞, 8). W kartezjańskim układzie współrzędnych (x, y) rozważamy czworokąty OBCD, w których wierzchołek O = (0, 0), wierzchołki B oraz D są punktami przecięcia wykresu funkcji f z osiami Ox i Oy, a wierzchołek C ma obie współrzędne dodatnie i leży na wykresie funkcji f. Pole P czworokąta OBCD w zależności od pierwszej współrzędnej x punktu C jest określone wzorem P(x) = (21 / 4) · (x² − 56) / (x − 8) dla x ∈ (0, 7). Oblicz współrzędne wierzchołka C, dla których pole czworokąta OBCD jest największe. Zapisz obliczenia.",
    "mathExpression": "P(x) = (21 / 4) · (x² − 56) / (x − 8)   dla  x ∈ (0, 7)",
    "placeholder": "Oblicz pochodną P'(x), wyznacz jej miejsce zerowe w przedziale (0, 7), zbadaj znak pochodnej i oblicz drugą współrzędną f(x) punktu C...",
    "pdfPage": 27,
    "requiresPdfReference": false
  }
];

  const ANSWER_KEYS = {
  "mmap-2024-r0-12-z1": {
    "taskId": "mmap-2024-r0-12-z1",
    "officialAnswer": "6 milikulombów",
    "acceptedValues": [
      "6",
      "6 mC",
      "6 milikulombów"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Podstawiamy dane warunki początkowe t = 4 oraz t = 6 do wzoru Q(t) = Q₀ · β^(−t): Q₀ · β^(−4) = 2 oraz Q₀ · β^(−6) = 18.",
        "Krok 2: Dzielimy drugie równanie przez pierwsze (ponieważ Q₀ > 0 i β > 0): (Q₀ · β^(−6)) / (Q₀ · β^(−4)) = 18 / 2 ⇒ β^(−2) = 9.",
        "Krok 3: Ponieważ β > 0, otrzymujemy β⁻¹ = 3 (czyli β = 1/3).",
        "Krok 4: Obliczamy ładunek w chwili t = 5 s: Q(5) = Q₀ · β^(−5) = (Q₀ · β^(−4)) · β⁻¹ = 2 · 3 = 6 (milikulombów)."
      ],
      "pointsBreakdown": "Zadanie za 2 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-r0-12-z2": {
    "taskId": "mmap-2024-r0-12-z2",
    "officialAnswer": "Dowód: |AC| = |AP| + |PC| = |BQ| + |QC| = |BC|",
    "acceptedValues": [
      "Dowód: |AC| = |BC|"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Oznaczmy przez P punkt styczności okręgu O z bokiem AC oraz przez Q punkt styczności okręgu O z bokiem BC. Ponieważ odcinki stycznych poprowadzonych z punktu C do okręgu O mają równe długości, zachodzi równość |CP| = |CQ|.",
        "Krok 2: Z warunku 0 < |AM| < |AN| < |AB| wynika, że punkty leżą na boku AB w kolejności A, M, N, B. Korzystając z założenia |AM| = |BN|, otrzymujemy także |AN| = |AM| + |MN| = |BN| + |MN| = |BM|.",
        "Krok 3: Z twierdzenia o stycznej i siecznej zastosowanego dla punktu A mamy |AP|² = |AM| · |AN|, a dla punktu B mamy |BQ|² = |BN| · |BM|.",
        "Krok 4: Ponieważ |AM| = |BN| oraz |AN| = |BM|, zachodzi |AP|² = |BQ|², skąd (ze względu na dodatniość długości) |AP| = |BQ|.",
        "Krok 5: Ponieważ punkty P i Q leżą odpowiednio na bokach AC i BC, otrzymujemy |AC| = |AP| + |PC| = |BQ| + |QC| = |BC|. Zatem trójkąt ABC ma dwa boki równej długości, czyli jest równoramienny."
      ],
      "pointsBreakdown": "Zadanie za 2 pkt — sugerowane etapy rozwiązania według standardu CKE (akceptowana jest także metoda wykorzystująca środek okręgu O leżący na symetralnej odcinka AB oraz przystawanie trójkątów prostokątnych)."
    }
  },
  "mmap-2024-r0-12-z3": {
    "taskId": "mmap-2024-r0-12-z3",
    "officialAnswer": "18√2 · π",
    "acceptedValues": [
      "18√2π",
      "18√2 · π",
      "18π√2"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Niech r > 0 oznacza promień podstawy walca, a H > 0 jego wysokość. Z warunku na iloczyn średnicy i wysokości mamy 2r · H = 12√3, czyli r · H = 6√3.",
        "Krok 2: Zapisujemy wzór na pole powierzchni całkowitej walca: P_c = 2πr² + 2πrH = 12π(√3 + 1).",
        "Krok 3: Dzielimy obie strony równania przez 2π: r² + rH = 6√3 + 6.",
        "Krok 4: Podstawiamy rH = 6√3, skąd r² + 6√3 = 6√3 + 6 ⇒ r² = 6, czyli r = √6 (bo r > 0).",
        "Krok 5: Wyznaczamy wysokość walca: H = 6√3 / √6 = 6 / √2 = 3√2.",
        "Krok 6: Obliczamy objętość walca: V = πr²H = π · 6 · 3√2 = 18√2 · π."
      ],
      "pointsBreakdown": "Zadanie za 3 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-r0-12-z4": {
    "taskId": "mmap-2024-r0-12-z4",
    "officialAnswer": "Dowód: log₇₀ 2 + log₇₀ 7 + log₇₀ 5 = log₇₀ 70 = 1",
    "acceptedValues": [
      "Dowód: log₇₀ 70 = 1"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Przekształcamy każdy z trzech mianowników lewej strony równości, korzystając z własności logarytmów:",
        "Krok 2: log₂ 35 + 1 = log₂ 35 + log₂ 2 = log₂(35 · 2) = log₂ 70.",
        "Krok 3: log₇ 140 − log₇ 2 = log₇(140 / 2) = log₇ 70.",
        "Krok 4: log₅ 7 + log₅ 2 + 1 = log₅ 7 + log₅ 2 + log₅ 5 = log₅(7 · 2 · 5) = log₅ 70.",
        "Krok 5: Podstawiamy uproszczone mianowniki i stosujemy wzór na zamianę podstawy logarytmu 1 / logₐ b = log_b a (dla a, b > 0 oraz a, b ≠ 1): L = 1 / log₂ 70 + 1 / log₇ 70 + 1 / log₅ 70 = log₇₀ 2 + log₇₀ 7 + log₇₀ 5.",
        "Krok 6: Korzystamy ze wzoru na sumę logarytmów o tej samej podstawie: L = log₇₀(2 · 7 · 5) = log₇₀ 70 = 1 = P, co kończy dowód."
      ],
      "pointsBreakdown": "Zadanie za 3 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-r0-12-z5": {
    "taskId": "mmap-2024-r0-12-z5",
    "officialAnswer": "0,49",
    "acceptedValues": [
      "0,49",
      "0.49"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Oznaczmy zdarzenia: W – wylosowana osoba ma wyższe wykształcenie, W' – wylosowana osoba nie ma wyższego wykształcenia, N – wylosowana osoba dobrze włada językiem niemieckim.",
        "Krok 2: Z treści zadania mamy P(W) = 0,35, P(W') = 1 − 0,35 = 0,65, P(N | W) = 0,70 oraz P(N | W') = 0,40.",
        "Krok 3: Ze wzoru na prawdopodobieństwo całkowite obliczamy P(N): P(N) = P(N | W) · P(W) + P(N | W') · P(W') = 0,70 · 0,35 + 0,40 · 0,65 = 0,245 + 0,260 = 0,505.",
        "Krok 4: Obliczamy prawdopodobieństwo części wspólnej P(W ∩ N) = P(N | W) · P(W) = 0,70 · 0,35 = 0,245.",
        "Krok 5: Stosujemy definicję prawdopodobieństwa warunkowego: P(W | N) = P(W ∩ N) / P(N) = 0,245 / 0,505 = 245 / 505 = 49 / 101 ≈ 0,4851… ≈ 0,49."
      ],
      "pointsBreakdown": "Zadanie za 3 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-r0-12-z6": {
    "taskId": "mmap-2024-r0-12-z6",
    "officialAnswer": "x = 2/5 lub x = 14/3",
    "acceptedValues": [
      "x = 2/5 lub x = 14/3",
      "2/5, 14/3",
      "0,4; 14/3"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Zauważamy, że |2 − x| = |x − 2| oraz |4x − 8| = 4|x − 2|. Równanie przyjmuje postać 4|x − 2| + |x − 2| = |x − 2| + |x + 2| + 4, skąd po redukcji |x − 2| otrzymujemy 4|x − 2| = |x + 2| + 4.",
        "Krok 2: Rozwiązujemy równanie w trzech przedziałach wyznaczonych przez miejsca zerowe wyrażeń pod wartościami bezwzględnymi (x = −2 oraz x = 2).",
        "Krok 3: Dla x ∈ (−∞, −2): mamy x − 2 < 0 i x + 2 < 0, więc 4(−x + 2) = (−x − 2) + 4 ⇒ 8 − 4x = −x + 2 ⇒ 3x = 6 ⇒ x = 2. Ponieważ 2 ∉ (−∞, −2), w tym przedziale równanie nie ma rozwiązań.",
        "Krok 4: Dla x ∈ [−2, 2): mamy x − 2 < 0 i x + 2 ≥ 0, więc 4(−x + 2) = x + 2 + 4 ⇒ 8 − 4x = x + 6 ⇒ 5x = 2 ⇒ x = 2/5 = 0,4. Ponieważ 2/5 ∈ [−2, 2), jest to rozwiązanie równania.",
        "Krok 5: Dla x ∈ [2, +∞): mamy x − 2 ≥ 0 i x + 2 > 0, więc 4(x − 2) = x + 2 + 4 ⇒ 4x − 8 = x + 6 ⇒ 3x = 14 ⇒ x = 14/3. Ponieważ 14/3 ∈ [2, +∞), jest to drugie rozwiązanie równania.",
        "Krok 6: Zatem jedynymi rozwiązaniami równania są liczby x = 2/5 oraz x = 14/3."
      ],
      "pointsBreakdown": "Zadanie za 4 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-r0-12-z7": {
    "taskId": "mmap-2024-r0-12-z7",
    "officialAnswer": "C = (−1 + √5, 3 + 3√5) lub C = (−1 − √5, 3 − 3√5)",
    "acceptedValues": [
      "C = (−1 + √5, 3 + 3√5) oraz C = (−1 − √5, 3 − 3√5)"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Warunek |AC| = |BC| oznacza, że punkt C = (x, y) leży na symetralnej odcinka AB. Równoważnie |AC|² = |BC|²: (x − 6)² + (y − 4)² = (x + 6)² + (y − 8)².",
        "Krok 2: Przekształcamy równanie: x² − 12x + 36 + y² − 8y + 16 = x² + 12x + 36 + y² − 16y + 64 ⇒ −12x − 8y + 52 = 12x − 16y + 100 ⇒ 8y = 24x + 48 ⇒ y = 3x + 6 (symetralna przechodzi przez środek odcinka AB równy (0, 6) i ma współczynnik kierunkowy 3).",
        "Krok 3: Punkt C należy jednocześnie do okręgu (x + 1)² + (y − 3)² = 50. Podstawiamy y = 3x + 6: (x + 1)² + (3x + 6 − 3)² = 50 ⇒ (x + 1)² + (3x + 3)² = 50.",
        "Krok 4: Zauważamy, że 3x + 3 = 3(x + 1), skąd (x + 1)² + 9(x + 1)² = 50 ⇒ 10(x + 1)² = 50 ⇒ (x + 1)² = 5.",
        "Krok 5: Stąd x + 1 = √5 lub x + 1 = −√5, czyli x₁ = −1 + √5 oraz x₂ = −1 − √5.",
        "Krok 6: Obliczamy odpowiadające im drugie współrzędne z równania y = 3x + 6: dla x₁ = −1 + √5 mamy y₁ = 3(−1 + √5) + 6 = 3 + 3√5, a dla x₂ = −1 − √5 mamy y₂ = 3(−1 − √5) + 6 = 3 − 3√5. Zatem szukane punkty to C₁ = (−1 + √5, 3 + 3√5) oraz C₂ = (−1 − √5, 3 − 3√5)."
      ],
      "pointsBreakdown": "Zadanie za 4 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-r0-12-z8": {
    "taskId": "mmap-2024-r0-12-z8",
    "officialAnswer": "2",
    "acceptedValues": [
      "2"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Licznik 1 + 3 + 5 + 7 + … + (2n + 1) jest sumą ciągu arytmetycznego o pierwszym wyrazie a₁ = 1, różnicy r = 2 i ostatnim wyrazie a_k = 2n + 1. Ze wzoru a_k = 1 + (k − 1) · 2 = 2k − 1 = 2n + 1 wyznaczamy liczbę składników: k = n + 1.",
        "Krok 2: Obliczamy sumę w liczniku: S = [ (1 + 2n + 1) / 2 ] · (n + 1) = (n + 1)².",
        "Krok 3: Rozpisujemy symbol Newtona w mianowniku dla n ≥ 2: C(n, 2) = n! / (2! · (n − 2)!) = n(n − 1) / 2.",
        "Krok 4: Zapisujemy iloraz dla n ≥ 2: (n + 1)² / [ n(n − 1) / 2 ] = 2(n + 1)² / (n(n − 1)) = (2n² + 4n + 2) / (n² − n).",
        "Krok 5: Wyłączamy n² w liczniku i mianowniku oraz obliczamy granicę przy n → +∞: lim(n→+∞) (2 + 4/n + 2/n²) / (1 − 1/n) = 2 / 1 = 2."
      ],
      "pointsBreakdown": "Zadanie za 4 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-r0-12-z9": {
    "taskId": "mmap-2024-r0-12-z9",
    "officialAnswer": "x ∈ {−3π/4, π/4, 5π/4}",
    "acceptedValues": [
      "-3π/4, π/4, 5π/4",
      "x ∈ {−3π/4, π/4, 5π/4}"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Przekształcamy równanie do postaci sin⁴ x + cos⁴ x = sin x · cos x.",
        "Krok 2: Korzystamy z jedynki trygonometrycznej i wzoru skróconego mnożenia: sin⁴ x + cos⁴ x = (sin² x + cos² x)² − 2sin² x · cos² x = 1 − 2(sin x · cos x)².",
        "Krok 3: Podstawiamy t = sin x · cos x, otrzymując równanie kwadratowe 1 − 2t² = t ⇔ 2t² + t − 1 = 0 ⇔ (2t − 1)(t + 1) = 0, skąd t = 1/2 lub t = −1.",
        "Krok 4: Z wzoru na sinus podwojonego kąta mamy sin x · cos x = (1/2) sin(2x). Dla t = −1 równanie (1/2) sin(2x) = −1 ⇒ sin(2x) = −2 nie ma rozwiązań (ponieważ sin(2x) ∈ [−1, 1]).",
        "Krok 5: Dla t = 1/2 mamy (1/2) sin(2x) = 1/2 ⇒ sin(2x) = 1, skąd 2x = π/2 + 2kπ, czyli x = π/4 + kπ dla k ∈ ℤ.",
        "Krok 6: Wybieramy rozwiązania należące do przedziału [−π, 2π]: dla k = −1 otrzymujemy x = −3π/4, dla k = 0 mamy x = π/4, a dla k = 1 mamy x = 5π/4 (dla pozostałych k ∈ ℤ wartości leżą poza [−π, 2π]). Zatem x ∈ {−3π/4, π/4, 5π/4}."
      ],
      "pointsBreakdown": "Zadanie za 4 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-r0-12-z10": {
    "taskId": "mmap-2024-r0-12-z10",
    "officialAnswer": "(32, 4, 1/2)",
    "acceptedValues": [
      "32, 4, 1/2",
      "(32, 4, 1/2)"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Niech r będzie różnicą malejącego ciągu arytmetycznego (aₙ), skąd r < 0. Z własności wyrazów ciągu arytmetycznego mamy a₃ + a₅ = 2a₄ = 10 ⇒ a₄ = 5.",
        "Krok 2: Wyrażamy a₁ oraz a₇ przez a₄ i r: a₁ = a₄ − 3r = 5 − 3r oraz a₇ = a₄ + 3r = 5 + 3r.",
        "Krok 3: Wyznaczamy wyrazy ciągu geometrycznego: b₁ = 2a₁ + 4 = 2(5 − 3r) + 4 = 14 − 6r, b₂ = a₄ − 1 = 5 − 1 = 4 oraz b₃ = −(1/8)a₇ = −(1/8)(5 + 3r).",
        "Krok 4: Z warunku na trzy kolejne wyrazy ciągu geometrycznego b₂² = b₁ · b₃ mamy 4² = (14 − 6r) · [−(1/8)(5 + 3r)]. Po pomnożeniu przez (−8) otrzymujemy −128 = (14 − 6r)(5 + 3r) = −18r² + 12r + 70.",
        "Krok 5: Porządkujemy równanie kwadratowe: 18r² − 12r − 198 = 0 ⇒ 3r² − 2r − 33 = 0. Wyróżnik Δ = (−2)² − 4 · 3 · (−33) = 400 (√Δ = 20), skąd r₁ = (2 − 20) / 6 = −3 oraz r₂ = (2 + 20) / 6 = 11/3.",
        "Krok 6: Ponieważ ciąg arytmetyczny (aₙ) jest malejący (r < 0), odrzucamy r = 11/3 i przyjmujemy r = −3. Wówczas a₁ = 14 oraz a₇ = −4, więc wyrazy ciągu geometrycznego wynoszą: b₁ = 2 · 14 + 4 = 32, b₂ = 4 oraz b₃ = −(1/8) · (−4) = 1/2."
      ],
      "pointsBreakdown": "Zadanie za 5 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-r0-12-z11": {
    "taskId": "mmap-2024-r0-12-z11",
    "officialAnswer": "m ∈ [(1 − 2√5)/2, −1/2) ∪ (3/2, (1 + 2√5)/2]",
    "acceptedValues": [
      "[(1-2√5)/2, -1/2) ∪ (3/2, (1+2√5)/2]",
      "m ∈ [(1 − 2√5)/2, −1/2) ∪ (3/2, (1 + 2√5)/2]",
      "m ∈ [1/2 − √5, −1/2) ∪ (3/2, 1/2 + √5]"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Aby funkcja kwadratowa f(x) = x² − 3x − m² + m + 3 miała dwa różne miejsca zerowe, musi być spełniony warunek Δ > 0: Δ = (−3)² − 4 · 1 · (−m² + m + 3) = 4m² − 4m − 3 > 0.",
        "Krok 2: Rozkładamy trójmian na czynniki: (2m + 1)(2m − 3) > 0, skąd m ∈ (−∞, −1/2) ∪ (3/2, +∞).",
        "Krok 3: Przekształcamy warunek |x₁² − x₂²| ≤ 12, korzystając ze wzoru na różnicę kwadratów: |x₁² − x₂²| = |x₁ + x₂| · |x₁ − x₂|.",
        "Krok 4: Ze wzorów Viète'a mamy x₁ + x₂ = 3 oraz x₁ · x₂ = −m² + m + 3. Zatem (x₁ − x₂)² = (x₁ + x₂)² − 4x₁x₂ = 9 − 4(−m² + m + 3) = 4m² − 4m − 3 = Δ, czyli |x₁ − x₂| = √Δ (również bezpośrednio ze wzorów na pierwiastki).",
        "Krok 5: Warunek przyjmuje postać 3√(4m² − 4m − 3) ≤ 12 ⇔ √(4m² − 4m − 3) ≤ 4. Przy założeniu Δ > 0 podnosimy obustronnie do kwadratu: 4m² − 4m − 3 ≤ 16 ⇔ 4m² − 4m − 19 ≤ 0.",
        "Krok 6: Rozwiązujemy równanie pomocnicze 4m² − 4m − 19 = 0: Δ_m = (−4)² − 4 · 4 · (−19) = 320 = 64 · 5, √Δ_m = 8√5, więc pierwiastki to m₁ = (4 − 8√5)/8 = (1 − 2√5)/2 oraz m₂ = (1 + 2√5)/2. Nierówność daje m ∈ [(1 − 2√5)/2, (1 + 2√5)/2].",
        "Krok 7: Wyznaczamy część wspólną obu warunków (ponieważ (1 − 2√5)/2 ≈ −1,736 < −1/2 oraz (1 + 2√5)/2 ≈ 2,736 > 3/2): m ∈ [(1 − 2√5)/2, −1/2) ∪ (3/2, (1 + 2√5)/2]."
      ],
      "pointsBreakdown": "Zadanie za 5 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-r0-12-z12": {
    "taskId": "mmap-2024-r0-12-z12",
    "officialAnswer": "2",
    "acceptedValues": [
      "2"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Ponieważ trójkąt ABC jest ostrokątny, wszystkie jego kąty są ostre (α < 90°, 2α < 90° oraz 180° − 3α < 90°, czyli α ∈ (30°, 45°) oraz 2α ∈ (60°, 90°)). Wysokość CH opuszczona z wierzchołka C na bok AB ma spodek H leżący wewnątrz odcinka AB. Niech h = |CH| > 0.",
        "Krok 2: W trójkątach prostokątnych AHC oraz BHC wyrażamy długości odcinków AH i HB: |AH| = h / tg(2α) = h · cos(2α) / sin(2α) oraz |HB| = h / tg α = h · cos α / sin α.",
        "Krok 3: Ponieważ 2α > α (i oba kąty są ostre), mamy tg(2α) > tg α, skąd |AH| < |HB|. Zatem spodek H wysokości leży między A a środkiem D odcinka AB.",
        "Krok 4: Obliczamy długość odcinka HD: |HD| = |AD| − |AH| = (|AH| + |HB|) / 2 − |AH| = (|HB| − |AH|) / 2.",
        "Krok 5: Wykorzystujemy wzór na sinus różnicy kątów: |HB| − |AH| = h · (cos α / sin α − cos(2α) / sin(2α)) = h · [sin(2α)cos α − cos(2α)sin α] / (sin α · sin(2α)) = h · sin(2α − α) / (sin α · sin(2α)) = h / sin(2α).",
        "Krok 6: Stąd |HD| = h / (2 sin(2α)). W trójkącie prostokątnym CHD kąt przy wierzchołku D wynosi β, więc tg β = |CH| / |HD| = h / [h / (2 sin(2α))] = 2 sin(2α). Ostatecznie tg β / sin(2α) = 2."
      ],
      "pointsBreakdown": "Zadanie za 5 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-r0-12-z13-1": {
    "taskId": "mmap-2024-r0-12-z13-1",
    "officialAnswer": "Dowód: P(x) = P_△OCD + P_△OBC = (21/4) · (x² − 56) / (x − 8)",
    "acceptedValues": [
      "P(x) = (21/4) · (x² − 56) / (x − 8)"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Wyznaczamy współrzędne wierzchołka B (przecięcie wykresu z osią Ox, czyli f(x) = 0): (12x − 84) / (x − 8) = 0 ⇒ 12x − 84 = 0 ⇒ x = 7, więc B = (7, 0) i |OB| = 7.",
        "Krok 2: Wyznaczamy współrzędne wierzchołka D (przecięcie wykresu z osią Oy, czyli x = 0): f(0) = −84 / (−8) = 21/2, więc D = (0, 21/2) i |OD| = 21/2.",
        "Krok 3: Punkt C = (x, f(x)) ma obie współrzędne dodatnie, więc jego odległość od osi Oy wynosi x, a odległość od osi Ox wynosi f(x) = (12x − 84) / (x − 8) (przy czym x ∈ (0, 7)).",
        "Krok 4: Przekątna OC dzieli czworokąt OBCD na dwa trójkąty: OCD oraz OBC. Obliczamy ich pola: P_△OCD = (1/2) · |OD| · x = (1/2) · (21/2) · x = (21/4)x oraz P_△OBC = (1/2) · |OB| · f(x) = (1/2) · 7 · (12x − 84) / (x − 8) = 42(x − 7) / (x − 8).",
        "Krok 5: Sumujemy pola obu trójkątów i sprowadzamy wyrażenie do wspólnego mianownika: P(x) = (21/4)x + (21/4) · 8(x − 7) / (x − 8) = (21/4) · [x(x − 8) + 8x − 56] / (x − 8) = (21/4) · (x² − 56) / (x − 8), co kończy dowód."
      ],
      "pointsBreakdown": "Zadanie za 2 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-r0-12-z13-2": {
    "taskId": "mmap-2024-r0-12-z13-2",
    "officialAnswer": "C = (8 − 2√2, 12 − 3√2)",
    "acceptedValues": [
      "C = (8 − 2√2, 12 − 3√2)",
      "(8 − 2√2, 12 − 3√2)"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Obliczamy pochodną funkcji P(x) = (21/4) · (x² − 56) / (x − 8) dla x ∈ (0, 7): P'(x) = (21/4) · [2x(x − 8) − (x² − 56) · 1] / (x − 8)² = (21/4) · (x² − 16x + 56) / (x − 8)².",
        "Krok 2: Szukamy miejsc zerowych pochodnej w przedziale (0, 7): x² − 16x + 56 = 0. Wyróżnik Δ = (−16)² − 4 · 1 · 56 = 256 − 224 = 32 (√Δ = 4√2).",
        "Krok 3: Pierwiastkami równania są x₁ = (16 − 4√2) / 2 = 8 − 2√2 oraz x₂ = 8 + 2√2. Ponieważ 2√2 = √8 ∈ (2, 3), mamy x₁ = 8 − 2√2 ∈ (5, 6) ⊂ (0, 7), natomiast x₂ > 8 ∉ (0, 7).",
        "Krok 4: Badamy znak pochodnej dla x ∈ (0, 7): ponieważ (21/4) / (x − 8)² > 0, znak P'(x) zależy od licznika x² − 16x + 56. Dla x ∈ (0, 8 − 2√2) zachodzi P'(x) > 0 (funkcja P rośnie), a dla x ∈ (8 − 2√2, 7) zachodzi P'(x) < 0 (funkcja P maleje). Zatem P osiąga maksimum globalne w przedziale (0, 7) dla x = 8 − 2√2.",
        "Krok 5: Obliczamy drugą współrzędną wierzchołka C ze wzoru funkcji f: y = f(8 − 2√2) = [12(8 − 2√2) − 84] / (8 − 2√2 − 8) = (12 − 24√2) / (−2√2) = 12 − 6 / √2 = 12 − 3√2.",
        "Krok 6: Zatem pole czworokąta OBCD jest największe dla wierzchołka C = (8 − 2√2, 12 − 3√2)."
      ],
      "pointsBreakdown": "Zadanie za 4 pkt — sugerowane etapy rozwiązania według standardu CKE."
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
