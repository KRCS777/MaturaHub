(function (global) {
  'use strict';

  // Zweryfikowany arkusz: mat-2023-f2023-podst-maj
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mmap-2023-p0-z1",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "1",
    "orderIndex": 1,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Na osi liczbowej zaznaczono sumę przedziałów. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Zbiór zaznaczony na osi jest zbiorem wszystkich rozwiązań nierówności",
    "figureSvg": "<svg viewBox=\"0 0 360 72\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Oś liczbowa z zaznaczoną sumą przedziałów od minus nieskończoności do −2 domkniętego oraz od 5 domkniętego do plus nieskończoności\"><rect x=\"34\" y=\"21\" width=\"94\" height=\"13\" fill=\"currentColor\" fill-opacity=\"0.24\"/><polyline points=\"34,21 128,21 128,34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><rect x=\"232\" y=\"21\" width=\"94\" height=\"13\" fill=\"currentColor\" fill-opacity=\"0.24\"/><polyline points=\"232,34 232,21 326,21\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"34\" x2=\"340\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polygon points=\"345,34 338,30.5 338,37.5\" fill=\"currentColor\"/><circle cx=\"128\" cy=\"34\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"232\" cy=\"34\" r=\"3.6\" fill=\"currentColor\"/><g font-size=\"11\" fill=\"currentColor\"><text x=\"128\" y=\"52\" text-anchor=\"middle\">−2</text><text x=\"232\" y=\"52\" text-anchor=\"middle\">5</text><text x=\"340\" y=\"50\" font-style=\"italic\">x</text></g></svg>",
    "options": [
      {
        "key": "A",
        "label": "|x − 3,5| ≥ 1,5"
      },
      {
        "key": "B",
        "label": "|x − 1,5| ≥ 3,5"
      },
      {
        "key": "C",
        "label": "|x − 3,5| ≤ 1,5"
      },
      {
        "key": "D",
        "label": "|x − 1,5| ≤ 3,5"
      }
    ],
    "pdfPage": 4,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2023-p0-z2",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "2",
    "orderIndex": 2,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba ∛(−27/16) · ∛2 jest równa",
    "options": [
      {
        "key": "A",
        "label": "(−3/2)"
      },
      {
        "key": "B",
        "label": "3/2"
      },
      {
        "key": "C",
        "label": "2/3"
      },
      {
        "key": "D",
        "label": "(−2/3)"
      }
    ],
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z3",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "3",
    "orderIndex": 3,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Wykaż, że dla każdej liczby naturalnej n ≥ 1 liczba (2n + 1)² − 1 jest podzielna przez 8.",
    "mathExpression": "(2n + 1)² − 1   (n ∈ ℕ, n ≥ 1)",
    "placeholder": "Rozwiń wyrażenie ze wzoru skróconego mnożenia, wyłącz czynnik 4 przed nawias i uzasadnij podzielność przez 8...",
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z4",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "4",
    "orderIndex": 4,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba log₉ 27 + log₉ 3 jest równa",
    "options": [
      {
        "key": "A",
        "label": "81"
      },
      {
        "key": "B",
        "label": "9"
      },
      {
        "key": "C",
        "label": "4"
      },
      {
        "key": "D",
        "label": "2"
      }
    ],
    "pdfPage": 6,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z5",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "5",
    "orderIndex": 5,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Dla każdej liczby rzeczywistej a wyrażenie (2a − 3)² − (2a + 3)² jest równe",
    "options": [
      {
        "key": "A",
        "label": "−24a"
      },
      {
        "key": "B",
        "label": "0"
      },
      {
        "key": "C",
        "label": "18"
      },
      {
        "key": "D",
        "label": "16a² − 24a"
      }
    ],
    "pdfPage": 6,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z6",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "6",
    "orderIndex": 6,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Zbiorem wszystkich rozwiązań nierówności −2(x + 3) ≤ (2 − x) / 3 jest przedział",
    "options": [
      {
        "key": "A",
        "label": "(−∞, −4]"
      },
      {
        "key": "B",
        "label": "(−∞, 4]"
      },
      {
        "key": "C",
        "label": "[−4, ∞)"
      },
      {
        "key": "D",
        "label": "[4, ∞)"
      }
    ],
    "pdfPage": 7,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z7",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "7",
    "orderIndex": 7,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Jednym z rozwiązań równania √3(x² − 2)(x + 3) = 0 jest liczba",
    "options": [
      {
        "key": "A",
        "label": "3"
      },
      {
        "key": "B",
        "label": "2"
      },
      {
        "key": "C",
        "label": "√3"
      },
      {
        "key": "D",
        "label": "√2"
      }
    ],
    "pdfPage": 7,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z8",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "8",
    "orderIndex": 8,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Równanie ((x + 1)(x − 1)²) / ((x − 1)(x + 1)²) = 0 w zbiorze liczb rzeczywistych",
    "options": [
      {
        "key": "A",
        "label": "nie ma rozwiązania."
      },
      {
        "key": "B",
        "label": "ma dokładnie jedno rozwiązanie: −1."
      },
      {
        "key": "C",
        "label": "ma dokładnie jedno rozwiązanie: 1."
      },
      {
        "key": "D",
        "label": "ma dokładnie dwa rozwiązania: −1 oraz 1."
      }
    ],
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z9",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "9",
    "orderIndex": 9,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Rozwiąż równanie. Zapisz obliczenia.",
    "mathExpression": "3x³ − 2x² − 12x + 8 = 0",
    "placeholder": "Zastosuj metodę grupowania wyrazów (lub znajdź pierwiastek i podziel wielomian), wyznacz wszystkie rozwiązania...",
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z10",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "10",
    "orderIndex": 10,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Na rysunku przedstawiono interpretację geometryczną w kartezjańskim układzie współrzędnych (x, y) jednego z niżej zapisanych układów równań A–D. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Układem równań, którego interpretację geometryczną przedstawiono na rysunku, jest",
    "figureSvg": "<svg viewBox=\"0 0 280 248\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykresy dwóch prostych przecinających się w punkcie (1, 1): jedna przechodzi przez (0, 2) i (2, 0), druga przez (0, −1) i (2, 3)\"><path d=\"M20,20V220 M40,20V220 M60,20V220 M80,20V220 M100,20V220 M120,20V220 M160,20V220 M180,20V220 M200,20V220 M220,20V220 M240,20V220 M260,20V220 M20,20H260 M20,40H260 M20,60H260 M20,80H260 M20,100H260 M20,120H260 M20,160H260 M20,180H260 M20,200H260 M20,220H260\" stroke=\"currentColor\" stroke-opacity=\"0.18\" stroke-width=\"1\"/><line x1=\"12\" y1=\"140\" x2=\"270\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"274,140 267,136.5 267,143.5\" fill=\"currentColor\"/><line x1=\"140\" y1=\"228\" x2=\"140\" y2=\"12\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,8 136.5,15 143.5,15\" fill=\"currentColor\"/><path d=\"M40,136.5V143.5 M60,136.5V143.5 M80,136.5V143.5 M100,136.5V143.5 M120,136.5V143.5 M160,136.5V143.5 M180,136.5V143.5 M200,136.5V143.5 M220,136.5V143.5 M240,136.5V143.5 M136.5,200H143.5 M136.5,180H143.5 M136.5,160H143.5 M136.5,120H143.5 M136.5,100H143.5 M136.5,80H143.5 M136.5,60H143.5 M136.5,40H143.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><g font-size=\"9.5\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-surface, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"40\" y=\"154\">−5</text><text x=\"60\" y=\"154\">−4</text><text x=\"80\" y=\"154\">−3</text><text x=\"100\" y=\"154\">−2</text><text x=\"120\" y=\"154\">−1</text><text x=\"134\" y=\"153\" text-anchor=\"end\">0</text><text x=\"160\" y=\"154\">1</text><text x=\"180\" y=\"154\">2</text><text x=\"200\" y=\"154\">3</text><text x=\"220\" y=\"154\">4</text><text x=\"240\" y=\"154\">5</text></g><g font-size=\"9.5\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-surface, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"133\" y=\"203.5\">−3</text><text x=\"133\" y=\"183.5\">−2</text><text x=\"133\" y=\"163.5\">−1</text><text x=\"133\" y=\"123.5\">1</text><text x=\"133\" y=\"103.5\">2</text><text x=\"133\" y=\"83.5\">3</text><text x=\"133\" y=\"63.5\">4</text><text x=\"133\" y=\"43.5\">5</text></g><text x=\"270\" y=\"155\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"129\" y=\"18\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><line x1=\"68\" y1=\"28\" x2=\"250\" y2=\"210\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"114\" y1=\"212\" x2=\"206\" y2=\"28\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>",
    "options": [
      {
        "key": "A",
        "label": "{ y = −x + 2 ;  y = −2x + 1 }"
      },
      {
        "key": "B",
        "label": "{ y = x − 2 ;  y = −2x − 1 }"
      },
      {
        "key": "C",
        "label": "{ y = x − 2 ;  y = 2x + 1 }"
      },
      {
        "key": "D",
        "label": "{ y = −x + 2 ;  y = 2x − 1 }"
      }
    ],
    "pdfPage": 10,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2023-p0-z11",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "11",
    "orderIndex": 11,
    "type": "multiple_choice",
    "maxPoints": 2,
    "prompt": "Dany jest prostokąt o bokach długości a i b, gdzie a > b. Obwód tego prostokąta jest równy 30. Jeden z boków prostokąta jest o 5 krótszy od drugiego. Uzupełnij zdanie. Wybierz dwie właściwe odpowiedzi spośród oznaczonych literami A–F.",
    "mathExpression": "Zależności między długościami boków tego prostokąta zapisano w układach równań oznaczonych literami: ……… oraz ……… .",
    "options": [
      {
        "key": "A",
        "label": "{ 2ab = 30 ;  a − b = 5 }"
      },
      {
        "key": "B",
        "label": "{ 2a + b = 30 ;  a = 5b }"
      },
      {
        "key": "C",
        "label": "{ 2(a + b) = 30 ;  b = a − 5 }"
      },
      {
        "key": "D",
        "label": "{ 2a + 2b = 30 ;  b = 5a }"
      },
      {
        "key": "E",
        "label": "{ 2a + 2b = 30 ;  a − b = 5 }"
      },
      {
        "key": "F",
        "label": "{ a + b = 30 ;  a = b + 5 }"
      }
    ],
    "pdfPage": 11,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z12-1",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "12.1",
    "orderIndex": 12,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) narysowano wykres funkcji y = f(x) (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Dziedziną funkcji f jest zbiór",
    "figureSvg": "<svg viewBox=\"0 0 300 228\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji f(x) składający się z odcinka poziomego od (-6, 2) zamalowanego do (-3, 2) otwartego, odcinka od (-3, -3) zamalowanego do (1, 1) zamalowanego oraz łamanej od (1, 5) otwartego przez (2, 5) do (5, 3) zamalowanego\"><path d=\"M20,16V216 M40,16V216 M60,16V216 M80,16V216 M100,16V216 M120,16V216 M140,16V216 M180,16V216 M200,16V216 M220,16V216 M240,16V216 M260,16V216 M280,16V216 M20,16H280 M20,36H280 M20,56H280 M20,76H280 M20,96H280 M20,116H280 M20,156H280 M20,176H280 M20,196H280 M20,216H280\" stroke=\"currentColor\" stroke-opacity=\"0.18\" stroke-width=\"1\"/><line x1=\"12\" y1=\"136\" x2=\"288\" y2=\"136\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"292,136 285,132.5 285,139.5\" fill=\"currentColor\"/><line x1=\"160\" y1=\"222\" x2=\"160\" y2=\"10\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"160,6 156.5,13 163.5,13\" fill=\"currentColor\"/><path d=\"M40,132.5V139.5 M60,132.5V139.5 M80,132.5V139.5 M100,132.5V139.5 M120,132.5V139.5 M140,132.5V139.5 M180,132.5V139.5 M200,132.5V139.5 M220,132.5V139.5 M240,132.5V139.5 M260,132.5V139.5 M156.5,196H163.5 M156.5,176H163.5 M156.5,156H163.5 M156.5,116H163.5 M156.5,96H163.5 M156.5,76H163.5 M156.5,56H163.5 M156.5,36H163.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><g font-size=\"9.5\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-surface, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"40\" y=\"150\">−6</text><text x=\"60\" y=\"150\">−5</text><text x=\"80\" y=\"150\">−4</text><text x=\"100\" y=\"150\">−3</text><text x=\"120\" y=\"150\">−2</text><text x=\"140\" y=\"150\">−1</text><text x=\"154\" y=\"149\" text-anchor=\"end\">0</text><text x=\"180\" y=\"150\">1</text><text x=\"200\" y=\"150\">2</text><text x=\"220\" y=\"150\">3</text><text x=\"240\" y=\"150\">4</text><text x=\"260\" y=\"150\">5</text></g><g font-size=\"9.5\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-surface, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"153\" y=\"199.5\">−3</text><text x=\"153\" y=\"179.5\">−2</text><text x=\"153\" y=\"159.5\">−1</text><text x=\"153\" y=\"119.5\">1</text><text x=\"153\" y=\"99.5\">2</text><text x=\"153\" y=\"79.5\">3</text><text x=\"153\" y=\"59.5\">4</text><text x=\"153\" y=\"39.5\">5</text></g><text x=\"288\" y=\"151\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"149\" y=\"16\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><line x1=\"40\" y1=\"96\" x2=\"100\" y2=\"96\" stroke=\"currentColor\" stroke-width=\"2.2\"/><line x1=\"100\" y1=\"196\" x2=\"180\" y2=\"116\" stroke=\"currentColor\" stroke-width=\"2.2\"/><polyline points=\"180,36 200,36 260,76\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"40\" cy=\"96\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"100\" cy=\"96\" r=\"3.6\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"1.9\"/><circle cx=\"100\" cy=\"196\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"180\" cy=\"116\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"180\" cy=\"36\" r=\"3.6\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"1.9\"/><circle cx=\"260\" cy=\"76\" r=\"3.6\" fill=\"currentColor\"/></svg>",
    "options": [
      {
        "key": "A",
        "label": "[−6, 5]"
      },
      {
        "key": "B",
        "label": "(−6, 5)"
      },
      {
        "key": "C",
        "label": "(−3, 5]"
      },
      {
        "key": "D",
        "label": "[−3, 5]"
      }
    ],
    "pdfPage": 12,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2023-p0-z12-2",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "12.2",
    "orderIndex": 13,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) narysowano wykres funkcji y = f(x) (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Największa wartość funkcji f w przedziale [−4, 1] jest równa",
    "figureSvg": "<svg viewBox=\"0 0 300 228\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji f(x) składający się z odcinka poziomego od (-6, 2) zamalowanego do (-3, 2) otwartego, odcinka od (-3, -3) zamalowanego do (1, 1) zamalowanego oraz łamanej od (1, 5) otwartego przez (2, 5) do (5, 3) zamalowanego\"><path d=\"M20,16V216 M40,16V216 M60,16V216 M80,16V216 M100,16V216 M120,16V216 M140,16V216 M180,16V216 M200,16V216 M220,16V216 M240,16V216 M260,16V216 M280,16V216 M20,16H280 M20,36H280 M20,56H280 M20,76H280 M20,96H280 M20,116H280 M20,156H280 M20,176H280 M20,196H280 M20,216H280\" stroke=\"currentColor\" stroke-opacity=\"0.18\" stroke-width=\"1\"/><line x1=\"12\" y1=\"136\" x2=\"288\" y2=\"136\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"292,136 285,132.5 285,139.5\" fill=\"currentColor\"/><line x1=\"160\" y1=\"222\" x2=\"160\" y2=\"10\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"160,6 156.5,13 163.5,13\" fill=\"currentColor\"/><path d=\"M40,132.5V139.5 M60,132.5V139.5 M80,132.5V139.5 M100,132.5V139.5 M120,132.5V139.5 M140,132.5V139.5 M180,132.5V139.5 M200,132.5V139.5 M220,132.5V139.5 M240,132.5V139.5 M260,132.5V139.5 M156.5,196H163.5 M156.5,176H163.5 M156.5,156H163.5 M156.5,116H163.5 M156.5,96H163.5 M156.5,76H163.5 M156.5,56H163.5 M156.5,36H163.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><g font-size=\"9.5\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-surface, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"40\" y=\"150\">−6</text><text x=\"60\" y=\"150\">−5</text><text x=\"80\" y=\"150\">−4</text><text x=\"100\" y=\"150\">−3</text><text x=\"120\" y=\"150\">−2</text><text x=\"140\" y=\"150\">−1</text><text x=\"154\" y=\"149\" text-anchor=\"end\">0</text><text x=\"180\" y=\"150\">1</text><text x=\"200\" y=\"150\">2</text><text x=\"220\" y=\"150\">3</text><text x=\"240\" y=\"150\">4</text><text x=\"260\" y=\"150\">5</text></g><g font-size=\"9.5\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-surface, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"153\" y=\"199.5\">−3</text><text x=\"153\" y=\"179.5\">−2</text><text x=\"153\" y=\"159.5\">−1</text><text x=\"153\" y=\"119.5\">1</text><text x=\"153\" y=\"99.5\">2</text><text x=\"153\" y=\"79.5\">3</text><text x=\"153\" y=\"59.5\">4</text><text x=\"153\" y=\"39.5\">5</text></g><text x=\"288\" y=\"151\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"149\" y=\"16\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><line x1=\"40\" y1=\"96\" x2=\"100\" y2=\"96\" stroke=\"currentColor\" stroke-width=\"2.2\"/><line x1=\"100\" y1=\"196\" x2=\"180\" y2=\"116\" stroke=\"currentColor\" stroke-width=\"2.2\"/><polyline points=\"180,36 200,36 260,76\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"40\" cy=\"96\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"100\" cy=\"96\" r=\"3.6\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"1.9\"/><circle cx=\"100\" cy=\"196\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"180\" cy=\"116\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"180\" cy=\"36\" r=\"3.6\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"1.9\"/><circle cx=\"260\" cy=\"76\" r=\"3.6\" fill=\"currentColor\"/></svg>",
    "options": [
      {
        "key": "A",
        "label": "0"
      },
      {
        "key": "B",
        "label": "1"
      },
      {
        "key": "C",
        "label": "2"
      },
      {
        "key": "D",
        "label": "5"
      }
    ],
    "pdfPage": 12,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2023-p0-z12-3",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "12.3",
    "orderIndex": 14,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) narysowano wykres funkcji y = f(x) (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Funkcja f jest malejąca w zbiorze",
    "figureSvg": "<svg viewBox=\"0 0 300 228\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji f(x) składający się z odcinka poziomego od (-6, 2) zamalowanego do (-3, 2) otwartego, odcinka od (-3, -3) zamalowanego do (1, 1) zamalowanego oraz łamanej od (1, 5) otwartego przez (2, 5) do (5, 3) zamalowanego\"><path d=\"M20,16V216 M40,16V216 M60,16V216 M80,16V216 M100,16V216 M120,16V216 M140,16V216 M180,16V216 M200,16V216 M220,16V216 M240,16V216 M260,16V216 M280,16V216 M20,16H280 M20,36H280 M20,56H280 M20,76H280 M20,96H280 M20,116H280 M20,156H280 M20,176H280 M20,196H280 M20,216H280\" stroke=\"currentColor\" stroke-opacity=\"0.18\" stroke-width=\"1\"/><line x1=\"12\" y1=\"136\" x2=\"288\" y2=\"136\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"292,136 285,132.5 285,139.5\" fill=\"currentColor\"/><line x1=\"160\" y1=\"222\" x2=\"160\" y2=\"10\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"160,6 156.5,13 163.5,13\" fill=\"currentColor\"/><path d=\"M40,132.5V139.5 M60,132.5V139.5 M80,132.5V139.5 M100,132.5V139.5 M120,132.5V139.5 M140,132.5V139.5 M180,132.5V139.5 M200,132.5V139.5 M220,132.5V139.5 M240,132.5V139.5 M260,132.5V139.5 M156.5,196H163.5 M156.5,176H163.5 M156.5,156H163.5 M156.5,116H163.5 M156.5,96H163.5 M156.5,76H163.5 M156.5,56H163.5 M156.5,36H163.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><g font-size=\"9.5\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-surface, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"40\" y=\"150\">−6</text><text x=\"60\" y=\"150\">−5</text><text x=\"80\" y=\"150\">−4</text><text x=\"100\" y=\"150\">−3</text><text x=\"120\" y=\"150\">−2</text><text x=\"140\" y=\"150\">−1</text><text x=\"154\" y=\"149\" text-anchor=\"end\">0</text><text x=\"180\" y=\"150\">1</text><text x=\"200\" y=\"150\">2</text><text x=\"220\" y=\"150\">3</text><text x=\"240\" y=\"150\">4</text><text x=\"260\" y=\"150\">5</text></g><g font-size=\"9.5\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-surface, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"153\" y=\"199.5\">−3</text><text x=\"153\" y=\"179.5\">−2</text><text x=\"153\" y=\"159.5\">−1</text><text x=\"153\" y=\"119.5\">1</text><text x=\"153\" y=\"99.5\">2</text><text x=\"153\" y=\"79.5\">3</text><text x=\"153\" y=\"59.5\">4</text><text x=\"153\" y=\"39.5\">5</text></g><text x=\"288\" y=\"151\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"149\" y=\"16\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><line x1=\"40\" y1=\"96\" x2=\"100\" y2=\"96\" stroke=\"currentColor\" stroke-width=\"2.2\"/><line x1=\"100\" y1=\"196\" x2=\"180\" y2=\"116\" stroke=\"currentColor\" stroke-width=\"2.2\"/><polyline points=\"180,36 200,36 260,76\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"40\" cy=\"96\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"100\" cy=\"96\" r=\"3.6\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"1.9\"/><circle cx=\"100\" cy=\"196\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"180\" cy=\"116\" r=\"3.6\" fill=\"currentColor\"/><circle cx=\"180\" cy=\"36\" r=\"3.6\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"1.9\"/><circle cx=\"260\" cy=\"76\" r=\"3.6\" fill=\"currentColor\"/></svg>",
    "options": [
      {
        "key": "A",
        "label": "[−6, −3)"
      },
      {
        "key": "B",
        "label": "[−3, 1]"
      },
      {
        "key": "C",
        "label": "(1, 2]"
      },
      {
        "key": "D",
        "label": "[2, 5]"
      }
    ],
    "pdfPage": 13,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2023-p0-z13",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "13",
    "orderIndex": 15,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Funkcja liniowa f jest określona wzorem f(x) = ax + b, gdzie a i b są pewnymi liczbami rzeczywistymi. Na rysunku obok przedstawiono fragment wykresu funkcji f w kartezjańskim układzie współrzędnych (x, y). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba a oraz liczba b we wzorze funkcji f spełniają warunki:",
    "figureSvg": "<svg viewBox=\"0 0 240 190\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Fragment wykresu funkcji liniowej y = f(x) malejącej, przecinającej oś Oy pomiędzy 0 i 1 oraz oś Ox pomiędzy 0 i 1\"><line x1=\"15\" y1=\"100\" x2=\"220\" y2=\"100\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"224,100 217,96.5 217,103.5\" fill=\"currentColor\"/><line x1=\"100\" y1=\"178\" x2=\"100\" y2=\"16\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"100,12 96.5,19 103.5,19\" fill=\"currentColor\"/><path d=\"M150,96.5V103.5 M96.5,50H103.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><g font-size=\"10.5\" fill=\"currentColor\"><text x=\"92\" y=\"114\" text-anchor=\"end\">0</text><text x=\"150\" y=\"116\" text-anchor=\"middle\">1</text><text x=\"92\" y=\"53.5\" text-anchor=\"end\">1</text><text x=\"218\" y=\"114\" font-style=\"italic\">x</text><text x=\"88\" y=\"20\" font-style=\"italic\">y</text></g><line x1=\"65\" y1=\"21.5\" x2=\"155\" y2=\"165.5\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"152\" y=\"142\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "a > 0 i b > 0."
      },
      {
        "key": "B",
        "label": "a > 0 i b < 0."
      },
      {
        "key": "C",
        "label": "a < 0 i b > 0."
      },
      {
        "key": "D",
        "label": "a < 0 i b < 0."
      }
    ],
    "pdfPage": 13,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2023-p0-z14",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "14",
    "orderIndex": 16,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Jednym z miejsc zerowych funkcji kwadratowej f jest liczba (−5). Pierwsza współrzędna wierzchołka paraboli, będącej wykresem funkcji f, jest równa 3. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Drugim miejscem zerowym funkcji f jest liczba",
    "options": [
      {
        "key": "A",
        "label": "11"
      },
      {
        "key": "B",
        "label": "1"
      },
      {
        "key": "C",
        "label": "(−1)"
      },
      {
        "key": "D",
        "label": "(−13)"
      }
    ],
    "pdfPage": 14,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z15",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "15",
    "orderIndex": 17,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Ciąg (aₙ) jest określony wzorem aₙ = 2ⁿ · (n + 1) dla każdej liczby naturalnej n ≥ 1. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Wyraz a₄ jest równy",
    "options": [
      {
        "key": "A",
        "label": "64"
      },
      {
        "key": "B",
        "label": "40"
      },
      {
        "key": "C",
        "label": "48"
      },
      {
        "key": "D",
        "label": "80"
      }
    ],
    "pdfPage": 15,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z16",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "16",
    "orderIndex": 18,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Trzywyrazowy ciąg (27, 9, a − 1) jest geometryczny. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba a jest równa",
    "options": [
      {
        "key": "A",
        "label": "3"
      },
      {
        "key": "B",
        "label": "0"
      },
      {
        "key": "C",
        "label": "4"
      },
      {
        "key": "D",
        "label": "2"
      }
    ],
    "pdfPage": 15,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z17",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "17",
    "orderIndex": 19,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Pan Stanisław spłacił pożyczkę w wysokości 8910 zł w osiemnastu ratach. Każda kolejna rata była mniejsza od poprzedniej o 30 zł. Oblicz kwotę pierwszej raty. Zapisz obliczenia.",
    "mathExpression": "S₁₈ = 8910,   r = −30",
    "placeholder": "Zastosuj wzór na sumę n początkowych wyrazów ciągu arytmetycznego i rozwiąż równanie z niewiadomą a₁...",
    "pdfPage": 16,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z18",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "18",
    "orderIndex": 20,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) zaznaczono kąt α o wierzchołku w punkcie O = (0, 0). Jedno z ramion tego kąta pokrywa się z dodatnią półosią Ox, a drugie przechodzi przez punkt P = (−3, 1) (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Tangens kąta α jest równy",
    "figureSvg": "<svg viewBox=\"0 0 260 156\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Kąt rozwarty alfa w układzie współrzędnych o wierzchołku O = (0, 0) i ramieniu końcowym przechodzącym przez punkt P = (-3, 1)\"><path d=\"M40,26V142 M70,26V142 M100,26V142 M160,26V142 M190,26V142 M220,26V142 M24,46H236 M24,76H236 M24,136H236\" stroke=\"currentColor\" stroke-opacity=\"0.18\" stroke-width=\"1\"/><line x1=\"16\" y1=\"106\" x2=\"246\" y2=\"106\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"250,106 243,102.5 243,109.5\" fill=\"currentColor\"/><line x1=\"130\" y1=\"148\" x2=\"130\" y2=\"14\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"130,10 126.5,17 133.5,17\" fill=\"currentColor\"/><path d=\"M40,102.5V109.5 M70,102.5V109.5 M100,102.5V109.5 M160,102.5V109.5 M190,102.5V109.5 M220,102.5V109.5 M126.5,136H133.5 M126.5,76H133.5 M126.5,46H133.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><g font-size=\"10\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"40\" y=\"122\">−3</text><text x=\"70\" y=\"122\">−2</text><text x=\"100\" y=\"122\">−1</text><text x=\"160\" y=\"122\">1</text><text x=\"190\" y=\"122\">2</text><text x=\"220\" y=\"122\">3</text></g><g font-size=\"10\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"124\" y=\"139.5\">−1</text><text x=\"124\" y=\"79.5\">1</text><text x=\"124\" y=\"49.5\">2</text><text x=\"125\" y=\"119\" font-style=\"italic\">O</text></g><text x=\"246\" y=\"121\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"118\" y=\"18\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M130,106 L154,106 A24,24 0 0 0 107.2,98.4 Z\" fill=\"currentColor\" fill-opacity=\"0.16\"/><path d=\"M154,106 A24,24 0 0 0 107.2,98.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><text x=\"137\" y=\"94\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">α</text><line x1=\"130\" y1=\"106\" x2=\"22\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"40\" cy=\"76\" r=\"3.4\" fill=\"currentColor\"/><text x=\"42\" y=\"62\" font-size=\"10.5\" fill=\"currentColor\"><tspan font-style=\"italic\">P</tspan> = (−3, 1)</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "1 / √10"
      },
      {
        "key": "B",
        "label": "(−3 / √10)"
      },
      {
        "key": "C",
        "label": "(−3 / 1)"
      },
      {
        "key": "D",
        "label": "(−1 / 3)"
      }
    ],
    "pdfPage": 17,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2023-p0-z19",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "19",
    "orderIndex": 21,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Dla każdego kąta ostrego α wyrażenie sin⁴ α + sin² α · cos² α jest równe",
    "options": [
      {
        "key": "A",
        "label": "sin² α"
      },
      {
        "key": "B",
        "label": "sin⁶ α · cos² α"
      },
      {
        "key": "C",
        "label": "sin⁴ α + 1"
      },
      {
        "key": "D",
        "label": "sin² α · (sin α + cos α) · (sin α − cos α)"
      }
    ],
    "pdfPage": 17,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z20",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "20",
    "orderIndex": 22,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W rombie o boku długości 6√2 kąt rozwarty ma miarę 150°. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Iloczyn długości przekątnych tego rombu jest równy",
    "options": [
      {
        "key": "A",
        "label": "24"
      },
      {
        "key": "B",
        "label": "72"
      },
      {
        "key": "C",
        "label": "36"
      },
      {
        "key": "D",
        "label": "36√2"
      }
    ],
    "pdfPage": 18,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z21",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "21",
    "orderIndex": 23,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Punkty A, B, C leżą na okręgu o środku w punkcie O. Kąt ACO ma miarę 70° (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Miara kąta ostrego ABC jest równa",
    "figureSvg": "<svg viewBox=\"0 0 230 220\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Okrąg o środku w punkcie O z punktami A, B, C, gdzie kąt ACO ma miarę 70 stopni\"><circle cx=\"115\" cy=\"115\" r=\"82\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"93.8,194.2 182.2,68.0 149.7,189.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polyline points=\"93.8,194.2 115,115 149.7,189.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path d=\"M121.8,191.7 A28,28 0 0 1 137.9,163.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M182.2,68.0 L166.1,90.9 A28,28 0 0 0 175.0,95.0 Z\" fill=\"currentColor\" fill-opacity=\"0.24\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"115\" cy=\"115\" r=\"2.6\" fill=\"currentColor\"/><g font-size=\"11.5\" font-style=\"italic\" fill=\"currentColor\"><text x=\"109\" y=\"105\">O</text><text x=\"85\" y=\"210\">A</text><text x=\"189\" y=\"65\">B</text><text x=\"153\" y=\"204\">C</text></g><text x=\"121\" y=\"181\" font-size=\"10.5\" fill=\"currentColor\">70°</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "10°"
      },
      {
        "key": "B",
        "label": "20°"
      },
      {
        "key": "C",
        "label": "35°"
      },
      {
        "key": "D",
        "label": "40°"
      }
    ],
    "pdfPage": 18,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2023-p0-z22",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "22",
    "orderIndex": 24,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Trójkąty prostokątne T₁ i T₂ są podobne. Przyprostokątne trójkąta T₁ mają długości 5 i 12. Przeciwprostokątna trójkąta T₂ ma długość 26. Oblicz pole trójkąta T₂. Zapisz obliczenia.",
    "mathExpression": "T₁ ~ T₂,   a₁ = 5,   b₁ = 12,   c₂ = 26",
    "placeholder": "Oblicz przeciwprostokątną trójkąta T₁, skalę podobieństwa k i pole trójkąta T₂...",
    "pdfPage": 19,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z23",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "23",
    "orderIndex": 25,
    "type": "multiple_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) dane są proste k oraz l o równaniach k: y = 2/3 x oraz l: y = −3/2 x + 13. Dokończ zdanie. Wybierz odpowiedź A albo B oraz odpowiedź 1., 2. albo 3. Zaznacz dwie odpowiedzi (jedną z A–B i jedną z 1–3).",
    "mathExpression": "Proste k oraz l … i przecinają się w punkcie P o współrzędnych …",
    "options": [
      {
        "key": "A",
        "label": "są prostopadłe"
      },
      {
        "key": "B",
        "label": "nie są prostopadłe"
      },
      {
        "key": "1",
        "label": "(−6, −4)"
      },
      {
        "key": "2",
        "label": "(6, 4)"
      },
      {
        "key": "3",
        "label": "(−6, 4)"
      }
    ],
    "pdfPage": 20,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z24",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "24",
    "orderIndex": 26,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) dana jest prosta k o równaniu y = −1/3 x + 2. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Prosta o równaniu y = ax + b jest równoległa do prostej k i przechodzi przez punkt P = (3, 5), gdy",
    "options": [
      {
        "key": "A",
        "label": "a = 3 i b = 4."
      },
      {
        "key": "B",
        "label": "a = −1/3 i b = 4."
      },
      {
        "key": "C",
        "label": "a = 3 i b = −4."
      },
      {
        "key": "D",
        "label": "a = −1/3 i b = 6."
      }
    ],
    "pdfPage": 21,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z25",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "25",
    "orderIndex": 27,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest graniastosłup prawidłowy czworokątny, w którym krawędź podstawy ma długość 15. Przekątna graniastosłupa jest nachylona do płaszczyzny podstawy pod kątem α takim, że cos α = √2 / 3. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Długość przekątnej tego graniastosłupa jest równa",
    "options": [
      {
        "key": "A",
        "label": "15√2"
      },
      {
        "key": "B",
        "label": "45"
      },
      {
        "key": "C",
        "label": "5√2"
      },
      {
        "key": "D",
        "label": "10"
      }
    ],
    "pdfPage": 21,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z26",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "26",
    "orderIndex": 28,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Dany jest ostrosłup prawidłowy czworokątny. Wysokość ściany bocznej tego ostrosłupa jest nachylona do płaszczyzny podstawy pod kątem 30° i ma długość równą 6 (zobacz rysunek). Oblicz objętość i pole powierzchni całkowitej tego ostrosłupa. Zapisz obliczenia.",
    "mathExpression": "h = 6,   α = 30°",
    "figureSvg": "<svg viewBox=\"0 0 300 185\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Ostrosłup prawidłowy czworokątny o wysokości ściany bocznej długości 6 nachylonej do podstawy pod kątem 30 stopni\"><polygon points=\"35,145 175,165 265,105 150,22\" fill=\"currentColor\" fill-opacity=\"0.09\"/><path d=\"M35,145L125,85L265,105 M150,22L125,85 M35,145L265,105 M175,165L125,85 M150,22V125L220,135L150,22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><polyline points=\"150,114 160.9,115.6 160.9,126.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\"/><circle cx=\"155.5\" cy=\"120.1\" r=\"1.4\" fill=\"currentColor\"/><path d=\"M194.3,131.3 A26,26 0 0 1 206.3,112.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polyline points=\"35,145 175,165 265,105\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><path d=\"M150,22L35,145 M150,22L175,165 M150,22L265,105\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><text x=\"190\" y=\"73\" font-size=\"12\" fill=\"currentColor\">6</text><text x=\"181\" y=\"122\" font-size=\"11\" fill=\"currentColor\">30°</text></svg>",
    "placeholder": "Oblicz wysokość ostrosłupa H oraz krawędź podstawy a z trójkąta prostokątnego, a następnie wyznacz V i P_c...",
    "pdfPage": 22,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2023-p0-z27",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "27",
    "orderIndex": 29,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W pewnym ostrosłupie prawidłowym stosunek liczby W wszystkich wierzchołków do liczby K wszystkich krawędzi jest równy W / K = 3 / 5. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Podstawą tego ostrosłupa jest",
    "options": [
      {
        "key": "A",
        "label": "kwadrat."
      },
      {
        "key": "B",
        "label": "pięciokąt foremny."
      },
      {
        "key": "C",
        "label": "sześciokąt foremny."
      },
      {
        "key": "D",
        "label": "siedmiokąt foremny."
      }
    ],
    "pdfPage": 24,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z28",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "28",
    "orderIndex": 30,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Wszystkich liczb naturalnych pięciocyfrowych, w których zapisie dziesiętnym występują tylko cyfry 0, 5, 7 (np. 57 075, 55 555), jest",
    "options": [
      {
        "key": "A",
        "label": "5³"
      },
      {
        "key": "B",
        "label": "2 · 4³"
      },
      {
        "key": "C",
        "label": "2 · 3⁴"
      },
      {
        "key": "D",
        "label": "3⁵"
      }
    ],
    "pdfPage": 24,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z29-1",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "29.1",
    "orderIndex": 31,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Na diagramie poniżej przedstawiono ceny pomidorów w szesnastu wybranych sklepach. Wybierz właściwą odpowiedź spośród oznaczonych literami A–E.",
    "mathExpression": "Mediana ceny kilograma pomidorów w tych wybranych sklepach jest równa",
    "figureSvg": "<svg viewBox=\"0 0 380 212\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Diagram słupkowy cen pomidorów w 16 sklepach: 5,05 zł (2 sklepy), 5,60 zł (4 sklepy), 5,70 zł (2 sklepy), 6,00 zł (5 sklepów), 6,30 zł (3 sklepy)\"><path d=\"M64,142H356 M64,118H356 M64,94H356 M64,70H356 M64,46H356 M64,22H356\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><path d=\"M64,18V166H356\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><path d=\"M59,166H64 M59,142H64 M59,118H64 M59,94H64 M59,70H64 M59,46H64 M59,22H64\" stroke=\"currentColor\" stroke-width=\"1.2\"/><g font-size=\"10\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"55\" y=\"169.5\">0</text><text x=\"55\" y=\"145.5\">1</text><text x=\"55\" y=\"121.5\">2</text><text x=\"55\" y=\"97.5\">3</text><text x=\"55\" y=\"73.5\">4</text><text x=\"55\" y=\"49.5\">5</text><text x=\"55\" y=\"25.5\">6</text></g><g fill=\"currentColor\" fill-opacity=\"0.26\" stroke=\"currentColor\" stroke-width=\"1.2\"><rect x=\"85\" y=\"118\" width=\"22\" height=\"48\"/><rect x=\"143\" y=\"70\" width=\"22\" height=\"96\"/><rect x=\"201\" y=\"118\" width=\"22\" height=\"48\"/><rect x=\"259\" y=\"46\" width=\"22\" height=\"120\"/><rect x=\"317\" y=\"94\" width=\"22\" height=\"72\"/></g><g font-size=\"10.5\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"96\" y=\"182\">5,05</text><text x=\"154\" y=\"182\">5,60</text><text x=\"212\" y=\"182\">5,70</text><text x=\"270\" y=\"182\">6,00</text><text x=\"328\" y=\"182\">6,30</text><text x=\"22\" y=\"88\" font-size=\"10\">liczba</text><text x=\"22\" y=\"100\" font-size=\"10\">sklepów</text><text x=\"212\" y=\"202\" font-size=\"10.5\">cena za 1 kg pomidorów (w zł)</text></g></svg>",
    "tableData": {
      "headers": [
        "Cena za 1 kg pomidorów (w zł)",
        "5,05",
        "5,60",
        "5,70",
        "6,00",
        "6,30"
      ],
      "rows": [
        [
          "Liczba sklepów",
          "2",
          "4",
          "2",
          "5",
          "3"
        ]
      ]
    },
    "options": [
      {
        "key": "A",
        "label": "5,80 zł"
      },
      {
        "key": "B",
        "label": "5,73 zł"
      },
      {
        "key": "C",
        "label": "5,85 zł"
      },
      {
        "key": "D",
        "label": "6,00 zł"
      },
      {
        "key": "E",
        "label": "5,70 zł"
      }
    ],
    "pdfPage": 25,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2023-p0-z29-2",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "29.2",
    "orderIndex": 32,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Na diagramie poniżej przedstawiono ceny pomidorów w szesnastu wybranych sklepach. Wybierz właściwą odpowiedź spośród oznaczonych literami A–E.",
    "mathExpression": "Średnia cena kilograma pomidorów w tych wybranych sklepach jest równa",
    "figureSvg": "<svg viewBox=\"0 0 380 212\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Diagram słupkowy cen pomidorów w 16 sklepach: 5,05 zł (2 sklepy), 5,60 zł (4 sklepy), 5,70 zł (2 sklepy), 6,00 zł (5 sklepów), 6,30 zł (3 sklepy)\"><path d=\"M64,142H356 M64,118H356 M64,94H356 M64,70H356 M64,46H356 M64,22H356\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><path d=\"M64,18V166H356\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><path d=\"M59,166H64 M59,142H64 M59,118H64 M59,94H64 M59,70H64 M59,46H64 M59,22H64\" stroke=\"currentColor\" stroke-width=\"1.2\"/><g font-size=\"10\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"55\" y=\"169.5\">0</text><text x=\"55\" y=\"145.5\">1</text><text x=\"55\" y=\"121.5\">2</text><text x=\"55\" y=\"97.5\">3</text><text x=\"55\" y=\"73.5\">4</text><text x=\"55\" y=\"49.5\">5</text><text x=\"55\" y=\"25.5\">6</text></g><g fill=\"currentColor\" fill-opacity=\"0.26\" stroke=\"currentColor\" stroke-width=\"1.2\"><rect x=\"85\" y=\"118\" width=\"22\" height=\"48\"/><rect x=\"143\" y=\"70\" width=\"22\" height=\"96\"/><rect x=\"201\" y=\"118\" width=\"22\" height=\"48\"/><rect x=\"259\" y=\"46\" width=\"22\" height=\"120\"/><rect x=\"317\" y=\"94\" width=\"22\" height=\"72\"/></g><g font-size=\"10.5\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"96\" y=\"182\">5,05</text><text x=\"154\" y=\"182\">5,60</text><text x=\"212\" y=\"182\">5,70</text><text x=\"270\" y=\"182\">6,00</text><text x=\"328\" y=\"182\">6,30</text><text x=\"22\" y=\"88\" font-size=\"10\">liczba</text><text x=\"22\" y=\"100\" font-size=\"10\">sklepów</text><text x=\"212\" y=\"202\" font-size=\"10.5\">cena za 1 kg pomidorów (w zł)</text></g></svg>",
    "tableData": {
      "headers": [
        "Cena za 1 kg pomidorów (w zł)",
        "5,05",
        "5,60",
        "5,70",
        "6,00",
        "6,30"
      ],
      "rows": [
        [
          "Liczba sklepów",
          "2",
          "4",
          "2",
          "5",
          "3"
        ]
      ]
    },
    "options": [
      {
        "key": "A",
        "label": "5,80 zł"
      },
      {
        "key": "B",
        "label": "5,73 zł"
      },
      {
        "key": "C",
        "label": "5,85 zł"
      },
      {
        "key": "D",
        "label": "6,00 zł"
      },
      {
        "key": "E",
        "label": "5,70 zł"
      }
    ],
    "pdfPage": 25,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2023-p0-z30",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "30",
    "orderIndex": 33,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Ze zbioru ośmiu liczb {2, 3, 4, 5, 6, 7, 8, 9} losujemy ze zwracaniem kolejno dwa razy po jednej liczbie. Oblicz prawdopodobieństwo zdarzenia A polegającego na tym, że iloczyn wylosowanych liczb jest podzielny przez 15. Zapisz obliczenia.",
    "mathExpression": "{2, 3, 4, 5, 6, 7, 8, 9}   (losowanie ze zwracaniem, dwa razy)",
    "placeholder": "Oblicz liczbę wszystkich zdarzeń elementarnych |Ω|, wypisz zdarzenia sprzyjające zdarzeniu A i oblicz P(A)...",
    "pdfPage": 26,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z31-1",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "31.1",
    "orderIndex": 34,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Właściciel pewnej apteki przeanalizował dane dotyczące liczby obsługiwanych klientów z 30 kolejnych dni. Przyjmijmy, że liczbę L obsługiwanych klientów n-tego dnia opisuje funkcja L(n) = −n² + 22n + 279, gdzie n jest liczbą naturalną spełniającą warunki n ≥ 1 i n ≤ 30. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "L(n) = −n² + 22n + 279,   1 ≤ n ≤ 30",
    "statements": [
      {
        "id": "s1",
        "text": "Łączna liczba klientów obsłużonych w czasie wszystkich analizowanych dni jest równa L(30)."
      },
      {
        "id": "s2",
        "text": "W trzecim dniu analizowanego okresu obsłużono 336 klientów."
      }
    ],
    "pdfPage": 27,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2023-p0-z31-2",
    "sheetId": "mat-2023-f2023-podst-maj",
    "taskNumber": "31.2",
    "orderIndex": 35,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Właściciel pewnej apteki przeanalizował dane dotyczące liczby obsługiwanych klientów z 30 kolejnych dni. Przyjmijmy, że liczbę L obsługiwanych klientów n-tego dnia opisuje funkcja L(n) = −n² + 22n + 279, gdzie n jest liczbą naturalną spełniającą warunki n ≥ 1 i n ≤ 30. Którego dnia analizowanego okresu w aptece obsłużono największą liczbę klientów? Oblicz liczbę klientów obsłużonych tego dnia. Zapisz obliczenia.",
    "mathExpression": "L(n) = −n² + 22n + 279,   1 ≤ n ≤ 30",
    "placeholder": "Wyznacz pierwszą i drugą współrzędną wierzchołka paraboli (lub postać kanoniczną), sprawdź warunek dziedziny i zapisz odpowiedź...",
    "pdfPage": 27,
    "requiresPdfReference": false
  }
];

  const ANSWER_KEYS = {
  "mmap-2023-p0-z1": {
    "taskId": "mmap-2023-p0-z1",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 2",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy środek odcinka między krańcami −2 i 5 na osi liczbowej oraz połowę odległości między nimi.",
      "steps": [
        "Krok 1: Środek przedziału [−2, 5] leży w punkcie x₀ = (−2 + 5) / 2 = 3 / 2 = 1,5.",
        "Krok 2: Odległość każdego z krańców od środka 1,5 wynosi r = 5 − 1,5 = 3,5 (oraz 1,5 − (−2) = 3,5).",
        "Krok 3: Na osi zaznaczono punkty odległe od 1,5 o co najmniej 3,5 jednostki (kropki zamalowane i przedziały na zewnątrz), czyli |x − 1,5| ≥ 3,5 (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2023-p0-z2": {
    "taskId": "mmap-2023-p0-z2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 3",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Łączymy iloczyn pierwiastków trzeciego stopnia pod jeden wspólny pierwiastek.",
      "steps": [
        "Krok 1: Korzystamy z własności iloczynu pierwiastków tego samego stopnia: ∛(−27/16) · ∛2 = ∛((−27/16) · 2).",
        "Krok 2: Skracamy ułamek: (−27/16) · 2 = −27/8.",
        "Krok 3: Obliczamy pierwiastek sześcienny: ∛(−27/8) = −3/2 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2023-p0-z3": {
    "taskId": "mmap-2023-p0-z3",
    "officialAnswer": "Dowód: (2n + 1)² − 1 = 4n(n + 1), a ponieważ n i n + 1 są kolejnymi liczbami naturalnymi, iloczyn n(n + 1) jest parzysty, więc 4n(n + 1) jest podzielne przez 8.",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 3–5",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "2 pkt – przekształcenie wyrażenia (2n + 1)² − 1 do postaci iloczynu 4n(n + 1) oraz stwierdzenie, że iloczyn n(n + 1) jest liczbą parzystą ALBO do postaci 4(n² + n) i uzasadnienie parzystości n² + n ALBO do postaci 2n(2n + 2) i stwierdzenie, że wśród dwóch kolejnych liczb parzystych jedna dzieli się przez 4 ALBO rozpatrzenie obu przypadków n = 2l i n = 2l + 1 (l ∈ ℕ) z wyłączeniem 8 i zapisaniem naturalności/całkowitości czynników.",
      "1 pkt – przekształcenie wyrażenia (2n + 1)² − 1 do postaci 4n(n + 1) lub 4(n² + n), lub 2n(2n + 2) ALBO do postaci 4n² + 4n i stwierdzenie podzielności przez 4 ALBO pełne rozpatrzenie jednego z dwóch przypadków n = 2l lub n = 2l + 1 (bądź obu bez wskazania całkowitości/naturalności nawiasu).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. sprawdzenie tylko dla wybranych wartości n), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 4 zasad oceniania).",
      "steps": [
        "Krok 1: Korzystając ze wzoru skróconego mnożenia na kwadrat sumy, zapisujemy badaną liczbę w postaci: (2n + 1)² − 1 = 4n² + 4n + 1 − 1 = 4n² + 4n.",
        "Krok 2: Wyłączamy wspólny czynnik 4n przed nawias: 4n² + 4n = 4n(n + 1).",
        "Krok 3: Ponieważ liczby n oraz n + 1 są kolejnymi liczbami naturalnymi, to dokładnie jedna z nich jest liczbą parzystą.",
        "Krok 4: Zatem iloczyn n(n + 1) jest liczbą parzystą (można go zapisać jako 2k dla pewnego k ∈ ℕ), więc iloczyn 4n(n + 1) = 4 · 2k = 8k jest podzielny przez 8. To należało wykazać."
      ],
      "pointsBreakdown": "Zadanie otwarte dowodowe (0–2 pkt) — wymaga samodzielnej oceny argumentacji według kryteriów CKE (akceptowane także Sposoby II–IV)."
    }
  },
  "mmap-2023-p0-z4": {
    "taskId": "mmap-2023-p0-z4",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 6",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Stosujemy wzór na sumę logarytmów o tej samej podstawie.",
      "steps": [
        "Krok 1: Korzystamy ze wzoru log_a b + log_a c = log_a(b · c): log₉ 27 + log₉ 3 = log₉(27 · 3) = log₉ 81.",
        "Krok 2: Ponieważ 9² = 81, mamy log₉ 81 = 2 (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2023-p0-z5": {
    "taskId": "mmap-2023-p0-z5",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 6",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozpisujemy oba kwadraty ze wzorów skróconego mnożenia lub stosujemy wzór na różnicę kwadratów.",
      "steps": [
        "Krok 1: Obliczamy oba kwadraty: (2a − 3)² = 4a² − 12a + 9 oraz (2a + 3)² = 4a² + 12a + 9.",
        "Krok 2: Odejmujemy wyrażenia, pamiętając o zmianie znaków w drugim nawiasie: (4a² − 12a + 9) − (4a² + 12a + 9) = 4a² − 12a + 9 − 4a² − 12a − 9 = −24a.",
        "Krok 3: Poprawna jest odpowiedź A."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2023-p0-z6": {
    "taskId": "mmap-2023-p0-z6",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 7",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Mnożymy nierówność liniową obustronnie przez 3 i wyznaczamy x.",
      "steps": [
        "Krok 1: Mnożymy obie strony nierówności −2(x + 3) ≤ (2 − x) / 3 przez 3: −6(x + 3) ≤ 2 − x.",
        "Krok 2: Opuszczamy nawias: −6x − 18 ≤ 2 − x.",
        "Krok 3: Porządkujemy wyrazy: −18 − 2 ≤ 6x − x ⇒ −20 ≤ 5x ⇒ x ≥ −4, czyli x ∈ [−4, ∞) (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2023-p0-z7": {
    "taskId": "mmap-2023-p0-z7",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 7",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Iloczyn jest równy zero wtedy i tylko wtedy, gdy co najmniej jeden z czynników zawierających zmienną x jest równy zero.",
      "steps": [
        "Krok 1: Przyrównujemy czynniki do zera: x² − 2 = 0 lub x + 3 = 0.",
        "Krok 2: Z pierwszego równania otrzymujemy x² = 2, czyli x = −√2 lub x = √2, a z drugiego x = −3.",
        "Krok 3: Spośród podanych odpowiedzi rozwiązaniem równania jest liczba √2 (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2023-p0-z8": {
    "taskId": "mmap-2023-p0-z8",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 8",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy dziedzinę równania wymiernego i sprawdzamy, czy miejsca zerowe licznika należą do dziedziny.",
      "steps": [
        "Krok 1: Mianownik nie może być równy zeru: (x − 1)(x + 1)² ≠ 0 ⇒ x ≠ 1 oraz x ≠ −1. Dziedziną równania jest zbiór ℝ \\ {−1, 1}.",
        "Krok 2: Licznik (x + 1)(x − 1)² jest równy 0 wyłącznie dla x = −1 lub x = 1.",
        "Krok 3: Żadna z tych liczb nie należy do dziedziny równania, zatem równanie nie ma rozwiązania (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2023-p0-z9": {
    "taskId": "mmap-2023-p0-z9",
    "officialAnswer": "x = −2 lub x = 2/3 lub x = 2",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 8–10",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "3 pkt – poprawna metoda rozwiązania równania i obliczenie wszystkich rozwiązań równania: (−2), 2/3, 2 (ALBO wyznaczenie tych trzech rozwiązań i stwierdzenie, że są to jedyne rozwiązania).",
      "2 pkt – przekształcenie lewej strony równania do postaci iloczynu wielomianów stopnia co najwyżej drugiego oraz rozwiązanie jednego z równań wynikającego z rozkładu ALBO rozłożenie wielomianu W(x) na trzy czynniki liniowe (lub alternatywa równań z rozwiązaniem jednego) ALBO obliczenie jednego pierwiastka i poprawne podzielenie W(x) przez odpowiedni dwumian.",
      "1 pkt – przekształcenie lewej strony równania do postaci iloczynu wielomianów stopnia co najwyżej drugiego, np. (3x − 2)(x² − 4) = 0 ALBO zapisanie jednego z rozwiązań bez błędnej metody ALBO przekształcenie do alternatywy równań 3x − 2 = 0 lub x² − 4 = 0.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 9 zasad oceniania).",
      "steps": [
        "Krok 1: Przekształcamy równanie równoważnie i stosujemy metodę grupowania wyrazów: 3x³ − 2x² − 12x + 8 = 0 ⇒ x²(3x − 2) − 4(3x − 2) = 0.",
        "Krok 2: Wyłączamy wspólny czynnik (3x − 2) przed nawias: (3x − 2)(x² − 4) = 0.",
        "Krok 3: Rozkładamy x² − 4 ze wzoru na różnicę kwadratów: (3x − 2)(x − 2)(x + 2) = 0.",
        "Krok 4: Zatem 3x − 2 = 0 lub x − 2 = 0 lub x + 2 = 0, skąd x = 2/3 lub x = 2 lub x = −2. Rozwiązaniami równania są liczby: (−2), 2/3, 2."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE (akceptowane także Sposoby II–IV)."
    }
  },
  "mmap-2023-p0-z10": {
    "taskId": "mmap-2023-p0-z10",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 11",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Odczytujemy wyrazy wolne (punkty przecięcia z osią Oy) oraz monotoniczność obu prostych na rysunku.",
      "steps": [
        "Krok 1: Pierwsza prosta jest malejąca (a < 0) i przecina oś Oy w punkcie (0, 2) oraz oś Ox w punkcie (2, 0), więc ma równanie y = −x + 2.",
        "Krok 2: Druga prosta jest rosnąca (a > 0) i przecina oś Oy w punkcie (0, −1) oraz przechodzi przez punkt (1, 1), więc jej współczynnik kierunkowy wynosi (1 − (−1)) / (1 − 0) = 2, skąd y = 2x − 1.",
        "Krok 3: Oba równania tworzą układ z odpowiedzi D."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2023-p0-z11": {
    "taskId": "mmap-2023-p0-z11",
    "officialAnswer": "CE (C oraz E)",
    "acceptedValues": [
      "C",
      "E"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 11",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "2 pkt – wybranie dwóch odpowiedzi, z których obie są poprawne (C oraz E).",
      "1 pkt – wybranie jednej lub dwóch odpowiedzi, z których jedna jest poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zapisujemy wzór na obwód prostokąta o bokach a, b oraz zależność między dłuższym bokiem a a krótszym bokiem b.",
      "steps": [
        "Krok 1: Obwód prostokąta o bokach a i b jest równy 30, czyli 2a + 2b = 30 lub równoważnie 2(a + b) = 30.",
        "Krok 2: Ponieważ a > b oraz jeden z boków jest o 5 krótszy od drugiego, krótszy bok b spełnia równanie b = a − 5, co jest równoważne zależności a − b = 5.",
        "Krok 3: Oba warunki spełniają dokładnie układy równań oznaczone literami C oraz E."
      ],
      "pointsBreakdown": "2 pkt za wskazanie obu poprawnych odpowiedzi (C oraz E); 1 pkt, gdy dokładnie jedna ze wskazanych odpowiedzi jest poprawna."
    }
  },
  "mmap-2023-p0-z12-1": {
    "taskId": "mmap-2023-p0-z12-1",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 12",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Odczytujemy z wykresu rzut funkcji na oś Ox, sprawdzając domknięcie i otwarcie końców poszczególnych fragmentów.",
      "steps": [
        "Krok 1: Pierwszy fragment wykresu jest określony dla x ∈ [−6, −3) (kropka zamalowana nad −6, kółko otwarte nad −3).",
        "Krok 2: Drugi fragment wykresu jest określony dla x ∈ [−3, 1] (obie kropki zamalowane), a trzeci dla x ∈ (1, 5] (kółko otwarte nad 1, kropka zamalowana nad 5).",
        "Krok 3: Suma tych zbiorów to [−6, −3) ∪ [−3, 1] ∪ (1, 5] = [−6, 5] (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2023-p0-z12-2": {
    "taskId": "mmap-2023-p0-z12-2",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 12",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Analizujemy wartości funkcji f dla argumentów z przedziału domkniętego [−4, 1].",
      "steps": [
        "Krok 1: Dla x ∈ [−4, −3) funkcja jest stała i przyjmuje wartość 2.",
        "Krok 2: Dla x ∈ [−3, 1] funkcja rośnie od f(−3) = −3 do f(1) = 1 (punkt (1, 5) jest otwarty, więc nie należy do wykresu).",
        "Krok 3: Największą wartością osiąganą przez funkcję w przedziale [−4, 1] jest zatem 2 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2023-p0-z12-3": {
    "taskId": "mmap-2023-p0-z12-3",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 13",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Szukamy przedziału, na którym wykres funkcji opada w miarę wzrostu argumentu x.",
      "steps": [
        "Krok 1: W przedziałach [−6, −3) oraz (1, 2] funkcja jest stała (odcinki poziome), a w przedziale [−3, 1] jest rosnąca.",
        "Krok 2: W przedziale [2, 5] wykres opada od punktu (2, 5) do punktu (5, 3) — funkcja jest więc malejąca w zbiorze [2, 5] (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2023-p0-z13": {
    "taskId": "mmap-2023-p0-z13",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 13",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Określamy znak współczynnika kierunkowego a na podstawie monotoniczności oraz znak wyrazu wolnego b na podstawie punktu przecięcia z osią Oy.",
      "steps": [
        "Krok 1: Wykres funkcji liniowej opada od lewej do prawej (funkcja jest malejąca), więc współczynnik kierunkowy spełnia warunek a < 0.",
        "Krok 2: Prosta przecina oś Oy powyżej początku układu współrzędnych (między 0 a 1), więc punkt przecięcia (0, b) ma drugą współrzędną dodatnią: b > 0.",
        "Krok 3: Zatem a < 0 i b > 0 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2023-p0-z14": {
    "taskId": "mmap-2023-p0-z14",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 14",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Korzystamy z osi symetrii paraboli: pierwsza współrzędna wierzchołka p jest średnią arytmetyczną obu miejsc zerowych.",
      "steps": [
        "Krok 1: Dla funkcji kwadratowej o miejscach zerowych x₁ i x₂ pierwsza współrzędna wierzchołka wynosi p = (x₁ + x₂) / 2.",
        "Krok 2: Podstawiamy x₁ = −5 oraz p = 3: 3 = (−5 + x₂) / 2.",
        "Krok 3: Mnożymy przez 2: 6 = −5 + x₂ ⇒ x₂ = 11 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2023-p0-z15": {
    "taskId": "mmap-2023-p0-z15",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 14",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Podstawiamy n = 4 do wzoru ogólnego ciągu (aₙ).",
      "steps": [
        "Krok 1: Podstawiamy n = 4 do wzoru aₙ = 2ⁿ · (n + 1): a₄ = 2⁴ · (4 + 1).",
        "Krok 2: Obliczamy potęgę oraz sumę w nawiasie: a₄ = 16 · 5 = 80 (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2023-p0-z16": {
    "taskId": "mmap-2023-p0-z16",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 15",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy iloraz ciągu geometrycznego lub korzystamy z własności trzech kolejnych wyrazów: a₂² = a₁ · a₃.",
      "steps": [
        "Krok 1: Obliczamy iloraz ciągu geometrycznego (27, 9, a − 1): q = 9 / 27 = 1/3.",
        "Krok 2: Trzeci wyraz jest równy a − 1 = 9 · (1/3) = 3 (albo z zależności 9² = 27 · (a − 1) ⇒ 81 = 27(a − 1) ⇒ a − 1 = 3).",
        "Krok 3: Zatem a = 4 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2023-p0-z17": {
    "taskId": "mmap-2023-p0-z17",
    "officialAnswer": "750 zł",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 15–18",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i obliczenie pierwszej raty: 750 zł.",
      "1 pkt – zastosowanie wzoru na sumę n początkowych wyrazów ciągu arytmetycznego i zapisanie równania z niewiadomą a₁: ((2a₁ + 17 · (−30)) / 2) · 18 = 8910 (lub dla ciągu od końca o r = 30 z oznaczeniem a₁ jako ostatniej raty) ALBO zapisanie równania sumy 18 wyrazów ALBO zapisanie zależności a₁ + a₁₈ = 8910 : 9 lub a₁₈ = a₁ − 17 · 30 ALBO zapisanie co najmniej pierwszego i ostatniego wyrazu ciągu ALBO zapisanie układu np. (a₉ + a₁₀)/2 = 495 i a₁₀ = a₉ − 30 ALBO podanie samego wyniku 750 zł.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. pomylenie ciągu arytmetycznego z geometrycznym albo uznanie 8910 za wyraz ciągu), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 16 zasad oceniania).",
      "steps": [
        "Krok 1: Kolejne raty tworzą ciąg arytmetyczny, w którym suma S₁₈ = 8910 oraz różnica r = −30.",
        "Krok 2: Korzystamy ze wzoru na sumę n początkowych wyrazów ciągu arytmetycznego: ((2a₁ + 17 · (−30)) / 2) · 18 = 8910.",
        "Krok 3: Przekształcamy równanie równoważnie: 9(2a₁ − 510) = 8910 ⇒ 2a₁ − 510 = 990.",
        "Krok 4: Stąd 2a₁ = 1500, czyli a₁ = 750. Pierwsza rata była równa 750 zł."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE (akceptowane także Sposoby II–VI)."
    }
  },
  "mmap-2023-p0-z18": {
    "taskId": "mmap-2023-p0-z18",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 19",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Stosujemy definicję tangensa dowolnego kąta w układzie współrzędnych: tg α = y / x dla punktu P = (x, y) na końcowym ramieniu kąta.",
      "steps": [
        "Krok 1: Punkt P = (−3, 1) leży na drugim ramieniu kąta α, więc x = −3 oraz y = 1.",
        "Krok 2: Ze wzoru tg α = y / x otrzymujemy tg α = 1 / (−3) = −1/3 (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2023-p0-z19": {
    "taskId": "mmap-2023-p0-z19",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 19",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyłączamy sin² α przed nawias i korzystamy z jedynki trygonometrycznej sin² α + cos² α = 1.",
      "steps": [
        "Krok 1: Wyłączamy wspólny czynnik sin² α przed nawias: sin⁴ α + sin² α · cos² α = sin² α · (sin² α + cos² α).",
        "Krok 2: Z jedynki trygonometrycznej mamy sin² α + cos² α = 1.",
        "Krok 3: Stąd otrzymujemy sin² α · 1 = sin² α (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2023-p0-z20": {
    "taskId": "mmap-2023-p0-z20",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 20",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Porównujemy dwa wzory na pole rombu: P = a² · sin α oraz P = (d₁ · d₂) / 2.",
      "steps": [
        "Krok 1: Kąt rozwarty rombu ma miarę 150°, więc kąt ostry ma miarę 180° − 150° = 30°.",
        "Krok 2: Pole rombu wynosi P = a² · sin 30° = (6√2)² · 1/2 = 72 · 1/2 = 36.",
        "Krok 3: Z drugiej strony P = (d₁ · d₂) / 2 = 36, skąd iloczyn długości przekątnych wynosi d₁ · d₂ = 2 · 36 = 72 (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2023-p0-z21": {
    "taskId": "mmap-2023-p0-z21",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 20",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy kąt środkowy AOC w trójkącie równoramiennym AOC, a następnie korzystamy z twierdzenia o kącie wpisanym i środkowym.",
      "steps": [
        "Krok 1: Odcinki OA i OC są promieniami okręgu (|OA| = |OC|), więc trójkąt AOC jest równoramienny o kątach przy podstawie AC równych |∡OAC| = |∡OCA| = 70°.",
        "Krok 2: Miara kąta środkowego AOC wynosi |∡AOC| = 180° − 70° − 70° = 40°.",
        "Krok 3: Kąt wpisany ABC i kąt środkowy AOC są oparte na tym samym łuku AC, więc |∡ABC| = 1/2 · |∡AOC| = 1/2 · 40° = 20° (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2023-p0-z22": {
    "taskId": "mmap-2023-p0-z22",
    "officialAnswer": "P₂ = 120",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 21–23",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "2 pkt – poprawna metoda i obliczenie pola trójkąta T₂: P₂ = 120.",
      "1 pkt – wykorzystanie podobieństwa trójkątów i zapisanie układu równań/równania pozwalającego obliczyć przyprostokątne T₂ (np. a₂/b₂ = 12/5 i a₂² + b₂² = 26² lub (12x)² + (5x)² = 26²) ALBO zapisanie stosunku pól P₁/P₂ = (|BC|/26)² wraz z |BC| = 13 ALBO obliczenie skali podobieństwa k = 2 (lub 1/2) ALBO obliczenie przyprostokątnych T₂: 10 i 24 ALBO obliczenie c₁ = 13 i zapisanie proporcji 13/12 = 26/a₂ i 13/5 = 26/b₂.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób III, str. 23 zasad oceniania).",
      "steps": [
        "Krok 1: Z twierdzenia Pitagorasa dla trójkąta prostokątnego T₁ o przyprostokątnych 5 i 12 obliczamy długość jego przeciwprostokątnej c₁: c₁² = 5² + 12² = 25 + 144 = 169 ⇒ c₁ = 13.",
        "Krok 2: Ponieważ trójkąty T₁ i T₂ są podobne, a przeciwprostokątna T₂ ma długość 26, skala podobieństwa trójkąta T₂ do T₁ wynosi k = 26 / 13 = 2.",
        "Krok 3: Pole trójkąta T₁ wynosi P₁ = 1/2 · 5 · 12 = 30.",
        "Krok 4: Stosunek pól figur podobnych jest równy kwadratowi skali podobieństwa, więc P₂ = k² · P₁ = 2² · 30 = 4 · 30 = 120."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE (akceptowane także Sposoby I i II)."
    }
  },
  "mmap-2023-p0-z23": {
    "taskId": "mmap-2023-p0-z23",
    "officialAnswer": "A2",
    "acceptedValues": [
      "A",
      "2"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 24",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A2).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Sprawdzamy warunek prostopadłości prostych (a_k · a_l = −1) oraz rozwiązujemy układ równań, aby wyznaczyć punkt przecięcia P.",
      "steps": [
        "Krok 1: Iloczyn współczynników kierunkowych prostych k oraz l wynosi a_k · a_l = (2/3) · (−3/2) = −1, zatem proste są prostopadłe (odpowiedź A).",
        "Krok 2: Przyrównujemy prawe strony równań, aby wyznaczyć pierwszą współrzędną punktu przecięcia: 2/3 x = −3/2 x + 13.",
        "Krok 3: Mnożymy przez 6: 4x = −9x + 78 ⇒ 13x = 78 ⇒ x = 6. Podstawiamy do równania prostej k: y = 2/3 · 6 = 4, więc P = (6, 4) (odpowiedź 2)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (A oraz 2)."
    }
  },
  "mmap-2023-p0-z24": {
    "taskId": "mmap-2023-p0-z24",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 24",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Proste równoległe mają równe współczynniki kierunkowe a, a wyraz wolny b wyznaczamy z warunku przynależności punktu P.",
      "steps": [
        "Krok 1: Prosta y = ax + b jest równoległa do prostej k: y = −1/3 x + 2, więc ma ten sam współczynnik kierunkowy: a = −1/3.",
        "Krok 2: Prosta przechodzi przez punkt P = (3, 5), więc podstawiamy x = 3 i y = 5 do równania y = −1/3 x + b: 5 = (−1/3) · 3 + b.",
        "Krok 3: Otrzymujemy 5 = −1 + b ⇒ b = 6, czyli a = −1/3 i b = 6 (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2023-p0-z25": {
    "taskId": "mmap-2023-p0-z25",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 25",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy długość przekątnej kwadratowej podstawy, a następnie z definicji cosinusa kąta ostrego obliczamy przekątną graniastosłupa.",
      "steps": [
        "Krok 1: Podstawą graniastosłupa prawidłowego czworokątnego jest kwadrat o boku a = 15, więc jego przekątna ma długość d_p = 15√2.",
        "Krok 2: Przekątna d_p podstawy, wysokość graniastosłupa H oraz przekątna graniastosłupa D tworzą trójkąt prostokątny o kącie α przy podstawie, zatem cos α = d_p / D.",
        "Krok 3: Podstawiamy dane: √2 / 3 = (15√2) / D ⇒ D = 15 · 3 = 45 (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2023-p0-z26": {
    "taskId": "mmap-2023-p0-z26",
    "officialAnswer": "V = 108 oraz P_c = 108 + 72√3",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 25–27",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "4 pkt – poprawna metoda obliczenia objętości i pola powierzchni całkowitej ostrosłupa oraz poprawne wyniki: V = 108 i P_c = 108 + 72√3.",
      "3 pkt – obliczenie objętości ostrosłupa V = 108 ALBO obliczenie pola powierzchni całkowitej P_c = 108 + 72√3 oraz wysokości ostrosłupa H = 3.",
      "2 pkt – obliczenie/zapisanie długości krawędzi podstawy a = 6√3 oraz obliczenie wysokości ostrosłupa H = 3 ALBO obliczenie pola powierzchni całkowitej P_c = 108 + 72√3.",
      "1 pkt – obliczenie/zapisanie długości krawędzi podstawy a = 6√3 ALBO obliczenie wysokości ostrosłupa H = 3.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. przyjęcie ściany bocznej lub przekroju za trójkąt równoboczny bez uzyskania 1 pkt za H), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 26–27 zasad oceniania).",
      "steps": [
        "Krok 1: Niech a > 0 oznacza długość krawędzi podstawy, H > 0 wysokość ostrosłupa, O środek podstawy (przecięcie przekątnych kwadratu), a E spodek wysokości ściany bocznej SE (|SE| = 6). Ponieważ O jest środkiem kwadratu, |OE| = 1/2 a.",
        "Krok 2: W trójkącie prostokątnym SOE mamy sin 30° = |SO| / |SE| = H / 6, skąd H = 6 · sin 30° = 6 · 1/2 = 3.",
        "Krok 3: Ponadto cos 30° = |OE| / |SE| = (1/2 a) / 6 = a / 12, skąd a = 12 · cos 30° = 12 · (√3 / 2) = 6√3.",
        "Krok 4: Obliczamy objętość ostrosłupa: V = 1/3 · P_p · H = 1/3 · (6√3)² · 3 = 108.",
        "Krok 5: Obliczamy pole powierzchni całkowitej: P_c = a² + 4 · (1/2 · a · h) = (6√3)² + 4 · 1/2 · 6√3 · 6 = 108 + 72√3."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE."
    }
  },
  "mmap-2023-p0-z27": {
    "taskId": "mmap-2023-p0-z27",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 27",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyrażamy liczbę wierzchołków W i krawędzi K ostrosłupa przez liczbę n boków podstawy.",
      "steps": [
        "Krok 1: Jeśli podstawą ostrosłupa jest n-kąt (n ≥ 3), to ostrosłup ma W = n + 1 wierzchołków (n w podstawie i 1 wierzchołek górny) oraz K = 2n krawędzi (n w podstawie i n bocznych).",
        "Krok 2: Układamy równanie z warunku zadania: (n + 1) / (2n) = 3 / 5.",
        "Krok 3: Mnożymy na krzyż: 5(n + 1) = 6n ⇒ 5n + 5 = 6n ⇒ n = 5. Podstawą jest pięciokąt foremny (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2023-p0-z28": {
    "taskId": "mmap-2023-p0-z28",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 28",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Stosujemy regułę mnożenia dla kolejnych pięciu pozycji cyfr liczby pięciocyfrowej.",
      "steps": [
        "Krok 1: Liczba pięciocyfrowa nie może zaczynać się od cyfry 0, więc pierwszą cyfrę możemy wybrać na 2 sposoby (5 albo 7).",
        "Krok 2: Na każdej z pozostałych czterech pozycji może stać dowolna z 3 cyfr (0, 5 lub 7), ponieważ cyfry mogą się powtarzać.",
        "Krok 3: Z reguły mnożenia wszystkich takich liczb jest 2 · 3 · 3 · 3 · 3 = 2 · 3⁴ (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2023-p0-z29-1": {
    "taskId": "mmap-2023-p0-z29-1",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 28",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C) dla podpunktu 29.1. (w całym zadaniu 29.: 2 pkt – wybranie dwóch poprawnych odpowiedzi, 1 pkt – wybranie jednej poprawnej odpowiedzi, 0 pkt – odpowiedź niepoprawna albo brak odpowiedzi)."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Porządkujemy 16 cen z diagramu rosnąco i obliczamy średnią arytmetyczną dwóch wyrazów środkowych (8. i 9.).",
      "steps": [
        "Krok 1: Z diagramu odczytujemy liczbę sklepów dla kolejnych cen: 5,05 zł (2), 5,60 zł (4), 5,70 zł (2), 6,00 zł (5), 6,30 zł (3) — łącznie 16 sklepów.",
        "Krok 2: Ponieważ liczba danych jest parzysta (16), mediana jest średnią arytmetyczną 8. i 9. ceny w uporządkowanym rosnąco zestawie.",
        "Krok 3: Pierwsze 2 + 4 + 2 = 8 cen kończy się na 5,70 zł (8. cena to 5,70 zł), a 9. cena należy do grupy 6,00 zł.",
        "Krok 4: Zatem mediana wynosi (5,70 + 6,00) / 2 = 5,85 zł (odpowiedź C)."
      ],
      "pointsBreakdown": "Podpunkt 29.1. z zadania 29. (1 pkt za wskazanie C)."
    }
  },
  "mmap-2023-p0-z29-2": {
    "taskId": "mmap-2023-p0-z29-2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 28",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A) dla podpunktu 29.2. (w całym zadaniu 29.: 2 pkt – wybranie dwóch poprawnych odpowiedzi, 1 pkt – wybranie jednej poprawnej odpowiedzi, 0 pkt – odpowiedź niepoprawna albo brak odpowiedzi)."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Obliczamy sumę cen ze wszystkich 16 sklepów i dzielimy przez 16.",
      "steps": [
        "Krok 1: Obliczamy sumę wszystkich cen (średnia ważona): 2 · 5,05 + 4 · 5,60 + 2 · 5,70 + 5 · 6,00 + 3 · 6,30 = 10,10 + 22,40 + 11,40 + 30,00 + 18,90 = 92,80 zł.",
        "Krok 2: Dzielimy sumę przez liczbę sklepów: 92,80 / 16 = 5,80 zł (odpowiedź A)."
      ],
      "pointsBreakdown": "Podpunkt 29.2. z zadania 29. (1 pkt za wskazanie A)."
    }
  },
  "mmap-2023-p0-z30": {
    "taskId": "mmap-2023-p0-z30",
    "officialAnswer": "P(A) = 6/64 = 3/32",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 29–31",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody obliczenia prawdopodobieństwa zdarzenia A i uzyskanie poprawnego wyniku: P(A) = 6/64 (lub 3/32).",
      "1 pkt – wypisanie wszystkich zdarzeń elementarnych lub podanie |Ω| = 8 · 8 (bądź tabela 64-polowa lub pełne drzewo stochastyczne) ALBO wypisanie/zaznaczenie wszystkich 6 zdarzeń sprzyjających bez błędnych par: (3, 5), (5, 3), (6, 5), (5, 6), (5, 9), (9, 5) ALBO podanie |A| = 6 bez błędnej metody ALBO fragment drzewa z gałęziami sprzyjającymi i prawdopodobieństwem 1/8 na każdym etapie ALBO podanie prawdopodobieństwa zdarzenia elementarnego 1/64 ALBO zapisanie samego wyniku P(A) = 6/64.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (lub zapisano tylko liczby 6 lub 64 bez wyjaśnienia ich znaczenia), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób III, str. 31 zasad oceniania).",
      "steps": [
        "Krok 1: Zbiór wszystkich zdarzeń elementarnych Ω to zbiór uporządkowanych par liczb ze zbioru 8-elementowego {2, 3, 4, 5, 6, 7, 8, 9} (losowanie ze zwracaniem), zatem |Ω| = 8 · 8 = 64.",
        "Krok 2: Wielokrotności liczby 15, które mogą być iloczynami dwóch liczb z podanego zbioru (maksymalny iloczyn to 9 · 9 = 81), to 15, 30, 45 (liczby 60 i 75 nie dają się zapisać jako iloczyn dwóch elementów zbioru).",
        "Krok 3: Wypisujemy wszystkie pary sprzyjające zdarzeniu A: dla 15: (3, 5), (5, 3); dla 30: (6, 5), (5, 6); dla 45: (9, 5), (5, 9). Zatem |A| = 6.",
        "Krok 4: Prawdopodobieństwo zdarzenia A jest równe P(A) = |A| / |Ω| = 6 / 64 = 3 / 32."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE (akceptowane także Sposoby I i II: tabela i drzewo)."
    }
  },
  "mmap-2023-p0-z31-1": {
    "taskId": "mmap-2023-p0-z31-1",
    "officialAnswer": "FP (s1: F, s2: P)",
    "acceptedValues": [
      "FP"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 31",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (FP).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Interpretujemy znaczenie wartości funkcji L(n) dla n = 30 oraz obliczamy L(3).",
      "steps": [
        "Krok 1: Z treści zadania funkcja L(n) opisuje liczbę klientów obsłużonych n-tego dnia (a nie sumę ze wszystkich n dni), więc L(30) to liczba klientów obsłużonych trzydziestego dnia, a nie łączna liczba klientów z 30 dni — pierwsze stwierdzenie jest fałszywe (F).",
        "Krok 2: Obliczamy wartość dla trzeciego dnia (n = 3): L(3) = −3² + 22 · 3 + 279 = −9 + 66 + 279 = 336 — drugie stwierdzenie jest prawdziwe (P)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (FP)."
    }
  },
  "mmap-2023-p0-z31-2": {
    "taskId": "mmap-2023-p0-z31-2",
    "officialAnswer": "11. dnia; 400 klientów",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2023, Wersja A), str. 32–34",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "2 pkt – poprawna metoda rozwiązania zadania oraz poprawne wyniki: 11 i 400.",
      "1 pkt – wyznaczenie postaci kanonicznej funkcji L: L(n) = −(n − 11)² + 400 ALBO obliczenie tylko numeru dnia (11) lub tylko największej liczby klientów (400) ALBO obliczenie p = (k₁ + k₂) / 2 = 11 z własności L(k₁) = L(k₂).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I / Sposób II, str. 32–33 zasad oceniania).",
      "steps": [
        "Krok 1: Wykresem funkcji L(n) = −n² + 22n + 279, gdzie n ∈ {1, 2, …, 30}, jest zbiór punktów leżących na paraboli o ramionach skierowanych w dół (współczynnik przy n² jest ujemny: a = −1 < 0).",
        "Krok 2: Sprowadzamy wzór funkcji do postaci kanonicznej (lub obliczamy współrzędne wierzchołka W = (p, q)): L(n) = −(n² − 22n) + 279 = −[(n − 11)² − 121] + 279 = −(n − 11)² + 400 (oraz p = −22 / (2 · (−1)) = 11).",
        "Krok 3: Argument p = 11 należy do dziedziny {1, 2, …, 30}, więc wierzchołek W = (11, 400) wyznacza największą wartość funkcji.",
        "Krok 4: Największą liczbę klientów obsłużono jedenastego dnia analizowanego okresu i było to 400 osób."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE (akceptowane także Sposób III oraz rachunek różniczkowy)."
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
