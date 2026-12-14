(function (global) {
  'use strict';

  // Zweryfikowany arkusz: mat-2024-f2023-podst-probna-12
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mmap-2024-p0-12-z1",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "1",
    "orderIndex": 1,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Liczby x₁ i x₂ są różnymi rozwiązaniami równania |x + 4| = 7. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Suma x₁ + x₂ jest równa",
    "options": [
      {
        "key": "A",
        "label": "(−14)"
      },
      {
        "key": "B",
        "label": "(−8)"
      },
      {
        "key": "C",
        "label": "3"
      },
      {
        "key": "D",
        "label": "8"
      }
    ],
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z2",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "2",
    "orderIndex": 2,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba (⁵√5 · 1/5)⁻⁵ jest równa",
    "options": [
      {
        "key": "A",
        "label": "5⁴"
      },
      {
        "key": "B",
        "label": "5⁻⁴"
      },
      {
        "key": "C",
        "label": "5^(0,25)"
      },
      {
        "key": "D",
        "label": "5^(−0,25)"
      }
    ],
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z3",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "3",
    "orderIndex": 3,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Wykaż, że liczba 2¹⁰⁰ + 4⁴⁹ + 16²⁴ jest podzielna przez 21.",
    "mathExpression": "2¹⁰⁰ + 4⁴⁹ + 16²⁴",
    "placeholder": "Sprowadź wszystkie składniki do potęg o podstawie 2, wyłącz wspólny czynnik przed nawias i uzasadnij podzielność przez 21...",
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z4",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "4",
    "orderIndex": 4,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych. Dla każdej dodatniej liczby rzeczywistej x i dla każdej dodatniej liczby rzeczywistej y wartość wyrażenia log₇ x + 6 log₇ y jest równa wartości wyrażenia",
    "mathExpression": "log₇ x + 6 log₇ y",
    "options": [
      {
        "key": "A",
        "label": "log₇(x / y⁶)"
      },
      {
        "key": "B",
        "label": "log₇(xy)⁶"
      },
      {
        "key": "C",
        "label": "log₇(6xy)"
      },
      {
        "key": "D",
        "label": "log₇(xy⁶)"
      }
    ],
    "pdfPage": 6,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z5",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "5",
    "orderIndex": 5,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Pani Aniela wpłaciła do banku kwotę 60 000 zł na lokatę dwuletnią. Po każdym rocznym okresie oszczędzania bank doliczał odsetki w wysokości p% w skali roku od kwoty bieżącego kapitału znajdującego się na lokacie – zgodnie z procentem składanym. Na koniec okresu oszczędzania kwota na tej lokacie była równa 67 925,76 zł wraz z odsetkami (bez uwzględniania podatków). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Oprocentowanie lokaty w skali roku było równe",
    "options": [
      {
        "key": "A",
        "label": "6%"
      },
      {
        "key": "B",
        "label": "6,4%"
      },
      {
        "key": "C",
        "label": "6,5%"
      },
      {
        "key": "D",
        "label": "7%"
      }
    ],
    "pdfPage": 6,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z6",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "6",
    "orderIndex": 6,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych. Dla każdej liczby rzeczywistej x różnej od (−1), 0 oraz 1 wartość wyrażenia jest równa wartości wyrażenia",
    "mathExpression": "x / (x² − 1) : (3x² / (x + 1))",
    "options": [
      {
        "key": "A",
        "label": "x / (x − 1)"
      },
      {
        "key": "B",
        "label": "1 / (3x² − 3x)"
      },
      {
        "key": "C",
        "label": "−3x"
      },
      {
        "key": "D",
        "label": "−1 / (3x)"
      }
    ],
    "pdfPage": 7,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z7",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "7",
    "orderIndex": 7,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Para liczb x = −1 i y = 6 jest rozwiązaniem układu równań { ax + 3y = 20 ;  x + by = 5 }, gdzie a oraz b są liczbami rzeczywistymi. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Wartość wyrażenia a · b jest równa",
    "options": [
      {
        "key": "A",
        "label": "(−2)"
      },
      {
        "key": "B",
        "label": "(−0,5)"
      },
      {
        "key": "C",
        "label": "0,5"
      },
      {
        "key": "D",
        "label": "2"
      }
    ],
    "pdfPage": 7,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z8",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "8",
    "orderIndex": 8,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Rozwiąż równanie. Zapisz konieczne założenie i obliczenia.",
    "mathExpression": "(x + 3) / (x − 1) = x / (2x − 2)",
    "placeholder": "Zapisz założenie (dziedzinę równania), przekształć równanie i wyznacz rozwiązanie...",
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z9",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "9",
    "orderIndex": 9,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Rozwiąż nierówność. Zapisz obliczenia.",
    "mathExpression": "x(x − 6) ≤ 7",
    "placeholder": "Przekształć nierówność do postaci x² − 6x − 7 ≤ 0, oblicz pierwiastki trójmianu i odczytaj zbiór rozwiązań...",
    "pdfPage": 9,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z10",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "10",
    "orderIndex": 10,
    "type": "text",
    "maxPoints": 4,
    "prompt": "Funkcja f jest określona następująco: f(x) = 3 dla x ∈ (−4, −2]; f(x) = −x + 1 dla x ∈ (−2, 2]; f(x) = x − 3 dla x ∈ (2, 4]. Wykres funkcji y = f(x) przedstawiono w kartezjańskim układzie współrzędnych (x, y) na rysunku poniżej. Uzupełnij zdania. Wpisz odpowiednie przedziały w wykropkowanych miejscach, aby zdania były prawdziwe.",
    "mathExpression": "f(x) = { 3 dla x ∈ (−4, −2];  −x + 1 dla x ∈ (−2, 2];  x − 3 dla x ∈ (2, 4] }",
    "figureSvg": "<svg viewBox=\"0 0 280 280\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji przedziałami: od otwartego punktu (-4, 3) poziomo do (-2, 3), następnie od (-2, 3) do (2, -1) oraz od (2, -1) do zamalowanego punktu (4, 1)\"><line x1=\"30\" y1=\"30\" x2=\"250\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"52\" x2=\"250\" y2=\"52\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"74\" x2=\"250\" y2=\"74\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"96\" x2=\"250\" y2=\"96\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"118\" x2=\"250\" y2=\"118\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"162\" x2=\"250\" y2=\"162\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"184\" x2=\"250\" y2=\"184\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"206\" x2=\"250\" y2=\"206\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"228\" x2=\"250\" y2=\"228\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"250\" x2=\"250\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"18\" y1=\"140\" x2=\"266\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"268,140 261,136 261,144\" fill=\"currentColor\"/><line x1=\"140\" y1=\"264\" x2=\"140\" y2=\"14\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,12 136,19 144,19\" fill=\"currentColor\"/><path d=\"M30,137V143 M52,137V143 M74,137V143 M96,137V143 M118,137V143 M162,137V143 M184,137V143 M206,137V143 M228,137V143 M250,137V143 M137,30H143 M137,52H143 M137,74H143 M137,96H143 M137,118H143 M137,162H143 M137,184H143 M137,206H143 M137,228H143 M137,250H143\" stroke=\"currentColor\" stroke-width=\"1\"/><polyline points=\"52,74 96,74 184,162 228,118\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"/><circle cx=\"52\" cy=\"74\" r=\"3.5\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"228\" cy=\"118\" r=\"3.5\" fill=\"currentColor\"/><g font-size=\"9.5\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"30\" y=\"153\">−5</text><text x=\"52\" y=\"153\">−4</text><text x=\"74\" y=\"153\">−3</text><text x=\"96\" y=\"153\">−2</text><text x=\"118\" y=\"153\">−1</text><text x=\"156\" y=\"153\">1</text><text x=\"184\" y=\"133\">2</text><text x=\"206\" y=\"153\">3</text><text x=\"228\" y=\"153\">4</text><text x=\"250\" y=\"153\">5</text></g><g font-size=\"9.5\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"134\" y=\"152\">0</text><text x=\"133\" y=\"121\">1</text><text x=\"133\" y=\"99\">2</text><text x=\"133\" y=\"77\">3</text><text x=\"133\" y=\"55\">4</text><text x=\"133\" y=\"33\">5</text><text x=\"133\" y=\"165\">−1</text><text x=\"133\" y=\"187\">−2</text><text x=\"133\" y=\"209\">−3</text><text x=\"133\" y=\"231\">−4</text><text x=\"133\" y=\"253\">−5</text></g><text x=\"262\" y=\"154\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"128\" y=\"20\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"176\" y=\"84\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "subItems": [
      {
        "id": "s1",
        "label": "1. Dziedziną funkcji f jest przedział:",
        "placeholder": "Wpisz przedział..."
      },
      {
        "id": "s2",
        "label": "2. Zbiorem wartości funkcji f jest przedział:",
        "placeholder": "Wpisz przedział..."
      },
      {
        "id": "s3",
        "label": "3. Zbiorem wszystkich argumentów, dla których funkcja f przyjmuje wartości ujemne, jest przedział:",
        "placeholder": "Wpisz przedział..."
      },
      {
        "id": "s4",
        "label": "4. Zbiorem wszystkich argumentów, dla których funkcja f przyjmuje największą wartość, jest przedział:",
        "placeholder": "Wpisz przedział..."
      }
    ],
    "pdfPage": 10,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0-12-z11",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "11",
    "orderIndex": 11,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Miejscem zerowym funkcji liniowej f jest liczba 2, a punkt przecięcia wykresu funkcji f z osią Oy kartezjańskiego układu współrzędnych (x, y) ma współrzędne (0, 4) (zobacz rysunek). Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "f(2) = 0,   f(0) = 4",
    "figureSvg": "<svg viewBox=\"0 0 280 280\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji liniowej f przechodzący przez punkty (0, 4) oraz (2, 0) w układzie współrzędnych\"><line x1=\"30\" y1=\"30\" x2=\"250\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"52\" x2=\"250\" y2=\"52\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"74\" x2=\"250\" y2=\"74\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"96\" x2=\"250\" y2=\"96\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"118\" x2=\"250\" y2=\"118\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"162\" x2=\"250\" y2=\"162\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"184\" x2=\"250\" y2=\"184\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"206\" x2=\"250\" y2=\"206\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"228\" x2=\"250\" y2=\"228\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"250\" x2=\"250\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"18\" y1=\"140\" x2=\"266\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"268,140 261,136 261,144\" fill=\"currentColor\"/><line x1=\"140\" y1=\"264\" x2=\"140\" y2=\"14\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,12 136,19 144,19\" fill=\"currentColor\"/><path d=\"M30,137V143 M52,137V143 M74,137V143 M96,137V143 M118,137V143 M162,137V143 M184,137V143 M206,137V143 M228,137V143 M250,137V143 M137,30H143 M137,52H143 M137,74H143 M137,96H143 M137,118H143 M137,162H143 M137,184H143 M137,206H143 M137,228H143 M137,250H143\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"123.5\" y1=\"19\" x2=\"244.5\" y2=\"261\" stroke=\"currentColor\" stroke-width=\"2.2\"/><g font-size=\"9.5\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"30\" y=\"153\">−5</text><text x=\"52\" y=\"153\">−4</text><text x=\"74\" y=\"153\">−3</text><text x=\"96\" y=\"153\">−2</text><text x=\"118\" y=\"153\">−1</text><text x=\"162\" y=\"153\">1</text><text x=\"178\" y=\"153\">2</text><text x=\"206\" y=\"153\">3</text><text x=\"228\" y=\"153\">4</text><text x=\"250\" y=\"153\">5</text></g><g font-size=\"9.5\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"134\" y=\"152\">0</text><text x=\"133\" y=\"121\">1</text><text x=\"133\" y=\"99\">2</text><text x=\"133\" y=\"77\">3</text><text x=\"133\" y=\"55\">4</text><text x=\"122\" y=\"33\">5</text><text x=\"133\" y=\"165\">−1</text><text x=\"133\" y=\"187\">−2</text><text x=\"133\" y=\"209\">−3</text><text x=\"133\" y=\"231\">−4</text><text x=\"133\" y=\"253\">−5</text></g><text x=\"262\" y=\"154\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"148\" y=\"20\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"178\" y=\"76\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "statements": [
      {
        "id": "s1",
        "text": "Współczynnik kierunkowy prostej, która jest wykresem funkcji f, jest równy (−2)."
      },
      {
        "id": "s2",
        "text": "Pole trójkąta ograniczonego osiami kartezjańskiego układu współrzędnych (x, y) oraz wykresem funkcji f jest równe 8."
      }
    ],
    "pdfPage": 11,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0-12-z12-1",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "12.1",
    "orderIndex": 12,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) wykresem funkcji kwadratowej f jest parabola, której wierzchołkiem jest punkt (3, 0). Ta parabola przechodzi przez punkt o współrzędnych (0, −9). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Funkcja f jest malejąca w przedziale",
    "options": [
      {
        "key": "A",
        "label": "(−∞, 0]"
      },
      {
        "key": "B",
        "label": "(−∞, 3]"
      },
      {
        "key": "C",
        "label": "[0, +∞)"
      },
      {
        "key": "D",
        "label": "[3, +∞)"
      }
    ],
    "pdfPage": 12,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z12-2",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "12.2",
    "orderIndex": 13,
    "type": "multiple_choice",
    "maxPoints": 2,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) wykresem funkcji kwadratowej f jest parabola, której wierzchołkiem jest punkt (3, 0). Ta parabola przechodzi przez punkt o współrzędnych (0, −9). Uzupełnij zdanie. Wybierz dwie właściwe odpowiedzi spośród oznaczonych literami A–F.",
    "mathExpression": "Wzór funkcji f zapisano w odpowiedziach oznaczonych literami:",
    "options": [
      {
        "key": "A",
        "label": "f(x) = −x² − 9"
      },
      {
        "key": "B",
        "label": "f(x) = −(x − 3)²"
      },
      {
        "key": "C",
        "label": "f(x) = −(x + 3)²"
      },
      {
        "key": "D",
        "label": "f(x) = −x² + 6x − 9"
      },
      {
        "key": "E",
        "label": "f(x) = −x² − 6x + 9"
      },
      {
        "key": "F",
        "label": "f(x) = −x² − 6x − 9"
      }
    ],
    "pdfPage": 12,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z12-3",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "12.3",
    "orderIndex": 14,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) wykresem funkcji kwadratowej f jest parabola, której wierzchołkiem jest punkt (3, 0). Ta parabola przechodzi przez punkt o współrzędnych (0, −9). Funkcja kwadratowa g jest określona za pomocą funkcji f następująco: g(x) = f(x) − 1. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "g(x) = f(x) − 1",
    "statements": [
      {
        "id": "s1",
        "text": "Funkcja g ma jedno miejsce zerowe."
      },
      {
        "id": "s2",
        "text": "W kartezjańskim układzie współrzędnych (x, y) osią symetrii wykresu funkcji g jest prosta o równaniu x = 3."
      }
    ],
    "pdfPage": 13,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z13",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "13",
    "orderIndex": 15,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Funkcja logarytmiczna f jest określona wzorem f(x) = log₆ x dla każdej dodatniej liczby rzeczywistej x. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "f(x) = log₆ x,   x > 0",
    "statements": [
      {
        "id": "s1",
        "text": "Wartość funkcji f dla argumentu 36 jest równa 6."
      },
      {
        "id": "s2",
        "text": "Funkcja f jest rosnąca."
      }
    ],
    "pdfPage": 14,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z14",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "14",
    "orderIndex": 16,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Ciąg (aₙ) jest określony wzorem aₙ = 3 · (−1)ⁿ + 10 dla każdej liczby naturalnej n ≥ 1. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "aₙ = 3 · (−1)ⁿ + 10,   n ≥ 1",
    "statements": [
      {
        "id": "s1",
        "text": "Ciąg (aₙ) jest geometryczny."
      },
      {
        "id": "s2",
        "text": "Suma ośmiu początkowych kolejnych wyrazów ciągu (aₙ) jest równa 80."
      }
    ],
    "pdfPage": 14,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z15",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "15",
    "orderIndex": 17,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Trzywyrazowy ciąg (5m, 4 + 2m, m) jest arytmetyczny, gdy liczba m jest równa",
    "options": [
      {
        "key": "A",
        "label": "(−4)"
      },
      {
        "key": "B",
        "label": "(−1)"
      },
      {
        "key": "C",
        "label": "1"
      },
      {
        "key": "D",
        "label": "4"
      }
    ],
    "pdfPage": 15,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z16",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "16",
    "orderIndex": 18,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest ciąg geometryczny (aₙ) określony dla każdej liczby naturalnej n ≥ 1, w którym a₂ = 1/6 oraz a₃ = 1/9. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Piąty wyraz ciągu (aₙ) jest równy",
    "options": [
      {
        "key": "A",
        "label": "1/15"
      },
      {
        "key": "B",
        "label": "2/27"
      },
      {
        "key": "C",
        "label": "4/81"
      },
      {
        "key": "D",
        "label": "8/243"
      }
    ],
    "pdfPage": 15,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z17-1",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "17.1",
    "orderIndex": 19,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest trójkąt prostokątny ABC, w którym |AC| = √15 i |BC| = 8. Na przyprostokątnej AB leży taki punkt D, że |BD| = 6 (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Sinus kąta ostrego ABC jest równy",
    "figureSvg": "<svg viewBox=\"0 0 320 185\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Trójkąt prostokątny ABC o kącie prostym przy wierzchołku A, przyprostokątnej AC = √15, przeciwprostokątnej BC = 8 i punkcie D na boku AB takim, że BD = 6\"><polygon points=\"60,154 284,154 60,30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"60\" y1=\"30\" x2=\"92\" y2=\"154\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path d=\"M 60,136 A 18,18 0 0 1 78,154\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"67\" cy=\"147\" r=\"1.6\" fill=\"currentColor\"/><text x=\"56\" y=\"169\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"92\" y=\"169\" font-size=\"12\" font-style=\"italic\" text-anchor=\"middle\" fill=\"currentColor\">D</text><text x=\"284\" y=\"169\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"56\" y=\"23\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"52\" y=\"96\" font-size=\"12\" text-anchor=\"end\" fill=\"currentColor\">√15</text><text x=\"180\" y=\"84\" font-size=\"12\" fill=\"currentColor\">8</text><text x=\"188\" y=\"169\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\">6</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "1/2"
      },
      {
        "key": "B",
        "label": "7/8"
      },
      {
        "key": "C",
        "label": "√15 / 4"
      },
      {
        "key": "D",
        "label": "√15 / 8"
      }
    ],
    "pdfPage": 16,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0-12-z17-2",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "17.2",
    "orderIndex": 20,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest trójkąt prostokątny ABC, w którym |AC| = √15 i |BC| = 8. Na przyprostokątnej AB leży taki punkt D, że |BD| = 6 (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Tangens kąta ostrego ADC jest równy",
    "figureSvg": "<svg viewBox=\"0 0 320 185\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Trójkąt prostokątny ABC o kącie prostym przy wierzchołku A, przyprostokątnej AC = √15, przeciwprostokątnej BC = 8 i punkcie D na boku AB takim, że BD = 6\"><polygon points=\"60,154 284,154 60,30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"60\" y1=\"30\" x2=\"92\" y2=\"154\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path d=\"M 60,136 A 18,18 0 0 1 78,154\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"67\" cy=\"147\" r=\"1.6\" fill=\"currentColor\"/><text x=\"56\" y=\"169\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"92\" y=\"169\" font-size=\"12\" font-style=\"italic\" text-anchor=\"middle\" fill=\"currentColor\">D</text><text x=\"284\" y=\"169\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"56\" y=\"23\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"52\" y=\"96\" font-size=\"12\" text-anchor=\"end\" fill=\"currentColor\">√15</text><text x=\"180\" y=\"84\" font-size=\"12\" fill=\"currentColor\">8</text><text x=\"188\" y=\"169\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\">6</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "√15"
      },
      {
        "key": "B",
        "label": "1/2"
      },
      {
        "key": "C",
        "label": "7/8"
      },
      {
        "key": "D",
        "label": "√15 / 8"
      }
    ],
    "pdfPage": 16,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0-12-z18",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "18",
    "orderIndex": 21,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Kąt o mierze α jest rozwarty oraz sin α = √3 / 4. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Cosinus kąta o mierze α jest równy",
    "options": [
      {
        "key": "A",
        "label": "(−√13 / 4)"
      },
      {
        "key": "B",
        "label": "(−1/2)"
      },
      {
        "key": "C",
        "label": "1/2"
      },
      {
        "key": "D",
        "label": "√13 / 4"
      }
    ],
    "pdfPage": 17,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z19",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "19",
    "orderIndex": 22,
    "type": "open",
    "maxPoints": 4,
    "prompt": "W trapezie prostokątnym ABCD dłuższa podstawa AB ma długość 7,5. Krótsza przekątna AC ma długość równą 6 i dzieli trapez na dwa trójkąty prostokątne (zobacz rysunek). Oblicz pole trapezu ABCD. Zapisz obliczenia.",
    "mathExpression": "|AB| = 7,5,   |AC| = 6",
    "figureSvg": "<svg viewBox=\"0 0 340 195\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Trapez prostokątny ABCD o dłuższej podstawie AB = 7,5, kącie prostym przy wierzchołku D i przekątnej AC = 6 tworzącej kąt prosty ACB\"><polygon points=\"55,160 295,160 209,45 55,45\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"55\" y1=\"160\" x2=\"209\" y2=\"45\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M 73,45 A 18,18 0 0 1 55,63\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"62\" cy=\"52\" r=\"1.6\" fill=\"currentColor\"/><path d=\"M 194.2,55.6 A 18,18 0 0 0 219.4,59.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"207.5\" cy=\"52.7\" r=\"1.6\" fill=\"currentColor\"/><text x=\"47\" y=\"175\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"298\" y=\"175\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"47\" y=\"37\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"209\" y=\"37\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"175\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\">7,5</text><text x=\"126\" y=\"97\" font-size=\"12\" fill=\"currentColor\">6</text></svg>",
    "placeholder": "Oblicz bok BC w trójkącie prostokątnym ACB, wyznacz wysokość AD i podstawę CD, a następnie pole trapezu ABCD...",
    "pdfPage": 18,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0-12-z20",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "20",
    "orderIndex": 23,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest okrąg o środku w punkcie S i promieniu 6. Miara kąta wpisanego ACB jest równa 60° (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Długość łuku AB, na którym oparty jest kąt wpisany ACB, jest równa",
    "figureSvg": "<svg viewBox=\"0 0 260 230\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Okrąg o środku S oraz wpisany weń trójkąt ABC z kątem wpisanym ACB o mierze 60° opartym na łuku AB\"><circle cx=\"130\" cy=\"120\" r=\"85\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><polyline points=\"81.2,189.6 133,35 214.7,127.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M 124.1,61.5 A 28,28 0 0 0 151.5,56.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"130\" cy=\"120\" r=\"2.4\" fill=\"currentColor\"/><text x=\"138\" y=\"75\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">60°</text><text x=\"120\" y=\"124\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">S</text><text x=\"133\" y=\"26\" font-size=\"12\" font-style=\"italic\" text-anchor=\"middle\" fill=\"currentColor\">C</text><text x=\"71\" y=\"201\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"222\" y=\"132\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "2π"
      },
      {
        "key": "B",
        "label": "4π"
      },
      {
        "key": "C",
        "label": "6π"
      },
      {
        "key": "D",
        "label": "12π"
      }
    ],
    "pdfPage": 20,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0-12-z21",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "21",
    "orderIndex": 24,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) punkty A = (−2, −1) oraz C = (3, 4) są przeciwległymi wierzchołkami kwadratu ABCD. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Długość boku kwadratu ABCD jest równa",
    "options": [
      {
        "key": "A",
        "label": "5"
      },
      {
        "key": "B",
        "label": "10"
      },
      {
        "key": "C",
        "label": "5√2"
      },
      {
        "key": "D",
        "label": "√10"
      }
    ],
    "pdfPage": 21,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z22",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "22",
    "orderIndex": 25,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) dana jest prosta k o równaniu y = −7x + 3. Prosta l jest równoległa do prostej k i przecina oś Oy w punkcie (0, 6). Punkt o współrzędnych (1, p) należy do prostej l. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba p jest równa",
    "options": [
      {
        "key": "A",
        "label": "(−4)"
      },
      {
        "key": "B",
        "label": "(−1)"
      },
      {
        "key": "C",
        "label": "5/7"
      },
      {
        "key": "D",
        "label": "7"
      }
    ],
    "pdfPage": 21,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z23",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "23",
    "orderIndex": 26,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) dane są cztery okręgi: o₁, o₂, o₃, o₄, o równaniach: o₁: (x − 1)² + (y − 2)² = 1; o₂: (x + 1)² + (y + 2)² = 9; o₃: (x − 3)² + (y − 4)² = 4; o₄: (x + 3)² + (y + 4)² = 16. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Okręgiem, który nie ma żadnego punktu wspólnego z osiami układu współrzędnych (x, y), jest",
    "options": [
      {
        "key": "A",
        "label": "o₁"
      },
      {
        "key": "B",
        "label": "o₂"
      },
      {
        "key": "C",
        "label": "o₃"
      },
      {
        "key": "D",
        "label": "o₄"
      }
    ],
    "pdfPage": 22,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z24",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "24",
    "orderIndex": 27,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Podstawą ostrosłupa prawidłowego czworokątnego jest kwadrat o boku długości 4. Ściana boczna tego ostrosłupa jest nachylona do płaszczyzny podstawy pod takim kątem α, że tg α = 3. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Wysokość tego ostrosłupa jest równa",
    "options": [
      {
        "key": "A",
        "label": "3"
      },
      {
        "key": "B",
        "label": "6"
      },
      {
        "key": "C",
        "label": "6√2"
      },
      {
        "key": "D",
        "label": "12"
      }
    ],
    "pdfPage": 23,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z25",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "25",
    "orderIndex": 28,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Długości trzech krawędzi wychodzących z jednego wierzchołka prostopadłościanu są trzema kolejnymi parzystymi liczbami naturalnymi. Najdłuższa krawędź tego prostopadłościanu ma długość p. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Objętość tego prostopadłościanu jest równa",
    "options": [
      {
        "key": "A",
        "label": "p³ − 3p² + 2p"
      },
      {
        "key": "B",
        "label": "p³ + 3p² + 2p"
      },
      {
        "key": "C",
        "label": "p³ − 6p² − 8p"
      },
      {
        "key": "D",
        "label": "p³ − 6p² + 8p"
      }
    ],
    "pdfPage": 23,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z26",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "26",
    "orderIndex": 29,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Objętość stożka o wysokości 2 jest równa 8π. Oblicz miarę kąta rozwarcia tego stożka. Zapisz obliczenia.",
    "mathExpression": "V = 8π,   H = 2",
    "placeholder": "Wyznacz promień podstawy r ze wzoru na objętość stożka, a następnie oblicz kąt rozwarcia stożka...",
    "pdfPage": 24,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z27",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "27",
    "orderIndex": 30,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Wszystkich liczb naturalnych pięciocyfrowych nieparzystych, w których zapisie dziesiętnym występują wyłącznie cyfry 0, 1, 2, 3 (np. 12303, 11111), jest",
    "options": [
      {
        "key": "A",
        "label": "32"
      },
      {
        "key": "B",
        "label": "384"
      },
      {
        "key": "C",
        "label": "512"
      },
      {
        "key": "D",
        "label": "576"
      }
    ],
    "pdfPage": 25,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z28",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "28",
    "orderIndex": 31,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Dane są dwa zbiory: C = {1, 2, 3, 4, 5, 6} oraz D = {7, 8, 9, 10}. Losujemy jedną liczbę ze zbioru C, a następnie losujemy jedną liczbę ze zbioru D. Oblicz prawdopodobieństwo zdarzenia A polegającego na tym, że wylosujemy liczby, których iloczyn będzie podzielny przez 4. Zapisz obliczenia.",
    "mathExpression": "C = {1, 2, 3, 4, 5, 6},   D = {7, 8, 9, 10}",
    "placeholder": "Oblicz liczbę wszystkich par |Ω|, wyznacz pary sprzyjające zdarzeniu A i oblicz prawdopodobieństwo P(A)...",
    "pdfPage": 26,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0-12-z29",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "29",
    "orderIndex": 32,
    "type": "numeric",
    "maxPoints": 2,
    "prompt": "Do szkolnego koła czytelniczego należy 50 uczniów. Opiekun koła zebrał dane dotyczące liczby książek przeczytanych przez tych uczniów w listopadzie 2024 roku. W poniższej tabeli przedstawiono wyniki zebrane przez opiekuna. Uzupełnij zdania. Wpisz odpowiednie liczby w wykropkowanych miejscach, aby zdania były prawdziwe.",
    "tableData": {
      "headers": [
        "Liczba przeczytanych książek",
        "4",
        "5",
        "6",
        "7",
        "8"
      ],
      "rows": [
        [
          "Liczba uczniów, którzy przeczytali daną liczbę książek",
          "5",
          "8",
          "12",
          "13",
          "12"
        ]
      ]
    },
    "subItems": [
      {
        "id": "n1",
        "label": "1. Średnia arytmetyczna liczby przeczytanych książek w tej grupie uczniów jest równa:",
        "placeholder": "Wpisz liczbę..."
      },
      {
        "id": "n2",
        "label": "2. Mediana liczby przeczytanych książek w tej grupie uczniów jest równa:",
        "placeholder": "Wpisz liczbę..."
      }
    ],
    "pdfPage": 27,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0-12-z30",
    "sheetId": "mat-2024-f2023-podst-probna-12",
    "taskNumber": "30",
    "orderIndex": 33,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Rozważamy wszystkie prostopadłościany ABCDEFGH, w których krawędź AE jest 3 razy dłuższa od krawędzi AB, a suma długości wszystkich dwunastu krawędzi prostopadłościanu jest równa 48 (zobacz rysunek). Niech P(x) oznacza funkcję pola powierzchni całkowitej takiego prostopadłościanu w zależności od długości x krawędzi AB. Wyznacz wzór i dziedzinę funkcji P. Oblicz długość x krawędzi AB tego z rozważanych prostopadłościanów, którego pole powierzchni całkowitej jest największe. Zapisz obliczenia.",
    "mathExpression": "|AB| = x,   |AE| = 3x,   suma długości 12 krawędzi = 48",
    "figureSvg": "<svg viewBox=\"0 0 260 255\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Prostopadłościan ABCDEFGH o podstawie dolnej ABCD, podstawie górnej EFGH oraz oznaczonej krawędzi AB długości x\"><path d=\"M75,225 H165 V55 H75 Z M165,225 L201,201 V31 H111 L75,55 M165,55 L201,31\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M75,225 L111,201 H201 M111,201 V31\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-dasharray=\"5,4\"/><text x=\"67\" y=\"238\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"166\" y=\"238\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"206\" y=\"206\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"103\" y=\"196\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"62\" y=\"57\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">E</text><text x=\"170\" y=\"63\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">F</text><text x=\"202\" y=\"24\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">G</text><text x=\"108\" y=\"24\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">H</text><text x=\"120\" y=\"240\" font-size=\"12\" font-style=\"italic\" text-anchor=\"middle\" fill=\"currentColor\">x</text></svg>",
    "placeholder": "Wyraź długość krawędzi BC przez x, wyznacz dziedzinę oraz wzór P(x), a następnie wyznacz x maksymalizujące pole P(x)...",
    "pdfPage": 28,
    "requiresPdfReference": true
  }
];

  const ANSWER_KEYS = {
  "mmap-2024-p0-12-z1": {
    "taskId": "mmap-2024-p0-12-z1",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Z definicji wartości bezwzględnej równanie |x + 4| = 7 jest równoważne alternatywie x + 4 = 7 lub x + 4 = −7.",
        "Krok 2: Rozwiązujemy oba równania liniowe: x₁ = 7 − 4 = 3 oraz x₂ = −7 − 4 = −11.",
        "Krok 3: Obliczamy sumę rozwiązań: x₁ + x₂ = 3 + (−11) = −8 (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z2": {
    "taskId": "mmap-2024-p0-12-z2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Zapisujemy czynniki w nawiasie jako potęgi liczby 5: ⁵√5 = 5^(1/5) oraz 1/5 = 5⁻¹.",
        "Krok 2: Mnożymy potęgi o tej samej podstawie: 5^(1/5) · 5⁻¹ = 5^(1/5 − 1) = 5^(−4/5).",
        "Krok 3: Podnosimy wynik do potęgi (−5): (5^(−4/5))⁻⁵ = 5^((−4/5) · (−5)) = 5⁴ (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z3": {
    "taskId": "mmap-2024-p0-12-z3",
    "officialAnswer": "Dowód: 2¹⁰⁰ + 4⁴⁹ + 16²⁴ = 2⁹⁶ · (2⁴ + 2² + 1) = 21 · 2⁹⁶.",
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Sprowadzamy wszystkie składniki sumy do potęg o podstawie 2: 4⁴⁹ = (2²)⁴⁹ = 2⁹⁸ oraz 16²⁴ = (2⁴)²⁴ = 2⁹⁶.",
        "Krok 2: Wyłączamy przed nawias najmniejszą potęgę 2⁹⁶: 2¹⁰⁰ + 2⁹⁸ + 2⁹⁶ = 2⁹⁶ · (2⁴ + 2² + 1).",
        "Krok 3: Obliczamy wartość w nawiasie: 2⁴ + 2² + 1 = 16 + 4 + 1 = 21.",
        "Krok 4: Zatem 2¹⁰⁰ + 4⁴⁹ + 16²⁴ = 21 · 2⁹⁶. Ponieważ liczba 2⁹⁶ jest liczbą całkowitą (naturalną), iloczyn 21 · 2⁹⁶ jest podzielny przez 21, co kończy dowód."
      ],
      "pointsBreakdown": "Zadanie za 2 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z4": {
    "taskId": "mmap-2024-p0-12-z4",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Dla dodatnich liczb x, y stosujemy wzór na logarytm potęgi: 6 log₇ y = log₇(y⁶).",
        "Krok 2: Korzystamy ze wzoru na sumę logarytmów o tej samej podstawie: log₇ x + log₇(y⁶) = log₇(xy⁶) (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z5": {
    "taskId": "mmap-2024-p0-12-z5",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Korzystamy ze wzoru na procent składany dla lokaty dwuletniej: K₂ = K₀ · (1 + p/100)².",
        "Krok 2: Podstawiamy dane: 60 000 · (1 + p/100)² = 67 925,76 ⇒ (1 + p/100)² = 67 925,76 / 60 000 = 1,132096.",
        "Krok 3: Wyciągamy pierwiastek kwadratowy (ponieważ 1 + p/100 > 0): 1 + p/100 = √1,132096 = 1,064.",
        "Krok 4: Stąd p/100 = 0,064, czyli p = 6,4 (oprocentowanie wynosi 6,4% — odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z6": {
    "taskId": "mmap-2024-p0-12-z6",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Zamieniamy dzielenie ułamków na mnożenie przez odwrotność oraz rozkładamy mianownik x² − 1 ze wzoru na różnicę kwadratów: x² − 1 = (x − 1)(x + 1).",
        "Krok 2: Dla x ∉ {−1, 0, 1} otrzymujemy: [x / ((x − 1)(x + 1))] · [(x + 1) / (3x²)].",
        "Krok 3: Skracamy wspólne czynniki x oraz (x + 1): wynik to 1 / [3x(x − 1)] = 1 / (3x² − 3x) (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z7": {
    "taskId": "mmap-2024-p0-12-z7",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Podstawiamy x = −1 i y = 6 do pierwszego równania: a · (−1) + 3 · 6 = 20 ⇒ −a + 18 = 20 ⇒ a = −2.",
        "Krok 2: Podstawiamy x = −1 i y = 6 do drugiego równania: −1 + b · 6 = 5 ⇒ 6b = 6 ⇒ b = 1.",
        "Krok 3: Obliczamy iloczyn: a · b = (−2) · 1 = −2 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z8": {
    "taskId": "mmap-2024-p0-12-z8",
    "officialAnswer": "x = −6",
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Wyznaczamy dziedzinę równania (konieczne założenie): mianowniki muszą być różne od zera, więc x − 1 ≠ 0 oraz 2x − 2 ≠ 0, skąd x ≠ 1.",
        "Krok 2: Zauważamy, że 2x − 2 = 2(x − 1), i mnożymy obie strony równania przez 2(x − 1) (dla x ≠ 1): 2(x + 3) = x.",
        "Krok 3: Rozwiązujemy równanie liniowe: 2x + 6 = x ⇒ x = −6.",
        "Krok 4: Sprawdzamy z założeniem: liczba x = −6 spełnia warunek x ≠ 1, więc jest jedynym rozwiązaniem równania."
      ],
      "pointsBreakdown": "Zadanie za 3 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z9": {
    "taskId": "mmap-2024-p0-12-z9",
    "officialAnswer": "x ∈ [−1, 7]",
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Wymnażamy lewą stronę i przenosimy 7 na lewą stronę: x² − 6x − 7 ≤ 0.",
        "Krok 2: Obliczamy wyróżnik trójmianu kwadratowego: Δ = (−6)² − 4 · 1 · (−7) = 36 + 28 = 64, skąd √Δ = 8.",
        "Krok 3: Wyznaczamy miejsca zerowe trójmianu: x₁ = (6 − 8) / 2 = −1 oraz x₂ = (6 + 8) / 2 = 7.",
        "Krok 4: Ponieważ współczynnik przy x² jest dodatni (a = 1 > 0), ramiona paraboli są skierowane do góry. Wartości niedodatnie (≤ 0) funkcja przyjmuje dla x ∈ [−1, 7]."
      ],
      "pointsBreakdown": "Zadanie za 2 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z10": {
    "taskId": "mmap-2024-p0-12-z10",
    "officialAnswer": "1. (−4, 4] | 2. [−1, 3] | 3. (1, 3) | 4. (−4, −2]",
    "isInterval": true,
    "subAnswers": {
      "s1": {
        "accepted": [
          "(-4, 4]",
          "(-4,4]",
          "(−4, 4]",
          "(−4,4]"
        ],
        "label": "Dziedzina funkcji f",
        "points": 1
      },
      "s2": {
        "accepted": [
          "[-1, 3]",
          "[-1,3]",
          "[−1, 3]",
          "[−1,3]"
        ],
        "label": "Zbiór wartości funkcji f",
        "points": 1
      },
      "s3": {
        "accepted": [
          "(1, 3)",
          "(1,3)"
        ],
        "label": "Argumenty dla wartości ujemnych f(x) < 0",
        "points": 1
      },
      "s4": {
        "accepted": [
          "(-4, -2]",
          "(-4,-2]",
          "(−4, −2]",
          "(−4,−2]"
        ],
        "label": "Argumenty dla największej wartości funkcji f",
        "points": 1
      }
    },
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Dziedziną funkcji f jest suma przedziałów, na których została określona: (−4, −2] ∪ (−2, 2] ∪ (2, 4] = (−4, 4] (punkt (−4, 3) jest otwarty, a (4, 1) domknięty).",
        "Krok 2: Najmniejszą wartością przyjmowaną przez funkcję jest f(2) = −1, a największą wartością jest 3 (przyjmowana na (−4, −2]). Ponieważ wykres jest spójny na (2, 4] i (−2, 2], zbiór wartości to [−1, 3].",
        "Krok 3: Wykres funkcji leży pod osią Ox (f(x) < 0) między miejscami zerowymi x = 1 i x = 3 (bez samych miejsc zerowych), czyli dla x ∈ (1, 3).",
        "Krok 4: Największa wartość funkcji f wynosi 3 i jest przyjmowana wyłącznie dla argumentów x ∈ (−4, −2] (na odcinku poziomym y = 3 od punktu otwartego przy x = −4 do x = −2 włącznie)."
      ],
      "pointsBreakdown": "Zadanie za 4 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z11": {
    "taskId": "mmap-2024-p0-12-z11",
    "officialAnswer": "PF (s1: P, s2: F)",
    "acceptedValues": [
      "PF"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Prosta będąca wykresem funkcji liniowej f(x) = ax + b przechodzi przez punkty (0, 4) i (2, 0). Stąd b = 4 oraz 2a + 4 = 0 ⇒ a = −2. Zatem pierwsze stwierdzenie jest prawdziwe (P).",
        "Krok 2: Trójkąt ograniczony osiami układu współrzędnych i wykresem funkcji f jest trójkątem prostokątnym o wierzchołkach (0, 0), (2, 0), (0, 4), czyli o przyprostokątnych długości 2 i 4.",
        "Krok 3: Pole tego trójkąta wynosi P = 1/2 · 2 · 4 = 4 ≠ 8, więc drugie stwierdzenie jest fałszywe (F)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z12-1": {
    "taskId": "mmap-2024-p0-12-z12-1",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Wierzchołek paraboli ma współrzędne W = (3, 0), więc wzór funkcji ma postać kanoniczną f(x) = a(x − 3)².",
        "Krok 2: Parabola przechodzi przez punkt (0, −9), zatem f(0) = −9: a(0 − 3)² = −9 ⇒ 9a = −9 ⇒ a = −1 < 0.",
        "Krok 3: Ponieważ a < 0, ramiona paraboli są skierowane w dół, więc funkcja f rośnie dla x ∈ (−∞, 3] i maleje dla x ∈ [3, +∞) (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z12-2": {
    "taskId": "mmap-2024-p0-12-z12-2",
    "officialAnswer": "BD (B oraz D)",
    "acceptedValues": [
      "B",
      "D"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Z wierzchołka W = (3, 0) i punktu (0, −9) wyznaczamy współczynnik kierunkowy a = −1, otrzymując postać kanoniczną f(x) = −(x − 3)² (odpowiedź B).",
        "Krok 2: Przekształcamy wzór do postaci ogólnej: f(x) = −(x² − 6x + 9) = −x² + 6x − 9 (odpowiedź D).",
        "Krok 3: Poprawnym zestawem są odpowiedzi B oraz D."
      ],
      "pointsBreakdown": "Zadanie za 2 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z12-3": {
    "taskId": "mmap-2024-p0-12-z12-3",
    "officialAnswer": "FP (s1: F, s2: P)",
    "acceptedValues": [
      "FP"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Funkcja f(x) = −(x − 3)² przyjmuje wyłącznie wartości niedodatnie (f(x) ≤ 0), więc funkcja g(x) = f(x) − 1 = −(x − 3)² − 1 ≤ −1 < 0 dla każdego x ∈ ℝ.",
        "Krok 2: Ponieważ g(x) < 0 dla każdego x, funkcja g nie ma miejsc zerowych — pierwsze stwierdzenie jest fałszywe (F).",
        "Krok 3: Wykres funkcji g powstaje przez przesunięcie wykresu funkcji f o 1 jednostkę w dół (wzdłuż osi Oy), więc wierzchołek przechodzi na (3, −1), a osią symetrii pozostaje prosta x = 3 — drugie stwierdzenie jest prawdziwe (P)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z13": {
    "taskId": "mmap-2024-p0-12-z13",
    "officialAnswer": "FP (s1: F, s2: P)",
    "acceptedValues": [
      "FP"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Obliczamy wartość dla argumentu 36: f(36) = log₆ 36 = log₆(6²) = 2 ≠ 6. Zatem pierwsze stwierdzenie jest fałszywe (F).",
        "Krok 2: Ponieważ podstawa logarytmu wynosi a = 6 > 1, funkcja logarytmiczna f(x) = log₆ x jest funkcją rosnącą w całej swojej dziedzinie (0, +∞) — drugie stwierdzenie jest prawdziwe (P)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z14": {
    "taskId": "mmap-2024-p0-12-z14",
    "officialAnswer": "FP (s1: F, s2: P)",
    "acceptedValues": [
      "FP"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Obliczamy początkowe wyrazy ciągu: a₁ = 3 · (−1) + 10 = 7, a₂ = 3 · 1 + 10 = 13, a₃ = 7, a₄ = 13 itd.",
        "Krok 2: Badamy ilorazy kolejnych wyrazów: a₂ / a₁ = 13/7, natomiast a₃ / a₂ = 7/13 ≠ 13/7. Ciąg nie ma stałego ilorazu, więc nie jest geometryczny — pierwsze stwierdzenie jest fałszywe (F).",
        "Krok 3: Suma ośmiu początkowych wyrazów to 4 · (7 + 13) = 4 · 20 = 80 — drugie stwierdzenie jest prawdziwe (P)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z15": {
    "taskId": "mmap-2024-p0-12-z15",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Korzystamy z własności trzech kolejnych wyrazów ciągu arytmetycznego: 2 · a₂ = a₁ + a₃.",
        "Krok 2: Podstawiamy wyrazy ciągu: 2 · (4 + 2m) = 5m + m ⇒ 8 + 4m = 6m.",
        "Krok 3: Rozwiązujemy równanie: 2m = 8 ⇒ m = 4 (odpowiedź D; ciąg ma wówczas postać 20, 12, 4)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z16": {
    "taskId": "mmap-2024-p0-12-z16",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Obliczamy iloraz ciągu geometrycznego: q = a₃ / a₂ = (1/9) / (1/6) = 6/9 = 2/3.",
        "Krok 2: Obliczamy piąty wyraz ciągu: a₅ = a₃ · q² = (1/9) · (2/3)² = (1/9) · (4/9) = 4/81 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z17-1": {
    "taskId": "mmap-2024-p0-12-z17-1",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: W trójkącie prostokątnym ABC (kąt prosty przy wierzchołku A) przyprostokątną leżącą naprzeciw kąta ostrego ABC jest bok AC, a przeciwprostokątną jest bok BC.",
        "Krok 2: Z definicji sinusa kąta ostrego w trójkącie prostokątnym: sin(∠ABC) = |AC| / |BC| = √15 / 8 (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z17-2": {
    "taskId": "mmap-2024-p0-12-z17-2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Z twierdzenia Pitagorasa dla trójkąta prostokątnego ABC obliczamy długość boku AB: |AB|² + (√15)² = 8² ⇒ |AB|² = 64 − 15 = 49 ⇒ |AB| = 7.",
        "Krok 2: Ponieważ punkt D leży na odcinku AB i |BD| = 6, mamy |AD| = |AB| − |BD| = 7 − 6 = 1.",
        "Krok 3: W trójkącie prostokątnym ADC (kąt prosty przy wierzchołku A) obliczamy tangens kąta ostrego ADC: tg(∠ADC) = |AC| / |AD| = √15 / 1 = √15 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z18": {
    "taskId": "mmap-2024-p0-12-z18",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Korzystamy z jedynki trygonometrycznej sin² α + cos² α = 1: (√3 / 4)² + cos² α = 1 ⇒ 3/16 + cos² α = 1 ⇒ cos² α = 13/16.",
        "Krok 2: Ponieważ kąt α jest rozwarty (90° < α < 180°), cos α < 0, skąd otrzymujemy cos α = −√13 / 4 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z19": {
    "taskId": "mmap-2024-p0-12-z19",
    "officialAnswer": "P = 22,14 (lub 1107/50)",
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: W trójkącie prostokątnym ACB (∠ACB = 90°) znamy przeciwprostokątną |AB| = 7,5 oraz przyprostokątną |AC| = 6. Z twierdzenia Pitagorasa: |BC|² = 7,5² − 6² = 56,25 − 36 = 20,25 ⇒ |BC| = 4,5.",
        "Krok 2: Wysokość trapezu h = |AD| jest równa wysokości trójkąta ACB opuszczonej na przeciwprostokątną AB. Porównując dwa wzory na pole trójkąta ACB: 1/2 · |AB| · h = 1/2 · |AC| · |BC|, otrzymujemy 7,5 · h = 6 · 4,5 ⇒ h = 27 / 7,5 = 3,6.",
        "Krok 3: W trójkącie prostokątnym ADC (∠ADC = 90°) z twierdzenia Pitagorasa wyznaczamy krótszą podstawę CD: |CD|² = |AC|² − |AD|² = 6² − 3,6² = 36 − 12,96 = 23,04 ⇒ |CD| = 4,8.",
        "Krok 4: Obliczamy pole trapezu ABCD: P = ((|AB| + |CD|) / 2) · |AD| = ((7,5 + 4,8) / 2) · 3,6 = 6,15 · 3,6 = 22,14."
      ],
      "pointsBreakdown": "Zadanie za 4 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z20": {
    "taskId": "mmap-2024-p0-12-z20",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Kąt środkowy ASB oparty na tym samym łuku AB co kąt wpisany ACB ma miarę dwa razy większą: |∠ASB| = 2 · 60° = 120°.",
        "Krok 2: Obliczamy długość łuku AB dla r = 6: l = (120° / 360°) · 2πr = 1/3 · 2π · 6 = 4π (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z21": {
    "taskId": "mmap-2024-p0-12-z21",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Ponieważ A = (−2, −1) i C = (3, 4) są przeciwległymi wierzchołkami kwadratu, odcinek AC jest jego przekątną. Obliczamy jej długość: |AC| = √((3 − (−2))² + (4 − (−1))²) = √(5² + 5²) = √50 = 5√2.",
        "Krok 2: Z zależności między przekątną d i bokiem a kwadratu (d = a√2) mamy a√2 = 5√2 ⇒ a = 5 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z22": {
    "taskId": "mmap-2024-p0-12-z22",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Prosta l jest równoległa do prostej k: y = −7x + 3, więc ma ten sam współczynnik kierunkowy a = −7.",
        "Krok 2: Prosta l przecina oś Oy w punkcie (0, 6), więc jej wyraz wolny to b = 6, czyli l ma równanie y = −7x + 6.",
        "Krok 3: Punkt (1, p) należy do prostej l, więc p = −7 · 1 + 6 = −1 (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z23": {
    "taskId": "mmap-2024-p0-12-z23",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Okrąg o środku S = (x₀, y₀) i promieniu r nie ma punktów wspólnych z żadną z osi układu współrzędnych wtedy i tylko wtedy, gdy |x₀| > r oraz |y₀| > r.",
        "Krok 2: Sprawdzamy kolejne okręgi: o₁ ma S₁ = (1, 2) i r₁ = 1 (|x₀| = r₁, styczny do osi Oy); o₂ ma S₂ = (−1, −2) i r₂ = 3 (|x₀| < r₂ i |y₀| < r₂, przecina obie osie); o₄ ma S₄ = (−3, −4) i r₄ = 4 (|y₀| = r₄ i |x₀| < r₄, przecina Oy i jest styczny do Ox).",
        "Krok 3: Dla okręgu o₃ mamy S₃ = (3, 4) i r₃ = √4 = 2. Ponieważ |3| > 2 oraz |4| > 2, okrąg o₃ nie ma żadnego punktu wspólnego z osiami układu współrzędnych (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z24": {
    "taskId": "mmap-2024-p0-12-z24",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: W ostrosłupie prawidłowym czworokątnym o krawędzi podstawy a = 4 spodek wysokości leży w środku kwadratu, w odległości d = a/2 = 2 od środka każdej krawędzi podstawy.",
        "Krok 2: Wysokość ostrosłupa H, odcinek długości d = 2 oraz wysokość ściany bocznej tworzą trójkąt prostokątny z kątem α przy podstawie.",
        "Krok 3: Stosujemy funkcję tangens: tg α = H / d = H / 2 = 3 ⇒ H = 6 (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z25": {
    "taskId": "mmap-2024-p0-12-z25",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Trzy kolejne parzyste liczby naturalne, z których największą jest p, to: p − 4, p − 2 oraz p.",
        "Krok 2: Obliczamy objętość prostopadłościanu: V = p(p − 2)(p − 4) = p(p² − 6p + 8) = p³ − 6p² + 8p (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z26": {
    "taskId": "mmap-2024-p0-12-z26",
    "officialAnswer": "120°",
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Z wzoru na objętość stożka V = 1/3 · πr²H wyznaczamy promień podstawy r: 8π = 1/3 · πr² · 2 ⇒ 24 = 2r² ⇒ r² = 12 ⇒ r = 2√3.",
        "Krok 2: W przekroju osiowym stożka połowa kąta rozwarcia α spełnia zależność tg α = r / H = (2√3) / 2 = √3.",
        "Krok 3: Stąd α = 60°, więc miara całego kąta rozwarcia stożka wynosi 2α = 120°."
      ],
      "pointsBreakdown": "Zadanie za 2 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z27": {
    "taskId": "mmap-2024-p0-12-z27",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Liczba pięciocyfrowa nie może zaczynać się od cyfry 0, więc na pierwszej pozycji możemy wybrać jedną z 3 cyfr: 1, 2 lub 3.",
        "Krok 2: Na drugiej, trzeciej i czwartej pozycji może stać dowolna z 4 cyfr: 0, 1, 2 lub 3 (po 4 możliwości na każdej z trzech pozycji).",
        "Krok 3: Liczba musi być nieparzysta, więc na piątej pozycji może stać tylko 1 lub 3 (2 możliwości).",
        "Krok 4: Z reguły mnożenia szukanych liczb jest: 3 · 4 · 4 · 4 · 2 = 384 (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z28": {
    "taskId": "mmap-2024-p0-12-z28",
    "officialAnswer": "P(A) = 11/24",
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Przestrzeń zdarzeń elementarnych Ω to pary (c, d), gdzie c ∈ {1, 2, 3, 4, 5, 6} oraz d ∈ {7, 8, 9, 10}. Liczba wszystkich par wynosi |Ω| = 6 · 4 = 24.",
        "Krok 2: Wyznaczamy pary (c, d), dla których iloczyn c · d jest podzielny przez 4: gdy d = 8 — pasuje każde c ∈ C (6 par: (1, 8), (2, 8), (3, 8), (4, 8), (5, 8), (6, 8)); gdy d = 10 — c musi być parzyste (3 pary: (2, 10), (4, 10), (6, 10)); gdy d = 7 lub d = 9 — c musi być podzielne przez 4 (2 pary: (4, 7), (4, 9)).",
        "Krok 3: Łącznie zdarzeniu A sprzyja |A| = 6 + 3 + 2 = 11 par.",
        "Krok 4: Obliczamy prawdopodobieństwo: P(A) = |A| / |Ω| = 11/24."
      ],
      "pointsBreakdown": "Zadanie za 2 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z29": {
    "taskId": "mmap-2024-p0-12-z29",
    "officialAnswer": "1. 6,38 | 2. 6,5",
    "subAnswers": {
      "n1": {
        "accepted": [
          "6,38",
          "6.38",
          "319/50"
        ],
        "label": "Średnia arytmetyczna liczby przeczytanych książek",
        "points": 1
      },
      "n2": {
        "accepted": [
          "6,5",
          "6.5",
          "13/2"
        ],
        "label": "Mediana liczby przeczytanych książek",
        "points": 1
      }
    },
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Obliczamy łączną liczbę przeczytanych książek: 4 · 5 + 5 · 8 + 6 · 12 + 7 · 13 + 8 · 12 = 20 + 40 + 72 + 91 + 96 = 319.",
        "Krok 2: Dzielimy sumę przez liczbę wszystkich uczniów (5 + 8 + 12 + 13 + 12 = 50): średnia = 319 / 50 = 6,38.",
        "Krok 3: Ponieważ w grupie jest 50 uczniów (liczba parzysta), mediana jest średnią arytmetyczną 25. i 26. wyniku w niemalejąco uporządkowanym ciągu liczb.",
        "Krok 4: Sumując kolejne liczebności: wyniki 4, 5 i 6 zajmują pozycje 1..25 (5 + 8 + 12 = 25), więc 25. wynik to 6, a 26. wynik to 7. Stąd mediana wynosi (6 + 7) / 2 = 6,5."
      ],
      "pointsBreakdown": "Zadanie za 2 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2024-p0-12-z30": {
    "taskId": "mmap-2024-p0-12-z30",
    "officialAnswer": "P(x) = −26x² + 96x, dziedzina D = (0, 3), długość krawędzi x = 24/13",
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Oznaczmy |AB| = x, |AE| = 3x oraz |BC| = y. Z warunku sumy długości wszystkich 12 krawędzi prostopadłościanu otrzymujemy 4(x + y + 3x) = 48 ⇒ 4x + y = 12 ⇒ y = 12 − 4x.",
        "Krok 2: Wszystkie długości krawędzi muszą być dodatnie: x > 0, 3x > 0 oraz 12 − 4x > 0 ⇒ x < 3. Zatem dziedziną funkcji P jest przedział D = (0, 3).",
        "Krok 3: Zapisujemy pole powierzchni całkowitej: P(x) = 2(x · y + x · 3x + y · 3x) = 2[x(12 − 4x) + 3x² + 3x(12 − 4x)] = 2(12x − 4x² + 3x² + 36x − 12x²) = 2(−13x² + 48x) = −26x² + 96x.",
        "Krok 4: Wykres funkcji kwadratowej P(x) = −26x² + 96x jest fragmentem paraboli o ramionach skierowanych w dół (a = −26 < 0), więc największą wartość osiąga w wierzchołku dla x = −96 / (2 · (−26)) = 96 / 52 = 24/13. Ponieważ 24/13 ∈ (0, 3), szukana długość krawędzi AB wynosi x = 24/13."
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
