(function (global) {
  'use strict';

  // Zweryfikowany arkusz: mat-2024-f2023-podst-maj-a
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mmap-2024-p0a-z1",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "1",
    "orderIndex": 1,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dana jest nierówność |x − 1| ≥ 3. Na którym rysunku poprawnie zaznaczono na osi liczbowej zbiór wszystkich liczb rzeczywistych spełniających powyższą nierówność? Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "|x − 1| ≥ 3",
    "figureSvg": "<svg viewBox=\"0 0 360 176\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Cztery osie liczbowe A, B, C, D z zaznaczonymi przedziałami przy liczbach -2 oraz 4\"><text x=\"8\" y=\"28\" font-size=\"11.5\" font-weight=\"bold\" fill=\"currentColor\">A.</text><rect x=\"125\" y=\"15\" width=\"130\" height=\"9\" fill=\"currentColor\" fill-opacity=\"0.24\"/><line x1=\"125\" y1=\"15\" x2=\"255\" y2=\"15\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"38\" y1=\"24\" x2=\"342\" y2=\"24\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"346,24 339,20.8 339,27.2\" fill=\"currentColor\"/><path d=\"M125,20V28 M255,20V28\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"125\" cy=\"24\" r=\"3.4\" fill=\"currentColor\"/><circle cx=\"255\" cy=\"24\" r=\"3.4\" fill=\"currentColor\"/><g font-size=\"10\" fill=\"currentColor\"><text x=\"125\" y=\"40\" text-anchor=\"middle\">−2</text><text x=\"255\" y=\"40\" text-anchor=\"middle\">4</text><text x=\"342\" y=\"38\" font-style=\"italic\">x</text></g><text x=\"8\" y=\"68\" font-size=\"11.5\" font-weight=\"bold\" fill=\"currentColor\">B.</text><rect x=\"44\" y=\"55\" width=\"81\" height=\"9\" fill=\"currentColor\" fill-opacity=\"0.24\"/><line x1=\"44\" y1=\"55\" x2=\"125\" y2=\"55\" stroke=\"currentColor\" stroke-width=\"1.2\"/><rect x=\"255\" y=\"55\" width=\"79\" height=\"9\" fill=\"currentColor\" fill-opacity=\"0.24\"/><line x1=\"255\" y1=\"55\" x2=\"334\" y2=\"55\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"38\" y1=\"64\" x2=\"342\" y2=\"64\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"346,64 339,60.8 339,67.2\" fill=\"currentColor\"/><path d=\"M125,60V68 M255,60V68\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"125\" cy=\"64\" r=\"3.4\" fill=\"currentColor\"/><circle cx=\"255\" cy=\"64\" r=\"3.4\" fill=\"currentColor\"/><g font-size=\"10\" fill=\"currentColor\"><text x=\"125\" y=\"80\" text-anchor=\"middle\">−2</text><text x=\"255\" y=\"80\" text-anchor=\"middle\">4</text><text x=\"342\" y=\"78\" font-style=\"italic\">x</text></g><text x=\"8\" y=\"108\" font-size=\"11.5\" font-weight=\"bold\" fill=\"currentColor\">C.</text><rect x=\"125\" y=\"95\" width=\"130\" height=\"9\" fill=\"currentColor\" fill-opacity=\"0.24\"/><line x1=\"125\" y1=\"95\" x2=\"255\" y2=\"95\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"38\" y1=\"104\" x2=\"342\" y2=\"104\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"346,104 339,100.8 339,107.2\" fill=\"currentColor\"/><path d=\"M125,100V108 M255,100V108\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"125\" cy=\"104\" r=\"3.4\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"255\" cy=\"104\" r=\"3.4\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"1.8\"/><g font-size=\"10\" fill=\"currentColor\"><text x=\"125\" y=\"120\" text-anchor=\"middle\">−2</text><text x=\"255\" y=\"120\" text-anchor=\"middle\">4</text><text x=\"342\" y=\"118\" font-style=\"italic\">x</text></g><text x=\"8\" y=\"148\" font-size=\"11.5\" font-weight=\"bold\" fill=\"currentColor\">D.</text><rect x=\"44\" y=\"135\" width=\"81\" height=\"9\" fill=\"currentColor\" fill-opacity=\"0.24\"/><line x1=\"44\" y1=\"135\" x2=\"125\" y2=\"135\" stroke=\"currentColor\" stroke-width=\"1.2\"/><rect x=\"255\" y=\"135\" width=\"79\" height=\"9\" fill=\"currentColor\" fill-opacity=\"0.24\"/><line x1=\"255\" y1=\"135\" x2=\"334\" y2=\"135\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"38\" y1=\"144\" x2=\"342\" y2=\"144\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"346,144 339,140.8 339,147.2\" fill=\"currentColor\"/><path d=\"M125,140V148 M255,140V148\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"125\" cy=\"144\" r=\"3.4\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"255\" cy=\"144\" r=\"3.4\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"1.8\"/><g font-size=\"10\" fill=\"currentColor\"><text x=\"125\" y=\"160\" text-anchor=\"middle\">−2</text><text x=\"255\" y=\"160\" text-anchor=\"middle\">4</text><text x=\"342\" y=\"158\" font-style=\"italic\">x</text></g></svg>",
    "options": [
      {
        "key": "A",
        "label": "Rysunek A: przedział domknięty [−2, 4]"
      },
      {
        "key": "B",
        "label": "Rysunek B: suma przedziałów (−∞, −2] ∪ [4, +∞)"
      },
      {
        "key": "C",
        "label": "Rysunek C: przedział otwarty (−2, 4)"
      },
      {
        "key": "D",
        "label": "Rysunek D: suma przedziałów (−∞, −2) ∪ (4, +∞)"
      }
    ],
    "pdfPage": 4,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0a-z2",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "2",
    "orderIndex": 2,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba (1/16)⁸ · 8¹⁶ jest równa",
    "options": [
      {
        "key": "A",
        "label": "2²⁴"
      },
      {
        "key": "B",
        "label": "2¹⁶"
      },
      {
        "key": "C",
        "label": "2¹²"
      },
      {
        "key": "D",
        "label": "2⁸"
      }
    ],
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z3",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "3",
    "orderIndex": 3,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Wykaż, że dla każdej liczby naturalnej n ≥ 1 liczba n² + (n + 1)² + (n + 2)² przy dzieleniu przez 3 daje resztę 2.",
    "mathExpression": "n² + (n + 1)² + (n + 2)²",
    "placeholder": "Rozwiń kwadraty sum, wyłącz czynnik 3 przed nawias (lub zbadaj reszty kolejnych liczb) i zapisz wniosek...",
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z4",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "4",
    "orderIndex": 4,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba log_√3 9 jest równa",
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
        "label": "4"
      },
      {
        "key": "D",
        "label": "9"
      }
    ],
    "pdfPage": 6,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z5",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "5",
    "orderIndex": 5,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Dla każdej liczby rzeczywistej a i dla każdej liczby rzeczywistej b wartość wyrażenia (2a + b)² − (2a − b)² jest równa wartości wyrażenia",
    "options": [
      {
        "key": "A",
        "label": "8a²"
      },
      {
        "key": "B",
        "label": "8ab"
      },
      {
        "key": "C",
        "label": "−8ab"
      },
      {
        "key": "D",
        "label": "2b²"
      }
    ],
    "pdfPage": 6,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z6",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "6",
    "orderIndex": 6,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Zbiorem wszystkich rozwiązań nierówności 1 − 3/2 x < 2/3 − x jest przedział",
    "options": [
      {
        "key": "A",
        "label": "(−∞, −2/3)"
      },
      {
        "key": "B",
        "label": "(−∞, 2/3)"
      },
      {
        "key": "C",
        "label": "(−2/3, +∞)"
      },
      {
        "key": "D",
        "label": "(2/3, +∞)"
      }
    ],
    "pdfPage": 7,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z7",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "7",
    "orderIndex": 7,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Równanie (x + 1) / ((x + 2)(x − 3)) = 0 w zbiorze liczb rzeczywistych",
    "options": [
      {
        "key": "A",
        "label": "nie ma rozwiązania."
      },
      {
        "key": "B",
        "label": "ma dokładnie jedno rozwiązanie: (−1)."
      },
      {
        "key": "C",
        "label": "ma dokładnie dwa rozwiązania: (−2) oraz 3."
      },
      {
        "key": "D",
        "label": "ma dokładnie trzy rozwiązania: (−1), (−2) oraz 3."
      }
    ],
    "pdfPage": 7,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z8",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "8",
    "orderIndex": 8,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Dany jest wielomian W(x) = 3x³ + 6x² + 9x. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "W(x) = 3x³ + 6x² + 9x",
    "statements": [
      {
        "id": "s1",
        "text": "Wielomian W jest iloczynem wielomianów F(x) = 3x i G(x) = x² + 2x + 3."
      },
      {
        "id": "s2",
        "text": "Liczba (−1) jest rozwiązaniem równania W(x) = 0."
      }
    ],
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z9",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "9",
    "orderIndex": 9,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Rozwiąż równanie. Zapisz obliczenia.",
    "mathExpression": "x³ − 2x² − 3x + 6 = 0",
    "placeholder": "Zastosuj metodę grupowania wyrazów, rozłóż lewą stronę na czynniki i oblicz wszystkie pierwiastki...",
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z10",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "10",
    "orderIndex": 10,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W październiku 2022 roku założono dwa sady, w których posadzono łącznie 1960 drzew. Po roku stwierdzono, że uschło 5% drzew w pierwszym sadzie i 10% drzew w drugim sadzie. Uschnięte drzewa usunięto, a nowych nie dosadzano. Liczba drzew, które pozostały w drugim sadzie, stanowiła 60% liczby drzew, które pozostały w pierwszym sadzie. Niech x oraz y oznaczają liczby drzew posadzonych – odpowiednio – w pierwszym i drugim sadzie. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Układem równań, którego poprawne rozwiązanie prowadzi do obliczenia liczby x drzew posadzonych w pierwszym sadzie oraz liczby y drzew posadzonych w drugim sadzie, jest",
    "options": [
      {
        "key": "A",
        "label": "{ x + y = 1960 ;  0,6 · 0,95x = 0,9y }"
      },
      {
        "key": "B",
        "label": "{ x + y = 1960 ;  0,95x = 0,6 · 0,9y }"
      },
      {
        "key": "C",
        "label": "{ x + y = 1960 ;  0,05x = 0,6 · 0,1y }"
      },
      {
        "key": "D",
        "label": "{ x + y = 1960 ;  0,4 · 0,95x = 0,9y }"
      }
    ],
    "pdfPage": 10,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z11",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "11",
    "orderIndex": 11,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Na rysunku, w kartezjańskim układzie współrzędnych (x, y), przedstawiono dwie proste równoległe, które są interpretacją geometryczną jednego z poniższych układów równań A–D. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Układem równań, którego interpretację geometryczną przedstawiono na rysunku, jest",
    "figureSvg": "<svg viewBox=\"0 0 260 236\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Dwie proste równoległe malejące w układzie współrzędnych: pierwsza przecina oś Oy w punkcie (0, 3), druga w punkcie (0, -1)\"><line x1=\"20\" y1=\"128\" x2=\"236\" y2=\"128\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"240,128 233,124.5 233,131.5\" fill=\"currentColor\"/><line x1=\"120\" y1=\"220\" x2=\"120\" y2=\"18\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"120,14 116.5,21 123.5,21\" fill=\"currentColor\"/><path d=\"M144,124V132 M116,104H124\" stroke=\"currentColor\" stroke-width=\"1.2\"/><g font-size=\"10\" fill=\"currentColor\"><text x=\"114\" y=\"141\" text-anchor=\"end\">0</text><text x=\"144\" y=\"143\" text-anchor=\"middle\">1</text><text x=\"113\" y=\"107.5\" text-anchor=\"end\">1</text><text x=\"236\" y=\"142\" font-size=\"11\" font-style=\"italic\">x</text><text x=\"110\" y=\"22\" font-size=\"11\" font-style=\"italic\">y</text></g><line x1=\"96\" y1=\"20.0\" x2=\"199.2\" y2=\"174.8\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"40.8\" y1=\"33.2\" x2=\"163.2\" y2=\"216.8\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>",
    "options": [
      {
        "key": "A",
        "label": "{ y = −3/2 x + 3 ;  y = −3/2 x − 1 }"
      },
      {
        "key": "B",
        "label": "{ y = 3/2 x + 3 ;  y = −2/3 x − 1 }"
      },
      {
        "key": "C",
        "label": "{ y = 3/2 x + 3 ;  y = 3/2 x − 1 }"
      },
      {
        "key": "D",
        "label": "{ y = −3/2 x − 3 ;  y = 3/2 x + 1 }"
      }
    ],
    "pdfPage": 11,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0a-z12",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "12",
    "orderIndex": 12,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Funkcja liniowa f jest określona wzorem f(x) = (−2k + 3)x + k − 1, gdzie k ∈ ℝ. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Funkcja f jest malejąca dla każdej liczby k należącej do przedziału",
    "options": [
      {
        "key": "A",
        "label": "(−∞, 1)"
      },
      {
        "key": "B",
        "label": "(−∞, −3/2)"
      },
      {
        "key": "C",
        "label": "(1, +∞)"
      },
      {
        "key": "D",
        "label": "(3/2, +∞)"
      }
    ],
    "pdfPage": 12,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z13",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "13",
    "orderIndex": 13,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Funkcje liniowe f oraz g, określone wzorami f(x) = 3x + 6 oraz g(x) = ax + 7, mają to samo miejsce zerowe. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Współczynnik a we wzorze funkcji g jest równy",
    "options": [
      {
        "key": "A",
        "label": "(−7/2)"
      },
      {
        "key": "B",
        "label": "(−2/7)"
      },
      {
        "key": "C",
        "label": "2/7"
      },
      {
        "key": "D",
        "label": "7/2"
      }
    ],
    "pdfPage": 12,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z14-1",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "14.1",
    "orderIndex": 14,
    "type": "text",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment paraboli, która jest wykresem funkcji kwadratowej f (zobacz rysunek). Wierzchołek tej paraboli oraz punkty przecięcia paraboli z osiami układu współrzędnych mają obie współrzędne całkowite. Uzupełnij poniższe zdanie. Wpisz odpowiedni przedział w wykropkowanym miejscu tak, aby zdanie było prawdziwe.",
    "mathExpression": "Zbiorem wszystkich rozwiązań nierówności f(x) ≥ 0 jest przedział ……………………… .",
    "figureSvg": "<svg viewBox=\"0 0 288 306\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji kwadratowej f: parabola skierowana ramionami do dołu o wierzchołku (1, 9), przecinająca oś Ox w punktach (-2, 0) i (4, 0) oraz oś Oy w punkcie (0, 8)\"><path d=\"M28,30V286 M44,30V286 M60,30V286 M76,30V286 M92,30V286 M108,30V286 M124,30V286 M156,30V286 M172,30V286 M188,30V286 M204,30V286 M220,30V286 M236,30V286 M252,30V286 M28,286H252 M28,270H252 M28,254H252 M28,238H252 M28,222H252 M28,206H252 M28,174H252 M28,158H252 M28,142H252 M28,126H252 M28,110H252 M28,94H252 M28,78H252 M28,62H252 M28,46H252 M28,30H252\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"20\" y1=\"190\" x2=\"268\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"272,190 265,186.5 265,193.5\" fill=\"currentColor\"/><line x1=\"140\" y1=\"296\" x2=\"140\" y2=\"18\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,14 136.5,21 143.5,21\" fill=\"currentColor\"/><path d=\"M28,187V193 M44,187V193 M60,187V193 M76,187V193 M92,187V193 M108,187V193 M124,187V193 M156,187V193 M172,187V193 M188,187V193 M204,187V193 M220,187V193 M236,187V193 M252,187V193 M137,286H143 M137,270H143 M137,254H143 M137,238H143 M137,222H143 M137,206H143 M137,174H143 M137,158H143 M137,142H143 M137,126H143 M137,110H143 M137,94H143 M137,78H143 M137,62H143 M137,46H143 M137,30H143\" stroke=\"currentColor\" stroke-width=\"1\"/><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"28\" y=\"203\">−7</text><text x=\"44\" y=\"203\">−6</text><text x=\"60\" y=\"203\">−5</text><text x=\"76\" y=\"203\">−4</text><text x=\"92\" y=\"203\">−3</text><text x=\"108\" y=\"203\">−2</text><text x=\"124\" y=\"203\">−1</text><text x=\"156\" y=\"203\">1</text><text x=\"172\" y=\"203\">2</text><text x=\"188\" y=\"203\">3</text><text x=\"204\" y=\"203\">4</text><text x=\"220\" y=\"203\">5</text><text x=\"236\" y=\"203\">6</text><text x=\"252\" y=\"203\">7</text></g><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"134\" y=\"289\">−6</text><text x=\"134\" y=\"273\">−5</text><text x=\"134\" y=\"257\">−4</text><text x=\"134\" y=\"241\">−3</text><text x=\"134\" y=\"225\">−2</text><text x=\"134\" y=\"209\">−1</text><text x=\"134\" y=\"177\">1</text><text x=\"134\" y=\"161\">2</text><text x=\"134\" y=\"145\">3</text><text x=\"134\" y=\"129\">4</text><text x=\"134\" y=\"113\">5</text><text x=\"134\" y=\"97\">6</text><text x=\"134\" y=\"81\">7</text><text x=\"134\" y=\"65\">8</text><text x=\"134\" y=\"49\">9</text><text x=\"134\" y=\"33\">10</text><text x=\"137\" y=\"200\" font-size=\"8.2\">0</text></g><text x=\"268\" y=\"204\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"130\" y=\"20\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M94.0,286 Q156.0,-194.0 218.0,286\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"/><text x=\"58\" y=\"88\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "placeholder": "Wpisz przedział...",
    "pdfPage": 13,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0a-z14-2",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "14.2",
    "orderIndex": 15,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment paraboli, która jest wykresem funkcji kwadratowej f (zobacz rysunek). Wierzchołek tej paraboli oraz punkty przecięcia paraboli z osiami układu współrzędnych mają obie współrzędne całkowite. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Funkcja kwadratowa f jest określona wzorem",
    "figureSvg": "<svg viewBox=\"0 0 288 306\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji kwadratowej f: parabola skierowana ramionami do dołu o wierzchołku (1, 9), przecinająca oś Ox w punktach (-2, 0) i (4, 0) oraz oś Oy w punkcie (0, 8)\"><path d=\"M28,30V286 M44,30V286 M60,30V286 M76,30V286 M92,30V286 M108,30V286 M124,30V286 M156,30V286 M172,30V286 M188,30V286 M204,30V286 M220,30V286 M236,30V286 M252,30V286 M28,286H252 M28,270H252 M28,254H252 M28,238H252 M28,222H252 M28,206H252 M28,174H252 M28,158H252 M28,142H252 M28,126H252 M28,110H252 M28,94H252 M28,78H252 M28,62H252 M28,46H252 M28,30H252\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"20\" y1=\"190\" x2=\"268\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"272,190 265,186.5 265,193.5\" fill=\"currentColor\"/><line x1=\"140\" y1=\"296\" x2=\"140\" y2=\"18\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,14 136.5,21 143.5,21\" fill=\"currentColor\"/><path d=\"M28,187V193 M44,187V193 M60,187V193 M76,187V193 M92,187V193 M108,187V193 M124,187V193 M156,187V193 M172,187V193 M188,187V193 M204,187V193 M220,187V193 M236,187V193 M252,187V193 M137,286H143 M137,270H143 M137,254H143 M137,238H143 M137,222H143 M137,206H143 M137,174H143 M137,158H143 M137,142H143 M137,126H143 M137,110H143 M137,94H143 M137,78H143 M137,62H143 M137,46H143 M137,30H143\" stroke=\"currentColor\" stroke-width=\"1\"/><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"28\" y=\"203\">−7</text><text x=\"44\" y=\"203\">−6</text><text x=\"60\" y=\"203\">−5</text><text x=\"76\" y=\"203\">−4</text><text x=\"92\" y=\"203\">−3</text><text x=\"108\" y=\"203\">−2</text><text x=\"124\" y=\"203\">−1</text><text x=\"156\" y=\"203\">1</text><text x=\"172\" y=\"203\">2</text><text x=\"188\" y=\"203\">3</text><text x=\"204\" y=\"203\">4</text><text x=\"220\" y=\"203\">5</text><text x=\"236\" y=\"203\">6</text><text x=\"252\" y=\"203\">7</text></g><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"134\" y=\"289\">−6</text><text x=\"134\" y=\"273\">−5</text><text x=\"134\" y=\"257\">−4</text><text x=\"134\" y=\"241\">−3</text><text x=\"134\" y=\"225\">−2</text><text x=\"134\" y=\"209\">−1</text><text x=\"134\" y=\"177\">1</text><text x=\"134\" y=\"161\">2</text><text x=\"134\" y=\"145\">3</text><text x=\"134\" y=\"129\">4</text><text x=\"134\" y=\"113\">5</text><text x=\"134\" y=\"97\">6</text><text x=\"134\" y=\"81\">7</text><text x=\"134\" y=\"65\">8</text><text x=\"134\" y=\"49\">9</text><text x=\"134\" y=\"33\">10</text><text x=\"137\" y=\"200\" font-size=\"8.2\">0</text></g><text x=\"268\" y=\"204\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"130\" y=\"20\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M94.0,286 Q156.0,-194.0 218.0,286\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"/><text x=\"58\" y=\"88\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "f(x) = −(x + 1)² − 9"
      },
      {
        "key": "B",
        "label": "f(x) = −(x − 1)² + 9"
      },
      {
        "key": "C",
        "label": "f(x) = −(x − 1)² − 9"
      },
      {
        "key": "D",
        "label": "f(x) = −(x + 1)² + 9"
      }
    ],
    "pdfPage": 13,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0a-z14-3",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "14.3",
    "orderIndex": 16,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment paraboli, która jest wykresem funkcji kwadratowej f o wierzchołku w punkcie (1, 9) oraz miejscach zerowych (−2) i 4 (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Dla funkcji f prawdziwa jest równość",
    "figureSvg": "<svg viewBox=\"0 0 288 306\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji kwadratowej f: parabola skierowana ramionami do dołu o wierzchołku (1, 9), przecinająca oś Ox w punktach (-2, 0) i (4, 0) oraz oś Oy w punkcie (0, 8)\"><path d=\"M28,30V286 M44,30V286 M60,30V286 M76,30V286 M92,30V286 M108,30V286 M124,30V286 M156,30V286 M172,30V286 M188,30V286 M204,30V286 M220,30V286 M236,30V286 M252,30V286 M28,286H252 M28,270H252 M28,254H252 M28,238H252 M28,222H252 M28,206H252 M28,174H252 M28,158H252 M28,142H252 M28,126H252 M28,110H252 M28,94H252 M28,78H252 M28,62H252 M28,46H252 M28,30H252\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"20\" y1=\"190\" x2=\"268\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"272,190 265,186.5 265,193.5\" fill=\"currentColor\"/><line x1=\"140\" y1=\"296\" x2=\"140\" y2=\"18\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,14 136.5,21 143.5,21\" fill=\"currentColor\"/><path d=\"M28,187V193 M44,187V193 M60,187V193 M76,187V193 M92,187V193 M108,187V193 M124,187V193 M156,187V193 M172,187V193 M188,187V193 M204,187V193 M220,187V193 M236,187V193 M252,187V193 M137,286H143 M137,270H143 M137,254H143 M137,238H143 M137,222H143 M137,206H143 M137,174H143 M137,158H143 M137,142H143 M137,126H143 M137,110H143 M137,94H143 M137,78H143 M137,62H143 M137,46H143 M137,30H143\" stroke=\"currentColor\" stroke-width=\"1\"/><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"28\" y=\"203\">−7</text><text x=\"44\" y=\"203\">−6</text><text x=\"60\" y=\"203\">−5</text><text x=\"76\" y=\"203\">−4</text><text x=\"92\" y=\"203\">−3</text><text x=\"108\" y=\"203\">−2</text><text x=\"124\" y=\"203\">−1</text><text x=\"156\" y=\"203\">1</text><text x=\"172\" y=\"203\">2</text><text x=\"188\" y=\"203\">3</text><text x=\"204\" y=\"203\">4</text><text x=\"220\" y=\"203\">5</text><text x=\"236\" y=\"203\">6</text><text x=\"252\" y=\"203\">7</text></g><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"134\" y=\"289\">−6</text><text x=\"134\" y=\"273\">−5</text><text x=\"134\" y=\"257\">−4</text><text x=\"134\" y=\"241\">−3</text><text x=\"134\" y=\"225\">−2</text><text x=\"134\" y=\"209\">−1</text><text x=\"134\" y=\"177\">1</text><text x=\"134\" y=\"161\">2</text><text x=\"134\" y=\"145\">3</text><text x=\"134\" y=\"129\">4</text><text x=\"134\" y=\"113\">5</text><text x=\"134\" y=\"97\">6</text><text x=\"134\" y=\"81\">7</text><text x=\"134\" y=\"65\">8</text><text x=\"134\" y=\"49\">9</text><text x=\"134\" y=\"33\">10</text><text x=\"137\" y=\"200\" font-size=\"8.2\">0</text></g><text x=\"268\" y=\"204\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"130\" y=\"20\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M94.0,286 Q156.0,-194.0 218.0,286\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"/><text x=\"58\" y=\"88\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "f(−4) = f(6)"
      },
      {
        "key": "B",
        "label": "f(−4) = f(5)"
      },
      {
        "key": "C",
        "label": "f(−4) = f(4)"
      },
      {
        "key": "D",
        "label": "f(−4) = f(7)"
      }
    ],
    "pdfPage": 14,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0a-z14-4",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "14.4",
    "orderIndex": 17,
    "type": "text",
    "maxPoints": 2,
    "prompt": "Funkcje kwadratowe g oraz h są określone za pomocą funkcji f (o wykresie z zadania 14: wierzchołek (1, 9), miejsca zerowe (−2) i 4) następująco: g(x) = f(x + 3), h(x) = f(−x). Na rysunkach A–F przedstawiono, w kartezjańskim układzie współrzędnych (x, y), fragmenty wykresów różnych funkcji – w tym fragment wykresu funkcji g oraz fragment wykresu funkcji h. Uzupełnij tabelę. Każdej z funkcji g oraz h przyporządkuj fragment jej wykresu. Wpisz w każde pole właściwą literę wybraną spośród oznaczonych literami A–F.",
    "mathExpression": "g(x) = f(x + 3),   h(x) = f(−x)",
    "figureSvg": "<svg viewBox=\"0 0 420 594\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Sześć wykresów funkcji kwadratowych A, B, C, D, E, F w układach współrzędnych\"><text x=\"12\" y=\"24\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">A.</text><path d=\"M42,18V178 M52,18V178 M62,18V178 M72,18V178 M82,18V178 M92,18V178 M102,18V178 M122,18V178 M132,18V178 M142,18V178 M42,178H142 M42,168H142 M42,158H142 M42,148H142 M42,138H142 M42,128H142 M42,108H142 M42,98H142 M42,88H142 M42,78H142 M42,68H142 M42,58H142 M42,48H142 M42,38H142 M42,28H142 M42,18H142\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"36\" y1=\"118\" x2=\"154\" y2=\"118\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"157,118 151,115 151,121\" fill=\"currentColor\"/><line x1=\"112\" y1=\"184\" x2=\"112\" y2=\"9\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"112,6 109,12 115,12\" fill=\"currentColor\"/><path d=\"M42,115.5V120.5 M52,115.5V120.5 M62,115.5V120.5 M72,115.5V120.5 M82,115.5V120.5 M92,115.5V120.5 M102,115.5V120.5 M122,115.5V120.5 M132,115.5V120.5 M142,115.5V120.5 M109.5,178H114.5 M109.5,168H114.5 M109.5,158H114.5 M109.5,148H114.5 M109.5,138H114.5 M109.5,128H114.5 M109.5,108H114.5 M109.5,98H114.5 M109.5,88H114.5 M109.5,78H114.5 M109.5,68H114.5 M109.5,58H114.5 M109.5,48H114.5 M109.5,38H114.5 M109.5,28H114.5 M109.5,18H114.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><g font-size=\"7.5\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"52\" y=\"129\">−6</text><text x=\"72\" y=\"129\">−4</text><text x=\"92\" y=\"129\">−2</text><text x=\"132\" y=\"129\">2</text></g><g font-size=\"7.5\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"108\" y=\"180.5\">−6</text><text x=\"108\" y=\"160.5\">−4</text><text x=\"108\" y=\"140.5\">−2</text><text x=\"108\" y=\"100.5\">2</text><text x=\"108\" y=\"80.5\">4</text><text x=\"108\" y=\"60.5\">6</text><text x=\"108\" y=\"40.5\">8</text><text x=\"108\" y=\"20.5\">10</text><text x=\"109\" y=\"127.5\">0</text></g><text x=\"156\" y=\"129\" font-size=\"9.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"103\" y=\"12\" font-size=\"9.5\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M53.3,178 Q92,-122.0 130.7,178\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\"/><text x=\"216\" y=\"24\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">B.</text><path d=\"M246,18V178 M256,18V178 M266,18V178 M286,18V178 M296,18V178 M306,18V178 M316,18V178 M326,18V178 M336,18V178 M346,18V178 M246,178H346 M246,168H346 M246,158H346 M246,148H346 M246,138H346 M246,128H346 M246,108H346 M246,98H346 M246,88H346 M246,78H346 M246,68H346 M246,58H346 M246,48H346 M246,38H346 M246,28H346 M246,18H346\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"240\" y1=\"118\" x2=\"358\" y2=\"118\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"361,118 355,115 355,121\" fill=\"currentColor\"/><line x1=\"276\" y1=\"184\" x2=\"276\" y2=\"9\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"276,6 273,12 279,12\" fill=\"currentColor\"/><path d=\"M246,115.5V120.5 M256,115.5V120.5 M266,115.5V120.5 M286,115.5V120.5 M296,115.5V120.5 M306,115.5V120.5 M316,115.5V120.5 M326,115.5V120.5 M336,115.5V120.5 M346,115.5V120.5 M273.5,178H278.5 M273.5,168H278.5 M273.5,158H278.5 M273.5,148H278.5 M273.5,138H278.5 M273.5,128H278.5 M273.5,108H278.5 M273.5,98H278.5 M273.5,88H278.5 M273.5,78H278.5 M273.5,68H278.5 M273.5,58H278.5 M273.5,48H278.5 M273.5,38H278.5 M273.5,28H278.5 M273.5,18H278.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><g font-size=\"7.5\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"256\" y=\"129\">−2</text><text x=\"296\" y=\"129\">2</text><text x=\"316\" y=\"129\">4</text><text x=\"336\" y=\"129\">6</text></g><g font-size=\"7.5\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"272\" y=\"180.5\">−6</text><text x=\"272\" y=\"160.5\">−4</text><text x=\"272\" y=\"140.5\">−2</text><text x=\"272\" y=\"100.5\">2</text><text x=\"272\" y=\"80.5\">4</text><text x=\"272\" y=\"60.5\">6</text><text x=\"272\" y=\"40.5\">8</text><text x=\"272\" y=\"20.5\">10</text><text x=\"273\" y=\"127.5\">0</text></g><text x=\"360\" y=\"129\" font-size=\"9.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"267\" y=\"12\" font-size=\"9.5\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M267.3,178 Q306,-122.0 344.7,178\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\"/><text x=\"12\" y=\"218\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">C.</text><path d=\"M42,212V372 M52,212V372 M62,212V372 M72,212V372 M92,212V372 M102,212V372 M112,212V372 M122,212V372 M132,212V372 M142,212V372 M42,372H142 M42,362H142 M42,352H142 M42,342H142 M42,332H142 M42,322H142 M42,312H142 M42,302H142 M42,282H142 M42,272H142 M42,262H142 M42,252H142 M42,242H142 M42,232H142 M42,222H142 M42,212H142\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"36\" y1=\"292\" x2=\"154\" y2=\"292\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"157,292 151,289 151,295\" fill=\"currentColor\"/><line x1=\"82\" y1=\"378\" x2=\"82\" y2=\"203\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"82,200 79,206 85,206\" fill=\"currentColor\"/><path d=\"M42,289.5V294.5 M52,289.5V294.5 M62,289.5V294.5 M72,289.5V294.5 M92,289.5V294.5 M102,289.5V294.5 M112,289.5V294.5 M122,289.5V294.5 M132,289.5V294.5 M142,289.5V294.5 M79.5,372H84.5 M79.5,362H84.5 M79.5,352H84.5 M79.5,342H84.5 M79.5,332H84.5 M79.5,322H84.5 M79.5,312H84.5 M79.5,302H84.5 M79.5,282H84.5 M79.5,272H84.5 M79.5,262H84.5 M79.5,252H84.5 M79.5,242H84.5 M79.5,232H84.5 M79.5,222H84.5 M79.5,212H84.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><g font-size=\"7.5\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"42\" y=\"303\">−4</text><text x=\"62\" y=\"303\">−2</text><text x=\"102\" y=\"303\">2</text><text x=\"122\" y=\"303\">4</text><text x=\"142\" y=\"303\">6</text></g><g font-size=\"7.5\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"78\" y=\"374.5\">−8</text><text x=\"78\" y=\"354.5\">−6</text><text x=\"78\" y=\"334.5\">−4</text><text x=\"78\" y=\"314.5\">−2</text><text x=\"78\" y=\"274.5\">2</text><text x=\"78\" y=\"254.5\">4</text><text x=\"78\" y=\"234.5\">6</text><text x=\"78\" y=\"214.5\">8</text><text x=\"79\" y=\"301.5\">0</text></g><text x=\"156\" y=\"303\" font-size=\"9.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"73\" y=\"206\" font-size=\"9.5\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M54.6,372 Q92,92.0 129.4,372\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\"/><text x=\"216\" y=\"218\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">D.</text><path d=\"M246,212V372 M256,212V372 M266,212V372 M276,212V372 M296,212V372 M306,212V372 M316,212V372 M326,212V372 M336,212V372 M346,212V372 M246,372H346 M246,362H346 M246,352H346 M246,342H346 M246,332H346 M246,322H346 M246,312H346 M246,302H346 M246,292H346 M246,282H346 M246,262H346 M246,252H346 M246,242H346 M246,232H346 M246,222H346 M246,212H346\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"240\" y1=\"272\" x2=\"358\" y2=\"272\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"361,272 355,269 355,275\" fill=\"currentColor\"/><line x1=\"286\" y1=\"378\" x2=\"286\" y2=\"203\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"286,200 283,206 289,206\" fill=\"currentColor\"/><path d=\"M246,269.5V274.5 M256,269.5V274.5 M266,269.5V274.5 M276,269.5V274.5 M296,269.5V274.5 M306,269.5V274.5 M316,269.5V274.5 M326,269.5V274.5 M336,269.5V274.5 M346,269.5V274.5 M283.5,372H288.5 M283.5,362H288.5 M283.5,352H288.5 M283.5,342H288.5 M283.5,332H288.5 M283.5,322H288.5 M283.5,312H288.5 M283.5,302H288.5 M283.5,292H288.5 M283.5,282H288.5 M283.5,262H288.5 M283.5,252H288.5 M283.5,242H288.5 M283.5,232H288.5 M283.5,222H288.5 M283.5,212H288.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><g font-size=\"7.5\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"246\" y=\"283\">−4</text><text x=\"266\" y=\"283\">−2</text><text x=\"306\" y=\"283\">2</text><text x=\"326\" y=\"283\">4</text><text x=\"346\" y=\"283\">6</text></g><g font-size=\"7.5\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"282\" y=\"374.5\">−10</text><text x=\"282\" y=\"354.5\">−8</text><text x=\"282\" y=\"334.5\">−6</text><text x=\"282\" y=\"314.5\">−4</text><text x=\"282\" y=\"294.5\">−2</text><text x=\"282\" y=\"254.5\">2</text><text x=\"282\" y=\"234.5\">4</text><text x=\"282\" y=\"214.5\">6</text><text x=\"283\" y=\"281.5\">0</text></g><text x=\"360\" y=\"283\" font-size=\"9.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"277\" y=\"206\" font-size=\"9.5\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M257.3,212 Q296,512.0 334.7,212\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\"/><text x=\"12\" y=\"412\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">E.</text><path d=\"M42,406V566 M52,406V566 M62,406V566 M72,406V566 M82,406V566 M92,406V566 M112,406V566 M122,406V566 M132,406V566 M142,406V566 M42,566H142 M42,556H142 M42,546H142 M42,536H142 M42,526H142 M42,516H142 M42,496H142 M42,486H142 M42,476H142 M42,466H142 M42,456H142 M42,446H142 M42,436H142 M42,426H142 M42,416H142 M42,406H142\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"36\" y1=\"506\" x2=\"154\" y2=\"506\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"157,506 151,503 151,509\" fill=\"currentColor\"/><line x1=\"102\" y1=\"572\" x2=\"102\" y2=\"397\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"102,394 99,400 105,400\" fill=\"currentColor\"/><path d=\"M42,503.5V508.5 M52,503.5V508.5 M62,503.5V508.5 M72,503.5V508.5 M82,503.5V508.5 M92,503.5V508.5 M112,503.5V508.5 M122,503.5V508.5 M132,503.5V508.5 M142,503.5V508.5 M99.5,566H104.5 M99.5,556H104.5 M99.5,546H104.5 M99.5,536H104.5 M99.5,526H104.5 M99.5,516H104.5 M99.5,496H104.5 M99.5,486H104.5 M99.5,476H104.5 M99.5,466H104.5 M99.5,456H104.5 M99.5,446H104.5 M99.5,436H104.5 M99.5,426H104.5 M99.5,416H104.5 M99.5,406H104.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><g font-size=\"7.5\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"42\" y=\"517\">−6</text><text x=\"62\" y=\"517\">−4</text><text x=\"82\" y=\"517\">−2</text><text x=\"122\" y=\"517\">2</text><text x=\"142\" y=\"517\">4</text></g><g font-size=\"7.5\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"98\" y=\"568.5\">−6</text><text x=\"98\" y=\"548.5\">−4</text><text x=\"98\" y=\"528.5\">−2</text><text x=\"98\" y=\"488.5\">2</text><text x=\"98\" y=\"468.5\">4</text><text x=\"98\" y=\"448.5\">6</text><text x=\"98\" y=\"428.5\">8</text><text x=\"98\" y=\"408.5\">10</text><text x=\"99\" y=\"515.5\">0</text></g><text x=\"156\" y=\"517\" font-size=\"9.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"93\" y=\"400\" font-size=\"9.5\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M53.3,566 Q92,266.0 130.7,566\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\"/><text x=\"216\" y=\"412\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">F.</text><path d=\"M246,406V566 M256,406V566 M266,406V566 M276,406V566 M286,406V566 M296,406V566 M316,406V566 M326,406V566 M336,406V566 M346,406V566 M246,566H346 M246,556H346 M246,546H346 M246,536H346 M246,526H346 M246,516H346 M246,506H346 M246,496H346 M246,486H346 M246,476H346 M246,456H346 M246,446H346 M246,436H346 M246,426H346 M246,416H346 M246,406H346\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"240\" y1=\"466\" x2=\"358\" y2=\"466\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"361,466 355,463 355,469\" fill=\"currentColor\"/><line x1=\"306\" y1=\"572\" x2=\"306\" y2=\"397\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"306,394 303,400 309,400\" fill=\"currentColor\"/><path d=\"M246,463.5V468.5 M256,463.5V468.5 M266,463.5V468.5 M276,463.5V468.5 M286,463.5V468.5 M296,463.5V468.5 M316,463.5V468.5 M326,463.5V468.5 M336,463.5V468.5 M346,463.5V468.5 M303.5,566H308.5 M303.5,556H308.5 M303.5,546H308.5 M303.5,536H308.5 M303.5,526H308.5 M303.5,516H308.5 M303.5,506H308.5 M303.5,496H308.5 M303.5,486H308.5 M303.5,476H308.5 M303.5,456H308.5 M303.5,446H308.5 M303.5,436H308.5 M303.5,426H308.5 M303.5,416H308.5 M303.5,406H308.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><g font-size=\"7.5\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"246\" y=\"477\">−6</text><text x=\"266\" y=\"477\">−4</text><text x=\"286\" y=\"477\">−2</text><text x=\"326\" y=\"477\">2</text><text x=\"346\" y=\"477\">4</text></g><g font-size=\"7.5\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"302\" y=\"568.5\">−10</text><text x=\"302\" y=\"548.5\">−8</text><text x=\"302\" y=\"528.5\">−6</text><text x=\"302\" y=\"508.5\">−4</text><text x=\"302\" y=\"488.5\">−2</text><text x=\"302\" y=\"448.5\">2</text><text x=\"302\" y=\"428.5\">4</text><text x=\"302\" y=\"408.5\">6</text><text x=\"303\" y=\"475.5\">0</text></g><text x=\"360\" y=\"477\" font-size=\"9.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"297\" y=\"400\" font-size=\"9.5\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M257.3,406 Q296,706.0 334.7,406\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\"/></svg>",
    "subItems": [
      {
        "id": "s1",
        "label": "1. Fragment wykresu funkcji y = g(x) przedstawiono na rysunku:",
        "placeholder": "Wpisz odpowiedź..."
      },
      {
        "id": "s2",
        "label": "2. Fragment wykresu funkcji y = h(x) przedstawiono na rysunku:",
        "placeholder": "Wpisz odpowiedź..."
      }
    ],
    "pdfPage": 14,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0a-z15",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "15",
    "orderIndex": 18,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Ciąg (aₙ) jest określony wzorem aₙ = (−1)ⁿ · (n − 5) dla każdej liczby naturalnej n ≥ 1. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "aₙ = (−1)ⁿ · (n − 5),   n ≥ 1",
    "statements": [
      {
        "id": "s1",
        "text": "Pierwszy wyraz ciągu (aₙ) jest dwa razy większy od trzeciego wyrazu tego ciągu."
      },
      {
        "id": "s2",
        "text": "Wszystkie wyrazy ciągu (aₙ) są dodatnie."
      }
    ],
    "pdfPage": 16,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z16",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "16",
    "orderIndex": 19,
    "type": "multiple_choice",
    "maxPoints": 1,
    "prompt": "Trzywyrazowy ciąg (12, 6, 2m − 1) jest geometryczny. Dokończ zdanie. Wybierz odpowiedź A albo B oraz odpowiedź 1., 2. albo 3. Zaznacz dwie odpowiedzi (jedną z A–B i jedną z 1–3).",
    "mathExpression": "Ten ciąg jest … oraz …",
    "options": [
      {
        "key": "A",
        "label": "rosnący"
      },
      {
        "key": "B",
        "label": "malejący"
      },
      {
        "key": "1",
        "label": "m = 1/2"
      },
      {
        "key": "2",
        "label": "m = 2"
      },
      {
        "key": "3",
        "label": "m = 3"
      }
    ],
    "pdfPage": 16,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z17",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "17",
    "orderIndex": 20,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Ciąg arytmetyczny (aₙ) jest określony dla każdej liczby naturalnej n ≥ 1. Trzeci wyraz tego ciągu jest równy (−1), a suma piętnastu początkowych kolejnych wyrazów tego ciągu jest równa (−165). Oblicz różnicę tego ciągu. Zapisz obliczenia.",
    "mathExpression": "a₃ = −1,   S₁₅ = −165",
    "placeholder": "Zapisz układ równań (lub równanie z jedną niewiadomą r) ze wzorów na n-ty wyraz i sumę ciągu arytmetycznego...",
    "pdfPage": 17,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z18",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "18",
    "orderIndex": 21,
    "type": "multiple_choice",
    "maxPoints": 2,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) zaznaczono kąt o mierze α taki, że tg α = −3 oraz 90° < α < 180° (zobacz rysunek). Uzupełnij zdanie. Wybierz dwie właściwe odpowiedzi spośród oznaczonych literami A–F. Prawdziwe są zależności:",
    "mathExpression": "tg α = −3,   90° < α < 180°",
    "figureSvg": "<svg viewBox=\"0 0 260 200\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Kąt rozwarty alfa w układzie współrzędnych, którego ramię końcowe przechodzi przez punkt (-1, 3)\"><path d=\"M40,45V178 M70,45V178 M100,45V178 M160,45V178 M190,45V178 M220,45V178 M35,175H225 M35,115H225 M35,85H225 M35,55H225\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"25\" y1=\"145\" x2=\"240\" y2=\"145\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"244,145 237,141.5 237,148.5\" fill=\"currentColor\"/><line x1=\"130\" y1=\"186\" x2=\"130\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"130,16 126.5,23 133.5,23\" fill=\"currentColor\"/><path d=\"M40,141.5V148.5 M70,141.5V148.5 M100,141.5V148.5 M160,141.5V148.5 M190,141.5V148.5 M220,141.5V148.5 M126.5,175H133.5 M126.5,115H133.5 M126.5,85H133.5 M126.5,55H133.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><g font-size=\"10\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"40\" y=\"160\">−3</text><text x=\"70\" y=\"160\">−2</text><text x=\"100\" y=\"160\">−1</text><text x=\"160\" y=\"160\">1</text><text x=\"190\" y=\"160\">2</text><text x=\"220\" y=\"160\">3</text></g><g font-size=\"10\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"123\" y=\"178.5\">−1</text><text x=\"123\" y=\"118.5\">1</text><text x=\"123\" y=\"88.5\">2</text><text x=\"123\" y=\"58.5\">3</text><text x=\"123\" y=\"159\">0</text></g><text x=\"238\" y=\"160\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"118\" y=\"24\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M130,145 L152,145 A22,22 0 0 0 123.0,124.1 Z\" fill=\"currentColor\" fill-opacity=\"0.18\"/><path d=\"M152,145 A22,22 0 0 0 123.0,124.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"137\" y=\"132\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">α</text><line x1=\"130\" y1=\"145\" x2=\"91.0\" y2=\"28.0\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>",
    "options": [
      {
        "key": "A",
        "label": "sin α < 0"
      },
      {
        "key": "B",
        "label": "sin α · cos α < 0"
      },
      {
        "key": "C",
        "label": "sin α · cos α > 0"
      },
      {
        "key": "D",
        "label": "cos α > 0"
      },
      {
        "key": "E",
        "label": "sin α = −1/3 cos α"
      },
      {
        "key": "F",
        "label": "sin α = −3 cos α"
      }
    ],
    "pdfPage": 18,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0a-z19",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "19",
    "orderIndex": 22,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba sin³ 20° + cos² 20° · sin 20° jest równa",
    "options": [
      {
        "key": "A",
        "label": "cos 20°"
      },
      {
        "key": "B",
        "label": "sin 20°"
      },
      {
        "key": "C",
        "label": "tg 20°"
      },
      {
        "key": "D",
        "label": "sin 20° · cos 20°"
      }
    ],
    "pdfPage": 18,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z20",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "20",
    "orderIndex": 23,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest trójkąt KLM, w którym |KM| = a, |LM| = b oraz a ≠ b. Dwusieczna kąta KML przecina bok KL w punkcie N takim, że |KN| = c, |NL| = d oraz |MN| = e (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "W trójkącie KLM prawdziwa jest równość",
    "figureSvg": "<svg viewBox=\"0 0 280 176\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Trójkąt KLM o bokach KM = a, LM = b oraz dwusieczna kąta KML przecinająca bok KL w punkcie N, dzieląc go na odcinki KN = c oraz NL = d\"><polygon points=\"35,150 245,150 115,35\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"115\" y1=\"35\" x2=\"128.8\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path d=\"M103.6,51.4 A20,20 0 0 0 117.4,54.9 M101.3,54.7 A24,24 0 0 0 117.9,58.8 M117.4,54.9 A20,20 0 0 0 130.0,48.3 M117.9,58.8 A24,24 0 0 0 133.0,50.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><g font-size=\"12\" font-style=\"italic\" fill=\"currentColor\"><text x=\"27\" y=\"165\">K</text><text x=\"124\" y=\"165\">N</text><text x=\"242\" y=\"165\">L</text><text x=\"111\" y=\"25\">M</text><text x=\"64\" y=\"88\">a</text><text x=\"188\" y=\"88\">b</text><text x=\"79\" y=\"165\">c</text><text x=\"184\" y=\"165\">d</text><text x=\"127\" y=\"102\">e</text></g></svg>",
    "options": [
      {
        "key": "A",
        "label": "a · b = c · d"
      },
      {
        "key": "B",
        "label": "a · d = b · c"
      },
      {
        "key": "C",
        "label": "a · c = b · d"
      },
      {
        "key": "D",
        "label": "a · b = e · e"
      }
    ],
    "pdfPage": 19,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0a-z21",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "21",
    "orderIndex": 24,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest równoległobok o bokach długości 3 i 4 oraz o kącie między nimi o mierze 120°. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Pole tego równoległoboku jest równe",
    "options": [
      {
        "key": "A",
        "label": "12"
      },
      {
        "key": "B",
        "label": "12√3"
      },
      {
        "key": "C",
        "label": "6"
      },
      {
        "key": "D",
        "label": "6√3"
      }
    ],
    "pdfPage": 19,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z22",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "22",
    "orderIndex": 25,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W trójkącie ABC, wpisanym w okrąg o środku w punkcie S, kąt ACB ma miarę 42° (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Miara kąta ostrego BAS jest równa",
    "figureSvg": "<svg viewBox=\"0 0 230 220\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Okrąg o środku w punkcie S, wpisany trójkąt ABC o kącie ACB równym 42 stopnie oraz zaznaczony kąt BAS\"><path d=\"M39.8,142.4 L64.2,133.5 A26,26 0 0 1 62.8,154.6 Z\" fill=\"currentColor\" fill-opacity=\"0.22\"/><path d=\"M64.2,133.5 A26,26 0 0 1 62.8,154.6 M64.8,69.9 A24,24 0 0 0 82.0,69.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><circle cx=\"115\" cy=\"115\" r=\"80\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/><polygon points=\"39.8,142.4 134.4,192.6 72.6,47.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/><line x1=\"39.8\" y1=\"142.4\" x2=\"188\" y2=\"88.3\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"115\" cy=\"115\" r=\"2.5\" fill=\"currentColor\"/><g font-size=\"11.5\" font-style=\"italic\" fill=\"currentColor\"><text x=\"112\" y=\"104\">S</text><text x=\"27\" y=\"148\">A</text><text x=\"137\" y=\"207\">B</text><text x=\"66\" y=\"38\">C</text></g><text x=\"65\" y=\"84\" font-size=\"10.5\" fill=\"currentColor\">42°</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "42°"
      },
      {
        "key": "B",
        "label": "45°"
      },
      {
        "key": "C",
        "label": "48°"
      },
      {
        "key": "D",
        "label": "69°"
      }
    ],
    "pdfPage": 20,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0a-z23",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "23",
    "orderIndex": 26,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) proste k oraz l są określone równaniami k: y = (m + 1)x + 7 oraz l: y = −2x + 7. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Proste k oraz l są prostopadłe, gdy liczba m jest równa",
    "options": [
      {
        "key": "A",
        "label": "(−1/2)"
      },
      {
        "key": "B",
        "label": "1/2"
      },
      {
        "key": "C",
        "label": "(−3)"
      },
      {
        "key": "D",
        "label": "1"
      }
    ],
    "pdfPage": 20,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z24",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "24",
    "orderIndex": 27,
    "type": "open",
    "maxPoints": 2,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) dany jest równoległobok ABCD, w którym A = (−2, 6) oraz B = (10, 2). Przekątne AC oraz BD tego równoległoboku przecinają się w punkcie P = (6, 7). Oblicz długość boku BC tego równoległoboku. Zapisz obliczenia.",
    "mathExpression": "A = (−2, 6),   B = (10, 2),   P = (6, 7)",
    "placeholder": "Wykorzystaj fakt, że punkt P jest środkiem przekątnej AC, wyznacz C i oblicz |BC|...",
    "pdfPage": 21,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z25-1",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "25.1",
    "orderIndex": 28,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Wysokość graniastosłupa prawidłowego sześciokątnego jest równa 6 (zobacz rysunek). Pole podstawy tego graniastosłupa jest równe 15√3. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Pole jednej ściany bocznej tego graniastosłupa jest równe",
    "figureSvg": "<svg viewBox=\"0 0 210 210\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Graniastosłup prawidłowy sześciokątny o wysokości 6\"><polygon points=\"72.5,86.0 130.0,86.0 165.0,53.5 137.5,26.0 80.0,26.0 45.0,58.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polyline points=\"45.0,164.5 72.5,192.0 130.0,192.0 165.0,159.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M45.0,58.5L45.0,164.5 M72.5,86.0L72.5,192.0 M130.0,86.0L130.0,192.0 M165.0,53.5L165.0,159.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polyline points=\"165.0,159.5 137.5,132.0 80.0,132.0 45.0,164.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><path d=\"M137.5,26.0L137.5,132.0 M80.0,26.0L80.0,132.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><text x=\"174\" y=\"114\" font-size=\"12\" fill=\"currentColor\">6</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "36√10"
      },
      {
        "key": "B",
        "label": "60"
      },
      {
        "key": "C",
        "label": "6√10"
      },
      {
        "key": "D",
        "label": "360"
      }
    ],
    "pdfPage": 22,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0a-z25-2",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "25.2",
    "orderIndex": 29,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest graniastosłup prawidłowy sześciokątny. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Kąt nachylenia najdłuższej przekątnej graniastosłupa prawidłowego sześciokątnego do płaszczyzny podstawy jest zaznaczony na rysunku",
    "figureSvg": "<svg viewBox=\"0 0 380 382\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Cztery rysunki A, B, C, D graniastosłupa prawidłowego sześciokątnego z zaznaczonym kątem między przekątną a odcinkiem w podstawie\"><text x=\"19\" y=\"30\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">A.</text><polygon points=\"69.7,79.6 122.6,79.6 154.8,49.7 129.5,24.4 76.6,24.4 44.4,54.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polyline points=\"44.4,150.3 69.7,175.6 122.6,175.6 154.8,145.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M44.4,54.3L44.4,150.3 M69.7,79.6L69.7,175.6 M122.6,79.6L122.6,175.6 M154.8,49.7L154.8,145.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polyline points=\"154.8,145.7 129.5,120.4 76.6,120.4 44.4,150.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><path d=\"M129.5,24.4L129.5,120.4 M76.6,24.4L76.6,120.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><path d=\"M122.6,175.6 L116.2,154.6 A22,22 0 0 0 101.7,168.8 Z\" fill=\"currentColor\" fill-opacity=\"0.28\"/><path d=\"M116.2,154.6 A22,22 0 0 0 101.7,168.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><path d=\"M76.6,24.4 L122.6,175.6 L44.4,150.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"/><text x=\"209\" y=\"30\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">B.</text><polygon points=\"259.7,79.6 312.6,79.6 344.8,49.7 319.5,24.4 266.6,24.4 234.4,54.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polyline points=\"234.4,150.3 259.7,175.6 312.6,175.6 344.8,145.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M234.4,54.3L234.4,150.3 M259.7,79.6L259.7,175.6 M312.6,79.6L312.6,175.6 M344.8,49.7L344.8,145.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polyline points=\"344.8,145.7 319.5,120.4 266.6,120.4 234.4,150.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><path d=\"M319.5,24.4L319.5,120.4 M266.6,24.4L266.6,120.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><path d=\"M259.7,175.6 L272.0,157.4 A22,22 0 0 1 280.5,168.3 Z\" fill=\"currentColor\" fill-opacity=\"0.28\"/><path d=\"M272.0,157.4 A22,22 0 0 1 280.5,168.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><path d=\"M344.8,49.7 L259.7,175.6 L344.8,145.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"/><text x=\"19\" y=\"218\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">C.</text><polygon points=\"69.7,267.6 122.6,267.6 154.8,237.7 129.5,212.4 76.6,212.4 44.4,242.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polyline points=\"44.4,338.3 69.7,363.6 122.6,363.6 154.8,333.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M44.4,242.3L44.4,338.3 M69.7,267.6L69.7,363.6 M122.6,267.6L122.6,363.6 M154.8,237.7L154.8,333.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polyline points=\"154.8,333.7 129.5,308.4 76.6,308.4 44.4,338.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><path d=\"M129.5,212.4L129.5,308.4 M76.6,212.4L76.6,308.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><path d=\"M122.6,363.6 L116.2,342.6 A22,22 0 0 0 100.6,363.6 Z\" fill=\"currentColor\" fill-opacity=\"0.28\"/><path d=\"M116.2,342.6 A22,22 0 0 0 100.6,363.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><path d=\"M76.6,212.4 L122.6,363.6 L69.7,363.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"/><text x=\"209\" y=\"218\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">D.</text><polygon points=\"259.7,267.6 312.6,267.6 344.8,237.7 319.5,212.4 266.6,212.4 234.4,242.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polyline points=\"234.4,338.3 259.7,363.6 312.6,363.6 344.8,333.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M234.4,242.3L234.4,338.3 M259.7,267.6L259.7,363.6 M312.6,267.6L312.6,363.6 M344.8,237.7L344.8,333.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polyline points=\"344.8,333.7 319.5,308.4 266.6,308.4 234.4,338.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><path d=\"M319.5,212.4L319.5,308.4 M266.6,212.4L266.6,308.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><path d=\"M259.7,363.6 L267.8,343.1 A22,22 0 0 1 275.9,348.7 Z\" fill=\"currentColor\" fill-opacity=\"0.28\"/><path d=\"M267.8,343.1 A22,22 0 0 1 275.9,348.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><path d=\"M319.5,212.4 L259.7,363.6 L319.5,308.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"/></svg>",
    "options": [
      {
        "key": "A",
        "label": "Rysunek A"
      },
      {
        "key": "B",
        "label": "Rysunek B"
      },
      {
        "key": "C",
        "label": "Rysunek C"
      },
      {
        "key": "D",
        "label": "Rysunek D"
      }
    ],
    "pdfPage": 23,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0a-z26",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "26",
    "orderIndex": 30,
    "type": "numeric",
    "maxPoints": 1,
    "prompt": "Ostrosłup F₁ jest podobny do ostrosłupa F₂. Objętość ostrosłupa F₁ jest równa 64. Objętość ostrosłupa F₂ jest równa 512. Uzupełnij poniższe zdanie. Wpisz odpowiednią liczbę w wykropkowanym miejscu tak, aby zdanie było prawdziwe.",
    "mathExpression": "Stosunek pola powierzchni całkowitej ostrosłupa F₂ do pola powierzchni całkowitej ostrosłupa F₁ jest równy ………. .",
    "placeholder": "Wpisz liczbę...",
    "pdfPage": 24,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z27",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "27",
    "orderIndex": 31,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Rozważamy wszystkie kody czterocyfrowe utworzone tylko z cyfr 1, 3, 6, 8, przy czym w każdym kodzie każda z tych cyfr występuje dokładnie jeden raz. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba wszystkich takich kodów jest równa",
    "options": [
      {
        "key": "A",
        "label": "4"
      },
      {
        "key": "B",
        "label": "10"
      },
      {
        "key": "C",
        "label": "24"
      },
      {
        "key": "D",
        "label": "16"
      }
    ],
    "pdfPage": 24,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z28",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "28",
    "orderIndex": 32,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Średnia arytmetyczna trzech liczb: a, b, c, jest równa 9. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Średnia arytmetyczna sześciu liczb: a, a, b, b, c, c, jest równa",
    "options": [
      {
        "key": "A",
        "label": "9"
      },
      {
        "key": "B",
        "label": "6"
      },
      {
        "key": "C",
        "label": "4,5"
      },
      {
        "key": "D",
        "label": "18"
      }
    ],
    "pdfPage": 25,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z29",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "29",
    "orderIndex": 33,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Na diagramie przedstawiono wyniki sprawdzianu z matematyki w pewnej klasie maturalnej. Na osi poziomej podano oceny, które uzyskali uczniowie tej klasy, a na osi pionowej podano liczbę uczniów, którzy otrzymali daną ocenę. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Mediana ocen uzyskanych z tego sprawdzianu przez uczniów tej klasy jest równa",
    "figureSvg": "<svg viewBox=\"0 0 360 198\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Diagram słupkowy wyników sprawdzianu: ocena 1 (2 uczniów), ocena 2 (7 uczniów), ocena 3 (4 uczniów), ocena 4 (3 uczniów), ocena 5 (6 uczniów), ocena 6 (4 uczniów)\"><path d=\"M62,143H334 M62,126H334 M62,109H334 M62,92H334 M62,75H334 M62,58H334 M62,41H334 M62,24H334\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><path d=\"M62,18 V160 H334\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><path d=\"M58,160H62 M58,143H62 M58,126H62 M58,109H62 M58,92H62 M58,75H62 M58,58H62 M58,41H62 M58,24H62\" stroke=\"currentColor\" stroke-width=\"1.2\"/><g font-size=\"10\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"54\" y=\"163.5\">0</text><text x=\"54\" y=\"146.5\">1</text><text x=\"54\" y=\"129.5\">2</text><text x=\"54\" y=\"112.5\">3</text><text x=\"54\" y=\"95.5\">4</text><text x=\"54\" y=\"78.5\">5</text><text x=\"54\" y=\"61.5\">6</text><text x=\"54\" y=\"44.5\">7</text><text x=\"54\" y=\"27.5\">8</text></g><rect x=\"82\" y=\"126\" width=\"20\" height=\"34\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"92\" y=\"175\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">1</text><rect x=\"126\" y=\"41\" width=\"20\" height=\"119\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"136\" y=\"175\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">2</text><rect x=\"170\" y=\"92\" width=\"20\" height=\"68\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"180\" y=\"175\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">3</text><rect x=\"214\" y=\"109\" width=\"20\" height=\"51\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"224\" y=\"175\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">4</text><rect x=\"258\" y=\"58\" width=\"20\" height=\"102\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"268\" y=\"175\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">5</text><rect x=\"302\" y=\"92\" width=\"20\" height=\"68\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"312\" y=\"175\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">6</text><g font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\"><text x=\"20\" y=\"88\">liczba</text><text x=\"20\" y=\"100\">uczniów</text><text x=\"198\" y=\"191\" font-size=\"10.5\">ocena</text></g></svg>",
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
          "2",
          "7",
          "4",
          "3",
          "6",
          "4"
        ]
      ]
    },
    "options": [
      {
        "key": "A",
        "label": "4,5"
      },
      {
        "key": "B",
        "label": "4"
      },
      {
        "key": "C",
        "label": "3,5"
      },
      {
        "key": "D",
        "label": "3"
      }
    ],
    "pdfPage": 25,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0a-z30",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "30",
    "orderIndex": 34,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Dany jest pięcioelementowy zbiór K = {5, 6, 7, 8, 9}. Wylosowanie każdej liczby z tego zbioru jest jednakowo prawdopodobne. Ze zbioru K losujemy ze zwracaniem kolejno dwa razy po jednej liczbie i zapisujemy je w kolejności losowania. Oblicz prawdopodobieństwo zdarzenia A polegającego na tym, że suma wylosowanych liczb jest liczbą parzystą. Zapisz obliczenia.",
    "mathExpression": "K = {5, 6, 7, 8, 9}   (losowanie ze zwracaniem, dwa razy)",
    "placeholder": "Oblicz liczbę wszystkich zdarzeń elementarnych |Ω|, wyznacz moc zbioru A i oblicz P(A)...",
    "pdfPage": 26,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0a-z31",
    "sheetId": "mat-2024-f2023-podst-maj-a",
    "taskNumber": "31",
    "orderIndex": 35,
    "type": "open",
    "maxPoints": 4,
    "prompt": "W schronisku dla zwierząt, na płaskiej powierzchni, należy zbudować ogrodzenie z siatki wydzielające trzy identyczne wybiegi o wspólnych ścianach wewnętrznych. Podstawą każdego z tych trzech wybiegów jest prostokąt (jak pokazano na rysunku). Do wykonania tego ogrodzenia należy zużyć 36 metrów bieżących siatki. Oblicz wymiary x oraz y jednego wybiegu, przy których suma pól podstaw tych trzech wybiegów będzie największa. W obliczeniach pomiń szerokość wejścia na każdy z wybiegów. Zapisz obliczenia.",
    "mathExpression": "Łączna długość siatki: 36 m",
    "figureSvg": "<svg viewBox=\"0 0 320 202\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Schematyczny rysunek trzech identycznych prostokątnych wybiegów o wymiarach x oraz y ustawionych obok siebie ze wspólnymi ścianami wewnętrznymi\"><path d=\"M66,28H138 M142,28H214 M218,28H290 M42,44V180\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"65,28 71,25 71,31\" fill=\"currentColor\"/><polygon points=\"139,28 133,25 133,31\" fill=\"currentColor\"/><polygon points=\"141,28 147,25 147,31\" fill=\"currentColor\"/><polygon points=\"215,28 209,25 209,31\" fill=\"currentColor\"/><polygon points=\"217,28 223,25 223,31\" fill=\"currentColor\"/><polygon points=\"291,28 285,25 285,31\" fill=\"currentColor\"/><polygon points=\"42,43 39,49 45,49\" fill=\"currentColor\"/><polygon points=\"42,181 39,175 45,175\" fill=\"currentColor\"/><g font-size=\"11.5\" font-style=\"italic\" text-anchor=\"middle\" fill=\"currentColor\"><text x=\"102\" y=\"19\">y</text><text x=\"178\" y=\"19\">y</text><text x=\"254\" y=\"19\">y</text><text x=\"30\" y=\"116\">x</text></g><rect x=\"64\" y=\"43\" width=\"228\" height=\"138\" fill=\"currentColor\" fill-opacity=\"0.08\"/><path d=\"M64,43 H292 V181 H64 Z M140,43 V181 M216,43 V181\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-dasharray=\"6,4\"/><g font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\"><text x=\"102\" y=\"116\">wybieg 1.</text><text x=\"178\" y=\"116\">wybieg 2.</text><text x=\"254\" y=\"116\">wybieg 3.</text></g></svg>",
    "placeholder": "Zapisz związek między x i y, wyznacz funkcję pola P(x) wraz z dziedziną oraz oblicz wymiary x i y...",
    "pdfPage": 27,
    "requiresPdfReference": true
  }
];

  const ANSWER_KEYS = {
  "mmap-2024-p0a-z1": {
    "taskId": "mmap-2024-p0a-z1",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 2",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązujemy nierówność z wartością bezwzględną |x − 1| ≥ 3 za pomocą interpretacji geometrycznej lub alternatywy dwóch nierówności.",
      "steps": [
        "Krok 1: Nierówność |x − 1| ≥ 3 oznacza, że odległość liczby x od liczby 1 na osi liczbowej jest co najmniej równa 3 (czyli x − 1 ≤ −3 lub x − 1 ≥ 3).",
        "Krok 2: Rozwiązujemy obie nierówności: x ≤ −2 lub x ≥ 4, co daje sumę przedziałów (−∞, −2] ∪ [4, +∞).",
        "Krok 3: Krańce −2 oraz 4 należą do zbioru rozwiązań (kropki zamalowane), a zbiór rozciąga się na zewnątrz — odpowiada to rysunkowi B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2024-p0a-z2": {
    "taskId": "mmap-2024-p0a-z2",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 3",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Sprowadzamy oba czynniki do potęg o podstawie 2 i stosujemy prawa działań na potęgach.",
      "steps": [
        "Krok 1: Zapisujemy 1/16 = 2⁻⁴ oraz 8 = 2³.",
        "Krok 2: Korzystamy ze wzoru na potęgę potęgi: (1/16)⁸ · 8¹⁶ = (2⁻⁴)⁸ · (2³)¹⁶ = 2⁻³² · 2⁴⁸.",
        "Krok 3: Dodajemy wykładniki przy mnożeniu potęg o tej samej podstawie: 2⁻³²⁺⁴⁸ = 2¹⁶ (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2024-p0a-z3": {
    "taskId": "mmap-2024-p0a-z3",
    "officialAnswer": "Dowód: n² + (n + 1)² + (n + 2)² = 3n² + 6n + 5 = 3(n² + 2n + 1) + 2, więc reszta z dzielenia przez 3 wynosi 2.",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 3–5",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "2 pkt – przekształcenie wyrażenia n² + (n + 1)² + (n + 2)² do postaci 3(n² + 2n + 1) + 2 ALBO do postaci 3n² + 6n + 5 wraz z uzasadnieniem podzielności przez 3 składników 3n² i 6n oraz reszty 2 z dzielenia 5 przez 3 ALBO przeprowadzenie pełnego dowodu na podstawie reszt trzech kolejnych liczb przy dzieleniu przez 3.",
      "1 pkt – przekształcenie wyrażenia do postaci n² + n² + 2n + 1 + n² + 4n + 4 ALBO zapisanie, że dokładnie jedna z trzech kolejnych liczb dzieli się przez 3, a kwadrat liczby niepodzielnej przez 3 daje przy dzieleniu przez 3 resztę 1 (bądź pełne rozpatrzenie co najmniej połowy przypadków reszt).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. sprawdzenie tylko dla wybranych wartości n albo tylko jednego przypadku n = 3k + 2), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 4 zasad oceniania).",
      "steps": [
        "Krok 1: Przekształcamy równoważnie dane wyrażenie ze wzorów skróconego mnożenia: n² + (n + 1)² + (n + 2)² = n² + n² + 2n + 1 + n² + 4n + 4 = 3n² + 6n + 5.",
        "Krok 2: Rozkładamy liczbę 5 = 3 + 2 i wyłączamy czynnik 3 przed nawias: 3n² + 6n + 5 = 3 · (n² + 2n + 1) + 2.",
        "Krok 3: Ponieważ n jest liczbą naturalną, więc n² + 2n + 1 również jest liczbą naturalną, zatem 3 · (n² + 2n + 1) jest wielokrotnością liczby 3.",
        "Krok 4: Stąd 3 · (n² + 2n + 1) + 2 przy dzieleniu przez 3 daje resztę 2. To należało wykazać."
      ],
      "pointsBreakdown": "Zadanie otwarte dowodowe (0–2 pkt) — wymaga samodzielnej oceny argumentacji według kryteriów CKE."
    }
  },
  "mmap-2024-p0a-z4": {
    "taskId": "mmap-2024-p0a-z4",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 5",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Korzystamy bezpośrednio z definicji logarytmu: szukamy wykładnika x spełniającego warunek (√3)ˣ = 9.",
      "steps": [
        "Krok 1: Niech x = log_√3 9, co z definicji logarytmu oznacza (√3)ˣ = 9.",
        "Krok 2: Zapisujemy obie strony jako potęgi liczby 3: (3^(1/2))ˣ = 3² ⇒ 3^(x/2) = 3².",
        "Krok 3: Przyrównujemy wykładniki: x/2 = 2 ⇒ x = 4 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2024-p0a-z5": {
    "taskId": "mmap-2024-p0a-z5",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 6",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozpisujemy oba kwadraty ze wzorów skróconego mnożenia lub stosujemy wzór na różnicę kwadratów.",
      "steps": [
        "Krok 1: Z wzorów na kwadrat sumy i kwadrat różnicy mamy (2a + b)² = 4a² + 4ab + b² oraz (2a − b)² = 4a² − 4ab + b².",
        "Krok 2: Odejmujemy oba wyrażenia: (4a² + 4ab + b²) − (4a² − 4ab + b²) = 4a² + 4ab + b² − 4a² + 4ab − b² = 8ab.",
        "Krok 3: Poprawna jest odpowiedź B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2024-p0a-z6": {
    "taskId": "mmap-2024-p0a-z6",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 6",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązujemy nierówność liniową, przenosząc wyrazy z x na jedną stronę i liczby na drugą.",
      "steps": [
        "Krok 1: Mnożymy obie strony nierówności 1 − 3/2 x < 2/3 − x przez 6, aby pozbyć się ułamków: 6 − 9x < 4 − 6x.",
        "Krok 2: Przenosimy wyrazy z x na prawą stronę, a liczby na lewą: 6 − 4 < 9x − 6x ⇒ 2 < 3x.",
        "Krok 3: Dzielimy przez 3: x > 2/3, czyli x ∈ (2/3, +∞) (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2024-p0a-z7": {
    "taskId": "mmap-2024-p0a-z7",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 7",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy dziedzinę równania wymiernego (mianownik różny od zera), a następnie przyrównujemy licznik do zera.",
      "steps": [
        "Krok 1: Mianownik nie może być zerem: (x + 2)(x − 3) ≠ 0, więc dziedzina to x ∈ ℝ \\ {−2, 3}.",
        "Krok 2: Ułamek jest równy 0 wtedy i tylko wtedy, gdy licznik jest równy 0 (przy zachowaniu dziedziny): x + 1 = 0 ⇒ x = −1.",
        "Krok 3: Liczba −1 należy do dziedziny, więc równanie ma dokładnie jedno rozwiązanie: (−1) (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2024-p0a-z8": {
    "taskId": "mmap-2024-p0a-z8",
    "officialAnswer": "PF (s1: P, s2: F)",
    "acceptedValues": [
      "PF"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 7",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (PF).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyłączamy wspólny czynnik 3x przed nawias w wielomianie W(x) oraz sprawdzamy wartość W(−1).",
      "steps": [
        "Krok 1: Wyłączamy 3x przed nawias: W(x) = 3x³ + 6x² + 9x = 3x(x² + 2x + 3) = F(x) · G(x) — pierwsze stwierdzenie jest prawdziwe (P).",
        "Krok 2: Podstawiamy x = −1: W(−1) = 3·(−1)³ + 6·(−1)² + 9·(−1) = −3 + 6 − 9 = −6 ≠ 0 (ponadto dla x² + 2x + 3 mamy Δ = 4 − 12 = −8 < 0, więc jedynym pierwiastkiem jest 0) — drugie stwierdzenie jest fałszywe (F)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (PF)."
    }
  },
  "mmap-2024-p0a-z9": {
    "taskId": "mmap-2024-p0a-z9",
    "officialAnswer": "x = −√3 lub x = √3 lub x = 2",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 8–11",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "3 pkt – poprawna metoda rozwiązania równania i obliczenie wszystkich rozwiązań równania: (−√3), √3, 2.",
      "2 pkt – przekształcenie lewej strony równania do postaci iloczynu wielomianów stopnia co najwyżej drugiego oraz rozwiązanie jednego z równań wynikających z rozkładu ALBO rozłożenie wielomianu W(x) na trzy czynniki liniowe (lub alternatywa trzech równań liniowych) ALBO wyznaczenie jednego pierwiastka i poprawne podzielenie wielomianu przez dwumian.",
      "1 pkt – zapisanie W(x) = (x − 2)(x² − 3) lub alternatywy (x − 2 = 0 lub x² − 3 = 0) ALBO przekształcenie do x²(x − 2) − 3(x − 2) = 0 i podanie x = 2 ALBO podanie jednego rozwiązania ze sprawdzeniem ALBO samo zapisanie trzech poprawnych rozwiązań bez obliczeń.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. dzielenie przez (x − 2) bez założenia x ≠ 2 przy uzyskaniu najwyżej jednego rozwiązania), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 10 zasad oceniania).",
      "steps": [
        "Krok 1: Przekształcamy równanie równoważnie i stosujemy metodę grupowania wyrazów: x³ − 2x² − 3x + 6 = 0 ⇒ x²(x − 2) − 3(x − 2) = 0.",
        "Krok 2: Wyłączamy wspólny czynnik (x − 2) przed nawias: (x − 2)(x² − 3) = 0.",
        "Krok 3: Rozkładamy x² − 3 ze wzoru na różnicę kwadratów: (x − 2)(x − √3)(x + √3) = 0.",
        "Krok 4: Zatem x − 2 = 0 lub x − √3 = 0 lub x + √3 = 0, skąd otrzymujemy wszystkie rozwiązania: (−√3), √3, 2."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE."
    }
  },
  "mmap-2024-p0a-z10": {
    "taskId": "mmap-2024-p0a-z10",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 11",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zapisujemy równanie na początkową liczbę wszystkich drzew oraz równanie porównujące liczby ocalałych drzew po roku.",
      "steps": [
        "Krok 1: Łącznie posadzono 1960 drzew, więc pierwsze równanie to x + y = 1960.",
        "Krok 2: W pierwszym sadzie uschło 5% drzew, więc pozostało 95%, czyli 0,95x drzew. W drugim sadzie uschło 10% drzew, więc pozostało 90%, czyli 0,9y drzew.",
        "Krok 3: Ponieważ liczba drzew pozostałych w drugim sadzie (0,9y) stanowiła 60% liczby drzew pozostałych w pierwszym sadzie (0,95x), otrzymujemy 0,6 · 0,95x = 0,9y (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2024-p0a-z11": {
    "taskId": "mmap-2024-p0a-z11",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 12",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Odczytujemy z wykresu monotoniczność obu prostych równoległych oraz punkty ich przecięcia z osią Oy.",
      "steps": [
        "Krok 1: Obie proste są malejące (opadają od lewej do prawej), więc ich współczynniki kierunkowe muszą być ujemne (a < 0). Eliminuje to układy B, C oraz D, w których występuje współczynnik dodatni 3/2.",
        "Krok 2: Górna prosta przecina oś Oy powyżej 1 (w punkcie (0, 3)), a dolna poniżej 0 (w punkcie (0, −1)), więc wyrazy wolne wynoszą b₁ = 3 oraz b₂ = −1.",
        "Krok 3: Warunki te spełnia dokładnie układ równań z odpowiedzi A."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2024-p0a-z12": {
    "taskId": "mmap-2024-p0a-z12",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 12",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Funkcja liniowa f(x) = ax + b jest malejąca wtedy i tylko wtedy, gdy jej współczynnik kierunkowy a jest ujemny.",
      "steps": [
        "Krok 1: Odczytujemy współczynnik kierunkowy przy x: a = −2k + 3.",
        "Krok 2: Układamy nierówność a < 0: −2k + 3 < 0 ⇒ 3 < 2k ⇒ k > 3/2.",
        "Krok 3: Zatem k ∈ (3/2, +∞), co odpowiada odpowiedzi D."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2024-p0a-z13": {
    "taskId": "mmap-2024-p0a-z13",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 13",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Obliczamy miejsce zerowe funkcji f, a następnie podstawiamy je do warunku g(x₀) = 0.",
      "steps": [
        "Krok 1: Wyznaczamy miejsce zerowe funkcji f: 3x + 6 = 0 ⇒ 3x = −6 ⇒ x = −2.",
        "Krok 2: Funkcja g ma to samo miejsce zerowe, więc g(−2) = 0: a · (−2) + 7 = 0.",
        "Krok 3: Stąd −2a = −7 ⇒ a = 7/2 (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2024-p0a-z14-1": {
    "taskId": "mmap-2024-p0a-z14-1",
    "officialAnswer": "[−2, 4]",
    "isInterval": true,
    "acceptedValues": [
      "[-2, 4]",
      "[-2,4]",
      "[−2, 4]",
      "[−2,4]",
      "[-2; 4]",
      "[-2;4]",
      "[−2; 4]",
      "[−2;4]",
      "<-2, 4>",
      "<-2,4>",
      "<−2, 4>",
      "<−2,4>",
      "<-2; 4>",
      "<-2;4>",
      "<−2; 4>",
      "<−2;4>"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 13",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna ([−2, 4]).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.",
      "Uwaga CKE (dyskalkulia): Jeśli zdający pomyli porządek liczb na osi liczbowej i zapisze [4, −2], otrzymuje 1 punkt."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Odczytujemy z wykresu przedział argumentów, dla których parabola leży na osi Ox lub nad osią Ox (f(x) ≥ 0).",
      "steps": [
        "Krok 1: Z wykresu odczytujemy miejsca zerowe funkcji f: x₁ = −2 oraz x₂ = 4.",
        "Krok 2: Dla argumentów między miejscami zerowymi (włącznie z nimi, bo nierówność jest nieostra ≥) wykres leży nad osią Ox lub ją przecina.",
        "Krok 3: Zbiorem wszystkich rozwiązań nierówności f(x) ≥ 0 jest przedział domknięty [−2, 4]."
      ],
      "pointsBreakdown": "Zadanie krótkiej odpowiedzi (1 pkt za poprawny przedział [−2, 4])."
    }
  },
  "mmap-2024-p0a-z14-2": {
    "taskId": "mmap-2024-p0a-z14-2",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 14",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zapisujemy postać kanoniczną funkcji kwadratowej f(x) = a(x − p)² + q, odczytując współrzędne wierzchołka W = (1, 9) oraz punkt (0, 8).",
      "steps": [
        "Krok 1: Z wykresu odczytujemy wierzchołek paraboli W = (p, q) = (1, 9), więc f(x) = a(x − 1)² + 9.",
        "Krok 2: Wykres przechodzi przez punkt (0, 8), skąd f(0) = 8: a(0 − 1)² + 9 = 8 ⇒ a + 9 = 8 ⇒ a = −1.",
        "Krok 3: Zatem f(x) = −(x − 1)² + 9 (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2024-p0a-z14-3": {
    "taskId": "mmap-2024-p0a-z14-3",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 14",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Korzystamy z osi symetrii paraboli x = 1: dwa argumenty równoodległe od x = 1 mają tę samą wartość funkcji.",
      "steps": [
        "Krok 1: Osią symetrii wykresu funkcji f jest prosta x = 1 (przechodząca przez wierzchołek (1, 9)).",
        "Krok 2: Argument x = −4 leży w odległości 1 − (−4) = 5 jednostek na lewo od osi symetrii.",
        "Krok 3: Argument leżący w odległości 5 jednostek na prawo od osi symetrii to 1 + 5 = 6, zatem f(−4) = f(6) (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2024-p0a-z14-4": {
    "taskId": "mmap-2024-p0a-z14-4",
    "officialAnswer": "1. A | 2. E",
    "subAnswers": {
      "s1": {
        "accepted": [
          "A",
          "A."
        ],
        "label": "Wykres y = g(x) = f(x + 3)",
        "points": 1
      },
      "s2": {
        "accepted": [
          "E",
          "E."
        ],
        "label": "Wykres y = h(x) = f(−x)",
        "points": 1
      }
    },
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 15",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "2 pkt – dwie poprawne odpowiedzi (y = g(x): A oraz y = h(x): E).",
      "1 pkt – jedna poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy obrazy wierzchołka W = (1, 9) oraz miejsc zerowych (−2) i 4 przy przesunięciu o wektor [−3, 0] oraz symetrii względem osi Oy.",
      "steps": [
        "Krok 1: Wykres funkcji g(x) = f(x + 3) powstaje przez przesunięcie wykresu funkcji f o 3 jednostki w lewo. Wierzchołek (1, 9) przechodzi na (−2, 9), a miejsca zerowe na (−5) i 1 — jest to rysunek A.",
        "Krok 2: Wykres funkcji h(x) = f(−x) powstaje przez symetrię osiową wykresu funkcji f względem osi Oy. Wierzchołek (1, 9) przechodzi na (−1, 9), a miejsca zerowe na (−4) i 2 (ramiona nadal w dół) — jest to rysunek E."
      ],
      "pointsBreakdown": "1 pkt za poprawne przyporządkowanie wykresu funkcji g (A) + 1 pkt za wykres funkcji h (E)."
    }
  },
  "mmap-2024-p0a-z15": {
    "taskId": "mmap-2024-p0a-z15",
    "officialAnswer": "PF (s1: P, s2: F)",
    "acceptedValues": [
      "PF"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 15",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (PF).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Obliczamy początkowe wyrazy ciągu (aₙ) ze wzoru ogólnego aₙ = (−1)ⁿ · (n − 5).",
      "steps": [
        "Krok 1: Obliczamy pierwszy i trzeci wyraz: a₁ = (−1)¹ · (1 − 5) = (−1) · (−4) = 4 oraz a₃ = (−1)³ · (3 − 5) = (−1) · (−2) = 2.",
        "Krok 2: Ponieważ a₁ = 4 = 2 · 2 = 2 · a₃, pierwszy wyraz jest dwa razy większy od trzeciego — pierwsze stwierdzenie jest prawdziwe (P).",
        "Krok 3: Obliczamy drugi wyraz: a₂ = (−1)² · (2 − 5) = 1 · (−3) = −3 < 0 (a ponadto a₅ = 0), więc nie wszystkie wyrazy są dodatnie — drugie stwierdzenie jest fałszywe (F)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (PF)."
    }
  },
  "mmap-2024-p0a-z16": {
    "taskId": "mmap-2024-p0a-z16",
    "officialAnswer": "B2",
    "acceptedValues": [
      "B",
      "2"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 16",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B2).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy iloraz ciągu geometrycznego q = a₂ / a₁ oraz trzeci wyraz ciągu.",
      "steps": [
        "Krok 1: Iloraz ciągu geometrycznego (12, 6, 2m − 1) wynosi q = 6 / 12 = 1/2.",
        "Krok 2: Trzeci wyraz jest równy a₃ = a₂ · q = 6 · 1/2 = 3 (albo z własności ciągu geometrycznego 6² = 12 · (2m − 1)). Ponieważ 12 > 6 > 3, ciąg jest malejący (odpowiedź B).",
        "Krok 3: Rozwiązujemy równanie 2m − 1 = 3 ⇒ 2m = 4 ⇒ m = 2 (odpowiedź 2). Poprawny zestaw to B i 2."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (B oraz 2)."
    }
  },
  "mmap-2024-p0a-z17": {
    "taskId": "mmap-2024-p0a-z17",
    "officialAnswer": "r = −2",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 16–19",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i obliczenie różnicy ciągu: r = −2.",
      "1 pkt – zapisanie układu równań pozwalającego obliczyć r (np. −1 = a₁ + 2r oraz −165 = ((2a₁ + 14r)/2) · 15) ALBO równania z jedną niewiadomą r ALBO obliczenie a₈ = −11 z własności ciągu arytmetycznego ALBO wypisanie 15 początkowych wyrazów od 3 do −25 ALBO zapisanie samego wyniku r = −2.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. pomylenie ciągu arytmetycznego z geometrycznym lub przyjęcie a₁₅ = −165), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 17 zasad oceniania).",
      "steps": [
        "Krok 1: Korzystamy ze wzorów na n-ty wyraz (aₙ = a₁ + (n − 1)r) i sumę n początkowych wyrazów (Sₙ = ((2a₁ + (n − 1)r)/2) · n) ciągu arytmetycznego i układamy układ równań: −1 = a₁ + 2r oraz −165 = ((2a₁ + 14r)/2) · 15.",
        "Krok 2: Przekształcamy drugie równanie, dzieląc obie strony przez 15: −11 = a₁ + 7r.",
        "Krok 3: Odejmujemy stronami pierwsze równanie od drugiego (lub odwrotnie): −1 − (−11) = (a₁ + 2r) − (a₁ + 7r) ⇒ 10 = −5r.",
        "Krok 4: Stąd r = −2. Różnica ciągu jest równa (−2)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE."
    }
  },
  "mmap-2024-p0a-z18": {
    "taskId": "mmap-2024-p0a-z18",
    "officialAnswer": "BF (B oraz F)",
    "acceptedValues": [
      "B",
      "F"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 20",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "2 pkt – wybranie dwóch odpowiedzi, z których obie są poprawne (B oraz F).",
      "1 pkt – wybranie jednej lub dwóch odpowiedzi, z których jedna jest poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Określamy znaki funkcji trygonometrycznych w II ćwiartce układu współrzędnych (90° < α < 180°) i korzystamy ze wzoru tg α = sin α / cos α.",
      "steps": [
        "Krok 1: Ponieważ 90° < α < 180° (II ćwiartka), mamy sin α > 0 oraz cos α < 0. Zatem odpowiedzi A (sin α < 0) oraz D (cos α > 0) są fałszywe.",
        "Krok 2: Iloczyn liczby dodatniej sin α i ujemnej cos α jest ujemny: sin α · cos α < 0 — prawdziwa jest odpowiedź B (a C jest fałszywa).",
        "Krok 3: Z tożsamości tg α = sin α / cos α oraz warunku tg α = −3 mamy sin α / cos α = −3, czyli po pomnożeniu przez cos α otrzymujemy sin α = −3 cos α — prawdziwa jest odpowiedź F."
      ],
      "pointsBreakdown": "2 pkt za obie poprawne odpowiedzi (B, F); 1 pkt, gdy dokładnie jedna ze wskazanych odpowiedzi jest poprawna."
    }
  },
  "mmap-2024-p0a-z19": {
    "taskId": "mmap-2024-p0a-z19",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 20",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyłączamy sin 20° przed nawias i stosujemy jedynkę trygonometryczną sin² α + cos² α = 1.",
      "steps": [
        "Krok 1: Wyłączamy wspólny czynnik sin 20° przed nawias: sin³ 20° + cos² 20° · sin 20° = sin 20° · (sin² 20° + cos² 20°).",
        "Krok 2: Z jedynki trygonometrycznej mamy sin² 20° + cos² 20° = 1.",
        "Krok 3: Otrzymujemy sin 20° · 1 = sin 20° (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2024-p0a-z20": {
    "taskId": "mmap-2024-p0a-z20",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 21",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Stosujemy twierdzenie o dwusiecznej kąta wewnętrznego w trójkącie KLM.",
      "steps": [
        "Krok 1: Dwusieczna kąta KML dzieli przeciwległy bok KL na odcinki o długościach c = |KN| oraz d = |NL| proporcjonalne do przyległych boków trójkąta: |KM| / |LM| = |KN| / |NL|.",
        "Krok 2: Podstawiamy oznaczenia z zadania: a / b = c / d.",
        "Krok 3: Mnożymy na krzyż i otrzymujemy a · d = b · c (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2024-p0a-z21": {
    "taskId": "mmap-2024-p0a-z21",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 21",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Korzystamy ze wzoru na pole równoległoboku: P = a · b · sin α.",
      "steps": [
        "Krok 1: Podstawiamy długości boków a = 3, b = 4 oraz kąt α = 120°: P = 3 · 4 · sin 120° = 12 · sin 120°.",
        "Krok 2: Ze wzorów redukcyjnych sin 120° = sin(180° − 60°) = sin 60° = √3 / 2.",
        "Krok 3: Obliczamy pole: P = 12 · (√3 / 2) = 6√3 (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2024-p0a-z22": {
    "taskId": "mmap-2024-p0a-z22",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 22",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Łączymy kąt wpisany ACB z kątem środkowym ASB opartym na tym samym łuku AB, a następnie korzystamy z równoramienności trójkąta ASB.",
      "steps": [
        "Krok 1: Kąt wpisany ACB (42°) i kąt środkowy ASB są oparte na tym samym łuku AB, więc |∡ASB| = 2 · 42° = 84°.",
        "Krok 2: Odcinki SA oraz SB są promieniami okręgu (|SA| = |SB|), więc trójkąt ASB jest równoramienny o kątach przy podstawie AB równych |∡BAS| = |∡ABS|.",
        "Krok 3: Suma kątów w trójkącie ASB wynosi 180°, skąd |∡BAS| = (180° − 84°) / 2 = 96° / 2 = 48° (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2024-p0a-z23": {
    "taskId": "mmap-2024-p0a-z23",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 22",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Dwie proste w postaci kierunkowej są prostopadłe wtedy i tylko wtedy, gdy iloczyn ich współczynników kierunkowych jest równy (−1).",
      "steps": [
        "Krok 1: Odczytujemy współczynniki kierunkowe: a_k = m + 1 oraz a_l = −2.",
        "Krok 2: Z warunku prostopadłości a_k · a_l = −1 otrzymujemy równanie: (m + 1) · (−2) = −1.",
        "Krok 3: Dzielimy przez (−2): m + 1 = 1/2 ⇒ m = −1/2 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2024-p0a-z24": {
    "taskId": "mmap-2024-p0a-z24",
    "officialAnswer": "|BC| = √52 = 2√13",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 23–24",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i obliczenie długości boku BC: |BC| = √52 (lub 2√13).",
      "1 pkt – zapisanie współrzędnych punktu C = (14, 8) ALBO punktu D = (2, 12) ALBO środka S = (4, 4) boku AB i równości |BC| = 2|PS| ALBO zapisanie CB⃗ = 2·PA⃗ + AB⃗ z wektorami PA⃗ = [−8, −1], AB⃗ = [12, −4] ALBO obliczenie długości |AB|, |AP|, |BP| i cosinusa kąta α = |∡APB| oraz (180° − α) (bądź obliczenie z przybliżeń trygonometrycznych).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (lub błędne zaznaczenie punktów kratowych), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 24 zasad oceniania).",
      "steps": [
        "Krok 1: Przekątne równoległoboku przecinają się w połowie, więc punkt P = (6, 7) jest środkiem przekątnej AC.",
        "Krok 2: Ze wzoru na współrzędne środka odcinka otrzymujemy: (−2 + x_C)/2 = 6 oraz (6 + y_C)/2 = 7.",
        "Krok 3: Wyznaczamy współrzędne wierzchołka C: −2 + x_C = 12 ⇒ x_C = 14 oraz 6 + y_C = 14 ⇒ y_C = 8, zatem C = (14, 8).",
        "Krok 4: Obliczamy długość odcinka BC ze wzoru na odległość dwóch punktów: |BC| = √((14 − 10)² + (8 − 2)²) = √(4² + 6²) = √(16 + 36) = √52 = 2√13."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE."
    }
  },
  "mmap-2024-p0a-z25-1": {
    "taskId": "mmap-2024-p0a-z25-1",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 25",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Z pola sześciokąta foremnego wyznaczamy długość krawędzi podstawy a, a następnie mnożymy ją przez wysokość graniastosłupa.",
      "steps": [
        "Krok 1: Podstawa graniastosłupa prawidłowego sześciokątnego jest sześciokątem foremnym o boku a, czyli składa się z 6 przystających trójkątów równobocznych: P_p = 6 · (a²√3 / 4) = 3/2 · a²√3.",
        "Krok 2: Przyrównujemy do danego pola podstawy: 3/2 · a²√3 = 15√3 ⇒ 3/2 · a² = 15 ⇒ a² = 10 ⇒ a = √10.",
        "Krok 3: Ściana boczna jest prostokątem o wymiarach a oraz H = 6, więc jej pole wynosi P_b = √10 · 6 = 6√10 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2024-p0a-z25-2": {
    "taskId": "mmap-2024-p0a-z25-2",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 25",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Najdłuższa przekątna graniastosłupa prawidłowego sześciokątnego łączy wierzchołek dolnej podstawy z przeciwległym wierzchołkiem górnej podstawy, a jej rzutem prostokątnym na podstawę jest najdłuższa przekątna sześciokąta.",
      "steps": [
        "Krok 1: Kątem między prostą (przekątną bryły) a płaszczyzną podstawy jest kąt ostry między tą prostą a jej rzutem prostokątnym na podstawę.",
        "Krok 2: W graniastosłupie prostym rzutem górnego wierzchołka jest odpowiadający mu dolny wierzchołek leżący na tej samej krawędzi bocznej. Na rysunkach A i C odcinek w podstawie nie łączy się ze spodkiem górnego wierzchołka (ani nie tworzy najdłuższej przekątnej podstawy).",
        "Krok 3: Na rysunku B zaznaczono krótszą przekątną podstawy (łączącą co drugi wierzchołek), natomiast na rysunku D przekątna graniastosłupa łączy przeciwległe wierzchołki i tworzy kąt ze swoim rzutem — najdłuższą przekątną podstawy (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2024-p0a-z26": {
    "taskId": "mmap-2024-p0a-z26",
    "officialAnswer": "4",
    "acceptedValues": [
      "4"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 26",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (4).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Korzystamy ze skali podobieństwa brył: stosunek objętości jest równy sześcianowi skali k, a stosunek pól powierzchni całkowitych — kwadratowi skali k.",
      "steps": [
        "Krok 1: Obliczamy stosunek objętości ostrosłupa F₂ do ostrosłupa F₁: V₂ / V₁ = 512 / 64 = 8.",
        "Krok 2: Ponieważ bryły są podobne w skali k, mamy k³ = 8, skąd k = 2.",
        "Krok 3: Stosunek pola powierzchni całkowitej ostrosłupa F₂ do pola powierzchni całkowitej ostrosłupa F₁ wynosi k² = 2² = 4."
      ],
      "pointsBreakdown": "Zadanie krótkiej odpowiedzi liczbowej (1 pkt za wpisanie 4)."
    }
  },
  "mmap-2024-p0a-z27": {
    "taskId": "mmap-2024-p0a-z27",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 26",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zliczamy wszystkie permutacje zbioru 4 różnych cyfr (lub stosujemy regułę mnożenia).",
      "steps": [
        "Krok 1: Na pierwszą pozycję kodu możemy wybrać jedną z 4 cyfr {1, 3, 6, 8}.",
        "Krok 2: Ponieważ cyfry nie mogą się powtarzać, na drugą pozycję zostają 3 możliwości, na trzecią 2, a na czwartą 1.",
        "Krok 3: Z reguły mnożenia liczba wszystkich kodów wynosi 4 · 3 · 2 · 1 = 4! = 24 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2024-p0a-z28": {
    "taskId": "mmap-2024-p0a-z28",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 27",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy sumę a + b + c ze średniej trzech liczb i podstawiamy do wzoru na średnią sześciu liczb.",
      "steps": [
        "Krok 1: Z treści zadania (a + b + c) / 3 = 9, więc a + b + c = 27.",
        "Krok 2: Suma sześciu liczb a, a, b, b, c, c wynosi 2(a + b + c) = 2 · 27 = 54.",
        "Krok 3: Ich średnia arytmetyczna jest równa 54 / 6 = 9 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2024-p0a-z29": {
    "taskId": "mmap-2024-p0a-z29",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 27",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Odczytujemy z diagramu liczby uczniów dla kolejnych ocen, sumujemy liczebność klasy i wyznaczamy wyrazy środkowe.",
      "steps": [
        "Krok 1: Z diagramu odczytujemy liczby uczniów: ocena 1 – 2 osoby, ocena 2 – 7 osób, ocena 3 – 4 osoby, ocena 4 – 3 osoby, ocena 5 – 6 osób, ocena 6 – 4 osoby.",
        "Krok 2: Łączna liczba uczniów wynosi 2 + 7 + 4 + 3 + 6 + 4 = 26 (liczba parzysta), więc mediana jest średnią arytmetyczną 13. i 14. oceny w uporządkowanym ciągu.",
        "Krok 3: Sumujemy liczebności od najniższej oceny: 2 + 7 + 4 = 13, więc 13. ocena to 3, a 14. ocena (pierwsza z ocen 4) to 4. Mediana wynosi (3 + 4) / 2 = 3,5 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2024-p0a-z30": {
    "taskId": "mmap-2024-p0a-z30",
    "officialAnswer": "P(A) = 13/25",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 28–30",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody obliczenia prawdopodobieństwa zdarzenia A i uzyskanie poprawnego wyniku: P(A) = 13/25.",
      "1 pkt – wypisanie wszystkich zdarzeń elementarnych lub podanie |Ω| = 5·5 = 25 (bądź tabela 25-polowa lub pełne drzewo stochastyczne) ALBO wypisanie (zaznaczenie) wszystkich 13 zdarzeń sprzyjających bez błędnych par (lub podanie |A| = 13 bez zliczenia błędnych par) ALBO fragment drzewa z gałęziami sprzyjającymi i zapisanym prawdopodobieństwem na etapach ALBO prawdopodobieństwo zdarzenia elementarnego 1/25 ALBO zapisanie samego wyniku P(A) = 13/25.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. losowanie bez zwracania albo podanie samych liczb 13 lub 25 bez wyjaśnienia znaczenia), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 29 zasad oceniania).",
      "steps": [
        "Krok 1: Zdarzeniami elementarnymi są wszystkie uporządkowane pary liczb (x, y), gdzie x, y ∈ {5, 6, 7, 8, 9}.",
        "Krok 2: Liczbę wszystkich zdarzeń elementarnych obliczamy z reguły mnożenia: moc zbioru Ω jest równa |Ω| = 5 · 5 = 25.",
        "Krok 3: Suma dwóch liczb naturalnych jest parzysta wtedy i tylko wtedy, gdy obie liczby są parzyste (2 wybory: 6 lub 8) albo obie są nieparzyste (3 wybory: 5, 7 lub 9). Stąd moc zbioru A wynosi |A| = 3 · 3 + 2 · 2 = 9 + 4 = 13.",
        "Krok 4: Zatem prawdopodobieństwo zdarzenia A jest równe P(A) = 13/25."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE."
    }
  },
  "mmap-2024-p0a-z31": {
    "taskId": "mmap-2024-p0a-z31",
    "officialAnswer": "x = 4,5 m oraz y = 3 m",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja A), str. 30–38",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "4 pkt – poprawna metoda obliczenia obu wymiarów prostokąta oraz podanie poprawnego wyniku: x = 4,5 m oraz y = 3 m.",
      "3 pkt – zapisanie poprawnego wzoru na sumę pól trzech prostokątów (lub pole jednego prostokąta) jako funkcji zmiennej x albo y oraz obliczenie argumentu dającego wartość największą (x = 4,5 m albo y = 3 m) ALBO metoda kwadratu z układem 4x + 6y = 36, 2x = 3y i obliczenie jednego wymiaru.",
      "2 pkt – zapisanie poprawnego wzoru na sumę pól trzech prostokątów (lub pole jednego prostokąta) w zależności od jednej zmiennej (np. P(x) = 3x(6 − 2/3 x)) ALBO zapisanie układu 4x + 6y = 36, 2x = 3y z powołaniem na własność kwadratu.",
      "1 pkt – zapisanie poprawnego związku między wymiarami jednego wybiegu a całkowitą długością siatki, np. 4x + 6y = 36.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. podstawianie wybranych par liczb x, y bez funkcji jednej zmiennej), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 33 zasad oceniania).",
      "steps": [
        "Krok 1: Z rysunku odczytujemy łączną długość siatki (4 odcinki długości x oraz 6 odcinków długości y): 4x + 6y = 36, skąd y = 6 − 2/3 x.",
        "Krok 2: Wyznaczamy dziedzinę z warunków x > 0 oraz y > 0: 6 − 2/3 x > 0 ⇒ x < 9, czyli x ∈ (0, 9).",
        "Krok 3: Sumę pól podstaw trzech wybiegów zapisujemy jako funkcję jednej zmiennej x: P(x) = 3xy = 3x(6 − 2/3 x) = −2x² + 18x.",
        "Krok 4: Wykresem funkcji P jest fragment paraboli skierowanej ramionami do dołu, więc maksimum osiąga w wierzchołku: p = −18 / (2 · (−2)) = 4,5 ∈ (0, 9). Wówczas y = 6 − 2/3 · 4,5 = 3. Suma pól jest największa dla x = 4,5 m oraz y = 3 m."
      ],
      "pointsBreakdown": "Zadanie otwarte optymalizacyjne (0–4 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE."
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
