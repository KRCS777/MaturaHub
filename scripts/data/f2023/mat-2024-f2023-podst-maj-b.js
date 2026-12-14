(function (global) {
  'use strict';

  // Zweryfikowany arkusz: mat-2024-f2023-podst-maj-b
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mmap-2024-p0b-z1",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "1",
    "orderIndex": 1,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dana jest nierówność |x − 1| ≥ 3. Na którym rysunku poprawnie zaznaczono na osi liczbowej zbiór wszystkich liczb rzeczywistych spełniających powyższą nierówność? Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "|x − 1| ≥ 3",
    "figureSvg": "<svg viewBox=\"0 0 420 155\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Cztery osie liczbowe A, B, C, D ze zbiorami o krańcach −2 i 4: A to odcinek domknięty [−2, 4], B to suma (−∞, −2] oraz [4, +∞), C to odcinek otwarty (−2, 4), D to suma (−∞, −2) oraz (4, +∞)\"><text x=\"8\" y=\"22\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">A.</text><rect x=\"76\" y=\"34\" width=\"64\" height=\"10\" fill=\"currentColor\" fill-opacity=\"0.24\"/><line x1=\"76\" y1=\"34\" x2=\"140\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"28\" y1=\"44\" x2=\"192\" y2=\"44\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"195,44 188,40.5 188,47.5\" fill=\"currentColor\"/><line x1=\"76\" y1=\"41\" x2=\"76\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"140\" y1=\"41\" x2=\"140\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"76\" cy=\"44\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"140\" cy=\"44\" r=\"3.5\" fill=\"currentColor\"/><text x=\"76\" y=\"60\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">−2</text><text x=\"140\" y=\"60\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"186\" y=\"60\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"218\" y=\"22\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">B.</text><rect x=\"238\" y=\"34\" width=\"48\" height=\"10\" fill=\"currentColor\" fill-opacity=\"0.24\"/><line x1=\"238\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"1.2\"/><rect x=\"350\" y=\"34\" width=\"42\" height=\"10\" fill=\"currentColor\" fill-opacity=\"0.24\"/><line x1=\"350\" y1=\"34\" x2=\"392\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"238\" y1=\"44\" x2=\"402\" y2=\"44\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"405,44 398,40.5 398,47.5\" fill=\"currentColor\"/><circle cx=\"286\" cy=\"44\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"350\" cy=\"44\" r=\"3.5\" fill=\"currentColor\"/><text x=\"286\" y=\"60\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">−2</text><text x=\"350\" y=\"60\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"396\" y=\"60\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"8\" y=\"98\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">C.</text><rect x=\"76\" y=\"110\" width=\"64\" height=\"10\" fill=\"currentColor\" fill-opacity=\"0.24\"/><line x1=\"76\" y1=\"110\" x2=\"140\" y2=\"110\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"28\" y1=\"120\" x2=\"192\" y2=\"120\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"195,120 188,116.5 188,123.5\" fill=\"currentColor\"/><circle cx=\"76\" cy=\"120\" r=\"3.5\" fill=\"var(--bg-subtle, #ffffff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><circle cx=\"140\" cy=\"120\" r=\"3.5\" fill=\"var(--bg-subtle, #ffffff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"76\" y=\"136\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">−2</text><text x=\"140\" y=\"136\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"186\" y=\"136\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"218\" y=\"98\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">D.</text><rect x=\"238\" y=\"110\" width=\"48\" height=\"10\" fill=\"currentColor\" fill-opacity=\"0.24\"/><line x1=\"238\" y1=\"110\" x2=\"286\" y2=\"110\" stroke=\"currentColor\" stroke-width=\"1.2\"/><rect x=\"350\" y=\"110\" width=\"42\" height=\"10\" fill=\"currentColor\" fill-opacity=\"0.24\"/><line x1=\"350\" y1=\"110\" x2=\"392\" y2=\"110\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"238\" y1=\"120\" x2=\"402\" y2=\"120\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"405,120 398,116.5 398,123.5\" fill=\"currentColor\"/><circle cx=\"286\" cy=\"120\" r=\"3.5\" fill=\"var(--bg-subtle, #ffffff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><circle cx=\"350\" cy=\"120\" r=\"3.5\" fill=\"var(--bg-subtle, #ffffff)\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"286\" y=\"136\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">−2</text><text x=\"350\" y=\"136\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"396\" y=\"136\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">x</text></svg>",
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
    "pdfPage": 4,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0b-z2",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "2",
    "orderIndex": 2,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba (1/16)⁸ · 8¹⁶ jest równa",
    "options": [
      {
        "key": "A",
        "label": "2⁸"
      },
      {
        "key": "B",
        "label": "2¹²"
      },
      {
        "key": "C",
        "label": "2¹⁶"
      },
      {
        "key": "D",
        "label": "2²⁴"
      }
    ],
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0b-z3",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "3",
    "orderIndex": 3,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Wykaż, że dla każdej liczby naturalnej n ≥ 1 liczba n² + (n + 1)² + (n + 2)² przy dzieleniu przez 3 daje resztę 2.",
    "mathExpression": "n² + (n + 1)² + (n + 2)²  (n ∈ ℕ,  n ≥ 1)",
    "placeholder": "Przekształć wyrażenie do postaci 3k + 2 lub uzasadnij reszty z dzielenia kwadratów kolejnych liczb przez 3...",
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0b-z4",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "4",
    "orderIndex": 4,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba log_(√3) 9 jest równa",
    "options": [
      {
        "key": "A",
        "label": "9"
      },
      {
        "key": "B",
        "label": "4"
      },
      {
        "key": "C",
        "label": "3"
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
    "id": "mmap-2024-p0b-z5",
    "sheetId": "mat-2024-f2023-podst-maj-b",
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
        "label": "2b²"
      },
      {
        "key": "C",
        "label": "−8ab"
      },
      {
        "key": "D",
        "label": "8ab"
      }
    ],
    "pdfPage": 6,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0b-z6",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "6",
    "orderIndex": 6,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Zbiorem wszystkich rozwiązań nierówności 1 − (3/2)x < 2/3 − x jest przedział",
    "options": [
      {
        "key": "A",
        "label": "(−∞, −2/3)"
      },
      {
        "key": "B",
        "label": "(−2/3, +∞)"
      },
      {
        "key": "C",
        "label": "(−∞, 2/3)"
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
    "id": "mmap-2024-p0b-z7",
    "sheetId": "mat-2024-f2023-podst-maj-b",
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
    "id": "mmap-2024-p0b-z8",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "8",
    "orderIndex": 8,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Dany jest wielomian W(x) = 3x³ + 6x² + 9x. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "W(x) = 3x³ + 6x² + 9x",
    "statements": [
      {
        "id": "s1",
        "text": "Liczba (−1) jest rozwiązaniem równania W(x) = 0."
      },
      {
        "id": "s2",
        "text": "Wielomian W jest iloczynem wielomianów F(x) = 3x i G(x) = x² + 2x + 3."
      }
    ],
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0b-z9",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "9",
    "orderIndex": 9,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Rozwiąż równanie. Zapisz obliczenia.",
    "mathExpression": "x³ − 2x² − 3x + 6 = 0",
    "placeholder": "Rozłóż wielomian na czynniki metodą grupowania wyrazów lub przez dzielenie i wyznacz wszystkie rozwiązania...",
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0b-z10",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "10",
    "orderIndex": 10,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W październiku 2022 roku założono dwa sady, w których posadzono łącznie 1960 drzew. Po roku stwierdzono, że uschło 5% drzew w pierwszym sadzie i 10% drzew w drugim sadzie. Uschnięte drzewa usunięto, a nowych nie dosadzano. Liczba drzew, które pozostały w drugim sadzie, stanowiła 60% liczby drzew, które pozostały w pierwszym sadzie. Niech x oraz y oznaczają liczby drzew posadzonych – odpowiednio – w pierwszym i drugim sadzie. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Układem równań, którego poprawne rozwiązanie prowadzi do obliczenia liczby x drzew posadzonych w pierwszym sadzie oraz liczby y drzew posadzonych w drugim sadzie, jest",
    "options": [
      {
        "key": "A",
        "label": "{ x + y = 1960;  0,4 · 0,95x = 0,9y }"
      },
      {
        "key": "B",
        "label": "{ x + y = 1960;  0,95x = 0,6 · 0,9y }"
      },
      {
        "key": "C",
        "label": "{ x + y = 1960;  0,05x = 0,6 · 0,1y }"
      },
      {
        "key": "D",
        "label": "{ x + y = 1960;  0,6 · 0,95x = 0,9y }"
      }
    ],
    "pdfPage": 10,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0b-z11",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "11",
    "orderIndex": 11,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Na rysunku, w kartezjańskim układzie współrzędnych (x, y), przedstawiono dwie proste równoległe, które są interpretacją geometryczną jednego z poniższych układów równań A–D. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Układem równań, którego interpretację geometryczną przedstawiono na rysunku, jest",
    "figureSvg": "<svg viewBox=\"0 0 260 230\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Dwie malejące proste równoległe w układzie współrzędnych (x, y): jedna przecina osie w punktach (0, 3) i (2, 0), a druga w punktach (0, −1) i (−2/3, 0)\"><line x1=\"20\" y1=\"135\" x2=\"244\" y2=\"135\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"248,135 240,131.5 240,138.5\" fill=\"currentColor\"/><line x1=\"115\" y1=\"222\" x2=\"115\" y2=\"18\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"115,14 111.5,22 118.5,22\" fill=\"currentColor\"/><line x1=\"137\" y1=\"131\" x2=\"137\" y2=\"139\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"111\" y1=\"113\" x2=\"119\" y2=\"113\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"104\" y=\"147\" font-size=\"10.5\" fill=\"currentColor\">0</text><text x=\"137\" y=\"151\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"104\" y=\"117\" font-size=\"10.5\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"242\" y=\"149\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"103\" y=\"25\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><line x1=\"82\" y1=\"19.5\" x2=\"198.6\" y2=\"194.4\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"44.6\" y1=\"51.4\" x2=\"159\" y2=\"223\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>",
    "options": [
      {
        "key": "A",
        "label": "{ y = (3/2)x + 3;  y = (3/2)x − 1 }"
      },
      {
        "key": "B",
        "label": "{ y = (3/2)x + 3;  y = −(2/3)x − 1 }"
      },
      {
        "key": "C",
        "label": "{ y = −(3/2)x + 3;  y = −(3/2)x − 1 }"
      },
      {
        "key": "D",
        "label": "{ y = −(3/2)x − 3;  y = (3/2)x + 1 }"
      }
    ],
    "pdfPage": 11,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0b-z12",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "12",
    "orderIndex": 12,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Funkcja liniowa f jest określona wzorem f(x) = (−2k + 3)x + k − 1, gdzie k ∈ ℝ. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Funkcja f jest malejąca dla każdej liczby k należącej do przedziału",
    "options": [
      {
        "key": "A",
        "label": "(−∞, −3/2)"
      },
      {
        "key": "B",
        "label": "(3/2, +∞)"
      },
      {
        "key": "C",
        "label": "(−∞, 1)"
      },
      {
        "key": "D",
        "label": "(1, +∞)"
      }
    ],
    "pdfPage": 12,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0b-z13",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "13",
    "orderIndex": 13,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Funkcje liniowe f oraz g, określone wzorami f(x) = 3x + 6 oraz g(x) = ax + 7, mają to samo miejsce zerowe. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Współczynnik a we wzorze funkcji g jest równy",
    "options": [
      {
        "key": "A",
        "label": "7/2"
      },
      {
        "key": "B",
        "label": "2/7"
      },
      {
        "key": "C",
        "label": "(−2/7)"
      },
      {
        "key": "D",
        "label": "(−7/2)"
      }
    ],
    "pdfPage": 12,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0b-z14-1",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "14.1",
    "orderIndex": 14,
    "type": "text",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment paraboli, która jest wykresem funkcji kwadratowej f (zobacz rysunek). Wierzchołek tej paraboli oraz punkty przecięcia paraboli z osiami układu współrzędnych mają obie współrzędne całkowite. Uzupełnij poniższe zdanie. Wpisz odpowiedni przedział w wykropkowanym miejscu tak, aby zdanie było prawdziwe.",
    "mathExpression": "Zbiorem wszystkich rozwiązań nierówności f(x) ≥ 0 jest przedział",
    "figureSvg": "<svg viewBox=\"0 0 312 336\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Fragment paraboli y = f(x) o wierzchołku (1, 9), przecinającej oś Ox w punktach (−2, 0) i (4, 0) oraz oś Oy w punkcie (0, 8)\"><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"25\" x2=\"30\" y2=\"313\"/><line x1=\"48\" y1=\"25\" x2=\"48\" y2=\"313\"/><line x1=\"66\" y1=\"25\" x2=\"66\" y2=\"313\"/><line x1=\"84\" y1=\"25\" x2=\"84\" y2=\"313\"/><line x1=\"102\" y1=\"25\" x2=\"102\" y2=\"313\"/><line x1=\"120\" y1=\"25\" x2=\"120\" y2=\"313\"/><line x1=\"138\" y1=\"25\" x2=\"138\" y2=\"313\"/><line x1=\"174\" y1=\"25\" x2=\"174\" y2=\"313\"/><line x1=\"192\" y1=\"25\" x2=\"192\" y2=\"313\"/><line x1=\"210\" y1=\"25\" x2=\"210\" y2=\"313\"/><line x1=\"228\" y1=\"25\" x2=\"228\" y2=\"313\"/><line x1=\"246\" y1=\"25\" x2=\"246\" y2=\"313\"/><line x1=\"264\" y1=\"25\" x2=\"264\" y2=\"313\"/><line x1=\"282\" y1=\"25\" x2=\"282\" y2=\"313\"/><line x1=\"30\" y1=\"25\" x2=\"282\" y2=\"25\"/><line x1=\"30\" y1=\"43\" x2=\"282\" y2=\"43\"/><line x1=\"30\" y1=\"61\" x2=\"282\" y2=\"61\"/><line x1=\"30\" y1=\"79\" x2=\"282\" y2=\"79\"/><line x1=\"30\" y1=\"97\" x2=\"282\" y2=\"97\"/><line x1=\"30\" y1=\"115\" x2=\"282\" y2=\"115\"/><line x1=\"30\" y1=\"133\" x2=\"282\" y2=\"133\"/><line x1=\"30\" y1=\"151\" x2=\"282\" y2=\"151\"/><line x1=\"30\" y1=\"169\" x2=\"282\" y2=\"169\"/><line x1=\"30\" y1=\"187\" x2=\"282\" y2=\"187\"/><line x1=\"30\" y1=\"223\" x2=\"282\" y2=\"223\"/><line x1=\"30\" y1=\"241\" x2=\"282\" y2=\"241\"/><line x1=\"30\" y1=\"259\" x2=\"282\" y2=\"259\"/><line x1=\"30\" y1=\"277\" x2=\"282\" y2=\"277\"/><line x1=\"30\" y1=\"295\" x2=\"282\" y2=\"295\"/><line x1=\"30\" y1=\"313\" x2=\"282\" y2=\"313\"/></g><line x1=\"20\" y1=\"205\" x2=\"296\" y2=\"205\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"299,205 292,201.5 292,208.5\" fill=\"currentColor\"/><line x1=\"156\" y1=\"323\" x2=\"156\" y2=\"13\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"156,10 152.5,17 159.5,17\" fill=\"currentColor\"/><g stroke=\"currentColor\" stroke-width=\"1\"><line x1=\"30\" y1=\"202\" x2=\"30\" y2=\"208\"/><line x1=\"48\" y1=\"202\" x2=\"48\" y2=\"208\"/><line x1=\"66\" y1=\"202\" x2=\"66\" y2=\"208\"/><line x1=\"84\" y1=\"202\" x2=\"84\" y2=\"208\"/><line x1=\"102\" y1=\"202\" x2=\"102\" y2=\"208\"/><line x1=\"120\" y1=\"202\" x2=\"120\" y2=\"208\"/><line x1=\"138\" y1=\"202\" x2=\"138\" y2=\"208\"/><line x1=\"174\" y1=\"202\" x2=\"174\" y2=\"208\"/><line x1=\"192\" y1=\"202\" x2=\"192\" y2=\"208\"/><line x1=\"210\" y1=\"202\" x2=\"210\" y2=\"208\"/><line x1=\"228\" y1=\"202\" x2=\"228\" y2=\"208\"/><line x1=\"246\" y1=\"202\" x2=\"246\" y2=\"208\"/><line x1=\"264\" y1=\"202\" x2=\"264\" y2=\"208\"/><line x1=\"282\" y1=\"202\" x2=\"282\" y2=\"208\"/><line x1=\"153\" y1=\"25\" x2=\"159\" y2=\"25\"/><line x1=\"153\" y1=\"43\" x2=\"159\" y2=\"43\"/><line x1=\"153\" y1=\"61\" x2=\"159\" y2=\"61\"/><line x1=\"153\" y1=\"79\" x2=\"159\" y2=\"79\"/><line x1=\"153\" y1=\"97\" x2=\"159\" y2=\"97\"/><line x1=\"153\" y1=\"115\" x2=\"159\" y2=\"115\"/><line x1=\"153\" y1=\"133\" x2=\"159\" y2=\"133\"/><line x1=\"153\" y1=\"151\" x2=\"159\" y2=\"151\"/><line x1=\"153\" y1=\"169\" x2=\"159\" y2=\"169\"/><line x1=\"153\" y1=\"187\" x2=\"159\" y2=\"187\"/><line x1=\"153\" y1=\"223\" x2=\"159\" y2=\"223\"/><line x1=\"153\" y1=\"241\" x2=\"159\" y2=\"241\"/><line x1=\"153\" y1=\"259\" x2=\"159\" y2=\"259\"/><line x1=\"153\" y1=\"277\" x2=\"159\" y2=\"277\"/><line x1=\"153\" y1=\"295\" x2=\"159\" y2=\"295\"/><line x1=\"153\" y1=\"313\" x2=\"159\" y2=\"313\"/></g><g font-size=\"8.5\" fill=\"currentColor\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"30\" y=\"218\" text-anchor=\"middle\">−7</text><text x=\"48\" y=\"218\" text-anchor=\"middle\">−6</text><text x=\"66\" y=\"218\" text-anchor=\"middle\">−5</text><text x=\"84\" y=\"218\" text-anchor=\"middle\">−4</text><text x=\"102\" y=\"218\" text-anchor=\"middle\">−3</text><text x=\"120\" y=\"218\" text-anchor=\"middle\">−2</text><text x=\"138\" y=\"218\" text-anchor=\"middle\">−1</text><text x=\"150\" y=\"217\" text-anchor=\"end\">0</text><text x=\"174\" y=\"218\" text-anchor=\"middle\">1</text><text x=\"192\" y=\"218\" text-anchor=\"middle\">2</text><text x=\"210\" y=\"218\" text-anchor=\"middle\">3</text><text x=\"228\" y=\"218\" text-anchor=\"middle\">4</text><text x=\"246\" y=\"218\" text-anchor=\"middle\">5</text><text x=\"264\" y=\"218\" text-anchor=\"middle\">6</text><text x=\"282\" y=\"218\" text-anchor=\"middle\">7</text><text x=\"149\" y=\"28\" text-anchor=\"end\">10</text><text x=\"149\" y=\"46\" text-anchor=\"end\">9</text><text x=\"149\" y=\"64\" text-anchor=\"end\">8</text><text x=\"149\" y=\"82\" text-anchor=\"end\">7</text><text x=\"149\" y=\"100\" text-anchor=\"end\">6</text><text x=\"149\" y=\"118\" text-anchor=\"end\">5</text><text x=\"149\" y=\"136\" text-anchor=\"end\">4</text><text x=\"149\" y=\"154\" text-anchor=\"end\">3</text><text x=\"149\" y=\"172\" text-anchor=\"end\">2</text><text x=\"149\" y=\"190\" text-anchor=\"end\">1</text><text x=\"149\" y=\"226\" text-anchor=\"end\">−1</text><text x=\"149\" y=\"244\" text-anchor=\"end\">−2</text><text x=\"149\" y=\"262\" text-anchor=\"end\">−3</text><text x=\"149\" y=\"280\" text-anchor=\"end\">−4</text><text x=\"149\" y=\"298\" text-anchor=\"end\">−5</text><text x=\"149\" y=\"316\" text-anchor=\"end\">−6</text></g><text x=\"295\" y=\"218\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"144\" y=\"19\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M 104.3,313 Q 174,-227 243.7,313\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"/><text x=\"62\" y=\"96\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "placeholder": "Wpisz przedział...",
    "pdfPage": 13,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0b-z14-2",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "14.2",
    "orderIndex": 15,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment paraboli, która jest wykresem funkcji kwadratowej f (zobacz rysunek). Wierzchołek tej paraboli oraz punkty przecięcia paraboli z osiami układu współrzędnych mają obie współrzędne całkowite. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Funkcja kwadratowa f jest określona wzorem",
    "figureSvg": "<svg viewBox=\"0 0 312 336\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Fragment paraboli y = f(x) o wierzchołku (1, 9), przecinającej oś Ox w punktach (−2, 0) i (4, 0) oraz oś Oy w punkcie (0, 8)\"><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"25\" x2=\"30\" y2=\"313\"/><line x1=\"48\" y1=\"25\" x2=\"48\" y2=\"313\"/><line x1=\"66\" y1=\"25\" x2=\"66\" y2=\"313\"/><line x1=\"84\" y1=\"25\" x2=\"84\" y2=\"313\"/><line x1=\"102\" y1=\"25\" x2=\"102\" y2=\"313\"/><line x1=\"120\" y1=\"25\" x2=\"120\" y2=\"313\"/><line x1=\"138\" y1=\"25\" x2=\"138\" y2=\"313\"/><line x1=\"174\" y1=\"25\" x2=\"174\" y2=\"313\"/><line x1=\"192\" y1=\"25\" x2=\"192\" y2=\"313\"/><line x1=\"210\" y1=\"25\" x2=\"210\" y2=\"313\"/><line x1=\"228\" y1=\"25\" x2=\"228\" y2=\"313\"/><line x1=\"246\" y1=\"25\" x2=\"246\" y2=\"313\"/><line x1=\"264\" y1=\"25\" x2=\"264\" y2=\"313\"/><line x1=\"282\" y1=\"25\" x2=\"282\" y2=\"313\"/><line x1=\"30\" y1=\"25\" x2=\"282\" y2=\"25\"/><line x1=\"30\" y1=\"43\" x2=\"282\" y2=\"43\"/><line x1=\"30\" y1=\"61\" x2=\"282\" y2=\"61\"/><line x1=\"30\" y1=\"79\" x2=\"282\" y2=\"79\"/><line x1=\"30\" y1=\"97\" x2=\"282\" y2=\"97\"/><line x1=\"30\" y1=\"115\" x2=\"282\" y2=\"115\"/><line x1=\"30\" y1=\"133\" x2=\"282\" y2=\"133\"/><line x1=\"30\" y1=\"151\" x2=\"282\" y2=\"151\"/><line x1=\"30\" y1=\"169\" x2=\"282\" y2=\"169\"/><line x1=\"30\" y1=\"187\" x2=\"282\" y2=\"187\"/><line x1=\"30\" y1=\"223\" x2=\"282\" y2=\"223\"/><line x1=\"30\" y1=\"241\" x2=\"282\" y2=\"241\"/><line x1=\"30\" y1=\"259\" x2=\"282\" y2=\"259\"/><line x1=\"30\" y1=\"277\" x2=\"282\" y2=\"277\"/><line x1=\"30\" y1=\"295\" x2=\"282\" y2=\"295\"/><line x1=\"30\" y1=\"313\" x2=\"282\" y2=\"313\"/></g><line x1=\"20\" y1=\"205\" x2=\"296\" y2=\"205\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"299,205 292,201.5 292,208.5\" fill=\"currentColor\"/><line x1=\"156\" y1=\"323\" x2=\"156\" y2=\"13\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"156,10 152.5,17 159.5,17\" fill=\"currentColor\"/><g stroke=\"currentColor\" stroke-width=\"1\"><line x1=\"30\" y1=\"202\" x2=\"30\" y2=\"208\"/><line x1=\"48\" y1=\"202\" x2=\"48\" y2=\"208\"/><line x1=\"66\" y1=\"202\" x2=\"66\" y2=\"208\"/><line x1=\"84\" y1=\"202\" x2=\"84\" y2=\"208\"/><line x1=\"102\" y1=\"202\" x2=\"102\" y2=\"208\"/><line x1=\"120\" y1=\"202\" x2=\"120\" y2=\"208\"/><line x1=\"138\" y1=\"202\" x2=\"138\" y2=\"208\"/><line x1=\"174\" y1=\"202\" x2=\"174\" y2=\"208\"/><line x1=\"192\" y1=\"202\" x2=\"192\" y2=\"208\"/><line x1=\"210\" y1=\"202\" x2=\"210\" y2=\"208\"/><line x1=\"228\" y1=\"202\" x2=\"228\" y2=\"208\"/><line x1=\"246\" y1=\"202\" x2=\"246\" y2=\"208\"/><line x1=\"264\" y1=\"202\" x2=\"264\" y2=\"208\"/><line x1=\"282\" y1=\"202\" x2=\"282\" y2=\"208\"/><line x1=\"153\" y1=\"25\" x2=\"159\" y2=\"25\"/><line x1=\"153\" y1=\"43\" x2=\"159\" y2=\"43\"/><line x1=\"153\" y1=\"61\" x2=\"159\" y2=\"61\"/><line x1=\"153\" y1=\"79\" x2=\"159\" y2=\"79\"/><line x1=\"153\" y1=\"97\" x2=\"159\" y2=\"97\"/><line x1=\"153\" y1=\"115\" x2=\"159\" y2=\"115\"/><line x1=\"153\" y1=\"133\" x2=\"159\" y2=\"133\"/><line x1=\"153\" y1=\"151\" x2=\"159\" y2=\"151\"/><line x1=\"153\" y1=\"169\" x2=\"159\" y2=\"169\"/><line x1=\"153\" y1=\"187\" x2=\"159\" y2=\"187\"/><line x1=\"153\" y1=\"223\" x2=\"159\" y2=\"223\"/><line x1=\"153\" y1=\"241\" x2=\"159\" y2=\"241\"/><line x1=\"153\" y1=\"259\" x2=\"159\" y2=\"259\"/><line x1=\"153\" y1=\"277\" x2=\"159\" y2=\"277\"/><line x1=\"153\" y1=\"295\" x2=\"159\" y2=\"295\"/><line x1=\"153\" y1=\"313\" x2=\"159\" y2=\"313\"/></g><g font-size=\"8.5\" fill=\"currentColor\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"30\" y=\"218\" text-anchor=\"middle\">−7</text><text x=\"48\" y=\"218\" text-anchor=\"middle\">−6</text><text x=\"66\" y=\"218\" text-anchor=\"middle\">−5</text><text x=\"84\" y=\"218\" text-anchor=\"middle\">−4</text><text x=\"102\" y=\"218\" text-anchor=\"middle\">−3</text><text x=\"120\" y=\"218\" text-anchor=\"middle\">−2</text><text x=\"138\" y=\"218\" text-anchor=\"middle\">−1</text><text x=\"150\" y=\"217\" text-anchor=\"end\">0</text><text x=\"174\" y=\"218\" text-anchor=\"middle\">1</text><text x=\"192\" y=\"218\" text-anchor=\"middle\">2</text><text x=\"210\" y=\"218\" text-anchor=\"middle\">3</text><text x=\"228\" y=\"218\" text-anchor=\"middle\">4</text><text x=\"246\" y=\"218\" text-anchor=\"middle\">5</text><text x=\"264\" y=\"218\" text-anchor=\"middle\">6</text><text x=\"282\" y=\"218\" text-anchor=\"middle\">7</text><text x=\"149\" y=\"28\" text-anchor=\"end\">10</text><text x=\"149\" y=\"46\" text-anchor=\"end\">9</text><text x=\"149\" y=\"64\" text-anchor=\"end\">8</text><text x=\"149\" y=\"82\" text-anchor=\"end\">7</text><text x=\"149\" y=\"100\" text-anchor=\"end\">6</text><text x=\"149\" y=\"118\" text-anchor=\"end\">5</text><text x=\"149\" y=\"136\" text-anchor=\"end\">4</text><text x=\"149\" y=\"154\" text-anchor=\"end\">3</text><text x=\"149\" y=\"172\" text-anchor=\"end\">2</text><text x=\"149\" y=\"190\" text-anchor=\"end\">1</text><text x=\"149\" y=\"226\" text-anchor=\"end\">−1</text><text x=\"149\" y=\"244\" text-anchor=\"end\">−2</text><text x=\"149\" y=\"262\" text-anchor=\"end\">−3</text><text x=\"149\" y=\"280\" text-anchor=\"end\">−4</text><text x=\"149\" y=\"298\" text-anchor=\"end\">−5</text><text x=\"149\" y=\"316\" text-anchor=\"end\">−6</text></g><text x=\"295\" y=\"218\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"144\" y=\"19\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M 104.3,313 Q 174,-227 243.7,313\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"/><text x=\"62\" y=\"96\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "f(x) = −(x − 1)² + 9"
      },
      {
        "key": "B",
        "label": "f(x) = −(x + 1)² − 9"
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
    "id": "mmap-2024-p0b-z14-3",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "14.3",
    "orderIndex": 16,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment paraboli, która jest wykresem funkcji kwadratowej f (zobacz rysunek). Wierzchołek tej paraboli oraz punkty przecięcia paraboli z osiami układu współrzędnych mają obie współrzędne całkowite. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Dla funkcji f prawdziwa jest równość",
    "figureSvg": "<svg viewBox=\"0 0 312 336\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Fragment paraboli y = f(x) o wierzchołku (1, 9), przecinającej oś Ox w punktach (−2, 0) i (4, 0) oraz oś Oy w punkcie (0, 8)\"><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"25\" x2=\"30\" y2=\"313\"/><line x1=\"48\" y1=\"25\" x2=\"48\" y2=\"313\"/><line x1=\"66\" y1=\"25\" x2=\"66\" y2=\"313\"/><line x1=\"84\" y1=\"25\" x2=\"84\" y2=\"313\"/><line x1=\"102\" y1=\"25\" x2=\"102\" y2=\"313\"/><line x1=\"120\" y1=\"25\" x2=\"120\" y2=\"313\"/><line x1=\"138\" y1=\"25\" x2=\"138\" y2=\"313\"/><line x1=\"174\" y1=\"25\" x2=\"174\" y2=\"313\"/><line x1=\"192\" y1=\"25\" x2=\"192\" y2=\"313\"/><line x1=\"210\" y1=\"25\" x2=\"210\" y2=\"313\"/><line x1=\"228\" y1=\"25\" x2=\"228\" y2=\"313\"/><line x1=\"246\" y1=\"25\" x2=\"246\" y2=\"313\"/><line x1=\"264\" y1=\"25\" x2=\"264\" y2=\"313\"/><line x1=\"282\" y1=\"25\" x2=\"282\" y2=\"313\"/><line x1=\"30\" y1=\"25\" x2=\"282\" y2=\"25\"/><line x1=\"30\" y1=\"43\" x2=\"282\" y2=\"43\"/><line x1=\"30\" y1=\"61\" x2=\"282\" y2=\"61\"/><line x1=\"30\" y1=\"79\" x2=\"282\" y2=\"79\"/><line x1=\"30\" y1=\"97\" x2=\"282\" y2=\"97\"/><line x1=\"30\" y1=\"115\" x2=\"282\" y2=\"115\"/><line x1=\"30\" y1=\"133\" x2=\"282\" y2=\"133\"/><line x1=\"30\" y1=\"151\" x2=\"282\" y2=\"151\"/><line x1=\"30\" y1=\"169\" x2=\"282\" y2=\"169\"/><line x1=\"30\" y1=\"187\" x2=\"282\" y2=\"187\"/><line x1=\"30\" y1=\"223\" x2=\"282\" y2=\"223\"/><line x1=\"30\" y1=\"241\" x2=\"282\" y2=\"241\"/><line x1=\"30\" y1=\"259\" x2=\"282\" y2=\"259\"/><line x1=\"30\" y1=\"277\" x2=\"282\" y2=\"277\"/><line x1=\"30\" y1=\"295\" x2=\"282\" y2=\"295\"/><line x1=\"30\" y1=\"313\" x2=\"282\" y2=\"313\"/></g><line x1=\"20\" y1=\"205\" x2=\"296\" y2=\"205\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"299,205 292,201.5 292,208.5\" fill=\"currentColor\"/><line x1=\"156\" y1=\"323\" x2=\"156\" y2=\"13\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"156,10 152.5,17 159.5,17\" fill=\"currentColor\"/><g stroke=\"currentColor\" stroke-width=\"1\"><line x1=\"30\" y1=\"202\" x2=\"30\" y2=\"208\"/><line x1=\"48\" y1=\"202\" x2=\"48\" y2=\"208\"/><line x1=\"66\" y1=\"202\" x2=\"66\" y2=\"208\"/><line x1=\"84\" y1=\"202\" x2=\"84\" y2=\"208\"/><line x1=\"102\" y1=\"202\" x2=\"102\" y2=\"208\"/><line x1=\"120\" y1=\"202\" x2=\"120\" y2=\"208\"/><line x1=\"138\" y1=\"202\" x2=\"138\" y2=\"208\"/><line x1=\"174\" y1=\"202\" x2=\"174\" y2=\"208\"/><line x1=\"192\" y1=\"202\" x2=\"192\" y2=\"208\"/><line x1=\"210\" y1=\"202\" x2=\"210\" y2=\"208\"/><line x1=\"228\" y1=\"202\" x2=\"228\" y2=\"208\"/><line x1=\"246\" y1=\"202\" x2=\"246\" y2=\"208\"/><line x1=\"264\" y1=\"202\" x2=\"264\" y2=\"208\"/><line x1=\"282\" y1=\"202\" x2=\"282\" y2=\"208\"/><line x1=\"153\" y1=\"25\" x2=\"159\" y2=\"25\"/><line x1=\"153\" y1=\"43\" x2=\"159\" y2=\"43\"/><line x1=\"153\" y1=\"61\" x2=\"159\" y2=\"61\"/><line x1=\"153\" y1=\"79\" x2=\"159\" y2=\"79\"/><line x1=\"153\" y1=\"97\" x2=\"159\" y2=\"97\"/><line x1=\"153\" y1=\"115\" x2=\"159\" y2=\"115\"/><line x1=\"153\" y1=\"133\" x2=\"159\" y2=\"133\"/><line x1=\"153\" y1=\"151\" x2=\"159\" y2=\"151\"/><line x1=\"153\" y1=\"169\" x2=\"159\" y2=\"169\"/><line x1=\"153\" y1=\"187\" x2=\"159\" y2=\"187\"/><line x1=\"153\" y1=\"223\" x2=\"159\" y2=\"223\"/><line x1=\"153\" y1=\"241\" x2=\"159\" y2=\"241\"/><line x1=\"153\" y1=\"259\" x2=\"159\" y2=\"259\"/><line x1=\"153\" y1=\"277\" x2=\"159\" y2=\"277\"/><line x1=\"153\" y1=\"295\" x2=\"159\" y2=\"295\"/><line x1=\"153\" y1=\"313\" x2=\"159\" y2=\"313\"/></g><g font-size=\"8.5\" fill=\"currentColor\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"30\" y=\"218\" text-anchor=\"middle\">−7</text><text x=\"48\" y=\"218\" text-anchor=\"middle\">−6</text><text x=\"66\" y=\"218\" text-anchor=\"middle\">−5</text><text x=\"84\" y=\"218\" text-anchor=\"middle\">−4</text><text x=\"102\" y=\"218\" text-anchor=\"middle\">−3</text><text x=\"120\" y=\"218\" text-anchor=\"middle\">−2</text><text x=\"138\" y=\"218\" text-anchor=\"middle\">−1</text><text x=\"150\" y=\"217\" text-anchor=\"end\">0</text><text x=\"174\" y=\"218\" text-anchor=\"middle\">1</text><text x=\"192\" y=\"218\" text-anchor=\"middle\">2</text><text x=\"210\" y=\"218\" text-anchor=\"middle\">3</text><text x=\"228\" y=\"218\" text-anchor=\"middle\">4</text><text x=\"246\" y=\"218\" text-anchor=\"middle\">5</text><text x=\"264\" y=\"218\" text-anchor=\"middle\">6</text><text x=\"282\" y=\"218\" text-anchor=\"middle\">7</text><text x=\"149\" y=\"28\" text-anchor=\"end\">10</text><text x=\"149\" y=\"46\" text-anchor=\"end\">9</text><text x=\"149\" y=\"64\" text-anchor=\"end\">8</text><text x=\"149\" y=\"82\" text-anchor=\"end\">7</text><text x=\"149\" y=\"100\" text-anchor=\"end\">6</text><text x=\"149\" y=\"118\" text-anchor=\"end\">5</text><text x=\"149\" y=\"136\" text-anchor=\"end\">4</text><text x=\"149\" y=\"154\" text-anchor=\"end\">3</text><text x=\"149\" y=\"172\" text-anchor=\"end\">2</text><text x=\"149\" y=\"190\" text-anchor=\"end\">1</text><text x=\"149\" y=\"226\" text-anchor=\"end\">−1</text><text x=\"149\" y=\"244\" text-anchor=\"end\">−2</text><text x=\"149\" y=\"262\" text-anchor=\"end\">−3</text><text x=\"149\" y=\"280\" text-anchor=\"end\">−4</text><text x=\"149\" y=\"298\" text-anchor=\"end\">−5</text><text x=\"149\" y=\"316\" text-anchor=\"end\">−6</text></g><text x=\"295\" y=\"218\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"144\" y=\"19\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M 104.3,313 Q 174,-227 243.7,313\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"/><text x=\"62\" y=\"96\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "f(−4) = f(4)"
      },
      {
        "key": "B",
        "label": "f(−4) = f(5)"
      },
      {
        "key": "C",
        "label": "f(−4) = f(6)"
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
    "id": "mmap-2024-p0b-z14-4",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "14.4",
    "orderIndex": 17,
    "type": "text",
    "maxPoints": 2,
    "prompt": "Funkcje kwadratowe g oraz h są określone za pomocą funkcji f (o wierzchołku w punkcie (1, 9) i miejscach zerowych −2 oraz 4) następująco: g(x) = f(x + 3), h(x) = f(−x). Na rysunkach A–F przedstawiono, w kartezjańskim układzie współrzędnych (x, y), fragmenty wykresów różnych funkcji – w tym fragment wykresu funkcji g oraz fragment wykresu funkcji h. Uzupełnij tabelę. Każdej z funkcji g oraz h przyporządkuj fragment jej wykresu. Wpisz w każdą pustą komórkę tabeli właściwą odpowiedź, wybraną spośród oznaczonych literami A–F.",
    "mathExpression": "g(x) = f(x + 3),   h(x) = f(−x)",
    "figureSvg": "<svg viewBox=\"0 0 360 510\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Sześć wykresów parabol A–F: A ma wierzchołek (−2, 9) i miejsca zerowe −5 oraz 1; B ma wierzchołek (3, 9) i miejsca zerowe 0 oraz 6; C ma wierzchołek (1, 6); D ma wierzchołek (1, −9) i ramiona w górę; E ma wierzchołek (−1, 9) i miejsca zerowe −4 oraz 2; F ma wierzchołek (−1, −9) i ramiona w górę\"><g><text x=\"6\" y=\"20\" font-size=\"11\" font-weight=\"bold\" fill=\"currentColor\">A.</text><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.7\"><line x1=\"66\" y1=\"20\" x2=\"66\" y2=\"148\"/><line x1=\"74\" y1=\"20\" x2=\"74\" y2=\"148\"/><line x1=\"82\" y1=\"20\" x2=\"82\" y2=\"148\"/><line x1=\"90\" y1=\"20\" x2=\"90\" y2=\"148\"/><line x1=\"98\" y1=\"20\" x2=\"98\" y2=\"148\"/><line x1=\"106\" y1=\"20\" x2=\"106\" y2=\"148\"/><line x1=\"114\" y1=\"20\" x2=\"114\" y2=\"148\"/><line x1=\"130\" y1=\"20\" x2=\"130\" y2=\"148\"/><line x1=\"138\" y1=\"20\" x2=\"138\" y2=\"148\"/><line x1=\"146\" y1=\"20\" x2=\"146\" y2=\"148\"/><line x1=\"66\" y1=\"20\" x2=\"146\" y2=\"20\"/><line x1=\"66\" y1=\"28\" x2=\"146\" y2=\"28\"/><line x1=\"66\" y1=\"44\" x2=\"146\" y2=\"44\"/><line x1=\"66\" y1=\"60\" x2=\"146\" y2=\"60\"/><line x1=\"66\" y1=\"76\" x2=\"146\" y2=\"76\"/><line x1=\"66\" y1=\"92\" x2=\"146\" y2=\"92\"/><line x1=\"66\" y1=\"108\" x2=\"146\" y2=\"108\"/><line x1=\"66\" y1=\"124\" x2=\"146\" y2=\"124\"/><line x1=\"66\" y1=\"148\" x2=\"146\" y2=\"148\"/></g><line x1=\"60\" y1=\"100\" x2=\"156\" y2=\"100\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"159,100 153,97.5 153,102.5\" fill=\"currentColor\"/><line x1=\"122\" y1=\"154\" x2=\"122\" y2=\"12\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"122,9 119.5,15 124.5,15\" fill=\"currentColor\"/><path d=\"M 75.0,148 Q 106,-92 137.0,148\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><g font-size=\"7.5\" fill=\"currentColor\"><text x=\"82\" y=\"109\" text-anchor=\"middle\">−5</text><text x=\"106\" y=\"109\" text-anchor=\"middle\">−2</text><text x=\"130\" y=\"109\" text-anchor=\"middle\">1</text><text x=\"119\" y=\"31\" text-anchor=\"end\">9</text><text x=\"119\" y=\"63\" text-anchor=\"end\">5</text><text x=\"119\" y=\"108\" text-anchor=\"end\">0</text></g></g><g><text x=\"190\" y=\"20\" font-size=\"11\" font-weight=\"bold\" fill=\"currentColor\">B.</text><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.7\"><line x1=\"234\" y1=\"20\" x2=\"234\" y2=\"148\"/><line x1=\"242\" y1=\"20\" x2=\"242\" y2=\"148\"/><line x1=\"250\" y1=\"20\" x2=\"250\" y2=\"148\"/><line x1=\"266\" y1=\"20\" x2=\"266\" y2=\"148\"/><line x1=\"274\" y1=\"20\" x2=\"274\" y2=\"148\"/><line x1=\"282\" y1=\"20\" x2=\"282\" y2=\"148\"/><line x1=\"290\" y1=\"20\" x2=\"290\" y2=\"148\"/><line x1=\"298\" y1=\"20\" x2=\"298\" y2=\"148\"/><line x1=\"306\" y1=\"20\" x2=\"306\" y2=\"148\"/><line x1=\"314\" y1=\"20\" x2=\"314\" y2=\"148\"/><line x1=\"234\" y1=\"20\" x2=\"314\" y2=\"20\"/><line x1=\"234\" y1=\"28\" x2=\"314\" y2=\"28\"/><line x1=\"234\" y1=\"44\" x2=\"314\" y2=\"44\"/><line x1=\"234\" y1=\"60\" x2=\"314\" y2=\"60\"/><line x1=\"234\" y1=\"76\" x2=\"314\" y2=\"76\"/><line x1=\"234\" y1=\"92\" x2=\"314\" y2=\"92\"/><line x1=\"234\" y1=\"108\" x2=\"314\" y2=\"108\"/><line x1=\"234\" y1=\"124\" x2=\"314\" y2=\"124\"/><line x1=\"234\" y1=\"148\" x2=\"314\" y2=\"148\"/></g><line x1=\"228\" y1=\"100\" x2=\"324\" y2=\"100\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"327,100 321,97.5 321,102.5\" fill=\"currentColor\"/><line x1=\"258\" y1=\"154\" x2=\"258\" y2=\"12\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"258,9 255.5,15 260.5,15\" fill=\"currentColor\"/><path d=\"M 251.0,148 Q 282,-92 313.0,148\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><g font-size=\"7.5\" fill=\"currentColor\"><text x=\"282\" y=\"109\" text-anchor=\"middle\">3</text><text x=\"306\" y=\"109\" text-anchor=\"middle\">6</text><text x=\"255\" y=\"31\" text-anchor=\"end\">9</text><text x=\"255\" y=\"108\" text-anchor=\"end\">0</text></g></g><g><text x=\"6\" y=\"190\" font-size=\"11\" font-weight=\"bold\" fill=\"currentColor\">C.</text><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.7\"><line x1=\"64\" y1=\"190\" x2=\"64\" y2=\"318\"/><line x1=\"72\" y1=\"190\" x2=\"72\" y2=\"318\"/><line x1=\"80\" y1=\"190\" x2=\"80\" y2=\"318\"/><line x1=\"88\" y1=\"190\" x2=\"88\" y2=\"318\"/><line x1=\"104\" y1=\"190\" x2=\"104\" y2=\"318\"/><line x1=\"112\" y1=\"190\" x2=\"112\" y2=\"318\"/><line x1=\"120\" y1=\"190\" x2=\"120\" y2=\"318\"/><line x1=\"128\" y1=\"190\" x2=\"128\" y2=\"318\"/><line x1=\"136\" y1=\"190\" x2=\"136\" y2=\"318\"/><line x1=\"144\" y1=\"190\" x2=\"144\" y2=\"318\"/><line x1=\"64\" y1=\"190\" x2=\"144\" y2=\"190\"/><line x1=\"64\" y1=\"206\" x2=\"144\" y2=\"206\"/><line x1=\"64\" y1=\"222\" x2=\"144\" y2=\"222\"/><line x1=\"64\" y1=\"238\" x2=\"144\" y2=\"238\"/><line x1=\"64\" y1=\"270\" x2=\"144\" y2=\"270\"/><line x1=\"64\" y1=\"286\" x2=\"144\" y2=\"286\"/><line x1=\"64\" y1=\"302\" x2=\"144\" y2=\"302\"/><line x1=\"64\" y1=\"318\" x2=\"144\" y2=\"318\"/></g><line x1=\"58\" y1=\"254\" x2=\"154\" y2=\"254\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"157,254 151,251.5 151,256.5\" fill=\"currentColor\"/><line x1=\"96\" y1=\"324\" x2=\"96\" y2=\"182\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"96,179 93.5,185 98.5,185\" fill=\"currentColor\"/><path d=\"M 74.1,318 Q 104,94 133.9,318\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><g font-size=\"7.5\" fill=\"currentColor\"><text x=\"104\" y=\"263\" text-anchor=\"middle\">1</text><text x=\"93\" y=\"209\" text-anchor=\"end\">6</text><text x=\"93\" y=\"217\" text-anchor=\"end\">5</text><text x=\"93\" y=\"262\" text-anchor=\"end\">0</text></g></g><g><text x=\"190\" y=\"190\" font-size=\"11\" font-weight=\"bold\" fill=\"currentColor\">D.</text><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.7\"><line x1=\"248\" y1=\"190\" x2=\"248\" y2=\"318\"/><line x1=\"256\" y1=\"190\" x2=\"256\" y2=\"318\"/><line x1=\"264\" y1=\"190\" x2=\"264\" y2=\"318\"/><line x1=\"272\" y1=\"190\" x2=\"272\" y2=\"318\"/><line x1=\"288\" y1=\"190\" x2=\"288\" y2=\"318\"/><line x1=\"296\" y1=\"190\" x2=\"296\" y2=\"318\"/><line x1=\"304\" y1=\"190\" x2=\"304\" y2=\"318\"/><line x1=\"312\" y1=\"190\" x2=\"312\" y2=\"318\"/><line x1=\"320\" y1=\"190\" x2=\"320\" y2=\"318\"/><line x1=\"328\" y1=\"190\" x2=\"328\" y2=\"318\"/><line x1=\"248\" y1=\"190\" x2=\"328\" y2=\"190\"/><line x1=\"248\" y1=\"206\" x2=\"328\" y2=\"206\"/><line x1=\"248\" y1=\"222\" x2=\"328\" y2=\"222\"/><line x1=\"248\" y1=\"254\" x2=\"328\" y2=\"254\"/><line x1=\"248\" y1=\"270\" x2=\"328\" y2=\"270\"/><line x1=\"248\" y1=\"286\" x2=\"328\" y2=\"286\"/><line x1=\"248\" y1=\"302\" x2=\"328\" y2=\"302\"/><line x1=\"248\" y1=\"310\" x2=\"328\" y2=\"310\"/></g><line x1=\"242\" y1=\"238\" x2=\"338\" y2=\"238\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"341,238 335,235.5 335,240.5\" fill=\"currentColor\"/><line x1=\"280\" y1=\"324\" x2=\"280\" y2=\"182\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"280,179 277.5,185 282.5,185\" fill=\"currentColor\"/><path d=\"M 257.0,190 Q 288,430 319.0,190\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><g font-size=\"7.5\" fill=\"currentColor\"><text x=\"264\" y=\"247\" text-anchor=\"middle\">−2</text><text x=\"288\" y=\"247\" text-anchor=\"middle\">1</text><text x=\"312\" y=\"247\" text-anchor=\"middle\">4</text><text x=\"277\" y=\"313\" text-anchor=\"end\">−9</text><text x=\"277\" y=\"246\" text-anchor=\"end\">0</text></g></g><g><text x=\"6\" y=\"360\" font-size=\"11\" font-weight=\"bold\" fill=\"currentColor\">E.</text><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.7\"><line x1=\"64\" y1=\"360\" x2=\"64\" y2=\"488\"/><line x1=\"72\" y1=\"360\" x2=\"72\" y2=\"488\"/><line x1=\"80\" y1=\"360\" x2=\"80\" y2=\"488\"/><line x1=\"88\" y1=\"360\" x2=\"88\" y2=\"488\"/><line x1=\"96\" y1=\"360\" x2=\"96\" y2=\"488\"/><line x1=\"104\" y1=\"360\" x2=\"104\" y2=\"488\"/><line x1=\"120\" y1=\"360\" x2=\"120\" y2=\"488\"/><line x1=\"128\" y1=\"360\" x2=\"128\" y2=\"488\"/><line x1=\"136\" y1=\"360\" x2=\"136\" y2=\"488\"/><line x1=\"144\" y1=\"360\" x2=\"144\" y2=\"488\"/><line x1=\"64\" y1=\"360\" x2=\"144\" y2=\"360\"/><line x1=\"64\" y1=\"368\" x2=\"144\" y2=\"368\"/><line x1=\"64\" y1=\"384\" x2=\"144\" y2=\"384\"/><line x1=\"64\" y1=\"400\" x2=\"144\" y2=\"400\"/><line x1=\"64\" y1=\"416\" x2=\"144\" y2=\"416\"/><line x1=\"64\" y1=\"432\" x2=\"144\" y2=\"432\"/><line x1=\"64\" y1=\"456\" x2=\"144\" y2=\"456\"/><line x1=\"64\" y1=\"472\" x2=\"144\" y2=\"472\"/><line x1=\"64\" y1=\"488\" x2=\"144\" y2=\"488\"/></g><line x1=\"58\" y1=\"440\" x2=\"154\" y2=\"440\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"157,440 151,437.5 151,442.5\" fill=\"currentColor\"/><line x1=\"112\" y1=\"494\" x2=\"112\" y2=\"352\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"112,349 109.5,355 114.5,355\" fill=\"currentColor\"/><path d=\"M 73.0,488 Q 104,248 135.0,488\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><g font-size=\"7.5\" fill=\"currentColor\"><text x=\"80\" y=\"449\" text-anchor=\"middle\">−4</text><text x=\"104\" y=\"449\" text-anchor=\"middle\">−1</text><text x=\"128\" y=\"449\" text-anchor=\"middle\">2</text><text x=\"109\" y=\"371\" text-anchor=\"end\">9</text><text x=\"109\" y=\"379\" text-anchor=\"end\">8</text><text x=\"109\" y=\"448\" text-anchor=\"end\">0</text></g></g><g><text x=\"190\" y=\"360\" font-size=\"11\" font-weight=\"bold\" fill=\"currentColor\">F.</text><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.7\"><line x1=\"248\" y1=\"360\" x2=\"248\" y2=\"488\"/><line x1=\"256\" y1=\"360\" x2=\"256\" y2=\"488\"/><line x1=\"264\" y1=\"360\" x2=\"264\" y2=\"488\"/><line x1=\"272\" y1=\"360\" x2=\"272\" y2=\"488\"/><line x1=\"280\" y1=\"360\" x2=\"280\" y2=\"488\"/><line x1=\"288\" y1=\"360\" x2=\"288\" y2=\"488\"/><line x1=\"304\" y1=\"360\" x2=\"304\" y2=\"488\"/><line x1=\"312\" y1=\"360\" x2=\"312\" y2=\"488\"/><line x1=\"320\" y1=\"360\" x2=\"320\" y2=\"488\"/><line x1=\"328\" y1=\"360\" x2=\"328\" y2=\"488\"/><line x1=\"248\" y1=\"360\" x2=\"328\" y2=\"360\"/><line x1=\"248\" y1=\"376\" x2=\"328\" y2=\"376\"/><line x1=\"248\" y1=\"392\" x2=\"328\" y2=\"392\"/><line x1=\"248\" y1=\"424\" x2=\"328\" y2=\"424\"/><line x1=\"248\" y1=\"440\" x2=\"328\" y2=\"440\"/><line x1=\"248\" y1=\"456\" x2=\"328\" y2=\"456\"/><line x1=\"248\" y1=\"472\" x2=\"328\" y2=\"472\"/><line x1=\"248\" y1=\"480\" x2=\"328\" y2=\"480\"/></g><line x1=\"242\" y1=\"408\" x2=\"338\" y2=\"408\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"341,408 335,405.5 335,410.5\" fill=\"currentColor\"/><line x1=\"296\" y1=\"494\" x2=\"296\" y2=\"352\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"296,349 293.5,355 298.5,355\" fill=\"currentColor\"/><path d=\"M 257.0,360 Q 288,600 319.0,360\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><g font-size=\"7.5\" fill=\"currentColor\"><text x=\"264\" y=\"417\" text-anchor=\"middle\">−4</text><text x=\"288\" y=\"417\" text-anchor=\"middle\">−1</text><text x=\"312\" y=\"417\" text-anchor=\"middle\">2</text><text x=\"293\" y=\"483\" text-anchor=\"end\">−9</text><text x=\"293\" y=\"416\" text-anchor=\"end\">0</text></g></g></svg>",
    "tableData": {
      "headers": [
        "Zadanie",
        "Odpowiedź (A–F)"
      ],
      "rows": [
        [
          "Fragment wykresu funkcji y = g(x) przedstawiono na rysunku",
          "…"
        ],
        [
          "Fragment wykresu funkcji y = h(x) przedstawiono na rysunku",
          "…"
        ]
      ]
    },
    "subItems": [
      {
        "id": "s1",
        "label": "1. Fragment wykresu funkcji y = g(x) = f(x + 3) przedstawiono na rysunku (wpisz literę A–F):",
        "placeholder": "Wpisz odpowiedź..."
      },
      {
        "id": "s2",
        "label": "2. Fragment wykresu funkcji y = h(x) = f(−x) przedstawiono na rysunku (wpisz literę A–F):",
        "placeholder": "Wpisz odpowiedź..."
      }
    ],
    "pdfPage": 14,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0b-z15",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "15",
    "orderIndex": 18,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Ciąg (aₙ) jest określony wzorem aₙ = (−1)ⁿ · (n − 5) dla każdej liczby naturalnej n ≥ 1. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "aₙ = (−1)ⁿ · (n − 5)  (n ≥ 1)",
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
    "id": "mmap-2024-p0b-z16",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "16",
    "orderIndex": 19,
    "type": "multiple_choice",
    "maxPoints": 1,
    "prompt": "Trzywyrazowy ciąg (12, 6, 2m − 1) jest geometryczny. Dokończ zdanie. Wybierz odpowiedź A albo B oraz odpowiedź 1., 2. albo 3. Zaznacz dwie odpowiedzi (jedną z A–B i jedną z 1–3).",
    "mathExpression": "Ten ciąg jest (A / B) oraz (1 / 2 / 3)",
    "options": [
      {
        "key": "A",
        "label": "malejący"
      },
      {
        "key": "B",
        "label": "rosnący"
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
    "id": "mmap-2024-p0b-z17",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "17",
    "orderIndex": 20,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Ciąg arytmetyczny (aₙ) jest określony dla każdej liczby naturalnej n ≥ 1. Trzeci wyraz tego ciągu jest równy (−1), a suma piętnastu początkowych kolejnych wyrazów tego ciągu jest równa (−165). Oblicz różnicę tego ciągu. Zapisz obliczenia.",
    "mathExpression": "a₃ = −1,   S₁₅ = −165",
    "placeholder": "Zapisz układ równań dla a₁ i r (lub równanie z wykorzystaniem a₃ albo a₈) i oblicz różnicę r...",
    "pdfPage": 17,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0b-z18",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "18",
    "orderIndex": 21,
    "type": "multiple_choice",
    "maxPoints": 2,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) zaznaczono kąt o mierze α taki, że tg α = −3 oraz 90° < α < 180° (zobacz rysunek). Uzupełnij zdanie. Wybierz dwie właściwe odpowiedzi spośród oznaczonych literami A–F i wpisz te litery w wykropkowanych miejscach.",
    "mathExpression": "Prawdziwe są zależności: …… oraz ……  (tg α = −3,  90° < α < 180°)",
    "figureSvg": "<svg viewBox=\"0 0 240 175\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Kąt rozwarty alfa w drugiej ćwiartce układu współrzędnych, którego ramię końcowe przechodzi przez punkt (−1, 3)\"><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.8\"><line x1=\"36\" y1=\"25\" x2=\"36\" y2=\"153\"/><line x1=\"64\" y1=\"25\" x2=\"64\" y2=\"153\"/><line x1=\"92\" y1=\"25\" x2=\"92\" y2=\"153\"/><line x1=\"148\" y1=\"25\" x2=\"148\" y2=\"153\"/><line x1=\"176\" y1=\"25\" x2=\"176\" y2=\"153\"/><line x1=\"204\" y1=\"25\" x2=\"204\" y2=\"153\"/><line x1=\"36\" y1=\"41\" x2=\"204\" y2=\"41\"/><line x1=\"36\" y1=\"69\" x2=\"204\" y2=\"69\"/><line x1=\"36\" y1=\"97\" x2=\"204\" y2=\"97\"/><line x1=\"36\" y1=\"153\" x2=\"204\" y2=\"153\"/></g><path d=\"M 142,125 A 22,22 0 0 0 113.0,104.1 L 120,125 Z\" fill=\"currentColor\" fill-opacity=\"0.2\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"26\" y1=\"125\" x2=\"216\" y2=\"125\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"219,125 212,121.5 212,128.5\" fill=\"currentColor\"/><line x1=\"120\" y1=\"162\" x2=\"120\" y2=\"18\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"120,14 116.5,21 123.5,21\" fill=\"currentColor\"/><line x1=\"120\" y1=\"125\" x2=\"86\" y2=\"23\" stroke=\"currentColor\" stroke-width=\"2\"/><g stroke=\"currentColor\" stroke-width=\"1\"><line x1=\"36\" y1=\"122\" x2=\"36\" y2=\"128\"/><line x1=\"64\" y1=\"122\" x2=\"64\" y2=\"128\"/><line x1=\"92\" y1=\"122\" x2=\"92\" y2=\"128\"/><line x1=\"148\" y1=\"122\" x2=\"148\" y2=\"128\"/><line x1=\"176\" y1=\"122\" x2=\"176\" y2=\"128\"/><line x1=\"204\" y1=\"122\" x2=\"204\" y2=\"128\"/><line x1=\"117\" y1=\"41\" x2=\"123\" y2=\"41\"/><line x1=\"117\" y1=\"69\" x2=\"123\" y2=\"69\"/><line x1=\"117\" y1=\"97\" x2=\"123\" y2=\"97\"/><line x1=\"117\" y1=\"153\" x2=\"123\" y2=\"153\"/></g><g font-size=\"9.5\" fill=\"currentColor\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"3\"><text x=\"36\" y=\"139\" text-anchor=\"middle\">−3</text><text x=\"64\" y=\"139\" text-anchor=\"middle\">−2</text><text x=\"92\" y=\"139\" text-anchor=\"middle\">−1</text><text x=\"114\" y=\"138\" text-anchor=\"end\">0</text><text x=\"148\" y=\"139\" text-anchor=\"middle\">1</text><text x=\"176\" y=\"139\" text-anchor=\"middle\">2</text><text x=\"204\" y=\"139\" text-anchor=\"middle\">3</text><text x=\"114\" y=\"44\" text-anchor=\"end\">3</text><text x=\"114\" y=\"72\" text-anchor=\"end\">2</text><text x=\"114\" y=\"100\" text-anchor=\"end\">1</text><text x=\"114\" y=\"156\" text-anchor=\"end\">−1</text></g><text x=\"215\" y=\"139\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"109\" y=\"21\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"124\" y=\"114\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">α</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "sin α < 0"
      },
      {
        "key": "B",
        "label": "cos α > 0"
      },
      {
        "key": "C",
        "label": "sin α · cos α < 0"
      },
      {
        "key": "D",
        "label": "sin α · cos α > 0"
      },
      {
        "key": "E",
        "label": "sin α = −(1/3) cos α"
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
    "id": "mmap-2024-p0b-z19",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "19",
    "orderIndex": 22,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba sin³ 20° + cos² 20° · sin 20° jest równa",
    "options": [
      {
        "key": "A",
        "label": "sin 20°"
      },
      {
        "key": "B",
        "label": "cos 20°"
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
    "id": "mmap-2024-p0b-z20",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "20",
    "orderIndex": 23,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest trójkąt KLM, w którym |KM| = a, |LM| = b oraz a ≠ b. Dwusieczna kąta KML przecina bok KL w punkcie N takim, że |KN| = c, |NL| = d oraz |MN| = e (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "W trójkącie KLM prawdziwa jest równość",
    "figureSvg": "<svg viewBox=\"0 0 280 180\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Trójkąt KLM o bokach KM = a i LM = b z dwusieczną MN = e kąta KML, dzielącą bok KL na odcinki KN = c i NL = d\"><polygon points=\"36,148 244,148 112,30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"112\" y1=\"30\" x2=\"128\" y2=\"148\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path d=\"M 98.7,42.1 A 18,18 0 0 0 114.4,47.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M 114.9,51.8 A 22,22 0 0 0 128.3,44.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"107\" y=\"21\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">M</text><text x=\"24\" y=\"162\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">K</text><text x=\"124\" y=\"164\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">N</text><text x=\"246\" y=\"162\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">L</text><text x=\"62\" y=\"84\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">a</text><text x=\"186\" y=\"84\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">b</text><text x=\"110\" y=\"96\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">e</text><text x=\"79\" y=\"163\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">c</text><text x=\"183\" y=\"163\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">d</text></svg>",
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
    "id": "mmap-2024-p0b-z21",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "21",
    "orderIndex": 24,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest równoległobok o bokach długości 3 i 4 oraz o kącie między nimi o mierze 120°. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Pole tego równoległoboku jest równe",
    "options": [
      {
        "key": "A",
        "label": "6"
      },
      {
        "key": "B",
        "label": "6√3"
      },
      {
        "key": "C",
        "label": "12"
      },
      {
        "key": "D",
        "label": "12√3"
      }
    ],
    "pdfPage": 19,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0b-z22",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "22",
    "orderIndex": 25,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W trójkącie ABC, wpisanym w okrąg o środku w punkcie S, kąt ACB ma miarę 42° (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Miara kąta ostrego BAS jest równa",
    "figureSvg": "<svg viewBox=\"0 0 260 250\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Okrąg o środku S z wpisanym trójkątem ABC, kątem ACB = 42° i zaznaczonym kątem ostrym BAS\"><path d=\"M 44.4,152.8 L 71.0,144.2 A 28,28 0 0 1 68.7,166.8 Z\" fill=\"currentColor\" fill-opacity=\"0.22\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M 71.6,73.1 A 24,24 0 0 0 89.2,72.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"130\" cy=\"125\" r=\"90\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polygon points=\"44.4,152.8 148.7,213 79.7,50.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"44.4\" y1=\"152.8\" x2=\"242\" y2=\"88.6\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"130\" cy=\"125\" r=\"2.6\" fill=\"currentColor\"/><text x=\"72\" y=\"42\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"30\" y=\"161\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"152\" y=\"227\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"125\" y=\"115\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">S</text><text x=\"72\" y=\"88\" font-size=\"11\" fill=\"currentColor\">42°</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "69°"
      },
      {
        "key": "B",
        "label": "42°"
      },
      {
        "key": "C",
        "label": "45°"
      },
      {
        "key": "D",
        "label": "48°"
      }
    ],
    "pdfPage": 20,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0b-z23",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "23",
    "orderIndex": 26,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) proste k oraz l są określone równaniami k: y = (m + 1)x + 7 oraz l: y = −2x + 7. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Proste k oraz l są prostopadłe, gdy liczba m jest równa",
    "options": [
      {
        "key": "A",
        "label": "(−3)"
      },
      {
        "key": "B",
        "label": "1/2"
      },
      {
        "key": "C",
        "label": "(−1/2)"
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
    "id": "mmap-2024-p0b-z24",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "24",
    "orderIndex": 27,
    "type": "open",
    "maxPoints": 2,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) dany jest równoległobok ABCD, w którym A = (−2, 6) oraz B = (10, 2). Przekątne AC oraz BD tego równoległoboku przecinają się w punkcie P = (6, 7). Oblicz długość boku BC tego równoległoboku. Zapisz obliczenia.",
    "mathExpression": "A = (−2, 6),   B = (10, 2),   P = (6, 7)",
    "placeholder": "Wyznacz współrzędne wierzchołka C (lub D, albo środka S boku AB) ze wzoru na środek odcinka i oblicz |BC|...",
    "pdfPage": 21,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0b-z25-1",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "25.1",
    "orderIndex": 28,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Wysokość graniastosłupa prawidłowego sześciokątnego jest równa 6 (zobacz rysunek). Pole podstawy tego graniastosłupa jest równe 15√3. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Pole jednej ściany bocznej tego graniastosłupa jest równe",
    "figureSvg": "<svg viewBox=\"0 0 210 210\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Graniastosłup prawidłowy sześciokątny o wysokości 6\"><polygon points=\"57,48 70,21 118,26 153,36 140,63 92,58\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polyline points=\"57,168 92,178 140,183 153,156\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polyline points=\"57,168 70,141 118,146 153,156\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,4\"/><line x1=\"57\" y1=\"48\" x2=\"57\" y2=\"168\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"92\" y1=\"58\" x2=\"92\" y2=\"178\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"140\" y1=\"63\" x2=\"140\" y2=\"183\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"153\" y1=\"36\" x2=\"153\" y2=\"156\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"21\" x2=\"70\" y2=\"141\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,4\"/><line x1=\"118\" y1=\"26\" x2=\"118\" y2=\"146\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,4\"/><text x=\"162\" y=\"100\" font-size=\"12\" fill=\"currentColor\">6</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "6√10"
      },
      {
        "key": "B",
        "label": "36√10"
      },
      {
        "key": "C",
        "label": "60"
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
    "id": "mmap-2024-p0b-z25-2",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "25.2",
    "orderIndex": 29,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Wysokość graniastosłupa prawidłowego sześciokątnego jest równa 6, a pole podstawy tego graniastosłupa jest równe 15√3. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Kąt nachylenia najdłuższej przekątnej graniastosłupa prawidłowego sześciokątnego do płaszczyzny podstawy jest zaznaczony na rysunku",
    "figureSvg": "<svg viewBox=\"0 0 360 320\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Cztery rysunki A, B, C, D graniastosłupa prawidłowego sześciokątnego z zaznaczonymi kątami przy przekątnej: A – kąt z krótszą przekątną podstawy, B – kąt przy krótszej przekątnej graniastosłupa, C – kąt między najdłuższą przekątną a krawędzią boczną, D – kąt między najdłuższą przekątną a najdłuższą przekątną podstawy\"><g><text x=\"10\" y=\"24\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">A.</text><path d=\"M 120,148 L 104.0,145.6 A 16,16 0 0 1 112.1,134.1 Z\" fill=\"currentColor\" fill-opacity=\"0.24\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"49,48 60,26 101,30 131,38 120,60 79,56\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"49,140 79,148 120,152 131,130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"49,140 60,118 101,122 131,130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"49\" y1=\"48\" x2=\"49\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"79\" y1=\"56\" x2=\"79\" y2=\"148\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"120\" y1=\"60\" x2=\"120\" y2=\"152\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"131\" y1=\"38\" x2=\"131\" y2=\"130\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"60\" y1=\"26\" x2=\"60\" y2=\"118\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"101\" y1=\"30\" x2=\"101\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"120\" y1=\"152\" x2=\"60\" y2=\"26\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"120\" y1=\"152\" x2=\"49\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.8\"/></g><g><text x=\"190\" y=\"24\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">B.</text><path d=\"M 259,148 L 269.4,135.7 A 16,16 0 0 1 274.2,143.1 Z\" fill=\"currentColor\" fill-opacity=\"0.24\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"229,48 240,26 281,30 311,38 300,60 259,56\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"229,140 259,148 300,152 311,130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"229,140 240,118 281,122 311,130\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"229\" y1=\"48\" x2=\"229\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"259\" y1=\"56\" x2=\"259\" y2=\"148\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"300\" y1=\"60\" x2=\"300\" y2=\"152\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"311\" y1=\"38\" x2=\"311\" y2=\"130\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"240\" y1=\"26\" x2=\"240\" y2=\"118\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"281\" y1=\"30\" x2=\"281\" y2=\"122\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"259\" y1=\"148\" x2=\"311\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"259\" y1=\"148\" x2=\"311\" y2=\"130\" stroke=\"currentColor\" stroke-width=\"1.8\"/></g><g><text x=\"10\" y=\"182\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">C.</text><path d=\"M 120,310 L 111.3,291.7 A 20,20 0 0 1 120,290 Z\" fill=\"currentColor\" fill-opacity=\"0.24\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"49,206 60,184 101,188 131,196 120,218 79,214\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"49,298 79,306 120,310 131,288\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"49,298 60,276 101,280 131,288\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"49\" y1=\"206\" x2=\"49\" y2=\"298\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"79\" y1=\"214\" x2=\"79\" y2=\"306\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"120\" y1=\"218\" x2=\"120\" y2=\"310\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"131\" y1=\"196\" x2=\"131\" y2=\"288\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"60\" y1=\"184\" x2=\"60\" y2=\"276\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"101\" y1=\"188\" x2=\"101\" y2=\"280\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"120\" y1=\"310\" x2=\"60\" y2=\"184\" stroke=\"currentColor\" stroke-width=\"1.8\"/></g><g><text x=\"190\" y=\"182\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">D.</text><path d=\"M 259,306 L 262.9,286.4 A 20,20 0 0 1 273.8,292.6 Z\" fill=\"currentColor\" fill-opacity=\"0.24\" stroke=\"currentColor\" stroke-width=\"1.1\"/><polygon points=\"229,206 240,184 281,188 311,196 300,218 259,214\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"229,298 259,306 300,310 311,288\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"229,298 240,276 281,280 311,288\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"229\" y1=\"206\" x2=\"229\" y2=\"298\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"259\" y1=\"214\" x2=\"259\" y2=\"306\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"300\" y1=\"218\" x2=\"300\" y2=\"310\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"311\" y1=\"196\" x2=\"311\" y2=\"288\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"240\" y1=\"184\" x2=\"240\" y2=\"276\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"281\" y1=\"188\" x2=\"281\" y2=\"280\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"259\" y1=\"306\" x2=\"281\" y2=\"188\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"259\" y1=\"306\" x2=\"281\" y2=\"280\" stroke=\"currentColor\" stroke-width=\"1.8\"/></g></svg>",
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
    "id": "mmap-2024-p0b-z26",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "26",
    "orderIndex": 30,
    "type": "numeric",
    "maxPoints": 1,
    "prompt": "Ostrosłup F₁ jest podobny do ostrosłupa F₂. Objętość ostrosłupa F₁ jest równa 64. Objętość ostrosłupa F₂ jest równa 512. Uzupełnij poniższe zdanie. Wpisz odpowiednią liczbę w wykropkowanym miejscu tak, aby zdanie było prawdziwe.",
    "mathExpression": "Stosunek pola powierzchni całkowitej ostrosłupa F₂ do pola powierzchni całkowitej ostrosłupa F₁ jest równy",
    "placeholder": "Wpisz liczbę...",
    "pdfPage": 24,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0b-z27",
    "sheetId": "mat-2024-f2023-podst-maj-b",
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
        "label": "16"
      },
      {
        "key": "D",
        "label": "24"
      }
    ],
    "pdfPage": 24,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0b-z28",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "28",
    "orderIndex": 32,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Średnia arytmetyczna trzech liczb: a, b, c, jest równa 9. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Średnia arytmetyczna sześciu liczb: a, a, b, b, c, c, jest równa",
    "options": [
      {
        "key": "A",
        "label": "4,5"
      },
      {
        "key": "B",
        "label": "6"
      },
      {
        "key": "C",
        "label": "9"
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
    "id": "mmap-2024-p0b-z29",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "29",
    "orderIndex": 33,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Na diagramie przedstawiono wyniki sprawdzianu z matematyki w pewnej klasie maturalnej. Na osi poziomej podano oceny, które uzyskali uczniowie tej klasy, a na osi pionowej podano liczbę uczniów, którzy otrzymali daną ocenę. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Mediana ocen uzyskanych z tego sprawdzianu przez uczniów tej klasy jest równa",
    "figureSvg": "<svg viewBox=\"0 0 320 215\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Diagram słupkowy ocen ze sprawdzianu: ocena 1 (2 uczniów), ocena 2 (7 uczniów), ocena 3 (4 uczniów), ocena 4 (3 uczniów), ocena 5 (6 uczniów), ocena 6 (4 uczniów)\"><g stroke=\"currentColor\" stroke-opacity=\"0.18\" stroke-width=\"0.9\"><line x1=\"54\" y1=\"156\" x2=\"294\" y2=\"156\"/><line x1=\"54\" y1=\"140\" x2=\"294\" y2=\"140\"/><line x1=\"54\" y1=\"124\" x2=\"294\" y2=\"124\"/><line x1=\"54\" y1=\"108\" x2=\"294\" y2=\"108\"/><line x1=\"54\" y1=\"92\" x2=\"294\" y2=\"92\"/><line x1=\"54\" y1=\"76\" x2=\"294\" y2=\"76\"/><line x1=\"54\" y1=\"60\" x2=\"294\" y2=\"60\"/><line x1=\"54\" y1=\"44\" x2=\"294\" y2=\"44\"/></g><line x1=\"54\" y1=\"34\" x2=\"54\" y2=\"172\" stroke=\"currentColor\" stroke-width=\"1.4\"/><line x1=\"54\" y1=\"172\" x2=\"294\" y2=\"172\" stroke=\"currentColor\" stroke-width=\"1.4\"/><g font-size=\"10\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"46\" y=\"175\">0</text><text x=\"46\" y=\"159\">1</text><text x=\"46\" y=\"143\">2</text><text x=\"46\" y=\"127\">3</text><text x=\"46\" y=\"111\">4</text><text x=\"46\" y=\"95\">5</text><text x=\"46\" y=\"79\">6</text><text x=\"46\" y=\"63\">7</text><text x=\"46\" y=\"47\">8</text></g><g fill=\"currentColor\" fill-opacity=\"0.26\" stroke=\"currentColor\" stroke-width=\"1.1\"><rect x=\"68\" y=\"140\" width=\"22\" height=\"32\"/><rect x=\"106\" y=\"60\" width=\"22\" height=\"112\"/><rect x=\"144\" y=\"108\" width=\"22\" height=\"64\"/><rect x=\"182\" y=\"124\" width=\"22\" height=\"48\"/><rect x=\"220\" y=\"76\" width=\"22\" height=\"96\"/><rect x=\"258\" y=\"108\" width=\"22\" height=\"64\"/></g><g font-size=\"10\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"79\" y=\"187\">1</text><text x=\"117\" y=\"187\">2</text><text x=\"155\" y=\"187\">3</text><text x=\"193\" y=\"187\">4</text><text x=\"231\" y=\"187\">5</text><text x=\"269\" y=\"187\">6</text><text x=\"174\" y=\"204\">ocena</text></g><text x=\"18\" y=\"104\" font-size=\"10\" fill=\"currentColor\" text-anchor=\"middle\" transform=\"rotate(-90 18 104)\">liczba uczniów</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "3"
      },
      {
        "key": "B",
        "label": "3,5"
      },
      {
        "key": "C",
        "label": "4"
      },
      {
        "key": "D",
        "label": "4,5"
      }
    ],
    "pdfPage": 25,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-p0b-z30",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "30",
    "orderIndex": 34,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Dany jest pięcioelementowy zbiór K = {5, 6, 7, 8, 9}. Wylosowanie każdej liczby z tego zbioru jest jednakowo prawdopodobne. Ze zbioru K losujemy ze zwracaniem kolejno dwa razy po jednej liczbie i zapisujemy je w kolejności losowania. Oblicz prawdopodobieństwo zdarzenia A polegającego na tym, że suma wylosowanych liczb jest liczbą parzystą. Zapisz obliczenia.",
    "mathExpression": "K = {5, 6, 7, 8, 9}  (losowanie ze zwracaniem, 2 razy)",
    "placeholder": "Oblicz moc zbioru Ω, wyznacz liczbę par sprzyjających zdarzeniu A i oblicz P(A) = |A| / |Ω|...",
    "pdfPage": 26,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-p0b-z31",
    "sheetId": "mat-2024-f2023-podst-maj-b",
    "taskNumber": "31",
    "orderIndex": 35,
    "type": "open",
    "maxPoints": 4,
    "prompt": "W schronisku dla zwierząt, na płaskiej powierzchni, należy zbudować ogrodzenie z siatki wydzielające trzy identyczne wybiegi o wspólnych ścianach wewnętrznych. Podstawą każdego z tych trzech wybiegów jest prostokąt (jak pokazano na rysunku). Do wykonania tego ogrodzenia należy zużyć 36 metrów bieżących siatki. Schematyczny rysunek trzech wybiegów (widok z góry). Linią przerywaną zaznaczono siatkę. Oblicz wymiary x oraz y jednego wybiegu, przy których suma pól podstaw tych trzech wybiegów będzie największa. W obliczeniach pomiń szerokość wejścia na każdy z wybiegów. Zapisz obliczenia.",
    "mathExpression": "4x + 6y = 36,   P = 3xy → max",
    "figureSvg": "<svg viewBox=\"0 0 320 195\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Schematyczny widok z góry trzech identycznych prostokątnych wybiegów o wymiarach x oraz y z przerywanym ogrodzeniem siatką\"><rect x=\"64\" y=\"52\" width=\"228\" height=\"120\" fill=\"currentColor\" fill-opacity=\"0.08\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"5,4\"/><line x1=\"140\" y1=\"52\" x2=\"140\" y2=\"172\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"5,4\"/><line x1=\"216\" y1=\"52\" x2=\"216\" y2=\"172\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-dasharray=\"5,4\"/><line x1=\"44\" y1=\"55\" x2=\"44\" y2=\"169\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"44,52 40.5,59 47.5,59\" fill=\"currentColor\"/><polygon points=\"44,172 40.5,165 47.5,165\" fill=\"currentColor\"/><line x1=\"67\" y1=\"36\" x2=\"137\" y2=\"36\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"64,36 71,32.5 71,39.5\" fill=\"currentColor\"/><polygon points=\"140,36 133,32.5 133,39.5\" fill=\"currentColor\"/><line x1=\"143\" y1=\"36\" x2=\"213\" y2=\"36\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"140,36 147,32.5 147,39.5\" fill=\"currentColor\"/><polygon points=\"216,36 209,32.5 209,39.5\" fill=\"currentColor\"/><line x1=\"219\" y1=\"36\" x2=\"289\" y2=\"36\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"216,36 223,32.5 223,39.5\" fill=\"currentColor\"/><polygon points=\"292,36 285,32.5 285,39.5\" fill=\"currentColor\"/><text x=\"30\" y=\"116\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"102\" y=\"25\" font-size=\"12\" font-style=\"italic\" text-anchor=\"middle\" fill=\"currentColor\">y</text><text x=\"178\" y=\"25\" font-size=\"12\" font-style=\"italic\" text-anchor=\"middle\" fill=\"currentColor\">y</text><text x=\"254\" y=\"25\" font-size=\"12\" font-style=\"italic\" text-anchor=\"middle\" fill=\"currentColor\">y</text><text x=\"102\" y=\"116\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">wybieg 1.</text><text x=\"178\" y=\"116\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">wybieg 2.</text><text x=\"254\" y=\"116\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"currentColor\">wybieg 3.</text></svg>",
    "placeholder": "Zapisz związek 4x + 6y = 36, wyznacz funkcję pola i jej dziedzinę oraz oblicz wymiary x i y...",
    "pdfPage": 27,
    "requiresPdfReference": true
  }
];

  const ANSWER_KEYS = {
  "mmap-2024-p0b-z1": {
    "taskId": "mmap-2024-p0b-z1",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 2",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązujemy nierówność z wartością bezwzględną |x − 1| ≥ 3 za pomocą definicji albo interpretacji geometrycznej (odległość od 1 co najmniej 3).",
      "steps": [
        "Krok 1: Nierówność |x − 1| ≥ 3 jest równoważna alternatywie x − 1 ≤ −3 lub x − 1 ≥ 3.",
        "Krok 2: Z pierwszej nierówności otrzymujemy x ≤ −2, a z drugiej x ≥ 4.",
        "Krok 3: Zbiorem rozwiązań jest suma przedziałów (−∞, −2] ∪ [4, +∞), z zamalowanymi kropkami w −2 i 4 (rysunek B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2024-p0b-z2": {
    "taskId": "mmap-2024-p0b-z2",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 3",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Sprowadzamy oba czynniki do potęg o podstawie 2 i stosujemy prawa działań na potęgach.",
      "steps": [
        "Krok 1: Zapisujemy 1/16 = 2⁻⁴ oraz 8 = 2³.",
        "Krok 2: Korzystamy ze wzoru (aᵐ)ⁿ = aᵐ·ⁿ: (1/16)⁸ · 8¹⁶ = (2⁻⁴)⁸ · (2³)¹⁶ = 2⁻³² · 2⁴⁸.",
        "Krok 3: Dodajemy wykładniki przy mnożeniu potęg o tej samej podstawie: 2⁻³²⁺⁴⁸ = 2¹⁶ (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2024-p0b-z3": {
    "taskId": "mmap-2024-p0b-z3",
    "officialAnswer": "Dowód: n² + (n + 1)² + (n + 2)² = 3n² + 6n + 5 = 3(n² + 2n + 1) + 2, co przy dzieleniu przez 3 daje resztę 2.",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 3–5",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "2 pkt – przekształcenie wyrażenia n² + (n + 1)² + (n + 2)² do postaci 3(n² + 2n + 1) + 2 ALBO do postaci 3n² + 6n + 5 ze wskazaniem podzielności 3n² i 6n przez 3 oraz reszty 2 z dzielenia 5 przez 3 ALBO wykazanie reszt kwadratów trzech kolejnych liczb całkowitych (0, 1, 1) i wniosku o reszcie 2.",
      "1 pkt – przekształcenie wyrażenia n² + (n + 1)² + (n + 2)² do postaci n² + n² + 2n + 1 + n² + 4n + 4 ALBO zapisanie własności reszt kwadratów kolejnych trzech liczb bez końcowego wniosku.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. sprawdzenie tylko dla wybranych wartości n lub jednego przypadku n = 3k + 2), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 4 zasad oceniania).",
      "steps": [
        "Krok 1: Przekształcamy równoważnie dane wyrażenie ze wzorów skróconego mnożenia: n² + (n + 1)² + (n + 2)² = n² + n² + 2n + 1 + n² + 4n + 4.",
        "Krok 2: Redukujemy wyrazy podobne i wyłączamy trójkę z części podzielnej przez 3: 3n² + 6n + 5 = 3n² + 6n + 3 + 2 = 3 · (n² + 2n + 1) + 2.",
        "Krok 3: Ponieważ n jest liczbą naturalną, więc n² + 2n + 1 jest liczbą naturalną. Zatem 3 · (n² + 2n + 1) jest wielokrotnością liczby 3.",
        "Krok 4: Stąd liczba 3 · (n² + 2n + 1) + 2 przy dzieleniu przez 3 daje resztę 2. To należało wykazać."
      ],
      "pointsBreakdown": "Zadanie otwarte dowodowe (0–2 pkt) — wymaga ręcznej oceny zapisu rozumowania."
    }
  },
  "mmap-2024-p0b-z4": {
    "taskId": "mmap-2024-p0b-z4",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 5",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Korzystamy z definicji logarytmu: log_a b = c wtedy i tylko wtedy, gdy aᶜ = b.",
      "steps": [
        "Krok 1: Niech log_(√3) 9 = x. Z definicji logarytmu otrzymujemy (√3)ˣ = 9.",
        "Krok 2: Ponieważ (√3)² = 3 oraz 9 = 3² = ((√3)²)² = (√3)⁴, mamy (√3)ˣ = (√3)⁴.",
        "Krok 3: Stąd x = 4, co odpowiada odpowiedzi B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2024-p0b-z5": {
    "taskId": "mmap-2024-p0b-z5",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 6",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Stosujemy wzory skróconego mnożenia na kwadrat sumy i kwadrat różnicy (lub na różnicę kwadratów).",
      "steps": [
        "Krok 1: Rozpisujemy oba kwadraty: (2a + b)² = 4a² + 4ab + b² oraz (2a − b)² = 4a² − 4ab + b².",
        "Krok 2: Odejmujemy wyrażenia: (4a² + 4ab + b²) − (4a² − 4ab + b²) = 4a² + 4ab + b² − 4a² + 4ab − b² = 8ab.",
        "Krok 3: Prawidłowa jest odpowiedź D."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2024-p0b-z6": {
    "taskId": "mmap-2024-p0b-z6",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 6",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Mnożymy nierówność liniową przez wspólny mianownik 6, porządkujemy wyrazy i wyznaczamy x.",
      "steps": [
        "Krok 1: Mnożymy obie strony nierówności 1 − (3/2)x < 2/3 − x przez 6: 6 − 9x < 4 − 6x.",
        "Krok 2: Przenosimy niewiadome na jedną stronę, a liczby na drugą: 6 − 4 < 9x − 6x ⇒ 2 < 3x.",
        "Krok 3: Dzielimy przez 3: x > 2/3, czyli x ∈ (2/3, +∞) (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2024-p0b-z7": {
    "taskId": "mmap-2024-p0b-z7",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 7",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy dziedzinę równania wymiernego (mianownik ≠ 0), a następnie przyrównujemy licznik do zera.",
      "steps": [
        "Krok 1: Mianownik musi być różny od zera: (x + 2)(x − 3) ≠ 0, więc x ≠ −2 oraz x ≠ 3.",
        "Krok 2: Ułamek jest równy 0 wtedy i tylko wtedy, gdy licznik jest równy 0: x + 1 = 0 ⇒ x = −1.",
        "Krok 3: Liczba −1 należy do dziedziny, więc równanie ma dokładnie jedno rozwiązanie: (−1) (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2024-p0b-z8": {
    "taskId": "mmap-2024-p0b-z8",
    "officialAnswer": "FP (s1: F, s2: P)",
    "acceptedValues": [
      "FP"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 7",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (FP).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Obliczamy wartość wielomianu W(−1) oraz wyłączamy wspólny czynnik 3x przed nawias.",
      "steps": [
        "Krok 1: Sprawdzamy pierwsze stwierdzenie: W(−1) = 3 · (−1)³ + 6 · (−1)² + 9 · (−1) = −3 + 6 − 9 = −6 ≠ 0, więc liczba (−1) nie jest pierwiastkiem W (F).",
        "Krok 2: Sprawdzamy drugie stwierdzenie: F(x) · G(x) = 3x · (x² + 2x + 3) = 3x³ + 6x² + 9x = W(x), więc wielomian W jest iloczynem wielomianów F i G (P)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (FP)."
    }
  },
  "mmap-2024-p0b-z9": {
    "taskId": "mmap-2024-p0b-z9",
    "officialAnswer": "x = −√3 lub x = √3 lub x = 2",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 8–11",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "3 pkt – poprawna metoda rozwiązania równania i obliczenie wszystkich rozwiązań równania: (−√3), √3, 2.",
      "2 pkt – przekształcenie lewej strony równania do postaci iloczynu wielomianów stopnia co najwyżej drugiego oraz rozwiązanie jednego z równań wynikającego z tego rozkładu ALBO rozłożenie wielomianu W(x) na czynniki liniowe ALBO obliczenie jednego pierwiastka i poprawne podzielenie wielomianu W przez odpowiedni dwumian.",
      "1 pkt – zapisanie wielomianu W(x) w postaci iloczynu wielomianów stopnia co najwyżej drugiego, np. W(x) = (x − 2)(x² − 3) ALBO przekształcenie do alternatywy dwóch równań (x − 2 = 0, x² − 3 = 0) ALBO zapisanie jednego rozwiązania ze sprawdzeniem.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 10 zasad oceniania).",
      "steps": [
        "Krok 1: Przekształcamy równanie równoważnie i stosujemy metodę grupowania wyrazów: x³ − 2x² − 3x + 6 = 0 ⇒ x²(x − 2) − 3(x − 2) = 0.",
        "Krok 2: Wyłączamy wspólny czynnik (x − 2) przed nawias: (x − 2)(x² − 3) = 0.",
        "Krok 3: Stosujemy wzór na różnicę kwadratów: (x − 2)(x − √3)(x + √3) = 0.",
        "Krok 4: Z własności iloczynu: x − 2 = 0 lub x − √3 = 0 lub x + √3 = 0, skąd x = 2 lub x = √3 lub x = −√3."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — wymaga ręcznej oceny zapisu obliczeń."
    }
  },
  "mmap-2024-p0b-z10": {
    "taskId": "mmap-2024-p0b-z10",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 11",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zapisujemy oba warunki zadania w postaci równań z niewiadomymi x i y.",
      "steps": [
        "Krok 1: Łącznie posadzono 1960 drzew, więc x + y = 1960.",
        "Krok 2: Po roku w pierwszym sadzie pozostało 100% − 5% = 95% drzew, czyli 0,95x, a w drugim 100% − 10% = 90% drzew, czyli 0,9y.",
        "Krok 3: Liczba drzew pozostałych w drugim sadzie (0,9y) stanowiła 60% liczby drzew pozostałych w pierwszym sadzie (0,95x): 0,6 · 0,95x = 0,9y (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2024-p0b-z11": {
    "taskId": "mmap-2024-p0b-z11",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 12",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Określamy znak współczynnika kierunkowego (obie proste są malejące) oraz punkty przecięcia z osią Oy.",
      "steps": [
        "Krok 1: Obie proste są malejące (opadają od lewej do prawej), więc ich współczynniki kierunkowe są ujemne: a < 0.",
        "Krok 2: Ponieważ proste są równoległe, mają ten sam współczynnik kierunkowy a = −3/2.",
        "Krok 3: Górna prosta przecina oś Oy powyżej zera (w punkcie (0, 3), czyli b₁ = 3 > 0), a dolna poniżej zera (w punkcie (0, −1), czyli b₂ = −1 < 0), co odpowiada układowi z odpowiedzi C."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2024-p0b-z12": {
    "taskId": "mmap-2024-p0b-z12",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 12",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Funkcja liniowa f(x) = ax + b jest malejąca wtedy i tylko wtedy, gdy jej współczynnik kierunkowy a jest ujemny.",
      "steps": [
        "Krok 1: Odczytujemy współczynnik kierunkowy funkcji f: a = −2k + 3.",
        "Krok 2: Rozwiązujemy warunek a < 0: −2k + 3 < 0 ⇒ 3 < 2k ⇒ k > 3/2.",
        "Krok 3: Zatem k ∈ (3/2, +∞), co odpowiada odpowiedzi B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2024-p0b-z13": {
    "taskId": "mmap-2024-p0b-z13",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 13",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy miejsce zerowe funkcji f, a następnie podstawiamy je do warunku g(x₀) = 0.",
      "steps": [
        "Krok 1: Obliczamy miejsce zerowe funkcji f: 3x + 6 = 0 ⇒ 3x = −6 ⇒ x₀ = −2.",
        "Krok 2: Ponieważ funkcja g ma to samo miejsce zerowe, zachodzi g(−2) = 0.",
        "Krok 3: Podstawiamy: a · (−2) + 7 = 0 ⇒ −2a = −7 ⇒ a = 7/2 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2024-p0b-z14-1": {
    "taskId": "mmap-2024-p0b-z14-1",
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
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 13",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna: [−2, 4].",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi.",
      "Uwaga CKE (dyskalkulia): Jeśli zdający pomyli porządek liczb na osi liczbowej, np. zapisze [4, −2], to otrzymuje 1 punkt."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Odczytujemy z wykresu argumenty, dla których parabola leży na osi Ox lub nad nią (f(x) ≥ 0).",
      "steps": [
        "Krok 1: Z wykresu odczytujemy miejsca zerowe funkcji f: x₁ = −2 oraz x₂ = 4.",
        "Krok 2: Ramiona paraboli są skierowane w dół, więc wartości nieujemne (f(x) ≥ 0) funkcja przyjmuje dla argumentów między miejscami zerowymi wraz z nimi: x ∈ [−2, 4]."
      ],
      "pointsBreakdown": "Zadanie krótkiej odpowiedzi (1 pkt za poprawny przedział [−2, 4])."
    }
  },
  "mmap-2024-p0b-z14-2": {
    "taskId": "mmap-2024-p0b-z14-2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 14",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Odczytujemy z wykresu współrzędne wierzchołka paraboli W = (p, q) oraz punkt przecięcia z osią Oy, aby wyznaczyć postać kanoniczną.",
      "steps": [
        "Krok 1: Z wykresu odczytujemy wierzchołek paraboli W = (1, 9), więc postać kanoniczna to f(x) = a(x − 1)² + 9.",
        "Krok 2: Parabola przecina oś Oy w punkcie (0, 8), więc f(0) = 8 ⇒ a(0 − 1)² + 9 = 8 ⇒ a = −1.",
        "Krok 3: Zatem f(x) = −(x − 1)² + 9, co odpowiada odpowiedzi A."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2024-p0b-z14-3": {
    "taskId": "mmap-2024-p0b-z14-3",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 14",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Korzystamy z symetrii wykresu funkcji kwadratowej względem prostej przechodzącej przez wierzchołek (x = 1).",
      "steps": [
        "Krok 1: Osią symetrii paraboli o wierzchołku (1, 9) jest prosta x = 1, dlatego dla każdego h zachodzi f(1 − h) = f(1 + h).",
        "Krok 2: Argument −4 jest oddalony od osi symetrii x = 1 o 1 − (−4) = 5 jednostek w lewo.",
        "Krok 3: Punkt położony o 5 jednostek w prawo od x = 1 to 1 + 5 = 6, więc f(−4) = f(6) (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2024-p0b-z14-4": {
    "taskId": "mmap-2024-p0b-z14-4",
    "officialAnswer": "1. A | 2. E",
    "subAnswers": {
      "s1": {
        "accepted": [
          "A"
        ],
        "label": "Fragment wykresu funkcji y = g(x) = f(x + 3)",
        "points": 1
      },
      "s2": {
        "accepted": [
          "E"
        ],
        "label": "Fragment wykresu funkcji y = h(x) = f(−x)",
        "points": 1
      }
    },
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 15",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "2 pkt – dwie poprawne odpowiedzi (y = g(x): A, y = h(x): E).",
      "1 pkt – jedna poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wykorzystujemy przekształcenia wykresów funkcji: przesunięcie o wektor [−3, 0] oraz symetrię osiową względem osi Oy.",
      "steps": [
        "Krok 1: Wykres funkcji g(x) = f(x + 3) powstaje przez przesunięcie wykresu funkcji f o 3 jednostki w lewo. Wierzchołek (1, 9) przechodzi na (−2, 9), a miejsca zerowe −2 i 4 na −5 i 1 — jest to rysunek A.",
        "Krok 2: Wykres funkcji h(x) = f(−x) powstaje przez symetrię wykresu funkcji f względem osi Oy. Wierzchołek (1, 9) przechodzi na (−1, 9), miejsca zerowe na −4 i 2, a punkt (0, 8) pozostaje na miejscu — jest to rysunek E."
      ],
      "pointsBreakdown": "1 pkt za każde poprawne dopasowanie (łącznie 0–2 pkt)."
    }
  },
  "mmap-2024-p0b-z15": {
    "taskId": "mmap-2024-p0b-z15",
    "officialAnswer": "PF (s1: P, s2: F)",
    "acceptedValues": [
      "PF"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 15",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (PF).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Obliczamy kolejne początkowe wyrazy ciągu (aₙ) ze wzoru ogólnego aₙ = (−1)ⁿ · (n − 5).",
      "steps": [
        "Krok 1: Obliczamy a₁ = (−1)¹ · (1 − 5) = (−1) · (−4) = 4 oraz a₃ = (−1)³ · (3 − 5) = (−1) · (−2) = 2. Ponieważ 4 = 2 · 2, pierwszy wyraz jest dwa razy większy od trzeciego (P).",
        "Krok 2: Obliczamy drugi wyraz: a₂ = (−1)² · (2 − 5) = 1 · (−3) = −3 < 0 (ponadto a₅ = 0 i wszystkie kolejne wyrazy o indeksach parzystych powyżej 5 są ujemne). Stwierdzenie, że wszystkie wyrazy są dodatnie, jest fałszywe (F)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (PF)."
    }
  },
  "mmap-2024-p0b-z16": {
    "taskId": "mmap-2024-p0b-z16",
    "officialAnswer": "A2",
    "acceptedValues": [
      "A",
      "2"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 16",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A2).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy iloraz q ciągu geometrycznego i trzeci wyraz, aby określić monotoniczność oraz wartość m.",
      "steps": [
        "Krok 1: Iloraz ciągu geometrycznego wynosi q = 6 / 12 = 1/2.",
        "Krok 2: Trzeci wyraz wynosi 6 · 1/2 = 3. Kolejne wyrazy to (12, 6, 3), więc ciąg jest malejący (odpowiedź A).",
        "Krok 3: Przyrównujemy trzeci wyraz do 2m − 1: 2m − 1 = 3 ⇒ 2m = 4 ⇒ m = 2 (odpowiedź 2)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za poprawne wskazanie obu części (A oraz 2)."
    }
  },
  "mmap-2024-p0b-z17": {
    "taskId": "mmap-2024-p0b-z17",
    "officialAnswer": "r = −2",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 16–19",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i obliczenie różnicy ciągu: r = −2.",
      "1 pkt – zapisanie układu równań pozwalającego obliczyć r (np. −1 = a₁ + 2r oraz −165 = (2a₁ + 14r)/2 · 15) ALBO równania z jedną niewiadomą r ALBO obliczenie a₈ = −11 ALBO wypisanie 15 początkowych wyrazów (albo zapisanie samego r = −2).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. mylenie z ciągiem geometrycznym lub błędne przyjęcie a₁₅ = −165), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 17 zasad oceniania).",
      "steps": [
        "Krok 1: Korzystamy ze wzorów na n-ty wyraz i sumę n początkowych wyrazów ciągu arytmetycznego: −1 = a₁ + 2r oraz −165 = ((2a₁ + 14r) / 2) · 15.",
        "Krok 2: Dzielimy drugie równanie przez 15 i upraszczamy: −11 = a₁ + 7r.",
        "Krok 3: Odejmujemy stronami pierwsze równanie od drugiego (lub odwrotnie): −1 − (−11) = (a₁ + 2r) − (a₁ + 7r) ⇒ 10 = −5r.",
        "Krok 4: Stąd r = −2. Różnica ciągu jest równa (−2)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga ręcznej oceny zapisu obliczeń."
    }
  },
  "mmap-2024-p0b-z18": {
    "taskId": "mmap-2024-p0b-z18",
    "officialAnswer": "CF",
    "acceptedValues": [
      "C",
      "F"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 20",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "2 pkt – wybranie dwóch odpowiedzi, z których obie są poprawne (C oraz F).",
      "1 pkt – wybranie jednej lub dwóch odpowiedzi, z których jedna jest poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Określamy znaki sin α i cos α w drugiej ćwiartce oraz korzystamy ze wzoru tg α = sin α / cos α.",
      "steps": [
        "Krok 1: Ponieważ 90° < α < 180° (II ćwiartka), zachodzi sin α > 0 oraz cos α < 0 (więc odpowiedzi A i B są fałszywe).",
        "Krok 2: Iloczyn liczby dodatniej (sin α) i ujemnej (cos α) jest ujemny: sin α · cos α < 0 (odpowiedź C).",
        "Krok 3: Ze wzoru tg α = sin α / cos α oraz warunku tg α = −3 otrzymujemy sin α / cos α = −3 ⇒ sin α = −3 cos α (odpowiedź F)."
      ],
      "pointsBreakdown": "2 pkt za obie poprawne odpowiedzi (C, F), 1 pkt za jedną poprawną."
    }
  },
  "mmap-2024-p0b-z19": {
    "taskId": "mmap-2024-p0b-z19",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 20",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyłączamy sin 20° przed nawias i korzystamy z jedynki trygonometrycznej sin² α + cos² α = 1.",
      "steps": [
        "Krok 1: Wyłączamy wspólny czynnik sin 20° przed nawias: sin³ 20° + cos² 20° · sin 20° = sin 20° · (sin² 20° + cos² 20°).",
        "Krok 2: Z jedynki trygonometrycznej sin² 20° + cos² 20° = 1.",
        "Krok 3: Zatem wyrażenie jest równe sin 20° · 1 = sin 20° (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2024-p0b-z20": {
    "taskId": "mmap-2024-p0b-z20",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 21",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Stosujemy twierdzenie o dwusiecznej kąta wewnętrznego w trójkącie KLM.",
      "steps": [
        "Krok 1: Dwusieczna kąta KML dzieli przeciwległy bok KL na odcinki proporcjonalne do przyległych boków trójkąta: |KM| / |LM| = |KN| / |NL|.",
        "Krok 2: Podstawiamy oznaczenia długości odcinków: a / b = c / d.",
        "Krok 3: Po wymnożeniu na krzyż otrzymujemy a · d = b · c, co odpowiada odpowiedzi B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2024-p0b-z21": {
    "taskId": "mmap-2024-p0b-z21",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 21",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Obliczamy pole równoległoboku ze wzoru P = a · b · sin α.",
      "steps": [
        "Krok 1: Podstawiamy boki a = 3, b = 4 oraz kąt między nimi α = 120°: P = 3 · 4 · sin 120°.",
        "Krok 2: Ponieważ sin 120° = sin(180° − 60°) = sin 60° = √3 / 2, mamy P = 12 · (√3 / 2) = 6√3.",
        "Krok 3: Prawidłowa jest odpowiedź B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2024-p0b-z22": {
    "taskId": "mmap-2024-p0b-z22",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 22",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy kąt środkowy ASB oparty na łuku AB, a następnie obliczamy kąt przy podstawie trójkąta równoramiennego ABS.",
      "steps": [
        "Krok 1: Kąt wpisany ACB i kąt środkowy ASB są oparte na tym samym łuku AB, więc |∡ASB| = 2 · |∡ACB| = 2 · 42° = 84°.",
        "Krok 2: Odcinki SA i SB są promieniami okręgu (|SA| = |SB|), więc trójkąt ABS jest równoramienny i |∡BAS| = |∡ABS|.",
        "Krok 3: Stąd |∡BAS| = (180° − 84°) / 2 = 96° / 2 = 48°, co odpowiada odpowiedzi D."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2024-p0b-z23": {
    "taskId": "mmap-2024-p0b-z23",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 22",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Dwie proste w postaci kierunkowej są prostopadłe wtedy i tylko wtedy, gdy iloczyn ich współczynników kierunkowych wynosi −1.",
      "steps": [
        "Krok 1: Odczytujemy współczynniki kierunkowe obu prostych: a_k = m + 1 oraz a_l = −2.",
        "Krok 2: Z warunku prostopadłości a_k · a_l = −1 mamy (m + 1) · (−2) = −1.",
        "Krok 3: Dzielimy przez (−2): m + 1 = 1/2 ⇒ m = −1/2 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2024-p0b-z24": {
    "taskId": "mmap-2024-p0b-z24",
    "officialAnswer": "|BC| = √52 = 2√13",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 23–24",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i obliczenie długości boku BC: |BC| = √52 (lub 2√13).",
      "1 pkt – zapisanie współrzędnych punktu C = (14, 8) ALBO współrzędnych punktu D = (2, 12) ALBO środka S = (4, 4) boku AB wraz z równością |BC| = 2|PS| ALBO zapisanie odpowiedniej zależności wektorowej/trygonometrycznej.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 24 zasad oceniania).",
      "steps": [
        "Krok 1: Przekątne równoległoboku dzielą się na połowy, więc punkt P = (6, 7) jest środkiem przekątnej AC.",
        "Krok 2: Ze wzoru na współrzędne środka odcinka otrzymujemy (−2 + x_C) / 2 = 6 oraz (6 + y_C) / 2 = 7, skąd x_C = 14 oraz y_C = 8, czyli C = (14, 8).",
        "Krok 3: Obliczamy długość odcinka BC: |BC| = √((14 − 10)² + (8 − 2)²) = √(4² + 6²) = √(16 + 36) = √52 = 2√13."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga ręcznej oceny zapisu obliczeń."
    }
  },
  "mmap-2024-p0b-z25-1": {
    "taskId": "mmap-2024-p0b-z25-1",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 25",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Z pola podstawy sześciokąta foremnego wyznaczamy długość jego krawędzi a, a następnie pole prostokątnej ściany bocznej.",
      "steps": [
        "Krok 1: Podstawa składa się z sześciu przystających trójkątów równobocznych o boku a, więc P_p = 6 · (a²√3 / 4) = (3a²√3) / 2.",
        "Krok 2: Przyrównujemy do 15√3: (3a²√3) / 2 = 15√3 ⇒ 3a² = 30 ⇒ a² = 10 ⇒ a = √10.",
        "Krok 3: Ściana boczna jest prostokątem o wymiarach a oraz H = 6, więc jej pole wynosi a · H = √10 · 6 = 6√10 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2024-p0b-z25-2": {
    "taskId": "mmap-2024-p0b-z25-2",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 25",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Kąt między przekątną bryły a płaszczyzną podstawy to kąt między tą przekątną a jej rzutem prostokątnym na podstawę (najdłuższą przekątną sześciokąta).",
      "steps": [
        "Krok 1: Najdłuższa przekątna graniastosłupa prawidłowego sześciokątnego łączy przeciwległe wierzchołki górnej i dolnej podstawy (w rzucie na podstawę daje najdłuższą przekątną sześciokąta foremnego).",
        "Krok 2: Na rysunku B zaznaczono kąt przy krótszej przekątnej, na C kąt między przekątną a krawędzią boczną, a na A kąt z niewłaściwą przekątną podstawy.",
        "Krok 3: Jedynie na rysunku D zaznaczono kąt między najdłuższą przekątną graniastosłupa a jej rzutem prostokątnym na płaszczyznę podstawy (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2024-p0b-z26": {
    "taskId": "mmap-2024-p0b-z26",
    "officialAnswer": "4",
    "acceptedValues": [
      "4",
      "4,0",
      "4.0"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 26",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (4).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Stosunek objętości brył podobnych jest równy sześcianowi skali podobieństwa k³, a stosunek pól powierzchni całkowitych wynosi k².",
      "steps": [
        "Krok 1: Obliczamy stosunek objętości ostrosłupa F₂ do ostrosłupa F₁: V₂ / V₁ = 512 / 64 = 8.",
        "Krok 2: Ponieważ k³ = 8, skala podobieństwa ostrosłupa F₂ do F₁ wynosi k = ³√8 = 2.",
        "Krok 3: Stosunek pola powierzchni całkowitej F₂ do F₁ jest równy k² = 2² = 4."
      ],
      "pointsBreakdown": "Zadanie krótkiej odpowiedzi liczbowej (1 pkt za wpisanie 4)."
    }
  },
  "mmap-2024-p0b-z27": {
    "taskId": "mmap-2024-p0b-z27",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 26",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zliczamy permutacje zbioru 4 różnych cyfr za pomocą reguły mnożenia.",
      "steps": [
        "Krok 1: Pierwszą cyfrę kodu wybieramy spośród 4 dostępnych cyfr {1, 3, 6, 8} na 4 sposoby.",
        "Krok 2: Ponieważ cyfry nie mogą się powtarzać, kolejne pozycje uzupełniamy odpowiednio na 3, 2 oraz 1 sposób.",
        "Krok 3: Łączna liczba kodów to 4! = 4 · 3 · 2 · 1 = 24 (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2024-p0b-z28": {
    "taskId": "mmap-2024-p0b-z28",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 27",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Obliczamy sumę a + b + c ze średniej trzech liczb, a następnie dzielimy sumę sześciu liczb przez 6.",
      "steps": [
        "Krok 1: Z definicji średniej arytmetycznej: (a + b + c) / 3 = 9 ⇒ a + b + c = 27.",
        "Krok 2: Suma sześciu liczb wynosi a + a + b + b + c + c = 2(a + b + c) = 2 · 27 = 54.",
        "Krok 3: Średnia tych sześciu liczb wynosi 54 / 6 = 9 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2024-p0b-z29": {
    "taskId": "mmap-2024-p0b-z29",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 27",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Odczytujemy liczebności z diagramu słupkowego, sumujemy liczbę uczniów i wyznaczamy medianę parzystej liczby danych.",
      "steps": [
        "Krok 1: Odczytujemy z diagramu liczby uczniów dla ocen 1–6: ocena 1 (2), ocena 2 (7), ocena 3 (4), ocena 4 (3), ocena 5 (6), ocena 6 (4).",
        "Krok 2: Łączna liczba uczniów wynosi 2 + 7 + 4 + 3 + 6 + 4 = 26 (liczba parzysta), więc mediana jest średnią arytmetyczną 13. i 14. oceny w uporządkowanym ciągu.",
        "Krok 3: Kolejno: pozycje 1–2 to ocena 1; pozycje 3–9 to ocena 2; pozycje 10–13 to ocena 3 (zatem 13. ocena to 3); pozycje 14–16 to ocena 4 (zatem 14. ocena to 4).",
        "Krok 4: Mediana wynosi (3 + 4) / 2 = 3,5 (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2024-p0b-z30": {
    "taskId": "mmap-2024-p0b-z30",
    "officialAnswer": "P(A) = 13/25",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 28–30",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody obliczenia prawdopodobieństwa zdarzenia A i uzyskanie poprawnego wyniku: P(A) = 13/25.",
      "1 pkt – wypisanie wszystkich zdarzeń elementarnych lub podanie |Ω| = 5 · 5 (albo sporządzenie tabeli 25-polowej / pełnego drzewa) ALBO wypisanie/zaznaczenie wszystkich 13 zdarzeń sprzyjających bez błędnych par ALBO podanie |A| = 13 ALBO podanie P(ω) = 1/25 ALBO zapisanie samego wyniku P(A) = 13/25.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. losowanie bez zwracania lub podanie samych liczb 13, 25 bez wyjaśnienia znaczenia), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 29 zasad oceniania).",
      "steps": [
        "Krok 1: Zdarzeniami elementarnymi są wszystkie uporządkowane pary liczb (x, y), gdzie x, y ∈ {5, 6, 7, 8, 9}. Z reguły mnożenia moc zbioru Ω wynosi |Ω| = 5 · 5 = 25.",
        "Krok 2: Suma dwóch liczb całkowitych jest parzysta wtedy i tylko wtedy, gdy obie liczby są parzyste ({6, 8} — 2 możliwości) albo obie są nieparzyste ({5, 7, 9} — 3 możliwości).",
        "Krok 3: Z reguły mnożenia i dodawania liczba zdarzeń sprzyjających zdarzeniu A wynosi |A| = 3 · 3 + 2 · 2 = 9 + 4 = 13.",
        "Krok 4: Prawdopodobieństwo zdarzenia A jest równe P(A) = |A| / |Ω| = 13/25."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga ręcznej oceny zapisu obliczeń."
    }
  },
  "mmap-2024-p0b-z31": {
    "taskId": "mmap-2024-p0b-z31",
    "officialAnswer": "x = 4,5 m oraz y = 3 m",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2024, Wersja B), str. 30–38",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf",
    "criteria": [
      "4 pkt – poprawna metoda obliczenia obu wymiarów prostokąta oraz podanie poprawnego wyniku: x = 4,5 m oraz y = 3 m.",
      "3 pkt – zapisanie poprawnego wzoru na sumę pól trzech prostokątów (lub pole jednego prostokąta) w zależności od jednej zmiennej oraz obliczenie argumentu dającego wartość największą (x = 4,5 m lub y = 3 m).",
      "2 pkt – zapisanie poprawnego wzoru na sumę pól trzech prostokątów (lub pole jednego prostokąta) w zależności od jednej zmiennej, np. P(x) = 3x(6 − 2/3 x) = −2x² + 18x.",
      "1 pkt – zapisanie poprawnego związku między wymiarami jednego wybiegu a całkowitą długością siatki, np. 4x + 6y = 36.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. podstawianie wybranych par liczb bez funkcji), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 33 zasad oceniania).",
      "steps": [
        "Krok 1: Z rysunku odczytujemy, że ogrodzenie składa się z 4 odcinków długości x oraz 6 odcinków długości y, więc 4x + 6y = 36, skąd y = 6 − (2/3)x (przy warunkach x > 0 i y > 0).",
        "Krok 2: Suma pól podstaw trzech wybiegów to P = 3xy. Po podstawieniu y otrzymujemy funkcję jednej zmiennej: P(x) = 3x(6 − (2/3)x) = −2x² + 18x.",
        "Krok 3: Wyznaczamy dziedzinę funkcji P: z warunków x > 0 oraz 6 − (2/3)x > 0 (czyli x < 9) otrzymujemy x ∈ (0, 9).",
        "Krok 4: Wykresem funkcji P jest fragment paraboli skierowanej ramionami do dołu. Pierwsza współrzędna wierzchołka wynosi p = −18 / (2 · (−2)) = 4,5 ∈ (0, 9), więc funkcja P osiąga wartość największą dla x = 4,5 m.",
        "Krok 5: Obliczamy drugi wymiar: y = 6 − (2/3) · 4,5 = 6 − 3 = 3 m. Suma pól jest największa dla x = 4,5 m oraz y = 3 m."
      ],
      "pointsBreakdown": "Zadanie otwarte optymalizacyjne (0–4 pkt) — wymaga ręcznej oceny zapisu obliczeń i dziedziny."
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
