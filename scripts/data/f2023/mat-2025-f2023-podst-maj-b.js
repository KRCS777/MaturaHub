(function (global) {
  'use strict';

  // Zweryfikowany arkusz: mat-2025-f2023-podst-maj-b
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mmap-2025-p0b-z1",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "1",
    "orderIndex": 1,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba (√32 − √2)² jest równa",
    "options": [
      {
        "key": "A",
        "label": "34"
      },
      {
        "key": "B",
        "label": "30"
      },
      {
        "key": "C",
        "label": "18"
      },
      {
        "key": "D",
        "label": "16"
      }
    ],
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z2",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "2",
    "orderIndex": 2,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba (5¹² + 5¹³ + 5¹⁴) / 5¹² jest równa",
    "options": [
      {
        "key": "A",
        "label": "5¹²"
      },
      {
        "key": "B",
        "label": "5²⁷"
      },
      {
        "key": "C",
        "label": "30"
      },
      {
        "key": "D",
        "label": "31"
      }
    ],
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z3",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "3",
    "orderIndex": 3,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba log₃ 108 − 2 log₃ 2 jest równa",
    "options": [
      {
        "key": "A",
        "label": "log₃ 104"
      },
      {
        "key": "B",
        "label": "2 log₃ 54"
      },
      {
        "key": "C",
        "label": "3"
      },
      {
        "key": "D",
        "label": "9"
      }
    ],
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z4",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "4",
    "orderIndex": 4,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Dla każdej liczby rzeczywistej x wartość wyrażenia (3x + 2)² − (2x − 3)² jest równa wartości wyrażenia",
    "options": [
      {
        "key": "A",
        "label": "5x² − 5"
      },
      {
        "key": "B",
        "label": "5x² + 13"
      },
      {
        "key": "C",
        "label": "5x² + 24x − 13"
      },
      {
        "key": "D",
        "label": "5x² + 24x − 5"
      }
    ],
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z5",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "5",
    "orderIndex": 5,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Wykaż, że dla każdej nieparzystej liczby naturalnej n liczba 3n² + 2n + 7 jest podzielna przez 4.",
    "mathExpression": "3n² + 2n + 7  (n ∈ ℕ, n nieparzyste)",
    "placeholder": "Zapisz założenie n = 2l + 1 (l ∈ ℤ, l ≥ 0), przekształć wyrażenie i wykaż podzielność przez 4...",
    "pdfPage": 6,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z6",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "6",
    "orderIndex": 6,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dana jest nierówność 3 − 2(1 − 2x) ≥ 2x − 17. Na którym rysunku poprawnie zaznaczono na osi liczbowej zbiór wszystkich liczb rzeczywistych spełniających powyższą nierówność? Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "3 − 2(1 − 2x) ≥ 2x − 17",
    "figureSvg": "<svg viewBox=\"0 0 380 180\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Cztery osie liczbowe A, B, C, D ze zbiorami rozwiązań o krańcach w punkcie 3 lub minus 9\"><text x=\"8\" y=\"27\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">A.</text><rect x=\"36\" y=\"13\" width=\"256\" height=\"10\" fill=\"currentColor\" fill-opacity=\"0.22\"/><line x1=\"36\" y1=\"23\" x2=\"364\" y2=\"23\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"364,23 357,19 357,27\" fill=\"currentColor\"/><g stroke=\"currentColor\" stroke-width=\"1\"><line x1=\"58\" y1=\"20\" x2=\"58\" y2=\"26\"/><line x1=\"76\" y1=\"20\" x2=\"76\" y2=\"26\"/><line x1=\"94\" y1=\"20\" x2=\"94\" y2=\"26\"/><line x1=\"112\" y1=\"20\" x2=\"112\" y2=\"26\"/><line x1=\"130\" y1=\"20\" x2=\"130\" y2=\"26\"/><line x1=\"148\" y1=\"20\" x2=\"148\" y2=\"26\"/><line x1=\"166\" y1=\"20\" x2=\"166\" y2=\"26\"/><line x1=\"184\" y1=\"20\" x2=\"184\" y2=\"26\"/><line x1=\"202\" y1=\"20\" x2=\"202\" y2=\"26\"/><line x1=\"220\" y1=\"20\" x2=\"220\" y2=\"26\"/><line x1=\"238\" y1=\"20\" x2=\"238\" y2=\"26\"/><line x1=\"256\" y1=\"20\" x2=\"256\" y2=\"26\"/><line x1=\"274\" y1=\"20\" x2=\"274\" y2=\"26\"/><line x1=\"292\" y1=\"20\" x2=\"292\" y2=\"26\"/><line x1=\"310\" y1=\"20\" x2=\"310\" y2=\"26\"/><line x1=\"328\" y1=\"20\" x2=\"328\" y2=\"26\"/><line x1=\"346\" y1=\"20\" x2=\"346\" y2=\"26\"/></g><circle cx=\"292\" cy=\"23\" r=\"3.8\" fill=\"currentColor\"/><text x=\"235\" y=\"38\" font-size=\"10\" fill=\"currentColor\">0</text><text x=\"253\" y=\"38\" font-size=\"10\" fill=\"currentColor\">1</text><text x=\"289\" y=\"38\" font-size=\"10\" fill=\"currentColor\">3</text><text x=\"360\" y=\"38\" font-size=\"10\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"8\" y=\"71\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">B.</text><rect x=\"292\" y=\"57\" width=\"64\" height=\"10\" fill=\"currentColor\" fill-opacity=\"0.22\"/><line x1=\"36\" y1=\"67\" x2=\"364\" y2=\"67\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"364,67 357,63 357,71\" fill=\"currentColor\"/><g stroke=\"currentColor\" stroke-width=\"1\"><line x1=\"58\" y1=\"64\" x2=\"58\" y2=\"70\"/><line x1=\"76\" y1=\"64\" x2=\"76\" y2=\"70\"/><line x1=\"94\" y1=\"64\" x2=\"94\" y2=\"70\"/><line x1=\"112\" y1=\"64\" x2=\"112\" y2=\"70\"/><line x1=\"130\" y1=\"64\" x2=\"130\" y2=\"70\"/><line x1=\"148\" y1=\"64\" x2=\"148\" y2=\"70\"/><line x1=\"166\" y1=\"64\" x2=\"166\" y2=\"70\"/><line x1=\"184\" y1=\"64\" x2=\"184\" y2=\"70\"/><line x1=\"202\" y1=\"64\" x2=\"202\" y2=\"70\"/><line x1=\"220\" y1=\"64\" x2=\"220\" y2=\"70\"/><line x1=\"238\" y1=\"64\" x2=\"238\" y2=\"70\"/><line x1=\"256\" y1=\"64\" x2=\"256\" y2=\"70\"/><line x1=\"274\" y1=\"64\" x2=\"274\" y2=\"70\"/><line x1=\"292\" y1=\"64\" x2=\"292\" y2=\"70\"/><line x1=\"310\" y1=\"64\" x2=\"310\" y2=\"70\"/><line x1=\"328\" y1=\"64\" x2=\"328\" y2=\"70\"/><line x1=\"346\" y1=\"64\" x2=\"346\" y2=\"70\"/></g><circle cx=\"292\" cy=\"67\" r=\"3.8\" fill=\"currentColor\"/><text x=\"235\" y=\"82\" font-size=\"10\" fill=\"currentColor\">0</text><text x=\"253\" y=\"82\" font-size=\"10\" fill=\"currentColor\">1</text><text x=\"289\" y=\"82\" font-size=\"10\" fill=\"currentColor\">3</text><text x=\"360\" y=\"82\" font-size=\"10\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"8\" y=\"115\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">C.</text><rect x=\"36\" y=\"101\" width=\"40\" height=\"10\" fill=\"currentColor\" fill-opacity=\"0.22\"/><line x1=\"36\" y1=\"111\" x2=\"364\" y2=\"111\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"364,111 357,107 357,115\" fill=\"currentColor\"/><g stroke=\"currentColor\" stroke-width=\"1\"><line x1=\"58\" y1=\"108\" x2=\"58\" y2=\"114\"/><line x1=\"76\" y1=\"108\" x2=\"76\" y2=\"114\"/><line x1=\"94\" y1=\"108\" x2=\"94\" y2=\"114\"/><line x1=\"112\" y1=\"108\" x2=\"112\" y2=\"114\"/><line x1=\"130\" y1=\"108\" x2=\"130\" y2=\"114\"/><line x1=\"148\" y1=\"108\" x2=\"148\" y2=\"114\"/><line x1=\"166\" y1=\"108\" x2=\"166\" y2=\"114\"/><line x1=\"184\" y1=\"108\" x2=\"184\" y2=\"114\"/><line x1=\"202\" y1=\"108\" x2=\"202\" y2=\"114\"/><line x1=\"220\" y1=\"108\" x2=\"220\" y2=\"114\"/><line x1=\"238\" y1=\"108\" x2=\"238\" y2=\"114\"/><line x1=\"256\" y1=\"108\" x2=\"256\" y2=\"114\"/><line x1=\"274\" y1=\"108\" x2=\"274\" y2=\"114\"/><line x1=\"292\" y1=\"108\" x2=\"292\" y2=\"114\"/><line x1=\"310\" y1=\"108\" x2=\"310\" y2=\"114\"/><line x1=\"328\" y1=\"108\" x2=\"328\" y2=\"114\"/><line x1=\"346\" y1=\"108\" x2=\"346\" y2=\"114\"/></g><circle cx=\"76\" cy=\"111\" r=\"3.8\" fill=\"currentColor\"/><text x=\"68\" y=\"126\" font-size=\"10\" fill=\"currentColor\">−9</text><text x=\"235\" y=\"126\" font-size=\"10\" fill=\"currentColor\">0</text><text x=\"253\" y=\"126\" font-size=\"10\" fill=\"currentColor\">1</text><text x=\"360\" y=\"126\" font-size=\"10\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"8\" y=\"159\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">D.</text><rect x=\"76\" y=\"145\" width=\"280\" height=\"10\" fill=\"currentColor\" fill-opacity=\"0.22\"/><line x1=\"36\" y1=\"155\" x2=\"364\" y2=\"155\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"364,155 357,151 357,159\" fill=\"currentColor\"/><g stroke=\"currentColor\" stroke-width=\"1\"><line x1=\"58\" y1=\"152\" x2=\"58\" y2=\"158\"/><line x1=\"76\" y1=\"152\" x2=\"76\" y2=\"158\"/><line x1=\"94\" y1=\"152\" x2=\"94\" y2=\"158\"/><line x1=\"112\" y1=\"152\" x2=\"112\" y2=\"158\"/><line x1=\"130\" y1=\"152\" x2=\"130\" y2=\"158\"/><line x1=\"148\" y1=\"152\" x2=\"148\" y2=\"158\"/><line x1=\"166\" y1=\"152\" x2=\"166\" y2=\"158\"/><line x1=\"184\" y1=\"152\" x2=\"184\" y2=\"158\"/><line x1=\"202\" y1=\"152\" x2=\"202\" y2=\"158\"/><line x1=\"220\" y1=\"152\" x2=\"220\" y2=\"158\"/><line x1=\"238\" y1=\"152\" x2=\"238\" y2=\"158\"/><line x1=\"256\" y1=\"152\" x2=\"256\" y2=\"158\"/><line x1=\"274\" y1=\"152\" x2=\"274\" y2=\"158\"/><line x1=\"292\" y1=\"152\" x2=\"292\" y2=\"158\"/><line x1=\"310\" y1=\"152\" x2=\"310\" y2=\"158\"/><line x1=\"328\" y1=\"152\" x2=\"328\" y2=\"158\"/><line x1=\"346\" y1=\"152\" x2=\"346\" y2=\"158\"/></g><circle cx=\"76\" cy=\"155\" r=\"3.8\" fill=\"currentColor\"/><text x=\"68\" y=\"170\" font-size=\"10\" fill=\"currentColor\">−9</text><text x=\"235\" y=\"170\" font-size=\"10\" fill=\"currentColor\">0</text><text x=\"253\" y=\"170\" font-size=\"10\" fill=\"currentColor\">1</text><text x=\"360\" y=\"170\" font-size=\"10\" font-style=\"italic\" fill=\"currentColor\">x</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "Rysunek A: przedział (−∞, 3]"
      },
      {
        "key": "B",
        "label": "Rysunek B: przedział [3, +∞)"
      },
      {
        "key": "C",
        "label": "Rysunek C: przedział (−∞, −9]"
      },
      {
        "key": "D",
        "label": "Rysunek D: przedział [−9, +∞)"
      }
    ],
    "pdfPage": 7,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2025-p0b-z7",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "7",
    "orderIndex": 7,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Równanie 2x(x + 3)(x² + 25) = 0 w zbiorze liczb rzeczywistych ma dokładnie",
    "options": [
      {
        "key": "A",
        "label": "dwa rozwiązania: (−3) oraz 0."
      },
      {
        "key": "B",
        "label": "dwa rozwiązania: (−3) oraz 2."
      },
      {
        "key": "C",
        "label": "trzy rozwiązania: (−5), (−3) oraz 0."
      },
      {
        "key": "D",
        "label": "cztery rozwiązania: (−5), (−3), 0 oraz 5."
      }
    ],
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z8",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "8",
    "orderIndex": 8,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dla każdej liczby rzeczywistej x różnej od (−2) oraz różnej od 0 wartość wyrażenia jest równa wartości wyrażenia. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "((x² + x) / (x² + 4x + 4)) · ((x + 2) / x)",
    "options": [
      {
        "key": "A",
        "label": "2x / (x + 2)"
      },
      {
        "key": "B",
        "label": "(x + 1) / (x + 2)"
      },
      {
        "key": "C",
        "label": "(x + 1) / (4x + 5)"
      },
      {
        "key": "D",
        "label": "(x + 2) / (4x + 4)"
      }
    ],
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z9",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "9",
    "orderIndex": 9,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Zarząd firmy wydzielił z budżetu kwotę 1 200 000 złotych łącznie na projekty badawcze dla dwóch zespołów: A i B. W pierwszym półroczu realizacji tych projektów oba zespoły wykorzystały łącznie 146 700 złotych – zespół A wykorzystał 13% przyznanych mu środków, a zespół B wykorzystał 11% przyznanych mu środków. Oblicz kwotę przyznaną zespołowi A na realizację projektu badawczego. Zapisz obliczenia.",
    "mathExpression": "x + y = 1 200 000,  0,13x + 0,11y = 146 700",
    "placeholder": "Zapisz układ równań, rozwiązanie oraz odpowiedź końcową (w zł)...",
    "pdfPage": 9,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z10",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "10",
    "orderIndex": 10,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Rozwiąż nierówność. Zapisz obliczenia.",
    "mathExpression": "3(2x² + 1) < 11x",
    "placeholder": "Przekształć nierówność do postaci ogólnej 6x² − 11x + 3 < 0, wyznacz miejsca zerowe i zbiór rozwiązań...",
    "pdfPage": 10,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z11",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "11",
    "orderIndex": 11,
    "type": "text",
    "maxPoints": 4,
    "prompt": "Funkcja f jest określona następująco: f(x) = x + 5 dla x ∈ [−4, −2], f(x) = 3 dla x ∈ (−2, 2] oraz f(x) = −3x + 9 dla x ∈ (2, 4). Wykres funkcji y = f(x) przedstawiono w kartezjańskim układzie współrzędnych (x, y) na rysunku poniżej. Uzupełnij zdania. Wpisz odpowiednie przedziały w wykropkowanych miejscach, aby zdania były prawdziwe.",
    "mathExpression": "f(x) = { x + 5 dla x ∈ [−4, −2];  3 dla x ∈ (−2, 2];  −3x + 9 dla x ∈ (2, 4) }",
    "figureSvg": "<svg viewBox=\"0 0 280 280\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji przedziałami: od punktu (-4, 1) do (-2, 3), stała 3 na (-2, 2], od (2, 3) do punktu otwartego (4, -3)\"><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"250\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"250\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"250\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"250\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"250\" y2=\"118\"/><line x1=\"30\" y1=\"162\" x2=\"250\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"250\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"250\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"250\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"250\" y2=\"250\"/></g><line x1=\"18\" y1=\"140\" x2=\"266\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"266,140 259,136 259,144\" fill=\"currentColor\"/><line x1=\"140\" y1=\"262\" x2=\"140\" y2=\"14\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,14 136,21 144,21\" fill=\"currentColor\"/><g stroke=\"currentColor\" stroke-width=\"1\"><line x1=\"30\" y1=\"137\" x2=\"30\" y2=\"143\"/><line x1=\"52\" y1=\"137\" x2=\"52\" y2=\"143\"/><line x1=\"74\" y1=\"137\" x2=\"74\" y2=\"143\"/><line x1=\"96\" y1=\"137\" x2=\"96\" y2=\"143\"/><line x1=\"118\" y1=\"137\" x2=\"118\" y2=\"143\"/><line x1=\"162\" y1=\"137\" x2=\"162\" y2=\"143\"/><line x1=\"184\" y1=\"137\" x2=\"184\" y2=\"143\"/><line x1=\"206\" y1=\"137\" x2=\"206\" y2=\"143\"/><line x1=\"228\" y1=\"137\" x2=\"228\" y2=\"143\"/><line x1=\"250\" y1=\"137\" x2=\"250\" y2=\"143\"/><line x1=\"137\" y1=\"30\" x2=\"143\" y2=\"30\"/><line x1=\"137\" y1=\"52\" x2=\"143\" y2=\"52\"/><line x1=\"137\" y1=\"74\" x2=\"143\" y2=\"74\"/><line x1=\"137\" y1=\"96\" x2=\"143\" y2=\"96\"/><line x1=\"137\" y1=\"118\" x2=\"143\" y2=\"118\"/><line x1=\"137\" y1=\"162\" x2=\"143\" y2=\"162\"/><line x1=\"137\" y1=\"184\" x2=\"143\" y2=\"184\"/><line x1=\"137\" y1=\"206\" x2=\"143\" y2=\"206\"/><line x1=\"137\" y1=\"228\" x2=\"143\" y2=\"228\"/><line x1=\"137\" y1=\"250\" x2=\"143\" y2=\"250\"/></g><g font-size=\"9\" fill=\"currentColor\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"30\" y=\"154\" text-anchor=\"middle\">−5</text><text x=\"52\" y=\"154\" text-anchor=\"middle\">−4</text><text x=\"74\" y=\"154\" text-anchor=\"middle\">−3</text><text x=\"96\" y=\"154\" text-anchor=\"middle\">−2</text><text x=\"118\" y=\"154\" text-anchor=\"middle\">−1</text><text x=\"134\" y=\"153\" text-anchor=\"end\">0</text><text x=\"162\" y=\"154\" text-anchor=\"middle\">1</text><text x=\"184\" y=\"154\" text-anchor=\"middle\">2</text><text x=\"206\" y=\"154\" text-anchor=\"middle\">3</text><text x=\"228\" y=\"154\" text-anchor=\"middle\">4</text><text x=\"250\" y=\"154\" text-anchor=\"middle\">5</text><text x=\"133\" y=\"33\" text-anchor=\"end\">5</text><text x=\"133\" y=\"55\" text-anchor=\"end\">4</text><text x=\"133\" y=\"77\" text-anchor=\"end\">3</text><text x=\"133\" y=\"99\" text-anchor=\"end\">2</text><text x=\"133\" y=\"121\" text-anchor=\"end\">1</text><text x=\"133\" y=\"165\" text-anchor=\"end\">−1</text><text x=\"133\" y=\"187\" text-anchor=\"end\">−2</text><text x=\"133\" y=\"209\" text-anchor=\"end\">−3</text><text x=\"133\" y=\"231\" text-anchor=\"end\">−4</text><text x=\"133\" y=\"253\" text-anchor=\"end\">−5</text></g><text x=\"263\" y=\"153\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"146\" y=\"22\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><polyline points=\"52,118 96,74 184,74 228,206\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"52\" cy=\"118\" r=\"3.8\" fill=\"currentColor\"/><circle cx=\"228\" cy=\"206\" r=\"3.8\" fill=\"var(--bg-subtle, #ffffff)\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"162\" y=\"64\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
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
        "label": "3. Zbiorem wszystkich argumentów, dla których funkcja f przyjmuje wartości dodatnie, jest przedział:",
        "placeholder": "Wpisz przedział..."
      },
      {
        "id": "s4",
        "label": "4. Zbiorem wszystkich rozwiązań równania f(x) = 3 jest przedział:",
        "placeholder": "Wpisz przedział..."
      }
    ],
    "pdfPage": 11,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2025-p0b-z12-1",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "12.1",
    "orderIndex": 12,
    "type": "open",
    "maxPoints": 2,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment paraboli, która jest wykresem funkcji kwadratowej f (zobacz rysunek). Wierzchołek tej paraboli ma współrzędne (3, 6). Ta parabola przecina oś Oy w punkcie o współrzędnych (0, 3). Wyznacz wzór funkcji f w postaci kanonicznej. Zapisz obliczenia.",
    "mathExpression": "W = (3, 6),  f(0) = 3",
    "figureSvg": "<svg viewBox=\"0 0 260 250\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Fragment paraboli y = f(x) o wierzchołku (3, 6) przechodzącej przez punkt (0, 3)\"><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.8\"><line x1=\"26\" y1=\"24\" x2=\"26\" y2=\"236\"/><line x1=\"52\" y1=\"24\" x2=\"52\" y2=\"236\"/><line x1=\"78\" y1=\"24\" x2=\"78\" y2=\"236\"/><line x1=\"130\" y1=\"24\" x2=\"130\" y2=\"236\"/><line x1=\"156\" y1=\"24\" x2=\"156\" y2=\"236\"/><line x1=\"182\" y1=\"24\" x2=\"182\" y2=\"236\"/><line x1=\"208\" y1=\"24\" x2=\"208\" y2=\"236\"/><line x1=\"234\" y1=\"24\" x2=\"234\" y2=\"236\"/><line x1=\"26\" y1=\"34\" x2=\"234\" y2=\"34\"/><line x1=\"26\" y1=\"60\" x2=\"234\" y2=\"60\"/><line x1=\"26\" y1=\"86\" x2=\"234\" y2=\"86\"/><line x1=\"26\" y1=\"112\" x2=\"234\" y2=\"112\"/><line x1=\"26\" y1=\"138\" x2=\"234\" y2=\"138\"/><line x1=\"26\" y1=\"164\" x2=\"234\" y2=\"164\"/><line x1=\"26\" y1=\"216\" x2=\"234\" y2=\"216\"/><line x1=\"26\" y1=\"242\" x2=\"234\" y2=\"242\"/></g><line x1=\"14\" y1=\"190\" x2=\"250\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"250,190 243,186 243,194\" fill=\"currentColor\"/><line x1=\"104\" y1=\"246\" x2=\"104\" y2=\"12\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"104,12 100,19 108,19\" fill=\"currentColor\"/><g stroke=\"currentColor\" stroke-width=\"1\"><line x1=\"26\" y1=\"187\" x2=\"26\" y2=\"193\"/><line x1=\"52\" y1=\"187\" x2=\"52\" y2=\"193\"/><line x1=\"78\" y1=\"187\" x2=\"78\" y2=\"193\"/><line x1=\"130\" y1=\"187\" x2=\"130\" y2=\"193\"/><line x1=\"156\" y1=\"187\" x2=\"156\" y2=\"193\"/><line x1=\"182\" y1=\"187\" x2=\"182\" y2=\"193\"/><line x1=\"208\" y1=\"187\" x2=\"208\" y2=\"193\"/><line x1=\"234\" y1=\"187\" x2=\"234\" y2=\"193\"/><line x1=\"101\" y1=\"34\" x2=\"107\" y2=\"34\"/><line x1=\"101\" y1=\"60\" x2=\"107\" y2=\"60\"/><line x1=\"101\" y1=\"86\" x2=\"107\" y2=\"86\"/><line x1=\"101\" y1=\"112\" x2=\"107\" y2=\"112\"/><line x1=\"101\" y1=\"138\" x2=\"107\" y2=\"138\"/><line x1=\"101\" y1=\"164\" x2=\"107\" y2=\"164\"/><line x1=\"101\" y1=\"216\" x2=\"107\" y2=\"216\"/><line x1=\"101\" y1=\"242\" x2=\"107\" y2=\"242\"/></g><g font-size=\"9\" fill=\"currentColor\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"26\" y=\"204\" text-anchor=\"middle\">−3</text><text x=\"52\" y=\"204\" text-anchor=\"middle\">−2</text><text x=\"78\" y=\"204\" text-anchor=\"middle\">−1</text><text x=\"98\" y=\"203\" text-anchor=\"end\">0</text><text x=\"130\" y=\"204\" text-anchor=\"middle\">1</text><text x=\"156\" y=\"204\" text-anchor=\"middle\">2</text><text x=\"182\" y=\"204\" text-anchor=\"middle\">3</text><text x=\"208\" y=\"204\" text-anchor=\"middle\">4</text><text x=\"234\" y=\"204\" text-anchor=\"middle\">5</text><text x=\"97\" y=\"37\" text-anchor=\"end\">6</text><text x=\"97\" y=\"63\" text-anchor=\"end\">5</text><text x=\"97\" y=\"89\" text-anchor=\"end\">4</text><text x=\"97\" y=\"115\" text-anchor=\"end\">3</text><text x=\"97\" y=\"141\" text-anchor=\"end\">2</text><text x=\"97\" y=\"167\" text-anchor=\"end\">1</text><text x=\"97\" y=\"219\" text-anchor=\"end\">−1</text><text x=\"97\" y=\"245\" text-anchor=\"end\">−2</text></g><text x=\"247\" y=\"203\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"110\" y=\"20\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M 54.6,242.1 Q 144.3,-50.9 234,68.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"/><text x=\"166\" y=\"80\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "placeholder": "Zapisz postać kanoniczną f(x) = a(x − p)² + q oraz oblicz współczynnik a...",
    "pdfPage": 12,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2025-p0b-z12-2",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "12.2",
    "orderIndex": 13,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment paraboli, która jest wykresem funkcji kwadratowej f. Wierzchołek tej paraboli ma współrzędne (3, 6), a parabola przecina oś Oy w punkcie o współrzędnych (0, 3). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Osią symetrii wykresu funkcji f jest prosta o równaniu",
    "figureSvg": "<svg viewBox=\"0 0 260 250\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Fragment paraboli y = f(x) o wierzchołku (3, 6) przechodzącej przez punkt (0, 3)\"><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.8\"><line x1=\"26\" y1=\"24\" x2=\"26\" y2=\"236\"/><line x1=\"52\" y1=\"24\" x2=\"52\" y2=\"236\"/><line x1=\"78\" y1=\"24\" x2=\"78\" y2=\"236\"/><line x1=\"130\" y1=\"24\" x2=\"130\" y2=\"236\"/><line x1=\"156\" y1=\"24\" x2=\"156\" y2=\"236\"/><line x1=\"182\" y1=\"24\" x2=\"182\" y2=\"236\"/><line x1=\"208\" y1=\"24\" x2=\"208\" y2=\"236\"/><line x1=\"234\" y1=\"24\" x2=\"234\" y2=\"236\"/><line x1=\"26\" y1=\"34\" x2=\"234\" y2=\"34\"/><line x1=\"26\" y1=\"60\" x2=\"234\" y2=\"60\"/><line x1=\"26\" y1=\"86\" x2=\"234\" y2=\"86\"/><line x1=\"26\" y1=\"112\" x2=\"234\" y2=\"112\"/><line x1=\"26\" y1=\"138\" x2=\"234\" y2=\"138\"/><line x1=\"26\" y1=\"164\" x2=\"234\" y2=\"164\"/><line x1=\"26\" y1=\"216\" x2=\"234\" y2=\"216\"/><line x1=\"26\" y1=\"242\" x2=\"234\" y2=\"242\"/></g><line x1=\"14\" y1=\"190\" x2=\"250\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"250,190 243,186 243,194\" fill=\"currentColor\"/><line x1=\"104\" y1=\"246\" x2=\"104\" y2=\"12\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"104,12 100,19 108,19\" fill=\"currentColor\"/><g stroke=\"currentColor\" stroke-width=\"1\"><line x1=\"26\" y1=\"187\" x2=\"26\" y2=\"193\"/><line x1=\"52\" y1=\"187\" x2=\"52\" y2=\"193\"/><line x1=\"78\" y1=\"187\" x2=\"78\" y2=\"193\"/><line x1=\"130\" y1=\"187\" x2=\"130\" y2=\"193\"/><line x1=\"156\" y1=\"187\" x2=\"156\" y2=\"193\"/><line x1=\"182\" y1=\"187\" x2=\"182\" y2=\"193\"/><line x1=\"208\" y1=\"187\" x2=\"208\" y2=\"193\"/><line x1=\"234\" y1=\"187\" x2=\"234\" y2=\"193\"/><line x1=\"101\" y1=\"34\" x2=\"107\" y2=\"34\"/><line x1=\"101\" y1=\"60\" x2=\"107\" y2=\"60\"/><line x1=\"101\" y1=\"86\" x2=\"107\" y2=\"86\"/><line x1=\"101\" y1=\"112\" x2=\"107\" y2=\"112\"/><line x1=\"101\" y1=\"138\" x2=\"107\" y2=\"138\"/><line x1=\"101\" y1=\"164\" x2=\"107\" y2=\"164\"/><line x1=\"101\" y1=\"216\" x2=\"107\" y2=\"216\"/><line x1=\"101\" y1=\"242\" x2=\"107\" y2=\"242\"/></g><g font-size=\"9\" fill=\"currentColor\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"26\" y=\"204\" text-anchor=\"middle\">−3</text><text x=\"52\" y=\"204\" text-anchor=\"middle\">−2</text><text x=\"78\" y=\"204\" text-anchor=\"middle\">−1</text><text x=\"98\" y=\"203\" text-anchor=\"end\">0</text><text x=\"130\" y=\"204\" text-anchor=\"middle\">1</text><text x=\"156\" y=\"204\" text-anchor=\"middle\">2</text><text x=\"182\" y=\"204\" text-anchor=\"middle\">3</text><text x=\"208\" y=\"204\" text-anchor=\"middle\">4</text><text x=\"234\" y=\"204\" text-anchor=\"middle\">5</text><text x=\"97\" y=\"37\" text-anchor=\"end\">6</text><text x=\"97\" y=\"63\" text-anchor=\"end\">5</text><text x=\"97\" y=\"89\" text-anchor=\"end\">4</text><text x=\"97\" y=\"115\" text-anchor=\"end\">3</text><text x=\"97\" y=\"141\" text-anchor=\"end\">2</text><text x=\"97\" y=\"167\" text-anchor=\"end\">1</text><text x=\"97\" y=\"219\" text-anchor=\"end\">−1</text><text x=\"97\" y=\"245\" text-anchor=\"end\">−2</text></g><text x=\"247\" y=\"203\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"110\" y=\"20\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M 54.6,242.1 Q 144.3,-50.9 234,68.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"/><text x=\"166\" y=\"80\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "x = −3"
      },
      {
        "key": "B",
        "label": "x = 3"
      },
      {
        "key": "C",
        "label": "y = −6"
      },
      {
        "key": "D",
        "label": "y = 6"
      }
    ],
    "pdfPage": 13,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2025-p0b-z12-3",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "12.3",
    "orderIndex": 14,
    "type": "numeric",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment paraboli, która jest wykresem funkcji kwadratowej f o wierzchołku (3, 6) i punkcie przecięcia z osią Oy równym (0, 3). Funkcja g jest określona dla każdej liczby rzeczywistej x wzorem g(x) = f(x) − 3. Liczby x₁ oraz x₂ są różnymi miejscami zerowymi funkcji g. Uzupełnij zdanie. Wpisz odpowiednią liczbę w wykropkowanym miejscu, aby zdanie było prawdziwe.",
    "mathExpression": "Suma x₁ + x₂ jest równa",
    "figureSvg": "<svg viewBox=\"0 0 260 250\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Fragment paraboli y = f(x) o wierzchołku (3, 6) przechodzącej przez punkt (0, 3)\"><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.8\"><line x1=\"26\" y1=\"24\" x2=\"26\" y2=\"236\"/><line x1=\"52\" y1=\"24\" x2=\"52\" y2=\"236\"/><line x1=\"78\" y1=\"24\" x2=\"78\" y2=\"236\"/><line x1=\"130\" y1=\"24\" x2=\"130\" y2=\"236\"/><line x1=\"156\" y1=\"24\" x2=\"156\" y2=\"236\"/><line x1=\"182\" y1=\"24\" x2=\"182\" y2=\"236\"/><line x1=\"208\" y1=\"24\" x2=\"208\" y2=\"236\"/><line x1=\"234\" y1=\"24\" x2=\"234\" y2=\"236\"/><line x1=\"26\" y1=\"34\" x2=\"234\" y2=\"34\"/><line x1=\"26\" y1=\"60\" x2=\"234\" y2=\"60\"/><line x1=\"26\" y1=\"86\" x2=\"234\" y2=\"86\"/><line x1=\"26\" y1=\"112\" x2=\"234\" y2=\"112\"/><line x1=\"26\" y1=\"138\" x2=\"234\" y2=\"138\"/><line x1=\"26\" y1=\"164\" x2=\"234\" y2=\"164\"/><line x1=\"26\" y1=\"216\" x2=\"234\" y2=\"216\"/><line x1=\"26\" y1=\"242\" x2=\"234\" y2=\"242\"/></g><line x1=\"14\" y1=\"190\" x2=\"250\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"250,190 243,186 243,194\" fill=\"currentColor\"/><line x1=\"104\" y1=\"246\" x2=\"104\" y2=\"12\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"104,12 100,19 108,19\" fill=\"currentColor\"/><g stroke=\"currentColor\" stroke-width=\"1\"><line x1=\"26\" y1=\"187\" x2=\"26\" y2=\"193\"/><line x1=\"52\" y1=\"187\" x2=\"52\" y2=\"193\"/><line x1=\"78\" y1=\"187\" x2=\"78\" y2=\"193\"/><line x1=\"130\" y1=\"187\" x2=\"130\" y2=\"193\"/><line x1=\"156\" y1=\"187\" x2=\"156\" y2=\"193\"/><line x1=\"182\" y1=\"187\" x2=\"182\" y2=\"193\"/><line x1=\"208\" y1=\"187\" x2=\"208\" y2=\"193\"/><line x1=\"234\" y1=\"187\" x2=\"234\" y2=\"193\"/><line x1=\"101\" y1=\"34\" x2=\"107\" y2=\"34\"/><line x1=\"101\" y1=\"60\" x2=\"107\" y2=\"60\"/><line x1=\"101\" y1=\"86\" x2=\"107\" y2=\"86\"/><line x1=\"101\" y1=\"112\" x2=\"107\" y2=\"112\"/><line x1=\"101\" y1=\"138\" x2=\"107\" y2=\"138\"/><line x1=\"101\" y1=\"164\" x2=\"107\" y2=\"164\"/><line x1=\"101\" y1=\"216\" x2=\"107\" y2=\"216\"/><line x1=\"101\" y1=\"242\" x2=\"107\" y2=\"242\"/></g><g font-size=\"9\" fill=\"currentColor\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"26\" y=\"204\" text-anchor=\"middle\">−3</text><text x=\"52\" y=\"204\" text-anchor=\"middle\">−2</text><text x=\"78\" y=\"204\" text-anchor=\"middle\">−1</text><text x=\"98\" y=\"203\" text-anchor=\"end\">0</text><text x=\"130\" y=\"204\" text-anchor=\"middle\">1</text><text x=\"156\" y=\"204\" text-anchor=\"middle\">2</text><text x=\"182\" y=\"204\" text-anchor=\"middle\">3</text><text x=\"208\" y=\"204\" text-anchor=\"middle\">4</text><text x=\"234\" y=\"204\" text-anchor=\"middle\">5</text><text x=\"97\" y=\"37\" text-anchor=\"end\">6</text><text x=\"97\" y=\"63\" text-anchor=\"end\">5</text><text x=\"97\" y=\"89\" text-anchor=\"end\">4</text><text x=\"97\" y=\"115\" text-anchor=\"end\">3</text><text x=\"97\" y=\"141\" text-anchor=\"end\">2</text><text x=\"97\" y=\"167\" text-anchor=\"end\">1</text><text x=\"97\" y=\"219\" text-anchor=\"end\">−1</text><text x=\"97\" y=\"245\" text-anchor=\"end\">−2</text></g><text x=\"247\" y=\"203\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"110\" y=\"20\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M 54.6,242.1 Q 144.3,-50.9 234,68.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"/><text x=\"166\" y=\"80\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "placeholder": "Wpisz liczbę...",
    "pdfPage": 13,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2025-p0b-z13",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "13",
    "orderIndex": 15,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Funkcja liniowa f jest określona wzorem f(x) = (3 − m)x − 4. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Funkcja f nie ma miejsca zerowego dla m równego",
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
        "label": "4"
      },
      {
        "key": "D",
        "label": "(−3)"
      }
    ],
    "pdfPage": 14,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z14-1",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "14.1",
    "orderIndex": 16,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Ciąg (aₙ) jest określony następująco: a₁ = 2 oraz aₙ₊₁ = 2aₙ + 1 dla każdej liczby naturalnej n ≥ 1. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Trzeci wyraz ciągu (aₙ) jest równy",
    "options": [
      {
        "key": "A",
        "label": "11"
      },
      {
        "key": "B",
        "label": "7"
      },
      {
        "key": "C",
        "label": "5"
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
    "id": "mmap-2025-p0b-z14-2",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "14.2",
    "orderIndex": 17,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Ciąg (aₙ) jest określony następująco: a₁ = 2 oraz aₙ₊₁ = 2aₙ + 1 dla każdej liczby naturalnej n ≥ 1. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "a₁ = 2,  aₙ₊₁ = 2aₙ + 1  (n ≥ 1)",
    "statements": [
      {
        "id": "s1",
        "text": "Ciąg (aₙ) jest arytmetyczny."
      },
      {
        "id": "s2",
        "text": "Ciąg (aₙ) jest geometryczny."
      }
    ],
    "pdfPage": 15,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z15",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "15",
    "orderIndex": 18,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Wyznacz wartość m, dla której trzywyrazowy ciąg (2m + 11, m² + 3, 5 − m) jest arytmetyczny i malejący. Zapisz obliczenia.",
    "mathExpression": "(2m + 11,  m² + 3,  5 − m)",
    "placeholder": "Zapisz równanie wynikające z własności ciągu arytmetycznego, wyznacz wartości m i sprawdź warunek monotoniczności...",
    "pdfPage": 16,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z16",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "16",
    "orderIndex": 19,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest ciąg geometryczny (aₙ) określony dla każdej liczby naturalnej n ≥ 1, w którym a₁ = 27 oraz a₂ = 9. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Czwarty wyraz ciągu (aₙ) jest równy",
    "options": [
      {
        "key": "A",
        "label": "1"
      },
      {
        "key": "B",
        "label": "3"
      },
      {
        "key": "C",
        "label": "1/3"
      },
      {
        "key": "D",
        "label": "729"
      }
    ],
    "pdfPage": 17,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z17",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "17",
    "orderIndex": 20,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Kąt α jest ostry i spełnia warunek √3 tg α = 2 sin α. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Cosinus kąta α jest równy",
    "options": [
      {
        "key": "A",
        "label": "1/2"
      },
      {
        "key": "B",
        "label": "√3 / 3"
      },
      {
        "key": "C",
        "label": "√2 / 2"
      },
      {
        "key": "D",
        "label": "√3 / 2"
      }
    ],
    "pdfPage": 17,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z18-1",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "18.1",
    "orderIndex": 21,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest trójkąt prostokątny ABC, w którym bok BC jest przeciwprostokątną, przyprostokątna AB ma długość 6, a środkowa CD ma długość 5. Oznaczmy kąt ADC przez α, natomiast kąt ABC – przez β (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Tangens kąta α jest równy",
    "figureSvg": "<svg viewBox=\"0 0 290 190\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Trójkąt prostokątny ABC o przyprostokątnej AB = 6, środkowej CD = 5 oraz kątach ADC = alfa i ABC = beta\"><path d=\"M 141,160 L 122,160 A 19,19 0 0 1 128.9,145.4 Z\" fill=\"currentColor\" fill-opacity=\"0.16\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M 237,160 L 211,160 A 26,26 0 0 1 215.4,145.6 Z\" fill=\"currentColor\" fill-opacity=\"0.16\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"45,160 237,160 45,32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"45\" y1=\"32\" x2=\"141\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"1.6\"/><rect x=\"45\" y=\"146\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"52\" cy=\"153\" r=\"1.5\" fill=\"currentColor\"/><text x=\"39\" y=\"176\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"139\" y=\"174\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"237\" y=\"176\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"39\" y=\"24\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"186\" y=\"176\" font-size=\"12\" fill=\"currentColor\">6</text><text x=\"98\" y=\"92\" font-size=\"12\" fill=\"currentColor\">5</text><text x=\"110\" y=\"154\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">α</text><text x=\"201\" y=\"155\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">β</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "2/3"
      },
      {
        "key": "B",
        "label": "3/4"
      },
      {
        "key": "C",
        "label": "4/3"
      },
      {
        "key": "D",
        "label": "4/5"
      }
    ],
    "pdfPage": 18,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2025-p0b-z18-2",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "18.2",
    "orderIndex": 22,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest trójkąt prostokątny ABC, w którym bok BC jest przeciwprostokątną, przyprostokątna AB ma długość 6, a środkowa CD ma długość 5. Oznaczmy kąt ADC przez α, natomiast kąt ABC – przez β (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Sinus kąta β jest równy",
    "figureSvg": "<svg viewBox=\"0 0 290 190\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Trójkąt prostokątny ABC o przyprostokątnej AB = 6, środkowej CD = 5 oraz kątach ADC = alfa i ABC = beta\"><path d=\"M 141,160 L 122,160 A 19,19 0 0 1 128.9,145.4 Z\" fill=\"currentColor\" fill-opacity=\"0.16\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M 237,160 L 211,160 A 26,26 0 0 1 215.4,145.6 Z\" fill=\"currentColor\" fill-opacity=\"0.16\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"45,160 237,160 45,32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"45\" y1=\"32\" x2=\"141\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"1.6\"/><rect x=\"45\" y=\"146\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"52\" cy=\"153\" r=\"1.5\" fill=\"currentColor\"/><text x=\"39\" y=\"176\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"139\" y=\"174\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"237\" y=\"176\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"39\" y=\"24\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"186\" y=\"176\" font-size=\"12\" fill=\"currentColor\">6</text><text x=\"98\" y=\"92\" font-size=\"12\" fill=\"currentColor\">5</text><text x=\"110\" y=\"154\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">α</text><text x=\"201\" y=\"155\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">β</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "4/5"
      },
      {
        "key": "B",
        "label": "2 / √13"
      },
      {
        "key": "C",
        "label": "3 / √13"
      },
      {
        "key": "D",
        "label": "5 / (2√13)"
      }
    ],
    "pdfPage": 18,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2025-p0b-z19",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "19",
    "orderIndex": 23,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Punkty A, B oraz C leżą na okręgu o środku w punkcie O. Miara kąta BCA jest równa 50° (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Miara kąta ostrego ABO jest równa",
    "figureSvg": "<svg viewBox=\"0 0 240 230\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Okrąg o środku O z wpisanym trójkątem ABC o kącie BCA = 50 stopni oraz zaznaczonym kątem ABO\"><circle cx=\"120\" cy=\"115\" r=\"82\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path d=\"M 111.7,57.4 A 24,24 0 0 0 133.9,57.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M 167.0,182.2 L 143.6,175.8 A 24,24 0 0 1 153.2,162.6 Z\" fill=\"currentColor\" fill-opacity=\"0.2\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"45.7,149.7 167.0,182.2 127.1,33.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polyline points=\"45.7,149.7 120,115 167.0,182.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><circle cx=\"120\" cy=\"115\" r=\"2.6\" fill=\"currentColor\"/><text x=\"116\" y=\"105\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">O</text><text x=\"123\" y=\"26\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"32\" y=\"156\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"173\" y=\"192\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"114\" y=\"74\" font-size=\"11\" fill=\"currentColor\">50°</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "20°"
      },
      {
        "key": "B",
        "label": "40°"
      },
      {
        "key": "C",
        "label": "50°"
      },
      {
        "key": "D",
        "label": "35°"
      }
    ],
    "pdfPage": 19,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2025-p0b-z20",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "20",
    "orderIndex": 24,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W trójkącie równoramiennym ABC dane są: |AC| = |BC| = 4 i |AB| = 3. Na boku BC, między punktami B i C, wybrano taki punkt D, że trójkąty ABC i BDA są podobne (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Odcinek BD ma długość",
    "figureSvg": "<svg viewBox=\"0 0 245 215\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Trójkąt równoramienny ABC o bokach AC = BC = 4 i podstawie AB = 3 z odcinkiem AD poprowadzonym do punktu D na boku BC\"><polygon points=\"55,185 190,185 122.5,18.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"55\" y1=\"185\" x2=\"152\" y2=\"91.1\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"42\" y=\"194\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"195\" y=\"194\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"118\" y=\"14\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"158\" y=\"90\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"74\" y=\"100\" font-size=\"12\" fill=\"currentColor\">4</text><text x=\"118\" y=\"202\" font-size=\"12\" fill=\"currentColor\">3</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "2"
      },
      {
        "key": "B",
        "label": "3"
      },
      {
        "key": "C",
        "label": "2,25"
      },
      {
        "key": "D",
        "label": "2,5"
      }
    ],
    "pdfPage": 20,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2025-p0b-z21",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "21",
    "orderIndex": 25,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Dany jest trójkąt ABC, w którym |AB| = 11, |BC| = 12 oraz |∡ABC| = 60° (zobacz rysunek). Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "|AB| = 11,  |BC| = 12,  |∡ABC| = 60°",
    "figureSvg": "<svg viewBox=\"0 0 250 220\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Trójkąt ABC o bokach AB = 11, BC = 12 oraz kącie przy wierzchołku B równym 60 stopni\"><path d=\"M 184,192 A 28,28 0 0 1 198,167.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"36,192 212,192 116,25.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"24\" y=\"202\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"217\" y=\"202\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"112\" y=\"18\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"118\" y=\"210\" font-size=\"12\" fill=\"currentColor\">11</text><text x=\"172\" y=\"106\" font-size=\"12\" fill=\"currentColor\">12</text><text x=\"164\" y=\"183\" font-size=\"11\" fill=\"currentColor\">60°</text></svg>",
    "statements": [
      {
        "id": "s1",
        "text": "Trójkąt ABC jest równoramienny."
      },
      {
        "id": "s2",
        "text": "Pole trójkąta ABC jest równe 33√3."
      }
    ],
    "pdfPage": 21,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2025-p0b-z22",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "22",
    "orderIndex": 26,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) dany jest kwadrat ABCD, w którym A = (4, −1). Przekątne tego kwadratu przecinają się w punkcie S = (1, 3). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Przekątna kwadratu ABCD ma długość",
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
        "label": "7"
      },
      {
        "key": "D",
        "label": "14"
      }
    ],
    "pdfPage": 22,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z23",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "23",
    "orderIndex": 27,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) proste k oraz l są określone równaniami k: y = (m − 2)x + 5 oraz l: y = −4x + (m + 3). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Proste k oraz l są równoległe, gdy liczba m jest równa",
    "options": [
      {
        "key": "A",
        "label": "(−2)"
      },
      {
        "key": "B",
        "label": "2"
      },
      {
        "key": "C",
        "label": "(−4)"
      },
      {
        "key": "D",
        "label": "5"
      }
    ],
    "pdfPage": 22,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z24",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "24",
    "orderIndex": 28,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) punkt P = (0, 0) leży na okręgu O o środku w punkcie S = (2, 4). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Okrąg O jest określony równaniem",
    "options": [
      {
        "key": "A",
        "label": "(x − 2)² + (y − 4)² = 2√5"
      },
      {
        "key": "B",
        "label": "(x + 2)² + (y + 4)² = 2√5"
      },
      {
        "key": "C",
        "label": "(x − 2)² + (y − 4)² = 20"
      },
      {
        "key": "D",
        "label": "(x + 2)² + (y + 4)² = 20"
      }
    ],
    "pdfPage": 23,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z25",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "25",
    "orderIndex": 29,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Tworząca stożka ma długość 8. Kąt rozwarcia tego stożka ma miarę 120°. Oblicz objętość tego stożka. Zapisz obliczenia.",
    "mathExpression": "l = 8,  kąt rozwarcia = 120°",
    "placeholder": "Wyznacz promień podstawy r oraz wysokość H stożka, a następnie oblicz objętość V = 1/3 · π · r² · H...",
    "pdfPage": 24,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z26",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "26",
    "orderIndex": 30,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Objętość sześcianu jest równa 729. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Długość przekątnej tego sześcianu jest równa",
    "options": [
      {
        "key": "A",
        "label": "3√2"
      },
      {
        "key": "B",
        "label": "3√3"
      },
      {
        "key": "C",
        "label": "9√2"
      },
      {
        "key": "D",
        "label": "9√3"
      }
    ],
    "pdfPage": 25,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z27",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "27",
    "orderIndex": 31,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Wszystkich liczb naturalnych trzycyfrowych nieparzystych, w których zapisie dziesiętnym występuje dokładnie jeden raz cyfra 0, jest",
    "options": [
      {
        "key": "A",
        "label": "81"
      },
      {
        "key": "B",
        "label": "50"
      },
      {
        "key": "C",
        "label": "54"
      },
      {
        "key": "D",
        "label": "45"
      }
    ],
    "pdfPage": 25,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z28",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "28",
    "orderIndex": 32,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Doświadczenie losowe polega na dwukrotnym rzucie symetryczną sześcienną kostką do gry, która na każdej ściance ma inną liczbę oczek – od jednego oczka do sześciu oczek. Zdarzenie A polega na tym, że suma liczb wyrzuconych oczek będzie równa 11. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Prawdopodobieństwo zdarzenia A jest równe",
    "options": [
      {
        "key": "A",
        "label": "1/36"
      },
      {
        "key": "B",
        "label": "2/36"
      },
      {
        "key": "C",
        "label": "6/36"
      },
      {
        "key": "D",
        "label": "11/36"
      }
    ],
    "pdfPage": 26,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z29",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "29",
    "orderIndex": 33,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Średnia arytmetyczna siedmiu liczb: 1, 2, 3, 4, 5, x, y, jest równa 3. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Suma x + y jest równa",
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
        "label": "4"
      },
      {
        "key": "D",
        "label": "5"
      }
    ],
    "pdfPage": 26,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-p0b-z30",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "30",
    "orderIndex": 34,
    "type": "numeric",
    "maxPoints": 2,
    "prompt": "Na diagramie przedstawiono wyniki sprawdzianu z matematyki w pewnej klasie maturalnej liczącej 24 uczniów. Na osi poziomej podano oceny, które uzyskali uczniowie tej klasy, a na osi pionowej podano liczbę uczniów, którzy otrzymali daną ocenę. Uzupełnij zdania. Wpisz odpowiednie liczby w wykropkowanych miejscach, aby zdania były prawdziwe.",
    "figureSvg": "<svg viewBox=\"0 0 380 210\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Diagram słupkowy wyników sprawdzianu: ocena 1 (1 uczeń), ocena 2 (3 uczniów), ocena 3 (4 uczniów), ocena 4 (4 uczniów), ocena 5 (5 uczniów), ocena 6 (7 uczniów)\"><line x1=\"56\" y1=\"20\" x2=\"56\" y2=\"170\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"56\" y1=\"170\" x2=\"356\" y2=\"170\" stroke=\"currentColor\" stroke-width=\"1.5\"/><g stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"><line x1=\"56\" y1=\"152\" x2=\"356\" y2=\"152\"/><line x1=\"56\" y1=\"134\" x2=\"356\" y2=\"134\"/><line x1=\"56\" y1=\"116\" x2=\"356\" y2=\"116\"/><line x1=\"56\" y1=\"98\" x2=\"356\" y2=\"98\"/><line x1=\"56\" y1=\"80\" x2=\"356\" y2=\"80\"/><line x1=\"56\" y1=\"62\" x2=\"356\" y2=\"62\"/><line x1=\"56\" y1=\"44\" x2=\"356\" y2=\"44\"/><line x1=\"56\" y1=\"26\" x2=\"356\" y2=\"26\"/></g><g font-size=\"11\" fill=\"currentColor\"><text x=\"42\" y=\"174\">0</text><text x=\"42\" y=\"156\">1</text><text x=\"42\" y=\"138\">2</text><text x=\"42\" y=\"120\">3</text><text x=\"42\" y=\"102\">4</text><text x=\"42\" y=\"84\">5</text><text x=\"42\" y=\"66\">6</text><text x=\"42\" y=\"48\">7</text><text x=\"42\" y=\"30\">8</text></g><g fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\" stroke-width=\"1.2\"><rect x=\"76\" y=\"152\" width=\"22\" height=\"18\"/><rect x=\"122\" y=\"116\" width=\"22\" height=\"54\"/><rect x=\"168\" y=\"98\" width=\"22\" height=\"72\"/><rect x=\"214\" y=\"98\" width=\"22\" height=\"72\"/><rect x=\"260\" y=\"80\" width=\"22\" height=\"90\"/><rect x=\"306\" y=\"44\" width=\"22\" height=\"126\"/></g><g font-size=\"11\" fill=\"currentColor\"><text x=\"84\" y=\"186\">1</text><text x=\"130\" y=\"186\">2</text><text x=\"176\" y=\"186\">3</text><text x=\"222\" y=\"186\">4</text><text x=\"268\" y=\"186\">5</text><text x=\"314\" y=\"186\">6</text></g><text x=\"8\" y=\"86\" font-size=\"10\" fill=\"currentColor\">liczba</text><text x=\"4\" y=\"98\" font-size=\"10\" fill=\"currentColor\">uczniów</text><text x=\"190\" y=\"203\" font-size=\"10\" fill=\"currentColor\">ocena</text></svg>",
    "tableData": {
      "headers": [
        "Ocena",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6"
      ],
      "rows": [
        [
          "Liczba uczniów",
          "1",
          "3",
          "4",
          "4",
          "5",
          "7"
        ]
      ]
    },
    "subItems": [
      {
        "id": "n1",
        "label": "1. Mediana ocen uzyskanych z tego sprawdzianu przez uczniów tej klasy jest równa:",
        "placeholder": "Wpisz liczbę..."
      },
      {
        "id": "n2",
        "label": "2. Dominanta ocen uzyskanych z tego sprawdzianu przez uczniów tej klasy jest równa:",
        "placeholder": "Wpisz liczbę..."
      }
    ],
    "pdfPage": 27,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2025-p0b-z31",
    "sheetId": "mat-2025-f2023-podst-maj-b",
    "taskNumber": "31",
    "orderIndex": 35,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Rozważamy wszystkie prostopadłościany ABCDEFGH, w których krawędź BC ma długość 4 oraz suma długości wszystkich krawędzi wychodzących z wierzchołka B jest równa 15 (zobacz rysunek). Niech P(x) oznacza funkcję pola powierzchni całkowitej takiego prostopadłościanu w zależności od długości x krawędzi AB. Wyznacz wzór i dziedzinę funkcji P. Oblicz długość x krawędzi AB tego z rozważanych prostopadłościanów, którego pole powierzchni całkowitej jest największe. Zapisz obliczenia.",
    "mathExpression": "|AB| = x,  |BC| = 4,  |AB| + |BC| + |BF| = 15",
    "figureSvg": "<svg viewBox=\"0 0 215 235\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Prostopadłościan ABCDEFGH o krawędziach AB = x oraz BC = 4\"><rect x=\"55\" y=\"60\" width=\"90\" height=\"130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"55,60 88,30 178,30 145,60\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polyline points=\"178,30 178,160 145,190\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polyline points=\"88,30 88,160 178,160\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,4\"/><line x1=\"55\" y1=\"190\" x2=\"88\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,4\"/><text x=\"49\" y=\"205\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"142\" y=\"205\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"182\" y=\"164\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"75\" y=\"156\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"41\" y=\"64\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">E</text><text x=\"150\" y=\"64\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">F</text><text x=\"180\" y=\"26\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">G</text><text x=\"86\" y=\"24\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">H</text><text x=\"98\" y=\"204\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"166\" y=\"182\" font-size=\"11\" fill=\"currentColor\">4</text></svg>",
    "placeholder": "Wyznacz długość krawędzi |BF| = 11 − x, wzór funkcji P(x), dziedzinę D oraz argument x dający największą wartość pola...",
    "pdfPage": 28,
    "requiresPdfReference": true
  }
];

  const ANSWER_KEYS = {
  "mmap-2025-p0b-z1": {
    "taskId": "mmap-2025-p0b-z1",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 2",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyłączamy czynnik przed pierwiastek √32 = 4√2, redukujemy wyrazy podobne w nawiasie i podnosimy wynik do kwadratu.",
      "steps": [
        "Krok 1: Zapisujemy √32 w prostszej postaci: √32 = √(16 · 2) = 4√2.",
        "Krok 2: Obliczamy różnicę w nawiasie: √32 − √2 = 4√2 − √2 = 3√2.",
        "Krok 3: Podnosimy wynik do kwadratu: (3√2)² = 3² · (√2)² = 9 · 2 = 18, co odpowiada odpowiedzi C."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2025-p0b-z2": {
    "taskId": "mmap-2025-p0b-z2",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 3",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyłączamy wspólną potęgę 5¹² przed nawias w liczniku i skracamy ułamek z mianownikiem.",
      "steps": [
        "Krok 1: W liczniku wyłączamy 5¹² przed nawias: 5¹² + 5¹³ + 5¹⁴ = 5¹² · (1 + 5¹ + 5²).",
        "Krok 2: Skracamy 5¹² w liczniku i mianowniku: (5¹² · (1 + 5 + 25)) / 5¹² = 1 + 5 + 25.",
        "Krok 3: Sumujemy liczby: 1 + 5 + 25 = 31, co odpowiada odpowiedzi D."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2025-p0b-z3": {
    "taskId": "mmap-2025-p0b-z3",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 3",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Stosujemy kolejno wzór na logarytm potęgi oraz wzór na różnicę logarytmów o tej samej podstawie.",
      "steps": [
        "Krok 1: Ze wzoru k · logₐ b = logₐ(bᵏ) przekształcamy drugi wyraz: 2 log₃ 2 = log₃(2²) = log₃ 4.",
        "Krok 2: Ze wzoru logₐ b − logₐ c = logₐ(b / c) obliczamy różnicę: log₃ 108 − log₃ 4 = log₃(108 / 4) = log₃ 27.",
        "Krok 3: Ponieważ 3³ = 27, otrzymujemy log₃ 27 = 3, co odpowiada odpowiedzi C."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2025-p0b-z4": {
    "taskId": "mmap-2025-p0b-z4",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 4",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwijamy oba kwadraty ze wzorów skróconego mnożenia i redukujemy wyrazy podobne, pamiętając o minusie przed drugim nawiasem.",
      "steps": [
        "Krok 1: Stosujemy wzór (a + b)² = a² + 2ab + b²: (3x + 2)² = 9x² + 12x + 4.",
        "Krok 2: Stosujemy wzór (a − b)² = a² − 2ab + b²: (2x − 3)² = 4x² − 12x + 9.",
        "Krok 3: Odejmujemy wyrażenia: (9x² + 12x + 4) − (4x² − 12x + 9) = 9x² + 12x + 4 − 4x² + 12x − 9 = 5x² + 24x − 5 (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2025-p0b-z5": {
    "taskId": "mmap-2025-p0b-z5",
    "officialAnswer": "Dowód: dla n = 2l + 1 (l ∈ ℤ, l ≥ 0) wyrażenie 3n² + 2n + 7 = 4(3l² + 4l + 3).",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 4–7",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "2 pkt – zapisanie, że n = 2l + 1, oraz przekształcenie wyrażenia 3n² + 2n + 7 do postaci 4(3l² + 4l + 3) ALBO równoważne pełne przekształcenie i uzasadnienie podzielności przez 4 (np. sumą algebraiczną, przypadkami modulo 4 lub analizą reszt z dzielenia przez 4).",
      "1 pkt – zapisanie, że n = 2l + 1, oraz przekształcenie wyrażenia do postaci 3(4l² + 4l + 1) + 2(2l + 1) + 7 ALBO częściowe poprawne przekształcenie bez pełnego uzasadnienia podzielności przez 4.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. sprawdzenie tezy wyłącznie dla wybranych liczb n), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 6 zasad oceniania).",
      "steps": [
        "Krok 1: Ponieważ liczba naturalna n jest nieparzysta, zapisujemy ją w postaci n = 2l + 1, gdzie l ∈ ℤ i l ≥ 0.",
        "Krok 2: Podstawiamy n = 2l + 1 do wyrażenia: 3n² + 2n + 7 = 3(2l + 1)² + 2(2l + 1) + 7 = 3(4l² + 4l + 1) + 4l + 2 + 7.",
        "Krok 3: Redukujemy wyrazy podobne i wyłączamy 4 przed nawias: 12l² + 12l + 3 + 4l + 9 = 12l² + 16l + 12 = 4(3l² + 4l + 3).",
        "Krok 4: Ponieważ l ∈ ℤ, wartość 3l² + 4l + 3 jest liczbą całkowitą, więc iloczyn 4(3l² + 4l + 3) jest podzielny przez 4. To należało wykazać."
      ],
      "pointsBreakdown": "Zadanie otwarte dowodowe (0–2 pkt) — wymaga ręcznej oceny zapisu rozumowania według kryteriów CKE."
    }
  },
  "mmap-2025-p0b-z6": {
    "taskId": "mmap-2025-p0b-z6",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 7",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązujemy nierówność liniową i dopasowujemy przedział [−9, +∞) do właściwego rysunku na osi liczbowej.",
      "steps": [
        "Krok 1: Opuszczamy nawias po lewej stronie: 3 − 2 + 4x ≥ 2x − 17, czyli 1 + 4x ≥ 2x − 17.",
        "Krok 2: Przenosimy wyrazy z x na lewą stronę, a liczby na prawą: 4x − 2x ≥ −17 − 1 ⇒ 2x ≥ −18.",
        "Krok 3: Dzielimy obie strony przez 2: x ≥ −9, co odpowiada przedziałowi [−9, +∞) zaznaczonemu zamalowaną kropką w punkcie −9 i przedziałem w prawo na rysunku D."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2025-p0b-z7": {
    "taskId": "mmap-2025-p0b-z7",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 7",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Przyrównujemy każdy czynnik iloczynu do zera i sprawdzamy, które równania mają rozwiązania rzeczywiste.",
      "steps": [
        "Krok 1: Iloczyn 2x(x + 3)(x² + 25) = 0 wtedy i tylko wtedy, gdy 2x = 0 lub x + 3 = 0 lub x² + 25 = 0.",
        "Krok 2: Z pierwszych dwóch równań otrzymujemy x = 0 oraz x = −3.",
        "Krok 3: Równanie x² + 25 = 0 ⇔ x² = −25 nie ma rozwiązań rzeczywistych (kwadrat liczby rzeczywistej jest nieujemny). Zatem równanie ma dokładnie dwa rozwiązania: (−3) oraz 0 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2025-p0b-z8": {
    "taskId": "mmap-2025-p0b-z8",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 8",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozkładamy licznik i mianownik pierwszego ułamka na czynniki, a następnie skracamy dla x ≠ −2 i x ≠ 0.",
      "steps": [
        "Krok 1: Wyłączamy x w liczniku: x² + x = x(x + 1), a mianownik zwijamy ze wzoru skróconego mnożenia: x² + 4x + 4 = (x + 2)².",
        "Krok 2: Zapisujemy iloczyn w postaci: [x(x + 1) / (x + 2)²] · [(x + 2) / x].",
        "Krok 3: Ponieważ x ≠ 0 oraz x ≠ −2, skracamy x oraz (x + 2), otrzymując (x + 1) / (x + 2), co odpowiada odpowiedzi B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2025-p0b-z9": {
    "taskId": "mmap-2025-p0b-z9",
    "officialAnswer": "735 000 zł",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 8–9",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i poprawny wynik: 735 000 zł.",
      "1 pkt – zapisanie układu równań pozwalającego obliczyć kwoty przyznane poszczególnym zespołom (x + y = 1 200 000 oraz 0,13x + 0,11y = 146 700) ALBO równania z jedną niewiadomą (np. 0,13x + 0,11 · (1 200 000 − x) = 146 700).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 9 zasad oceniania).",
      "steps": [
        "Krok 1: Oznaczamy przez x kwotę przyznaną zespołowi A, a przez y kwotę przyznaną zespołowi B.",
        "Krok 2: Na podstawie warunków zadania układamy układ równań: x + y = 1 200 000 oraz 0,13x + 0,11y = 146 700.",
        "Krok 3: Z pierwszego równania wyznaczamy y = 1 200 000 − x i podstawiamy do drugiego: 0,13x + 0,11 · (1 200 000 − x) = 146 700.",
        "Krok 4: Upraszczamy: 0,13x + 132 000 − 0,11x = 146 700 ⇒ 0,02x = 14 700 ⇒ x = 735 000. Zespół A otrzymał 735 000 zł."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga ręcznej oceny zapisu obliczeń."
    }
  },
  "mmap-2025-p0b-z10": {
    "taskId": "mmap-2025-p0b-z10",
    "officialAnswer": "x ∈ (1/3, 3/2)",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 10–11",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i zapisanie zbioru rozwiązań nierówności: x ∈ (1/3, 3/2) ALBO przedstawienie zbioru rozwiązań w postaci graficznej z poprawnie zaznaczonymi końcami przedziału.",
      "1 pkt – obliczenie pierwiastków trójmianu kwadratowego 6x² − 11x + 3: x₁ = 1/3 oraz x₂ = 3/2.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 11 zasad oceniania).",
      "steps": [
        "Krok 1: Wymnażamy nawias i przenosimy wszystko na lewą stronę, zapisując nierówność w postaci 6x² − 11x + 3 < 0.",
        "Krok 2: Obliczamy wyróżnik trójmianu 6x² − 11x + 3: Δ = (−11)² − 4 · 6 · 3 = 121 − 72 = 49 (√Δ = 7).",
        "Krok 3: Wyznaczamy miejsca zerowe: x₁ = (11 − 7) / (2 · 6) = 4/12 = 1/3 oraz x₂ = (11 + 7) / (2 · 6) = 18/12 = 3/2.",
        "Krok 4: Szkicujemy parabolę o ramionach skierowanych do góry (a = 6 > 0) i odczytujemy przedział wartości ujemnych: x ∈ (1/3, 3/2)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga ręcznej oceny zapisu obliczeń."
    }
  },
  "mmap-2025-p0b-z11": {
    "taskId": "mmap-2025-p0b-z11",
    "officialAnswer": "1. [−4, 4) | 2. (−3, 3] | 3. [−4, 3) | 4. [−2, 2]",
    "isInterval": true,
    "acceptedValues": [
      "[-4,4)",
      "(-3,3]",
      "[-4,3)",
      "[-2,2]"
    ],
    "subAnswers": {
      "s1": {
        "accepted": [
          "[-4,4)",
          "[−4,4)"
        ],
        "label": "Dziedzina funkcji f",
        "points": 1
      },
      "s2": {
        "accepted": [
          "(-3,3]",
          "(−3,3]"
        ],
        "label": "Zbiór wartości funkcji f",
        "points": 1
      },
      "s3": {
        "accepted": [
          "[-4,3)",
          "[−4,3)"
        ],
        "label": "Zbiór argumentów dla f(x) > 0",
        "points": 1
      },
      "s4": {
        "accepted": [
          "[-2,2]",
          "[−2,2]"
        ],
        "label": "Zbiór rozwiązań równania f(x) = 3",
        "points": 1
      }
    },
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 12",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "4 pkt – poprawne uzupełnienie czterech zdań.",
      "3 pkt – poprawne uzupełnienie trzech zdań.",
      "2 pkt – poprawne uzupełnienie dwóch zdań.",
      "1 pkt – poprawne uzupełnienie jednego zdania.",
      "0 pkt – brak spełnienia powyższych kryteriów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy kolejno dziedzinę, zbiór wartości, przedział argumentów dodatnich wartości oraz zbiór rozwiązań f(x) = 3 na podstawie wzoru przedziałami i wykresu.",
      "steps": [
        "Krok 1: Dziedzina funkcji f jest sumą przedziałów określoności: [−4, −2] ∪ (−2, 2] ∪ (2, 4) = [−4, 4) (punkt (−4, 1) jest zamalowany, a (4, −3) otwarty).",
        "Krok 2: Najmniejsze wartości zbliżają się do −3 dla x → 4⁻ (wartość −3 nie jest osiągana), a największa wartość to 3, zatem zbiór wartości to (−3, 3].",
        "Krok 3: Na odcinku (−2, 4) funkcja ma wzór −3x + 9, który przyjmuje wartość 0 dla x = 3; wykres leży nad osią Ox dla x ∈ [−4, 3).",
        "Krok 4: Równanie f(x) = 3 zachodzi na całym odcinku stałym (−2, 2] oraz w punkcie x = −2 (ponieważ f(−2) = −2 + 5 = 3), czyli dla x ∈ [−2, 2]."
      ],
      "pointsBreakdown": "1 pkt za każde poprawnie uzupełnione zdanie (łącznie 0–4 pkt)."
    }
  },
  "mmap-2025-p0b-z12-1": {
    "taskId": "mmap-2025-p0b-z12-1",
    "officialAnswer": "f(x) = −1/3 (x − 3)² + 6",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 13–14",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "2 pkt – poprawna metoda i zapisanie wzoru funkcji f w postaci kanonicznej: f(x) = −1/3 (x − 3)² + 6.",
      "1 pkt – zapisanie wzoru funkcji f w postaci f(x) = a(x − 3)² + 6 ALBO zapisanie równania prowadzącego do obliczenia a (np. 3 = a(0 − 3)² + 6) ALBO obliczenie współczynnika a = −1/3 wraz z uzasadnieniem.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 13–14 zasad oceniania).",
      "steps": [
        "Krok 1: Korzystamy ze wzoru na postać kanoniczną funkcji kwadratowej f(x) = a(x − p)² + q dla wierzchołka W = (3, 6): f(x) = a(x − 3)² + 6, gdzie a ≠ 0.",
        "Krok 2: Ponieważ punkt (0, 3) leży na wykresie funkcji f, mamy f(0) = 3, czyli a(0 − 3)² + 6 = 3.",
        "Krok 3: Rozwiązujemy równanie: 9a + 6 = 3 ⇒ 9a = −3 ⇒ a = −1/3.",
        "Krok 4: Zapisujemy ostateczny wzór funkcji w postaci kanonicznej: f(x) = −1/3 (x − 3)² + 6."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga ręcznej oceny zapisu obliczeń."
    }
  },
  "mmap-2025-p0b-z12-2": {
    "taskId": "mmap-2025-p0b-z12-2",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 15",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oś symetrii paraboli będącej wykresem funkcji kwadratowej jest prostą pionową przechodzącą przez jej wierzchołek W = (p, q).",
      "steps": [
        "Krok 1: Wierzchołek paraboli ma współrzędne W = (3, 6), czyli pierwsza współrzędna wynosi p = 3.",
        "Krok 2: Oś symetrii wykresu funkcji kwadratowej ma równanie x = p, zatem jest to prosta x = 3 (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2025-p0b-z12-3": {
    "taskId": "mmap-2025-p0b-z12-3",
    "officialAnswer": "6",
    "acceptedValues": [
      "6"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 15",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (6).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Przesunięcie paraboli w dół o 3 jednostki zachowuje oś symetrii x = 3, więc średnia miejsc zerowych funkcji g nadal wynosi 3.",
      "steps": [
        "Krok 1: Wykres funkcji g(x) = f(x) − 3 powstaje przez przesunięcie wykresu f o 3 jednostki w dół, więc jego osią symetrii pozostaje prosta x = 3.",
        "Krok 2: Różne miejsca zerowe x₁ i x₂ funkcji g leżą symetrycznie względem prostej x = 3 (w szczególności g(0) = f(0) − 3 = 0 oraz g(6) = 0), więc (x₁ + x₂) / 2 = 3.",
        "Krok 3: Stąd x₁ + x₂ = 2 · 3 = 6."
      ],
      "pointsBreakdown": "Zadanie krótkiej odpowiedzi liczbowej (1 pkt)."
    }
  },
  "mmap-2025-p0b-z13": {
    "taskId": "mmap-2025-p0b-z13",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 16",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Funkcja f(x) = ax + b o wyrazie wolnym b ≠ 0 nie ma miejsca zerowego wtedy i tylko wtedy, gdy jest stała (a = 0).",
      "steps": [
        "Krok 1: Wyraz wolny funkcji f(x) = (3 − m)x − 4 wynosi −4 ≠ 0, więc funkcja nie ma miejsca zerowego wtedy, gdy równanie (3 − m)x − 4 = 0 jest sprzeczne.",
        "Krok 2: Dzieje się tak dokładnie wtedy, gdy współczynnik kierunkowy wynosi zero: 3 − m = 0.",
        "Krok 3: Rozwiązujemy równanie i otrzymujemy m = 3 (wówczas f(x) = −4), co odpowiada odpowiedzi B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2025-p0b-z14-1": {
    "taskId": "mmap-2025-p0b-z14-1",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 16",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Obliczamy kolejno drugi i trzeci wyraz ciągu bezpośrednio ze wzoru rekurencyjnego.",
      "steps": [
        "Krok 1: Z danych mamy a₁ = 2.",
        "Krok 2: Obliczamy drugi wyraz dla n = 1: a₂ = 2a₁ + 1 = 2 · 2 + 1 = 5.",
        "Krok 3: Obliczamy trzeci wyraz dla n = 2: a₃ = 2a₂ + 1 = 2 · 5 + 1 = 11, co odpowiada odpowiedzi A."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2025-p0b-z14-2": {
    "taskId": "mmap-2025-p0b-z14-2",
    "officialAnswer": "FF (s1: F, s2: F)",
    "acceptedValues": [
      "FF"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 17",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (FF).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Sprawdzamy różnice i ilorazy pierwszych trzech wyrazów ciągu (2, 5, 11).",
      "steps": [
        "Krok 1: Różnice kolejnych wyrazów wynoszą a₂ − a₁ = 5 − 2 = 3 oraz a₃ − a₂ = 11 − 5 = 6. Ponieważ 3 ≠ 6, ciąg (aₙ) nie jest arytmetyczny (F).",
        "Krok 2: Ilorazy kolejnych wyrazów wynoszą a₂ / a₁ = 5/2 = 2,5 oraz a₃ / a₂ = 11/5 = 2,2. Ponieważ 2,5 ≠ 2,2, ciąg (aₙ) nie jest geometryczny (F)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (FF)."
    }
  },
  "mmap-2025-p0b-z15": {
    "taskId": "mmap-2025-p0b-z15",
    "officialAnswer": "m = 5/2",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 17–21",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "3 pkt – obliczenie i uzasadnienie, że jedyną wartością m, dla której ciąg (2m + 11, m² + 3, 5 − m) jest arytmetyczny i malejący, jest 5/2.",
      "2 pkt – wyznaczenie wartości m, dla których ciąg jest arytmetyczny (m = −2 oraz m = 5/2), ALBO zapisanie równania dla ciągu arytmetycznego i rozwiązanie co najmniej jednej nierówności na ciąg malejący, ALBO obliczenie wszystkich wartości różnicy r (r = −27/4 lub r = 0, lub samo r = −27/4).",
      "1 pkt – zapisanie równania z jedną niewiadomą m albo układu równań z m i r wynikającego z definicji ciągu arytmetycznego, ALBO rozwiązanie jednej nierówności monotoniczności.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 19 zasad oceniania).",
      "steps": [
        "Krok 1: Z własności ciągu arytmetycznego (środkowy wyraz jest średnią arytmetyczną sąsiednich) otrzymujemy: (2m + 11 + 5 − m) / 2 = m² + 3.",
        "Krok 2: Przekształcamy równanie: m + 16 = 2m² + 6 ⇒ 2m² − m − 10 = 0. Wyróżnik Δ = (−1)² − 4 · 2 · (−10) = 81.",
        "Krok 3: Wyznaczamy rozwiązania równania kwadratowego: m₁ = (1 − 9) / 4 = −2 oraz m₂ = (1 + 9) / 4 = 5/2.",
        "Krok 4: Dla m = −2 otrzymujemy ciąg (7, 7, 7), który jest stały, a dla m = 5/2 otrzymujemy ciąg (16, 37/4, 5/2), który jest malejący. Zatem m = 5/2."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — wymaga ręcznej oceny zapisu obliczeń."
    }
  },
  "mmap-2025-p0b-z16": {
    "taskId": "mmap-2025-p0b-z16",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 22",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy iloraz q ciągu geometrycznego, a następnie obliczamy czwarty wyraz ciągu.",
      "steps": [
        "Krok 1: Obliczamy iloraz ciągu geometrycznego: q = a₂ / a₁ = 9 / 27 = 1/3.",
        "Krok 2: Ze wzoru na n-ty wyraz ciągu geometrycznego: a₄ = a₁ · q³ = 27 · (1/3)³ = 27 · (1/27) = 1.",
        "Krok 3: Prawidłowa jest odpowiedź A."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2025-p0b-z17": {
    "taskId": "mmap-2025-p0b-z17",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 22",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zastępujemy tg α ilorazem sin α / cos α i dzielimy obie strony równania przez sin α > 0 (gdyż α jest kątem ostrym).",
      "steps": [
        "Krok 1: Ponieważ α ∈ (0°, 90°), mamy sin α > 0 oraz cos α > 0. Podstawiamy tg α = sin α / cos α: √3 · (sin α / cos α) = 2 sin α.",
        "Krok 2: Dzielimy obie strony przez sin α ≠ 0: √3 / cos α = 2.",
        "Krok 3: Wyznaczamy cos α = √3 / 2, co odpowiada odpowiedzi D."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2025-p0b-z18-1": {
    "taskId": "mmap-2025-p0b-z18-1",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 23",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Środkowa CD dzieli przyprostokątną AB na dwie równe części po 3, co pozwala wyznaczyć |AC| z twierdzenia Pitagorasa.",
      "steps": [
        "Krok 1: Ponieważ CD jest środkową boku AB = 6, punkt D jest środkiem odcinka AB, więc |AD| = |DB| = 3.",
        "Krok 2: W trójkącie prostokątnym ADC przeciwprostokątna ma długość |CD| = 5. Z twierdzenia Pitagorasa: |AC|² + 3² = 5² ⇒ |AC|² = 25 − 9 = 16 ⇒ |AC| = 4.",
        "Krok 3: W trójkącie prostokątnym ADC obliczamy tg α = |AC| / |AD| = 4/3, co odpowiada odpowiedzi C."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2025-p0b-z18-2": {
    "taskId": "mmap-2025-p0b-z18-2",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 23",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy przeciwprostokątną BC trójkąta ABC z twierdzenia Pitagorasa, a następnie sin β = |AC| / |BC|.",
      "steps": [
        "Krok 1: Z poprzedniego podpunktu wiemy, że |AC| = 4, a z treści zadania |AB| = 6.",
        "Krok 2: W trójkącie prostokątnym ABC obliczamy przeciwprostokątną BC: |BC| = √(|AC|² + |AB|²) = √(4² + 6²) = √(16 + 36) = √52 = 2√13.",
        "Krok 3: Obliczamy sinus kąta β: sin β = |AC| / |BC| = 4 / (2√13) = 2 / √13, co odpowiada odpowiedzi B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2025-p0b-z19": {
    "taskId": "mmap-2025-p0b-z19",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 24",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy kąt środkowy AOB z twierdzenia o kącie wpisanym i środkowym, a następnie korzystamy z równoramienności trójkąta AOB.",
      "steps": [
        "Krok 1: Kąt wpisany BCA = 50° oraz kąt środkowy AOB są oparte na tym samym łuku AB, więc |∡AOB| = 2 · 50° = 100°.",
        "Krok 2: Odcinki OA i OB są promieniami okręgu (|OA| = |OB|), więc trójkąt AOB jest równoramienny i |∡OAB| = |∡ABO|.",
        "Krok 3: Z sumy kątów trójkąta AOB: |∡ABO| = (180° − 100°) / 2 = 80° / 2 = 40°, co odpowiada odpowiedzi B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2025-p0b-z20": {
    "taskId": "mmap-2025-p0b-z20",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 24",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Korzystamy ze skali podobieństwa trójkątów ABC oraz BDA, porównując odpowiadające sobie boki.",
      "steps": [
        "Krok 1: Ponieważ trójkąty ABC oraz BDA są podobne, stosunki odpowiadających boków są równe: |AB| / |BD| = |BC| / |DA| = |AC| / |BA|.",
        "Krok 2: Podstawiamy dane |AC| = |BC| = 4 oraz |AB| = |BA| = 3 do proporcji |AB| / |BD| = |AC| / |BA|: 3 / |BD| = 4 / 3.",
        "Krok 3: Rozwiązujemy proporcję: |BD| = (3 · 3) / 4 = 9/4 = 2,25, co odpowiada odpowiedzi C."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2025-p0b-z21": {
    "taskId": "mmap-2025-p0b-z21",
    "officialAnswer": "FP (s1: F, s2: P)",
    "acceptedValues": [
      "FP"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 25",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (FP).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy długość boku AC z twierdzenia cosinusów oraz obliczamy pole trójkąta ze wzoru P = 1/2 · a · b · sin γ.",
      "steps": [
        "Krok 1: Z twierdzenia cosinusów dla trójkąta ABC: |AC|² = 11² + 12² − 2 · 11 · 12 · cos 60° = 121 + 144 − 264 · (1/2) = 265 − 132 = 133, więc |AC| = √133 (≠ 11 i ≠ 12). Boki mają różne długości, więc trójkąt nie jest równoramienny (F).",
        "Krok 2: Obliczamy pole trójkąta: P = 1/2 · |AB| · |BC| · sin 60° = 1/2 · 11 · 12 · (√3 / 2) = 66 · (√3 / 2) = 33√3, więc drugie stwierdzenie jest prawdziwe (P)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (FP)."
    }
  },
  "mmap-2025-p0b-z22": {
    "taskId": "mmap-2025-p0b-z22",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 25",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Punkt przecięcia przekątnych kwadratu jest środkiem każdej przekątnej, więc długość przekątnej wynosi 2 · |AS|.",
      "steps": [
        "Krok 1: Obliczamy odległość między wierzchołkiem A = (4, −1) a środkiem S = (1, 3): |AS| = √((1 − 4)² + (3 − (−1))²) = √((−3)² + 4²) = √(9 + 16) = √25 = 5.",
        "Krok 2: Przekątna kwadratu AC jest dwa razy dłuższa od odcinka AS: |AC| = 2 · |AS| = 2 · 5 = 10, co odpowiada odpowiedzi B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2025-p0b-z23": {
    "taskId": "mmap-2025-p0b-z23",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 26",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Dwie proste w postaci kierunkowej są równoległe wtedy i tylko wtedy, gdy ich współczynniki kierunkowe są równe.",
      "steps": [
        "Krok 1: Współczynnik kierunkowy prostej k wynosi aₖ = m − 2, a prostej l wynosi aₗ = −4.",
        "Krok 2: Przyrównujemy współczynniki kierunkowe: m − 2 = −4 ⇒ m = −2, co odpowiada odpowiedzi A."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2025-p0b-z24": {
    "taskId": "mmap-2025-p0b-z24",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 26",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Obliczamy kwadrat promienia okręgu jako kwadrat odległości punktu P od środka S i podstawiamy do równania okręgu.",
      "steps": [
        "Krok 1: Promień okręgu to odległość środka S = (2, 4) od punktu P = (0, 0): r² = |SP|² = (0 − 2)² + (0 − 4)² = 4 + 16 = 20.",
        "Krok 2: Wzór okręgu o środku S = (a, b) = (2, 4) i promieniu r ma postać (x − a)² + (y − b)² = r², czyli (x − 2)² + (y − 4)² = 20 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2025-p0b-z25": {
    "taskId": "mmap-2025-p0b-z25",
    "officialAnswer": "V = 64π",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 27–30",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "3 pkt – zastosowanie poprawnej metody i poprawny wynik: V = 64π.",
      "2 pkt – zapisanie promienia podstawy stożka r = 4√3 (lub r² = 48) oraz wysokości stożka H = 4 ALBO wyznaczenie jednej z tych wielkości i wyrażenie objętości przez jedną zmienną.",
      "1 pkt – zapisanie promienia r = 4√3, r² = 48 lub wysokości H = 4, ALBO zapisanie układu równań prowadzącego do obliczenia r i H.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 28–29 zasad oceniania).",
      "steps": [
        "Krok 1: W przekroju osiowym stożka wysokość dzieli kąt rozwarcia 120° na dwa kąty po 60°, tworząc z promieniem podstawy r i tworzącą l = 8 trójkąt prostokątny o kątach 30°, 60°, 90°.",
        "Krok 2: Obliczamy promień podstawy: r = 8 · sin 60° = 8 · (√3 / 2) = 4√3.",
        "Krok 3: Obliczamy wysokość stożka: H = 8 · cos 60° = 8 · (1/2) = 4.",
        "Krok 4: Obliczamy objętość stożka: V = 1/3 · π · r² · H = 1/3 · π · (4√3)² · 4 = 1/3 · π · 48 · 4 = 64π."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — wymaga ręcznej oceny zapisu obliczeń."
    }
  },
  "mmap-2025-p0b-z26": {
    "taskId": "mmap-2025-p0b-z26",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 31",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy krawędź sześcianu z jego objętości V = a³, a następnie obliczamy przekątną d = a√3.",
      "steps": [
        "Krok 1: Z wzoru na objętość sześcianu V = a³ mamy a³ = 729 = 9³, czyli krawędź sześcianu ma długość a = 9.",
        "Krok 2: Długość przekątnej sześcianu o krawędzi a wynosi d = a√3 = 9√3, co odpowiada odpowiedzi D."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2025-p0b-z27": {
    "taskId": "mmap-2025-p0b-z27",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 31",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Ustalamy miejsce cyfry 0 oraz zliczamy możliwe wybory pozostałych cyfr z reguły mnożenia.",
      "steps": [
        "Krok 1: Cyfra setek liczby trzycyfrowej nie może być równa 0, a cyfra jedności liczby nieparzystej musi należeć do zbioru {1, 3, 5, 7, 9} (nie może być równa 0).",
        "Krok 2: Zatem jedynym miejscem dla cyfry 0 jest cyfra dziesiątek (1 możliwość).",
        "Krok 3: Cyfrę setek wybieramy spośród {1, 2, …, 9} na 9 sposobów, a cyfrę jedności spośród {1, 3, 5, 7, 9} na 5 sposobów. Łącznie otrzymujemy 9 · 1 · 5 = 45 takich liczb (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2025-p0b-z28": {
    "taskId": "mmap-2025-p0b-z28",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 32",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zliczamy wszystkie możliwe pary wyników dwóch rzutów kostką oraz pary dające sumę oczek równą 11.",
      "steps": [
        "Krok 1: Liczba wszystkich możliwych wyników dwukrotnego rzutu kostką wynosi |Ω| = 6 · 6 = 36.",
        "Krok 2: Zdarzeniu A (suma oczek równa 11) sprzyjają dokładnie dwa wyniki: (5, 6) oraz (6, 5), więc |A| = 2.",
        "Krok 3: Prawdopodobieństwo zdarzenia A wynosi P(A) = |A| / |Ω| = 2/36, co odpowiada odpowiedzi B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2025-p0b-z29": {
    "taskId": "mmap-2025-p0b-z29",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 32",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Korzystamy z definicji średniej arytmetycznej siedmiu liczb, wyznaczając łączną sumę i odejmując znane składniki.",
      "steps": [
        "Krok 1: Z definicji średniej arytmetycznej: (1 + 2 + 3 + 4 + 5 + x + y) / 7 = 3.",
        "Krok 2: Mnożymy obie strony przez 7: 15 + x + y = 21.",
        "Krok 3: Wyznaczamy x + y = 21 − 15 = 6, co odpowiada odpowiedzi A."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2025-p0b-z30": {
    "taskId": "mmap-2025-p0b-z30",
    "officialAnswer": "1. Mediana: 4,5 | 2. Dominanta: 6",
    "allowRounding": false,
    "subAnswers": {
      "n1": {
        "accepted": [
          "4,5",
          "4.5",
          "9/2"
        ],
        "label": "Mediana ocen",
        "points": 1
      },
      "n2": {
        "accepted": [
          "6"
        ],
        "label": "Dominanta ocen",
        "points": 1
      }
    },
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 33",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "2 pkt – poprawne uzupełnienie dwóch zdań (mediana = 4,5 oraz dominanta = 6).",
      "1 pkt – poprawne uzupełnienie jednego zdania.",
      "0 pkt – brak spełnienia powyższych kryteriów.",
      "Uwaga CKE: Nie akceptuje się zaokrągleń otrzymanych wyników."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Odczytujemy liczebności ocen z diagramu (1, 3, 4, 4, 5, 7) dla 24 uczniów, a następnie obliczamy medianę i dominantę.",
      "steps": [
        "Krok 1: Z diagramu odczytujemy liczbę uczniów dla kolejnych ocen: 1 (1 uczeń), 2 (3 uczniów), 3 (4 uczniów), 4 (4 uczniów), 5 (5 uczniów), 6 (7 uczniów); suma wynosi 24.",
        "Krok 2: Ponieważ liczba uczniów (24) jest parzysta, mediana jest średnią arytmetyczną 12. i 13. wyniku w uporządkowanym ciągu ocen.",
        "Krok 3: Oceny od 1 do 4 zajmują łącznie 1 + 3 + 4 + 4 = 12 pierwszych pozycji, więc 12. wynik to 4, a 13. wynik to 5. Mediana wynosi (4 + 5) / 2 = 4,5.",
        "Krok 4: Dominanta to ocena występująca najczęściej – najwięcej uczniów (7) otrzymało ocenę 6, więc dominanta wynosi 6."
      ],
      "pointsBreakdown": "1 pkt za poprawną medianę (4,5) + 1 pkt za poprawną dominantę (6)."
    }
  },
  "mmap-2025-p0b-z31": {
    "taskId": "mmap-2025-p0b-z31",
    "officialAnswer": "P(x) = −2x² + 22x + 88, dziedzina D = (0, 11), maksimum dla x = 11/2",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2025, Wersja B), str. 33–36",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf",
    "criteria": [
      "4 pkt – zastosowanie poprawnej metody i poprawne wyniki: P(x) = −2x² + 22x + 88 oraz D = (0, 11) oraz x = 11/2.",
      "3 pkt – wyznaczenie poprawnego wzoru P(x) i dziedziny D = (0, 11) ALBO poprawnego wzoru P(x) (bez dziedziny) oraz pierwszej współrzędnej wierzchołka x = 11/2.",
      "2 pkt – wyznaczenie poprawnego wzoru P(x) bez dziedziny ALBO zapisanie zależności między krawędziami BF i AB oraz wyznaczenie zakresu zmienności x ∈ (0, 11).",
      "1 pkt – zapisanie zależności x + 4 + |BF| = 15 ALBO wzoru P = 2 · (4x + x · |BF| + 4 · |BF|) ALBO zakresu zmienności x ∈ (0, 11).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 35–36 zasad oceniania).",
      "steps": [
        "Krok 1: Z warunku sumy trzech krawędzi wychodzących z wierzchołka B: |AB| + |BC| + |BF| = 15 ⇒ x + 4 + |BF| = 15 ⇒ |BF| = 11 − x.",
        "Krok 2: Ponieważ długości krawędzi prostopadłościanu są dodatnie (x > 0 oraz 11 − x > 0), dziedziną funkcji P jest przedział D = (0, 11).",
        "Krok 3: Wyznaczamy pole powierzchni całkowitej: P(x) = 2 · [x · 4 + x · (11 − x) + 4 · (11 − x)] = 2 · (−x² + 11x + 44) = −2x² + 22x + 88.",
        "Krok 4: Wykresem funkcji P jest fragment paraboli skierowanej ramionami do dołu (a = −2 < 0). Pierwsza współrzędna wierzchołka wynosi p = −22 / (2 · (−2)) = 11/2 ∈ (0, 11), więc pole powierzchni całkowitej jest największe dla x = 11/2."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — wymaga ręcznej oceny zapisu obliczeń."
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
