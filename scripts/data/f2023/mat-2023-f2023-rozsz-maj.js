(function (global) {
  'use strict';

  // Zweryfikowany arkusz: mat-2023-f2023-rozsz-maj
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mmap-2023-r0-z1",
    "sheetId": "mat-2023-f2023-rozsz-maj",
    "taskNumber": "1",
    "orderIndex": 1,
    "type": "open",
    "maxPoints": 2,
    "prompt": "W chwili początkowej (t = 0) masa substancji jest równa 4 gramom. Wskutek rozpadu cząsteczek tej substancji jej masa się zmniejsza. Po każdej kolejnej dobie ubywa 19% masy, jaka była na koniec doby poprzedniej. Dla każdej liczby całkowitej t ≥ 0 funkcja m(t) określa masę substancji w gramach po t pełnych dobach (czas liczymy od chwili początkowej). Wyznacz wzór funkcji m(t). Oblicz, po ilu pełnych dobach masa tej substancji będzie po raz pierwszy mniejsza od 1,5 grama. Zapisz obliczenia.",
    "mathExpression": "m(0) = 4,   ubytek dobowy: 19%,   t ∈ ℤ (t ≥ 0),   m(t) < 1,5",
    "placeholder": "Zapisz wzór wykładniczy m(t) = 4 · (1 − 0,19)ᵗ i sprawdź kolejne wartości t dla m(t) < 1,5...",
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-r0-z2",
    "sheetId": "mat-2023-f2023-rozsz-maj",
    "taskNumber": "2",
    "orderIndex": 2,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Tomek i Romek postanowili rozegrać między sobą pięć partii szachów. Prawdopodobieństwo wygrania pojedynczej partii przez Tomka jest równe 1/4. Oblicz prawdopodobieństwo wygrania przez Tomka co najmniej czterech z pięciu partii. Wynik podaj w postaci ułamka zwykłego nieskracalnego. Zapisz obliczenia.",
    "mathExpression": "n = 5,   p = 1/4,   P(co najmniej 4 wygrane)",
    "placeholder": "Określ p = 1/4 i q = 3/4 oraz oblicz sumę P(S₅⁴) + P(S₅⁵) ze schematu Bernoullego...",
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-r0-z3",
    "sheetId": "mat-2023-f2023-rozsz-maj",
    "taskNumber": "3",
    "orderIndex": 3,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Funkcja f jest określona wzorem f(x) = (3x² − 2x) / (x² + 2x + 8) dla każdej liczby rzeczywistej x. Punkt P = (x₀, 3) należy do wykresu funkcji f. Oblicz x₀ oraz wyznacz równanie stycznej do wykresu funkcji f w punkcie P. Zapisz obliczenia.",
    "mathExpression": "f(x) = (3x² − 2x) / (x² + 2x + 8),   P = (x₀, 3)",
    "placeholder": "Wyznacz x₀ z warunku f(x₀) = 3, oblicz pochodną f'(x), współczynnik kierunkowy a = f'(x₀) oraz równanie stycznej...",
    "pdfPage": 6,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-r0-z4",
    "sheetId": "mat-2023-f2023-rozsz-maj",
    "taskNumber": "4",
    "orderIndex": 4,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Liczby rzeczywiste x oraz y spełniają jednocześnie równanie x + y = 4 i nierówność x³ − x²y ≤ xy² − y³. Wykaż, że x = 2 oraz y = 2.",
    "mathExpression": "x + y = 4,   x³ − x²y ≤ xy² − y³   ⇒   x = 2  oraz  y = 2",
    "placeholder": "Przekształć nierówność do postaci iloczynowej (x + y)(x − y)² ≤ 0 lub podstaw y = 4 − x i wykaż (4x − 8)² ≤ 0...",
    "pdfPage": 7,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-r0-z5",
    "sheetId": "mat-2023-f2023-rozsz-maj",
    "taskNumber": "5",
    "orderIndex": 5,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Dany jest trójkąt prostokątny ABC, w którym |∡ABC| = 90° oraz |∡CAB| = 60°. Punkty K i L leżą na bokach – odpowiednio – AB i BC tak, że |BK| = |BL| = 1 (zobacz rysunek). Odcinek KL przecina wysokość BD tego trójkąta w punkcie N, a ponadto |AD| = 2. Wykaż, że |ND| = √3 + 1.",
    "mathExpression": "|∡ABC| = 90°,   |∡CAB| = 60°,   |BK| = |BL| = 1,   |AD| = 2   ⇒   |ND| = √3 + 1",
    "figureSvg": "<svg viewBox=\"0 0 290 195\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Trójkąt prostokątny ABC o kącie prostym przy B i kącie 60 stopni przy A, z wysokością BD (|AD| = 2) oraz odcinkiem KL (|BK| = |BL| = 1) przecinającym BD w punkcie N\"><polygon points=\"36,37 36,165 257.7,165\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"36\" y1=\"165\" x2=\"91.4\" y2=\"69\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"36\" y1=\"133\" x2=\"68\" y2=\"165\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M 36,57 A 20,20 0 0 0 53.3,47.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M 77.6,61.0 A 16,16 0 0 0 83.4,82.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"82.9\" cy=\"71.3\" r=\"1.5\" fill=\"currentColor\"/><text x=\"33\" y=\"27\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"24\" y=\"179\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"259\" y=\"179\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"96\" y=\"62\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"22\" y=\"135\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">K</text><text x=\"68\" y=\"179\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">L</text><text x=\"55\" y=\"147\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">N</text><text x=\"40\" y=\"52\" font-size=\"11\" fill=\"currentColor\">60°</text><text x=\"65\" y=\"46\" font-size=\"12\" fill=\"currentColor\">2</text><text x=\"23\" y=\"153\" font-size=\"12\" fill=\"currentColor\">1</text><text x=\"50\" y=\"179\" font-size=\"12\" fill=\"currentColor\">1</text></svg>",
    "placeholder": "Wyznacz |BD| z trójkąta ABD, oblicz |BN| (np. z pól ΔBLN i ΔKBN lub tw. sinusów) i odejmij |BN| od |BD|...",
    "pdfPage": 8,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2023-r0-z6",
    "sheetId": "mat-2023-f2023-rozsz-maj",
    "taskNumber": "6",
    "orderIndex": 6,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Rozwiąż równanie 4sin(4x)cos(6x) = 2sin(10x) + 1. Zapisz obliczenia.",
    "mathExpression": "4sin(4x)cos(6x) = 2sin(10x) + 1",
    "placeholder": "Rozpisz sin(10x) = sin(6x + 4x) lub zamień iloczyn 2sin(4x)cos(6x) na różnicę sinusów i wyznacz serie rozwiązań...",
    "pdfPage": 10,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-r0-z7",
    "sheetId": "mat-2023-f2023-rozsz-maj",
    "taskNumber": "7",
    "orderIndex": 7,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Dany jest sześcian ABCDEFGH o krawędzi długości 6. Punkt S jest punktem przecięcia przekątnych AH i DE ściany bocznej ADHE (zobacz rysunek). Oblicz wysokość trójkąta SBH poprowadzoną z punktu S na bok BH tego trójkąta. Zapisz obliczenia.",
    "mathExpression": "ABCDEFGH — sześcian o krawędzi a = 6,   S = AH ∩ DE,   wysokość ΔSBH z S na BH",
    "figureSvg": "<svg viewBox=\"0 0 230 225\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Sześcian ABCDEFGH o krawędzi długości 6 z przekątnymi AH i DE ściany ADHE przecinającymi się w punkcie S\"><polygon points=\"45,85 155,85 155,195 45,195\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><polyline points=\"45,85 90,45 200,45 200,155 155,195\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"155\" y1=\"85\" x2=\"200\" y2=\"45\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"45\" y1=\"195\" x2=\"90\" y2=\"155\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"4,4\"/><line x1=\"90\" y1=\"155\" x2=\"200\" y2=\"155\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"4,4\"/><line x1=\"90\" y1=\"155\" x2=\"90\" y2=\"45\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"4,4\"/><line x1=\"45\" y1=\"195\" x2=\"90\" y2=\"45\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-dasharray=\"3,3\"/><line x1=\"90\" y1=\"155\" x2=\"45\" y2=\"85\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-dasharray=\"3,3\"/><circle cx=\"67.5\" cy=\"120\" r=\"2.2\" fill=\"currentColor\"/><text x=\"32\" y=\"200\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"159\" y=\"205\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"205\" y=\"160\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"96\" y=\"149\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"33\" y=\"86\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">E</text><text x=\"143\" y=\"99\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">F</text><text x=\"205\" y=\"45\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">G</text><text x=\"86\" y=\"37\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">H</text><text x=\"54\" y=\"122\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">S</text><text x=\"97\" y=\"211\" font-size=\"12\" fill=\"currentColor\">6</text></svg>",
    "placeholder": "Rozważ trójkąt prostokątny HAB, wyznacz |AH|, |BH|, |HS| i zastosuj podobieństwo ΔPHS ~ ΔAHB lub pole ΔHSB...",
    "pdfPage": 11,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2023-r0-z8",
    "sheetId": "mat-2023-f2023-rozsz-maj",
    "taskNumber": "8",
    "orderIndex": 8,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Czworokąt ABCD, w którym |BC| = 4 i |CD| = 5, jest opisany na okręgu. Przekątna AC tego czworokąta tworzy z bokiem BC kąt o mierze 60°, natomiast z bokiem AB – kąt ostry, którego sinus jest równy 1/4. Oblicz obwód czworokąta ABCD. Zapisz obliczenia.",
    "mathExpression": "|BC| = 4,   |CD| = 5,   |∡ACB| = 60°,   sin|∡BAC| = 1/4",
    "placeholder": "Oblicz długość boku AB z twierdzenia sinusów w ΔABC, a następnie użyj warunku opisania czworokąta na okręgu...",
    "pdfPage": 12,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-r0-z9",
    "sheetId": "mat-2023-f2023-rozsz-maj",
    "taskNumber": "9",
    "orderIndex": 9,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Rozwiąż nierówność √(x² + 4x + 4) < 25/3 − √(x² − 6x + 9). Zapisz obliczenia. Wskazówka: skorzystaj z tego, że √(a²) = |a| dla każdej liczby rzeczywistej a.",
    "mathExpression": "√(x² + 4x + 4) < 25/3 − √(x² − 6x + 9)",
    "placeholder": "Zapisz pierwiastki jako |x + 2| i |x − 3|, a następnie rozwiąż nierówność w trzech przedziałach...",
    "pdfPage": 14,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-r0-z10",
    "sheetId": "mat-2023-f2023-rozsz-maj",
    "taskNumber": "10",
    "orderIndex": 10,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Określamy kwadraty K₁, K₂, K₃, … następująco: K₁ jest kwadratem o boku długości a; K₂ jest kwadratem, którego każdy wierzchołek leży na innym boku kwadratu K₁ i dzieli ten bok w stosunku 1 : 3; K₃ jest kwadratem, którego każdy wierzchołek leży na innym boku kwadratu K₂ i dzieli ten bok w stosunku 1 : 3; i ogólnie, dla każdej liczby naturalnej n ≥ 2, Kₙ jest kwadratem, którego każdy wierzchołek leży na innym boku kwadratu Kₙ₋₁ i dzieli ten bok w stosunku 1 : 3. Obwody wszystkich kwadratów określonych powyżej tworzą nieskończony ciąg geometryczny. Na rysunku przedstawiono kwadraty utworzone w sposób opisany powyżej. Oblicz sumę wszystkich wyrazów tego nieskończonego ciągu. Zapisz obliczenia.",
    "mathExpression": "K₁ — kwadrat o boku a,   podział boku Kₙ₋₁ w stosunku 1 : 3,   L = L₁ + L₂ + L₃ + …",
    "figureSvg": "<svg viewBox=\"0 0 220 205\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Ciąg wpisanych w siebie kwadratów K1, K2, K3, ..., gdzie wierzchołki kolejnego kwadratu dzielą boki poprzedniego w stosunku 1 do 3\"><polygon points=\"36.0,20.0 196.0,20.0 196.0,180.0 36.0,180.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"156.0,20.0 196.0,140.0 76.0,180.0 36.0,60.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"186.0,110.0 106.0,170.0 46.0,90.0 126.0,30.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"126.0,155.0 61.0,110.0 106.0,45.0 171.0,90.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"77.2,121.2 94.8,61.2 154.8,78.8 137.2,138.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.0\"/><polygon points=\"90.4,76.2 139.8,74.4 141.6,123.8 92.2,125.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.95\"/><polygon points=\"127.4,74.8 141.2,111.4 104.6,125.2 90.8,88.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.9\"/><polygon points=\"137.7,102.3 113.7,121.7 94.3,97.7 118.3,78.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.85\"/><polygon points=\"119.7,116.9 99.1,103.7 112.3,83.1 132.9,96.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.8\"/><polygon points=\"104.3,107.0 109.0,88.3 127.7,93.0 123.0,111.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.75\"/><polygon points=\"107.8,93.0 123.0,91.8 124.2,107.0 109.0,108.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.7\"/><polygon points=\"119.2,92.1 123.9,103.2 112.8,107.9 108.1,96.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"0.65\"/><text x=\"21\" y=\"103\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">a</text><text x=\"112\" y=\"196\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">a</text></svg>",
    "placeholder": "Wyznacz długość boku a₂ z tw. Pitagorasa, oblicz iloraz q szeregu obwodów i zastosuj wzór na sumę szeregu zbieżnego...",
    "pdfPage": 16,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2023-r0-z11",
    "sheetId": "mat-2023-f2023-rozsz-maj",
    "taskNumber": "11",
    "orderIndex": 11,
    "type": "open",
    "maxPoints": 5,
    "prompt": "Wyznacz wszystkie wartości parametru m ≠ 2, dla których równanie x² + 4x − (m − 3)/(m − 2) = 0 ma dwa różne rozwiązania rzeczywiste x₁, x₂ spełniające warunek x₁³ + x₂³ > −28. Zapisz obliczenia.",
    "mathExpression": "x² + 4x − (m − 3)/(m − 2) = 0   (m ≠ 2),   x₁ ≠ x₂,   x₁³ + x₂³ > −28",
    "placeholder": "Rozwiąż warunek Δ > 0, wyraź x₁³ + x₂³ przez wzory Viète'a, rozwiąż nierówność wymierną i wyznacz część wspólną...",
    "pdfPage": 18,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-r0-z12-1",
    "sheetId": "mat-2023-f2023-rozsz-maj",
    "taskNumber": "12.1",
    "orderIndex": 12,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Funkcja f jest określona wzorem f(x) = 81^(log₃ x) + ((2 · log₂ √27 · log₃ 2) / 3) · x² − 6x dla każdej liczby dodatniej x. Wykaż, że dla każdej liczby dodatniej x wyrażenie 81^(log₃ x) + ((2 · log₂ √27 · log₃ 2) / 3) · x² − 6x można równoważnie przekształcić do postaci x⁴ + x² − 6x.",
    "mathExpression": "81^(log₃ x) + ((2 · log₂ √27 · log₃ 2) / 3) · x² − 6x = x⁴ + x² − 6x   (x > 0)",
    "placeholder": "Zapisz 81 = 3⁴, użyj własności 3^(log₃ x⁴) = x⁴ oraz uprość log₂(3^(3/2)) · log₃ 2 ze wzoru na zamianę podstawy...",
    "pdfPage": 20,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-r0-z12-2",
    "sheetId": "mat-2023-f2023-rozsz-maj",
    "taskNumber": "12.2",
    "orderIndex": 13,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Funkcja f jest określona dla każdej liczby dodatniej x wzorem f(x) = 81^(log₃ x) + ((2 · log₂ √27 · log₃ 2) / 3) · x² − 6x. Oblicz najmniejszą wartość funkcji f określonej dla każdej liczby dodatniej x. Zapisz obliczenia. Wskazówka: przyjmij, że wzór funkcji f można przedstawić w postaci f(x) = x⁴ + x² − 6x.",
    "mathExpression": "f(x) = x⁴ + x² − 6x   dla  x ∈ (0, +∞)",
    "placeholder": "Wyznacz pochodną f'(x), rozwiąż f'(x) = 0, zbadaj znak pochodnej na (0, +∞) i oblicz wartość najmniejszą...",
    "pdfPage": 21,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-r0-z13",
    "sheetId": "mat-2023-f2023-rozsz-maj",
    "taskNumber": "13",
    "orderIndex": 14,
    "type": "open",
    "maxPoints": 6,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) prosta l o równaniu x − y − 2 = 0 przecina parabolę o równaniu y = 4x² − 7x + 1 w punktach A oraz B. Odcinek AB jest średnicą okręgu O. Punkt C leży na okręgu O nad prostą l, a kąt BAC jest ostry i ma miarę α taką, że tg α = 1/3 (zobacz rysunek). Oblicz współrzędne punktu C. Zapisz obliczenia.",
    "mathExpression": "l: x − y − 2 = 0,   y = 4x² − 7x + 1,   AB — średnica okręgu O,   tg α = 1/3",
    "figureSvg": "<svg viewBox=\"0 0 280 295\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Układ współrzędnych z parabolą y = 4x² − 7x + 1, prostą l: x − y − 2 = 0 przecinającą ją w punktach A i B oraz okręgiem O o średnicy AB z punktem C nad prostą l i kątem ostrym BAC równym α\"><defs><marker id=\"arrow13\" viewBox=\"0 0 8 8\" refX=\"6\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0,1 L 7,4 L 0,7 z\" fill=\"currentColor\"/></marker></defs><line x1=\"32\" y1=\"148\" x2=\"260\" y2=\"148\" stroke=\"currentColor\" stroke-width=\"1.2\" marker-end=\"url(#arrow13)\"/><line x1=\"75\" y1=\"285\" x2=\"75\" y2=\"18\" stroke=\"currentColor\" stroke-width=\"1.2\" marker-end=\"url(#arrow13)\"/><line x1=\"129\" y1=\"145\" x2=\"129\" y2=\"151\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"72\" y1=\"94\" x2=\"78\" y2=\"94\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M 66.9,32.4 Q 122.2,486.3 177.6,32.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"56.1\" y1=\"274.9\" x2=\"218\" y2=\"113\" stroke=\"currentColor\" stroke-width=\"1.4\"/><circle cx=\"129.0\" cy=\"202.0\" r=\"38.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"102.0\" y1=\"229.0\" x2=\"134.4\" y2=\"164.2\" stroke=\"currentColor\" stroke-width=\"1.4\"/><path d=\"M 118.1,196.8 A 36,36 0 0 1 127.5,203.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"102.0\" cy=\"229.0\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"156.0\" cy=\"175.0\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"134.4\" cy=\"164.2\" r=\"2.5\" fill=\"currentColor\"/><text x=\"263\" y=\"158\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"63\" y=\"24\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"126\" y=\"139\" font-size=\"11\" fill=\"currentColor\">1</text><text x=\"62\" y=\"98\" font-size=\"11\" fill=\"currentColor\">1</text><text x=\"90\" y=\"232\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"164\" y=\"181\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"140\" y=\"161\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"117\" y=\"209\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">α</text><text x=\"202\" y=\"107\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">l</text><text x=\"184\" y=\"138\" font-size=\"11\" fill=\"currentColor\">x − y − 2 = 0</text><text x=\"106\" y=\"34\" font-size=\"11\" fill=\"currentColor\">y = 4x² − 7x + 1</text><text x=\"172\" y=\"224\" font-size=\"11\" fill=\"currentColor\">okrąg O</text></svg>",
    "placeholder": "Wyznacz współrzędne punktów A i B, oblicz współczynnik kierunkowy prostej AC z tg(45° + α), wyznacz prostą BC (BC ⊥ AC) i punkt C...",
    "pdfPage": 22,
    "requiresPdfReference": true
  }
];

  const ANSWER_KEYS = {
  "mmap-2023-r0-z1": {
    "taskId": "mmap-2023-r0-z1",
    "officialAnswer": "m(t) = 4 · 0,81ᵗ (t ∈ ℤ, t ≥ 0); po 5 pełnych dobach",
    "acceptedValues": [
      "m(t) = 4 · 0,81ᵗ, 5 dób",
      "5 dób",
      "5"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2023), str. 2–3",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/MMAP-R0-100-2305-zasady.pdf",
    "criteria": [
      "2 pkt – zapisanie wzoru funkcji m: m(t) = 4 · 0,81ᵗ oraz obliczenie liczby pełnych dni/dób, po których masa substancji będzie mniejsza od 1,5 grama: 5 dób.",
      "1 pkt – zapisanie wzoru funkcji m: m(t) = 4 · 0,81ᵗ ALBO obliczenie liczby dób, po których masa substancji będzie mniejsza od 1,5 grama: 5 dób.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwaga: Jeżeli jedynym błędem zdającego jest ustalenie niepoprawnego wzoru funkcji w postaci m(t) = 4 · 0,81^(t−1) i zdający konsekwentnie do popełnionego błędu oblicza liczbę dób, to otrzymuje 1 punkt za całe rozwiązanie."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 2–3 zasad oceniania).",
      "steps": [
        "Oznaczmy: t – czas (w dobach) liczony od chwili początkowej, m(t) – masa substancji w gramach po t dobach.",
        "Po każdej dobie ubywa 19% masy z końca doby poprzedniej, więc zostaje 100% − 19% = 81% = 0,81 tej masy. Liczby m(0), m(1), m(2), … tworzą ciąg geometryczny o pierwszym wyrazie m(0) = 4 i ilorazie q = 0,81.",
        "Zatem wzór funkcji ma postać m(t) = 4 · 0,81ᵗ, gdzie t jest liczbą całkowitą nieujemną (t ≥ 0).",
        "Ponieważ 0 < 0,81 < 1, ten ciąg geometryczny jest malejący. Obliczamy kolejne wartości dla t = 4 oraz t = 5:",
        "m(4) = 4 · 0,81⁴ ≈ 1,72 > 1,5 oraz m(5) = 4 · 0,81⁵ ≈ 1,39 < 1,5.",
        "Więc masa substancji będzie po raz pierwszy mniejsza od 1,5 grama po pięciu pełnych dobach (t = 5)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — 1 pkt za wyznaczenie wzoru m(t) = 4 · 0,81ᵗ i 1 pkt za wyznaczenie najmniejszego t ∈ ℕ dającego wartość poniżej 1,5 g."
    }
  },
  "mmap-2023-r0-z2": {
    "taskId": "mmap-2023-r0-z2",
    "officialAnswer": "1/64",
    "acceptedValues": [
      "1/64"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2023), str. 4–7",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/MMAP-R0-100-2305-zasady.pdf",
    "criteria": [
      "3 pkt – zastosowanie poprawnej metody i poprawny wynik: 1/64.",
      "2 pkt – zapisanie poprawnego prawdopodobieństwa uzyskania co najmniej czterech sukcesów w pięciu próbach Bernoullego, np. P = C(5, 4) · (1/4)⁴ · (3/4)¹ + C(5, 5) · (1/4)⁵, P = 5 · (1/4)⁴ · 3/4 + (1/4)⁵ lub P = 1 − [C(5, 0) · (1/4)⁰ · (3/4)⁵ + C(5, 1) · (1/4)¹ · (3/4)⁴ + C(5, 2) · (1/4)² · (3/4)³ + C(5, 3) · (1/4)³ · (3/4)²].",
      "1 pkt – zapisanie prawdopodobieństwa odniesienia sukcesu (p) i porażki (q) w pojedynczej partii: p = 1/4, q = 3/4 ALBO zapisanie prawdopodobieństwa w postaci p⁵ + 5p⁴ · q ALBO przedstawienie fragmentu drzewa dla pięciu i czterech wygranych (lub gałęzi czterech wygranych i jednej przegranej z podpisanymi prawdopodobieństwami).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwagi: 1) Zapisanie P(S₅⁴) oraz P(S₅⁵) bez wskazania sumy P = P(S₅⁴) + P(S₅⁵) daje co najwyżej 1 punkt; 2) Błędne określenie prawdopodobieństwa porażki z konsekwentnym rozwiązaniem zadania do końca daje 1 punkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – schemat Bernoullego, str. 5 zasad oceniania).",
      "steps": [
        "Sukcesem w pojedynczej partii jest wygrana Tomka. Określamy prawdopodobieństwo sukcesu (p) i porażki (q) w pojedynczej partii: p = 1/4, q = 1 − p = 3/4.",
        "Niech S₅ᵏ oznacza zdarzenie polegające na wygraniu przez Tomka dokładnie k partii spośród pięciu rozgrywanych (k ∈ {0, 1, 2, 3, 4, 5}).",
        "Wygranie co najmniej czterech partii odpowiada k = 4 lub k = 5: P = P(S₅⁴) + P(S₅⁵).",
        "Stosujemy wzór Bernoullego: P = C(5, 4) · (1/4)⁴ · (3/4)¹ + C(5, 5) · (1/4)⁵ = 5 · (1/4)⁴ · (3/4) + (1/4)⁵.",
        "Obliczamy wynik: P = (5 · 3 + 1) / 4⁵ = 16 / 4⁵ = 4² / 4⁵ = 1 / 4³ = 1/64."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — akceptowane również Sposób II (poprzez drzewo) oraz Sposób III (poprzez zdarzenie przeciwne: 1 − 63/64 = 1/64)."
    }
  },
  "mmap-2023-r0-z3": {
    "taskId": "mmap-2023-r0-z3",
    "officialAnswer": "x₀ = −3 oraz y = −(8/11)x + 9/11",
    "acceptedValues": [
      "x₀ = -3, y = -(8/11)x + 9/11",
      "x₀ = −3, y = −8/11 x + 9/11",
      "x₀ = -3, y = (-8/11)(x + 3) + 3"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2023), str. 8–9",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/MMAP-R0-100-2305-zasady.pdf",
    "criteria": [
      "3 pkt – zastosowanie poprawnej metody i poprawny wynik: x₀ = −3 oraz y = −(8/11)x + 9/11 (lub y = −(8/11)(x + 3) + 3).",
      "2 pkt – obliczenie odciętej punktu P i wyznaczenie pochodnej funkcji f: x₀ = −3 oraz f'(x) = [(6x − 2) · (x² + 2x + 8) − (3x² − 2x) · (2x + 2)] / (x² + 2x + 8)².",
      "1 pkt – obliczenie odciętej punktu P: x₀ = −3 ALBO wyznaczenie pochodnej funkcji f: f'(x) = [(6x − 2) · (x² + 2x + 8) − (3x² − 2x) · (2x + 2)] / (x² + 2x + 8)².",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwaga: Jeżeli zdający błędnie stosuje wzór na pochodną ilorazu funkcji, to może otrzymać co najwyżej 1 punkt za całe rozwiązanie."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 8–9 zasad oceniania).",
      "steps": [
        "Obliczamy odciętą x₀ punktu P = (x₀, 3) z równania f(x₀) = 3: 3 = (3x₀² − 2x₀) / (x₀² + 2x₀ + 8) (mianownik x₀² + 2x₀ + 8 = (x₀ + 1)² + 7 > 0 dla każdego x₀ ∈ ℝ).",
        "Mnożymy przez mianownik: 3x₀² + 6x₀ + 24 = 3x₀² − 2x₀ ⇒ 8x₀ = −24 ⇒ x₀ = −3, czyli P = (−3, 3).",
        "Wyznaczamy pochodną funkcji f ze wzoru na pochodną ilorazu: f'(x) = [(6x − 2)(x² + 2x + 8) − (3x² − 2x)(2x + 2)] / (x² + 2x + 8)² = (8x² + 48x − 16) / (x² + 2x + 8)².",
        "Wyznaczamy równanie kierunkowe stycznej y = ax + b w punkcie P. Współczynnik kierunkowy wynosi a = f'(−3) = (8 · 9 + 48 · (−3) − 16) / (9 − 6 + 8)² = −88 / 121 = −8/11.",
        "Współczynnik b obliczamy z faktu, że P = (−3, 3) należy do stycznej: 3 = (−8/11) · (−3) + b ⇒ 3 = 24/11 + b ⇒ b = 9/11.",
        "Styczna ma równanie y = −(8/11)x + 9/11."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — po 1 pkt za x₀, poprawną pochodną f'(x) oraz wyznaczenie równania stycznej."
    }
  },
  "mmap-2023-r0-z4": {
    "taskId": "mmap-2023-r0-z4",
    "officialAnswer": "Dowód: (x + y)(x − y)² ≤ 0 ⇒ 4(x − y)² ≤ 0 ⇒ x = y = 2",
    "acceptedValues": [
      "x = 2, y = 2",
      "x = 2 oraz y = 2"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2023), str. 10–11",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/MMAP-R0-100-2305-zasady.pdf",
    "criteria": [
      "3 pkt – przeprowadzenie pełnego rozumowania, tj. przekształcenie nierówności x³ − x²y ≤ xy² − y³ do postaci, z której można bezpośrednio wnioskować o równości liczb x i y (lub o tym, że jedna z nich jest równa 2), oraz obliczenie x = 2 i y = 2.",
      "2 pkt – zastosowanie wzoru na sześcian różnicy oraz kwadrat różnicy, wykorzystanie założenia i zapisanie nierówności kwadratowej z jedną niewiadomą (np. 16x² − 64x + 64 ≤ 0) ALBO zapisanie 4(x − y)² ≤ 0 (lub 4(4 − 2y)² ≤ 0, lub 4(2x − 4)² ≤ 0) ALBO przekształcenie do (x − y)² · (x + y) ≤ 0 i poprawne określenie znaku jednego z czynników ALBO zastosowanie nierówności między średnią arytmetyczną a geometryczną z zapisaniem obu przypadków i przeprowadzeniem rozumowania dla jednego z nich.",
      "1 pkt – wykorzystanie zależności x + y = 4 i zapisanie nierówności z jedną niewiadomą (np. x³ − x²(4 − x) ≤ x(4 − x)² − (4 − x)³) ALBO przekształcenie nierówności do postaci (x − y)(x² − y²) ≤ 0 ALBO do postaci x · y ≥ 4.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (w tym podstawianie konkretnych wartości liczbowych), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób II – rozkład na czynniki, str. 11 zasad oceniania).",
      "steps": [
        "Przenosimy wszystkie wyrazy nierówności na lewą stronę: x³ − x²y − xy² + y³ ≤ 0.",
        "Grupujemy wyrazy i wyłączamy wspólne czynniki: x²(x − y) − y²(x − y) ≤ 0 ⇔ (x − y)(x² − y²) ≤ 0.",
        "Rozkładamy różnicę kwadratów x² − y² = (x − y)(x + y), otrzymując (x + y)(x − y)² ≤ 0.",
        "Korzystamy z założenia x + y = 4: 4(x − y)² ≤ 0, czyli (x − y)² ≤ 0.",
        "Ponieważ kwadrat każdej liczby rzeczywistej jest liczbą nieujemną ((x − y)² ≥ 0), jedyną możliwością jest (x − y)² = 0, skąd x − y = 0, czyli x = y.",
        "Podstawiamy x = y do równania x + y = 4: 2x = 4 ⇒ x = 2, a ponieważ y = 4 − x, to również y = 2. To należało wykazać."
      ],
      "pointsBreakdown": "Zadanie dowodowe (0–3 pkt) — akceptowany także Sposób I poprzez podstawienie y = 4 − x i doprowadzenie do nierówności (4x − 8)² ≤ 0."
    }
  },
  "mmap-2023-r0-z5": {
    "taskId": "mmap-2023-r0-z5",
    "officialAnswer": "Dowód: |ND| = |BD| − |BN| = 2√3 − (√3 − 1) = √3 + 1",
    "acceptedValues": [
      "|ND| = √3 + 1",
      "√3 + 1"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2023), str. 12–19",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/MMAP-R0-100-2305-zasady.pdf",
    "criteria": [
      "3 pkt – zastosowanie poprawnej metody i poprawny wynik: |ND| = √3 + 1.",
      "2 pkt – obliczenie długości odcinka BN: √3 − 1 ALBO obliczenie |BD| = 2√3 i zapisanie równania z jedną niewiadomą x = |BN| ALBO zapisanie równania x / (2√3 − x) = (2 + √3) / 1 dla x = |DN| (Sposób VII) ALBO obliczenie współrzędnych N = (1/(√3 + 1), √3/(√3 + 1)) wraz z |BD| = 2√3, D = (√3, 3) lub wzorem na odległość |DN| (Sposób V).",
      "1 pkt – zapisanie równania z jedną niewiadomą x = |BN|, np. ½ · 1 · x · sin 60° + ½ · x · 1 · sin 30° = ½, 1 / sin 105° = x / sin 45°, 1 / sin 75° = x / sin 45° lub 1 − ½x = x√3/2 ALBO obliczenie |BD| = 2√3 ALBO zapisanie równania dla współrzędnej punktu N (−x + 1 = √3x) ALBO wyznaczenie prostych AC, BD i D = (√3, 3).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwaga: W rozwiązaniach nie są akceptowane przybliżenia dziesiętne liczb rzeczywistych."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – pola trójkątów, str. 13 zasad oceniania).",
      "steps": [
        "W trójkącie prostokątnym DAB o kątach 90°, 60°, 30° znamy długość przyprostokątnej |AD| = 2, skąd przeciwprostokątna |AB| = 2 · |AD| = 4 oraz druga przyprostokątna |BD| = |AD|√3 = 2√3.",
        "W trójkącie prostokątnym ABD mamy |∡ABD| = 30°, więc |∡NBL| = 90° − 30° = 60° oraz |∡KBN| = 30°.",
        "Pole trójkąta prostokątnego KBL o przyprostokątnych |BK| = |BL| = 1 wynosi P_ΔKBL = ½ · 1 · 1 = ½.",
        "Ponieważ odcinek BN dzieli trójkąt KBL na trójkąty BLN i KBN, suma ich pól jest równa ½: ½ · |BL| · |BN| · sin 60° + ½ · |BN| · |BK| · sin 30° = ½.",
        "Podstawiamy |BK| = |BL| = 1, sin 60° = √3/2 i sin 30° = ½: |BN| · (√3/2) + |BN| · (1/2) = 1 ⇒ |BN| · (√3 + 1) = 2 ⇒ |BN| = 2 / (√3 + 1) = √3 − 1.",
        "Stąd |ND| = |BD| − |BN| = 2√3 − (√3 − 1) = √3 + 1. To należało wykazać."
      ],
      "pointsBreakdown": "Zadanie dowodowe (0–3 pkt) — CKE dopuszcza 7 pełnych sposobów (I: pola trójkątów, II: tw. sinusów, III: wysokość NE, IV: tw. cosinusów, V: układ współrzędnych, VI–VII: proste równoległe i podobieństwo/tw. Talesa)."
    }
  },
  "mmap-2023-r0-z6": {
    "taskId": "mmap-2023-r0-z6",
    "officialAnswer": "x = (7/12)π + kπ lub x = (11/12)π + kπ, gdzie k ∈ ℤ",
    "acceptedValues": [
      "x = 7π/12 + kπ, x = 11π/12 + kπ (k ∈ ℤ)",
      "7/12 π + kπ, 11/12 π + kπ"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2023), str. 20–22",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/MMAP-R0-100-2305-zasady.pdf",
    "criteria": [
      "3 pkt – zastosowanie poprawnej metody i poprawny wynik: (7/12)π + kπ oraz (11/12)π + kπ, gdzie k ∈ ℤ.",
      "2 pkt – przekształcenie równania do postaci sin(2x) = −1/2 lub sin(−2x) = 1/2.",
      "1 pkt – zastosowanie wzoru na sinus sumy kątów i zapisanie sin(10x) jako sin(6x)cos(4x) + cos(6x)sin(4x) ALBO zastosowanie wzoru na sumę/różnicę sinusów i zapisanie wyrażenia 2sin(4x)cos(6x) jako sin(10x) − sin(2x) lub sin(10x) + sin(−2x) ALBO zastosowanie wzorów na sinus różnicy i cosinus sumy kątów dla 4sin(4x)cos(6x).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwagi: 1) Błąd rachunkowy prowadzący do tylko jednej serii rozwiązań daje max 1 pkt; 2) Jednokrotny błąd we wzorze trygonometrycznym lub parzystości/nieparzystości z konsekwentnym rozwiązaniem dającym co najmniej jedną serię rozwiązań daje max 1 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – wzór na sinus sumy i różnicy kątów, str. 20–21 zasad oceniania).",
      "steps": [
        "Zauważamy, że 10x = 6x + 4x, i stosujemy wzór na sinus sumy kątów: 4sin(4x)cos(6x) = 2sin(6x + 4x) + 1.",
        "Rozpisujemy prawą stronę: 4sin(4x)cos(6x) = 2sin(6x)cos(4x) + 2cos(6x)sin(4x) + 1.",
        "Przenosimy 2cos(6x)sin(4x) na lewą stronę: 2sin(4x)cos(6x) − 2sin(6x)cos(4x) = 1.",
        "Korzystamy ze wzoru na sinus różnicy kątów: 2sin(4x − 6x) = 1 ⇒ 2sin(−2x) = 1 ⇒ −2sin(2x) = 1 ⇒ sin(2x) = −1/2.",
        "Rozwiązujemy równanie trygonometryczne dla argumentu 2x: 2x = (7/6)π + 2kπ lub 2x = (11/6)π + 2kπ, gdzie k ∈ ℤ.",
        "Dzielimy obie strony przez 2: x = (7/12)π + kπ lub x = (11/12)π + kπ, gdzie k ∈ ℤ."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — akceptowane także Sposób II (zamiana iloczynu 4sin(4x)cos(6x) na różnicę 2(sin 10x − sin 2x)) oraz Sposób III (rozpisanie 4x = 5x − x i 6x = 5x + x)."
    }
  },
  "mmap-2023-r0-z7": {
    "taskId": "mmap-2023-r0-z7",
    "officialAnswer": "√6",
    "acceptedValues": [
      "√6"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2023), str. 23–27",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/MMAP-R0-100-2305-zasady.pdf",
    "criteria": [
      "4 pkt – zastosowanie poprawnej metody i poprawny wynik: √6.",
      "3 pkt – zapisanie równania z jedną niewiadomą (długością odcinka SP), np. |SP|/6 = (3√2)/(6√3), 18√2 = ½ · 3√2 · 6 + ½ · 6√3 · |SP| lub 9√2 = ½ · 6√3 · |SP| ALBO obliczenie P_ΔHSR = 9√2/2 i |HR| = 3√3 ALBO |HP| = 2√3 i |HS| = 3√2 ALBO |HP| = 2√3 i cos ∡SHP = √6/3 (tg ∡SHP = √2/2) ALBO |AK| = 2√6.",
      "2 pkt – obliczenie boków ΔHSB (|HS| = 3√2, |HB| = 6√3, |SB| = 3√6) ALBO zapisanie proporcji z podobieństwa dwóch trójkątów prostokątnych (w tym ΔHSP) ALBO |BH| = 6√3 i |SR| = 3 ALBO wyznaczenie funkcji trygonometrycznej kąta SHR ALBO P_ΔHAB = 18√2 ALBO |SB| = 3√6 i sin ∡SBH = 1/3 ALBO zapisanie pola ΔHSB na dwa sposoby (lub P_HSB = 9√2).",
      "1 pkt – obliczenie lub zapisanie długości jednego z odcinków: |BH| = 6√3, |SR| = 3, |HS| = 3√2 albo |BS| = 3√6.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwagi: 1) Jednokrotny błąd we wzorze trygonometrycznym, tw. Pitagorasa, √(x²+y²)=x+y, tw. cosinusów/sinusów lub wzorze Herona ogranicza wynik do max 2 pkt; 2) Przyjęcie |HP| = ⅓|HB| bez uzasadnienia ogranicza wynik do max 2 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – podobieństwo trójkątów AHB i PHS, str. 24–25 zasad oceniania).",
      "steps": [
        "Niech P będzie spodkiem wysokości trójkąta SBH poprowadzonej z punktu S na bok BH.",
        "Przekątna ściany ADHE ma długość |AH| = 6√2. Ponieważ S jest punktem przecięcia przekątnych ściany, jest środkiem odcinka AH, więc |SH| = ½ · |AH| = 3√2.",
        "Przekątna sześcianu ma długość |BH| = 6√3.",
        "Krawędź AB jest prostopadła do ściany ADHE, więc AB ⊥ AH, czyli trójkąt AHB jest prostokątny (|∡HAB| = 90°).",
        "Trójkąty prostokątne AHB oraz PHS mają wspólny kąt ostry przy wierzchołku H, zatem są podobne na mocy cechy kkk.",
        "Z podobieństwa tych trójkątów zapisujemy proporcję: |SP| / |AB| = |SH| / |BH|, czyli |SP| / 6 = (3√2) / (6√3), skąd |SP| = (3√2) / √3 = √6."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — akceptowane również Sposób II/IIa (porównanie pól ΔHSB lub ΔHSR), Sposób III (cosinus kąta SHP i tw. Pitagorasa), Sposób IV (rzut wierzchołka A na BH) oraz metoda ostrosłupów prawidłowych DEGH i DEGB."
    }
  },
  "mmap-2023-r0-z8": {
    "taskId": "mmap-2023-r0-z8",
    "officialAnswer": "16√3 + 10",
    "acceptedValues": [
      "16√3 + 10",
      "10 + 16√3"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2023), str. 28–30",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/MMAP-R0-100-2305-zasady.pdf",
    "criteria": [
      "4 pkt – zastosowanie poprawnej metody i poprawny wynik: 16√3 + 10.",
      "3 pkt – obliczenie długości boku AB: |AB| = 8√3 i zapisanie Ob_ABCD = 2 · (|AB| + |CD|) ALBO zapisanie równania 8√3 + 5 = 4 + |AD|.",
      "2 pkt – obliczenie długości boku AB: 8√3 ALBO zapisanie pary równości: 1) i 3), 2) i 3) lub 1) i 4) z kryterium za 1 pkt.",
      "1 pkt – zapisanie jednej z równości: 1) |AB|/(√3/2) = 4/(1/4) lub 1/4 = 2√3/|AB|, 2) ½ · 4 · |AC| · (√3/2) = ½ · |AC| · |AB| · ¼, 3) Ob_ABCD = 2 · (|AB| + |CD|), 4) |AB| + 5 = 4 + |AD| ALBO zapisanie równania z jedną niewiadomą x = |AB| z tw. cosinusów dla ΔABC.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – twierdzenie sinusów i własność czworokąta opisanego na okręgu, str. 29 zasad oceniania).",
      "steps": [
        "Oznaczmy α = |∡BAC|. Z treści zadania wiemy, że sin α = 1/4 oraz |∡ACB| = 60° i |BC| = 4.",
        "W trójkącie ABC stosujemy twierdzenie sinusów: |AB| / sin 60° = |BC| / sin α.",
        "Podstawiamy dane: |AB| / (√3/2) = 4 / (1/4), czyli |AB| / (√3/2) = 16, skąd |AB| = 16 · (√3/2) = 8√3.",
        "Ponieważ czworokąt ABCD jest opisany na okręgu, sumy długości przeciwległych boków są równe: |AB| + |CD| = |BC| + |AD|.",
        "Stąd obwód czworokąta ABCD wynosi Ob_ABCD = (|AB| + |CD|) + (|BC| + |AD|) = 2 · (|AB| + |CD|).",
        "Podstawiamy |AB| = 8√3 oraz |CD| = 5: Ob_ABCD = 2 · (8√3 + 5) = 16√3 + 10."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — akceptowane również Sposób II (porównanie dwóch wzorów na pole ΔABC) oraz Sposób III (wysokość BE trójkąta ABC)."
    }
  },
  "mmap-2023-r0-z9": {
    "taskId": "mmap-2023-r0-z9",
    "officialAnswer": "x ∈ (−11/3, 14/3)",
    "acceptedValues": [
      "(-11/3, 14/3)",
      "x ∈ (−11/3, 14/3)",
      "(-11/3,14/3)"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2023), str. 31–33",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/MMAP-R0-100-2305-zasady.pdf",
    "criteria": [
      "4 pkt – zastosowanie poprawnej metody i poprawny wynik: x ∈ (−11/3, 14/3).",
      "3 pkt – rozwiązanie nierówności w dwóch spośród rozważanych przedziałów/przypadków (wyczerpujących zbiór ℝ) ALBO zapisanie koniunkcji nierówności bez wartości bezwzględnej ALBO odczytanie z wykresów funkcji f i g współrzędnych punktów przecięcia x = −11/3 oraz x = 14/3 i sprawdzenie rachunkiem.",
      "2 pkt – zastosowanie definicji lub własności wartości bezwzględnej i zapisanie nierówności w trzech przedziałach (−∞, −2), [−2, 3), [3, +∞) (lub czterech przypadkach) ALBO zapisanie koniunkcji x + 2 < 25/3 − |x − 3| i x + 2 > −(25/3 − |x − 3|) ALBO narysowanie wykresów f(x) = |x + 2| oraz g(x) = 25/3 − |x − 3|.",
      "1 pkt – przekształcenie danej nierówności do postaci |x + 2| < 25/3 − |x − 3|.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwagi: 1) Błąd przy zapisie nierówności w jednym z przypadków z konsekwentnym rozwiązaniem daje max 2 pkt; 2) Błąd przy rysowaniu jednego z wykresów z konsekwentnym rozwiązaniem daje max 2 pkt; 3) Podanie (−11/3, 14/3) z wykresu bez sprawdzenia rachunkiem daje max 3 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – rozważanie przedziałów, str. 32 zasad oceniania).",
      "steps": [
        "Zauważamy, że √(x² + 4x + 4) = √((x + 2)²) = |x + 2| oraz √(x² − 6x + 9) = √((x − 3)²) = |x − 3|.",
        "Zapisujemy nierówność w równoważnej postaci: |x + 2| < 25/3 − |x − 3|, i rozważamy trzy przedziały wyznaczone przez miejsca zerowe x = −2 oraz x = 3.",
        "Przypadek 1 (x ∈ (−∞, −2)): −x − 2 < 25/3 + x − 3 ⇒ −2x < 22/3 ⇒ x > −11/3. Część wspólna z (−∞, −2) to x ∈ (−11/3, −2).",
        "Przypadek 2 (x ∈ [−2, 3)): x + 2 < 25/3 + x − 3 ⇒ 5 < 25/3, co jest prawdą dla każdego x z tego przedziału, więc x ∈ [−2, 3).",
        "Przypadek 3 (x ∈ [3, +∞)): x + 2 < 25/3 − x + 3 ⇒ 2x < 28/3 ⇒ x < 14/3. Część wspólna z [3, +∞) to x ∈ [3, 14/3).",
        "Sumujemy zbiory rozwiązań ze wszystkich trzech przypadków: (−11/3, −2) ∪ [−2, 3) ∪ [3, 14/3) = (−11/3, 14/3), czyli x ∈ (−11/3, 14/3)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — akceptowany również Sposób II (dwukrotne zastosowanie własności |u| < a ⇔ u < a i u > −a) oraz metoda graficzna ze sprawdzeniem rachunkowym punktów przecięcia."
    }
  },
  "mmap-2023-r0-z10": {
    "taskId": "mmap-2023-r0-z10",
    "officialAnswer": "4a / (1 − √10/4) = 8(4 + √10)a / 3",
    "acceptedValues": [
      "8(4 + √10)a / 3",
      "4a / (1 - √10/4)",
      "(32 + 8√10)a / 3"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2023), str. 34–35",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/MMAP-R0-100-2305-zasady.pdf",
    "criteria": [
      "4 pkt – zastosowanie poprawnej metody i poprawny wynik: L = 4a / (1 − √10/4) (lub L = 8 · (4 + √10)a / 3).",
      "3 pkt – zapisanie: L = 4a · (1 + √10/4 + 5/8 + …).",
      "2 pkt – obliczenie ilorazu ciągu: q = √10 / 4.",
      "1 pkt – obliczenie długości boku drugiego kwadratu: a₂ = (√10 / 4)a.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwagi: 1) Obliczenie sumy pojedynczych boków daje max 3 pkt; 2) Błędny stosunek podziału z konsekwentnym rozwiązaniem dla q ∈ (0, 1) daje max 2 pkt; 3) Przyjęcie konkretnej długości boku K₁ daje 2 pkt; 4) Błąd rachunkowy dający q ∉ (0, 1) daje max 1 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 34–35 zasad oceniania).",
      "steps": [
        "Oznaczmy przez aᵢ długość boku kwadratu Kᵢ, a przez Lᵢ = 4aᵢ jego obwód (i = 1, 2, 3, …). Wiemy, że a₁ = a oraz L₁ = 4a.",
        "Wierzchołki kwadratu K₂ dzielą boki kwadratu K₁ w stosunku 1 : 3, czyli na odcinki o długościach (1/4)a oraz (3/4)a. Z twierdzenia Pitagorasa bok kwadratu K₂ wynosi a₂ = √(((1/4)a)² + ((3/4)a)²) = √((1 + 9)/16) · a = (√10 / 4)a.",
        "Analogicznie dla każdego n ≥ 2 bok kolejnego kwadratu spełnia zależność aₙ = (√10 / 4) · aₙ₋₁ (np. a₃ = (√10/4)²a = (5/8)a), więc obwody spełniają Lₙ = (√10 / 4) · Lₙ₋₁.",
        "Suma wszystkich obwodów wynosi L = L₁ + L₂ + L₃ + … = 4a · (1 + √10/4 + 5/8 + …).",
        "Ponieważ |q| = √10 / 4 < 1 (gdyż √10 < √16 = 4), szereg geometryczny jest zbieżny.",
        "Obliczamy sumę nieskończonego ciągu geometrycznego: L = 4a / (1 − √10/4) = 16a / (4 − √10) = 16a(4 + √10) / (16 − 10) = 8(4 + √10)a / 3."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — po 1 pkt za długość boku a₂, iloraz q = √10/4, zapis szeregu obwodów oraz ostateczną sumę."
    }
  },
  "mmap-2023-r0-z11": {
    "taskId": "mmap-2023-r0-z11",
    "officialAnswer": "m ∈ (11/5, 9/4)",
    "acceptedValues": [
      "(11/5, 9/4)",
      "m ∈ (11/5, 9/4)"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2023), str. 36–39",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/MMAP-R0-100-2305-zasady.pdf",
    "criteria": [
      "Etap I (1 pkt) – poprawne rozwiązanie nierówności Δ > 0: m ∈ (−∞, 2) ∪ (11/5, +∞) (rozwiązanie warunku Δ ≥ 0 daje 0 pkt za etap I).",
      "Etap II, 3 pkt – rozwiązanie nierówności z jedną niewiadomą m wynikającej z warunku x₁³ + x₂³ > −28: m ∈ (2, 9/4).",
      "Etap II, 2 pkt – zapisanie nierówności z jedną niewiadomą m: −64 − 3 · (−(m − 3)/(m − 2)) · (−4) > −28 ALBO zapisanie (−2 − √((5m − 11)/(m − 2)))³ + (−2 + √((5m − 11)/(m − 2)))³ > −28 i poprawne rozwinięcie co najmniej jednego składnika.",
      "Etap II, 1 pkt – przekształcenie nierówności x₁³ + x₂³ > −28 do postaci pozwalającej na zastosowanie wzorów Viète’a: (x₁ + x₂)³ − 3x₁x₂(x₁ + x₂) > −28 ALBO wyznaczenie pierwiastków x₁, x₂ w zależności od m.",
      "Etap III (1 pkt) – poprawne wyznaczenie wszystkich wartości parametru m spełniających jednocześnie warunki Δ > 0 i x₁³ + x₂³ > −28: m ∈ (11/5, 9/4).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – ze wzorami Viète’a, str. 37–39 zasad oceniania).",
      "steps": [
        "Etap I (Δ > 0): Trójmian kwadratowy x² + 4x − (m − 3)/(m − 2) (dla m ≠ 2) ma dwa różne pierwiastki rzeczywiste wtedy i tylko wtedy, gdy Δ > 0.",
        "Obliczamy Δ = 4² − 4 · 1 · (−(m − 3)/(m − 2)) = 16 + (4m − 12)/(m − 2) = (20m − 44)/(m − 2) > 0.",
        "Zastępujemy iloraz iloczynem (20m − 44)(m − 2) > 0 ⇔ 20(m − 11/5)(m − 2) > 0, skąd m ∈ (−∞, 2) ∪ (11/5, +∞).",
        "Etap II (x₁³ + x₂³ > −28): Korzystamy ze wzoru skróconego mnożenia oraz wzorów Viète’a (x₁ + x₂ = −4, x₁x₂ = −(m − 3)/(m − 2)):",
        "(x₁ + x₂)³ − 3x₁x₂(x₁ + x₂) > −28 ⇒ (−4)³ − 3 · (−(m − 3)/(m − 2)) · (−4) > −28 ⇒ −64 − 12 · (m − 3)/(m − 2) > −28.",
        "Przekształcamy: −12 · (m − 3)/(m − 2) > 36 ⇒ (m − 3)/(m − 2) < −3 ⇒ (m − 3 + 3m − 6)/(m − 2) < 0 ⇒ (4m − 9)/(m − 2) < 0 ⇔ (4m − 9)(m − 2) < 0, skąd m ∈ (2, 9/4).",
        "Etap III (część wspólna): ((−∞, 2) ∪ (11/5, +∞)) ∩ (2, 9/4) = (11/5, 9/4) (bo 11/5 = 2,2 < 2,25 = 9/4). Zatem m ∈ (11/5, 9/4)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–5 pkt) — punktowane trzyetapowo: Δ > 0 (1 pkt), warunek x₁³ + x₂³ > −28 (3 pkt, akceptowane także bezpośrednie wyznaczenie pierwiastków x₁, x₂) oraz część wspólna (1 pkt)."
    }
  },
  "mmap-2023-r0-z12-1": {
    "taskId": "mmap-2023-r0-z12-1",
    "officialAnswer": "Dowód: 81^(log₃ x) + ((2 · log₂ √27 · log₃ 2) / 3) · x² − 6x = x⁴ + x² − 6x",
    "acceptedValues": [
      "x⁴ + x² − 6x"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2023), str. 40",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/MMAP-R0-100-2305-zasady.pdf",
    "criteria": [
      "2 pkt – poprawne przekształcenie wyrażenia 81^(log₃ x) + ((2 · log₂ √27 · log₃ 2) / 3) · x² − 6x do postaci x⁴ + x² − 6x.",
      "1 pkt – poprawne zastosowanie własności a^(logₐ b) = b, tj. przekształcenie wyrażenia 3^(log₃ x⁴) (lub (3^(log₃ x))⁴) do postaci x⁴ ALBO poprawne zastosowanie wzoru na zamianę podstawy logarytmu.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 40 zasad oceniania).",
      "steps": [
        "Pierwszy składnik przekształcamy dla x > 0, zapisując 81 = 3⁴: 81^(log₃ x) = (3⁴)^(log₃ x) = 3^(4 · log₃ x) = 3^(log₃ x⁴) = x⁴.",
        "W drugim składniku zapisujemy √27 = 3^(3/2) i stosujemy wzór na logarytm potęgi: log₂ √27 = log₂(3^(3/2)) = (3/2) · log₂ 3.",
        "Podstawiamy do współczynnika przy x²: (2 · (3/2) · log₂ 3 · log₃ 2) / 3 = log₂ 3 · log₃ 2.",
        "Stosujemy wzór na zamianę podstawy logarytmu: log₂ 3 · log₃ 2 = log₂ 3 · (log₂ 2 / log₂ 3) = 1.",
        "Po podstawieniu obu wyników do wyjściowego wyrażenia otrzymujemy x⁴ + 1 · x² − 6x = x⁴ + x² − 6x dla każdego x > 0."
      ],
      "pointsBreakdown": "Zadanie dowodowe (0–2 pkt) — 1 pkt za przekształcenie potęgi z logarytmem do x⁴ (lub zamianę podstawy logarytmu) i 1 pkt za pełne doprowadzenie do x⁴ + x² − 6x."
    }
  },
  "mmap-2023-r0-z12-2": {
    "taskId": "mmap-2023-r0-z12-2",
    "officialAnswer": "−4 (dla x = 1)",
    "acceptedValues": [
      "-4",
      "−4",
      "f(1) = -4"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2023), str. 41–42",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/MMAP-R0-100-2305-zasady.pdf",
    "criteria": [
      "4 pkt – uzasadnienie, że funkcja f przyjmuje wartość najmniejszą dla x = 1 i obliczenie wartości najmniejszej funkcji f: (−4).",
      "3 pkt – uzasadnienie (np. poprzez badanie monotoniczności funkcji), że funkcja f przyjmuje wartość najmniejszą dla x = 1.",
      "2 pkt – poprawne rozwiązanie równania 4x³ + 2x − 6 = 0: x = 1.",
      "1 pkt – wyznaczenie pochodnej funkcji f: f'(x) = 4x³ + 2x − 6.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwagi: 1) Błędna pochodna niebędąca wielomianem stopnia trzeciego daje 0 pkt; 2) Niepełne uzasadnienie minimum dla x = 1 z obliczeniem f(1) = −4 daje 3 pkt, a brak jakiegokolwiek uzasadnienia z obliczeniem f(1) = −4 daje max 2 pkt; 3) Stwierdzenie x = 1 bez uzasadnienia jedyności pierwiastka daje 2 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 42 zasad oceniania).",
      "steps": [
        "Rozważamy funkcję f(x) = x⁴ + x² − 6x dla x ∈ (0, +∞).",
        "Wyznaczamy pochodną funkcji f: f'(x) = 4x³ + 2x − 6 dla x ∈ (0, +∞).",
        "Szukamy miejsc zerowych pochodnej: 4x³ + 2x − 6 = 0 ⇒ 4(x³ − 1) + 2(x − 1) = 0 ⇒ 4(x − 1)(x² + x + 1) + 2(x − 1) = 0 ⇒ (x − 1)(4x² + 4x + 6) = 0.",
        "Ponieważ 4x² + 4x + 6 > 0 dla każdego x > 0 (lub Δ = 16 − 96 < 0), jedynym rozwiązaniem jest x = 1.",
        "Badamy znak pochodnej: f'(x) < 0 dla x ∈ (0, 1) oraz f'(x) > 0 dla x ∈ (1, +∞). Zatem funkcja f jest malejąca na przedziale (0, 1] oraz rosnąca na przedziale [1, +∞).",
        "Stąd dla x = 1 funkcja f osiąga wartość najmniejszą równą f(1) = 1⁴ + 1² − 6 · 1 = −4."
      ],
      "pointsBreakdown": "Zadanie optymalizacyjne (0–4 pkt) — po 1 pkt za pochodną, rozwiązanie f'(x) = 0 z uzasadnieniem jedyności, badanie monotoniczności (znaku pochodnej) oraz obliczenie f(1) = −4."
    }
  },
  "mmap-2023-r0-z13": {
    "taskId": "mmap-2023-r0-z13",
    "officialAnswer": "C = (11/10, −3/10)",
    "acceptedValues": [
      "(11/10, -3/10)",
      "C = (11/10, −3/10)",
      "(1,1; -0,3)",
      "(1.1, -0.3)"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2023), str. 43–49",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/MMAP-R0-100-2305-zasady.pdf",
    "criteria": [
      "6 pkt – zastosowanie poprawnej metody i poprawny wynik: C = (11/10, −3/10).",
      "5 pkt – zapisanie jednego równania stopnia pierwszego i równania stopnia drugiego z dwiema niewiadomymi (np. pr. AC i okrąg O, lub pr. SC i okrąg O) ALBO wyznaczenie równania prostej CC₁: y = −x + 4/5 ALBO zapisanie układu równań liniowych (np. równań prostych AC i BC).",
      "4 pkt – zapisanie jednego równania z dwiema niewiadomymi (pr. AC, okrąg O, pr. SC, okrąg o środku B i promieniu BC, okrąg o środku A i promieniu AC lub zależność między |BC| i |AC|).",
      "3 pkt – obliczenie współczynnika kierunkowego prostej AC (2) lub SC (7) oraz A = (1/2, −3/2) i B = (3/2, −1/2) ALBO obliczenie środka S = (1, −1), promienia R = √2/2 lub |AB| = √2.",
      "2 pkt – obliczenie A = (1/2, −3/2) i B = (3/2, −1/2) ALBO obliczenie współczynnika kierunkowego AC (2) lub SC (7) ALBO zapisanie równania dla współrzędnej A/B wraz z a_AC = tg(α + 45°) (lub a_SC = tg(2α + 45°)) ALBO wyznaczenie x_S ze wzorów Viète’a.",
      "1 pkt – zapisanie równania z jedną niewiadomą dla współrzędnej punktu A lub B wynikającego z układu y = 4x² − 7x + 1 i x − y − 2 = 0 ALBO zapisanie a_AC = tg(α + 45°) lub a_SC = tg(2α + 45°).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwagi: 1) Podanie C₁ = (11/10, −3/10) oraz drugiego punktu C₂ bez odrzucenia C₂ daje 5 pkt; 2) Błąd tg(α + β) = tg α + tg β, błędna definicja funkcji trygonometrycznej, podstawienie średnicy zamiast promienia do równania okręgu lub błędne użycie wzorów Viète’a dla środka S ograniczają wynik do max 4 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – poprzez proste AC i BC, str. 45–46 zasad oceniania).",
      "steps": [
        "Wyznaczamy punkty przecięcia A i B paraboli y = 4x² − 7x + 1 z prostą l: x − y − 2 = 0 (czyli y = x − 2): 4x² − 7x + 1 = x − 2 ⇒ 4x² − 8x + 3 = 0.",
        "Rozwiązujemy równanie kwadratowe: Δ = 64 − 48 = 16, skąd x = (8 − 4)/8 = 1/2 lub x = (8 + 4)/8 = 3/2. Stąd A = (1/2, −3/2) oraz B = (3/2, −1/2) (zgodnie z rysunkiem x_A < x_B).",
        "Prosta l ma równanie kierunkowe y = x − 2, więc jej kąt nachylenia do osi Ox wynosi 45° (bo tg 45° = 1). Ponieważ C leży nad prostą l, a |∡BAC| = α jest ostry, prosta AC jest nachylona do osi Ox pod kątem α + 45°.",
        "Obliczamy współczynnik kierunkowy prostej AC ze wzoru na tangens sumy kątów: a_AC = tg(α + 45°) = (tg α + tg 45°) / (1 − tg α · tg 45°) = (1/3 + 1) / (1 − 1/3 · 1) = (4/3) / (2/3) = 2.",
        "Zatem prosta AC przechodząca przez A = (1/2, −3/2) ma równanie y = 2(x − 1/2) − 3/2 = 2x − 5/2.",
        "Ponieważ odcinek AB jest średnicą okręgu O, kąt wpisany ACB jest prosty, więc BC ⊥ AC i współczynnik kierunkowy prostej BC wynosi a_BC = −1/2. Prosta BC przechodząca przez B = (3/2, −1/2) ma równanie y = −(1/2)(x − 3/2) − 1/2.",
        "Punkt C = (x_C, y_C) jest punktem przecięcia prostych AC i BC: 2(x_C − 1/2) − 3/2 = −(1/2)(x_C − 3/2) − 1/2 ⇒ (5/2)x_C = 11/4 ⇒ x_C = 11/10.",
        "Obliczamy drugą współrzędną: y_C = 2 · (11/10) − 5/2 = 22/10 − 25/10 = −3/10. Zatem C = (11/10, −3/10)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–6 pkt) — akceptowane również Sposób II (długości przyprostokątnych AC i BC), Sposób III (okrąg O i prosta AC) oraz Sposób IV (okrąg O i średnica SC z tg 2α = 3/4)."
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
