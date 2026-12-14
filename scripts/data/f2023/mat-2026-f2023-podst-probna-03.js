(function (global) {
  'use strict';

  // Zweryfikowany arkusz: mat-2026-f2023-podst-probna-03
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mmap-2026-p0-03-z1",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "1",
    "orderIndex": 1,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Liczby x oraz y są całkowite i dodatnie. W wyniku dzielenia liczby x przez liczbę y otrzymano iloraz 20 i resztę 26. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba x / y jest równa",
    "options": [
      {
        "key": "A",
        "label": "26 + 20/x"
      },
      {
        "key": "B",
        "label": "26 + 20/y"
      },
      {
        "key": "C",
        "label": "20 + 26/x"
      },
      {
        "key": "D",
        "label": "20 + 26/y"
      }
    ],
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z2",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "2",
    "orderIndex": 2,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba (∛50 · ∛(−15)) / (∛2 · ∛3) jest równa",
    "options": [
      {
        "key": "A",
        "label": "5"
      },
      {
        "key": "B",
        "label": "(−5)"
      },
      {
        "key": "C",
        "label": "5∛5"
      },
      {
        "key": "D",
        "label": "(−5∛5)"
      }
    ],
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z3",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "3",
    "orderIndex": 3,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba (3¹⁰ · 9²⁰) / 27¹⁵ jest równa",
    "options": [
      {
        "key": "A",
        "label": "1"
      },
      {
        "key": "B",
        "label": "3⁵"
      },
      {
        "key": "C",
        "label": "3¹⁵"
      },
      {
        "key": "D",
        "label": "3⁴⁵"
      }
    ],
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z4",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "4",
    "orderIndex": 4,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba log₈(⁵√2) jest równa",
    "options": [
      {
        "key": "A",
        "label": "1/15"
      },
      {
        "key": "B",
        "label": "(−15)"
      },
      {
        "key": "C",
        "label": "3/5"
      },
      {
        "key": "D",
        "label": "5/3"
      }
    ],
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z5",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "5",
    "orderIndex": 5,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Wykaż, że liczba 2501⁴ − 2499⁴ jest podzielna przez 10 000.",
    "mathExpression": "2501⁴ − 2499⁴",
    "placeholder": "Zapisz przekształcenia ze wzoru na różnicę kwadratów oraz uzasadnienie podzielności przez 10 000...",
    "pdfPage": 6,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z6",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "6",
    "orderIndex": 6,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych. Dla każdej liczby rzeczywistej x różnej od (−10) oraz różnej od 0 wartość wyrażenia jest równa wartości wyrażenia",
    "mathExpression": "((x² + 20x + 100) / x³) · (x² / (x + 10))",
    "options": [
      {
        "key": "A",
        "label": "20x + 10"
      },
      {
        "key": "B",
        "label": "1 / x"
      },
      {
        "key": "C",
        "label": "(x + 10) / x"
      },
      {
        "key": "D",
        "label": "(x² + 30) / x"
      }
    ],
    "pdfPage": 7,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z7",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "7",
    "orderIndex": 7,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Równanie 2x(x² − 3)(x² + 2x + 3) = 0 w zbiorze liczb rzeczywistych ma dokładnie",
    "options": [
      {
        "key": "A",
        "label": "jedno rozwiązanie."
      },
      {
        "key": "B",
        "label": "dwa rozwiązania."
      },
      {
        "key": "C",
        "label": "trzy rozwiązania."
      },
      {
        "key": "D",
        "label": "pięć rozwiązań."
      }
    ],
    "pdfPage": 7,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z8",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "8",
    "orderIndex": 8,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Rozwiąż nierówność. Zapisz obliczenia.",
    "mathExpression": "(x − 3)(x + 5) > 9",
    "placeholder": "Przekształć nierówność do postaci x² + 2x − 24 > 0, wyznacz miejsca zerowe i zbiór rozwiązań...",
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z9",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "9",
    "orderIndex": 9,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Rozwiązaniem układu równań jest para liczb: x = x₀, y = y₀. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "{ 20x + 20y = 1 ;  26x − 26y = 1 }",
    "statements": [
      {
        "id": "s1",
        "text": "Suma x₀ + y₀ jest liczbą dodatnią."
      },
      {
        "id": "s2",
        "text": "Iloczyn x₀ · y₀ jest liczbą dodatnią."
      }
    ],
    "pdfPage": 9,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z10",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "10",
    "orderIndex": 10,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Funkcja liniowa f jest określona wzorem f(x) = (k + 2)x + (k − 3), gdzie k jest liczbą rzeczywistą. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "f(x) = (k + 2)x + (k − 3)",
    "statements": [
      {
        "id": "s1",
        "text": "Funkcja f jest malejąca dla każdej liczby k należącej do przedziału (−∞, 2)."
      },
      {
        "id": "s2",
        "text": "W kartezjańskim układzie współrzędnych (x, y) wykres funkcji f przechodzi przez punkt (0, 1) dla k = 4."
      }
    ],
    "pdfPage": 9,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z11-1",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "11.1",
    "orderIndex": 11,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Funkcja f jest określona następująco: f(x) = x + 5 dla x ∈ [−4, −2); f(x) = x + 3 dla x ∈ [−2, 1]; f(x) = −2x + 5 dla x ∈ (1, 3]. Wykres funkcji y = f(x) przedstawiono w kartezjańskim układzie współrzędnych (x, y) na rysunku poniżej. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "f(x) = { x + 5 dla x ∈ [−4, −2);  x + 3 dla x ∈ [−2, 1];  −2x + 5 dla x ∈ (1, 3] }",
    "figureSvg": "<svg viewBox=\"0 0 280 280\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji przedziałami: od (-4, 1) do otwartego (-2, 3), od (-2, 1) do (1, 4) oraz od otwartego (1, 3) do (3, -1)\"><line x1=\"30\" y1=\"52\" x2=\"250\" y2=\"52\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"74\" x2=\"250\" y2=\"74\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"96\" x2=\"250\" y2=\"96\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"118\" x2=\"250\" y2=\"118\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"162\" x2=\"250\" y2=\"162\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"184\" x2=\"250\" y2=\"184\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"206\" x2=\"250\" y2=\"206\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"228\" x2=\"250\" y2=\"228\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"18\" y1=\"140\" x2=\"266\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"268,140 261,136 261,144\" fill=\"currentColor\"/><line x1=\"140\" y1=\"264\" x2=\"140\" y2=\"14\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,12 136,19 144,19\" fill=\"currentColor\"/><line x1=\"52\" y1=\"118\" x2=\"96\" y2=\"74\" stroke=\"currentColor\" stroke-width=\"2.2\"/><line x1=\"96\" y1=\"118\" x2=\"162\" y2=\"52\" stroke=\"currentColor\" stroke-width=\"2.2\"/><line x1=\"162\" y1=\"74\" x2=\"206\" y2=\"162\" stroke=\"currentColor\" stroke-width=\"2.2\"/><circle cx=\"52\" cy=\"118\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"96\" cy=\"74\" r=\"3.5\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"96\" cy=\"118\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"162\" cy=\"52\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"162\" cy=\"74\" r=\"3.5\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"206\" cy=\"162\" r=\"3.5\" fill=\"currentColor\"/><text x=\"46\" y=\"153\" font-size=\"10\" fill=\"currentColor\">−4</text><text x=\"68\" y=\"153\" font-size=\"10\" fill=\"currentColor\">−3</text><text x=\"90\" y=\"153\" font-size=\"10\" fill=\"currentColor\">−2</text><text x=\"112\" y=\"153\" font-size=\"10\" fill=\"currentColor\">−1</text><text x=\"130\" y=\"153\" font-size=\"10\" fill=\"currentColor\">0</text><text x=\"159\" y=\"153\" font-size=\"10\" fill=\"currentColor\">1</text><text x=\"181\" y=\"153\" font-size=\"10\" fill=\"currentColor\">2</text><text x=\"203\" y=\"133\" font-size=\"10\" fill=\"currentColor\">3</text><text x=\"225\" y=\"153\" font-size=\"10\" fill=\"currentColor\">4</text><text x=\"134\" y=\"121\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"134\" y=\"99\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"134\" y=\"77\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"134\" y=\"55\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">4</text><text x=\"134\" y=\"165\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">−1</text><text x=\"134\" y=\"187\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">−2</text><text x=\"134\" y=\"209\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">−3</text><text x=\"134\" y=\"231\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">−4</text><text x=\"262\" y=\"154\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"146\" y=\"22\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"55\" y=\"52\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "statements": [
      {
        "id": "s1",
        "text": "Funkcja f jest rosnąca w przedziale [−4, −2]."
      },
      {
        "id": "s2",
        "text": "Funkcja f jest malejąca w przedziale [1, 3]."
      }
    ],
    "pdfPage": 10,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0-03-z11-2",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "11.2",
    "orderIndex": 12,
    "type": "numeric",
    "maxPoints": 2,
    "prompt": "Funkcja f jest określona następująco: f(x) = x + 5 dla x ∈ [−4, −2); f(x) = x + 3 dla x ∈ [−2, 1]; f(x) = −2x + 5 dla x ∈ (1, 3] (zobacz wykres). Uzupełnij zdania. Wpisz odpowiednie liczby w wykropkowanych miejscach, aby zdania były prawdziwe.",
    "mathExpression": "f(x) = { x + 5 dla x ∈ [−4, −2);  x + 3 dla x ∈ [−2, 1];  −2x + 5 dla x ∈ (1, 3] }",
    "figureSvg": "<svg viewBox=\"0 0 280 280\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji przedziałami: od (-4, 1) do otwartego (-2, 3), od (-2, 1) do (1, 4) oraz od otwartego (1, 3) do (3, -1)\"><line x1=\"30\" y1=\"52\" x2=\"250\" y2=\"52\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"74\" x2=\"250\" y2=\"74\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"96\" x2=\"250\" y2=\"96\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"118\" x2=\"250\" y2=\"118\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"162\" x2=\"250\" y2=\"162\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"184\" x2=\"250\" y2=\"184\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"206\" x2=\"250\" y2=\"206\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"228\" x2=\"250\" y2=\"228\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"18\" y1=\"140\" x2=\"266\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"268,140 261,136 261,144\" fill=\"currentColor\"/><line x1=\"140\" y1=\"264\" x2=\"140\" y2=\"14\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,12 136,19 144,19\" fill=\"currentColor\"/><line x1=\"52\" y1=\"118\" x2=\"96\" y2=\"74\" stroke=\"currentColor\" stroke-width=\"2.2\"/><line x1=\"96\" y1=\"118\" x2=\"162\" y2=\"52\" stroke=\"currentColor\" stroke-width=\"2.2\"/><line x1=\"162\" y1=\"74\" x2=\"206\" y2=\"162\" stroke=\"currentColor\" stroke-width=\"2.2\"/><circle cx=\"52\" cy=\"118\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"96\" cy=\"74\" r=\"3.5\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"96\" cy=\"118\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"162\" cy=\"52\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"162\" cy=\"74\" r=\"3.5\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"206\" cy=\"162\" r=\"3.5\" fill=\"currentColor\"/><text x=\"46\" y=\"153\" font-size=\"10\" fill=\"currentColor\">−4</text><text x=\"68\" y=\"153\" font-size=\"10\" fill=\"currentColor\">−3</text><text x=\"90\" y=\"153\" font-size=\"10\" fill=\"currentColor\">−2</text><text x=\"112\" y=\"153\" font-size=\"10\" fill=\"currentColor\">−1</text><text x=\"130\" y=\"153\" font-size=\"10\" fill=\"currentColor\">0</text><text x=\"159\" y=\"153\" font-size=\"10\" fill=\"currentColor\">1</text><text x=\"181\" y=\"153\" font-size=\"10\" fill=\"currentColor\">2</text><text x=\"203\" y=\"133\" font-size=\"10\" fill=\"currentColor\">3</text><text x=\"225\" y=\"153\" font-size=\"10\" fill=\"currentColor\">4</text><text x=\"134\" y=\"121\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"134\" y=\"99\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"134\" y=\"77\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"134\" y=\"55\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">4</text><text x=\"134\" y=\"165\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">−1</text><text x=\"134\" y=\"187\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">−2</text><text x=\"134\" y=\"209\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">−3</text><text x=\"134\" y=\"231\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">−4</text><text x=\"262\" y=\"154\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"146\" y=\"22\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"55\" y=\"52\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "subItems": [
      {
        "id": "n1",
        "label": "1. Największa wartość funkcji f jest równa:",
        "placeholder": "Wpisz liczbę..."
      },
      {
        "id": "n2",
        "label": "2. Równanie f(x) = √5 ma … rozwiązania (wpisz liczbę):",
        "placeholder": "Wpisz liczbę..."
      }
    ],
    "pdfPage": 11,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0-03-z11-3",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "11.3",
    "orderIndex": 13,
    "type": "text",
    "maxPoints": 2,
    "prompt": "Funkcja f jest określona następująco: f(x) = x + 5 dla x ∈ [−4, −2); f(x) = x + 3 dla x ∈ [−2, 1]; f(x) = −2x + 5 dla x ∈ (1, 3] (zobacz wykres). Uzupełnij zdania. Wpisz odpowiednie przedziały w wykropkowanych miejscach, aby zdania były prawdziwe.",
    "mathExpression": "f(x) = { x + 5 dla x ∈ [−4, −2);  x + 3 dla x ∈ [−2, 1];  −2x + 5 dla x ∈ (1, 3] }",
    "figureSvg": "<svg viewBox=\"0 0 280 280\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji przedziałami: od (-4, 1) do otwartego (-2, 3), od (-2, 1) do (1, 4) oraz od otwartego (1, 3) do (3, -1)\"><line x1=\"30\" y1=\"52\" x2=\"250\" y2=\"52\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"74\" x2=\"250\" y2=\"74\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"96\" x2=\"250\" y2=\"96\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"118\" x2=\"250\" y2=\"118\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"162\" x2=\"250\" y2=\"162\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"184\" x2=\"250\" y2=\"184\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"206\" x2=\"250\" y2=\"206\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"228\" x2=\"250\" y2=\"228\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"18\" y1=\"140\" x2=\"266\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"268,140 261,136 261,144\" fill=\"currentColor\"/><line x1=\"140\" y1=\"264\" x2=\"140\" y2=\"14\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,12 136,19 144,19\" fill=\"currentColor\"/><line x1=\"52\" y1=\"118\" x2=\"96\" y2=\"74\" stroke=\"currentColor\" stroke-width=\"2.2\"/><line x1=\"96\" y1=\"118\" x2=\"162\" y2=\"52\" stroke=\"currentColor\" stroke-width=\"2.2\"/><line x1=\"162\" y1=\"74\" x2=\"206\" y2=\"162\" stroke=\"currentColor\" stroke-width=\"2.2\"/><circle cx=\"52\" cy=\"118\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"96\" cy=\"74\" r=\"3.5\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"96\" cy=\"118\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"162\" cy=\"52\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"162\" cy=\"74\" r=\"3.5\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"206\" cy=\"162\" r=\"3.5\" fill=\"currentColor\"/><text x=\"46\" y=\"153\" font-size=\"10\" fill=\"currentColor\">−4</text><text x=\"68\" y=\"153\" font-size=\"10\" fill=\"currentColor\">−3</text><text x=\"90\" y=\"153\" font-size=\"10\" fill=\"currentColor\">−2</text><text x=\"112\" y=\"153\" font-size=\"10\" fill=\"currentColor\">−1</text><text x=\"130\" y=\"153\" font-size=\"10\" fill=\"currentColor\">0</text><text x=\"159\" y=\"153\" font-size=\"10\" fill=\"currentColor\">1</text><text x=\"181\" y=\"153\" font-size=\"10\" fill=\"currentColor\">2</text><text x=\"203\" y=\"133\" font-size=\"10\" fill=\"currentColor\">3</text><text x=\"225\" y=\"153\" font-size=\"10\" fill=\"currentColor\">4</text><text x=\"134\" y=\"121\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"134\" y=\"99\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"134\" y=\"77\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"134\" y=\"55\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">4</text><text x=\"134\" y=\"165\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">−1</text><text x=\"134\" y=\"187\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">−2</text><text x=\"134\" y=\"209\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">−3</text><text x=\"134\" y=\"231\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\">−4</text><text x=\"262\" y=\"154\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"146\" y=\"22\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"55\" y=\"52\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "subItems": [
      {
        "id": "s1",
        "label": "1. Dziedziną funkcji f jest przedział:",
        "placeholder": "Wpisz przedział..."
      },
      {
        "id": "s2",
        "label": "2. Zbiorem wszystkich rozwiązań nierówności f(x) < 1 jest przedział:",
        "placeholder": "Wpisz przedział..."
      }
    ],
    "pdfPage": 11,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0-03-z12",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "12",
    "orderIndex": 14,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Funkcja kwadratowa f jest określona wzorem f(x) = −16x² + 40x + 11. W kartezjańskim układzie współrzędnych (x, y) wykresem funkcji f jest parabola o wierzchołku w punkcie C. Ta parabola przecina oś Ox w punktach A oraz B. Oblicz pole trójkąta ABC. Zapisz obliczenia.",
    "mathExpression": "f(x) = −16x² + 40x + 11",
    "placeholder": "Wyznacz miejsca zerowe x₁, x₂, długość podstawy |AB|, rzędną wierzchołka q oraz pole trójkąta ABC...",
    "pdfPage": 12,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z13",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "13",
    "orderIndex": 15,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Wielkości x oraz y zestawione w tabeli poniżej są odwrotnie proporcjonalne. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba a jest równa",
    "tableData": {
      "headers": [
        "x",
        "18",
        "24"
      ],
      "rows": [
        [
          "y",
          "9",
          "a"
        ]
      ]
    },
    "options": [
      {
        "key": "A",
        "label": "3"
      },
      {
        "key": "B",
        "label": "6,75"
      },
      {
        "key": "C",
        "label": "12"
      },
      {
        "key": "D",
        "label": "15"
      }
    ],
    "pdfPage": 13,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0-03-z14",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "14",
    "orderIndex": 16,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Ciąg (aₙ) jest określony wzorem aₙ = (3n + 9) / (n + 1) dla każdej liczby naturalnej n ≥ 1. Wyznacz wszystkie wartości x, dla których trzywyrazowy ciąg (a₅, 2x², 3x² + 5) jest arytmetyczny. Zapisz obliczenia.",
    "mathExpression": "aₙ = (3n + 9) / (n + 1),   (a₅,  2x²,  3x² + 5)",
    "placeholder": "Oblicz a₅, ułóż równanie z własności ciągu arytmetycznego i wyznacz wszystkie wartości x...",
    "pdfPage": 14,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z15",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "15",
    "orderIndex": 17,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Ciąg (aₙ) jest określony następująco: a₁ = 5 oraz aₙ₊₁ = aₙ + 2 dla każdej liczby naturalnej n ≥ 1. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Suma stu początkowych kolejnych wyrazów ciągu (aₙ) jest równa",
    "options": [
      {
        "key": "A",
        "label": "203"
      },
      {
        "key": "B",
        "label": "205"
      },
      {
        "key": "C",
        "label": "10 400"
      },
      {
        "key": "D",
        "label": "10 500"
      }
    ],
    "pdfPage": 15,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z16",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "16",
    "orderIndex": 18,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Ciąg geometryczny (aₙ), określony dla każdej liczby naturalnej n ≥ 1, jest malejący. Wyrazy tego ciągu spełniają warunek a₆ = 25 · a₈. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Iloraz ciągu (aₙ) jest równy",
    "options": [
      {
        "key": "A",
        "label": "1/5"
      },
      {
        "key": "B",
        "label": "(−1/5)"
      },
      {
        "key": "C",
        "label": "5"
      },
      {
        "key": "D",
        "label": "(−5)"
      }
    ],
    "pdfPage": 15,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z17",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "17",
    "orderIndex": 19,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Kąt o mierze α jest rozwarty oraz sin α = 1 / √3. Oblicz wartość wyrażenia (3 sin α) / tg α. Zapisz obliczenia.",
    "mathExpression": "sin α = 1 / √3  (α rozwarty),   (3 sin α) / tg α",
    "placeholder": "Oblicz cos α z jedynki trygonometrycznej dla kąta rozwartego i uprość wyrażenie (3 sin α) / tg α...",
    "pdfPage": 16,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z18",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "18",
    "orderIndex": 20,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest trójkąt prostokątny ABC, w którym bok BC jest przeciwprostokątną oraz |AC| = 6. Tangens kąta BCA jest równy 3/2. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Odcinek AB ma długość",
    "options": [
      {
        "key": "A",
        "label": "3"
      },
      {
        "key": "B",
        "label": "4"
      },
      {
        "key": "C",
        "label": "9"
      },
      {
        "key": "D",
        "label": "√117"
      }
    ],
    "pdfPage": 17,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z19",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "19",
    "orderIndex": 21,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "W każdym trójkącie środek okręgu wpisanego w ten trójkąt leży w punkcie przecięcia się",
    "options": [
      {
        "key": "A",
        "label": "dwusiecznych kątów tego trójkąta."
      },
      {
        "key": "B",
        "label": "symetralnych boków tego trójkąta."
      },
      {
        "key": "C",
        "label": "środkowych tego trójkąta."
      },
      {
        "key": "D",
        "label": "wysokości tego trójkąta."
      }
    ],
    "pdfPage": 17,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z20",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "20",
    "orderIndex": 22,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Punkty A, B, C oraz D leżą na okręgu o środku w punkcie O. Punkt K jest punktem przecięcia cięciwy AC i średnicy BD. Kąt COB jest prosty, a kąt AKD ma miarę 78° (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Miara kąta ostrego BDA jest równa",
    "figureSvg": "<svg viewBox=\"0 0 240 240\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Okrąg o środku O ze średnicą BD, promieniem OC prostopadłym do BD oraz cięciwą AC przecinającą BD w punkcie K pod kątem AKD równym 78 stopni\"><circle cx=\"120\" cy=\"120\" r=\"84\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"120\" y1=\"36\" x2=\"120\" y2=\"204\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"120\" y1=\"120\" x2=\"204\" y2=\"120\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"43.3\" y1=\"85.8\" x2=\"204\" y2=\"120\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"43.3\" y1=\"85.8\" x2=\"120\" y2=\"36\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path d=\"M 120,36 L 103.2,46.9 A 20,20 0 0 0 120,56 Z\" fill=\"currentColor\" fill-opacity=\"0.24\" stroke=\"currentColor\" stroke-width=\"1.1\"/><path d=\"M 120,136 L 136,136 L 136,120\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"128\" cy=\"128\" r=\"1.6\" fill=\"currentColor\"/><path d=\"M 104.4,98.8 A 16,16 0 0 1 120,86.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"120\" cy=\"120\" r=\"2.5\" fill=\"currentColor\"/><text x=\"116\" y=\"28\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"116\" y=\"220\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"28\" y=\"86\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"210\" y=\"124\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"107\" y=\"125\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">O</text><text x=\"125\" y=\"98\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">K</text><text x=\"94\" y=\"83\" font-size=\"11\" fill=\"currentColor\">78°</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "45°"
      },
      {
        "key": "B",
        "label": "51°"
      },
      {
        "key": "C",
        "label": "57°"
      },
      {
        "key": "D",
        "label": "78°"
      }
    ],
    "pdfPage": 18,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0-03-z21",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "21",
    "orderIndex": 23,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Dany jest trapez równoramienny ABCD o podstawach AB i CD, w którym |AB| = 2 · |CD|. Przekątna AC tego trapezu jest zawarta w dwusiecznej kąta DAB. Wykaż, że w tym trapezie miara kąta DAB jest równa 60°.",
    "mathExpression": "|AB| = 2 · |CD|,  |∡DAC| = |∡CAB|  ⇒  |∡DAB| = 60°",
    "placeholder": "Uzasadnij równoramienność trójkąta ACD, wyraź długości boków przez a = |CD| i wykaż, że |∡DAB| = 60°...",
    "pdfPage": 19,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z22",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "22",
    "orderIndex": 24,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Sześciokąt foremny wpisano w koło o promieniu 1 (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Pole zacieniowanej figury jest równe",
    "figureSvg": "<svg viewBox=\"0 0 220 220\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Koło o promieniu 1 z wpisanym sześciokątem foremnym i zacieniowanymi sześcioma odcinkami kołowymi na zewnątrz sześciokąta\"><path d=\"M 194,110 A 84,84 0 1 0 26,110 A 84,84 0 1 0 194,110 Z M 194,110 L 152,182.7 L 68,182.7 L 26,110 L 68,37.3 L 152,37.3 Z\" fill=\"currentColor\" fill-opacity=\"0.22\" fill-rule=\"evenodd\"/><circle cx=\"110\" cy=\"110\" r=\"84\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><polygon points=\"194,110 152,182.7 68,182.7 26,110 68,37.3 152,37.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/></svg>",
    "options": [
      {
        "key": "A",
        "label": "π − √3 / 4"
      },
      {
        "key": "B",
        "label": "π − 3√3 / 2"
      },
      {
        "key": "C",
        "label": "(π − √3) / 4"
      },
      {
        "key": "D",
        "label": "(π − 3√3) / 2"
      }
    ],
    "pdfPage": 20,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0-03-z23",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "23",
    "orderIndex": 25,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) proste k oraz l są określone równaniami k: (m − 1)x + 3y + 5 = 0 oraz l: 6x + y + 7 = 0. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Proste k oraz l są równoległe, gdy liczba m jest równa",
    "options": [
      {
        "key": "A",
        "label": "6"
      },
      {
        "key": "B",
        "label": "7"
      },
      {
        "key": "C",
        "label": "18"
      },
      {
        "key": "D",
        "label": "19"
      }
    ],
    "pdfPage": 21,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z24",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "24",
    "orderIndex": 26,
    "type": "open",
    "maxPoints": 4,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) punkty A = (−3, 0) oraz C = (5, 6) są końcami przekątnej kwadratu ABCD. Kwadrat A'B'C'D' jest obrazem kwadratu ABCD w symetrii osiowej względem osi Oy. Wyznacz równanie okręgu opisanego na kwadracie A'B'C'D'. Zapisz obliczenia.",
    "mathExpression": "A = (−3, 0),  C = (5, 6),  A'B'C'D' = S_Oy(ABCD)",
    "placeholder": "Wyznacz współrzędne A' i C', środek S' oraz promień r okręgu, a następnie zapisz równanie okręgu...",
    "pdfPage": 22,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z25",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "25",
    "orderIndex": 27,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest sześcian ABCDEFGH (zobacz rysunek). Pole trójkąta ACH jest równe 4√3. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Długość krawędzi tego sześcianu jest równa",
    "figureSvg": "<svg viewBox=\"0 0 230 220\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Sześcian ABCDEFGH z zaznaczonym zacieniowanym trójkątem ACH utworzonym przez przekątne ścian\"><polygon points=\"40,185 195,150 85,40\" fill=\"currentColor\" fill-opacity=\"0.16\" stroke=\"none\"/><rect x=\"40\" y=\"75\" width=\"110\" height=\"110\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polyline points=\"40,75 85,40 195,40 195,150 150,185\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"150\" y1=\"75\" x2=\"195\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"40\" y1=\"185\" x2=\"85\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,4\"/><line x1=\"85\" y1=\"150\" x2=\"195\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,4\"/><line x1=\"85\" y1=\"150\" x2=\"85\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,4\"/><polygon points=\"40,185 195,150 85,40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/><text x=\"32\" y=\"200\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"148\" y=\"200\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"201\" y=\"154\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"72\" y=\"147\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"26\" y=\"78\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">E</text><text x=\"155\" y=\"79\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">F</text><text x=\"198\" y=\"34\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">G</text><text x=\"81\" y=\"33\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">H</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "2"
      },
      {
        "key": "B",
        "label": "2√2"
      },
      {
        "key": "C",
        "label": "4"
      },
      {
        "key": "D",
        "label": "4√2"
      }
    ],
    "pdfPage": 24,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0-03-z26",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "26",
    "orderIndex": 28,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Dany jest ostrosłup prawidłowy czworokątny, w którym krawędź podstawy ma długość 12. Ściana boczna tego ostrosłupa tworzy z płaszczyzną podstawy kąt o mierze 30°. Oblicz objętość tego ostrosłupa. Zapisz obliczenia.",
    "mathExpression": "a = 12,  kąt nachylenia ściany bocznej do podstawy = 30°",
    "placeholder": "Wyznacz wysokość H ostrosłupa z trójkąta prostokątnego (przyprostokątna 6 i kąt 30°) oraz oblicz objętość V...",
    "pdfPage": 25,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z27",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "27",
    "orderIndex": 29,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Pole powierzchni całkowitej walca C₁ jest równe 12π, a objętość tego walca jest równa 4π. Walec C₂ jest podobny do walca C₁ w skali k = 2. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "P_c(C₁) = 12π,  V(C₁) = 4π,  k = 2",
    "statements": [
      {
        "id": "s1",
        "text": "Pole powierzchni całkowitej walca C₂ jest równe 48π."
      },
      {
        "id": "s2",
        "text": "Objętość walca C₂ jest równa 32π."
      }
    ],
    "pdfPage": 26,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z28",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "28",
    "orderIndex": 30,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Rysunek drwala składa się z sześciu obszarów ponumerowanych liczbami od 1 do 6 (zobacz rysunek). Każdy z tych obszarów należy pokolorować jednym z siedmiu kolorów w taki sposób, aby każde dwa obszary graniczące ze sobą miały różny kolor. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Wszystkich takich sposobów pokolorowania drwala jest",
    "figureSvg": "<svg viewBox=\"0 0 260 280\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Rysunek drwala złożony z sześciu obszarów ponumerowanych od 1 do 6: 1 kapelusz graniczy z 2 głową, 2 z 3 tułowiem z rękami, 3 z 4 spodniami z butami oraz z 5 trzonkiem siekiery, 5 z 6 ostrzem siekiery\"><path d=\"M 86,54 Q 130,66 174,54 Q 170,45 154,44 L 146,20 L 134,34 L 122,20 L 110,44 Q 90,45 86,54 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><ellipse cx=\"130\" cy=\"74\" rx=\"20\" ry=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path d=\"M 122,88 L 122,93 L 106,95 L 82,150 L 92,156 L 110,115 L 110,158 L 150,158 L 150,115 L 166,156 L 176,150 L 154,95 L 138,93 L 138,88 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path d=\"M 110,158 L 96,248 L 68,248 L 70,256 L 110,256 L 130,192 L 150,256 L 190,256 L 192,248 L 164,248 L 150,158 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"84,151 92,156 58,236 50,231\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"42,222 57,236 53,245 30,237\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"126\" y=\"48\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">1</text><text x=\"126\" y=\"78\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">2</text><text x=\"126\" y=\"128\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">3</text><text x=\"126\" y=\"182\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">4</text><text x=\"71\" y=\"196\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">5</text><text x=\"41\" y=\"237\" font-size=\"11\" font-weight=\"bold\" fill=\"currentColor\">6</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "7 · 6⁵"
      },
      {
        "key": "B",
        "label": "7³ · 6³"
      },
      {
        "key": "C",
        "label": "7 · 6"
      },
      {
        "key": "D",
        "label": "7 · 6 · 5 · 4 · 3 · 2"
      }
    ],
    "pdfPage": 27,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0-03-z29",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "29",
    "orderIndex": 31,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Ze zbioru wszystkich liczb naturalnych dwucyfrowych losujemy jedną liczbę. Zdarzenie A polega na tym, że wylosujemy liczbę, która jest wielokrotnością liczby 34. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Prawdopodobieństwo zdarzenia A jest równe",
    "options": [
      {
        "key": "A",
        "label": "1/89"
      },
      {
        "key": "B",
        "label": "2/89"
      },
      {
        "key": "C",
        "label": "1/90"
      },
      {
        "key": "D",
        "label": "2/90"
      }
    ],
    "pdfPage": 28,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z30",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "30",
    "orderIndex": 32,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Wykładowca akademicki, aby ustalić oceny semestralne, oblicza średnie ważone ocen otrzymanych przez studentów. Ocenom przypisano następujące wagi: ocena z kartkówki – waga 2; ocena z projektu – waga 3; ocena za aktywność – waga 4. Karolina w trakcie semestru otrzymała oceny zestawione w tabeli poniżej. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Średnia ważona ocen uzyskanych przez Karolinę jest równa",
    "tableData": {
      "headers": [
        "Kategoria",
        "Waga",
        "Oceny"
      ],
      "rows": [
        [
          "Kartkówki",
          "2",
          "4, 4, 3"
        ],
        [
          "Projekty",
          "3",
          "2, 5"
        ],
        [
          "Aktywność",
          "4",
          "5, 4"
        ]
      ]
    },
    "options": [
      {
        "key": "A",
        "label": "3,85"
      },
      {
        "key": "B",
        "label": "3,9"
      },
      {
        "key": "C",
        "label": "3,95"
      },
      {
        "key": "D",
        "label": "4"
      }
    ],
    "pdfPage": 29,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0-03-z31",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "31",
    "orderIndex": 33,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Podczas pewnego turnieju piłkarskiego rozegrano 50 meczów. Na diagramie kołowym przedstawiono informacje o liczbie goli strzelonych w tych meczach. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Mediana liczb goli strzelonych w meczach tego turnieju jest równa",
    "figureSvg": "<svg viewBox=\"0 0 400 190\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Diagram kołowy liczby goli w 50 meczach: 0 goli 8%, 1 gol 42%, 2 gole 32%, 3 gole 12%, 4 gole 6%\"><path d=\"M 95,95 L 95,20 A 75,75 0 0 1 131.1,29.3 Z\" fill=\"currentColor\" fill-opacity=\"0.14\" stroke=\"currentColor\" stroke-width=\"1.3\"/><path d=\"M 95,95 L 131.1,29.3 A 75,75 0 0 1 95,170 Z\" fill=\"currentColor\" fill-opacity=\"0.03\" stroke=\"currentColor\" stroke-width=\"1.3\"/><path d=\"M 95,95 L 95,170 A 75,75 0 0 1 27.1,63.1 Z\" fill=\"currentColor\" fill-opacity=\"0.30\" stroke=\"currentColor\" stroke-width=\"1.3\"/><path d=\"M 95,95 L 27.1,63.1 A 75,75 0 0 1 67.4,25.3 Z\" fill=\"currentColor\" fill-opacity=\"0.48\" stroke=\"currentColor\" stroke-width=\"1.3\"/><path d=\"M 95,95 L 67.4,25.3 A 75,75 0 0 1 95,20 Z\" fill=\"currentColor\" fill-opacity=\"0.68\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"102\" y=\"48\" font-size=\"10.5\" fill=\"currentColor\">8%</text><text x=\"132\" y=\"108\" font-size=\"11\" fill=\"currentColor\">42%</text><text x=\"46\" y=\"122\" font-size=\"11\" fill=\"currentColor\">32%</text><text x=\"48\" y=\"63\" font-size=\"10.5\" fill=\"currentColor\">12%</text><text x=\"72\" y=\"15\" font-size=\"10.5\" fill=\"currentColor\">6%</text><rect x=\"190\" y=\"32\" width=\"13\" height=\"13\" fill=\"currentColor\" fill-opacity=\"0.14\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"210\" y=\"43\" font-size=\"10.5\" fill=\"currentColor\">mecze, w których strzelono 0 goli (8%)</text><rect x=\"190\" y=\"59\" width=\"13\" height=\"13\" fill=\"currentColor\" fill-opacity=\"0.03\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"210\" y=\"70\" font-size=\"10.5\" fill=\"currentColor\">mecze, w których strzelono 1 gola (42%)</text><rect x=\"190\" y=\"86\" width=\"13\" height=\"13\" fill=\"currentColor\" fill-opacity=\"0.30\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"210\" y=\"97\" font-size=\"10.5\" fill=\"currentColor\">mecze, w których strzelono 2 gole (32%)</text><rect x=\"190\" y=\"113\" width=\"13\" height=\"13\" fill=\"currentColor\" fill-opacity=\"0.48\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"210\" y=\"124\" font-size=\"10.5\" fill=\"currentColor\">mecze, w których strzelono 3 gole (12%)</text><rect x=\"190\" y=\"140\" width=\"13\" height=\"13\" fill=\"currentColor\" fill-opacity=\"0.68\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"210\" y=\"151\" font-size=\"10.5\" fill=\"currentColor\">mecze, w których strzelono 4 gole (6%)</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "1"
      },
      {
        "key": "B",
        "label": "1,5"
      },
      {
        "key": "C",
        "label": "2"
      },
      {
        "key": "D",
        "label": "2,5"
      }
    ],
    "pdfPage": 30,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0-03-z32-1",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "32.1",
    "orderIndex": 34,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Funkcja kwadratowa f jest określona wzorem f(x) = −5(x − π)² + √2. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Funkcja f przyjmuje wartość największą w przedziale [0, 6] dla argumentu",
    "options": [
      {
        "key": "A",
        "label": "0"
      },
      {
        "key": "B",
        "label": "3"
      },
      {
        "key": "C",
        "label": "π"
      },
      {
        "key": "D",
        "label": "6"
      }
    ],
    "pdfPage": 31,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0-03-z32-2",
    "sheetId": "mat-2026-f2023-podst-probna-03",
    "taskNumber": "32.2",
    "orderIndex": 35,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Funkcja kwadratowa f jest określona wzorem f(x) = −5(x − π)² + √2. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Funkcja f przyjmuje wartość najmniejszą w przedziale [0, 6] dla argumentu",
    "options": [
      {
        "key": "A",
        "label": "0"
      },
      {
        "key": "B",
        "label": "3"
      },
      {
        "key": "C",
        "label": "π"
      },
      {
        "key": "D",
        "label": "6"
      }
    ],
    "pdfPage": 31,
    "requiresPdfReference": false
  }
];

  const ANSWER_KEYS = {
  "mmap-2026-p0-03-z1": {
    "taskId": "mmap-2026-p0-03-z1",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 2",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zapisujemy liczbę x w postaci dzielenia z resztą x = 20y + 26, a następnie dzielimy obie strony przez y.",
      "steps": [
        "Krok 1: Z treści zadania wynika, że przy dzieleniu x przez y iloraz wynosi 20, a reszta 26, więc x = 20y + 26 (przy czym y > 26 > 0).",
        "Krok 2: Dzielimy liczbę x przez y: x / y = (20y + 26) / y = 20y / y + 26 / y = 20 + 26 / y."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi D)."
    }
  },
  "mmap-2026-p0-03-z2": {
    "taskId": "mmap-2026-p0-03-z2",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 3",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Łączymy pierwiastki trzeciego stopnia pod jednym wspólnym znakiem pierwiastka i upraszczamy ułamek.",
      "steps": [
        "Krok 1: Korzystamy z własności iloczynu i ilorazu pierwiastków tego samego stopnia: (∛50 · ∛(−15)) / (∛2 · ∛3) = ∛((50 · (−15)) / (2 · 3)).",
        "Krok 2: Skracamy ułamek pod pierwiastkiem: (50 / 2) · (−15 / 3) = 25 · (−5) = −125.",
        "Krok 3: Obliczamy pierwiastek stopnia nieparzystego z liczby ujemnej: ∛(−125) = −5."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi B)."
    }
  },
  "mmap-2026-p0-03-z3": {
    "taskId": "mmap-2026-p0-03-z3",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 3",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Sprowadzamy wszystkie potęgi do wspólnej podstawy 3 i stosujemy prawa działań na potęgach.",
      "steps": [
        "Krok 1: Zapisujemy 9 = 3² oraz 27 = 3³.",
        "Krok 2: Przekształcamy licznik: 3¹⁰ · 9²⁰ = 3¹⁰ · (3²)²⁰ = 3¹⁰ · 3⁴⁰ = 3¹⁰⁺⁴⁰ = 3⁵⁰.",
        "Krok 3: Przekształcamy mianownik: 27¹⁵ = (3³)¹⁵ = 3⁴⁵.",
        "Krok 4: Dzielimy potęgi o tej samej podstawie: 3⁵⁰ / 3⁴⁵ = 3⁵⁰⁻⁴⁵ = 3⁵."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi B)."
    }
  },
  "mmap-2026-p0-03-z4": {
    "taskId": "mmap-2026-p0-03-z4",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 4",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zapisujemy podstawę i liczbę logarytmowaną jako potęgi liczby 2 i korzystamy z definicji logarytmu.",
      "steps": [
        "Krok 1: Zapisujemy pierwiastek w postaci potęgi: ⁵√2 = 2^(1/5).",
        "Krok 2: Niech x = log₈(2^(1/5)). Z definicji logarytmu mamy 8ˣ = 2^(1/5).",
        "Krok 3: Ponieważ 8 = 2³, otrzymujemy (2³)ˣ = 2^(1/5), czyli 2^(3x) = 2^(1/5).",
        "Krok 4: Z różnowartościowości funkcji wykładniczej 3x = 1/5, skąd x = 1/15."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi A)."
    }
  },
  "mmap-2026-p0-03-z5": {
    "taskId": "mmap-2026-p0-03-z5",
    "officialAnswer": "Dowód: 2501⁴ − 2499⁴ = (2501² − 2499²)(2501² + 2499²) = 10 000 · (2501² + 2499²)",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 4–5",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "2 pkt – poprawne przekształcenia i przeprowadzenie pełnego rozumowania.",
      "1 pkt – przekształcenie wyrażenia 2501⁴ − 2499⁴ do postaci (2501² − 2499²)(2501² + 2499²).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 4–5 zasad oceniania): dwukrotnie stosujemy wzór skróconego mnożenia na różnicę kwadratów.",
      "steps": [
        "Krok 1: Z własności potęg i wzoru na różnicę kwadratów otrzymujemy: 2501⁴ − 2499⁴ = (2501²)² − (2499²)² = (2501² − 2499²)(2501² + 2499²).",
        "Krok 2: Ponownie stosujemy wzór na różnicę kwadratów do pierwszego czynnika: (2501 − 2499)(2501 + 2499)(2501² + 2499²).",
        "Krok 3: Obliczamy sumę i różnicę: 2501 − 2499 = 2 oraz 2501 + 2499 = 5000, skąd 2 · 5000 · (2501² + 2499²) = 10 000 · (2501² + 2499²).",
        "Krok 4: Liczba 2501² + 2499² jest liczbą całkowitą, zatem liczba 2501⁴ − 2499⁴ jest podzielna przez 10 000."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — 1 pkt za rozkład różnicy czwartych potęg na różnicę kwadratów, 2 pkt za pełny dowód."
    }
  },
  "mmap-2026-p0-03-z6": {
    "taskId": "mmap-2026-p0-03-z6",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 5",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zwijamy licznik pierwszego ułamka wzorem skróconego mnożenia (a + b)² i skracamy wspólne czynniki.",
      "steps": [
        "Krok 1: Zauważamy, że x² + 20x + 100 = (x + 10)².",
        "Krok 2: Zapisujemy iloczyn: [(x + 10)² / x³] · [x² / (x + 10)].",
        "Krok 3: Dla x ≠ −10 i x ≠ 0 skracamy czynnik (x + 10) oraz x², otrzymując (x + 10) / x."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi C)."
    }
  },
  "mmap-2026-p0-03-z7": {
    "taskId": "mmap-2026-p0-03-z7",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 5",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Przyrównujemy każdy z trzech czynników iloczynu do zera i zliczamy pierwiastki rzeczywiste.",
      "steps": [
        "Krok 1: Z pierwszego czynnika 2x = 0 otrzymujemy x = 0.",
        "Krok 2: Z drugiego czynnika x² − 3 = 0 otrzymujemy x² = 3, czyli dwa rozwiązania: x = −√3 oraz x = √3.",
        "Krok 3: Dla trzeciego czynnika x² + 2x + 3 = 0 obliczamy wyróżnik Δ = 2² − 4 · 1 · 3 = 4 − 12 = −8 < 0, więc ten trójmian nie ma pierwiastków rzeczywistych.",
        "Krok 4: Równanie ma łącznie dokładnie trzy rozwiązania rzeczywiste: −√3, 0 oraz √3."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi C)."
    }
  },
  "mmap-2026-p0-03-z8": {
    "taskId": "mmap-2026-p0-03-z8",
    "officialAnswer": "x ∈ (−∞, −6) ∪ (4, +∞)",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 6–7",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i poprawny wynik: (−∞, −6) ∪ (4, +∞) ALBO zastosowanie poprawnej metody i przedstawienie zbioru rozwiązań nierówności w postaci graficznej z poprawnie zaznaczonymi końcami przedziałów.",
      "1 pkt – obliczenie pierwiastków trójmianu kwadratowego x² + 2x − 24: x₁ = −6 oraz x₂ = 4.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 7 zasad oceniania): porządkujemy nierówność, obliczamy wyróżnik Δ, miejsca zerowe i odczytujemy przedział z wykresu paraboli.",
      "steps": [
        "Krok 1: Wymnażamy nawiasy i przenosimy 9 na lewą stronę: x² + 5x − 3x − 15 − 9 > 0, skąd x² + 2x − 24 > 0.",
        "Krok 2: Obliczamy wyróżnik trójmianu x² + 2x − 24: Δ = 2² − 4 · 1 · (−24) = 4 + 96 = 100, zatem √Δ = 10.",
        "Krok 3: Wyznaczamy miejsca zerowe: x₁ = (−2 − 10) / 2 = −6 oraz x₂ = (−2 + 10) / 2 = 4.",
        "Krok 4: Szkicujemy parabolę o ramionach skierowanych do góry (współczynnik przy x² równy 1 > 0) i odczytujemy argumenty dla wartości dodatnich: x ∈ (−∞, −6) ∪ (4, +∞)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — 1 pkt za miejsca zerowe x₁ = −6 i x₂ = 4, 2 pkt za poprawny zbiór rozwiązań."
    }
  },
  "mmap-2026-p0-03-z9": {
    "taskId": "mmap-2026-p0-03-z9",
    "officialAnswer": "PP (s1: P, s2: P)",
    "acceptedValues": [
      "PP"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 8",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (PP).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Dzielimy pierwsze równanie przez 20, drugie przez 26 i obliczamy x₀ + y₀ oraz osobno wartości x₀ i y₀.",
      "steps": [
        "Krok 1: Z pierwszego równania po podzieleniu przez 20 otrzymujemy x₀ + y₀ = 1/20 > 0, więc stwierdzenie pierwsze jest prawdziwe (P).",
        "Krok 2: Z drugiego równania po podzieleniu przez 26 otrzymujemy x₀ − y₀ = 1/26.",
        "Krok 3: Dodajemy oba równania stronami: 2x₀ = 1/20 + 1/26 = 23/260 ⇒ x₀ = 23/520 > 0; odejmujemy stronami: 2y₀ = 1/20 − 1/26 = 3/260 ⇒ y₀ = 3/520 > 0.",
        "Krok 4: Obie liczby x₀ oraz y₀ są dodatnie, więc ich iloczyn x₀ · y₀ też jest dodatni — drugie stwierdzenie jest prawdziwe (P)."
      ],
      "pointsBreakdown": "Zadanie typu Prawda/Fałsz (1 pkt wyłącznie za oba poprawne wskazania PP)."
    }
  },
  "mmap-2026-p0-03-z10": {
    "taskId": "mmap-2026-p0-03-z10",
    "officialAnswer": "FP (s1: F, s2: P)",
    "acceptedValues": [
      "FP"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 8",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (FP).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Analizujemy znak współczynnika kierunkowego a = k + 2 oraz wartość f(0) = k − 3 dla k = 4.",
      "steps": [
        "Krok 1: Funkcja liniowa f(x) = (k + 2)x + (k − 3) jest malejąca wtedy i tylko wtedy, gdy k + 2 < 0, czyli k < −2. Dla np. k = 0 ∈ (−∞, 2) współczynnik kierunkowy wynosi 2 > 0 i funkcja jest rosnąca — pierwsze stwierdzenie jest fałszywe (F).",
        "Krok 2: Dla k = 4 mamy wzór f(x) = 6x + 1, więc f(0) = 1. Wykres przechodzi zatem przez punkt (0, 1) — drugie stwierdzenie jest prawdziwe (P)."
      ],
      "pointsBreakdown": "Zadanie typu Prawda/Fałsz (1 pkt wyłącznie za oba poprawne wskazania FP)."
    }
  },
  "mmap-2026-p0-03-z11-1": {
    "taskId": "mmap-2026-p0-03-z11-1",
    "officialAnswer": "FP (s1: F, s2: P)",
    "acceptedValues": [
      "FP"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 9",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (FP).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Sprawdzamy monotoniczność funkcji na końcach przedziałów, uwzględniając skok wartości w punktach x = −2 oraz x = 1.",
      "steps": [
        "Krok 1: W przedziale [−4, −2] wybierzmy argumenty x₁ = −3 oraz x₂ = −2 (x₁ < x₂). Mamy f(−3) = −3 + 5 = 2 oraz f(−2) = −2 + 3 = 1, czyli f(−3) > f(−2). Funkcja nie jest rosnąca na domkniętym przedziale [−4, −2] (jest rosnąca na [−4, −2)) — stwierdzenie pierwsze jest fałszywe (F).",
        "Krok 2: Dla x = 1 funkcja osiąga f(1) = 1 + 3 = 4, a na (1, 3] jest opisana malejącą funkcją liniową −2x + 5 o wartościach od poniżej 3 do f(3) = −1. Dla każdych 1 ≤ x₁ < x₂ ≤ 3 mamy f(x₁) > f(x₂), więc f jest malejąca w przedziale [1, 3] — stwierdzenie drugie jest prawdziwe (P)."
      ],
      "pointsBreakdown": "Zadanie typu Prawda/Fałsz (1 pkt wyłącznie za oba poprawne wskazania FP)."
    }
  },
  "mmap-2026-p0-03-z11-2": {
    "taskId": "mmap-2026-p0-03-z11-2",
    "officialAnswer": "1. 4 | 2. 3",
    "subAnswers": {
      "n1": {
        "accepted": [
          "4"
        ],
        "label": "Największa wartość funkcji f",
        "points": 1
      },
      "n2": {
        "accepted": [
          "3"
        ],
        "label": "Liczba rozwiązań równania f(x) = √5",
        "points": 1
      }
    },
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 9",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "2 pkt – poprawne uzupełnienie dwóch zdań (4 oraz 3).",
      "1 pkt – poprawne uzupełnienie jednego zdania.",
      "0 pkt – brak spełnienia powyższych kryteriów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Odczytujemy najwyżej położony punkt wykresu (1, 4) oraz liczbę punktów przecięcia wykresu z prostą y = √5 (2 < √5 < 3).",
      "steps": [
        "Krok 1: Najwyższy punkt wykresu funkcji f to punkt domknięty (1, 4), dlatego największa wartość funkcji f wynosi 4.",
        "Krok 2: Ponieważ 4 < 5 < 9, zachodzi nierówność 2 < √5 < 3.",
        "Krok 3: Pozioma prosta y = √5 przecina pierwszy odcinek wykresu (zbiór wartości [1, 3)), drugi odcinek (zbiór wartości [1, 4]) oraz trzeci odcinek (zbiór wartości [−1, 3)) po jednym razie — łącznie równanie f(x) = √5 ma 3 rozwiązania."
      ],
      "pointsBreakdown": "1 pkt za poprawne uzupełnienie pierwszego zdania (4) + 1 pkt za poprawne uzupełnienie drugiego zdania (3)."
    }
  },
  "mmap-2026-p0-03-z11-3": {
    "taskId": "mmap-2026-p0-03-z11-3",
    "officialAnswer": "1. [−4, 3] | 2. (2, 3]",
    "isInterval": true,
    "acceptedValues": [
      "[-4, 3]",
      "(2, 3]"
    ],
    "subAnswers": {
      "s1": {
        "accepted": [
          "[-4,3]",
          "[−4,3]"
        ],
        "label": "Dziedzina funkcji f",
        "points": 1
      },
      "s2": {
        "accepted": [
          "(2,3]"
        ],
        "label": "Zbiór rozwiązań nierówności f(x) < 1",
        "points": 1
      }
    },
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 10",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "2 pkt – poprawne uzupełnienie dwóch zdań (dziedzina [−4, 3] oraz zbiór rozwiązań (2, 3]).",
      "1 pkt – poprawne uzupełnienie jednego zdania.",
      "0 pkt – brak spełnienia powyższych kryteriów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy sumę przedziałów określoności jako dziedzinę funkcji oraz odczytujemy argumenty, dla których wykres leży poniżej prostej y = 1.",
      "steps": [
        "Krok 1: Dziedzina funkcji f jest sumą przedziałów określoności trzech wzorów: [−4, −2) ∪ [−2, 1] ∪ (1, 3] = [−4, 3].",
        "Krok 2: Na przedziałach [−4, −2) oraz [−2, 1] wartości funkcji spełniają f(x) ≥ 1 (najmniejsze wartości w (−4, 1) i (−2, 1) są równe 1).",
        "Krok 3: Na przedziale (1, 3] rozwiązujemy −2x + 5 < 1 ⇒ −2x < −4 ⇒ x > 2. W połączeniu z warunkiem x ∈ (1, 3] otrzymujemy przedział (2, 3]."
      ],
      "pointsBreakdown": "1 pkt za poprawną dziedzinę ([−4, 3]) + 1 pkt za poprawny zbiór rozwiązań nierówności ((2, 3])."
    }
  },
  "mmap-2026-p0-03-z12": {
    "taskId": "mmap-2026-p0-03-z12",
    "officialAnswer": "P_ABC = 54",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 11–12",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "3 pkt – zastosowanie poprawnej metody i poprawny wynik: P_ABC = 54.",
      "2 pkt – obliczenie rzędnej punktu C oraz obliczenie miejsc zerowych funkcji f: q = 36, x₁ = 11/4, x₂ = −1/4.",
      "1 pkt – obliczenie rzędnej punktu C: q = 36 ALBO obliczenie miejsc zerowych funkcji f: x₁ = 11/4, x₂ = −1/4.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 11–12 zasad oceniania): wyznaczamy miejsca zerowe (punkty A i B) oraz drugą współrzędną q wierzchołka C jako wysokość trójkąta.",
      "steps": [
        "Krok 1: Obliczamy wyróżnik trójmianu −16x² + 40x + 11: Δ = 40² − 4 · (−16) · 11 = 1600 + 704 = 2304, skąd √Δ = 48.",
        "Krok 2: Wyznaczamy miejsca zerowe funkcji f: x₁ = (−40 − 48) / (−32) = 88/32 = 11/4 oraz x₂ = (−40 + 48) / (−32) = −8/32 = −1/4.",
        "Krok 3: Obliczamy długość podstawy AB trójkąta równoramiennego ABC leżącej na osi Ox: |AB| = 11/4 − (−1/4) = 12/4 = 3.",
        "Krok 4: Obliczamy rzędną q wierzchołka C = (p, q), która stanowi wysokość h tego trójkąta: q = −Δ / (4a) = −2304 / (4 · (−16)) = −2304 / (−64) = 36.",
        "Krok 5: Obliczamy pole trójkąta: P_ABC = ½ · |AB| · q = ½ · 3 · 36 = 54."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — po 1 pkt za miejsca zerowe oraz za rzędną wierzchołka q = 36, 3 pkt za pełne wyznaczenie pola P_ABC = 54."
    }
  },
  "mmap-2026-p0-03-z13": {
    "taskId": "mmap-2026-p0-03-z13",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 12",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Dla wielkości odwrotnie proporcjonalnych iloczyn x · y jest stały.",
      "steps": [
        "Krok 1: Wyznaczamy stałą proporcjonalności odwrotnej z pierwszej pary: x · y = 18 · 9 = 162.",
        "Krok 2: Z warunku stałości iloczynu dla drugiej pary otrzymujemy 24 · a = 162.",
        "Krok 3: Obliczamy a = 162 / 24 = 27 / 4 = 6,75."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi B)."
    }
  },
  "mmap-2026-p0-03-z14": {
    "taskId": "mmap-2026-p0-03-z14",
    "officialAnswer": "x = −3 oraz x = 3",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 12–13",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "3 pkt – zastosowanie poprawnej metody i poprawny wynik: x = −3 oraz x = 3.",
      "2 pkt – zapisanie równania z niewiadomą x (np. (4 + 3x² + 5) / 2 = 2x² lub 2x² − 4 = 3x² + 5 − 2x²) ALBO zapisanie układu dwóch niezależnych równań z niewiadomymi x oraz r: 2x² = 4 + r oraz 3x² + 5 = 4 + 2r.",
      "1 pkt – obliczenie piątego wyrazu ciągu (aₙ): a₅ = 4, ALBO zapisanie równania z dwiema niewiadomymi x oraz a₅, ALBO zapisanie układu dwóch niezależnych równań z niewiadomymi x, r oraz a₅.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 13 zasad oceniania): obliczamy a₅ i korzystamy z własności trzech kolejnych wyrazów ciągu arytmetycznego.",
      "steps": [
        "Krok 1: Obliczamy piąty wyraz ciągu (aₙ): a₅ = (3 · 5 + 9) / (5 + 1) = 24 / 6 = 4.",
        "Krok 2: Liczby 4, 2x², 3x² + 5 tworzą ciąg arytmetyczny, więc środkowy wyraz jest średnią arytmetyczną wyrazów sąsiednich: (4 + 3x² + 5) / 2 = 2x².",
        "Krok 3: Mnożymy stronami przez 2 i upraszczamy: 3x² + 9 = 4x² ⇒ x² = 9.",
        "Krok 4: Rozwiązujemy równanie kwadratowe i otrzymujemy dwie wartości: x = −3 lub x = 3."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — 1 pkt za wyznaczenie a₅ = 4, 2 pkt za poprawne równanie z x, 3 pkt za wyznaczenie x = −3 i x = 3."
    }
  },
  "mmap-2026-p0-03-z15": {
    "taskId": "mmap-2026-p0-03-z15",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 14",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozpoznajemy ciąg arytmetyczny o pierwszym wyrazie a₁ = 5 i różnicy r = 2, po czym stosujemy wzór na sumę S₁₀₀.",
      "steps": [
        "Krok 1: Z zależności rekurencyjnej aₙ₊₁ − aₙ = 2 wynika, że (aₙ) jest ciągiem arytmetycznym o różnicy r = 2 i wyrazie a₁ = 5.",
        "Krok 2: Obliczamy setny wyraz ciągu: a₁₀₀ = a₁ + 99r = 5 + 99 · 2 = 203.",
        "Krok 3: Obliczamy sumę stu początkowych wyrazów: S₁₀₀ = ((a₁ + a₁₀₀) / 2) · 100 = ((5 + 203) / 2) · 100 = 104 · 100 = 10 400."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi C)."
    }
  },
  "mmap-2026-p0-03-z16": {
    "taskId": "mmap-2026-p0-03-z16",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 14",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Z warunku a₆ = 25 · a₈ wyznaczamy q² i wybieramy znak dodatni q, ponieważ ciąg jest malejący (monotoniczny).",
      "steps": [
        "Krok 1: W ciągu geometrycznym zachodzi a₈ = a₆ · q², więc a₆ = 25 · a₆ · q² (gdzie a₆ ≠ 0, bo ciąg jest malejący).",
        "Krok 2: Dzielimy równanie przez 25 · a₆: q² = 1/25, skąd q = 1/5 lub q = −1/5.",
        "Krok 3: Ciąg geometryczny o ujemnym ilorazie ma wyrazy naprzemiennych znaków i nie jest monotoniczny. Ponieważ (aₙ) jest malejący, jego iloraz musi być dodatni: q = 1/5."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi A)."
    }
  },
  "mmap-2026-p0-03-z17": {
    "taskId": "mmap-2026-p0-03-z17",
    "officialAnswer": "−√6",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 15",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i poprawny wynik: (−√6).",
      "1 pkt – obliczenie cosinusa kąta o mierze α: cos α = −√6 / 3 ALBO obliczenie tangensa kąta o mierze α: tg α = −√2 / 2 ALBO przekształcenie wyrażenia (3 sin α) / tg α do postaci 3 cos α.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 15 zasad oceniania): wyznaczamy ujemny cos α z jedynki trygonometrycznej i upraszczamy wyrażenie do 3 cos α.",
      "steps": [
        "Krok 1: Korzystamy z jedynki trygonometrycznej sin² α + cos² α = 1: (1 / √3)² + cos² α = 1 ⇒ 1/3 + cos² α = 1 ⇒ cos² α = 2/3.",
        "Krok 2: Ponieważ kąt α jest rozwarty (α ∈ (90°, 180°)), to cos α < 0. Zatem cos α = −√(2/3) = −√6 / 3.",
        "Krok 3: Podstawiamy tg α = sin α / cos α do danego wyrażenia: (3 sin α) / tg α = 3 sin α · (cos α / sin α) = 3 cos α.",
        "Krok 4: Obliczamy wartość wyrażenia: 3 · (−√6 / 3) = −√6."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — 1 pkt za wyznaczenie cos α, tg α lub uproszczenie do 3 cos α, 2 pkt za pełny wynik (−√6)."
    }
  },
  "mmap-2026-p0-03-z18": {
    "taskId": "mmap-2026-p0-03-z18",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 16",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Korzystamy z definicji tangensa kąta ostrego BCA w trójkącie prostokątnym o kącie prostym przy wierzchołku A.",
      "steps": [
        "Krok 1: Ponieważ bok BC jest przeciwprostokątną, kąt prosty znajduje się przy wierzchołku A, a przyprostokątnymi są AB i AC.",
        "Krok 2: Przyprostokątna naprzeciw kąta BCA to AB, zaś przy kącie BCA to AC, więc tg(∡BCA) = |AB| / |AC|.",
        "Krok 3: Podstawiamy dane: |AB| / 6 = 3/2, skąd |AB| = 6 · 3/2 = 9."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi C)."
    }
  },
  "mmap-2026-p0-03-z19": {
    "taskId": "mmap-2026-p0-03-z19",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 16",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Punkt równo oddalony od wszystkich trzech boków (ramion kątów) trójkąta leży na przecięciu dwusiecznych kątów wewnętrznych.",
      "steps": [
        "Krok 1: Każdy punkt należący do dwusiecznej kąta jest jednakowo oddalony od obu jego ramion.",
        "Krok 2: Punkt przecięcia dwusiecznych kątów wewnętrznych trójkąta jest jednakowo oddalony od wszystkich trzech boków trójkąta, więc jest środkiem okręgu wpisanego w ten trójkąt."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi A)."
    }
  },
  "mmap-2026-p0-03-z20": {
    "taskId": "mmap-2026-p0-03-z20",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 17",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wykorzystujemy twierdzenie o kątach wpisanym i środkowym opartych na łuku BC oraz własność kąta wpisanego opartego na średnicy BD.",
      "steps": [
        "Krok 1: Kąt środkowy COB jest oparty na łuku BC i ma miarę 90°, zatem kąt wpisany CDB (czyli KDC) oparty na tym samym łuku ma miarę 90° / 2 = 45°.",
        "Krok 2: Kąty AKD i DKC są przyległe, więc |∡DKC| = 180° − 78° = 102°.",
        "Krok 3: W trójkącie DKC obliczamy trzeci kąt: |∡ACD| = 180° − 102° − 45° = 33°.",
        "Krok 4: Kąt wpisany ABD jest oparty na tym samym łuku AD co kąt ACD, więc |∡ABD| = 33°. Ponieważ BD jest średnicą, z twierdzenia Talesa |∡BAD| = 90°, skąd w trójkącie ABD mamy |∡BDA| = 90° − 33° = 57°."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi C)."
    }
  },
  "mmap-2026-p0-03-z21": {
    "taskId": "mmap-2026-p0-03-z21",
    "officialAnswer": "Dowód: |∡DAB| = 60° (np. ΔACD równoramienny ⇒ |AD| = |BC| = |CD| = a; spodek wysokości E daje |EB| = a/2, skąd cos(∡DAB) = (a/2)/a = 1/2 ⇒ |∡DAB| = 60°).",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 17–21",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "3 pkt – przeprowadzenie pełnego rozumowania.",
      "2 pkt – wyznaczenie długości dwóch boków trójkąta EBC w zależności od jednej zmiennej (dla sposobu I) ALBO zapisanie, że |CF| = a (dla sposobu II) ALBO zapisanie, że |AM| = 2a (dla sposobu III) ALBO zapisanie układu równań |AC|² = (2a)² + a² − 2·2a·a·cos 2α oraz |AC|² = a² + a² − 2·a·a·cos(180° − 2α) (dla sposobu IV).",
      "1 pkt – zapisanie, że trójkąt ACD jest równoramienny.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 18 zasad oceniania): pokazujemy równoramienność ΔACD, a następnie wykorzystujemy spodek wysokości E z wierzchołka C.",
      "steps": [
        "Krok 1: Przyjmujemy oznaczenia |CD| = a (zatem |AB| = 2a) oraz |∡DAB| = |∡ABC| = 2α.",
        "Krok 2: Ponieważ przekątna AC leży na dwusiecznej kąta DAB, to |∡DAC| = |∡CAB| = α. Ponieważ AB ∥ CD, kąty naprzemianległe CAB i ACD są równe, więc |∡ACD| = α.",
        "Krok 3: Stąd trójkąt ACD jest równoramienny i |AD| = |CD| = a, a z równoramienności trapezu także |BC| = a.",
        "Krok 4: Opuszczamy wysokość CE trapezu z wierzchołka C na podstawę AB. Z własności trapezu równoramiennego |EB| = (|AB| − |CD|) / 2 = (2a − a) / 2 = a/2.",
        "Krok 5: W trójkącie prostokątnym EBC obliczamy cos 2α = |EB| / |BC| = (a/2) / a = 1/2, zatem kąt ostry 2α = |∡DAB| ma miarę 60°. Co należało wykazać."
      ],
      "pointsBreakdown": "Zadanie otwarte na dowód (0–3 pkt) — 1 pkt za wykazanie równoramienności ΔACD, 2 pkt za wyrażenie dwóch boków ΔEBC przez a, 3 pkt za dokończenie dowodu."
    }
  },
  "mmap-2026-p0-03-z22": {
    "taskId": "mmap-2026-p0-03-z22",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 21",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Odejmujemy pole sześciokąta foremnego o boku równym promieniowi koła R = 1 od pola tego koła.",
      "steps": [
        "Krok 1: Pole koła o promieniu R = 1 wynosi P_koła = π · 1² = π.",
        "Krok 2: Sześciokąt foremny wpisany w okrąg o promieniu R = 1 ma bok długości a = R = 1 i składa się z 6 przystających trójkątów równobocznych o boku 1.",
        "Krok 3: Pole sześciokąta wynosi P_sześc = 6 · (1² · √3 / 4) = 6√3 / 4 = 3√3 / 2.",
        "Krok 4: Pole zacieniowanej figury to różnica pól: P = π − 3√3 / 2."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi B)."
    }
  },
  "mmap-2026-p0-03-z23": {
    "taskId": "mmap-2026-p0-03-z23",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 21",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Sprowadzamy równania obu prostych do postaci kierunkowej i przyrównujemy ich współczynniki kierunkowe.",
      "steps": [
        "Krok 1: Z równania prostej l: 6x + y + 7 = 0 wyznaczamy y = −6x − 7, więc współczynnik kierunkowy prostej l wynosi a_l = −6.",
        "Krok 2: Z równania prostej k: (m − 1)x + 3y + 5 = 0 wyznaczamy y = −((m − 1) / 3)x − 5/3, więc a_k = −(m − 1) / 3.",
        "Krok 3: Warunek równoległości a_k = a_l daje −(m − 1) / 3 = −6 ⇒ m − 1 = 18 ⇒ m = 19."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi D)."
    }
  },
  "mmap-2026-p0-03-z24": {
    "taskId": "mmap-2026-p0-03-z24",
    "officialAnswer": "(x + 1)² + (y − 3)² = 25",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 22–23",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "4 pkt – zastosowanie poprawnej metody i poprawny wynik: (x + 1)² + (y − 3)² = 25.",
      "3 pkt – obliczenie długości promienia (lub kwadratu długości promienia) oraz współrzędnych środka okręgu opisanego na kwadracie A'B'C'D': r = 5 (lub r² = 25), S' = (−1, 3) ALBO wyznaczenie równania okręgu opisanego na kwadracie ABCD: (x − 1)² + (y − 3)² = 25.",
      "2 pkt – obliczenie współrzędnych A' = (3, 0), C' = (−5, 6) oraz promienia r = 5 (lub r² = 25) ALBO obliczenie środka S' = (−1, 3) ALBO obliczenie promienia r = 5 i środka S = (1, 3) okręgu na ABCD.",
      "1 pkt – obliczenie współrzędnych punktów A' = (3, 0) i C' = (−5, 6) ALBO obliczenie promienia r = 5 (lub r² = 25) okręgu na ABCD ALBO obliczenie środka S = (1, 3) okręgu na ABCD.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 23 zasad oceniania): odbijamy końce przekątnej A i C względem osi Oy, a z odcinka A'C' jako średnicy wyznaczamy promień i środek okręgu.",
      "steps": [
        "Krok 1: Przekształcamy punkty A = (−3, 0) i C = (5, 6) w symetrii osiowej względem osi Oy (zmiana znaku pierwszej współrzędnej): A' = (3, 0) oraz C' = (−5, 6).",
        "Krok 2: Przekątna A'C' kwadratu A'B'C'D' jest średnicą opisanego na nim okręgu O'. Obliczamy promień r = ½ · |A'C'| = ½ · √((−5 − 3)² + (6 − 0)²) = ½ · √(64 + 36) = ½ · 10 = 5.",
        "Krok 3: Wyznaczamy współrzędne środka S' jako środka odcinka A'C': S' = ((3 + (−5)) / 2, (0 + 6) / 2) = (−1, 3).",
        "Krok 4: Zapisujemy równanie okręgu O' o środku S' = (−1, 3) i promieniu r = 5: (x + 1)² + (y − 3)² = 25."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — punktowane etapowo za wyznaczenie A', C', promienia r = 5, środka S' = (−1, 3) i równania okręgu."
    }
  },
  "mmap-2026-p0-03-z25": {
    "taskId": "mmap-2026-p0-03-z25",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 24",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Trójkąt ACH jest równoboczny o boku równym przekątnej ściany sześcianu a√2.",
      "steps": [
        "Krok 1: Niech a oznacza długość krawędzi sześcianu. Odcinki AC, CH i AH są przekątnymi kwadratowych ścian sześcianu, więc mają równą długość d = a√2.",
        "Krok 2: Pole trójkąta równobocznego ACH o boku a√2 wynosi P = ((a√2)² · √3) / 4 = (2a² · √3) / 4 = a²√3 / 2.",
        "Krok 3: Porównujemy z wartością z zadania: a²√3 / 2 = 4√3 ⇒ a² = 8 ⇒ a = √8 = 2√2."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi B)."
    }
  },
  "mmap-2026-p0-03-z26": {
    "taskId": "mmap-2026-p0-03-z26",
    "officialAnswer": "V = 96√3",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 24–25",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i poprawny wynik: V = 96√3.",
      "1 pkt – obliczenie/zapisanie wysokości ostrosłupa: H = 2√3.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 24–25 zasad oceniania): wyznaczamy wysokość ostrosłupa H z trójkąta prostokątnego utworzonego przez H, połowę krawędzi podstawy i wysokość ściany bocznej.",
      "steps": [
        "Krok 1: Podstawą ostrosłupa prawidłowego czworokątnego jest kwadrat o boku 12. Odległość |OE| spodka wysokości O od środka krawędzi podstawy E wynosi połowę długości boku kwadratu: |OE| = 12 / 2 = 6.",
        "Krok 2: Kąt między ścianą boczną a płaszczyzną podstawy to kąt ostry SEO przy wierzchołku E w trójkącie prostokątnym SOE, który wynosi 30°.",
        "Krok 3: Obliczamy wysokość ostrosłupa H = |SO|: tg 30° = H / 6 ⇒ H = 6 · (√3 / 3) = 2√3.",
        "Krok 4: Obliczamy objętość ostrosłupa: V = ⅓ · P_p · H = ⅓ · 12² · 2√3 = ⅓ · 144 · 2√3 = 96√3."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — 1 pkt za wyznaczenie wysokości H = 2√3, 2 pkt za objętość V = 96√3."
    }
  },
  "mmap-2026-p0-03-z27": {
    "taskId": "mmap-2026-p0-03-z27",
    "officialAnswer": "PP (s1: P, s2: P)",
    "acceptedValues": [
      "PP"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 25",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (PP).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Stosujemy własność skalowania pól (k²) oraz objętości (k³) dla brył podobnych w skali k = 2.",
      "steps": [
        "Krok 1: Pole powierzchni całkowitej bryły podobnej w skali k = 2 rośnie k² = 4 razy: P_c(C₂) = 2² · 12π = 4 · 12π = 48π — pierwsze stwierdzenie jest prawdziwe (P).",
        "Krok 2: Objętość bryły podobnej w skali k = 2 rośnie k³ = 8 razy: V(C₂) = 2³ · 4π = 8 · 4π = 32π — drugie stwierdzenie jest prawdziwe (P)."
      ],
      "pointsBreakdown": "Zadanie typu Prawda/Fałsz (1 pkt wyłącznie za oba poprawne wskazania PP)."
    }
  },
  "mmap-2026-p0-03-z28": {
    "taskId": "mmap-2026-p0-03-z28",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 26",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Graf sąsiedztwa obszarów jest drzewem (1–2–3–4 oraz 3–5–6), więc stosujemy regułę mnożenia kolejno dla każdego obszaru.",
      "steps": [
        "Krok 1: Obszar 1 (kapelusz) możemy pokolorować na 7 sposobów.",
        "Krok 2: Obszar 2 (głowa) graniczy tylko z obszarem 1, więc ma 6 możliwych kolorów.",
        "Krok 3: Obszar 3 (tułów z rękami) graniczy z już pokolorowanym obszarem 2, więc ma 6 możliwych kolorów.",
        "Krok 4: Obszar 4 (spodnie z butami) oraz obszar 5 (trzonek siekiery) graniczą wyłącznie z obszarem 3, więc każdy z nich ma po 6 możliwych kolorów.",
        "Krok 5: Obszar 6 (ostrze siekiery) graniczy wyłącznie z obszarem 5, więc ma 6 możliwych kolorów. Z reguły mnożenia wszystkich sposobów jest 7 · 6 · 6 · 6 · 6 · 6 = 7 · 6⁵."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi A)."
    }
  },
  "mmap-2026-p0-03-z29": {
    "taskId": "mmap-2026-p0-03-z29",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 26",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zliczamy wszystkie liczby naturalne dwucyfrowe (od 10 do 99) oraz wielokrotności liczby 34 w tym zbiorze.",
      "steps": [
        "Krok 1: Liczb naturalnych dwucyfrowych od 10 do 99 jest |Ω| = 99 − 10 + 1 = 90.",
        "Krok 2: Wypisujemy dodatnie wielokrotności liczby 34: 1 · 34 = 34, 2 · 34 = 68, 3 · 34 = 102 (już trzycyfrowa). Zatem do zdarzenia A należą dokładnie dwie liczby: {34, 68}, czyli |A| = 2.",
        "Krok 3: P(A) = |A| / |Ω| = 2 / 90."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi D)."
    }
  },
  "mmap-2026-p0-03-z30": {
    "taskId": "mmap-2026-p0-03-z30",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 27",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Dzielimy sumę iloczynów ocen i odpowiadających im wag przez sumę wszystkich wag.",
      "steps": [
        "Krok 1: Obliczamy licznik (sumę ważoną ocen): 2 · (4 + 4 + 3) + 3 · (2 + 5) + 4 · (5 + 4) = 2 · 11 + 3 · 7 + 4 · 9 = 22 + 21 + 36 = 79.",
        "Krok 2: Obliczamy mianownik (sumę wag 7 ocen): 3 · 2 + 2 · 3 + 2 · 4 = 6 + 6 + 8 = 20.",
        "Krok 3: Obliczamy średnią ważoną: 79 / 20 = 3,95."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi C)."
    }
  },
  "mmap-2026-p0-03-z31": {
    "taskId": "mmap-2026-p0-03-z31",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 27",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Dla 50 meczów mediana jest średnią 25. i 26. wartości w uporządkowanym ciągu liczby goli; odczytujemy je z łącznego udziału procentowego (8% + 42% = 50%).",
      "steps": [
        "Krok 1: Liczba meczów n = 50 jest parzysta, więc mediana jest średnią arytmetyczną 25. oraz 26. wyniku w niemalejącym ciągu liczb goli.",
        "Krok 2: Obliczamy liczby meczów: 0 goli w 8% · 50 = 4 meczach (pozycje 1–4), 1 gol w 42% · 50 = 21 meczach (pozycje 5–25), 2 gole w 32% · 50 = 16 meczach (pozycje 26–41).",
        "Krok 3: 25. wynik w uporządkowanym ciągu to 1 gol, a 26. wynik to 2 gole.",
        "Krok 4: Mediana wynosi (1 + 2) / 2 = 1,5."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi B)."
    }
  },
  "mmap-2026-p0-03-z32-1": {
    "taskId": "mmap-2026-p0-03-z32-1",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 28",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wierzchołek paraboli skierowanej ramionami w dół ma pierwszą współrzędną p = π ∈ [0, 6], więc tam funkcja osiąga maksimum.",
      "steps": [
        "Krok 1: Z postaci kanonicznej f(x) = −5(x − π)² + √2 odczytujemy współczynnik a = −5 < 0 (ramiona paraboli skierowane są w dół) oraz współrzędne wierzchołka W = (π, √2).",
        "Krok 2: Ponieważ π ≈ 3,14 należy do przedziału [0, 6], funkcja przyjmuje największą wartość w tym przedziale w wierzchołku paraboli, czyli dla argumentu x = π."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi C)."
    }
  },
  "mmap-2026-p0-03-z32-2": {
    "taskId": "mmap-2026-p0-03-z32-2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100-2601 (marzec 2026), str. 28",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Ponieważ ramiona paraboli skierowane są w dół, wartość najmniejsza w [0, 6] znajduje się na końcu przedziału bardziej oddalonym od osi symetrii x = π.",
      "steps": [
        "Krok 1: Dla funkcji f(x) = −5(x − π)² + √2 w przedziale [0, 6] wartość najmniejsza musi być osiągnięta na jednym z krańców przedziału: x = 0 lub x = 6.",
        "Krok 2: Porównujemy odległości krańców od osi symetrii x = π ≈ 3,14: |0 − π| = π ≈ 3,14 oraz |6 − π| = 6 − π ≈ 2,86.",
        "Krok 3: Kwadrat (0 − π)² = π² jest większy niż (6 − π)², więc wartość −5(x − π)² + √2 jest mniejsza dla x = 0 (f(0) < f(6)). Najmniejszą wartość funkcja przyjmuje dla argumentu x = 0."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie odpowiedzi A)."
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
