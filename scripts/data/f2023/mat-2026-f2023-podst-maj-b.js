(function (global) {
  'use strict';

  // Zweryfikowany arkusz: mat-2026-f2023-podst-maj-b
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mmap-2026-p0b-z1",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "1",
    "orderIndex": 1,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba √(25/8) · √2 + 2⁻¹ jest równa",
    "options": [
      {
        "key": "A",
        "label": "4"
      },
      {
        "key": "B",
        "label": "3"
      },
      {
        "key": "C",
        "label": "2"
      },
      {
        "key": "D",
        "label": "1"
      }
    ],
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z2",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "2",
    "orderIndex": 2,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Klient wpłacił do banku 10 000 zł na lokatę dwuletnią. Po każdym rocznym okresie oszczędzania bank dolicza odsetki w wysokości 6% od kwoty bieżącego kapitału znajdującego się na lokacie – zgodnie z procentem składanym. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Po dwóch latach oszczędzania łączna wartość doliczonych odsetek na tej lokacie (bez uwzględniania podatków) jest równa",
    "options": [
      {
        "key": "A",
        "label": "3600 zł"
      },
      {
        "key": "B",
        "label": "1836 zł"
      },
      {
        "key": "C",
        "label": "1236 zł"
      },
      {
        "key": "D",
        "label": "1200 zł"
      }
    ],
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z3",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "3",
    "orderIndex": 3,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba √(5√5) jest równa",
    "options": [
      {
        "key": "A",
        "label": "5"
      },
      {
        "key": "B",
        "label": "5^(1/4)"
      },
      {
        "key": "C",
        "label": "5^(1/2)"
      },
      {
        "key": "D",
        "label": "5^(3/4)"
      }
    ],
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z4",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "4",
    "orderIndex": 4,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba log₈ 4 − log₈ 32 jest równa",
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
        "label": "(−1)"
      },
      {
        "key": "D",
        "label": "(−2)"
      }
    ],
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z5",
    "sheetId": "mat-2026-f2023-podst-maj-b",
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
    "id": "mmap-2026-p0b-z6",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "6",
    "orderIndex": 6,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Wartość wyrażenia x² + 10x + 25 dla x = √2 − 5 jest równa",
    "options": [
      {
        "key": "A",
        "label": "√2"
      },
      {
        "key": "B",
        "label": "2"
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
    "id": "mmap-2026-p0b-z7",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "7",
    "orderIndex": 7,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Wykaż, że dla każdej liczby całkowitej n liczba 7n² + 21n jest podzielna przez 14.",
    "mathExpression": "7n² + 21n  (n ∈ ℤ)",
    "placeholder": "Rozłóż wyrażenie na czynniki albo rozpatrz przypadki parzystości n i uzasadnij podzielność przez 14...",
    "pdfPage": 7,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z8",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "8",
    "orderIndex": 8,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dane jest równanie 3(x + 3)(x − m)(2x + 4) = 0, gdzie x jest niewiadomą, natomiast m jest pewną liczbą rzeczywistą. Suma wszystkich rozwiązań tego równania jest równa 0. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba m jest równa",
    "options": [
      {
        "key": "A",
        "label": "2"
      },
      {
        "key": "B",
        "label": "5"
      },
      {
        "key": "C",
        "label": "7"
      },
      {
        "key": "D",
        "label": "(−7)"
      }
    ],
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z9",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "9",
    "orderIndex": 9,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Rozwiązaniem równania (x + 2) / (3x − 1) = 2 / 5 jest liczba",
    "options": [
      {
        "key": "A",
        "label": "3"
      },
      {
        "key": "B",
        "label": "12"
      },
      {
        "key": "C",
        "label": "1/3"
      },
      {
        "key": "D",
        "label": "8/11"
      }
    ],
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z10",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "10",
    "orderIndex": 10,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Rozwiąż nierówność. Zapisz obliczenia.",
    "mathExpression": "3x² + 4x ≥ 6x + 8",
    "placeholder": "Przekształć nierówność do postaci 3x² − 2x − 8 ≥ 0, wyznacz miejsca zerowe i przedział rozwiązań...",
    "pdfPage": 9,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z11",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "11",
    "orderIndex": 11,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Na przedstawienie w pewnym teatrze sprzedawano bilety według poniższego cennika (normalny – 35 zł, ulgowy – 25 zł). Na to przedstawienie sprzedano łącznie 200 biletów. Po opłaceniu kosztów związanych z organizacją przedstawienia w wysokości 25% wpływów ze sprzedaży biletów organizatorom pozostało 4665 zł. Oblicz liczbę biletów ulgowych sprzedanych na to przedstawienie. Zapisz obliczenia.",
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
    "placeholder": "Zapisz układ równań lub równanie z jedną niewiadomą, oblicz wpływy i liczbę biletów ulgowych...",
    "pdfPage": 10,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0b-z12-1",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "12.1",
    "orderIndex": 12,
    "type": "numeric",
    "maxPoints": 2,
    "prompt": "Funkcja f jest określona następująco: f(x) = x + 2 dla x ∈ [−4, 2] oraz f(x) = −x + 5 dla x ∈ (2, 5). Wykres funkcji y = f(x) przedstawiono w kartezjańskim układzie współrzędnych (x, y) na rysunku poniżej. Uzupełnij zdania. Wpisz odpowiednie liczby w wykropkowanych miejscach, aby zdania były prawdziwe.",
    "mathExpression": "f(x) = { x + 2 dla x ∈ [−4, 2];  −x + 5 dla x ∈ (2, 5) }",
    "figureSvg": "<svg viewBox=\"0 0 280 280\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji przedziałami: od punktu (-4, -2) do (2, 4) oraz od punktu otwartego (2, 3) do punktu otwartego (5, 0)\"><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"250\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"250\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"250\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"250\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"250\" y2=\"118\"/><line x1=\"30\" y1=\"162\" x2=\"250\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"250\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"250\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"250\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"250\" y2=\"250\"/></g><line x1=\"18\" y1=\"140\" x2=\"266\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"266,140 259,136 259,144\" fill=\"currentColor\"/><line x1=\"140\" y1=\"262\" x2=\"140\" y2=\"14\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,14 136,21 144,21\" fill=\"currentColor\"/><g stroke=\"currentColor\" stroke-width=\"1\"><line x1=\"30\" y1=\"137\" x2=\"30\" y2=\"143\"/><line x1=\"52\" y1=\"137\" x2=\"52\" y2=\"143\"/><line x1=\"74\" y1=\"137\" x2=\"74\" y2=\"143\"/><line x1=\"96\" y1=\"137\" x2=\"96\" y2=\"143\"/><line x1=\"118\" y1=\"137\" x2=\"118\" y2=\"143\"/><line x1=\"162\" y1=\"137\" x2=\"162\" y2=\"143\"/><line x1=\"184\" y1=\"137\" x2=\"184\" y2=\"143\"/><line x1=\"206\" y1=\"137\" x2=\"206\" y2=\"143\"/><line x1=\"228\" y1=\"137\" x2=\"228\" y2=\"143\"/><line x1=\"250\" y1=\"137\" x2=\"250\" y2=\"143\"/><line x1=\"137\" y1=\"30\" x2=\"143\" y2=\"30\"/><line x1=\"137\" y1=\"52\" x2=\"143\" y2=\"52\"/><line x1=\"137\" y1=\"74\" x2=\"143\" y2=\"74\"/><line x1=\"137\" y1=\"96\" x2=\"143\" y2=\"96\"/><line x1=\"137\" y1=\"118\" x2=\"143\" y2=\"118\"/><line x1=\"137\" y1=\"162\" x2=\"143\" y2=\"162\"/><line x1=\"137\" y1=\"184\" x2=\"143\" y2=\"184\"/><line x1=\"137\" y1=\"206\" x2=\"143\" y2=\"206\"/><line x1=\"137\" y1=\"228\" x2=\"143\" y2=\"228\"/><line x1=\"137\" y1=\"250\" x2=\"143\" y2=\"250\"/></g><g font-size=\"9\" fill=\"currentColor\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"30\" y=\"154\" text-anchor=\"middle\">−5</text><text x=\"52\" y=\"154\" text-anchor=\"middle\">−4</text><text x=\"74\" y=\"154\" text-anchor=\"middle\">−3</text><text x=\"96\" y=\"154\" text-anchor=\"middle\">−2</text><text x=\"118\" y=\"154\" text-anchor=\"middle\">−1</text><text x=\"134\" y=\"153\" text-anchor=\"end\">0</text><text x=\"162\" y=\"154\" text-anchor=\"middle\">1</text><text x=\"184\" y=\"154\" text-anchor=\"middle\">2</text><text x=\"206\" y=\"154\" text-anchor=\"middle\">3</text><text x=\"228\" y=\"154\" text-anchor=\"middle\">4</text><text x=\"250\" y=\"154\" text-anchor=\"middle\">5</text><text x=\"133\" y=\"33\" text-anchor=\"end\">5</text><text x=\"133\" y=\"55\" text-anchor=\"end\">4</text><text x=\"133\" y=\"77\" text-anchor=\"end\">3</text><text x=\"133\" y=\"99\" text-anchor=\"end\">2</text><text x=\"133\" y=\"121\" text-anchor=\"end\">1</text><text x=\"133\" y=\"165\" text-anchor=\"end\">−1</text><text x=\"133\" y=\"187\" text-anchor=\"end\">−2</text><text x=\"133\" y=\"209\" text-anchor=\"end\">−3</text><text x=\"133\" y=\"231\" text-anchor=\"end\">−4</text><text x=\"133\" y=\"253\" text-anchor=\"end\">−5</text></g><text x=\"263\" y=\"153\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"146\" y=\"22\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><line x1=\"52\" y1=\"184\" x2=\"184\" y2=\"52\" stroke=\"currentColor\" stroke-width=\"2.2\"/><line x1=\"184\" y1=\"74\" x2=\"250\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"2.2\"/><circle cx=\"52\" cy=\"184\" r=\"3.8\" fill=\"currentColor\"/><circle cx=\"184\" cy=\"52\" r=\"3.8\" fill=\"currentColor\"/><circle cx=\"184\" cy=\"74\" r=\"3.8\" fill=\"var(--bg-subtle, #ffffff)\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"250\" cy=\"140\" r=\"3.8\" fill=\"var(--bg-subtle, #ffffff)\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"66\" y=\"70\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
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
    "id": "mmap-2026-p0b-z12-2",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "12.2",
    "orderIndex": 13,
    "type": "text",
    "maxPoints": 2,
    "prompt": "Funkcja f jest określona następująco: f(x) = x + 2 dla x ∈ [−4, 2] oraz f(x) = −x + 5 dla x ∈ (2, 5). Uzupełnij zdania. Wpisz odpowiednie przedziały w wykropkowanych miejscach, aby zdania były prawdziwe.",
    "mathExpression": "f(x) = { x + 2 dla x ∈ [−4, 2];  −x + 5 dla x ∈ (2, 5) }",
    "figureSvg": "<svg viewBox=\"0 0 280 280\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji przedziałami: od punktu (-4, -2) do (2, 4) oraz od punktu otwartego (2, 3) do punktu otwartego (5, 0)\"><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"250\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"250\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"250\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"250\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"250\" y2=\"118\"/><line x1=\"30\" y1=\"162\" x2=\"250\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"250\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"250\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"250\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"250\" y2=\"250\"/></g><line x1=\"18\" y1=\"140\" x2=\"266\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"266,140 259,136 259,144\" fill=\"currentColor\"/><line x1=\"140\" y1=\"262\" x2=\"140\" y2=\"14\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,14 136,21 144,21\" fill=\"currentColor\"/><g stroke=\"currentColor\" stroke-width=\"1\"><line x1=\"30\" y1=\"137\" x2=\"30\" y2=\"143\"/><line x1=\"52\" y1=\"137\" x2=\"52\" y2=\"143\"/><line x1=\"74\" y1=\"137\" x2=\"74\" y2=\"143\"/><line x1=\"96\" y1=\"137\" x2=\"96\" y2=\"143\"/><line x1=\"118\" y1=\"137\" x2=\"118\" y2=\"143\"/><line x1=\"162\" y1=\"137\" x2=\"162\" y2=\"143\"/><line x1=\"184\" y1=\"137\" x2=\"184\" y2=\"143\"/><line x1=\"206\" y1=\"137\" x2=\"206\" y2=\"143\"/><line x1=\"228\" y1=\"137\" x2=\"228\" y2=\"143\"/><line x1=\"250\" y1=\"137\" x2=\"250\" y2=\"143\"/><line x1=\"137\" y1=\"30\" x2=\"143\" y2=\"30\"/><line x1=\"137\" y1=\"52\" x2=\"143\" y2=\"52\"/><line x1=\"137\" y1=\"74\" x2=\"143\" y2=\"74\"/><line x1=\"137\" y1=\"96\" x2=\"143\" y2=\"96\"/><line x1=\"137\" y1=\"118\" x2=\"143\" y2=\"118\"/><line x1=\"137\" y1=\"162\" x2=\"143\" y2=\"162\"/><line x1=\"137\" y1=\"184\" x2=\"143\" y2=\"184\"/><line x1=\"137\" y1=\"206\" x2=\"143\" y2=\"206\"/><line x1=\"137\" y1=\"228\" x2=\"143\" y2=\"228\"/><line x1=\"137\" y1=\"250\" x2=\"143\" y2=\"250\"/></g><g font-size=\"9\" fill=\"currentColor\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"30\" y=\"154\" text-anchor=\"middle\">−5</text><text x=\"52\" y=\"154\" text-anchor=\"middle\">−4</text><text x=\"74\" y=\"154\" text-anchor=\"middle\">−3</text><text x=\"96\" y=\"154\" text-anchor=\"middle\">−2</text><text x=\"118\" y=\"154\" text-anchor=\"middle\">−1</text><text x=\"134\" y=\"153\" text-anchor=\"end\">0</text><text x=\"162\" y=\"154\" text-anchor=\"middle\">1</text><text x=\"184\" y=\"154\" text-anchor=\"middle\">2</text><text x=\"206\" y=\"154\" text-anchor=\"middle\">3</text><text x=\"228\" y=\"154\" text-anchor=\"middle\">4</text><text x=\"250\" y=\"154\" text-anchor=\"middle\">5</text><text x=\"133\" y=\"33\" text-anchor=\"end\">5</text><text x=\"133\" y=\"55\" text-anchor=\"end\">4</text><text x=\"133\" y=\"77\" text-anchor=\"end\">3</text><text x=\"133\" y=\"99\" text-anchor=\"end\">2</text><text x=\"133\" y=\"121\" text-anchor=\"end\">1</text><text x=\"133\" y=\"165\" text-anchor=\"end\">−1</text><text x=\"133\" y=\"187\" text-anchor=\"end\">−2</text><text x=\"133\" y=\"209\" text-anchor=\"end\">−3</text><text x=\"133\" y=\"231\" text-anchor=\"end\">−4</text><text x=\"133\" y=\"253\" text-anchor=\"end\">−5</text></g><text x=\"263\" y=\"153\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"146\" y=\"22\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><line x1=\"52\" y1=\"184\" x2=\"184\" y2=\"52\" stroke=\"currentColor\" stroke-width=\"2.2\"/><line x1=\"184\" y1=\"74\" x2=\"250\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"2.2\"/><circle cx=\"52\" cy=\"184\" r=\"3.8\" fill=\"currentColor\"/><circle cx=\"184\" cy=\"52\" r=\"3.8\" fill=\"currentColor\"/><circle cx=\"184\" cy=\"74\" r=\"3.8\" fill=\"var(--bg-subtle, #ffffff)\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"250\" cy=\"140\" r=\"3.8\" fill=\"var(--bg-subtle, #ffffff)\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"66\" y=\"70\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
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
    "id": "mmap-2026-p0b-z13-1",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "13.1",
    "orderIndex": 14,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Funkcja liniowa f jest określona wzorem f(x) = ax + b, gdzie a i b są pewnymi liczbami rzeczywistymi. W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment wykresu funkcji f. Każdy z punktów przecięcia wykresu funkcji f z osiami układu współrzędnych ma obie współrzędne całkowite. Wykres funkcji f jest nachylony do osi Ox układu współrzędnych pod kątem o mierze α (zobacz rysunek). Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "figureSvg": "<svg viewBox=\"0 0 280 280\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji liniowej y = f(x) przechodzący przez punkty (-2, 0) i (0, -3), nachylony do osi Ox pod kątem rozwartym alfa\"><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"250\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"250\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"250\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"250\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"250\" y2=\"118\"/><line x1=\"30\" y1=\"162\" x2=\"250\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"250\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"250\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"250\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"250\" y2=\"250\"/></g><path d=\"M 96,140 L 118,140 A 22,22 0 0 0 83.8,121.7 Z\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"18\" y1=\"140\" x2=\"266\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"266,140 259,136 259,144\" fill=\"currentColor\"/><line x1=\"140\" y1=\"262\" x2=\"140\" y2=\"14\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,14 136,21 144,21\" fill=\"currentColor\"/><g stroke=\"currentColor\" stroke-width=\"1\"><line x1=\"30\" y1=\"137\" x2=\"30\" y2=\"143\"/><line x1=\"52\" y1=\"137\" x2=\"52\" y2=\"143\"/><line x1=\"74\" y1=\"137\" x2=\"74\" y2=\"143\"/><line x1=\"96\" y1=\"137\" x2=\"96\" y2=\"143\"/><line x1=\"118\" y1=\"137\" x2=\"118\" y2=\"143\"/><line x1=\"162\" y1=\"137\" x2=\"162\" y2=\"143\"/><line x1=\"184\" y1=\"137\" x2=\"184\" y2=\"143\"/><line x1=\"206\" y1=\"137\" x2=\"206\" y2=\"143\"/><line x1=\"228\" y1=\"137\" x2=\"228\" y2=\"143\"/><line x1=\"250\" y1=\"137\" x2=\"250\" y2=\"143\"/><line x1=\"137\" y1=\"30\" x2=\"143\" y2=\"30\"/><line x1=\"137\" y1=\"52\" x2=\"143\" y2=\"52\"/><line x1=\"137\" y1=\"74\" x2=\"143\" y2=\"74\"/><line x1=\"137\" y1=\"96\" x2=\"143\" y2=\"96\"/><line x1=\"137\" y1=\"118\" x2=\"143\" y2=\"118\"/><line x1=\"137\" y1=\"162\" x2=\"143\" y2=\"162\"/><line x1=\"137\" y1=\"184\" x2=\"143\" y2=\"184\"/><line x1=\"137\" y1=\"206\" x2=\"143\" y2=\"206\"/><line x1=\"137\" y1=\"228\" x2=\"143\" y2=\"228\"/><line x1=\"137\" y1=\"250\" x2=\"143\" y2=\"250\"/></g><g font-size=\"9\" fill=\"currentColor\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"30\" y=\"154\" text-anchor=\"middle\">−5</text><text x=\"52\" y=\"154\" text-anchor=\"middle\">−4</text><text x=\"74\" y=\"154\" text-anchor=\"middle\">−3</text><text x=\"96\" y=\"154\" text-anchor=\"middle\">−2</text><text x=\"118\" y=\"154\" text-anchor=\"middle\">−1</text><text x=\"134\" y=\"153\" text-anchor=\"end\">0</text><text x=\"162\" y=\"154\" text-anchor=\"middle\">1</text><text x=\"184\" y=\"154\" text-anchor=\"middle\">2</text><text x=\"206\" y=\"154\" text-anchor=\"middle\">3</text><text x=\"228\" y=\"154\" text-anchor=\"middle\">4</text><text x=\"250\" y=\"154\" text-anchor=\"middle\">5</text><text x=\"133\" y=\"33\" text-anchor=\"end\">5</text><text x=\"133\" y=\"55\" text-anchor=\"end\">4</text><text x=\"133\" y=\"77\" text-anchor=\"end\">3</text><text x=\"133\" y=\"99\" text-anchor=\"end\">2</text><text x=\"133\" y=\"121\" text-anchor=\"end\">1</text><text x=\"133\" y=\"165\" text-anchor=\"end\">−1</text><text x=\"133\" y=\"187\" text-anchor=\"end\">−2</text><text x=\"133\" y=\"209\" text-anchor=\"end\">−3</text><text x=\"133\" y=\"231\" text-anchor=\"end\">−4</text><text x=\"133\" y=\"253\" text-anchor=\"end\">−5</text></g><text x=\"263\" y=\"153\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"146\" y=\"22\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><line x1=\"26\" y1=\"35\" x2=\"171\" y2=\"252.5\" stroke=\"currentColor\" stroke-width=\"2.2\"/><text x=\"100\" y=\"129\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">α</text><text x=\"55\" y=\"48\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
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
    "id": "mmap-2026-p0b-z13-2",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "13.2",
    "orderIndex": 15,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Funkcja liniowa f jest określona wzorem f(x) = ax + b, gdzie a i b są pewnymi liczbami rzeczywistymi. W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment wykresu funkcji f, którego punkty przecięcia z osiami układu współrzędnych mają obie współrzędne całkowite, a wykres jest nachylony do osi Ox pod kątem α (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Tangens kąta o mierze α jest równy",
    "figureSvg": "<svg viewBox=\"0 0 280 280\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji liniowej y = f(x) przechodzący przez punkty (-2, 0) i (0, -3), nachylony do osi Ox pod kątem rozwartym alfa\"><g stroke=\"currentColor\" stroke-opacity=\"0.14\" stroke-width=\"0.8\"><line x1=\"30\" y1=\"30\" x2=\"30\" y2=\"250\"/><line x1=\"52\" y1=\"30\" x2=\"52\" y2=\"250\"/><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"250\"/><line x1=\"96\" y1=\"30\" x2=\"96\" y2=\"250\"/><line x1=\"118\" y1=\"30\" x2=\"118\" y2=\"250\"/><line x1=\"162\" y1=\"30\" x2=\"162\" y2=\"250\"/><line x1=\"184\" y1=\"30\" x2=\"184\" y2=\"250\"/><line x1=\"206\" y1=\"30\" x2=\"206\" y2=\"250\"/><line x1=\"228\" y1=\"30\" x2=\"228\" y2=\"250\"/><line x1=\"250\" y1=\"30\" x2=\"250\" y2=\"250\"/><line x1=\"30\" y1=\"30\" x2=\"250\" y2=\"30\"/><line x1=\"30\" y1=\"52\" x2=\"250\" y2=\"52\"/><line x1=\"30\" y1=\"74\" x2=\"250\" y2=\"74\"/><line x1=\"30\" y1=\"96\" x2=\"250\" y2=\"96\"/><line x1=\"30\" y1=\"118\" x2=\"250\" y2=\"118\"/><line x1=\"30\" y1=\"162\" x2=\"250\" y2=\"162\"/><line x1=\"30\" y1=\"184\" x2=\"250\" y2=\"184\"/><line x1=\"30\" y1=\"206\" x2=\"250\" y2=\"206\"/><line x1=\"30\" y1=\"228\" x2=\"250\" y2=\"228\"/><line x1=\"30\" y1=\"250\" x2=\"250\" y2=\"250\"/></g><path d=\"M 96,140 L 118,140 A 22,22 0 0 0 83.8,121.7 Z\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"18\" y1=\"140\" x2=\"266\" y2=\"140\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"266,140 259,136 259,144\" fill=\"currentColor\"/><line x1=\"140\" y1=\"262\" x2=\"140\" y2=\"14\" stroke=\"currentColor\" stroke-width=\"1.4\"/><polygon points=\"140,14 136,21 144,21\" fill=\"currentColor\"/><g stroke=\"currentColor\" stroke-width=\"1\"><line x1=\"30\" y1=\"137\" x2=\"30\" y2=\"143\"/><line x1=\"52\" y1=\"137\" x2=\"52\" y2=\"143\"/><line x1=\"74\" y1=\"137\" x2=\"74\" y2=\"143\"/><line x1=\"96\" y1=\"137\" x2=\"96\" y2=\"143\"/><line x1=\"118\" y1=\"137\" x2=\"118\" y2=\"143\"/><line x1=\"162\" y1=\"137\" x2=\"162\" y2=\"143\"/><line x1=\"184\" y1=\"137\" x2=\"184\" y2=\"143\"/><line x1=\"206\" y1=\"137\" x2=\"206\" y2=\"143\"/><line x1=\"228\" y1=\"137\" x2=\"228\" y2=\"143\"/><line x1=\"250\" y1=\"137\" x2=\"250\" y2=\"143\"/><line x1=\"137\" y1=\"30\" x2=\"143\" y2=\"30\"/><line x1=\"137\" y1=\"52\" x2=\"143\" y2=\"52\"/><line x1=\"137\" y1=\"74\" x2=\"143\" y2=\"74\"/><line x1=\"137\" y1=\"96\" x2=\"143\" y2=\"96\"/><line x1=\"137\" y1=\"118\" x2=\"143\" y2=\"118\"/><line x1=\"137\" y1=\"162\" x2=\"143\" y2=\"162\"/><line x1=\"137\" y1=\"184\" x2=\"143\" y2=\"184\"/><line x1=\"137\" y1=\"206\" x2=\"143\" y2=\"206\"/><line x1=\"137\" y1=\"228\" x2=\"143\" y2=\"228\"/><line x1=\"137\" y1=\"250\" x2=\"143\" y2=\"250\"/></g><g font-size=\"9\" fill=\"currentColor\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"3\" stroke-linejoin=\"round\"><text x=\"30\" y=\"154\" text-anchor=\"middle\">−5</text><text x=\"52\" y=\"154\" text-anchor=\"middle\">−4</text><text x=\"74\" y=\"154\" text-anchor=\"middle\">−3</text><text x=\"96\" y=\"154\" text-anchor=\"middle\">−2</text><text x=\"118\" y=\"154\" text-anchor=\"middle\">−1</text><text x=\"134\" y=\"153\" text-anchor=\"end\">0</text><text x=\"162\" y=\"154\" text-anchor=\"middle\">1</text><text x=\"184\" y=\"154\" text-anchor=\"middle\">2</text><text x=\"206\" y=\"154\" text-anchor=\"middle\">3</text><text x=\"228\" y=\"154\" text-anchor=\"middle\">4</text><text x=\"250\" y=\"154\" text-anchor=\"middle\">5</text><text x=\"133\" y=\"33\" text-anchor=\"end\">5</text><text x=\"133\" y=\"55\" text-anchor=\"end\">4</text><text x=\"133\" y=\"77\" text-anchor=\"end\">3</text><text x=\"133\" y=\"99\" text-anchor=\"end\">2</text><text x=\"133\" y=\"121\" text-anchor=\"end\">1</text><text x=\"133\" y=\"165\" text-anchor=\"end\">−1</text><text x=\"133\" y=\"187\" text-anchor=\"end\">−2</text><text x=\"133\" y=\"209\" text-anchor=\"end\">−3</text><text x=\"133\" y=\"231\" text-anchor=\"end\">−4</text><text x=\"133\" y=\"253\" text-anchor=\"end\">−5</text></g><text x=\"263\" y=\"153\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"146\" y=\"22\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y</text><line x1=\"26\" y1=\"35\" x2=\"171\" y2=\"252.5\" stroke=\"currentColor\" stroke-width=\"2.2\"/><text x=\"100\" y=\"129\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">α</text><text x=\"55\" y=\"48\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "2/3"
      },
      {
        "key": "B",
        "label": "3/2"
      },
      {
        "key": "C",
        "label": "(−2/3)"
      },
      {
        "key": "D",
        "label": "(−3/2)"
      }
    ],
    "pdfPage": 15,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0b-z14",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "14",
    "orderIndex": 16,
    "type": "open",
    "maxPoints": 4,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) wykresem funkcji kwadratowej f jest parabola o wierzchołku w punkcie W = (3, −2). Funkcja kwadratowa g jest określona za pomocą funkcji f wzorem g(x) = f(x + 1). Jednym z miejsc zerowych funkcji g jest liczba 0. Wyznacz wzór funkcji f w postaci ogólnej. Zapisz obliczenia.",
    "mathExpression": "W = (3, −2),  g(x) = f(x + 1),  g(0) = 0",
    "placeholder": "Zapisz postać kanoniczną f(x) = a(x − 3)² − 2, wyznacz a z warunku g(0) = f(1) = 0 i przekształć do postaci ogólnej...",
    "pdfPage": 16,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z15",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "15",
    "orderIndex": 17,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Ciąg (aₙ) jest określony wzorem aₙ = 3n + 5 dla każdej liczby naturalnej n ≥ 1. Trzywyrazowy ciąg (a₁, a₉, aₖ) jest geometryczny. Oblicz k. Zapisz obliczenia.",
    "mathExpression": "aₙ = 3n + 5,  (a₁, a₉, aₖ) — ciąg geometryczny",
    "placeholder": "Oblicz a₁ i a₉, zapisz równanie z własności ciągu geometrycznego (a₉)² = a₁ · aₖ i wyznacz k...",
    "pdfPage": 18,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z16",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "16",
    "orderIndex": 18,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Ciąg arytmetyczny (aₙ) jest określony dla każdej liczby naturalnej n ≥ 1. W tym ciągu a₁ = 1 oraz a₅ = 17. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Dziewiąty wyraz ciągu (aₙ) jest równy",
    "options": [
      {
        "key": "A",
        "label": "37"
      },
      {
        "key": "B",
        "label": "34"
      },
      {
        "key": "C",
        "label": "33"
      },
      {
        "key": "D",
        "label": "29"
      }
    ],
    "pdfPage": 19,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z17",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "17",
    "orderIndex": 19,
    "type": "numeric",
    "maxPoints": 1,
    "prompt": "Ciąg geometryczny (aₙ) jest określony dla każdej liczby naturalnej n ≥ 1. Wyrazy trzeci i szósty tego ciągu spełniają warunek a₃ · a₆ = 18. Uzupełnij zdanie. Wpisz odpowiednią liczbę w wykropkowanym miejscu, aby zdanie było prawdziwe.",
    "mathExpression": "Iloczyn a₂ · a₇ jest równy",
    "placeholder": "Wpisz liczbę...",
    "pdfPage": 19,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z18",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "18",
    "orderIndex": 20,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest trójkąt prostokątny ABC, w którym bok AC jest przeciwprostokątną oraz |BC| = 2 i |AC| = 2√10. Oznaczmy kąt BCA przez γ (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Sinus kąta γ jest równy",
    "figureSvg": "<svg viewBox=\"0 0 300 155\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Trójkąt prostokątny ABC o kącie prostym przy wierzchołku B, przyprostokątnej BC = 2, przeciwprostokątnej AC = 2√10 i kącie BCA = gamma\"><path d=\"M 252,28 L 226.6,39.8 A 28,28 0 0 0 252,56 Z\" fill=\"currentColor\" fill-opacity=\"0.16\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"36,128 252,128 252,28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"238\" y=\"114\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"245\" cy=\"121\" r=\"1.5\" fill=\"currentColor\"/><text x=\"26\" y=\"138\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"256\" y=\"138\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"254\" y=\"22\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"261\" y=\"84\" font-size=\"12\" fill=\"currentColor\">2</text><text x=\"122\" y=\"68\" font-size=\"12\" fill=\"currentColor\">2√10</text><text x=\"237\" y=\"50\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">γ</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "1/3"
      },
      {
        "key": "B",
        "label": "1 / √10"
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
    "id": "mmap-2026-p0b-z19",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "19",
    "orderIndex": 21,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Punkty A, B, C oraz D leżą na okręgu o środku w punkcie O. Punkt B leży na krótszym łuku AC. Kąt CDA ma miarę 50°, a kąt COB ma miarę 30° (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Miara kąta ostrego BOA jest równa",
    "figureSvg": "<svg viewBox=\"0 0 260 250\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Okrąg o środku O z punktami A, B, C, D na okręgu, kątem wpisanym CDA = 50 stopni i kątem środkowym COB = 30 stopni\"><path d=\"M 130,125 L 107.5,138 A 26,26 0 0 0 134.5,150.6 Z\" fill=\"currentColor\" fill-opacity=\"0.22\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M 135.9,158.5 A 34,34 0 0 0 151.9,151.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M 118.4,53.9 A 24,24 0 0 0 141.6,53.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"130\" cy=\"125\" r=\"92\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polyline points=\"50.3,171 130,33 189.1,195.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><polyline points=\"50.3,171 130,125 189.1,195.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"130\" y1=\"125\" x2=\"146\" y2=\"215.6\" stroke=\"currentColor\" stroke-width=\"1.6\"/><circle cx=\"130\" cy=\"125\" r=\"2.6\" fill=\"currentColor\"/><text x=\"126\" y=\"24\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"126\" y=\"114\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">O</text><text x=\"36\" y=\"177\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"145\" y=\"233\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"196\" y=\"205\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"121\" y=\"72\" font-size=\"11\" fill=\"currentColor\">50°</text><text x=\"139\" y=\"172\" font-size=\"11\" fill=\"currentColor\">30°</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "100°"
      },
      {
        "key": "B",
        "label": "70°"
      },
      {
        "key": "C",
        "label": "60°"
      },
      {
        "key": "D",
        "label": "50°"
      }
    ],
    "pdfPage": 21,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0b-z20",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "20",
    "orderIndex": 22,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Na płaszczyźnie dane są cztery proste: k, l, m oraz n. Proste k oraz l są równoległe. Prosta m przecina proste k oraz l w punktach – odpowiednio – A oraz C. Prosta n przecina proste k oraz l w punktach – odpowiednio – D oraz B. Odcinki AC i BD przecinają się w punkcie O. Ponadto |OA| = 12, |OB| = 6 oraz |OC| = 8 (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Odcinek OD ma długość",
    "figureSvg": "<svg viewBox=\"0 0 280 230\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Proste równoległe k i l przecięte prostymi m i n przecinającymi się w punkcie O, z zaznaczonymi długościami OA = 12, OB = 6 i OC = 8\"><line x1=\"92\" y1=\"16\" x2=\"62\" y2=\"214\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"222\" y1=\"16\" x2=\"192\" y2=\"214\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"32\" y1=\"198\" x2=\"245\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"47\" y1=\"55\" x2=\"236\" y2=\"139\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"80\" y=\"16\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">k</text><text x=\"210\" y=\"16\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">l</text><text x=\"22\" y=\"192\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">m</text><text x=\"42\" y=\"48\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">n</text><text x=\"91\" y=\"67\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">D</text><text x=\"75\" y=\"177\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">A</text><text x=\"221\" y=\"68\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">C</text><text x=\"210\" y=\"122\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">B</text><text x=\"152\" y=\"122\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">O</text><text x=\"116\" y=\"151\" font-size=\"11\" fill=\"currentColor\">12</text><text x=\"176\" y=\"79\" font-size=\"11\" fill=\"currentColor\">8</text><text x=\"176\" y=\"128\" font-size=\"11\" fill=\"currentColor\">6</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "16"
      },
      {
        "key": "B",
        "label": "10"
      },
      {
        "key": "C",
        "label": "9"
      },
      {
        "key": "D",
        "label": "4"
      }
    ],
    "pdfPage": 22,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0b-z21",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "21",
    "orderIndex": 23,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Dany jest trójkąt KLM, w którym |KM| = a oraz |LM| = b. Dwusieczna kąta LMK przecina bok KL w punkcie N (zobacz rysunek). Wykaż, że stosunek pola trójkąta KNM do pola trójkąta NLM jest równy a / b.",
    "mathExpression": "P_KNM / P_NLM = a / b",
    "figureSvg": "<svg viewBox=\"0 0 280 180\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Trójkąt KLM o bokach KM = a i LM = b z dwusieczną MN kąta LMK przecinającą bok KL w punkcie N\"><polygon points=\"36,150 244,150 112,30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"112\" y1=\"30\" x2=\"128.2\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path d=\"M 98.7,42.1 A 18,18 0 0 0 114.4,47.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M 114.9,51.8 A 22,22 0 0 0 128.3,44.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><text x=\"107\" y=\"21\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">M</text><text x=\"24\" y=\"164\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">K</text><text x=\"124\" y=\"166\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">N</text><text x=\"246\" y=\"164\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">L</text><text x=\"62\" y=\"85\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">a</text><text x=\"186\" y=\"85\" font-size=\"12\" font-style=\"italic\" fill=\"currentColor\">b</text></svg>",
    "placeholder": "Zapisz dowód z wykorzystaniem wzoru na pole trójkąta z sinusem kąta, własności dwusiecznej albo twierdzenia o dwusiecznej...",
    "pdfPage": 23,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2026-p0b-z22",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "22",
    "orderIndex": 24,
    "type": "numeric",
    "maxPoints": 1,
    "prompt": "W okrąg O o promieniu 9√3 wpisano trójkąt równoboczny T. Uzupełnij zdanie. Wpisz odpowiednią liczbę w wykropkowanym miejscu, aby zdanie było prawdziwe.",
    "mathExpression": "Bok trójkąta T ma długość",
    "placeholder": "Wpisz liczbę...",
    "pdfPage": 24,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z23",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "23",
    "orderIndex": 25,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Kąt α jest ostry i spełnia warunek (3 sin α + 4 cos α) / (4 cos α) = 6. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Tangens kąta α jest równy",
    "options": [
      {
        "key": "A",
        "label": "20/3"
      },
      {
        "key": "B",
        "label": "32/5"
      },
      {
        "key": "C",
        "label": "8/3"
      },
      {
        "key": "D",
        "label": "5/8"
      }
    ],
    "pdfPage": 24,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z24-1",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "24.1",
    "orderIndex": 26,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) punkty A = (0, −3), B = (2, 1) oraz C = (0, 2) są wierzchołkami trójkąta prostokątnego. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Pole trójkąta ABC jest równe",
    "options": [
      {
        "key": "A",
        "label": "10"
      },
      {
        "key": "B",
        "label": "6"
      },
      {
        "key": "C",
        "label": "5"
      },
      {
        "key": "D",
        "label": "3"
      }
    ],
    "pdfPage": 25,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z24-2",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "24.2",
    "orderIndex": 27,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) punkty A = (0, −3), B = (2, 1) oraz C = (0, 2) są wierzchołkami trójkąta prostokątnego. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Środek okręgu opisanego na trójkącie ABC ma współrzędne",
    "options": [
      {
        "key": "A",
        "label": "(0, −1/2)"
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
        "label": "(2/3, 0)"
      }
    ],
    "pdfPage": 25,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z25",
    "sheetId": "mat-2026-f2023-podst-maj-b",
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
    "id": "mmap-2026-p0b-z26",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "26",
    "orderIndex": 29,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) dana jest prosta k o równaniu y = −1/3 x + 2. Prosta l jest równoległa do prostej k i przechodzi przez punkt (2, −2). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Prosta l przecina oś Oy w punkcie",
    "options": [
      {
        "key": "A",
        "label": "(0, −1)"
      },
      {
        "key": "B",
        "label": "(0, −3)"
      },
      {
        "key": "C",
        "label": "(0, −1/2)"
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
    "id": "mmap-2026-p0b-z27",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "27",
    "orderIndex": 30,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Dany jest ostrosłup prawidłowy czworokątny, w którym przekątna podstawy ma długość 8√3. Krawędź boczna tego ostrosłupa jest nachylona do płaszczyzny podstawy pod kątem 30°. Oblicz objętość tego ostrosłupa. Zapisz obliczenia.",
    "mathExpression": "d = 8√3,  α = 30°",
    "placeholder": "Oblicz pole podstawy, wysokość H ostrosłupa oraz objętość V = 1/3 · Pp · H...",
    "pdfPage": 27,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z28",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "28",
    "orderIndex": 31,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Stożek i walec mają równe wysokości. Promień podstawy stożka jest dwa razy większy od promienia podstawy walca. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Stosunek objętości stożka do objętości walca jest równy",
    "options": [
      {
        "key": "A",
        "label": "4/3"
      },
      {
        "key": "B",
        "label": "2/3"
      },
      {
        "key": "C",
        "label": "1/6"
      },
      {
        "key": "D",
        "label": "1/12"
      }
    ],
    "pdfPage": 28,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z29",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "29",
    "orderIndex": 32,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Wszystkich liczb naturalnych trzycyfrowych nieparzystych, w których zapisie dziesiętnym występują tylko cyfry 0, 1, 2, 3, 4, 5, 6 (np.: 321, 555), jest",
    "options": [
      {
        "key": "A",
        "label": "7 · 7 · 7"
      },
      {
        "key": "B",
        "label": "7 · 7 · 3"
      },
      {
        "key": "C",
        "label": "6 · 7 · 7"
      },
      {
        "key": "D",
        "label": "6 · 7 · 3"
      }
    ],
    "pdfPage": 28,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z30",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "30",
    "orderIndex": 33,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Dane są dwa zbiory cyfr: X = {1, 3, 5, 7, 9} oraz Y = {0, 2, 4, 6, 8}. Losujemy jedną cyfrę ze zbioru X, a następnie losujemy jedną cyfrę ze zbioru Y. Następnie zapisujemy liczbę dwucyfrową w ten sposób, że cyfra wylosowana ze zbioru X jest cyfrą dziesiątek, a cyfra wylosowana ze zbioru Y jest cyfrą jedności tej liczby dwucyfrowej. Oblicz prawdopodobieństwo zdarzenia A polegającego na tym, że otrzymana w ten sposób liczba dwucyfrowa będzie podzielna przez 6. Zapisz obliczenia.",
    "mathExpression": "X = {1, 3, 5, 7, 9},  Y = {0, 2, 4, 6, 8}",
    "placeholder": "Wyznacz moc zbioru Ω, wypisz zdarzenia sprzyjające zdarzeniu A i oblicz P(A) = |A| / |Ω|...",
    "pdfPage": 29,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z31",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "31",
    "orderIndex": 34,
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Nauczyciel matematyki po każdym sprawdzianie porównuje wyniki uzyskane przez uczniów dwóch klas: klasy IV A oraz klasy IV B. Na dwóch poniższych diagramach przedstawiono wyniki sprawdzianu ze statystyki, jakie uzyskali uczniowie tych klas. Na osiach poziomych podano oceny, które uzyskali uczniowie tych klas, a na osiach pionowych podano liczbę uczniów, którzy otrzymali daną ocenę. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "figureSvg": "<svg viewBox=\"0 0 420 205\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Dwa diagramy słupkowe ocen ze sprawdzianu: klasa IV A (oceny 1:1, 2:6, 3:3, 4:3, 5:6, 6:1) oraz klasa IV B (oceny 1:1, 2:3, 3:6, 4:6, 5:3, 6:1)\"><text x=\"111\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">klasa IV A</text><g stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"0.9\"><line x1=\"36\" y1=\"148\" x2=\"186\" y2=\"148\"/><line x1=\"36\" y1=\"131\" x2=\"186\" y2=\"131\"/><line x1=\"36\" y1=\"114\" x2=\"186\" y2=\"114\"/><line x1=\"36\" y1=\"97\" x2=\"186\" y2=\"97\"/><line x1=\"36\" y1=\"80\" x2=\"186\" y2=\"80\"/><line x1=\"36\" y1=\"63\" x2=\"186\" y2=\"63\"/><line x1=\"36\" y1=\"46\" x2=\"186\" y2=\"46\"/></g><line x1=\"36\" y1=\"38\" x2=\"36\" y2=\"165\" stroke=\"currentColor\" stroke-width=\"1.4\"/><line x1=\"36\" y1=\"165\" x2=\"186\" y2=\"165\" stroke=\"currentColor\" stroke-width=\"1.4\"/><g font-size=\"10\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"30\" y=\"168\">0</text><text x=\"30\" y=\"151\">1</text><text x=\"30\" y=\"134\">2</text><text x=\"30\" y=\"117\">3</text><text x=\"30\" y=\"100\">4</text><text x=\"30\" y=\"83\">5</text><text x=\"30\" y=\"66\">6</text><text x=\"30\" y=\"49\">7</text></g><g fill=\"currentColor\" fill-opacity=\"0.26\" stroke=\"currentColor\" stroke-width=\"1.1\"><rect x=\"45\" y=\"148\" width=\"20\" height=\"17\"/><rect x=\"68\" y=\"63\" width=\"20\" height=\"102\"/><rect x=\"91\" y=\"114\" width=\"20\" height=\"51\"/><rect x=\"114\" y=\"114\" width=\"20\" height=\"51\"/><rect x=\"137\" y=\"63\" width=\"20\" height=\"102\"/><rect x=\"160\" y=\"148\" width=\"20\" height=\"17\"/></g><g font-size=\"10\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"55\" y=\"180\">1</text><text x=\"78\" y=\"180\">2</text><text x=\"101\" y=\"180\">3</text><text x=\"124\" y=\"180\">4</text><text x=\"147\" y=\"180\">5</text><text x=\"170\" y=\"180\">6</text><text x=\"111\" y=\"196\" font-size=\"10\">ocena</text></g><text x=\"13\" y=\"105\" font-size=\"10\" fill=\"currentColor\" text-anchor=\"middle\" transform=\"rotate(-90 13 105)\">liczba uczniów</text><text x=\"321\" y=\"22\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">klasa IV B</text><g stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"0.9\"><line x1=\"246\" y1=\"148\" x2=\"396\" y2=\"148\"/><line x1=\"246\" y1=\"131\" x2=\"396\" y2=\"131\"/><line x1=\"246\" y1=\"114\" x2=\"396\" y2=\"114\"/><line x1=\"246\" y1=\"97\" x2=\"396\" y2=\"97\"/><line x1=\"246\" y1=\"80\" x2=\"396\" y2=\"80\"/><line x1=\"246\" y1=\"63\" x2=\"396\" y2=\"63\"/><line x1=\"246\" y1=\"46\" x2=\"396\" y2=\"46\"/></g><line x1=\"246\" y1=\"38\" x2=\"246\" y2=\"165\" stroke=\"currentColor\" stroke-width=\"1.4\"/><line x1=\"246\" y1=\"165\" x2=\"396\" y2=\"165\" stroke=\"currentColor\" stroke-width=\"1.4\"/><g font-size=\"10\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"240\" y=\"168\">0</text><text x=\"240\" y=\"151\">1</text><text x=\"240\" y=\"134\">2</text><text x=\"240\" y=\"117\">3</text><text x=\"240\" y=\"100\">4</text><text x=\"240\" y=\"83\">5</text><text x=\"240\" y=\"66\">6</text><text x=\"240\" y=\"49\">7</text></g><g fill=\"currentColor\" fill-opacity=\"0.26\" stroke=\"currentColor\" stroke-width=\"1.1\"><rect x=\"255\" y=\"148\" width=\"20\" height=\"17\"/><rect x=\"278\" y=\"114\" width=\"20\" height=\"51\"/><rect x=\"301\" y=\"63\" width=\"20\" height=\"102\"/><rect x=\"324\" y=\"63\" width=\"20\" height=\"102\"/><rect x=\"347\" y=\"114\" width=\"20\" height=\"51\"/><rect x=\"370\" y=\"148\" width=\"20\" height=\"17\"/></g><g font-size=\"10\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"265\" y=\"180\">1</text><text x=\"288\" y=\"180\">2</text><text x=\"311\" y=\"180\">3</text><text x=\"334\" y=\"180\">4</text><text x=\"357\" y=\"180\">5</text><text x=\"380\" y=\"180\">6</text><text x=\"321\" y=\"196\" font-size=\"10\">ocena</text></g><text x=\"223\" y=\"105\" font-size=\"10\" fill=\"currentColor\" text-anchor=\"middle\" transform=\"rotate(-90 223 105)\">liczba uczniów</text></svg>",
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
    "id": "mmap-2026-p0b-z32",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "32",
    "orderIndex": 35,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Średnia arytmetyczna trzech liczb: a, b, c, jest równa 2. Średnia arytmetyczna czterech liczb: d, e, f, g, jest równa 5,5. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Średnia arytmetyczna siedmiu liczb: a, b, c, d, e, f, g, jest równa",
    "options": [
      {
        "key": "A",
        "label": "4,25"
      },
      {
        "key": "B",
        "label": "4"
      },
      {
        "key": "C",
        "label": "3,75"
      },
      {
        "key": "D",
        "label": "3,5"
      }
    ],
    "pdfPage": 31,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z33-1",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "33.1",
    "orderIndex": 36,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W chwili t = 0 z poziomu ziemi wyrzucono piłeczkę pionowo do góry. Przyjmijmy, że wysokość h, na której znajduje się piłeczka w danej chwili t, jest określona wzorem h(t) = −4,9t² + 14,7t, gdzie: czas t jest wyrażony w sekundach (s) i zmienia się od 0 do chwili pierwszego uderzenia piłeczki o ziemię; wysokość h jest wyrażona w metrach i jest liczona względem poziomu ziemi. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Wyrzucona piłeczka po raz pierwszy uderzy w ziemię w chwili",
    "options": [
      {
        "key": "A",
        "label": "t = 3 s"
      },
      {
        "key": "B",
        "label": "t = 2,5 s"
      },
      {
        "key": "C",
        "label": "t = 2 s"
      },
      {
        "key": "D",
        "label": "t = 1,5 s"
      }
    ],
    "pdfPage": 32,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2026-p0b-z33-2",
    "sheetId": "mat-2026-f2023-podst-maj-b",
    "taskNumber": "33.2",
    "orderIndex": 37,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W chwili t = 0 z poziomu ziemi wyrzucono piłeczkę pionowo do góry. Wysokość h (w metrach) względem poziomu ziemi w danej chwili t (w sekundach, od 0 do chwili pierwszego uderzenia o ziemię) określa wzór h(t) = −4,9t² + 14,7t. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Wyrzucona piłeczka osiągnęła największą wysokość w chwili",
    "options": [
      {
        "key": "A",
        "label": "t = 3 s"
      },
      {
        "key": "B",
        "label": "t = 2,5 s"
      },
      {
        "key": "C",
        "label": "t = 2 s"
      },
      {
        "key": "D",
        "label": "t = 1,5 s"
      }
    ],
    "pdfPage": 33,
    "requiresPdfReference": false
  }
];

  const ANSWER_KEYS = {
  "mmap-2026-p0b-z1": {
    "taskId": "mmap-2026-p0b-z1",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 2",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Łączymy iloczyn pierwiastków kwadratowych pod jednym pierwiastkiem i zamieniamy potęgę 2⁻¹ na ułamek.",
      "steps": [
        "Krok 1: Korzystamy z własności √a · √b = √(a · b): √(25/8) · √2 = √(25/8 · 2) = √(25/4) = 5/2.",
        "Krok 2: Z definicji potęgi o wykładniku ujemnym mamy 2⁻¹ = 1/2.",
        "Krok 3: Dodajemy oba składniki: 5/2 + 1/2 = 6/2 = 3, co odpowiada odpowiedzi B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2026-p0b-z2": {
    "taskId": "mmap-2026-p0b-z2",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 3",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Obliczamy kapitał końcowy ze wzoru na procent składany i odejmujemy wpłacony kapitał początkowy.",
      "steps": [
        "Krok 1: Po pierwszym roku kapitał rośnie o 6%: 10 000 zł · 1,06 = 10 600 zł.",
        "Krok 2: Po drugim roku bank dolicza 6% od bieżącego kapitału: 10 600 zł · 1,06 = 11 236 zł.",
        "Krok 3: Łączna wartość doliczonych odsetek wynosi 11 236 zł − 10 000 zł = 1236 zł (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2026-p0b-z3": {
    "taskId": "mmap-2026-p0b-z3",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 3",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zamieniamy pierwiastki na potęgi o wykładniku wymiernym i stosujemy prawa działań na potęgach.",
      "steps": [
        "Krok 1: Zapisujemy wewnętrzny iloczyn w postaci potęgi liczby 5: 5 · √5 = 5¹ · 5^(1/2) = 5^(1 + 1/2) = 5^(3/2).",
        "Krok 2: Zewnętrzny pierwiastek kwadratowy odpowiada podniesieniu do potęgi 1/2: √(5^(3/2)) = (5^(3/2))^(1/2) = 5^(3/2 · 1/2) = 5^(3/4).",
        "Krok 3: Otrzymujemy 5^(3/4), czyli odpowiedź D."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2026-p0b-z4": {
    "taskId": "mmap-2026-p0b-z4",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 4",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Stosujemy wzór na różnicę logarytmów o tej samej podstawie: logₐ x − logₐ y = logₐ(x / y).",
      "steps": [
        "Krok 1: Łączymy logarytmy o podstawie 8: log₈ 4 − log₈ 32 = log₈(4 / 32) = log₈(1/8).",
        "Krok 2: Z definicji logarytmu szukamy wykładnika p takiego, że 8ᵖ = 1/8 = 8⁻¹.",
        "Krok 3: Stąd log₈(1/8) = −1, co odpowiada odpowiedzi C."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2026-p0b-z5": {
    "taskId": "mmap-2026-p0b-z5",
    "officialAnswer": "PP (s1: P, s2: P)",
    "acceptedValues": [
      "PP"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 4",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (PP).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Przekształcamy 4¹² · 5²⁴ do potęgi liczby 10, korzystając z 4 = 2².",
      "steps": [
        "Krok 1: Zapisujemy 4¹² = (2²)¹² = 2²⁴, więc 4¹² · 5²⁴ = 2²⁴ · 5²⁴ = (2 · 5)²⁴ = 10²⁴.",
        "Krok 2: Liczba 10²⁴ = 20 · 5 · 10²² jest podzielna przez 20 (można też zauważyć, że dzieli się przez 4 i przez 5, a NWD(4, 5) = 1), więc pierwsze stwierdzenie jest prawdziwe (P).",
        "Krok 3: Liczba 10²⁴ w zapisie dziesiętnym składa się z cyfry 1 oraz 24 zer, czyli ma 1 + 24 = 25 cyfr, więc drugie stwierdzenie również jest prawdziwe (P)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (PP)."
    }
  },
  "mmap-2026-p0b-z6": {
    "taskId": "mmap-2026-p0b-z6",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 5",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zwijamy wyrażenie x² + 10x + 25 wzorem skróconego mnożenia do kwadratu sumy (x + 5)².",
      "steps": [
        "Krok 1: Zauważamy, że x² + 10x + 25 = x² + 2 · x · 5 + 5² = (x + 5)².",
        "Krok 2: Podstawiamy x = √2 − 5: (x + 5)² = (√2 − 5 + 5)² = (√2)² = 2.",
        "Krok 3: Wartość wyrażenia wynosi 2, co odpowiada odpowiedzi B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2026-p0b-z7": {
    "taskId": "mmap-2026-p0b-z7",
    "officialAnswer": "Dowód: 7n² + 21n = 7n(n + 3); dla każdej liczby całkowitej n jedna z liczb n, n + 3 jest parzysta, więc iloczyn n(n + 3) dzieli się przez 2, a cała liczba dzieli się przez 7 · 2 = 14.",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 6–8",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – przeprowadzenie pełnego rozumowania, tj. uzasadnienie, że liczba 7n² + 21n jest podzielna przez 7 i przez 2 LUB rozpatrzenie przypadku n = 2k (uzasadnienie podzielności 7·(2k)² + 21·(2k) przez 14) oraz przypadku n = 2k + 1 (uzasadnienie podzielności 7·(2k + 1)² + 21·(2k + 1) przez 14).",
      "1 pkt – uzasadnienie podzielności liczby 7n² + 21n tylko przez 7 ALBO tylko przez 2, ALBO pełne uzasadnienie tylko dla przypadku n = 2k, ALBO pełne uzasadnienie tylko dla przypadku n = 2k + 1.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. sprawdzenie tylko wybranych wartości n), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób II oraz Sposób III, str. 7 zasad oceniania).",
      "steps": [
        "Krok 1: Wyłączamy wspólny czynnik 7n przed nawias i zapisujemy liczbę 7n² + 21n w postaci iloczynu: 7n² + 21n = 7n(n + 3).",
        "Krok 2: Jeśli liczba całkowita n jest parzysta, to liczba n + 3 jest nieparzysta; jeśli n jest nieparzysta, to n + 3 jest parzysta. W każdym przypadku jeden z czynników n albo n + 3 jest parzysty.",
        "Krok 3: Wynika stąd, że iloczyn n(n + 3) jest podzielny przez 2, zatem liczba 7n(n + 3) jest podzielna przez 7 · 2 = 14. To należało wykazać."
      ],
      "pointsBreakdown": "Zadanie otwarte dowodowe (0–2 pkt) — wymaga ręcznej oceny według oficjalnych kryteriów CKE."
    }
  },
  "mmap-2026-p0b-z8": {
    "taskId": "mmap-2026-p0b-z8",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 8",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy pierwiastki równania w postaci iloczynowej i przyrównujemy ich sumę do zera.",
      "steps": [
        "Krok 1: Iloczyn 3(x + 3)(x − m)(2x + 4) = 0 wtedy i tylko wtedy, gdy x + 3 = 0 lub x − m = 0 lub 2x + 4 = 0.",
        "Krok 2: Otrzymujemy rozwiązania x = −3, x = m oraz x = −2.",
        "Krok 3: Ponieważ suma wszystkich rozwiązań jest równa 0, musi zachodzić (−3) + m + (−2) = 0 (gdyż dla m = −3 lub m = −2 suma różnych rozwiązań wynosiłaby −5 ≠ 0), skąd m = 5 (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2026-p0b-z9": {
    "taskId": "mmap-2026-p0b-z9",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 8",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy dziedzinę równania wymiernego i rozwiązujemy proporcję przez mnożenie na krzyż.",
      "steps": [
        "Krok 1: Mianownik musi być różny od zera: 3x − 1 ≠ 0, czyli x ≠ 1/3.",
        "Krok 2: Mnożymy proporcję na krzyż: 5(x + 2) = 2(3x − 1) ⇒ 5x + 10 = 6x − 2.",
        "Krok 3: Przenosimy niewiadome na jedną stronę: x = 12 (należy do dziedziny), co odpowiada odpowiedzi B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2026-p0b-z10": {
    "taskId": "mmap-2026-p0b-z10",
    "officialAnswer": "x ∈ (−∞, −4/3] ∪ [2, +∞)",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 9–12",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i poprawny wynik: (−∞, −4/3] ∪ [2, +∞) ALBO przedstawienie zbioru rozwiązań w postaci graficznej z poprawnie zaznaczonymi końcami przedziałów.",
      "1 pkt – obliczenie pierwiastków trójmianu kwadratowego 3x² − 2x − 8: x₁ = −4/3 oraz x₂ = 2.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. podzielenie obu stron przez 3x + 4 bez rozpatrzenia jego znaku), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 10 zasad oceniania).",
      "steps": [
        "Krok 1: Przenosimy wszystkie wyrazy na lewą stronę: 3x² − 2x − 8 ≥ 0.",
        "Krok 2: Obliczamy wyróżnik trójmianu kwadratowego 3x² − 2x − 8: Δ = (−2)² − 4 · 3 · (−8) = 4 + 96 = 100, skąd √Δ = 10.",
        "Krok 3: Wyznaczamy miejsca zerowe: x₁ = (2 − 10) / 6 = −8/6 = −4/3 oraz x₂ = (2 + 10) / 6 = 12/6 = 2.",
        "Krok 4: Współczynnik kierunkowy a = 3 > 0 (ramiona paraboli skierowane do góry), więc wartości nieujemne przyjmowane są dla x ∈ (−∞, −4/3] ∪ [2, +∞)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga ręcznej oceny zapisu obliczeń."
    }
  },
  "mmap-2026-p0b-z11": {
    "taskId": "mmap-2026-p0b-z11",
    "officialAnswer": "78 biletów ulgowych",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 13–14",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i poprawny wynik: 78.",
      "1 pkt – zapisanie układu równań (x + y = 200 oraz 0,75 · (35x + 25y) = 4665) ALBO równania z jedną niewiadomą (np. 35(200 − y) + 25y = 4665 / 0,75) pozwalającego obliczyć liczbę biletów.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 14 zasad oceniania).",
      "steps": [
        "Krok 1: Oznaczamy przez x liczbę biletów normalnych, a przez y liczbę biletów ulgowych. Łącznie sprzedano 200 biletów: x + y = 200.",
        "Krok 2: Po opłaceniu kosztów stanowiących 25% wpływów pozostało 75% przychodu, czyli 0,75 · (35x + 25y) = 4665.",
        "Krok 3: Wyznaczamy x = 200 − y i dzielimy drugie równanie przez 0,75: 35(200 − y) + 25y = 4665 / 0,75 = 6220.",
        "Krok 4: Upraszczamy: 7000 − 35y + 25y = 6220 ⇒ −10y = −780 ⇒ y = 78. Sprzedano 78 biletów ulgowych."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga ręcznej oceny zapisu obliczeń."
    }
  },
  "mmap-2026-p0b-z12-1": {
    "taskId": "mmap-2026-p0b-z12-1",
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
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 15",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – poprawne uzupełnienie dwóch zdań (1 oraz 4).",
      "1 pkt – poprawne uzupełnienie jednego zdania.",
      "0 pkt – brak spełnienia powyższych kryteriów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Odczytujemy rozwiązanie równania f(x) = 3 oraz maksimum w przedziale [2, 3] z wykresu i wzoru funkcji przedziałami.",
      "steps": [
        "Krok 1: Dla x ∈ [−4, 2] mamy f(x) = x + 2 = 3 ⇔ x = 1. Na przedziale (2, 5) wzór −x + 5 = 3 daje x = 2, ale punkt (2, 3) jest otwarty (2 ∉ (2, 5)). Jedynym rozwiązaniem jest więc liczba 1.",
        "Krok 2: W przedziale [2, 3] funkcja osiąga dla x = 2 wartość f(2) = 2 + 2 = 4 (punkt zamalowany), a dla x ∈ (2, 3] przyjmuje wartości mniejsze niż 3. Największą wartością jest 4."
      ],
      "pointsBreakdown": "1 pkt za każde poprawnie uzupełnione zdanie (łącznie 0–2 pkt)."
    }
  },
  "mmap-2026-p0b-z12-2": {
    "taskId": "mmap-2026-p0b-z12-2",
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
        "label": "Zbiór argumentów dla f(x) > 1",
        "points": 1
      }
    },
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 16",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – poprawne uzupełnienie dwóch zdań (1. [−2, 4] oraz 2. (−1, 4)).",
      "1 pkt – poprawne uzupełnienie jednego zdania.",
      "0 pkt – brak spełnienia powyższych kryteriów.",
      "Uwaga CKE: Uzupełnienie uznaje się za poprawne tylko wtedy, gdy zapisane krańce przedziału są poprawne i można jednoznacznie ustalić, czy przedział jest otwarty czy domknięty."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy zbiór wartości oraz przedział argumentów spełniających f(x) > 1 na podstawie wykresu funkcji f.",
      "steps": [
        "Krok 1: Pierwszy fragment wykresu przebiega od punktu zamalowanego (−4, −2) do punktu zamalowanego (2, 4), przyjmując wszystkie wartości z przedziału [−2, 4]. Drugi fragment przyjmuje wartości z (0, 3) ⊂ [−2, 4], więc zbiór wartości to [−2, 4].",
        "Krok 2: Wartości f(x) > 1 funkcja przyjmuje na pierwszym odcinku dla x + 2 > 1 ⇒ x ∈ (−1, 2], a na drugim odcinku dla −x + 5 > 1 ⇒ x ∈ (2, 4).",
        "Krok 3: Suma obu przedziałów to (−1, 2] ∪ (2, 4) = (−1, 4)."
      ],
      "pointsBreakdown": "1 pkt za każde poprawnie uzupełnione zdanie (łącznie 0–2 pkt)."
    }
  },
  "mmap-2026-p0b-z13-1": {
    "taskId": "mmap-2026-p0b-z13-1",
    "officialAnswer": "FF (s1: F, s2: F)",
    "acceptedValues": [
      "FF"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 17",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (FF).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Określamy znaki współczynników a oraz b z monotoniczności wykresu funkcji liniowej i punktu przecięcia z osią Oy.",
      "steps": [
        "Krok 1: Wykres funkcji liniowej f jest malejący (opada od lewej do prawej), więc współczynnik kierunkowy a < 0 (stwierdzenie pierwsze jest fałszywe: F).",
        "Krok 2: Wykres przecina oś Oy w punkcie (0, −3), zatem wyraz wolny b = −3 < 0 (stwierdzenie drugie jest fałszywe: F)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (FF)."
    }
  },
  "mmap-2026-p0b-z13-2": {
    "taskId": "mmap-2026-p0b-z13-2",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 17",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Tangens kąta nachylenia wykresu funkcji liniowej f(x) = ax + b do dodatniego zwrotu osi Ox jest równy współczynnikowi kierunkowemu a.",
      "steps": [
        "Krok 1: Z wykresu odczytujemy punkty przecięcia z osiami o współrzędnych całkowitych: (−2, 0) oraz (0, −3).",
        "Krok 2: Obliczamy współczynnik kierunkowy prostej: a = (−3 − 0) / (0 − (−2)) = −3/2.",
        "Krok 3: Ponieważ tg α = a, otrzymujemy tg α = −3/2, co odpowiada odpowiedzi D."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2026-p0b-z14": {
    "taskId": "mmap-2026-p0b-z14",
    "officialAnswer": "f(x) = 1/2 x² − 3x + 5/2",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 18–23",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "4 pkt – zastosowanie poprawnej metody i poprawny wynik: f(x) = 1/2 x² − 3x + 5/2.",
      "3 pkt – spełnienie jednego z kryteriów za 2 pkt oraz obliczenie wartości jednego ze współczynników a, b lub c funkcji f (a = 1/2 lub b = −3, lub c = 5/2).",
      "2 pkt – zapisanie postaci kanonicznej f(x) = a(x − 3)² − 2 oraz wskazanie, że miejscem zerowym f jest 1 ALBO zapisanie f(x) = a(x − 1)(x − 5) ALBO równania dla a z postaci kanonicznej/iloczynowej funkcji g ALBO układu trzech niezależnych równań na a, b, c.",
      "1 pkt – zapisanie f(x) = a(x − 3)² − 2 ALBO wskazanie miejsca zerowego f (1), wierzchołka g (2, −2), drugiego miejsca zerowego g (4) ALBO układu dwóch niezależnych równań na a, b, c.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 20 zasad oceniania).",
      "steps": [
        "Krok 1: Z postaci kanonicznej funkcji kwadratowej o wierzchołku W = (3, −2) mamy f(x) = a(x − 3)² − 2, gdzie a ≠ 0.",
        "Krok 2: Ponieważ liczba 0 jest miejscem zerowym funkcji g(x) = f(x + 1), więc g(0) = 0 ⇒ f(0 + 1) = 0 ⇒ f(1) = 0.",
        "Krok 3: Podstawiamy x = 1 do wzoru funkcji f: a(1 − 3)² − 2 = 0 ⇒ 4a − 2 = 0 ⇒ a = 1/2.",
        "Krok 4: Zapisujemy wzór i przekształcamy do postaci ogólnej: f(x) = 1/2 (x − 3)² − 2 = 1/2 (x² − 6x + 9) − 2 = 1/2 x² − 3x + 5/2."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — wymaga ręcznej oceny zapisu obliczeń."
    }
  },
  "mmap-2026-p0b-z15": {
    "taskId": "mmap-2026-p0b-z15",
    "officialAnswer": "k = 41",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 24–25",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "3 pkt – zastosowanie poprawnej metody i poprawny wynik: k = 41.",
      "2 pkt – obliczenie wszystkich wyrazów ciągu geometrycznego: (8, 32, 128) ALBO zapisanie równania z jedną niewiadomą k wynikającego z własności ciągu geometrycznego, np. 32² = 8 · (3k + 5).",
      "1 pkt – obliczenie wyrazów a₁ oraz a₉ (a₁ = 8, a₉ = 32) ALBO zapisanie związku (a₉)² = a₁ · aₖ.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 24 zasad oceniania).",
      "steps": [
        "Krok 1: Ze wzoru ogólnego aₙ = 3n + 5 obliczamy wyrazy a₁ oraz a₉: a₁ = 3 · 1 + 5 = 8 oraz a₉ = 3 · 9 + 5 = 32.",
        "Krok 2: Iloraz trzywyrazowego ciągu geometrycznego (8, 32, aₖ) wynosi q = 32 / 8 = 4.",
        "Krok 3: Obliczamy trzeci wyraz tego ciągu: aₖ = 32 · 4 = 128.",
        "Krok 4: Z wzoru na n-ty wyraz mamy 3k + 5 = 128 ⇒ 3k = 123 ⇒ k = 41."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — wymaga ręcznej oceny zapisu obliczeń."
    }
  },
  "mmap-2026-p0b-z16": {
    "taskId": "mmap-2026-p0b-z16",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 25",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy różnicę r ciągu arytmetycznego ze wzoru a₅ = a₁ + 4r, a następnie obliczamy a₉.",
      "steps": [
        "Krok 1: Ze wzoru na n-ty wyraz ciągu arytmetycznego: a₅ = a₁ + 4r ⇒ 17 = 1 + 4r ⇒ 4r = 16 ⇒ r = 4.",
        "Krok 2: Obliczamy dziewiąty wyraz: a₉ = a₁ + 8r = 1 + 8 · 4 = 33 (lub a₉ = a₅ + 4r = 17 + 16 = 33).",
        "Krok 3: Prawidłowa jest odpowiedź C."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2026-p0b-z17": {
    "taskId": "mmap-2026-p0b-z17",
    "officialAnswer": "18",
    "acceptedValues": [
      "18"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 26",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – poprawne uzupełnienie zdania (18).",
      "0 pkt – brak spełnienia powyższego kryterium."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zapisujemy wyrazy ciągu geometrycznego przez a₁ i iloraz q, aby porównać iloczyny a₂ · a₇ oraz a₃ · a₆.",
      "steps": [
        "Krok 1: Dla ciągu geometrycznego mamy a₃ = a₁ · q² oraz a₆ = a₁ · q⁵, więc a₃ · a₆ = a₁² · q⁷ = 18.",
        "Krok 2: Analogicznie a₂ = a₁ · q oraz a₇ = a₁ · q⁶, skąd a₂ · a₇ = a₁² · q⁷.",
        "Krok 3: Ponieważ oba iloczyny są równe a₁² · q⁷ (indeksy sumują się do 9), mamy a₂ · a₇ = a₃ · a₆ = 18."
      ],
      "pointsBreakdown": "Zadanie krótkiej odpowiedzi liczbowej (1 pkt)."
    }
  },
  "mmap-2026-p0b-z18": {
    "taskId": "mmap-2026-p0b-z18",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 26",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Obliczamy drugą przyprostokątną AB z twierdzenia Pitagorasa, a następnie sin γ = |AB| / |AC|.",
      "steps": [
        "Krok 1: W trójkącie prostokątnym ABC przeciwprostokątną jest AC, więc |AB|² + |BC|² = |AC|².",
        "Krok 2: Podstawiamy dane: |AB|² + 2² = (2√10)² ⇒ |AB|² + 4 = 40 ⇒ |AB|² = 36, czyli |AB| = 6.",
        "Krok 3: Sinus kąta γ przy wierzchołku C to stosunek przyprostokątnej leżącej naprzeciw kąta γ do przeciwprostokątnej: sin γ = |AB| / |AC| = 6 / (2√10) = 3 / √10 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2026-p0b-z19": {
    "taskId": "mmap-2026-p0b-z19",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 27",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Korzystamy z twierdzenia o kącie wpisanym i środkowym opartych na tym samym łuku AC.",
      "steps": [
        "Krok 1: Kąt wpisany CDA oraz kąt środkowy COA są oparte na tym samym krótszym łuku AC, więc |∡COA| = 2 · |∡CDA| = 2 · 50° = 100°.",
        "Krok 2: Punkt B leży na krótszym łuku AC, zatem |∡BOA| + |∡COB| = |∡COA|.",
        "Krok 3: Stąd |∡BOA| = 100° − 30° = 70°, co odpowiada odpowiedzi B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2026-p0b-z20": {
    "taskId": "mmap-2026-p0b-z20",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 27",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Stosujemy twierdzenie Talesa dla ramion kąta wierzchołkowego o wierzchołku O przeciętych prostymi równoległymi k i l.",
      "steps": [
        "Krok 1: Ponieważ proste k i l są równoległe, trójkąty OAD i OCB są podobne (kąty wierzchołkowe przy O i kąty naprzemianległe równe) albo bezpośrednio z twierdzenia Talesa mamy proporcję: |OD| / |OB| = |OA| / |OC|.",
        "Krok 2: Podstawiamy znane długości: |OD| / 6 = 12 / 8.",
        "Krok 3: Wyliczamy |OD| = 6 · 12 / 8 = 72 / 8 = 9 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2026-p0b-z21": {
    "taskId": "mmap-2026-p0b-z21",
    "officialAnswer": "Dowód: P_KNM = 1/2 · a · |MN| · sin α oraz P_NLM = 1/2 · b · |MN| · sin α, skąd P_KNM / P_NLM = a / b.",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 28–30",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i przeprowadzenie pełnego rozumowania.",
      "1 pkt – zapisanie P_KNM = 1/2 · a · |MN| · sin α oraz P_NLM = 1/2 · b · |MN| · sin α ALBO uzasadnienie, że wysokości trójkątów KNM i NLM z wierzchołka N są równe ALBO zapisanie P_KNM = 1/2 · |KN| · h oraz P_NLM = 1/2 · |NL| · h ALBO zapisanie związku |KN|/|NL| = a/b ALBO P_KNM/P_NLM = |KN|/|NL|.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. przyjęcie konkretnej miary kąta LMK = 90°), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 29 zasad oceniania).",
      "steps": [
        "Krok 1: Oznaczmy |∡LMK| = 2α. Ponieważ odcinek MN zawiera się w dwusiecznej kąta LMK, mamy |∡NMK| = α oraz |∡LMN| = α.",
        "Krok 2: Stosujemy wzór na pole trójkąta z sinusem kąta między bokami: P_KNM = 1/2 · a · |MN| · sin α oraz P_NLM = 1/2 · b · |MN| · sin α.",
        "Krok 3: Dzielimy oba pola stronami (|MN| > 0 oraz sin α > 0): P_KNM / P_NLM = (1/2 · a · |MN| · sin α) / (1/2 · b · |MN| · sin α) = a / b. To należało wykazać."
      ],
      "pointsBreakdown": "Zadanie otwarte dowodowe (0–2 pkt) — wymaga ręcznej oceny według oficjalnych kryteriów CKE."
    }
  },
  "mmap-2026-p0b-z22": {
    "taskId": "mmap-2026-p0b-z22",
    "officialAnswer": "27",
    "acceptedValues": [
      "27"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 30",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – poprawne uzupełnienie zdania (27).",
      "0 pkt – brak spełnienia powyższego kryterium."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Korzystamy ze związku między promieniem R okręgu opisanego na trójkącie równobocznym a długością jego boku a.",
      "steps": [
        "Krok 1: W trójkącie równobocznym środek okręgu opisanego leży na przecięciu wysokości i dzieli je w stosunku 2 : 1, więc R = 2/3 · h = 2/3 · (a√3 / 2) = a√3 / 3.",
        "Krok 2: Podstawiamy R = 9√3: a√3 / 3 = 9√3.",
        "Krok 3: Po podzieleniu przez √3 i pomnożeniu przez 3 otrzymujemy a = 27."
      ],
      "pointsBreakdown": "Zadanie krótkiej odpowiedzi liczbowej (1 pkt)."
    }
  },
  "mmap-2026-p0b-z23": {
    "taskId": "mmap-2026-p0b-z23",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 31",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Mnożymy równanie przez 4 cos α (cos α > 0 dla kąta ostrego α) i wyznaczamy iloraz sin α / cos α = tg α.",
      "steps": [
        "Krok 1: Ponieważ α jest kątem ostrym, cos α ≠ 0. Mnożymy obie strony przez 4 cos α: 3 sin α + 4 cos α = 24 cos α.",
        "Krok 2: Redukujemy wyrazy z cos α: 3 sin α = 20 cos α.",
        "Krok 3: Dzielimy obie strony przez 3 cos α: tg α = sin α / cos α = 20/3, co odpowiada odpowiedzi A."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2026-p0b-z24-1": {
    "taskId": "mmap-2026-p0b-z24-1",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 31",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (C).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Bok AC leży na osi Oy, co pozwala od razu odczytać jego długość oraz wysokość opuszczoną z wierzchołka B.",
      "steps": [
        "Krok 1: Punkty A = (0, −3) oraz C = (0, 2) mają pierwszą współrzędną równą 0 (leżą na osi Oy), więc długość boku AC wynosi |AC| = 2 − (−3) = 5.",
        "Krok 2: Wysokość opuszczona z punktu B = (2, 1) na prostą AC (oś Oy) jest równa jego odciętej: h = 2.",
        "Krok 3: Pole trójkąta ABC wynosi P = 1/2 · |AC| · h = 1/2 · 5 · 2 = 5 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie C)."
    }
  },
  "mmap-2026-p0b-z24-2": {
    "taskId": "mmap-2026-p0b-z24-2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 32",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Środek okręgu opisanego na trójkącie prostokątnym znajduje się w środku jego przeciwprostokątnej.",
      "steps": [
        "Krok 1: Obliczamy kwadraty długości boków: |AC|² = 5² = 25, |AB|² = (2 − 0)² + (1 − (−3))² = 4 + 16 = 20 oraz |BC|² = (2 − 0)² + (1 − 2)² = 4 + 1 = 5.",
        "Krok 2: Ponieważ |AB|² + |BC|² = 20 + 5 = 25 = |AC|², najdłuższy bok AC jest przeciwprostokątną.",
        "Krok 3: Środek okręgu opisanego to środek odcinka AC: S = ((0 + 0)/2, (−3 + 2)/2) = (0, −1/2), czyli odpowiedź A."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2026-p0b-z25": {
    "taskId": "mmap-2026-p0b-z25",
    "officialAnswer": "PF (s1: P, s2: F)",
    "acceptedValues": [
      "PF"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 32",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (PF).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Obliczamy odległość punktu A od środka S oraz zapisujemy równanie okręgu (x − a)² + (y − b)² = r².",
      "steps": [
        "Krok 1: Odległość |SA| = √((4 − 1)² + (−7 − (−3))²) = √(3² + (−4)²) = √(9 + 16) = √25 = 5 = r, więc punkt A leży na okręgu O (stwierdzenie pierwsze: P).",
        "Krok 2: Równanie okręgu o środku S = (1, −3) i promieniu r = 5 ma po prawej stronie r² = 25, czyli (x − 1)² + (y + 3)² = 25, a nie 5 (stwierdzenie drugie: F)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (PF)."
    }
  },
  "mmap-2026-p0b-z26": {
    "taskId": "mmap-2026-p0b-z26",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 33",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Proste równoległe mają równy współczynnik kierunkowy, a wyraz wolny b wyznacza punkt przecięcia z osią Oy.",
      "steps": [
        "Krok 1: Ponieważ prosta l jest równoległa do prostej k: y = −1/3 x + 2, jej równanie ma postać y = −1/3 x + b.",
        "Krok 2: Punkt (2, −2) należy do prostej l, więc −2 = −1/3 · 2 + b ⇒ −2 = −2/3 + b ⇒ b = −4/3.",
        "Krok 3: Prosta l przecina oś Oy dla x = 0 w punkcie (0, b) = (0, −4/3), co odpowiada odpowiedzi D."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2026-p0b-z27": {
    "taskId": "mmap-2026-p0b-z27",
    "officialAnswer": "V = 128",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 33–34",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i poprawny wynik: V = 128.",
      "1 pkt – obliczenie/zapisanie wysokości ostrosłupa: H = 4 ALBO wyznaczenie pola podstawy ostrosłupa: P_ABCD = (4√6)² (lub P_ABCD = 1/2 · (8√3)²).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. rozpatrywanie bryły innej niż ostrosłup prawidłowy czworokątny), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 34 zasad oceniania).",
      "steps": [
        "Krok 1: Podstawą ostrosłupa prawidłowego czworokątnego ABCD jest kwadrat o przekątnej d = 8√3. Spodek wysokości O jest punktem przecięcia przekątnych kwadratu, więc |OB| = d / 2 = 4√3.",
        "Krok 2: W trójkącie prostokątnym SOB kąt między krawędzią boczną SB a rzutem OB wynosi 30°, zatem tg 30° = |SO| / |OB| = H / (4√3).",
        "Krok 3: Wyznaczamy wysokość ostrosłupa: H = 4√3 · tg 30° = 4√3 · (√3 / 3) = 4.",
        "Krok 4: Obliczamy pole podstawy P = 1/2 · d² = 1/2 · (8√3)² = 96 oraz objętość ostrosłupa: V = 1/3 · P · H = 1/3 · 96 · 4 = 128."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga ręcznej oceny zapisu obliczeń."
    }
  },
  "mmap-2026-p0b-z28": {
    "taskId": "mmap-2026-p0b-z28",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 34",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyrażamy objętość stożka i walca przez wspólne oznaczenia promienia r i wysokości H, a następnie obliczamy ich iloraz.",
      "steps": [
        "Krok 1: Niech r oznacza promień podstawy walca, a H – wspólną wysokość obu brył. Wtedy promień podstawy stożka wynosi 2r.",
        "Krok 2: Objętość walca to V_w = πr²H, a objętość stożka to V_s = 1/3 · π(2r)²H = 4/3 · πr²H.",
        "Krok 3: Stosunek objętości stożka do objętości walca wynosi V_s / V_w = (4/3 · πr²H) / (πr²H) = 4/3 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2026-p0b-z29": {
    "taskId": "mmap-2026-p0b-z29",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 35",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Stosujemy regułę mnożenia dla kolejnych trzech cyfr liczby trzycyfrowej nieparzystej.",
      "steps": [
        "Krok 1: Cyfra setek nie może być równa 0, więc wybieramy ją ze zbioru {1, 2, 3, 4, 5, 6} na 6 sposobów.",
        "Krok 2: Cyfra dziesiątek może być dowolną z siedmiu dozwolonych cyfr {0, 1, 2, 3, 4, 5, 6} – 7 sposobów.",
        "Krok 3: Liczba ma być nieparzysta, więc cyfra jedności musi być nieparzysta, czyli ze zbioru {1, 3, 5} – 3 sposoby. Łącznie otrzymujemy 6 · 7 · 3 takich liczb (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
    }
  },
  "mmap-2026-p0b-z30": {
    "taskId": "mmap-2026-p0b-z30",
    "officialAnswer": "P(A) = 9/25",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 35–36",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i poprawny wynik: P(A) = 9/25.",
      "1 pkt – wypisanie wszystkich zdarzeń elementarnych lub podanie |Ω| = 5 · 5 (albo sporządzenie tabeli o 25 polach / pełnego drzewa) ALBO wypisanie/zaznaczenie wszystkich 9 zdarzeń sprzyjających zdarzeniu A bez błędnych par ALBO podanie |A| = 9 ALBO podanie P(ω) = 1/25 ALBO zapisanie samego wyniku P(A) = 9/25.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 36 zasad oceniania).",
      "steps": [
        "Krok 1: Zdarzeniami elementarnymi są wszystkie uporządkowane pary (x, y), gdzie x ∈ {1, 3, 5, 7, 9} oraz y ∈ {0, 2, 4, 6, 8}. Z reguły mnożenia moc zbioru Ω wynosi |Ω| = 5 · 5 = 25.",
        "Krok 2: Każda utworzona liczba kończy się cyfrą ze zbioru Y, więc jest parzysta. Aby była podzielna przez 6, wystarczy, aby suma jej cyfr x + y była podzielna przez 3.",
        "Krok 3: Zdarzeniu A sprzyjają następujące pary (x, y): (1, 2), (1, 8), (3, 0), (3, 6), (5, 4), (7, 2), (7, 8), (9, 0), (9, 6), więc |A| = 9.",
        "Krok 4: Prawdopodobieństwo zdarzenia A wynosi P(A) = 9/25."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga ręcznej oceny zapisu obliczeń."
    }
  },
  "mmap-2026-p0b-z31": {
    "taskId": "mmap-2026-p0b-z31",
    "officialAnswer": "PP (s1: P, s2: P)",
    "acceptedValues": [
      "PP"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 37",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (PP).",
      "0 pkt – odpowiedź niepełna lub niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Odczytujemy liczebności ocen obu 20-osobowych klas z diagramów i wyznaczamy średnią oraz medianę.",
      "steps": [
        "Krok 1: W obu klasach jest po 20 uczniów: w IV A rozkład ocen to 1(1), 2(6), 3(3), 4(3), 5(6), 6(1), a w IV B rozkład to 1(1), 2(3), 3(6), 4(6), 5(3), 6(1).",
        "Krok 2: Średnia klasy IV A: (1·1 + 6·2 + 3·3 + 3·4 + 6·5 + 1·6) / 20 = 70 / 20 = 3,5. Średnia klasy IV B: (1·1 + 3·2 + 6·3 + 6·4 + 3·5 + 1·6) / 20 = 70 / 20 = 3,5. Średnie są równe (P).",
        "Krok 3: W obu 20-elementowych uporządkowanych zestawach ocen 10. wyraz to 3, a 11. wyraz to 4 (w IV A: 1+6+3 = 10; w IV B: 1+3+6 = 10), więc w obu klasach mediana wynosi (3 + 4) / 2 = 3,5 (P)."
      ],
      "pointsBreakdown": "1 pkt wyłącznie za oba poprawne wskazania (PP)."
    }
  },
  "mmap-2026-p0b-z32": {
    "taskId": "mmap-2026-p0b-z32",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 37",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (B).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Wyznaczamy sumę każdej z grup liczb, a następnie dzielimy łączną sumę przez 7.",
      "steps": [
        "Krok 1: Suma trzech pierwszych liczb: a + b + c = 3 · 2 = 6.",
        "Krok 2: Suma czterech kolejnych liczb: d + e + f + g = 4 · 5,5 = 22.",
        "Krok 3: Średnia arytmetyczna wszystkich siedmiu liczb wynosi (6 + 22) / 7 = 28 / 7 = 4, co odpowiada odpowiedzi B."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie B)."
    }
  },
  "mmap-2026-p0b-z33-1": {
    "taskId": "mmap-2026-p0b-z33-1",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 38",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (A).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Piłeczka uderza o ziemię, gdy jej wysokość nad poziomem ziemi wynosi h(t) = 0 dla t > 0.",
      "steps": [
        "Krok 1: Rozwiązujemy równanie −4,9t² + 14,7t = 0.",
        "Krok 2: Wyłączamy −4,9t przed nawias: −4,9t(t − 3) = 0 ⇒ t = 0 s (chwila wyrzucenia) lub t = 3 s.",
        "Krok 3: Piłeczka uderzy w ziemię po raz pierwszy w chwili t = 3 s, co odpowiada odpowiedzi A."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie A)."
    }
  },
  "mmap-2026-p0b-z33-2": {
    "taskId": "mmap-2026-p0b-z33-2",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-P0-100 (maj 2026, Wersja B), str. 38",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna (D).",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Funkcja kwadratowa h(t) = −4,9t² + 14,7t ma ramiona skierowane w dół, więc największą wartość osiąga w wierzchołku paraboli.",
      "steps": [
        "Krok 1: Obliczamy pierwszą współrzędną wierzchołka paraboli: t_w = −b / (2a) = −14,7 / (2 · (−4,9)) = 14,7 / 9,8 = 1,5 s.",
        "Krok 2: Można też wykorzystać symetrię względem miejsc zerowych t₁ = 0 oraz t₂ = 3: t_w = (0 + 3) / 2 = 1,5 s.",
        "Krok 3: Największa wysokość została osiągnięta w chwili t = 1,5 s, co odpowiada odpowiedzi D."
      ],
      "pointsBreakdown": "Zadanie zamknięte jednokrotnego wyboru (1 pkt za wskazanie D)."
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
