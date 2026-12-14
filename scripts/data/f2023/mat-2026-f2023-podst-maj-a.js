(function (global) {
  'use strict';

  // Zweryfikowany arkusz: mat-2026-f2023-podst-maj-a
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mmap-2026-p0a-z1",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "1",
    "orderIndex": 1,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba √(25/8) · √2 + 2⁻¹ jest równa",
    "options": [
      {
        "key": "A",
        "label": "1"
      },
      {
        "key": "B",
        "label": "2"
      },
      {
        "key": "C",
        "label": "3"
      },
      {
        "key": "D",
        "label": "4"
      }
    ],
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z2",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "2",
    "orderIndex": 2,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Klient wpłacił do banku 10 000 zł na lokatę dwuletnią. Po każdym rocznym okresie oszczędzania bank dolicza odsetki w wysokości 6% od kwoty bieżącego kapitału znajdującego się na lokacie – zgodnie z procentem składanym. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Po dwóch latach oszczędzania łączna wartość doliczonych odsetek na tej lokacie (bez uwzględniania podatków) jest równa",
    "options": [
      {
        "key": "A",
        "label": "1200 zł"
      },
      {
        "key": "B",
        "label": "1236 zł"
      },
      {
        "key": "C",
        "label": "1836 zł"
      },
      {
        "key": "D",
        "label": "3600 zł"
      }
    ],
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z3",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "3",
    "orderIndex": 3,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba √(5√5) jest równa",
    "options": [
      {
        "key": "A",
        "label": "5^(1/4)"
      },
      {
        "key": "B",
        "label": "5^(1/2)"
      },
      {
        "key": "C",
        "label": "5^(3/4)"
      },
      {
        "key": "D",
        "label": "5"
      }
    ],
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z4",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "4",
    "orderIndex": 4,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba log₈ 4 − log₈ 32 jest równa",
    "options": [
      {
        "key": "A",
        "label": "(−2)"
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
        "label": "2"
      }
    ],
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z5",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "5",
    "orderIndex": 5,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "4¹² · 5²⁴",
    "statements": [
      {
        "id": "s1",
        "text": "Liczba naturalna 4¹² · 5²⁴ jest podzielna przez 20."
      },
      {
        "id": "s2",
        "text": "Liczba naturalna 4¹² · 5²⁴ jest w zapisie dziesiętnym liczbą 25-cyfrową."
      }
    ],
    "pdfPage": 6,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z6",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "6",
    "orderIndex": 6,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Wartość wyrażenia x² + 10x + 25 dla x = √2 − 5 jest równa",
    "options": [
      {
        "key": "A",
        "label": "2"
      },
      {
        "key": "B",
        "label": "√2"
      },
      {
        "key": "C",
        "label": "2 − 20√2"
      },
      {
        "key": "D",
        "label": "62 − 10√2"
      }
    ],
    "pdfPage": 6,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z7",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "7",
    "orderIndex": 7,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Wykaż, że dla każdej liczby całkowitej n liczba 7n² + 21n jest podzielna przez 14.",
    "mathExpression": "7n² + 21n",
    "placeholder": "Zapisz przekształcenia algebraiczne, rozpatrz przypadki lub podzielność przez 7 i 2 oraz sformułuj wniosek...",
    "pdfPage": 7,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z8",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "8",
    "orderIndex": 8,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dane jest równanie 3(x + 3)(x − m)(2x + 4) = 0, gdzie x jest niewiadomą, natomiast m jest pewną liczbą rzeczywistą. Suma wszystkich rozwiązań tego równania jest równa 0. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "3(x + 3)(x − m)(2x + 4) = 0  —  liczba m jest równa",
    "options": [
      {
        "key": "A",
        "label": "(−7)"
      },
      {
        "key": "B",
        "label": "2"
      },
      {
        "key": "C",
        "label": "5"
      },
      {
        "key": "D",
        "label": "7"
      }
    ],
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z9",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "9",
    "orderIndex": 9,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Rozwiązaniem równania (x + 2) / (3x − 1) = 2 / 5 jest liczba",
    "options": [
      {
        "key": "A",
        "label": "1/3"
      },
      {
        "key": "B",
        "label": "8/11"
      },
      {
        "key": "C",
        "label": "3"
      },
      {
        "key": "D",
        "label": "12"
      }
    ],
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z10",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "10",
    "orderIndex": 10,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Rozwiąż nierówność. Zapisz obliczenia.",
    "mathExpression": "3x² + 4x ≥ 6x + 8",
    "placeholder": "Przekształć nierówność do postaci ogólnej, wyznacz miejsca zerowe trójmianu i podaj zbiór rozwiązań...",
    "pdfPage": 9,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z11",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "11",
    "orderIndex": 11,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Na przedstawienie w pewnym teatrze sprzedawano bilety według poniższego cennika. Na to przedstawienie sprzedano łącznie 200 biletów. Po opłaceniu kosztów związanych z organizacją przedstawienia w wysokości 25% wpływów ze sprzedaży biletów organizatorom pozostało 4665 zł. Oblicz liczbę biletów ulgowych sprzedanych na to przedstawienie. Zapisz obliczenia.",
    "mathExpression": "Łącznie 200 biletów;  0,75 · wpływy = 4665 zł",
    "tableData": {
      "headers": [
        "Rodzaj biletu",
        "Cena w złotych"
      ],
      "rows": [
        [
          "Normalny",
          "35"
        ],
        [
          "Ulgowy",
          "25"
        ]
      ]
    },
    "placeholder": "Zapisz układ równań lub równanie z jedną niewiadomą, obliczenia oraz odpowiedź końcową...",
    "pdfPage": 10,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0a-z12-1",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "12.1",
    "orderIndex": 12,
    "type": "numeric",
    "maxPoints": 2,
    "prompt": "Funkcja f jest określona następująco: f(x) = x + 2 dla x ∈ [−4, 2] oraz f(x) = −x + 5 dla x ∈ (2, 5). Wykres funkcji y = f(x) przedstawiono w kartezjańskim układzie współrzędnych (x, y) na rysunku poniżej. Uzupełnij zdania. Wpisz odpowiednie liczby w wykropkowanych miejscach, aby zdania były prawdziwe.",
    "mathExpression": "f(x) = x + 2 dla x ∈ [−4, 2];  f(x) = −x + 5 dla x ∈ (2, 5)",
    "figureSvg": "<svg viewBox=\"0 0 280 280\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji przedziałami: odcinek od zamalowanego punktu (-4, -2) do zamalowanego punktu (2, 4) oraz odcinek od otwartego punktu (2, 3) do otwartego punktu (5, 0)\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"30\" x2=\"250\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"52\" x2=\"250\" y2=\"52\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"74\" x2=\"250\" y2=\"74\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"96\" x2=\"250\" y2=\"96\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"118\" x2=\"250\" y2=\"118\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"162\" x2=\"250\" y2=\"162\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"184\" x2=\"250\" y2=\"184\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"206\" x2=\"250\" y2=\"206\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"228\" x2=\"250\" y2=\"228\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"250\" x2=\"250\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"20\" y1=\"140\" x2=\"266\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"268,140 261,136.5 261,143.5\" fill=\"currentColor\"/><line x1=\"140\" y1=\"260\" x2=\"140\" y2=\"14\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,12 136.5,19 143.5,19\" fill=\"currentColor\"/><line x1=\"52\" y1=\"184\" x2=\"184\" y2=\"52\" stroke=\"currentColor\" stroke-width=\"2.2\"/><line x1=\"184\" y1=\"74\" x2=\"250\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"2.2\"/><circle cx=\"52\" cy=\"184\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"184\" cy=\"52\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"184\" cy=\"74\" r=\"3.5\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"250\" cy=\"140\" r=\"3.5\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"30\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−5</text><text x=\"52\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−4</text><text x=\"74\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−3</text><text x=\"96\" y=\"155\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−2</text><text x=\"118\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−1</text><text x=\"132\" y=\"152\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"162\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"184\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"206\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"228\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"250\" y=\"156\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">5</text><text x=\"132\" y=\"33\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">5</text><text x=\"132\" y=\"55\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">4</text><text x=\"132\" y=\"77\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"132\" y=\"99\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"132\" y=\"121\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"132\" y=\"165\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−1</text><text x=\"132\" y=\"187\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−2</text><text x=\"132\" y=\"209\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−3</text><text x=\"132\" y=\"231\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−4</text><text x=\"132\" y=\"253\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−5</text><text x=\"265\" y=\"154\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"128\" y=\"18\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"72\" y=\"84\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "subItems": [
      {
        "id": "n1",
        "label": "1. Rozwiązaniem równania f(x) = 3 jest liczba:",
        "placeholder": "Wpisz liczbę..."
      },
      {
        "id": "n2",
        "label": "2. Największa wartość funkcji f w przedziale [2, 3] jest równa:",
        "placeholder": "Wpisz liczbę..."
      }
    ],
    "pdfPage": 12,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0a-z12-2",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "12.2",
    "orderIndex": 13,
    "type": "text",
    "maxPoints": 2,
    "prompt": "Funkcja f jest określona następująco: f(x) = x + 2 dla x ∈ [−4, 2] oraz f(x) = −x + 5 dla x ∈ (2, 5). Wykres funkcji y = f(x) przedstawiono w kartezjańskim układzie współrzędnych (x, y) na rysunku poniżej. Uzupełnij zdania. Wpisz odpowiednie przedziały w wykropkowanych miejscach, aby zdania były prawdziwe.",
    "mathExpression": "f(x) = x + 2 dla x ∈ [−4, 2];  f(x) = −x + 5 dla x ∈ (2, 5)",
    "figureSvg": "<svg viewBox=\"0 0 280 280\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji przedziałami: odcinek od zamalowanego punktu (-4, -2) do zamalowanego punktu (2, 4) oraz odcinek od otwartego punktu (2, 3) do otwartego punktu (5, 0)\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"30\" x2=\"250\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"52\" x2=\"250\" y2=\"52\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"74\" x2=\"250\" y2=\"74\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"96\" x2=\"250\" y2=\"96\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"118\" x2=\"250\" y2=\"118\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"162\" x2=\"250\" y2=\"162\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"184\" x2=\"250\" y2=\"184\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"206\" x2=\"250\" y2=\"206\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"228\" x2=\"250\" y2=\"228\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"250\" x2=\"250\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"20\" y1=\"140\" x2=\"266\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"268,140 261,136.5 261,143.5\" fill=\"currentColor\"/><line x1=\"140\" y1=\"260\" x2=\"140\" y2=\"14\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,12 136.5,19 143.5,19\" fill=\"currentColor\"/><line x1=\"52\" y1=\"184\" x2=\"184\" y2=\"52\" stroke=\"currentColor\" stroke-width=\"2.2\"/><line x1=\"184\" y1=\"74\" x2=\"250\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"2.2\"/><circle cx=\"52\" cy=\"184\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"184\" cy=\"52\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"184\" cy=\"74\" r=\"3.5\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"250\" cy=\"140\" r=\"3.5\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"30\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−5</text><text x=\"52\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−4</text><text x=\"74\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−3</text><text x=\"96\" y=\"155\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−2</text><text x=\"118\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−1</text><text x=\"132\" y=\"152\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"162\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"184\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"206\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"228\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"250\" y=\"156\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">5</text><text x=\"132\" y=\"33\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">5</text><text x=\"132\" y=\"55\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">4</text><text x=\"132\" y=\"77\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"132\" y=\"99\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"132\" y=\"121\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"132\" y=\"165\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−1</text><text x=\"132\" y=\"187\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−2</text><text x=\"132\" y=\"209\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−3</text><text x=\"132\" y=\"231\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−4</text><text x=\"132\" y=\"253\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−5</text><text x=\"265\" y=\"154\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"128\" y=\"18\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"72\" y=\"84\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "subItems": [
      {
        "id": "s1",
        "label": "1. Zbiorem wartości funkcji f jest przedział:",
        "placeholder": "Wpisz przedział..."
      },
      {
        "id": "s2",
        "label": "2. Zbiorem wszystkich argumentów, dla których funkcja f przyjmuje wartości większe od 1, jest przedział:",
        "placeholder": "Wpisz przedział..."
      }
    ],
    "pdfPage": 13,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0a-z13-1",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "13.1",
    "orderIndex": 14,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Funkcja liniowa f jest określona wzorem f(x) = ax + b, gdzie a i b są pewnymi liczbami rzeczywistymi. W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment wykresu funkcji f. Każdy z punktów przecięcia wykresu funkcji f z osiami układu współrzędnych ma obie współrzędne całkowite. Wykres funkcji f jest nachylony do osi Ox układu współrzędnych pod kątem o mierze α (zobacz rysunek). Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "f(x) = ax + b",
    "figureSvg": "<svg viewBox=\"0 0 280 280\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji liniowej f przecinający osie w punktach (-2, 0) i (0, -3) oraz kąt nachylenia alfa do dodatniego zwrotu osi Ox\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"30\" x2=\"250\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"52\" x2=\"250\" y2=\"52\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"74\" x2=\"250\" y2=\"74\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"96\" x2=\"250\" y2=\"96\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"118\" x2=\"250\" y2=\"118\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"162\" x2=\"250\" y2=\"162\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"184\" x2=\"250\" y2=\"184\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"206\" x2=\"250\" y2=\"206\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"228\" x2=\"250\" y2=\"228\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"250\" x2=\"250\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"20\" y1=\"140\" x2=\"266\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"268,140 261,136.5 261,143.5\" fill=\"currentColor\"/><line x1=\"140\" y1=\"260\" x2=\"140\" y2=\"14\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,12 136.5,19 143.5,19\" fill=\"currentColor\"/><path d=\"M 96,140 L 124,140 A 28,28 0 0 0 80.5,116.7 Z\" fill=\"currentColor\" fill-opacity=\"0.18\"/><path d=\"M 124,140 A 28,28 0 0 0 80.5,116.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"30\" y1=\"41\" x2=\"172\" y2=\"254\" stroke=\"currentColor\" stroke-width=\"2.2\"/><text x=\"104\" y=\"128\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">α</text><text x=\"30\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−5</text><text x=\"52\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−4</text><text x=\"74\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−3</text><text x=\"96\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−2</text><text x=\"118\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−1</text><text x=\"132\" y=\"152\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"162\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"184\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"206\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"228\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"250\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">5</text><text x=\"132\" y=\"33\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">5</text><text x=\"132\" y=\"55\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">4</text><text x=\"132\" y=\"77\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"132\" y=\"99\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"132\" y=\"121\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"132\" y=\"165\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−1</text><text x=\"132\" y=\"187\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−2</text><text x=\"132\" y=\"209\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−3</text><text x=\"132\" y=\"231\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−4</text><text x=\"132\" y=\"253\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−5</text><text x=\"265\" y=\"154\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"128\" y=\"18\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"58\" y=\"48\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "statements": [
      {
        "id": "s1",
        "text": "Współczynnik a we wzorze funkcji f jest liczbą dodatnią."
      },
      {
        "id": "s2",
        "text": "Współczynnik b we wzorze funkcji f jest liczbą dodatnią."
      }
    ],
    "pdfPage": 14,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0a-z13-2",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "13.2",
    "orderIndex": 15,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Funkcja liniowa f jest określona wzorem f(x) = ax + b, gdzie a i b są pewnymi liczbami rzeczywistymi. W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment wykresu funkcji f, której wykres przecina osie układu w punktach o współrzędnych całkowitych (−2, 0) oraz (0, −3) i jest nachylony do osi Ox pod kątem o mierze α (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Tangens kąta o mierze α jest równy",
    "figureSvg": "<svg viewBox=\"0 0 280 280\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji liniowej f przecinający osie w punktach (-2, 0) i (0, -3) oraz kąt nachylenia alfa do dodatniego zwrotu osi Ox\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"30\" x2=\"250\" y2=\"30\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"52\" x2=\"250\" y2=\"52\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"74\" x2=\"250\" y2=\"74\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"96\" x2=\"250\" y2=\"96\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"118\" x2=\"250\" y2=\"118\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"162\" x2=\"250\" y2=\"162\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"184\" x2=\"250\" y2=\"184\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"206\" x2=\"250\" y2=\"206\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"228\" x2=\"250\" y2=\"228\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"30\" y1=\"250\" x2=\"250\" y2=\"250\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"1\"/><line x1=\"20\" y1=\"140\" x2=\"266\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"268,140 261,136.5 261,143.5\" fill=\"currentColor\"/><line x1=\"140\" y1=\"260\" x2=\"140\" y2=\"14\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,12 136.5,19 143.5,19\" fill=\"currentColor\"/><path d=\"M 96,140 L 124,140 A 28,28 0 0 0 80.5,116.7 Z\" fill=\"currentColor\" fill-opacity=\"0.18\"/><path d=\"M 124,140 A 28,28 0 0 0 80.5,116.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><line x1=\"30\" y1=\"41\" x2=\"172\" y2=\"254\" stroke=\"currentColor\" stroke-width=\"2.2\"/><text x=\"104\" y=\"128\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">α</text><text x=\"30\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−5</text><text x=\"52\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−4</text><text x=\"74\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−3</text><text x=\"96\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−2</text><text x=\"118\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">−1</text><text x=\"132\" y=\"152\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"162\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"184\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"206\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"228\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"250\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">5</text><text x=\"132\" y=\"33\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">5</text><text x=\"132\" y=\"55\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">4</text><text x=\"132\" y=\"77\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"132\" y=\"99\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"132\" y=\"121\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"132\" y=\"165\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−1</text><text x=\"132\" y=\"187\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−2</text><text x=\"132\" y=\"209\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−3</text><text x=\"132\" y=\"231\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−4</text><text x=\"132\" y=\"253\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">−5</text><text x=\"265\" y=\"154\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"128\" y=\"18\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"58\" y=\"48\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "(−3/2)"
      },
      {
        "key": "B",
        "label": "(−2/3)"
      },
      {
        "key": "C",
        "label": "2/3"
      },
      {
        "key": "D",
        "label": "3/2"
      }
    ],
    "pdfPage": 15,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0a-z14",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "14",
    "orderIndex": 16,
    "type": "open",
    "maxPoints": 4,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) wykresem funkcji kwadratowej f jest parabola o wierzchołku w punkcie W = (3, −2). Funkcja kwadratowa g jest określona za pomocą funkcji f wzorem g(x) = f(x + 1). Jednym z miejsc zerowych funkcji g jest liczba 0. Wyznacz wzór funkcji f w postaci ogólnej. Zapisz obliczenia.",
    "mathExpression": "W = (3, −2),  g(x) = f(x + 1),  g(0) = 0",
    "placeholder": "Zapisz postać kanoniczną f(x) = a(x − 3)² − 2, wyznacz a z warunku g(0) = 0 i przekształć do postaci ogólnej...",
    "pdfPage": 16,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z15",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "15",
    "orderIndex": 17,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Ciąg (aₙ) jest określony wzorem aₙ = 3n + 5 dla każdej liczby naturalnej n ≥ 1. Trzywyrazowy ciąg (a₁, a₉, aₖ) jest geometryczny. Oblicz k. Zapisz obliczenia.",
    "mathExpression": "aₙ = 3n + 5,  (a₁, a₉, aₖ) — ciąg geometryczny",
    "placeholder": "Oblicz a₁ i a₉, zapisz zależność między wyrazami ciągu geometrycznego i wyznacz k...",
    "pdfPage": 18,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z16",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "16",
    "orderIndex": 18,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Ciąg arytmetyczny (aₙ) jest określony dla każdej liczby naturalnej n ≥ 1. W tym ciągu a₁ = 1 oraz a₅ = 17. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Dziewiąty wyraz ciągu (aₙ) jest równy",
    "options": [
      {
        "key": "A",
        "label": "29"
      },
      {
        "key": "B",
        "label": "33"
      },
      {
        "key": "C",
        "label": "34"
      },
      {
        "key": "D",
        "label": "37"
      }
    ],
    "pdfPage": 19,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z17",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "17",
    "orderIndex": 19,
    "type": "numeric",
    "maxPoints": 1,
    "prompt": "Ciąg geometryczny (aₙ) jest określony dla każdej liczby naturalnej n ≥ 1. Wyrazy trzeci i szósty tego ciągu spełniają warunek a₃ · a₆ = 18. Uzupełnij zdanie. Wpisz odpowiednią liczbę w wykropkowanym miejscu, aby zdanie było prawdziwe.",
    "mathExpression": "Iloczyn a₂ · a₇ jest równy ……… .",
    "placeholder": "Wpisz liczbę...",
    "pdfPage": 19,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z18",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "18",
    "orderIndex": 20,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest trójkąt prostokątny ABC, w którym bok AC jest przeciwprostokątną oraz |BC| = 2 i |AC| = 2√10. Oznaczmy kąt BCA przez γ (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Sinus kąta γ jest równy",
    "figureSvg": "<svg viewBox=\"0 0 300 155\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Trójkąt prostokątny ABC z kątem prostym przy wierzchołku B, przyprostokątną BC = 2, przeciwprostokątną AC = 2 pierwiastki z 10 i kątem gamma przy wierzchołku C\"><path d=\"M 245,55 L 220.3,63.2 A 26,26 0 0 0 245,81 Z\" fill=\"currentColor\" fill-opacity=\"0.18\"/><path d=\"M 220.3,63.2 A 26,26 0 0 0 245,81\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"35,125 245,125 245,55\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M 231,125 L 231,111 L 245,111\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"238\" cy=\"118\" r=\"1.5\" fill=\"currentColor\"/><text x=\"24\" y=\"135\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"249\" y=\"135\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"248\" y=\"47\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"254\" y=\"95\" font-size=\"12\" fill=\"currentColor\">2</text><text x=\"122\" y=\"80\" font-size=\"12\" fill=\"currentColor\">2√10</text><text x=\"231\" y=\"75\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">γ</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "1 / √10"
      },
      {
        "key": "B",
        "label": "1/3"
      },
      {
        "key": "C",
        "label": "3 / √10"
      },
      {
        "key": "D",
        "label": "√10 / √11"
      }
    ],
    "pdfPage": 20,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0a-z19",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "19",
    "orderIndex": 21,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Punkty A, B, C oraz D leżą na okręgu o środku w punkcie O. Punkt B leży na krótszym łuku AC. Kąt CDA ma miarę 50°, a kąt COB ma miarę 30° (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Miara kąta ostrego BOA jest równa",
    "figureSvg": "<svg viewBox=\"0 0 240 240\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Okrąg o środku O z punktami A, B, C, D, kątem wpisanym CDA = 50 stopni i kątem środkowym COB = 30 stopni\"><path d=\"M 120,125 L 95.7,139 A 28,28 0 0 0 124.9,152.6 Z\" fill=\"currentColor\" fill-opacity=\"0.2\"/><path d=\"M 95.7,139 A 28,28 0 0 0 124.9,152.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M 125.9,158.5 A 34,34 0 0 0 141.9,151\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M 101.6,63.3 A 26,26 0 0 0 121.3,64.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"120\" cy=\"125\" r=\"85\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><polyline points=\"46,168 113,40 175,190\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"120\" y1=\"125\" x2=\"46\" y2=\"168\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"120\" y1=\"125\" x2=\"135\" y2=\"209\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"120\" y1=\"125\" x2=\"175\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.6\"/><circle cx=\"120\" cy=\"125\" r=\"2.5\" fill=\"currentColor\"/><text x=\"117\" y=\"114\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">O</text><text x=\"110\" y=\"32\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"34\" y=\"174\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"134\" y=\"223\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"180\" y=\"199\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"103\" y=\"78\" font-size=\"10.5\" fill=\"currentColor\">50°</text><text x=\"128\" y=\"172\" font-size=\"10\" fill=\"currentColor\">30°</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "50°"
      },
      {
        "key": "B",
        "label": "60°"
      },
      {
        "key": "C",
        "label": "70°"
      },
      {
        "key": "D",
        "label": "100°"
      }
    ],
    "pdfPage": 21,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0a-z20",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "20",
    "orderIndex": 22,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Na płaszczyźnie dane są cztery proste: k, l, m oraz n. Proste k oraz l są równoległe. Prosta m przecina proste k oraz l w punktach – odpowiednio – A oraz C. Prosta n przecina proste k oraz l w punktach – odpowiednio – D oraz B. Odcinki AC i BD przecinają się w punkcie O. Ponadto |OA| = 12, |OB| = 6 oraz |OC| = 8 (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Odcinek OD ma długość",
    "figureSvg": "<svg viewBox=\"0 0 280 230\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Proste równoległe k i l przecięte przez proste m i n przecinające się w punkcie O, z odcinkami OA = 12, OB = 6 i OC = 8\"><line x1=\"74\" y1=\"197\" x2=\"99\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"185\" y1=\"171\" x2=\"207\" y2=\"39\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"42\" y1=\"197\" x2=\"222\" y2=\"77\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"45\" y1=\"83\" x2=\"230\" y2=\"157\" stroke=\"currentColor\" stroke-width=\"1.6\"/><circle cx=\"150\" cy=\"125\" r=\"2.5\" fill=\"currentColor\"/><text x=\"87\" y=\"42\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">k</text><text x=\"198\" y=\"36\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">l</text><text x=\"36\" y=\"188\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">m</text><text x=\"50\" y=\"76\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">n</text><text x=\"84\" y=\"186\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"96\" y=\"96\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"196\" y=\"139\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"204\" y=\"100\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"148\" y=\"140\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">O</text><text x=\"116\" y=\"161\" font-size=\"11\" fill=\"currentColor\">12</text><text x=\"164\" y=\"147\" font-size=\"11\" fill=\"currentColor\">6</text><text x=\"168\" y=\"105\" font-size=\"11\" fill=\"currentColor\">8</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "4"
      },
      {
        "key": "B",
        "label": "9"
      },
      {
        "key": "C",
        "label": "10"
      },
      {
        "key": "D",
        "label": "16"
      }
    ],
    "pdfPage": 22,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0a-z21",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "21",
    "orderIndex": 23,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Dany jest trójkąt KLM, w którym |KM| = a oraz |LM| = b. Dwusieczna kąta LMK przecina bok KL w punkcie N (zobacz rysunek). Wykaż, że stosunek pola trójkąta KNM do pola trójkąta NLM jest równy a/b.",
    "mathExpression": "P_KNM / P_NLM = a / b",
    "figureSvg": "<svg viewBox=\"0 0 280 190\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Trójkąt KLM o bokach KM = a, LM = b oraz dwusieczna kąta LMK przecinająca bok KL w punkcie N\"><polygon points=\"40,160 240,160 112,40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"112\" y1=\"40\" x2=\"129\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path d=\"M 97.4,53.7 A 20,20 0 0 0 114.8,59.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M 115.4,63.8 A 24,24 0 0 0 129.5,56.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M 116.0,67.7 A 28,28 0 0 0 132.4,59.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"32\" y=\"174\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">K</text><text x=\"124\" y=\"174\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">N</text><text x=\"239\" y=\"174\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">L</text><text x=\"107\" y=\"30\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">M</text><text x=\"64\" y=\"96\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">a</text><text x=\"184\" y=\"96\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">b</text></svg>",
    "placeholder": "Zapisz oznaczenia kątów lub wysokości i przeprowadź dowód geometryczny...",
    "pdfPage": 23,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0a-z22",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "22",
    "orderIndex": 24,
    "type": "numeric",
    "maxPoints": 1,
    "prompt": "W okrąg O o promieniu 9√3 wpisano trójkąt równoboczny T. Uzupełnij zdanie. Wpisz odpowiednią liczbę w wykropkowanym miejscu, aby zdanie było prawdziwe.",
    "mathExpression": "Bok trójkąta T ma długość ……… .",
    "placeholder": "Wpisz liczbę...",
    "pdfPage": 24,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z23",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "23",
    "orderIndex": 25,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Kąt α jest ostry i spełnia warunek (3 sin α + 4 cos α) / (4 cos α) = 6. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Tangens kąta α jest równy",
    "options": [
      {
        "key": "A",
        "label": "5/8"
      },
      {
        "key": "B",
        "label": "8/3"
      },
      {
        "key": "C",
        "label": "32/5"
      },
      {
        "key": "D",
        "label": "20/3"
      }
    ],
    "pdfPage": 24,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z24-1",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "24.1",
    "orderIndex": 26,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) punkty A = (0, −3), B = (2, 1) oraz C = (0, 2) są wierzchołkami trójkąta prostokątnego. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Pole trójkąta ABC jest równe",
    "options": [
      {
        "key": "A",
        "label": "3"
      },
      {
        "key": "B",
        "label": "5"
      },
      {
        "key": "C",
        "label": "6"
      },
      {
        "key": "D",
        "label": "10"
      }
    ],
    "pdfPage": 25,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z24-2",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "24.2",
    "orderIndex": 27,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) punkty A = (0, −3), B = (2, 1) oraz C = (0, 2) są wierzchołkami trójkąta prostokątnego. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Środek okręgu opisanego na trójkącie ABC ma współrzędne",
    "options": [
      {
        "key": "A",
        "label": "(2/3, 0)"
      },
      {
        "key": "B",
        "label": "(−1/2, 0)"
      },
      {
        "key": "C",
        "label": "(0, −2/3)"
      },
      {
        "key": "D",
        "label": "(0, −1/2)"
      }
    ],
    "pdfPage": 25,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z25",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "25",
    "orderIndex": 28,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) dany jest okrąg O o środku w punkcie S = (1, −3) i o promieniu 5. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "S = (1, −3),  r = 5",
    "statements": [
      {
        "id": "s1",
        "text": "Punkt A = (4, −7) leży na okręgu O."
      },
      {
        "id": "s2",
        "text": "Okrąg O jest określony równaniem (x − 1)² + (y + 3)² = 5."
      }
    ],
    "pdfPage": 26,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z26",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "26",
    "orderIndex": 29,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) dana jest prosta k o równaniu y = −1/3 x + 2. Prosta l jest równoległa do prostej k i przechodzi przez punkt (2, −2). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Prosta l przecina oś Oy w punkcie",
    "options": [
      {
        "key": "A",
        "label": "(0, −3)"
      },
      {
        "key": "B",
        "label": "(0, −1/2)"
      },
      {
        "key": "C",
        "label": "(0, −1)"
      },
      {
        "key": "D",
        "label": "(0, −4/3)"
      }
    ],
    "pdfPage": 26,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z27",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "27",
    "orderIndex": 30,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Dany jest ostrosłup prawidłowy czworokątny, w którym przekątna podstawy ma długość 8√3. Krawędź boczna tego ostrosłupa jest nachylona do płaszczyzny podstawy pod kątem 30°. Oblicz objętość tego ostrosłupa. Zapisz obliczenia.",
    "mathExpression": "d = 8√3,  α = 30°",
    "placeholder": "Wyznacz pole podstawy oraz wysokość ostrosłupa i oblicz objętość V...",
    "pdfPage": 27,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z28",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "28",
    "orderIndex": 31,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Stożek i walec mają równe wysokości. Promień podstawy stożka jest dwa razy większy od promienia podstawy walca. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Stosunek objętości stożka do objętości walca jest równy",
    "options": [
      {
        "key": "A",
        "label": "1/12"
      },
      {
        "key": "B",
        "label": "1/6"
      },
      {
        "key": "C",
        "label": "2/3"
      },
      {
        "key": "D",
        "label": "4/3"
      }
    ],
    "pdfPage": 28,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z29",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "29",
    "orderIndex": 32,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Wszystkich liczb naturalnych trzycyfrowych nieparzystych, w których zapisie dziesiętnym występują tylko cyfry 0, 1, 2, 3, 4, 5, 6 (np.: 321, 555), jest",
    "options": [
      {
        "key": "A",
        "label": "6 · 7 · 3"
      },
      {
        "key": "B",
        "label": "6 · 7 · 7"
      },
      {
        "key": "C",
        "label": "7 · 7 · 3"
      },
      {
        "key": "D",
        "label": "7 · 7 · 7"
      }
    ],
    "pdfPage": 28,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z30",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "30",
    "orderIndex": 33,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Dane są dwa zbiory cyfr: X = {1, 3, 5, 7, 9} oraz Y = {0, 2, 4, 6, 8}. Losujemy jedną cyfrę ze zbioru X, a następnie losujemy jedną cyfrę ze zbioru Y. Następnie zapisujemy liczbę dwucyfrową w ten sposób, że cyfra wylosowana ze zbioru X jest cyfrą dziesiątek, a cyfra wylosowana ze zbioru Y jest cyfrą jedności tej liczby dwucyfrowej. Oblicz prawdopodobieństwo zdarzenia A polegającego na tym, że otrzymana w ten sposób liczba dwucyfrowa będzie podzielna przez 6. Zapisz obliczenia.",
    "mathExpression": "X = {1, 3, 5, 7, 9},  Y = {0, 2, 4, 6, 8}",
    "placeholder": "Oblicz liczbę wszystkich zdarzeń elementarnych, wypisz zdarzenia sprzyjające zdarzeniu A i oblicz P(A)...",
    "pdfPage": 29,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z31",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "31",
    "orderIndex": 34,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Nauczyciel matematyki po każdym sprawdzianie porównuje wyniki uzyskane przez uczniów dwóch klas: klasy IV A oraz klasy IV B. Na dwóch poniższych diagramach przedstawiono wyniki sprawdzianu ze statystyki, jakie uzyskali uczniowie tych klas. Na osiach poziomych podano oceny, które uzyskali uczniowie tych klas, a na osiach pionowych podano liczbę uczniów, którzy otrzymali daną ocenę. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "figureSvg": "<svg viewBox=\"0 0 420 185\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Dwa diagramy słupkowe wyników sprawdzianu: klasa IV A (oceny 1:1, 2:6, 3:3, 4:3, 5:6, 6:1) oraz klasa IV B (oceny 1:1, 2:3, 3:6, 4:6, 5:3, 6:1)\"><text x=\"112\" y=\"15\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"currentColor\">klasa IV A</text><line x1=\"36\" y1=\"28\" x2=\"36\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><line x1=\"36\" y1=\"140\" x2=\"188\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><line x1=\"36\" y1=\"124\" x2=\"188\" y2=\"124\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"36\" y1=\"108\" x2=\"188\" y2=\"108\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"36\" y1=\"92\" x2=\"188\" y2=\"92\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"36\" y1=\"76\" x2=\"188\" y2=\"76\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"36\" y1=\"60\" x2=\"188\" y2=\"60\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"36\" y1=\"44\" x2=\"188\" y2=\"44\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"36\" y1=\"28\" x2=\"188\" y2=\"28\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><rect x=\"42\" y=\"124\" width=\"22\" height=\"16\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\"/><rect x=\"64\" y=\"44\" width=\"22\" height=\"96\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\"/><rect x=\"86\" y=\"92\" width=\"22\" height=\"48\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\"/><rect x=\"108\" y=\"92\" width=\"22\" height=\"48\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\"/><rect x=\"130\" y=\"44\" width=\"22\" height=\"96\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\"/><rect x=\"152\" y=\"124\" width=\"22\" height=\"16\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\"/><text x=\"30\" y=\"144\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"30\" y=\"128\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"30\" y=\"112\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"30\" y=\"96\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"30\" y=\"80\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">4</text><text x=\"30\" y=\"64\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">5</text><text x=\"30\" y=\"48\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">6</text><text x=\"30\" y=\"32\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">7</text><text x=\"53\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"75\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"97\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"119\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"141\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">5</text><text x=\"163\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">6</text><text x=\"14\" y=\"84\" font-size=\"9\" text-anchor=\"middle\" transform=\"rotate(-90 14 84)\" fill=\"currentColor\">liczba uczniów</text><text x=\"108\" y=\"172\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">ocena</text><text x=\"316\" y=\"15\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"currentColor\">klasa IV B</text><line x1=\"240\" y1=\"28\" x2=\"240\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><line x1=\"240\" y1=\"140\" x2=\"392\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><line x1=\"240\" y1=\"124\" x2=\"392\" y2=\"124\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"240\" y1=\"108\" x2=\"392\" y2=\"108\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"240\" y1=\"92\" x2=\"392\" y2=\"92\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"240\" y1=\"76\" x2=\"392\" y2=\"76\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"240\" y1=\"60\" x2=\"392\" y2=\"60\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"240\" y1=\"44\" x2=\"392\" y2=\"44\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"240\" y1=\"28\" x2=\"392\" y2=\"28\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><rect x=\"246\" y=\"124\" width=\"22\" height=\"16\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\"/><rect x=\"268\" y=\"92\" width=\"22\" height=\"48\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\"/><rect x=\"290\" y=\"44\" width=\"22\" height=\"96\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\"/><rect x=\"312\" y=\"44\" width=\"22\" height=\"96\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\"/><rect x=\"334\" y=\"92\" width=\"22\" height=\"48\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\"/><rect x=\"356\" y=\"124\" width=\"22\" height=\"16\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\"/><text x=\"234\" y=\"144\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">0</text><text x=\"234\" y=\"128\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">1</text><text x=\"234\" y=\"112\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">2</text><text x=\"234\" y=\"96\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">3</text><text x=\"234\" y=\"80\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">4</text><text x=\"234\" y=\"64\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">5</text><text x=\"234\" y=\"48\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">6</text><text x=\"234\" y=\"32\" font-size=\"9.5\" text-anchor=\"end\" fill=\"currentColor\">7</text><text x=\"257\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">1</text><text x=\"279\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"301\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"323\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">4</text><text x=\"345\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">5</text><text x=\"367\" y=\"154\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">6</text><text x=\"218\" y=\"84\" font-size=\"9\" text-anchor=\"middle\" transform=\"rotate(-90 218 84)\" fill=\"currentColor\">liczba uczniów</text><text x=\"312\" y=\"172\" font-size=\"9.5\" text-anchor=\"middle\" fill=\"currentColor\">ocena</text></svg>",
    "tableData": {
      "headers": [
        "Klasa / Ocena",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6"
      ],
      "rows": [
        [
          "klasa IV A",
          "1",
          "6",
          "3",
          "3",
          "6",
          "1"
        ],
        [
          "klasa IV B",
          "1",
          "3",
          "6",
          "6",
          "3",
          "1"
        ]
      ]
    },
    "statements": [
      {
        "id": "s1",
        "text": "Średnia arytmetyczna ocen uzyskanych ze sprawdzianu ze statystyki przez uczniów klasy IV A jest równa średniej arytmetycznej ocen uzyskanych z tego sprawdzianu przez uczniów klasy IV B."
      },
      {
        "id": "s2",
        "text": "Mediana ocen uzyskanych ze sprawdzianu ze statystyki przez uczniów klasy IV A jest równa medianie ocen uzyskanych z tego sprawdzianu przez uczniów klasy IV B."
      }
    ],
    "pdfPage": 30,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0a-z32",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "32",
    "orderIndex": 35,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Średnia arytmetyczna trzech liczb: a, b, c, jest równa 2. Średnia arytmetyczna czterech liczb: d, e, f, g, jest równa 5,5. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Średnia arytmetyczna siedmiu liczb: a, b, c, d, e, f, g, jest równa",
    "options": [
      {
        "key": "A",
        "label": "3,5"
      },
      {
        "key": "B",
        "label": "3,75"
      },
      {
        "key": "C",
        "label": "4"
      },
      {
        "key": "D",
        "label": "4,25"
      }
    ],
    "pdfPage": 31,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z33-1",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "33.1",
    "orderIndex": 36,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W chwili t = 0 z poziomu ziemi wyrzucono piłeczkę pionowo do góry. Przyjmijmy, że wysokość h, na której znajduje się piłeczka w danej chwili t, jest określona wzorem h(t) = −4,9t² + 14,7t, gdzie czas t jest wyrażony w sekundach (s) i zmienia się od 0 do chwili pierwszego uderzenia piłeczki o ziemię, a wysokość h jest wyrażona w metrach i jest liczona względem poziomu ziemi. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Wyrzucona piłeczka po raz pierwszy uderzy w ziemię w chwili",
    "options": [
      {
        "key": "A",
        "label": "t = 1,5 s"
      },
      {
        "key": "B",
        "label": "t = 2 s"
      },
      {
        "key": "C",
        "label": "t = 2,5 s"
      },
      {
        "key": "D",
        "label": "t = 3 s"
      }
    ],
    "pdfPage": 32,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0a-z33-2",
    "sheetId": "mat-2026-f2023-podst-maj-a",
    "taskNumber": "33.2",
    "orderIndex": 37,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W chwili t = 0 z poziomu ziemi wyrzucono piłeczkę pionowo do góry. Przyjmijmy, że wysokość h, na której znajduje się piłeczka w danej chwili t, jest określona wzorem h(t) = −4,9t² + 14,7t, gdzie czas t jest wyrażony w sekundach (s) i zmienia się od 0 do chwili pierwszego uderzenia piłeczki o ziemię, a wysokość h jest wyrażona w metrach i jest liczona względem poziomu ziemi. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Wyrzucona piłeczka osiągnęła największą wysokość w chwili",
    "options": [
      {
        "key": "A",
        "label": "t = 1,5 s"
      },
      {
        "key": "B",
        "label": "t = 2 s"
      },
      {
        "key": "C",
        "label": "t = 2,5 s"
      },
      {
        "key": "D",
        "label": "t = 3 s"
      }
    ],
    "pdfPage": 33,
    "requiresPdfReference": false
  }
];

  const ANSWER_KEYS = {
  "mmap-2026-p0a-z1": {
    "taskId": "mmap-2026-p0a-z1",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 2",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Łączymy iloczyn pierwiastków drugiego stopnia pod jeden pierwiastek i zamieniamy potęgę o wykładniku ujemnym na ułamek.",
      "steps": [
        "Krok 1: Obliczamy iloczyn pierwiastków: √(25/8) · √2 = √(25/8 · 2) = √(25/4) = 5/2.",
        "Krok 2: Z definicji potęgi o wykładniku ujemnym mamy 2⁻¹ = 1/2.",
        "Krok 3: Dodajemy oba składniki: 5/2 + 1/2 = 6/2 = 3, co odpowiada odpowiedzi C."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2026-p0a-z2": {
    "taskId": "mmap-2026-p0a-z2",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 3",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Stosujemy wzór na procent składany po dwóch latach kapitalizacji i odejmujemy kapitał początkowy.",
      "steps": [
        "Krok 1: Kapitał po dwóch rocznych kapitalizacjach przy oprocentowaniu 6% wynosi K₂ = 10 000 · (1 + 0,06)² = 10 000 · 1,06².",
        "Krok 2: Obliczamy 1,06² = 1,1236, skąd K₂ = 10 000 · 1,1236 = 11 236 zł.",
        "Krok 3: Łączna wartość doliczonych odsetek to 11 236 − 10 000 = 1236 zł (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2026-p0a-z3": {
    "taskId": "mmap-2026-p0a-z3",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 3",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zapisujemy pierwiastki za pomocą potęg o wykładniku wymiernym i stosujemy prawa działań na potęgach.",
      "steps": [
        "Krok 1: Wyrażenie pod zewnętrznym pierwiastkiem zapisujemy jako 5 · √5 = 5¹ · 5^(1/2) = 5^(1 + 1/2) = 5^(3/2).",
        "Krok 2: Zewnętrzny pierwiastek kwadratowy odpowiada podniesieniu do potęgi 1/2: (5^(3/2))^(1/2) = 5^(3/2 · 1/2) = 5^(3/4).",
        "Krok 3: Zatem poprawna jest odpowiedź C."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2026-p0a-z4": {
    "taskId": "mmap-2026-p0a-z4",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 4",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Korzystamy ze wzoru na różnicę logarytmów o tej samej podstawie.",
      "steps": [
        "Krok 1: Z własności logarytmu ilorazu: log₈ 4 − log₈ 32 = log₈(4 / 32) = log₈(1/8).",
        "Krok 2: Ponieważ 8⁻¹ = 1/8, mamy log₈(1/8) = −1.",
        "Krok 3: Zatem poprawna jest odpowiedź B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2026-p0a-z5": {
    "taskId": "mmap-2026-p0a-z5",
    "officialAnswer": "PP (s1: P, s2: P)",
    "acceptedValues": [
      "PP"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 4",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (PP).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zapisujemy liczbę 4¹² · 5²⁴ jako potęgę liczby 10, aby łatwo sprawdzić podzielność przez 20 i liczbę cyfr.",
      "steps": [
        "Krok 1: Zamieniamy podstawę 4 = 2², skąd 4¹² · 5²⁴ = (2²)¹² · 5²⁴ = 2²⁴ · 5²⁴ = (2 · 5)²⁴ = 10²⁴.",
        "Krok 2: Ponieważ 10²⁴ = 10 · 10²³ = 20 · 5 · 10²³ (albo 4¹² · 5²⁴ = 20 · 4¹¹ · 5²³), liczba dzieli się przez 20 bez reszty — pierwsze stwierdzenie jest prawdziwe (P).",
        "Krok 3: W zapisie dziesiętnym liczba 10²⁴ składa się z cyfry 1 oraz 24 zer, ma więc łącznie 1 + 24 = 25 cyfr — drugie stwierdzenie również jest prawdziwe (P)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (PP)."
    }
  },
  "mmap-2026-p0a-z6": {
    "taskId": "mmap-2026-p0a-z6",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 5",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zwijamy trójmian kwadratowy x² + 10x + 25 ze wzoru skróconego mnożenia do postaci (x + 5)².",
      "steps": [
        "Krok 1: Korzystamy ze wzoru skróconego mnożenia (a + b)² = a² + 2ab + b²: x² + 10x + 25 = (x + 5)².",
        "Krok 2: Podstawiamy x = √2 − 5: (√2 − 5 + 5)² = (√2)² = 2.",
        "Krok 3: Poprawną wartością jest 2 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2026-p0a-z7": {
    "taskId": "mmap-2026-p0a-z7",
    "officialAnswer": "Dowód: 7n² + 21n = 7n(n + 3); czynnik 7 daje podzielność przez 7, a iloczyn n(n + 3) dwóch liczb o różnej parzystości jest podzielny przez 2, więc cała liczba jest podzielna przez 14.",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 6–8",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – przeprowadzenie pełnego rozumowania, tj. uzasadnienie, że liczba 7n² + 21n jest podzielna przez 7 i przez 2 LUB rozpatrzenie przypadku, gdy n = 2k (uzasadnienie, że 7·(2k)² + 21·(2k) dzieli się przez 14), oraz przypadku, gdy n = 2k + 1 (uzasadnienie, że 7·(2k + 1)² + 21·(2k + 1) dzieli się przez 14).",
      "1 pkt – uzasadnienie, że liczba 7n² + 21n jest podzielna przez 7 ALBO przez 2 ALBO poprawne rozpatrzenie tylko jednego z przypadków n = 2k lub n = 2k + 1.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. sprawdzenie tylko dla wybranych wartości n), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób II, str. 7 zasad oceniania).",
      "steps": [
        "Krok 1: Przedstawiamy liczbę 7n² + 21n w postaci iloczynu: 7n² + 21n = 7n(n + 3).",
        "Krok 2: Jeżeli liczba całkowita n jest parzysta, to liczba n + 3 jest nieparzysta; jeżeli zaś n jest nieparzysta, to liczba n + 3 jest parzysta.",
        "Krok 3: W obu przypadkach jeden z czynników n oraz n + 3 jest parzysty, więc iloczyn n(n + 3) jest podzielny przez 2.",
        "Krok 4: Zatem liczba 7n(n + 3) jest podzielna przez 7 · 2 = 14 (alternatywnie rozpatrujemy n = 2k oraz n = 2k + 1: 14(2k² + 3k) oraz 14(2k² + 5k + 2)). To należało wykazać."
      ],
      "pointsBreakdown": "Zadanie otwarte dowodowe (0–2 pkt) — wymaga samodzielnej oceny według kryteriów CKE."
    }
  },
  "mmap-2026-p0a-z8": {
    "taskId": "mmap-2026-p0a-z8",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 8",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy wszystkie pierwiastki równania w postaci iloczynowej i przyrównujemy ich sumę do zera.",
      "steps": [
        "Krok 1: Iloczyn jest równy 0, gdy co najmniej jeden czynnik jest równy 0: x + 3 = 0 lub x − m = 0 lub 2x + 4 = 0.",
        "Krok 2: Otrzymujemy rozwiązania x₁ = −3, x₂ = m oraz x₃ = −2.",
        "Krok 3: Z warunku na sumę rozwiązań: (−3) + m + (−2) = 0 ⇒ m − 5 = 0 ⇒ m = 5 (odpowiedź C; warto zauważyć, że dla m = 5 rozwiązania są trzy różne)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2026-p0a-z9": {
    "taskId": "mmap-2026-p0a-z9",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 8",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Określamy dziedzinę równania i rozwiązujemy je przez mnożenie na krzyż.",
      "steps": [
        "Krok 1: Wyznaczamy dziedzinę: 3x − 1 ≠ 0, czyli x ≠ 1/3.",
        "Krok 2: Mnożymy równanie na krzyż: 5(x + 2) = 2(3x − 1) ⇒ 5x + 10 = 6x − 2.",
        "Krok 3: Przenosimy wyrazy z x na jedną stronę: 10 + 2 = 6x − 5x ⇒ x = 12. Liczba 12 należy do dziedziny, więc poprawna jest odpowiedź D."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2026-p0a-z10": {
    "taskId": "mmap-2026-p0a-z10",
    "officialAnswer": "x ∈ (−∞, −4/3] ∪ [2, +∞)",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 9–12",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i poprawny wynik: (−∞, −4/3] ∪ [2, +∞) albo przedstawienie zbioru rozwiązań w postaci graficznej z poprawnie zaznaczonymi końcami przedziałów.",
      "1 pkt – obliczenie pierwiastków trójmianu kwadratowego 3x² − 2x − 8: x₁ = −4/3 oraz x₂ = 2.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. dzielenie obu stron przez 3x + 4 bez rozpatrywania znaku), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 10 zasad oceniania).",
      "steps": [
        "Krok 1: Przenosimy wszystkie wyrazy na lewą stronę i porządkujemy nierówność: 3x² + 4x − 6x − 8 ≥ 0 ⇒ 3x² − 2x − 8 ≥ 0.",
        "Krok 2: Obliczamy wyróżnik trójmianu y = 3x² − 2x − 8: Δ = (−2)² − 4 · 3 · (−8) = 4 + 96 = 100.",
        "Krok 3: Wyznaczamy miejsca zerowe: x₁ = (2 − √100) / (2 · 3) = −8/6 = −4/3 oraz x₂ = (2 + √100) / (2 · 3) = 12/6 = 2.",
        "Krok 4: Ponieważ współczynnik przy x² jest dodatni (a = 3 > 0), ramiona paraboli są skierowane w górę, więc 3x² − 2x − 8 ≥ 0 zachodzi dla x ∈ (−∞, −4/3] ∪ [2, +∞)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE."
    }
  },
  "mmap-2026-p0a-z11": {
    "taskId": "mmap-2026-p0a-z11",
    "officialAnswer": "78",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 13–14",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i poprawny wynik: 78.",
      "1 pkt – zapisanie układu dwóch równań (np. x + y = 200 oraz 0,75·(35x + 25y) = 4665), równania z jedną niewiadomą (np. 35(200 − y) + 25y = 4665/0,75) lub równoważnych różnic kwot pozwalających obliczyć wynik.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 14 zasad oceniania).",
      "steps": [
        "Krok 1: Oznaczmy przez x liczbę sprzedanych biletów normalnych, a przez y liczbę sprzedanych biletów ulgowych.",
        "Krok 2: Z warunków zadania układamy układ równań: x + y = 200 oraz 0,75 · (35x + 25y) = 4665 (po odliczeniu 25% kosztów pozostaje 75% wpływów).",
        "Krok 3: Z pierwszego równania wyznaczamy x = 200 − y i podstawiamy do drugiego, dzieląc obustronnie przez 0,75: 35(200 − y) + 25y = 4665 / 0,75 = 6220.",
        "Krok 4: Rozwiązujemy równanie: 7000 − 35y + 25y = 6220 ⇒ −10y = −780 ⇒ y = 78. Na przedstawienie sprzedano 78 biletów ulgowych."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE."
    }
  },
  "mmap-2026-p0a-z12-1": {
    "taskId": "mmap-2026-p0a-z12-1",
    "officialAnswer": "1. 1 | 2. 4",
    "subAnswers": {
      "n1": {
        "accepted": [
          "1"
        ],
        "label": "Rozwiązanie równania f(x) = 3",
        "points": 1
      },
      "n2": {
        "accepted": [
          "4"
        ],
        "label": "Największa wartość funkcji f w przedziale [2, 3]",
        "points": 1
      }
    },
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 15",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – poprawne uzupełnienie dwóch zdań (1 oraz 4).",
      "1 pkt – poprawne uzupełnienie jednego zdania.",
      "0 pkt – brak spełnienia powyższych kryteriów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Odczytujemy wartości z wykresu i wzoru funkcji przedziałami, zwracając szczególną uwagę na kółko zamalowane w (2, 4) i otwarte w (2, 3).",
      "steps": [
        "Krok 1: Szukamy argumentu, dla którego f(x) = 3. Na pierwszym przedziale x ∈ [−4, 2] mamy x + 2 = 3 ⇒ x = 1. Na drugim przedziale x ∈ (2, 5) wartość −x + 5 dąży do 3 dopiero przy x = 2, które nie należy do (2, 5) (kółko otwarte). Zatem jedynym rozwiązaniem jest 1.",
        "Krok 2: W przedziale domkniętym [2, 3] mamy f(2) = 2 + 2 = 4 (kółko zamalowane), a dla x ∈ (2, 3] wartości maleją od 3 (nieosiągalnego) do f(3) = −3 + 5 = 2.",
        "Krok 3: Zatem największa wartość funkcji f w przedziale [2, 3] wynosi 4."
      ],
      "pointsBreakdown": "1 pkt za każde poprawnie uzupełnione zdanie (łącznie 0–2 pkt)."
    }
  },
  "mmap-2026-p0a-z12-2": {
    "taskId": "mmap-2026-p0a-z12-2",
    "officialAnswer": "1. [−2, 4] | 2. (−1, 4)",
    "isInterval": true,
    "subAnswers": {
      "s1": {
        "accepted": [
          "[-2,4]",
          "[−2,4]"
        ],
        "label": "Zbiór wartości funkcji f",
        "points": 1
      },
      "s2": {
        "accepted": [
          "(-1,4)",
          "(−1,4)"
        ],
        "label": "Argumenty dla f(x) > 1",
        "points": 1
      }
    },
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 16",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – poprawne uzupełnienie dwóch zdań ([−2, 4] oraz (−1, 4)).",
      "1 pkt – poprawne uzupełnienie jednego zdania.",
      "0 pkt – brak spełnienia powyższych kryteriów.",
      "Uwaga CKE: Uzupełnienie zdania uznaje się za poprawne tylko wtedy, gdy zapisane krańce przedziału są poprawne i można jednoznacznie ustalić, czy przedział zapisany przez zdającego jest otwarty czy domknięty."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy zbiór wartości z rzutowania wykresu na oś Oy oraz rozwiązujemy nierówność f(x) > 1.",
      "steps": [
        "Krok 1: Dla pierwszego odcinka x ∈ [−4, 2] wartości rosną od f(−4) = −2 do f(2) = 4 (oba końce domknięte). Drugi odcinek przyjmuje wartości z (0, 3) ⊂ [−2, 4], więc zbiór wartości całej funkcji f to [−2, 4].",
        "Krok 2: Sprawdzamy, gdzie f(x) > 1: dla x ∈ [−4, 2] mamy x + 2 > 1 ⇒ x > −1, co daje (−1, 2]; dla x ∈ (2, 5) mamy −x + 5 > 1 ⇒ x < 4, co daje (2, 4).",
        "Krok 3: Sumą tych przedziałów jest przedział otwarty (−1, 4)."
      ],
      "pointsBreakdown": "1 pkt za każde poprawnie uzupełnione zdanie (łącznie 0–2 pkt)."
    }
  },
  "mmap-2026-p0a-z13-1": {
    "taskId": "mmap-2026-p0a-z13-1",
    "officialAnswer": "FF (s1: F, s2: F)",
    "acceptedValues": [
      "FF"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 17",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (FF).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Odczytujemy znak współczynnika kierunkowego a z monotoniczności prostej oraz wyrazu wolnego b z punktu przecięcia z osią Oy.",
      "steps": [
        "Krok 1: Funkcja liniowa f jest malejąca (prosta opada od lewej do prawej), więc jej współczynnik kierunkowy a jest ujemny (a < 0) — pierwsze stwierdzenie jest fałszywe (F).",
        "Krok 2: Wykres przecina oś Oy w punkcie (0, −3) poniżej osi Ox, więc b = −3 < 0 — drugie stwierdzenie również jest fałszywe (F)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (FF)."
    }
  },
  "mmap-2026-p0a-z13-2": {
    "taskId": "mmap-2026-p0a-z13-2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 17",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Tangens kąta nachylenia wykresu funkcji liniowej do dodatniego zwrotu osi Ox jest równy jej współczynnikowi kierunkowemu a.",
      "steps": [
        "Krok 1: Z rysunku odczytujemy punkty przecięcia prostej z osiami układu współrzędnych: (−2, 0) oraz (0, −3).",
        "Krok 2: Obliczamy współczynnik kierunkowy prostej: a = (−3 − 0) / (0 − (−2)) = −3/2.",
        "Krok 3: Ponieważ tg α = a, otrzymujemy tg α = −3/2, co odpowiada odpowiedzi A."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2026-p0a-z14": {
    "taskId": "mmap-2026-p0a-z14",
    "officialAnswer": "f(x) = 1/2 x² − 3x + 5/2",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 18–23",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "4 pkt – zastosowanie poprawnej metody i poprawny wynik: f(x) = 1/2 x² − 3x + 5/2.",
      "3 pkt – spełnienie jednego z kryteriów za 2 pkt oraz obliczenie wartości jednego ze współczynników a, b lub c funkcji f: a = 1/2 lub b = −3, lub c = 5/2.",
      "2 pkt – zapisanie f(x) = a(x − 3)² − 2 oraz zapisanie, że miejscem zerowym f jest 1 (albo użycie postaci iloczynowej f(x) = a(x − 1)(x − 5), albo zapisanie równania na a z postaci g, albo układu trzech równań z a, b, c).",
      "1 pkt – zapisanie f(x) = a(x − 3)² − 2 albo wyznaczenie miejsca zerowego f (1), wierzchołka g (2, −2), drugiego miejsca zerowego g (4) lub układu dwóch równań.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 20 zasad oceniania).",
      "steps": [
        "Krok 1: Z wierzchołka paraboli W = (3, −2) zapisujemy postać kanoniczną funkcji f: f(x) = a(x − 3)² − 2, gdzie a ≠ 0.",
        "Krok 2: Ponieważ liczba 0 jest miejscem zerowym funkcji g(x) = f(x + 1), więc g(0) = 0, skąd f(0 + 1) = 0, czyli f(1) = 0.",
        "Krok 3: Podstawiamy x = 1 do wzoru funkcji f: a(1 − 3)² − 2 = 0 ⇒ 4a − 2 = 0 ⇒ a = 1/2.",
        "Krok 4: Przekształcamy postać kanoniczną do ogólnej: f(x) = 1/2 (x − 3)² − 2 = 1/2 (x² − 6x + 9) − 2 = 1/2 x² − 3x + 9/2 − 2 = 1/2 x² − 3x + 5/2."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE."
    }
  },
  "mmap-2026-p0a-z15": {
    "taskId": "mmap-2026-p0a-z15",
    "officialAnswer": "k = 41",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 24–25",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "3 pkt – zastosowanie poprawnej metody i poprawny wynik: k = 41.",
      "2 pkt – obliczenie wszystkich wyrazów ciągu geometrycznego: (8, 32, 128) ALBO zapisanie równania z jedną niewiadomą k wynikającego z własności ciągu geometrycznego, np. 32² = 8 · (3k + 5).",
      "1 pkt – obliczenie wyrazów a₁ = 8 oraz a₉ = 32 ALBO zapisanie związku między wyrazami (a₉)² = a₁ · aₖ.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 24 zasad oceniania).",
      "steps": [
        "Krok 1: Obliczamy wyrazy a₁ oraz a₉ ze wzoru aₙ = 3n + 5: a₁ = 3·1 + 5 = 8 oraz a₉ = 3·9 + 5 = 32.",
        "Krok 2: Ponieważ trzywyrazowy ciąg (8, 32, aₖ) jest geometryczny, jego iloraz wynosi q = 32 / 8 = 4.",
        "Krok 3: Wyznaczamy trzeci wyraz tego ciągu: aₖ = 32 · 4 = 128 (lub z zależności 32² = 8 · (3k + 5)).",
        "Krok 4: Rozwiązujemy równanie 3k + 5 = 128 ⇒ 3k = 123 ⇒ k = 41."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE."
    }
  },
  "mmap-2026-p0a-z16": {
    "taskId": "mmap-2026-p0a-z16",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 25",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy różnicę r ciągu arytmetycznego, a następnie obliczamy dziewiąty wyraz.",
      "steps": [
        "Krok 1: Ze wzoru na n-ty wyraz ciągu arytmetycznego a₅ = a₁ + 4r ⇒ 17 = 1 + 4r ⇒ 4r = 16 ⇒ r = 4.",
        "Krok 2: Obliczamy dziewiąty wyraz: a₉ = a₁ + 8r = 1 + 8 · 4 = 33 (albo a₉ = a₅ + 4r = 17 + 16 = 33).",
        "Krok 3: Poprawną wartością jest 33 (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2026-p0a-z17": {
    "taskId": "mmap-2026-p0a-z17",
    "officialAnswer": "18",
    "acceptedValues": [
      "18"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 26",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – poprawne uzupełnienie zdania (18).",
      "0 pkt – brak spełnienia powyższego kryterium."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyrażamy wyrazy ciągu geometrycznego przez pierwszy wyraz a₁ oraz iloraz q.",
      "steps": [
        "Krok 1: Zapisujemy a₃ = a₁ · q² oraz a₆ = a₁ · q⁵, skąd a₃ · a₆ = a₁² · q⁷ = 18.",
        "Krok 2: Analogicznie a₂ = a₁ · q oraz a₇ = a₁ · q⁶, więc a₂ · a₇ = a₁² · q⁷.",
        "Krok 3: Zatem a₂ · a₇ = a₃ · a₆ = 18."
      ],
      "pointsBreakdown": "Zadanie krótkiej odpowiedzi liczbowej (1 pkt za wpisanie 18)."
    }
  },
  "mmap-2026-p0a-z18": {
    "taskId": "mmap-2026-p0a-z18",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 26",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Z twierdzenia Pitagorasa obliczamy drugą przyprostokątną AB i stosujemy definicję sinusa kąta ostrego.",
      "steps": [
        "Krok 1: W trójkącie prostokątnym ABC (∠ABC = 90°) mamy |AB|² + |BC|² = |AC|².",
        "Krok 2: Podstawiamy dane: |AB|² + 2² = (2√10)² ⇒ |AB|² + 4 = 40 ⇒ |AB|² = 36 ⇒ |AB| = 6.",
        "Krok 3: Sinus kąta γ przy wierzchołku C to stosunek przyprostokątnej naprzeciwległej AB do przeciwprostokątnej AC: sin γ = 6 / (2√10) = 3 / √10 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2026-p0a-z19": {
    "taskId": "mmap-2026-p0a-z19",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 27",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Korzystamy z zależności między kątem środkowym a wpisanym opartymi na tym samym łuku AC.",
      "steps": [
        "Krok 1: Kąt wpisany CDA (50°) i kąt środkowy COA są oparte na tym samym krótszym łuku AC, więc |∡COA| = 2 · |∡CDA| = 2 · 50° = 100°.",
        "Krok 2: Punkt B leży na krótszym łuku AC, zatem |∡COA| = |∡COB| + |∡BOA|.",
        "Krok 3: Stąd |∡BOA| = 100° − 30° = 70° (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2026-p0a-z20": {
    "taskId": "mmap-2026-p0a-z20",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 27",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Stosujemy twierdzenie Talesa dla prostych równoległych k i l przeciętych ramionami kąta o wierzchołku O.",
      "steps": [
        "Krok 1: Ponieważ proste k i l są równoległe, trójkąty OAD i OCB są podobne (lub z twierdzenia Talesa).",
        "Krok 2: Układamy proporcję odpowiednich odcinków: |OD| / |OB| = |OA| / |OC|.",
        "Krok 3: Podstawiamy dane: |OD| / 6 = 12 / 8 ⇒ |OD| = 6 · 12 / 8 = 72 / 8 = 9 (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2026-p0a-z21": {
    "taskId": "mmap-2026-p0a-z21",
    "officialAnswer": "Dowód: oznaczamy |∡NMK| = |∡LMN| = α, zapisujemy pola P_KNM = ½·a·|MN|·sin α oraz P_NLM = ½·b·|MN|·sin α, po podzieleniu otrzymujemy P_KNM / P_NLM = a / b.",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 28–30",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i przeprowadzenie pełnego rozumowania.",
      "1 pkt – zapisanie P_KNM = ½·a·|MN|·sin α oraz P_NLM = ½·b·|MN|·sin α ALBO uzasadnienie równości wysokości z wierzchołka N ALBO zapisanie P_KNM = ½·|KN|·h i P_NLM = ½·|NL|·h ALBO zapisanie związku |KN|/|NL| = a/b ALBO P_KNM/P_NLM = |KN|/|NL|.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. przyjęcie konkretnej miary kąta |∡LMK| = 90°), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 29 zasad oceniania).",
      "steps": [
        "Krok 1: Przyjmijmy oznaczenie |∡LMK| = 2α. Ponieważ odcinek MN zawiera się w dwusiecznej kąta LMK, mamy |∡NMK| = α oraz |∡LMN| = α.",
        "Krok 2: Stosujemy wzór na pole trójkąta z dwoma bokami i sinusem kąta między nimi: P_KNM = 1/2 · a · |MN| · sin α oraz P_NLM = 1/2 · b · |MN| · sin α.",
        "Krok 3: Dzielimy pola przez siebie: P_KNM / P_NLM = (1/2 · a · |MN| · sin α) / (1/2 · b · |MN| · sin α) = a / b. To należało wykazać."
      ],
      "pointsBreakdown": "Zadanie otwarte dowodowe (0–2 pkt) — wymaga samodzielnej oceny według kryteriów CKE."
    }
  },
  "mmap-2026-p0a-z22": {
    "taskId": "mmap-2026-p0a-z22",
    "officialAnswer": "27",
    "acceptedValues": [
      "27"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 30",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – poprawne uzupełnienie zdania (27).",
      "0 pkt – brak spełnienia powyższego kryterium."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Korzystamy ze wzoru na promień R okręgu opisanego na trójkącie równobocznym o boku a.",
      "steps": [
        "Krok 1: Promień okręgu opisanego na trójkącie równobocznym jest równy 2/3 jego wysokości: R = 2/3 · (a√3 / 2) = a√3 / 3.",
        "Krok 2: Z treści zadania R = 9√3, więc a√3 / 3 = 9√3.",
        "Krok 3: Dzielimy przez √3 i mnożymy przez 3: a = 9 · 3 = 27."
      ],
      "pointsBreakdown": "Zadanie krótkiej odpowiedzi liczbowej (1 pkt za wpisanie 27)."
    }
  },
  "mmap-2026-p0a-z23": {
    "taskId": "mmap-2026-p0a-z23",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 31",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Przekształcamy podaną równość i korzystamy z definicji tg α = sin α / cos α.",
      "steps": [
        "Krok 1: Dla kąta ostrego α mamy cos α > 0, więc możemy pomnożyć obie strony przez 4 cos α: 3 sin α + 4 cos α = 24 cos α.",
        "Krok 2: Odejmujemy 4 cos α od obu stron: 3 sin α = 20 cos α.",
        "Krok 3: Dzielimy obustronnie przez 3 cos α: tg α = sin α / cos α = 20/3 (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2026-p0a-z24-1": {
    "taskId": "mmap-2026-p0a-z24-1",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 31",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Bok AC leży na osi Oy, co pozwala od razu odczytać długość podstawy oraz wysokość opuszczoną z punktu B.",
      "steps": [
        "Krok 1: Punkty A = (0, −3) oraz C = (0, 2) leżą na osi Oy, więc długość boku AC wynosi |AC| = 2 − (−3) = 5.",
        "Krok 2: Odległość punktu B = (2, 1) od osi Oy (czyli wysokość trójkąta opuszczona na bok AC) wynosi h = 2.",
        "Krok 3: Pole trójkąta ABC to P = 1/2 · |AC| · h = 1/2 · 5 · 2 = 5 (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2026-p0a-z24-2": {
    "taskId": "mmap-2026-p0a-z24-2",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 32",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Środek okręgu opisanego na trójkącie prostokątnym leży w środku jego przeciwprostokątnej.",
      "steps": [
        "Krok 1: Obliczamy kwadraty długości boków: |AB|² = 2² + 4² = 20, |BC|² = (−2)² + 1² = 5 oraz |AC|² = 0² + 5² = 25.",
        "Krok 2: Ponieważ |AB|² + |BC|² = 20 + 5 = 25 = |AC|², kąt prosty znajduje się przy wierzchołku B, a przeciwprostokątną jest odcinek AC.",
        "Krok 3: Środek okręgu opisanego to środek odcinka AC: S = ((0 + 0)/2, (−3 + 2)/2) = (0, −1/2) (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2026-p0a-z25": {
    "taskId": "mmap-2026-p0a-z25",
    "officialAnswer": "PF (s1: P, s2: F)",
    "acceptedValues": [
      "PF"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 32",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (PF).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Sprawdzamy odległość punktu A od środka S oraz porównujemy równanie okręgu z postacią kanoniczną (x − a)² + (y − b)² = r².",
      "steps": [
        "Krok 1: Odległość |SA| = √((4 − 1)² + (−7 − (−3))²) = √(3² + (−4)²) = √(9 + 16) = √25 = 5 = r. Zatem punkt A leży na okręgu O (P).",
        "Krok 2: Równanie okręgu o środku S = (1, −3) i promieniu r = 5 ma postać (x − 1)² + (y + 3)² = 5² = 25, a nie 5. Drugie stwierdzenie jest więc fałszywe (F)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (PF)."
    }
  },
  "mmap-2026-p0a-z26": {
    "taskId": "mmap-2026-p0a-z26",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 33",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Prosta równoległa do k ma ten sam współczynnik kierunkowy a = −1/3, a wyraz wolny b wyznaczamy ze współrzędnych punktu (2, −2).",
      "steps": [
        "Krok 1: Prosta l jest równoległa do k: y = −1/3 x + 2, więc jej równanie ma postać y = −1/3 x + b.",
        "Krok 2: Podstawiamy współrzędne punktu (2, −2): −2 = −1/3 · 2 + b ⇒ b = −2 + 2/3 = −4/3.",
        "Krok 3: Dla x = 0 mamy y = −4/3, więc prosta l przecina oś Oy w punkcie (0, −4/3) (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2026-p0a-z27": {
    "taskId": "mmap-2026-p0a-z27",
    "officialAnswer": "V = 128",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 33–34",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i poprawny wynik: V = 128.",
      "1 pkt – obliczenie/zapisanie wysokości ostrosłupa H = 4 ALBO wyznaczenie pola podstawy ostrosłupa P_ABCD = (4√6)² (lub P_ABCD = 1/2 · (8√3)²).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (lub rozpatrywano bryłę inną niż ostrosłup prawidłowy czworokątny), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 34 zasad oceniania).",
      "steps": [
        "Krok 1: Ponieważ spodek O wysokości ostrosłupa prawidłowego czworokątnego leży w punkcie przecięcia przekątnych kwadratu o długości d = 8√3, to połowa przekątnej wynosi |OB| = 4√3.",
        "Krok 2: W trójkącie prostokątnym SOB (z kątem 30° przy wierzchołku B) mamy tg 30° = |SO| / |OB| = H / (4√3).",
        "Krok 3: Wyznaczamy wysokość ostrosłupa: H = 4√3 · tg 30° = 4√3 · (√3 / 3) = 4.",
        "Krok 4: Obliczamy objętość ostrosłupa (pole kwadratu jako ½d²): V = 1/3 · 1/2 · (8√3)² · 4 = 1/6 · 192 · 4 = 128."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE."
    }
  },
  "mmap-2026-p0a-z28": {
    "taskId": "mmap-2026-p0a-z28",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 34",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zapisujemy objętości stożka i walca w zależności od promienia r walca i wspólnej wysokości H.",
      "steps": [
        "Krok 1: Niech r oznacza promień podstawy walca, a H — wspólną wysokość obu brył. Wtedy promień podstawy stożka wynosi 2r.",
        "Krok 2: Objętość walca wynosi V_walca = π · r² · H, a objętość stożka V_stożka = 1/3 · π · (2r)² · H = 4/3 · π · r² · H.",
        "Krok 3: Stosunek objętości to V_stożka / V_walca = (4/3 · πr²H) / (πr²H) = 4/3 (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2026-p0a-z29": {
    "taskId": "mmap-2026-p0a-z29",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 35",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Stosujemy regułę mnożenia dla kolejnych trzech cyfr liczby trzycyfrowej nieparzystej.",
      "steps": [
        "Krok 1: Cyfra setek nie może być zerem, więc wybieramy ją ze zbioru {1, 2, 3, 4, 5, 6} na 6 sposobów.",
        "Krok 2: Cyfra dziesiątek może być dowolną z siedmiu danych cyfr {0, 1, 2, 3, 4, 5, 6} — 7 sposobów.",
        "Krok 3: Aby liczba była nieparzysta, cyfra jedności musi być nieparzysta, czyli należy do {1, 3, 5} — 3 sposoby. Z reguły mnożenia mamy 6 · 7 · 3 liczb (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2026-p0a-z30": {
    "taskId": "mmap-2026-p0a-z30",
    "officialAnswer": "P(A) = 9/25",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 35–36",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i poprawny wynik: P(A) = 9/25.",
      "1 pkt – wypisanie wszystkich zdarzeń elementarnych lub podanie |Ω| = 5·5 = 25 (bądź tabela/drzewo) ALBO wypisanie wszystkich 9 zdarzeń sprzyjających zdarzeniu A bez błędnych par (lub podanie |A| = 9), ALBO zapisanie P(A) = 9/25 bez obliczeń.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (albo samo podanie liczb 9 lub 25 bez wyjaśnienia znaczenia), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 36 zasad oceniania).",
      "steps": [
        "Krok 1: Zdarzeniami elementarnymi są uporządkowane pary (x, y), gdzie x ∈ {1, 3, 5, 7, 9} i y ∈ {0, 2, 4, 6, 8}. Z reguły mnożenia moc zbioru Ω wynosi |Ω| = 5 · 5 = 25.",
        "Krok 2: Każda otrzymana liczba ma parzystą cyfrę jedności (ze zbioru Y), jest więc podzielna przez 2. Aby dzieliła się przez 6, wystarczy, by dzieliła się przez 3 (suma cyfr podzielna przez 3).",
        "Krok 3: Wypisujemy wszystkie pary sprzyjające zdarzeniu A: (1, 2), (1, 8), (3, 0), (3, 6), (5, 4), (7, 2), (7, 8), (9, 0), (9, 6), skąd |A| = 9.",
        "Krok 4: Zatem P(A) = |A| / |Ω| = 9/25."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny zapisu obliczeń według kryteriów CKE."
    }
  },
  "mmap-2026-p0a-z31": {
    "taskId": "mmap-2026-p0a-z31",
    "officialAnswer": "PP (s1: P, s2: P)",
    "acceptedValues": [
      "PP"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 37",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (PP).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Z obu diagramów odczytujemy liczebności ocen w klasach liczących po 20 uczniów i zauważamy symetrię rozkładów względem 3,5.",
      "steps": [
        "Krok 1: W klasie IV A (1 + 6 + 3 + 3 + 6 + 1 = 20 uczniów) suma ocen wynosi 1·1 + 6·2 + 3·3 + 3·4 + 6·5 + 1·6 = 70, więc średnia to 70 / 20 = 3,5.",
        "Krok 2: W klasie IV B (1 + 3 + 6 + 6 + 3 + 1 = 20 uczniów) suma ocen wynosi 1·1 + 3·2 + 6·3 + 6·4 + 3·5 + 1·6 = 70, więc średnia również wynosi 70 / 20 = 3,5 (stwierdzenie 1: P).",
        "Krok 3: W obu klasach po uporządkowaniu 20 ocen dziesiąta ocena to 3, a jedenasta to 4 (IV A: 1 + 6 + 3 = 10; IV B: 1 + 3 + 6 = 10), więc w obu klasach mediana wynosi (3 + 4) / 2 = 3,5 (stwierdzenie 2: P)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (PP)."
    }
  },
  "mmap-2026-p0a-z32": {
    "taskId": "mmap-2026-p0a-z32",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 37",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Obliczamy sumy obu grup liczb, dodajemy je i dzielimy przez łączną liczbę elementów (7).",
      "steps": [
        "Krok 1: Ze średniej trzech liczb: (a + b + c) / 3 = 2 ⇒ a + b + c = 6.",
        "Krok 2: Ze średniej czterech liczb: (d + e + f + g) / 4 = 5,5 ⇒ d + e + f + g = 22.",
        "Krok 3: Średnia wszystkich siedmiu liczb wynosi (6 + 22) / 7 = 28 / 7 = 4 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2026-p0a-z33-1": {
    "taskId": "mmap-2026-p0a-z33-1",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 38",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Szukamy dodatniego miejsca zerowego funkcji h(t), które odpowiada momentowi powrotu piłeczki na poziom ziemi (h = 0).",
      "steps": [
        "Krok 1: Rozwiązujemy równanie h(t) = 0: −4,9t² + 14,7t = 0.",
        "Krok 2: Wyłączamy wspólny czynnik −4,9t przed nawias: −4,9t(t − 3) = 0.",
        "Krok 3: Stąd t = 0 (chwila wyrzucenia) lub t = 3 s (chwila uderzenia w ziemię) — odpowiedź D."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2026-p0a-z33-2": {
    "taskId": "mmap-2026-p0a-z33-2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja A), str. 38",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Największą wysokość piłeczka osiąga w wierzchołku paraboli będącej wykresem funkcji kwadratowej h(t) = −4,9t² + 14,7t.",
      "steps": [
        "Krok 1: Współczynnik przy t² jest ujemny (a = −4,9 < 0), więc funkcja osiąga maksimum w wierzchołku paraboli.",
        "Krok 2: Obliczamy pierwszą współrzędną wierzchołka: t_w = −b / (2a) = −14,7 / (2 · (−4,9)) = 14,7 / 9,8 = 1,5 s (albo jako średnia miejsc zerowych (0 + 3) / 2 = 1,5 s).",
        "Krok 3: Zatem poprawna jest odpowiedź A."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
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
