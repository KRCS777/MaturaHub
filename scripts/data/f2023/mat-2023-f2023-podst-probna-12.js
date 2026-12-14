(function (global) {
  'use strict';

  // Zweryfikowany arkusz: mat-2023-f2023-podst-probna-12
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mmap-2023-p0-12-z1",
    "taskNumber": "1",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba (3^(−2,4) · 3^(2/5))^(1/2) jest równa",
    "options": [
      {
        "key": "A",
        "label": "√3"
      },
      {
        "key": "B",
        "label": "√3 / 3"
      },
      {
        "key": "C",
        "label": "1/3"
      },
      {
        "key": "D",
        "label": "0,3"
      }
    ],
    "pdfPage": 4,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 1
  },
  {
    "id": "mmap-2023-p0-12-z2",
    "taskNumber": "2",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba log₂ 96 − log₂ 3 jest równa",
    "options": [
      {
        "key": "A",
        "label": "log₂ 93"
      },
      {
        "key": "B",
        "label": "log₂ 30"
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
    "pdfPage": 4,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 2
  },
  {
    "id": "mmap-2023-p0-12-z3",
    "taskNumber": "3",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Pan Grzegorz wpłacił do banku pewną kwotę na lokatę dwuletnią. Po każdym rocznym okresie oszczędzania bank doliczał odsetki w wysokości 5% od kwoty bieżącego kapitału znajdującego się na lokacie. Po dwóch latach oszczędzania pan Grzegorz odebrał z tego banku wraz z odsetkami kwotę 4851 zł (bez uwzględnienia podatków). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Kwota wpłacona przez pana Grzegorza na tę lokatę była równa",
    "options": [
      {
        "key": "A",
        "label": "4300 zł"
      },
      {
        "key": "B",
        "label": "4400 zł"
      },
      {
        "key": "C",
        "label": "4500 zł"
      },
      {
        "key": "D",
        "label": "4600 zł"
      }
    ],
    "pdfPage": 5,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 3
  },
  {
    "id": "mmap-2023-p0-12-z4",
    "taskNumber": "4",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Na osi liczbowej zaznaczono przedział. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Zbiór zaznaczony na osi jest zbiorem wszystkich rozwiązań nierówności",
    "figureSvg": "<svg viewBox=\"0 0 360 72\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Oś liczbowa z zaznaczonym przedziałem otwartym od −3 do 7\"><rect x=\"70\" y=\"21\" width=\"200\" height=\"13\" fill=\"currentColor\" fill-opacity=\"0.22\"/><polyline points=\"70,34 70,21 270,21 270,34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><line x1=\"16\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polygon points=\"347,34 340,30.5 340,37.5\" fill=\"currentColor\"/><line x1=\"30\" y1=\"31\" x2=\"30\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"50\" y1=\"31\" x2=\"50\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"70\" y1=\"31\" x2=\"70\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"90\" y1=\"31\" x2=\"90\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"110\" y1=\"31\" x2=\"110\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"130\" y1=\"31\" x2=\"130\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"150\" y1=\"31\" x2=\"150\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"170\" y1=\"31\" x2=\"170\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"190\" y1=\"31\" x2=\"190\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"210\" y1=\"31\" x2=\"210\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"230\" y1=\"31\" x2=\"230\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"250\" y1=\"31\" x2=\"250\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"270\" y1=\"31\" x2=\"270\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"290\" y1=\"31\" x2=\"290\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"310\" y1=\"31\" x2=\"310\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"330\" y1=\"31\" x2=\"330\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1.1\"/><circle cx=\"70\" cy=\"34\" r=\"3.8\" fill=\"var(--bg-subtle, #ffffff)\" stroke=\"currentColor\" stroke-width=\"1.9\"/><circle cx=\"270\" cy=\"34\" r=\"3.8\" fill=\"var(--bg-subtle, #ffffff)\" stroke=\"currentColor\" stroke-width=\"1.9\"/><g font-size=\"11\" fill=\"currentColor\"><text x=\"70\" y=\"53\" text-anchor=\"middle\">−3</text><text x=\"270\" y=\"53\" text-anchor=\"middle\">7</text><text x=\"342\" y=\"51\" font-style=\"italic\">x</text></g></svg>",
    "options": [
      {
        "key": "A",
        "label": "|x − 2| < 5"
      },
      {
        "key": "B",
        "label": "|x − 2| > 5"
      },
      {
        "key": "C",
        "label": "|x − 5| < 2"
      },
      {
        "key": "D",
        "label": "|x − 5| > 2"
      }
    ],
    "pdfPage": 5,
    "requiresPdfReference": true,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 4
  },
  {
    "id": "mmap-2023-p0-12-z5",
    "taskNumber": "5",
    "type": "open",
    "maxPoints": 2,
    "prompt": "Wykaż, że dla każdej liczby całkowitej nieparzystej n liczba 3n² + 4n + 1 jest podzielna przez 4.",
    "mathExpression": "3n² + 4n + 1   (n ∈ ℤ, n nieparzyste)",
    "placeholder": "Zapisz n jako 2k + 1 (k ∈ ℤ), podstaw do wyrażenia i wyłącz czynnik 4 przed nawias...",
    "pdfPage": 6,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 5
  },
  {
    "id": "mmap-2023-p0-12-z6",
    "taskNumber": "6",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest układ równań { x − 3y + 5 = 0 ;  2x + y + 3 = 0 }. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Rozwiązaniem tego układu równań jest para liczb",
    "options": [
      {
        "key": "A",
        "label": "x = 1 i y = 2"
      },
      {
        "key": "B",
        "label": "x = 0 i y = −3"
      },
      {
        "key": "C",
        "label": "x = −2 i y = 1"
      },
      {
        "key": "D",
        "label": "x = −1 i y = −1"
      }
    ],
    "pdfPage": 7,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 6
  },
  {
    "id": "mmap-2023-p0-12-z7",
    "taskNumber": "7",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych. Dla każdej liczby rzeczywistej x różnej od (−3) i (−2) wartość wyrażenia jest równa wartości wyrażenia",
    "mathExpression": "(x + 3) / (x² + 4x + 4) · (x² + 2x) / (2x + 6)",
    "options": [
      {
        "key": "A",
        "label": "x / 2"
      },
      {
        "key": "B",
        "label": "x / 4"
      },
      {
        "key": "C",
        "label": "x / (2x + 4)"
      },
      {
        "key": "D",
        "label": "(x³ + 3x²) / (6x² + 24x + 24)"
      }
    ],
    "pdfPage": 7,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 7
  },
  {
    "id": "mmap-2023-p0-12-z8",
    "taskNumber": "8",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest wielomian W(x) = −3x³ − x² + kx + 1, gdzie k jest pewną liczbą rzeczywistą. Wiadomo, że wielomian W można zapisać w postaci W(x) = (x + 1) · Q(x) dla pewnego wielomianu Q. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba k jest równa",
    "options": [
      {
        "key": "A",
        "label": "29"
      },
      {
        "key": "B",
        "label": "(−3)"
      },
      {
        "key": "C",
        "label": "0"
      },
      {
        "key": "D",
        "label": "3"
      }
    ],
    "pdfPage": 8,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 8
  },
  {
    "id": "mmap-2023-p0-12-z9",
    "taskNumber": "9",
    "type": "open",
    "maxPoints": 3,
    "prompt": "Rozwiąż równanie. Zapisz obliczenia.",
    "mathExpression": "2x³ + 3x² = 10x + 15",
    "placeholder": "Przenieś wyrazy na jedną stronę, pogrupuj wyrażenia i wyznacz wszystkie rozwiązania równania...",
    "pdfPage": 8,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 9
  },
  {
    "id": "mmap-2023-p0-12-z10",
    "taskNumber": "10",
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Funkcja liniowa f jest określona wzorem f(x) = −1/6 x + 2/3. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "f(x) = −1/6 x + 2/3",
    "statements": [
      {
        "id": "s1",
        "text": "Miejscem zerowym funkcji f jest liczba 4."
      },
      {
        "id": "s2",
        "text": "Punkt przecięcia wykresu funkcji f z osią Oy ma współrzędne (0, −1/6)."
      }
    ],
    "pdfPage": 10,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 10
  },
  {
    "id": "mmap-2023-p0-12-z11-1",
    "taskNumber": "11.1",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment wykresu funkcji kwadratowej f (zobacz rysunek). Wierzchołek paraboli, która jest wykresem funkcji f, oraz punkty przecięcia paraboli z osiami układu współrzędnych mają współrzędne całkowite. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Zbiorem wartości funkcji f jest przedział",
    "figureSvg": "<svg viewBox=\"0 0 280 264\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji kwadratowej f o wierzchołku w punkcie (4, −2), miejscach zerowych 2 i 6 oraz punkcie przecięcia z osią Oy w (0, 6)\"><path d=\"M34.0,22.0V238.0 M52.0,22.0V238.0 M70.0,22.0V238.0 M106.0,22.0V238.0 M124.0,22.0V238.0 M142.0,22.0V238.0 M160.0,22.0V238.0 M178.0,22.0V238.0 M196.0,22.0V238.0 M214.0,22.0V238.0 M232.0,22.0V238.0 M250.0,22.0V238.0 M34.0,238.0H250.0 M34.0,220.0H250.0 M34.0,202.0H250.0 M34.0,166.0H250.0 M34.0,148.0H250.0 M34.0,130.0H250.0 M34.0,112.0H250.0 M34.0,94.0H250.0 M34.0,76.0H250.0 M34.0,58.0H250.0 M34.0,40.0H250.0 M34.0,22.0H250.0\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"24.0\" y1=\"184.0\" x2=\"262.0\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"266.0,184.0 260.0,181.0 260.0,187.0\" fill=\"currentColor\"/><line x1=\"88.0\" y1=\"248.0\" x2=\"88.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"88.0,6.0 85.0,12.0 91.0,12.0\" fill=\"currentColor\"/><path d=\"M34.0,181.5V186.5 M52.0,181.5V186.5 M70.0,181.5V186.5 M106.0,181.5V186.5 M124.0,181.5V186.5 M142.0,181.5V186.5 M160.0,181.5V186.5 M178.0,181.5V186.5 M196.0,181.5V186.5 M214.0,181.5V186.5 M232.0,181.5V186.5 M250.0,181.5V186.5 M85.5,238.0H90.5 M85.5,220.0H90.5 M85.5,202.0H90.5 M85.5,166.0H90.5 M85.5,148.0H90.5 M85.5,130.0H90.5 M85.5,112.0H90.5 M85.5,94.0H90.5 M85.5,76.0H90.5 M85.5,58.0H90.5 M85.5,40.0H90.5 M85.5,22.0H90.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><g font-size=\"9.0\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"34.0\" y=\"196.5\">−3</text><text x=\"52.0\" y=\"196.5\">−2</text><text x=\"70.0\" y=\"196.5\">−1</text><text x=\"106.0\" y=\"196.5\">1</text><text x=\"124.0\" y=\"196.5\">2</text><text x=\"142.0\" y=\"196.5\">3</text><text x=\"160.0\" y=\"196.5\">4</text><text x=\"178.0\" y=\"196.5\">5</text><text x=\"196.0\" y=\"196.5\">6</text><text x=\"214.0\" y=\"196.5\">7</text><text x=\"232.0\" y=\"196.5\">8</text><text x=\"250.0\" y=\"196.5\">9</text></g><g font-size=\"9.0\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"84.0\" y=\"195.0\">0</text><text x=\"83.5\" y=\"241.2\">−3</text><text x=\"83.5\" y=\"223.2\">−2</text><text x=\"83.5\" y=\"205.2\">−1</text><text x=\"83.5\" y=\"169.2\">1</text><text x=\"83.5\" y=\"151.2\">2</text><text x=\"83.5\" y=\"133.2\">3</text><text x=\"83.5\" y=\"115.2\">4</text><text x=\"83.5\" y=\"97.2\">5</text><text x=\"83.5\" y=\"79.2\">6</text><text x=\"83.5\" y=\"61.1\">7</text><text x=\"83.5\" y=\"43.1\">8</text><text x=\"83.5\" y=\"25.1\">9</text></g><text x=\"263.0\" y=\"196.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"79.0\" y=\"14.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M74.8,18.4 Q160.0,421.6 245.2,18.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"210.4\" y=\"52.6\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "(−∞, −2]"
      },
      {
        "key": "B",
        "label": "(−∞, 4]"
      },
      {
        "key": "C",
        "label": "[−2, +∞)"
      },
      {
        "key": "D",
        "label": "[4, +∞)"
      }
    ],
    "pdfPage": 11,
    "requiresPdfReference": true,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 11
  },
  {
    "id": "mmap-2023-p0-12-z11-2",
    "taskNumber": "11.2",
    "type": "text",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment wykresu funkcji kwadratowej f (zobacz rysunek). Wierzchołek paraboli, która jest wykresem funkcji f, oraz punkty przecięcia paraboli z osiami układu współrzędnych mają współrzędne całkowite. Zapisz poniżej w postaci przedziału zbiór wszystkich argumentów, dla których funkcja f przyjmuje wartości ujemne.",
    "mathExpression": "f(x) < 0",
    "figureSvg": "<svg viewBox=\"0 0 280 264\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji kwadratowej f o wierzchołku w punkcie (4, −2), miejscach zerowych 2 i 6 oraz punkcie przecięcia z osią Oy w (0, 6)\"><path d=\"M34.0,22.0V238.0 M52.0,22.0V238.0 M70.0,22.0V238.0 M106.0,22.0V238.0 M124.0,22.0V238.0 M142.0,22.0V238.0 M160.0,22.0V238.0 M178.0,22.0V238.0 M196.0,22.0V238.0 M214.0,22.0V238.0 M232.0,22.0V238.0 M250.0,22.0V238.0 M34.0,238.0H250.0 M34.0,220.0H250.0 M34.0,202.0H250.0 M34.0,166.0H250.0 M34.0,148.0H250.0 M34.0,130.0H250.0 M34.0,112.0H250.0 M34.0,94.0H250.0 M34.0,76.0H250.0 M34.0,58.0H250.0 M34.0,40.0H250.0 M34.0,22.0H250.0\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"24.0\" y1=\"184.0\" x2=\"262.0\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"266.0,184.0 260.0,181.0 260.0,187.0\" fill=\"currentColor\"/><line x1=\"88.0\" y1=\"248.0\" x2=\"88.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"88.0,6.0 85.0,12.0 91.0,12.0\" fill=\"currentColor\"/><path d=\"M34.0,181.5V186.5 M52.0,181.5V186.5 M70.0,181.5V186.5 M106.0,181.5V186.5 M124.0,181.5V186.5 M142.0,181.5V186.5 M160.0,181.5V186.5 M178.0,181.5V186.5 M196.0,181.5V186.5 M214.0,181.5V186.5 M232.0,181.5V186.5 M250.0,181.5V186.5 M85.5,238.0H90.5 M85.5,220.0H90.5 M85.5,202.0H90.5 M85.5,166.0H90.5 M85.5,148.0H90.5 M85.5,130.0H90.5 M85.5,112.0H90.5 M85.5,94.0H90.5 M85.5,76.0H90.5 M85.5,58.0H90.5 M85.5,40.0H90.5 M85.5,22.0H90.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><g font-size=\"9.0\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"34.0\" y=\"196.5\">−3</text><text x=\"52.0\" y=\"196.5\">−2</text><text x=\"70.0\" y=\"196.5\">−1</text><text x=\"106.0\" y=\"196.5\">1</text><text x=\"124.0\" y=\"196.5\">2</text><text x=\"142.0\" y=\"196.5\">3</text><text x=\"160.0\" y=\"196.5\">4</text><text x=\"178.0\" y=\"196.5\">5</text><text x=\"196.0\" y=\"196.5\">6</text><text x=\"214.0\" y=\"196.5\">7</text><text x=\"232.0\" y=\"196.5\">8</text><text x=\"250.0\" y=\"196.5\">9</text></g><g font-size=\"9.0\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"84.0\" y=\"195.0\">0</text><text x=\"83.5\" y=\"241.2\">−3</text><text x=\"83.5\" y=\"223.2\">−2</text><text x=\"83.5\" y=\"205.2\">−1</text><text x=\"83.5\" y=\"169.2\">1</text><text x=\"83.5\" y=\"151.2\">2</text><text x=\"83.5\" y=\"133.2\">3</text><text x=\"83.5\" y=\"115.2\">4</text><text x=\"83.5\" y=\"97.2\">5</text><text x=\"83.5\" y=\"79.2\">6</text><text x=\"83.5\" y=\"61.1\">7</text><text x=\"83.5\" y=\"43.1\">8</text><text x=\"83.5\" y=\"25.1\">9</text></g><text x=\"263.0\" y=\"196.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"79.0\" y=\"14.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M74.8,18.4 Q160.0,421.6 245.2,18.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"210.4\" y=\"52.6\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "placeholder": "Wpisz przedział...",
    "pdfPage": 12,
    "requiresPdfReference": true,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 12
  },
  {
    "id": "mmap-2023-p0-12-z11-3",
    "taskNumber": "11.3",
    "type": "multiple_choice",
    "maxPoints": 2,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) przedstawiono fragment wykresu funkcji kwadratowej f (zobacz rysunek). Wierzchołek paraboli, która jest wykresem funkcji f, oraz punkty przecięcia paraboli z osiami układu współrzędnych mają współrzędne całkowite. Uzupełnij zdanie. Wybierz dwie właściwe odpowiedzi spośród oznaczonych literami A–F.",
    "mathExpression": "Wzór funkcji f można przedstawić w postaci: ………. oraz ………. .",
    "figureSvg": "<svg viewBox=\"0 0 280 264\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres funkcji kwadratowej f o wierzchołku w punkcie (4, −2), miejscach zerowych 2 i 6 oraz punkcie przecięcia z osią Oy w (0, 6)\"><path d=\"M34.0,22.0V238.0 M52.0,22.0V238.0 M70.0,22.0V238.0 M106.0,22.0V238.0 M124.0,22.0V238.0 M142.0,22.0V238.0 M160.0,22.0V238.0 M178.0,22.0V238.0 M196.0,22.0V238.0 M214.0,22.0V238.0 M232.0,22.0V238.0 M250.0,22.0V238.0 M34.0,238.0H250.0 M34.0,220.0H250.0 M34.0,202.0H250.0 M34.0,166.0H250.0 M34.0,148.0H250.0 M34.0,130.0H250.0 M34.0,112.0H250.0 M34.0,94.0H250.0 M34.0,76.0H250.0 M34.0,58.0H250.0 M34.0,40.0H250.0 M34.0,22.0H250.0\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"24.0\" y1=\"184.0\" x2=\"262.0\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"266.0,184.0 260.0,181.0 260.0,187.0\" fill=\"currentColor\"/><line x1=\"88.0\" y1=\"248.0\" x2=\"88.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"88.0,6.0 85.0,12.0 91.0,12.0\" fill=\"currentColor\"/><path d=\"M34.0,181.5V186.5 M52.0,181.5V186.5 M70.0,181.5V186.5 M106.0,181.5V186.5 M124.0,181.5V186.5 M142.0,181.5V186.5 M160.0,181.5V186.5 M178.0,181.5V186.5 M196.0,181.5V186.5 M214.0,181.5V186.5 M232.0,181.5V186.5 M250.0,181.5V186.5 M85.5,238.0H90.5 M85.5,220.0H90.5 M85.5,202.0H90.5 M85.5,166.0H90.5 M85.5,148.0H90.5 M85.5,130.0H90.5 M85.5,112.0H90.5 M85.5,94.0H90.5 M85.5,76.0H90.5 M85.5,58.0H90.5 M85.5,40.0H90.5 M85.5,22.0H90.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><g font-size=\"9.0\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"34.0\" y=\"196.5\">−3</text><text x=\"52.0\" y=\"196.5\">−2</text><text x=\"70.0\" y=\"196.5\">−1</text><text x=\"106.0\" y=\"196.5\">1</text><text x=\"124.0\" y=\"196.5\">2</text><text x=\"142.0\" y=\"196.5\">3</text><text x=\"160.0\" y=\"196.5\">4</text><text x=\"178.0\" y=\"196.5\">5</text><text x=\"196.0\" y=\"196.5\">6</text><text x=\"214.0\" y=\"196.5\">7</text><text x=\"232.0\" y=\"196.5\">8</text><text x=\"250.0\" y=\"196.5\">9</text></g><g font-size=\"9.0\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"84.0\" y=\"195.0\">0</text><text x=\"83.5\" y=\"241.2\">−3</text><text x=\"83.5\" y=\"223.2\">−2</text><text x=\"83.5\" y=\"205.2\">−1</text><text x=\"83.5\" y=\"169.2\">1</text><text x=\"83.5\" y=\"151.2\">2</text><text x=\"83.5\" y=\"133.2\">3</text><text x=\"83.5\" y=\"115.2\">4</text><text x=\"83.5\" y=\"97.2\">5</text><text x=\"83.5\" y=\"79.2\">6</text><text x=\"83.5\" y=\"61.1\">7</text><text x=\"83.5\" y=\"43.1\">8</text><text x=\"83.5\" y=\"25.1\">9</text></g><text x=\"263.0\" y=\"196.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"79.0\" y=\"14.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M74.8,18.4 Q160.0,421.6 245.2,18.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"210.4\" y=\"52.6\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">y = f(x)</text></svg>",
    "options": [
      {
        "key": "A",
        "label": "f(x) = 1/2 (x − 2)(x − 6)"
      },
      {
        "key": "B",
        "label": "f(x) = 1/2 (x − 4)² − 2"
      },
      {
        "key": "C",
        "label": "f(x) = 2(x − 2)(x − 6)"
      },
      {
        "key": "D",
        "label": "f(x) = 1/2 (x + 4)² − 2"
      },
      {
        "key": "E",
        "label": "f(x) = 2(x + 2)(x + 6)"
      },
      {
        "key": "F",
        "label": "f(x) = 2(x + 4)² − 2"
      }
    ],
    "pdfPage": 12,
    "requiresPdfReference": true,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 13
  },
  {
    "id": "mmap-2023-p0-12-z11-4",
    "taskNumber": "11.4",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Funkcja kwadratowa g jest określona za pomocą funkcji f (o wierzchołku (4, −2) i miejscach zerowych 2 oraz 6) następująco: g(x) = f(x + 1). Na jednym z rysunków A–D przedstawiono, w kartezjańskim układzie współrzędnych (x, y), fragment wykresu funkcji y = g(x). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Fragment wykresu funkcji y = g(x) przedstawiono na rysunku",
    "figureSvg": "<svg viewBox=\"0 0 400 388\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Cztery układy współrzędnych A, B, C, D z fragmentami wykresów funkcji kwadratowych\"><text x=\"12.0\" y=\"32.0\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">A.</text><path d=\"M36.0,20.0V164.0 M48.0,20.0V164.0 M60.0,20.0V164.0 M84.0,20.0V164.0 M96.0,20.0V164.0 M108.0,20.0V164.0 M120.0,20.0V164.0 M132.0,20.0V164.0 M144.0,20.0V164.0 M156.0,20.0V164.0 M168.0,20.0V164.0 M180.0,20.0V164.0 M36.0,164.0H180.0 M36.0,152.0H180.0 M36.0,140.0H180.0 M36.0,116.0H180.0 M36.0,104.0H180.0 M36.0,92.0H180.0 M36.0,80.0H180.0 M36.0,68.0H180.0 M36.0,56.0H180.0 M36.0,44.0H180.0 M36.0,32.0H180.0 M36.0,20.0H180.0\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"26.0\" y1=\"128.0\" x2=\"192.0\" y2=\"128.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"196.0,128.0 190.0,125.0 190.0,131.0\" fill=\"currentColor\"/><line x1=\"72.0\" y1=\"174.0\" x2=\"72.0\" y2=\"8.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"72.0,4.0 69.0,10.0 75.0,10.0\" fill=\"currentColor\"/><path d=\"M36.0,125.5V130.5 M48.0,125.5V130.5 M60.0,125.5V130.5 M84.0,125.5V130.5 M96.0,125.5V130.5 M108.0,125.5V130.5 M120.0,125.5V130.5 M132.0,125.5V130.5 M144.0,125.5V130.5 M156.0,125.5V130.5 M168.0,125.5V130.5 M180.0,125.5V130.5 M69.5,164.0H74.5 M69.5,152.0H74.5 M69.5,140.0H74.5 M69.5,116.0H74.5 M69.5,104.0H74.5 M69.5,92.0H74.5 M69.5,80.0H74.5 M69.5,68.0H74.5 M69.5,56.0H74.5 M69.5,44.0H74.5 M69.5,32.0H74.5 M69.5,20.0H74.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><g font-size=\"7.2\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"36.0\" y=\"138.7\">−3</text><text x=\"48.0\" y=\"138.7\">−2</text><text x=\"60.0\" y=\"138.7\">−1</text><text x=\"84.0\" y=\"138.7\">1</text><text x=\"96.0\" y=\"138.7\">2</text><text x=\"108.0\" y=\"138.7\">3</text><text x=\"120.0\" y=\"138.7\">4</text><text x=\"132.0\" y=\"138.7\">5</text><text x=\"144.0\" y=\"138.7\">6</text><text x=\"156.0\" y=\"138.7\">7</text><text x=\"168.0\" y=\"138.7\">8</text><text x=\"180.0\" y=\"138.7\">9</text></g><g font-size=\"7.2\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"68.0\" y=\"137.2\">0</text><text x=\"67.5\" y=\"166.5\">−3</text><text x=\"67.5\" y=\"154.5\">−2</text><text x=\"67.5\" y=\"142.5\">−1</text><text x=\"67.5\" y=\"118.5\">1</text><text x=\"67.5\" y=\"106.5\">2</text><text x=\"67.5\" y=\"94.5\">3</text><text x=\"67.5\" y=\"82.5\">4</text><text x=\"67.5\" y=\"70.5\">5</text><text x=\"67.5\" y=\"58.5\">6</text><text x=\"67.5\" y=\"46.5\">7</text><text x=\"67.5\" y=\"34.5\">8</text><text x=\"67.5\" y=\"22.5\">9</text></g><text x=\"193.0\" y=\"140.0\" font-size=\"8.7\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"63.0\" y=\"12.0\" font-size=\"8.7\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M75.2,17.6 Q132.0,286.4 188.8,17.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"204.0\" y=\"32.0\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">B.</text><path d=\"M228.0,20.0V164.0 M240.0,20.0V164.0 M252.0,20.0V164.0 M276.0,20.0V164.0 M288.0,20.0V164.0 M300.0,20.0V164.0 M312.0,20.0V164.0 M324.0,20.0V164.0 M336.0,20.0V164.0 M348.0,20.0V164.0 M360.0,20.0V164.0 M372.0,20.0V164.0 M228.0,164.0H372.0 M228.0,152.0H372.0 M228.0,140.0H372.0 M228.0,116.0H372.0 M228.0,104.0H372.0 M228.0,92.0H372.0 M228.0,80.0H372.0 M228.0,68.0H372.0 M228.0,56.0H372.0 M228.0,44.0H372.0 M228.0,32.0H372.0 M228.0,20.0H372.0\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"218.0\" y1=\"128.0\" x2=\"384.0\" y2=\"128.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"388.0,128.0 382.0,125.0 382.0,131.0\" fill=\"currentColor\"/><line x1=\"264.0\" y1=\"174.0\" x2=\"264.0\" y2=\"8.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"264.0,4.0 261.0,10.0 267.0,10.0\" fill=\"currentColor\"/><path d=\"M228.0,125.5V130.5 M240.0,125.5V130.5 M252.0,125.5V130.5 M276.0,125.5V130.5 M288.0,125.5V130.5 M300.0,125.5V130.5 M312.0,125.5V130.5 M324.0,125.5V130.5 M336.0,125.5V130.5 M348.0,125.5V130.5 M360.0,125.5V130.5 M372.0,125.5V130.5 M261.5,164.0H266.5 M261.5,152.0H266.5 M261.5,140.0H266.5 M261.5,116.0H266.5 M261.5,104.0H266.5 M261.5,92.0H266.5 M261.5,80.0H266.5 M261.5,68.0H266.5 M261.5,56.0H266.5 M261.5,44.0H266.5 M261.5,32.0H266.5 M261.5,20.0H266.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><g font-size=\"7.2\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"228.0\" y=\"138.7\">−3</text><text x=\"240.0\" y=\"138.7\">−2</text><text x=\"252.0\" y=\"138.7\">−1</text><text x=\"276.0\" y=\"138.7\">1</text><text x=\"288.0\" y=\"138.7\">2</text><text x=\"300.0\" y=\"138.7\">3</text><text x=\"312.0\" y=\"138.7\">4</text><text x=\"324.0\" y=\"138.7\">5</text><text x=\"336.0\" y=\"138.7\">6</text><text x=\"348.0\" y=\"138.7\">7</text><text x=\"360.0\" y=\"138.7\">8</text><text x=\"372.0\" y=\"138.7\">9</text></g><g font-size=\"7.2\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"260.0\" y=\"137.2\">0</text><text x=\"259.5\" y=\"166.5\">−3</text><text x=\"259.5\" y=\"154.5\">−2</text><text x=\"259.5\" y=\"142.5\">−1</text><text x=\"259.5\" y=\"118.5\">1</text><text x=\"259.5\" y=\"106.5\">2</text><text x=\"259.5\" y=\"94.5\">3</text><text x=\"259.5\" y=\"82.5\">4</text><text x=\"259.5\" y=\"70.5\">5</text><text x=\"259.5\" y=\"58.5\">6</text><text x=\"259.5\" y=\"46.5\">7</text><text x=\"259.5\" y=\"34.5\">8</text><text x=\"259.5\" y=\"22.5\">9</text></g><text x=\"385.0\" y=\"140.0\" font-size=\"8.7\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"255.0\" y=\"12.0\" font-size=\"8.7\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M243.2,17.6 Q300.0,286.4 356.8,17.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"12.0\" y=\"218.0\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">C.</text><path d=\"M36.0,206.0V350.0 M48.0,206.0V350.0 M60.0,206.0V350.0 M84.0,206.0V350.0 M96.0,206.0V350.0 M108.0,206.0V350.0 M120.0,206.0V350.0 M132.0,206.0V350.0 M144.0,206.0V350.0 M156.0,206.0V350.0 M168.0,206.0V350.0 M180.0,206.0V350.0 M36.0,350.0H180.0 M36.0,338.0H180.0 M36.0,326.0H180.0 M36.0,302.0H180.0 M36.0,290.0H180.0 M36.0,278.0H180.0 M36.0,266.0H180.0 M36.0,254.0H180.0 M36.0,242.0H180.0 M36.0,230.0H180.0 M36.0,218.0H180.0 M36.0,206.0H180.0\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"26.0\" y1=\"314.0\" x2=\"192.0\" y2=\"314.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"196.0,314.0 190.0,311.0 190.0,317.0\" fill=\"currentColor\"/><line x1=\"72.0\" y1=\"360.0\" x2=\"72.0\" y2=\"194.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"72.0,190.0 69.0,196.0 75.0,196.0\" fill=\"currentColor\"/><path d=\"M36.0,311.5V316.5 M48.0,311.5V316.5 M60.0,311.5V316.5 M84.0,311.5V316.5 M96.0,311.5V316.5 M108.0,311.5V316.5 M120.0,311.5V316.5 M132.0,311.5V316.5 M144.0,311.5V316.5 M156.0,311.5V316.5 M168.0,311.5V316.5 M180.0,311.5V316.5 M69.5,350.0H74.5 M69.5,338.0H74.5 M69.5,326.0H74.5 M69.5,302.0H74.5 M69.5,290.0H74.5 M69.5,278.0H74.5 M69.5,266.0H74.5 M69.5,254.0H74.5 M69.5,242.0H74.5 M69.5,230.0H74.5 M69.5,218.0H74.5 M69.5,206.0H74.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><g font-size=\"7.2\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"36.0\" y=\"324.7\">−3</text><text x=\"48.0\" y=\"324.7\">−2</text><text x=\"60.0\" y=\"324.7\">−1</text><text x=\"84.0\" y=\"324.7\">1</text><text x=\"96.0\" y=\"324.7\">2</text><text x=\"108.0\" y=\"324.7\">3</text><text x=\"120.0\" y=\"324.7\">4</text><text x=\"132.0\" y=\"324.7\">5</text><text x=\"144.0\" y=\"324.7\">6</text><text x=\"156.0\" y=\"324.7\">7</text><text x=\"168.0\" y=\"324.7\">8</text><text x=\"180.0\" y=\"324.7\">9</text></g><g font-size=\"7.2\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"68.0\" y=\"323.2\">0</text><text x=\"67.5\" y=\"352.5\">−3</text><text x=\"67.5\" y=\"340.5\">−2</text><text x=\"67.5\" y=\"328.5\">−1</text><text x=\"67.5\" y=\"304.5\">1</text><text x=\"67.5\" y=\"292.5\">2</text><text x=\"67.5\" y=\"280.5\">3</text><text x=\"67.5\" y=\"268.5\">4</text><text x=\"67.5\" y=\"256.5\">5</text><text x=\"67.5\" y=\"244.5\">6</text><text x=\"67.5\" y=\"232.5\">7</text><text x=\"67.5\" y=\"220.5\">8</text><text x=\"67.5\" y=\"208.5\">9</text></g><text x=\"193.0\" y=\"326.0\" font-size=\"8.7\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"63.0\" y=\"198.0\" font-size=\"8.7\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M60.7,203.6 Q120.0,496.4 179.3,203.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"204.0\" y=\"218.0\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">D.</text><path d=\"M228.0,206.0V350.0 M240.0,206.0V350.0 M252.0,206.0V350.0 M276.0,206.0V350.0 M288.0,206.0V350.0 M300.0,206.0V350.0 M312.0,206.0V350.0 M324.0,206.0V350.0 M336.0,206.0V350.0 M348.0,206.0V350.0 M360.0,206.0V350.0 M372.0,206.0V350.0 M228.0,350.0H372.0 M228.0,338.0H372.0 M228.0,326.0H372.0 M228.0,302.0H372.0 M228.0,290.0H372.0 M228.0,278.0H372.0 M228.0,266.0H372.0 M228.0,254.0H372.0 M228.0,242.0H372.0 M228.0,230.0H372.0 M228.0,218.0H372.0 M228.0,206.0H372.0\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"218.0\" y1=\"314.0\" x2=\"384.0\" y2=\"314.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"388.0,314.0 382.0,311.0 382.0,317.0\" fill=\"currentColor\"/><line x1=\"264.0\" y1=\"360.0\" x2=\"264.0\" y2=\"194.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"264.0,190.0 261.0,196.0 267.0,196.0\" fill=\"currentColor\"/><path d=\"M228.0,311.5V316.5 M240.0,311.5V316.5 M252.0,311.5V316.5 M276.0,311.5V316.5 M288.0,311.5V316.5 M300.0,311.5V316.5 M312.0,311.5V316.5 M324.0,311.5V316.5 M336.0,311.5V316.5 M348.0,311.5V316.5 M360.0,311.5V316.5 M372.0,311.5V316.5 M261.5,350.0H266.5 M261.5,338.0H266.5 M261.5,326.0H266.5 M261.5,302.0H266.5 M261.5,290.0H266.5 M261.5,278.0H266.5 M261.5,266.0H266.5 M261.5,254.0H266.5 M261.5,242.0H266.5 M261.5,230.0H266.5 M261.5,218.0H266.5 M261.5,206.0H266.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><g font-size=\"7.2\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"228.0\" y=\"324.7\">−3</text><text x=\"240.0\" y=\"324.7\">−2</text><text x=\"252.0\" y=\"324.7\">−1</text><text x=\"276.0\" y=\"324.7\">1</text><text x=\"288.0\" y=\"324.7\">2</text><text x=\"300.0\" y=\"324.7\">3</text><text x=\"312.0\" y=\"324.7\">4</text><text x=\"324.0\" y=\"324.7\">5</text><text x=\"336.0\" y=\"324.7\">6</text><text x=\"348.0\" y=\"324.7\">7</text><text x=\"360.0\" y=\"324.7\">8</text><text x=\"372.0\" y=\"324.7\">9</text></g><g font-size=\"7.2\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"260.0\" y=\"323.2\">0</text><text x=\"259.5\" y=\"352.5\">−3</text><text x=\"259.5\" y=\"340.5\">−2</text><text x=\"259.5\" y=\"328.5\">−1</text><text x=\"259.5\" y=\"304.5\">1</text><text x=\"259.5\" y=\"292.5\">2</text><text x=\"259.5\" y=\"280.5\">3</text><text x=\"259.5\" y=\"268.5\">4</text><text x=\"259.5\" y=\"256.5\">5</text><text x=\"259.5\" y=\"244.5\">6</text><text x=\"259.5\" y=\"232.5\">7</text><text x=\"259.5\" y=\"220.5\">8</text><text x=\"259.5\" y=\"208.5\">9</text></g><text x=\"385.0\" y=\"326.0\" font-size=\"8.7\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"255.0\" y=\"198.0\" font-size=\"8.7\" font-style=\"italic\" fill=\"currentColor\">y</text><path d=\"M257.8,203.6 Q312.0,448.4 366.2,203.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>",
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
    "pdfPage": 13,
    "requiresPdfReference": true,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 14
  },
  {
    "id": "mmap-2023-p0-12-z12",
    "taskNumber": "12",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Proces stygnięcia naparu z ziół w otoczeniu o stałej temperaturze 22 °C opisuje funkcja wykładnicza T(x) = 78 · 2^(−0,05x) + 22, gdzie T(x) to temperatura naparu wyrażona w stopniach Celsjusza (°C) po x minutach liczonych od momentu x = 0, w którym zioła zalano wrzątkiem. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Temperatura naparu po 20 minutach od momentu zalania ziół wrzątkiem jest równa",
    "options": [
      {
        "key": "A",
        "label": "22 °C"
      },
      {
        "key": "B",
        "label": "39 °C"
      },
      {
        "key": "C",
        "label": "78 °C"
      },
      {
        "key": "D",
        "label": "61 °C"
      }
    ],
    "pdfPage": 14,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 15
  },
  {
    "id": "mmap-2023-p0-12-z13",
    "taskNumber": "13",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Ciąg arytmetyczny (aₙ) jest określony dla każdej liczby naturalnej n ≥ 1. W tym ciągu a₂ = 4 oraz a₃ = 9. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Szósty wyraz ciągu (aₙ) jest równy",
    "options": [
      {
        "key": "A",
        "label": "24"
      },
      {
        "key": "B",
        "label": "29"
      },
      {
        "key": "C",
        "label": "36"
      },
      {
        "key": "D",
        "label": "69"
      }
    ],
    "pdfPage": 14,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 16
  },
  {
    "id": "mmap-2023-p0-12-z14",
    "taskNumber": "14",
    "type": "true_false_multi",
    "maxPoints": 1,
    "prompt": "Ciąg (aₙ) jest określony dla każdej liczby naturalnej n ≥ 1. Suma n początkowych wyrazów tego ciągu jest określona wzorem Sₙ = 4 · (2ⁿ − 1) dla każdej liczby naturalnej n ≥ 1. Oceń prawdziwość poniższych stwierdzeń. Wybierz P, jeśli stwierdzenie jest prawdziwe, albo F – jeśli jest fałszywe.",
    "mathExpression": "Sₙ = 4 · (2ⁿ − 1),   n ≥ 1",
    "statements": [
      {
        "id": "s1",
        "text": "Pierwszy wyraz ciągu (aₙ) jest równy 4."
      },
      {
        "id": "s2",
        "text": "Drugi wyraz ciągu (aₙ) jest równy 12."
      }
    ],
    "pdfPage": 15,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 17
  },
  {
    "id": "mmap-2023-p0-12-z15",
    "taskNumber": "15",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Trzywyrazowy ciąg (1 − 2a, 12, 48) jest geometryczny. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Liczba a jest równa",
    "options": [
      {
        "key": "A",
        "label": "(−1)"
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
        "label": "12,5"
      }
    ],
    "pdfPage": 15,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 18
  },
  {
    "id": "mmap-2023-p0-12-z16",
    "taskNumber": "16",
    "type": "text",
    "maxPoints": 2,
    "prompt": "Dane są dwa kąty o miarach α oraz β, spełniające warunki: α ∈ (0°, 180°) i tg α = −2/3 oraz β ∈ (0°, 180°) i cos β = 1 / √10. Na rysunkach A–F w kartezjańskim układzie współrzędnych (x, y) zaznaczono różne kąty – w tym kąt o mierze α oraz kąt o mierze β. Jedno z ramion każdego z tych kątów pokrywa się z dodatnią półosią Ox, a drugie przechodzi przez jeden z punktów o współrzędnych całkowitych: A lub B, lub C, lub D, lub E, lub F. Uzupełnij tabelę. Wpisz w każdą pustą komórkę właściwą literę A–F.",
    "mathExpression": "α ∈ (0°, 180°),  tg α = −2/3;     β ∈ (0°, 180°),  cos β = 1 / √10",
    "figureSvg": "<svg viewBox=\"0 0 388 402\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Sześć wykresów kątów A, B, C, D, E, F w układzie współrzędnych\"><text x=\"14.0\" y=\"28.0\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">A.</text><path d=\"M38.0,22.0V106.0 M59.0,22.0V106.0 M80.0,22.0V106.0 M122.0,22.0V106.0 M143.0,22.0V106.0 M164.0,22.0V106.0 M38.0,106.0H164.0 M38.0,64.0H164.0 M38.0,43.0H164.0 M38.0,22.0H164.0\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"28.0\" y1=\"85.0\" x2=\"176.0\" y2=\"85.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"180.0,85.0 174.0,82.2 174.0,87.8\" fill=\"currentColor\"/><line x1=\"101.0\" y1=\"116.0\" x2=\"101.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"101.0,6.0 98.2,12.0 103.8,12.0\" fill=\"currentColor\"/><path d=\"M38.0,82.5V87.5 M59.0,82.5V87.5 M80.0,82.5V87.5 M122.0,82.5V87.5 M143.0,82.5V87.5 M164.0,82.5V87.5 M98.5,106.0H103.5 M98.5,64.0H103.5 M98.5,43.0H103.5 M98.5,22.0H103.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><path d=\"M101.0,85.0 L119.0,85.0 A18.0,18.0 0 0 0 91.0,70.0 Z\" fill=\"currentColor\" fill-opacity=\"0.24\"/><path d=\"M119.0,85.0 A18.0,18.0 0 0 0 91.0,70.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"101.0\" y1=\"85.0\" x2=\"51.4\" y2=\"14.0\" stroke=\"currentColor\" stroke-width=\"1.7\"/><circle cx=\"59.0\" cy=\"22.0\" r=\"3.2\" fill=\"currentColor\"/><text x=\"48.0\" y=\"24.0\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">A</text><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"38.0\" y=\"96.5\">−3</text><text x=\"59.0\" y=\"96.5\">−2</text><text x=\"80.0\" y=\"96.5\">−1</text><text x=\"122.0\" y=\"96.5\">1</text><text x=\"143.0\" y=\"96.5\">2</text><text x=\"164.0\" y=\"96.5\">3</text></g><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"97.5\" y=\"95.0\">0</text><text x=\"96.5\" y=\"109.0\">−1</text><text x=\"96.5\" y=\"67.0\">1</text><text x=\"96.5\" y=\"46.0\">2</text><text x=\"96.5\" y=\"25.0\">3</text></g><text x=\"177.0\" y=\"96.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"92.0\" y=\"14.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"204.0\" y=\"28.0\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">B.</text><path d=\"M228.0,22.0V106.0 M249.0,22.0V106.0 M270.0,22.0V106.0 M312.0,22.0V106.0 M333.0,22.0V106.0 M354.0,22.0V106.0 M228.0,106.0H354.0 M228.0,64.0H354.0 M228.0,43.0H354.0 M228.0,22.0H354.0\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"218.0\" y1=\"85.0\" x2=\"366.0\" y2=\"85.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"370.0,85.0 364.0,82.2 364.0,87.8\" fill=\"currentColor\"/><line x1=\"291.0\" y1=\"116.0\" x2=\"291.0\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"291.0,6.0 288.2,12.0 293.8,12.0\" fill=\"currentColor\"/><path d=\"M228.0,82.5V87.5 M249.0,82.5V87.5 M270.0,82.5V87.5 M312.0,82.5V87.5 M333.0,82.5V87.5 M354.0,82.5V87.5 M288.5,106.0H293.5 M288.5,64.0H293.5 M288.5,43.0H293.5 M288.5,22.0H293.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><path d=\"M291.0,85.0 L309.0,85.0 A18.0,18.0 0 0 0 276.0,75.0 Z\" fill=\"currentColor\" fill-opacity=\"0.24\"/><path d=\"M309.0,85.0 A18.0,18.0 0 0 0 276.0,75.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"291.0\" y1=\"85.0\" x2=\"222.0\" y2=\"35.4\" stroke=\"currentColor\" stroke-width=\"1.7\"/><circle cx=\"228.0\" cy=\"43.0\" r=\"3.2\" fill=\"currentColor\"/><text x=\"226.0\" y=\"36.0\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">B</text><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"228.0\" y=\"96.5\">−3</text><text x=\"249.0\" y=\"96.5\">−2</text><text x=\"270.0\" y=\"96.5\">−1</text><text x=\"312.0\" y=\"96.5\">1</text><text x=\"333.0\" y=\"96.5\">2</text><text x=\"354.0\" y=\"96.5\">3</text></g><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"287.5\" y=\"95.0\">0</text><text x=\"286.5\" y=\"109.0\">−1</text><text x=\"286.5\" y=\"67.0\">1</text><text x=\"286.5\" y=\"46.0\">2</text><text x=\"286.5\" y=\"25.0\">3</text></g><text x=\"367.0\" y=\"96.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"282.0\" y=\"14.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"14.0\" y=\"158.0\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">C.</text><path d=\"M38.0,152.0V236.0 M59.0,152.0V236.0 M80.0,152.0V236.0 M122.0,152.0V236.0 M143.0,152.0V236.0 M164.0,152.0V236.0 M38.0,236.0H164.0 M38.0,194.0H164.0 M38.0,173.0H164.0 M38.0,152.0H164.0\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"28.0\" y1=\"215.0\" x2=\"176.0\" y2=\"215.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"180.0,215.0 174.0,212.2 174.0,217.8\" fill=\"currentColor\"/><line x1=\"101.0\" y1=\"246.0\" x2=\"101.0\" y2=\"140.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"101.0,136.0 98.2,142.0 103.8,142.0\" fill=\"currentColor\"/><path d=\"M38.0,212.5V217.5 M59.0,212.5V217.5 M80.0,212.5V217.5 M122.0,212.5V217.5 M143.0,212.5V217.5 M164.0,212.5V217.5 M98.5,236.0H103.5 M98.5,194.0H103.5 M98.5,173.0H103.5 M98.5,152.0H103.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><path d=\"M101.0,215.0 L119.0,215.0 A18.0,18.0 0 0 0 116.0,205.0 Z\" fill=\"currentColor\" fill-opacity=\"0.24\"/><path d=\"M119.0,215.0 A18.0,18.0 0 0 0 116.0,205.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"101.0\" y1=\"215.0\" x2=\"170.0\" y2=\"165.4\" stroke=\"currentColor\" stroke-width=\"1.7\"/><circle cx=\"164.0\" cy=\"173.0\" r=\"3.2\" fill=\"currentColor\"/><text x=\"162.0\" y=\"166.0\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">C</text><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"38.0\" y=\"226.5\">−3</text><text x=\"59.0\" y=\"226.5\">−2</text><text x=\"80.0\" y=\"226.5\">−1</text><text x=\"122.0\" y=\"226.5\">1</text><text x=\"143.0\" y=\"226.5\">2</text><text x=\"164.0\" y=\"226.5\">3</text></g><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"97.5\" y=\"225.0\">0</text><text x=\"96.5\" y=\"239.0\">−1</text><text x=\"96.5\" y=\"197.0\">1</text><text x=\"96.5\" y=\"176.0\">2</text><text x=\"96.5\" y=\"155.0\">3</text></g><text x=\"177.0\" y=\"226.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"92.0\" y=\"144.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"204.0\" y=\"158.0\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">D.</text><path d=\"M228.0,152.0V236.0 M249.0,152.0V236.0 M270.0,152.0V236.0 M312.0,152.0V236.0 M333.0,152.0V236.0 M354.0,152.0V236.0 M228.0,236.0H354.0 M228.0,194.0H354.0 M228.0,173.0H354.0 M228.0,152.0H354.0\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"218.0\" y1=\"215.0\" x2=\"366.0\" y2=\"215.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"370.0,215.0 364.0,212.2 364.0,217.8\" fill=\"currentColor\"/><line x1=\"291.0\" y1=\"246.0\" x2=\"291.0\" y2=\"140.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"291.0,136.0 288.2,142.0 293.8,142.0\" fill=\"currentColor\"/><path d=\"M228.0,212.5V217.5 M249.0,212.5V217.5 M270.0,212.5V217.5 M312.0,212.5V217.5 M333.0,212.5V217.5 M354.0,212.5V217.5 M288.5,236.0H293.5 M288.5,194.0H293.5 M288.5,173.0H293.5 M288.5,152.0H293.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><path d=\"M291.0,215.0 L309.0,215.0 A18.0,18.0 0 0 0 296.7,197.9 Z\" fill=\"currentColor\" fill-opacity=\"0.24\"/><path d=\"M309.0,215.0 A18.0,18.0 0 0 0 296.7,197.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"291.0\" y1=\"215.0\" x2=\"316.3\" y2=\"144.0\" stroke=\"currentColor\" stroke-width=\"1.7\"/><circle cx=\"312.0\" cy=\"152.0\" r=\"3.2\" fill=\"currentColor\"/><text x=\"318.0\" y=\"155.0\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">D</text><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"228.0\" y=\"226.5\">−3</text><text x=\"249.0\" y=\"226.5\">−2</text><text x=\"270.0\" y=\"226.5\">−1</text><text x=\"312.0\" y=\"226.5\">1</text><text x=\"333.0\" y=\"226.5\">2</text><text x=\"354.0\" y=\"226.5\">3</text></g><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"287.5\" y=\"225.0\">0</text><text x=\"286.5\" y=\"239.0\">−1</text><text x=\"286.5\" y=\"197.0\">1</text><text x=\"286.5\" y=\"176.0\">2</text><text x=\"286.5\" y=\"155.0\">3</text></g><text x=\"367.0\" y=\"226.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"282.0\" y=\"144.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"14.0\" y=\"288.0\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">E.</text><path d=\"M38.0,282.0V366.0 M59.0,282.0V366.0 M80.0,282.0V366.0 M122.0,282.0V366.0 M143.0,282.0V366.0 M164.0,282.0V366.0 M38.0,366.0H164.0 M38.0,324.0H164.0 M38.0,303.0H164.0 M38.0,282.0H164.0\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"28.0\" y1=\"345.0\" x2=\"176.0\" y2=\"345.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"180.0,345.0 174.0,342.2 174.0,347.8\" fill=\"currentColor\"/><line x1=\"101.0\" y1=\"376.0\" x2=\"101.0\" y2=\"270.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"101.0,266.0 98.2,272.0 103.8,272.0\" fill=\"currentColor\"/><path d=\"M38.0,342.5V347.5 M59.0,342.5V347.5 M80.0,342.5V347.5 M122.0,342.5V347.5 M143.0,342.5V347.5 M164.0,342.5V347.5 M98.5,366.0H103.5 M98.5,324.0H103.5 M98.5,303.0H103.5 M98.5,282.0H103.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><path d=\"M101.0,345.0 L119.0,345.0 A18.0,18.0 0 0 0 95.3,327.9 Z\" fill=\"currentColor\" fill-opacity=\"0.24\"/><path d=\"M119.0,345.0 A18.0,18.0 0 0 0 95.3,327.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"101.0\" y1=\"345.0\" x2=\"75.7\" y2=\"274.0\" stroke=\"currentColor\" stroke-width=\"1.7\"/><circle cx=\"80.0\" cy=\"282.0\" r=\"3.2\" fill=\"currentColor\"/><text x=\"69.0\" y=\"285.0\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">E</text><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"38.0\" y=\"356.5\">−3</text><text x=\"59.0\" y=\"356.5\">−2</text><text x=\"80.0\" y=\"356.5\">−1</text><text x=\"122.0\" y=\"356.5\">1</text><text x=\"143.0\" y=\"356.5\">2</text><text x=\"164.0\" y=\"356.5\">3</text></g><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"97.5\" y=\"355.0\">0</text><text x=\"96.5\" y=\"369.0\">−1</text><text x=\"96.5\" y=\"327.0\">1</text><text x=\"96.5\" y=\"306.0\">2</text><text x=\"96.5\" y=\"285.0\">3</text></g><text x=\"177.0\" y=\"356.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"92.0\" y=\"274.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">y</text><text x=\"204.0\" y=\"288.0\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">F.</text><path d=\"M228.0,282.0V366.0 M249.0,282.0V366.0 M270.0,282.0V366.0 M312.0,282.0V366.0 M333.0,282.0V366.0 M354.0,282.0V366.0 M228.0,366.0H354.0 M228.0,324.0H354.0 M228.0,303.0H354.0 M228.0,282.0H354.0\" stroke=\"currentColor\" stroke-opacity=\"0.16\" stroke-width=\"0.9\"/><line x1=\"218.0\" y1=\"345.0\" x2=\"366.0\" y2=\"345.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"370.0,345.0 364.0,342.2 364.0,347.8\" fill=\"currentColor\"/><line x1=\"291.0\" y1=\"376.0\" x2=\"291.0\" y2=\"270.0\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polygon points=\"291.0,266.0 288.2,272.0 293.8,272.0\" fill=\"currentColor\"/><path d=\"M228.0,342.5V347.5 M249.0,342.5V347.5 M270.0,342.5V347.5 M312.0,342.5V347.5 M333.0,342.5V347.5 M354.0,342.5V347.5 M288.5,366.0H293.5 M288.5,324.0H293.5 M288.5,303.0H293.5 M288.5,282.0H293.5\" stroke=\"currentColor\" stroke-width=\"0.9\"/><path d=\"M291.0,345.0 L309.0,345.0 A18.0,18.0 0 0 0 308.1,339.3 Z\" fill=\"currentColor\" fill-opacity=\"0.24\"/><path d=\"M309.0,345.0 A18.0,18.0 0 0 0 308.1,339.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"291.0\" y1=\"345.0\" x2=\"360.0\" y2=\"319.7\" stroke=\"currentColor\" stroke-width=\"1.7\"/><circle cx=\"354.0\" cy=\"324.0\" r=\"3.2\" fill=\"currentColor\"/><text x=\"352.0\" y=\"317.0\" font-size=\"11\" font-style=\"italic\" fill=\"currentColor\">F</text><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"228.0\" y=\"356.5\">−3</text><text x=\"249.0\" y=\"356.5\">−2</text><text x=\"270.0\" y=\"356.5\">−1</text><text x=\"312.0\" y=\"356.5\">1</text><text x=\"333.0\" y=\"356.5\">2</text><text x=\"354.0\" y=\"356.5\">3</text></g><g font-size=\"8.5\" fill=\"currentColor\" text-anchor=\"end\" paint-order=\"stroke\" stroke=\"var(--bg-subtle, #ffffff)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><text x=\"287.5\" y=\"355.0\">0</text><text x=\"286.5\" y=\"369.0\">−1</text><text x=\"286.5\" y=\"327.0\">1</text><text x=\"286.5\" y=\"306.0\">2</text><text x=\"286.5\" y=\"285.0\">3</text></g><text x=\"367.0\" y=\"356.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">x</text><text x=\"282.0\" y=\"274.0\" font-size=\"10.5\" font-style=\"italic\" fill=\"currentColor\">y</text></svg>",
    "subItems": [
      {
        "id": "s1",
        "label": "16.1. Kąt α jest zaznaczony na rysunku (wpisz literę A–F):",
        "placeholder": "Wpisz odpowiedź..."
      },
      {
        "id": "s2",
        "label": "16.2. Kąt β jest zaznaczony na rysunku (wpisz literę A–F):",
        "placeholder": "Wpisz odpowiedź..."
      }
    ],
    "pdfPage": 16,
    "requiresPdfReference": true,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 19
  },
  {
    "id": "mmap-2023-p0-12-z17",
    "taskNumber": "17",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Kąt α jest ostry oraz sin α = √5 / 3. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Tangens kąta α jest równy",
    "options": [
      {
        "key": "A",
        "label": "√5 / 2"
      },
      {
        "key": "B",
        "label": "2 / 3"
      },
      {
        "key": "C",
        "label": "2√5 / 5"
      },
      {
        "key": "D",
        "label": "3√5 / 5"
      }
    ],
    "pdfPage": 17,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 20
  },
  {
    "id": "mmap-2023-p0-12-z18",
    "taskNumber": "18",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) dana jest prosta l o równaniu y = 3/2 x − 15/2. Prosta k jest prostopadła do prostej l i przechodzi przez punkt P = (6, 0). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Prosta k ma równanie",
    "options": [
      {
        "key": "A",
        "label": "y = 3/2 x + 6"
      },
      {
        "key": "B",
        "label": "y = −2/3 x + 6"
      },
      {
        "key": "C",
        "label": "y = 3/2 x − 9"
      },
      {
        "key": "D",
        "label": "y = −2/3 x + 4"
      }
    ],
    "pdfPage": 18,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 21
  },
  {
    "id": "mmap-2023-p0-12-z19",
    "taskNumber": "19",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) dane są proste k oraz l o równaniach k: y = −1/2 x − 7 oraz l: y = (2m − 1)x + 13. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Proste k oraz l są równoległe, gdy",
    "options": [
      {
        "key": "A",
        "label": "m = (−1/2)"
      },
      {
        "key": "B",
        "label": "m = 1/4"
      },
      {
        "key": "C",
        "label": "m = 3/2"
      },
      {
        "key": "D",
        "label": "m = 2"
      }
    ],
    "pdfPage": 18,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 22
  },
  {
    "id": "mmap-2023-p0-12-z20",
    "taskNumber": "20",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) dany jest okrąg O o środku w punkcie S = (4, −2). Okrąg O jest styczny do osi Ox układu współrzędnych. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Okrąg O jest określony równaniem",
    "options": [
      {
        "key": "A",
        "label": "(x − 4)² + (y + 2)² = 4"
      },
      {
        "key": "B",
        "label": "(x − 4)² + (y + 2)² = 2"
      },
      {
        "key": "C",
        "label": "(x + 4)² + (y − 2)² = 4"
      },
      {
        "key": "D",
        "label": "(x + 4)² + (y − 2)² = 2"
      }
    ],
    "pdfPage": 19,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 23
  },
  {
    "id": "mmap-2023-p0-12-z21",
    "taskNumber": "21",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) punkty K = (−7, −2) oraz L = (−1, 4) są wierzchołkami trójkąta równobocznego KLM. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Pole trójkąta KLM jest równe",
    "options": [
      {
        "key": "A",
        "label": "17√2"
      },
      {
        "key": "B",
        "label": "17√3"
      },
      {
        "key": "C",
        "label": "18√2"
      },
      {
        "key": "D",
        "label": "18√3"
      }
    ],
    "pdfPage": 19,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 24
  },
  {
    "id": "mmap-2023-p0-12-z22",
    "taskNumber": "22",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Punkty A, B oraz C leżą na okręgu o środku w punkcie O. Prosta k jest styczna do tego okręgu w punkcie A i tworzy z cięciwą AB kąt o mierze 32°. Ponadto odcinek AC jest średnicą tego okręgu (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Miara kąta rozwartego BOC jest równa",
    "figureSvg": "<svg viewBox=\"0 0 300 226\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Okrąg o środku O ze średnicą AC, styczną k w punkcie A oraz cięciwą AB tworzącą z prostą k kąt 32 stopnie\"><path d=\"M150.0,110.0 L150.0,88.0 A22.0,22.0 0 0 1 169.8,119.6 Z\" fill=\"currentColor\" fill-opacity=\"0.22\"/><path d=\"M150.0,88.0 A22.0,22.0 0 0 1 169.8,119.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M150.0,190.0 L192.0,190.0 A42.0,42.0 0 0 0 185.6,167.7 Z\" fill=\"currentColor\" fill-opacity=\"0.22\"/><path d=\"M192.0,190.0 A42.0,42.0 0 0 0 185.6,167.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"150.0\" cy=\"110.0\" r=\"80.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/><line x1=\"42\" y1=\"190.0\" x2=\"258\" y2=\"190.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"150.0\" y1=\"190.0\" x2=\"150.0\" y2=\"30.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polyline points=\"150.0,190.0 221.9,145.1 150.0,30.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"150.0\" y1=\"110.0\" x2=\"221.9\" y2=\"145.1\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"150.0\" cy=\"110.0\" r=\"2.6\" fill=\"currentColor\"/><circle cx=\"150.0\" cy=\"190.0\" r=\"2.3\" fill=\"currentColor\"/><circle cx=\"221.9\" cy=\"145.1\" r=\"2.3\" fill=\"currentColor\"/><circle cx=\"150.0\" cy=\"30.0\" r=\"2.3\" fill=\"currentColor\"/><g font-size=\"11.5\" fill=\"currentColor\"><text x=\"137.0\" y=\"114.0\" font-style=\"italic\">O</text><text x=\"150.0\" y=\"205.0\" text-anchor=\"middle\" font-style=\"italic\">A</text><text x=\"228.9\" y=\"151.1\" font-style=\"italic\">B</text><text x=\"150.0\" y=\"23.0\" text-anchor=\"middle\" font-style=\"italic\">C</text><text x=\"52\" y=\"184.0\" font-style=\"italic\">k</text><text x=\"176.0\" y=\"187.0\" font-size=\"10.5\">32°</text></g></svg>",
    "options": [
      {
        "key": "A",
        "label": "148°"
      },
      {
        "key": "B",
        "label": "116°"
      },
      {
        "key": "C",
        "label": "154°"
      },
      {
        "key": "D",
        "label": "122°"
      }
    ],
    "pdfPage": 20,
    "requiresPdfReference": true,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 25
  },
  {
    "id": "mmap-2023-p0-12-z23",
    "taskNumber": "23",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W rombie ABCD dłuższa przekątna AC ma długość 12 i tworzy z bokiem AB kąt o mierze 30° (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Pole rombu ABCD jest równe",
    "figureSvg": "<svg viewBox=\"0 0 300 192\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Romb ABCD z przekątną AC długości 12 tworzącą z bokiem AB kąt 30 stopni\"><path d=\"M45.0,162.0 L91.0,162.0 A46.0,46.0 0 0 0 84.8,139.0 Z\" fill=\"currentColor\" fill-opacity=\"0.22\"/><path d=\"M91.0,162.0 A46.0,46.0 0 0 0 84.8,139.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"45.0,162.0 185.0,162.0 255.0,40.8 115.0,40.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><line x1=\"45.0\" y1=\"162.0\" x2=\"255.0\" y2=\"40.8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><g font-size=\"11.5\" fill=\"currentColor\"><text x=\"34.0\" y=\"174.0\" font-style=\"italic\">A</text><text x=\"189.0\" y=\"174.0\" font-style=\"italic\">B</text><text x=\"260.0\" y=\"36.8\" font-style=\"italic\">C</text><text x=\"104.0\" y=\"36.8\" font-style=\"italic\">D</text><text x=\"142.0\" y=\"93.4\" transform=\"rotate(-30 142.0 93.4)\">12</text><text x=\"75.0\" y=\"159.0\" font-size=\"10.5\">30°</text></g></svg>",
    "options": [
      {
        "key": "A",
        "label": "24"
      },
      {
        "key": "B",
        "label": "36"
      },
      {
        "key": "C",
        "label": "24√3"
      },
      {
        "key": "D",
        "label": "36√2"
      }
    ],
    "pdfPage": 21,
    "requiresPdfReference": true,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 26
  },
  {
    "id": "mmap-2023-p0-12-z24",
    "taskNumber": "24",
    "type": "open",
    "maxPoints": 2,
    "prompt": "Dany jest okrąg O o środku w punkcie S. Średnica AB tego okręgu przecina cięciwę CD w punkcie P (zobacz rysunek). Ponadto: |PB| = 4, |PC| = 8 oraz |PD| = 5. Oblicz promień okręgu O. Zapisz obliczenia.",
    "mathExpression": "|PB| = 4,   |PC| = 8,   |PD| = 5",
    "figureSvg": "<svg viewBox=\"0 0 300 230\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Okrąg o środku S, średnica AB przecinająca cięciwę CD w punkcie P oraz pomocnicze odcinki DB i AC\"><circle cx=\"150.0\" cy=\"115.0\" r=\"91.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/><line x1=\"118.9\" y1=\"200.5\" x2=\"181.1\" y2=\"29.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"230.2\" y1=\"158.0\" x2=\"121.6\" y2=\"28.6\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"121.6\" y1=\"28.6\" x2=\"181.1\" y2=\"29.5\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"118.9\" y1=\"200.5\" x2=\"230.2\" y2=\"158.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><circle cx=\"150.0\" cy=\"115.0\" r=\"2.6\" fill=\"currentColor\"/><circle cx=\"163.3\" cy=\"78.4\" r=\"2.6\" fill=\"currentColor\"/><g font-size=\"11.5\" fill=\"currentColor\" font-style=\"italic\"><text x=\"138.0\" y=\"119.0\">S</text><text x=\"151.3\" y=\"82.4\">P</text><text x=\"110.9\" y=\"213.5\">A</text><text x=\"184.1\" y=\"24.5\">B</text><text x=\"234.2\" y=\"168.0\">C</text><text x=\"112.6\" y=\"23.6\">D</text></g></svg>",
    "placeholder": "Skorzystaj z podobieństwa trójkątów APC i DPB (lub twierdzenia o dwóch cięciwach), wyznacz |PA|, średnicę AB i promień r...",
    "pdfPage": 22,
    "requiresPdfReference": true,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 27
  },
  {
    "id": "mmap-2023-p0-12-z25",
    "taskNumber": "25",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Dany jest sześcian ABCDEFGH o krawędzi długości 5. Wewnątrz sześcianu znajduje się punkt P (zobacz rysunek). Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Suma odległości punktu P od wszystkich ścian sześcianu ABCDEFGH jest równa",
    "figureSvg": "<svg viewBox=\"0 0 270 225\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Sześcian ABCDEFGH o krawędzi długości 5 i punkt P znajdujący się wewnątrz sześcianu\"><path d=\"M60,190 H168 V82 H60 Z M168,190 L212,154 V46 H104 L60,82 M168,82 L212,46\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><path d=\"M60,190 L104,154 H212 M104,154 V46\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><circle cx=\"136\" cy=\"112\" r=\"2.7\" fill=\"currentColor\"/><g font-size=\"11.5\" fill=\"currentColor\"><text x=\"52\" y=\"204\" font-style=\"italic\">A</text><text x=\"169\" y=\"204\" font-style=\"italic\">B</text><text x=\"218\" y=\"158\" font-style=\"italic\">C</text><text x=\"95\" y=\"150\" font-style=\"italic\">D</text><text x=\"48\" y=\"83\" font-style=\"italic\">E</text><text x=\"172\" y=\"92\" font-style=\"italic\">F</text><text x=\"214\" y=\"40\" font-style=\"italic\">G</text><text x=\"102\" y=\"38\" font-style=\"italic\">H</text><text x=\"132\" y=\"126\" font-style=\"italic\">P</text><text x=\"220\" y=\"103\">5</text></g></svg>",
    "options": [
      {
        "key": "A",
        "label": "15"
      },
      {
        "key": "B",
        "label": "20"
      },
      {
        "key": "C",
        "label": "25"
      },
      {
        "key": "D",
        "label": "30"
      }
    ],
    "pdfPage": 23,
    "requiresPdfReference": true,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 28
  },
  {
    "id": "mmap-2023-p0-12-z26",
    "taskNumber": "26",
    "type": "open",
    "maxPoints": 3,
    "prompt": "Objętość ostrosłupa prawidłowego czworokątnego jest równa 384. Wysokość ściany bocznej tego ostrosłupa tworzy z płaszczyzną podstawy kąt o mierze α taki, że tg α = 4/3 (zobacz rysunek). Oblicz wysokość ściany bocznej tego ostrosłupa. Zapisz obliczenia.",
    "mathExpression": "V = 384,   tg α = 4/3",
    "figureSvg": "<svg viewBox=\"0 0 300 192\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Ostrosłup prawidłowy czworokątny z zaznaczonym kątem nachylenia α wysokości ściany bocznej do płaszczyzny podstawy\"><polygon points=\"152.5,22.0 152.5,135.0 222.5,145.0\" fill=\"currentColor\" fill-opacity=\"0.14\"/><path d=\"M35.0,155.0 L130.0,95.0 L270.0,115.0 M152.5,22.0 L130.0,95.0 M35.0,155.0 L270.0,115.0 M175.0,175.0 L130.0,95.0 M152.5,22.0 V135.0 L222.5,145.0 L152.5,22.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><polyline points=\"152.5,124.0 163.4,125.6 163.4,136.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\"/><circle cx=\"157.9\" cy=\"130.3\" r=\"1.4\" fill=\"currentColor\"/><polyline points=\"217.1,135.4 226.4,129.6 231.8,139.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\"/><circle cx=\"224.4\" cy=\"137.3\" r=\"1.4\" fill=\"currentColor\"/><path d=\"M200.7,141.9 A22.0,22.0 0 0 1 211.6,125.9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.3\"/><polyline points=\"35.0,155.0 175.0,175.0 270.0,115.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><path d=\"M152.5,22.0 L35.0,155.0 M152.5,22.0 L175.0,175.0 M152.5,22.0 L270.0,115.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><text x=\"189.5\" y=\"134.0\" font-size=\"11.5\" font-style=\"italic\" fill=\"currentColor\">α</text></svg>",
    "placeholder": "Wyraź wysokość ostrosłupa H oraz krawędź podstawy a przez jedną zmienną z tg α = 4/3, użyj V = 384 i oblicz wysokość ściany bocznej...",
    "pdfPage": 24,
    "requiresPdfReference": true,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 29
  },
  {
    "id": "mmap-2023-p0-12-z27",
    "taskNumber": "27",
    "type": "open",
    "maxPoints": 2,
    "prompt": "E-dowód ma zapisany na pierwszej stronie specjalny sześciocyfrowy numer CAN, który zabezpiecza go przed odczytaniem danych przez osoby nieuprawnione. Oblicz, ile jest wszystkich sześciocyfrowych numerów CAN o różnych cyfrach, spełniających warunek: trzy pierwsze cyfry są kolejnymi wyrazami ciągu arytmetycznego o różnicy (−3). Zapisz obliczenia.",
    "mathExpression": "6-cyfrowy numer CAN o różnych cyfrach;   pierwsze 3 cyfry: ciąg arytmetyczny o r = −3",
    "placeholder": "Wypisz wszystkie możliwe trójki pierwszych trzech cyfr, a następnie zlicz wybory trzech kolejnych różnych cyfr...",
    "pdfPage": 26,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 30
  },
  {
    "id": "mmap-2023-p0-12-z28",
    "taskNumber": "28",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Doświadczenie losowe polega na dwukrotnym rzucie symetryczną sześcienną kostką do gry, która na każdej ściance ma inną liczbę oczek – od jednego oczka do sześciu oczek. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Prawdopodobieństwo zdarzenia polegającego na tym, że iloczyn liczb wyrzuconych oczek jest liczbą nieparzystą, jest równe",
    "options": [
      {
        "key": "A",
        "label": "1/2"
      },
      {
        "key": "B",
        "label": "1/5"
      },
      {
        "key": "C",
        "label": "1/4"
      },
      {
        "key": "D",
        "label": "3/4"
      }
    ],
    "pdfPage": 27,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 31
  },
  {
    "id": "mmap-2023-p0-12-z29-1",
    "taskNumber": "29.1",
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W hurtowni owoców wyselekcjonowane jabłko spełnia normę jakości, gdy jego masa (po zaokrągleniu do pełnych dekagramów) mieści się w przedziale [19 dag, 21 dag]. Pobrano próbę kontrolną liczącą 50 jabłek i następnie zważono każde z nich. Na poniższym wykresie słupkowym przedstawiono rozkład masy jabłek w badanej próbie. Na osi poziomej podano – wyrażoną w dekagramach – masę jabłka (w zaokrągleniu do pełnych dekagramów), a na osi pionowej przedstawiono liczbę jabłek o określonej masie. Spośród 50 zważonych jabłek z pobranej próby kontrolnej losujemy jedno jabłko. Dokończ zdanie. Wybierz właściwą odpowiedź spośród podanych.",
    "mathExpression": "Prawdopodobieństwo zdarzenia polegającego na tym, że wylosowane jabłko spełnia normę jakości, jest równe",
    "figureSvg": "<svg viewBox=\"0 0 380 218\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres słupkowy rozkładu masy 50 jabłek: 17 dag (2), 18 dag (6), 19 dag (8), 20 dag (17), 21 dag (11), 22 dag (3), 23 dag (3)\"><line x1=\"63.0\" y1=\"178.0\" x2=\"68.0\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"161.0\" x2=\"356.0\" y2=\"161.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"161.0\" x2=\"68.0\" y2=\"161.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"144.0\" x2=\"356.0\" y2=\"144.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"144.0\" x2=\"68.0\" y2=\"144.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"127.0\" x2=\"356.0\" y2=\"127.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"127.0\" x2=\"68.0\" y2=\"127.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"110.0\" x2=\"356.0\" y2=\"110.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"110.0\" x2=\"68.0\" y2=\"110.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"93.0\" x2=\"356.0\" y2=\"93.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"93.0\" x2=\"68.0\" y2=\"93.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"76.0\" x2=\"356.0\" y2=\"76.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"76.0\" x2=\"68.0\" y2=\"76.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"59.0\" x2=\"356.0\" y2=\"59.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"59.0\" x2=\"68.0\" y2=\"59.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"42.0\" x2=\"356.0\" y2=\"42.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"42.0\" x2=\"68.0\" y2=\"42.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"25.0\" x2=\"356.0\" y2=\"25.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"25.0\" x2=\"68.0\" y2=\"25.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M68.0,20 V178.0 H356.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><g font-size=\"10\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"60.0\" y=\"181.5\">0</text><text x=\"60.0\" y=\"164.5\">2</text><text x=\"60.0\" y=\"147.5\">4</text><text x=\"60.0\" y=\"130.5\">6</text><text x=\"60.0\" y=\"113.5\">8</text><text x=\"60.0\" y=\"96.5\">10</text><text x=\"60.0\" y=\"79.5\">12</text><text x=\"60.0\" y=\"62.5\">14</text><text x=\"60.0\" y=\"45.5\">16</text><text x=\"60.0\" y=\"28.5\">18</text></g><g fill=\"currentColor\" fill-opacity=\"0.26\" stroke=\"currentColor\" stroke-width=\"1.2\"><rect x=\"82.0\" y=\"161.0\" width=\"20\" height=\"17.0\"/><rect x=\"120.0\" y=\"127.0\" width=\"20\" height=\"51.0\"/><rect x=\"158.0\" y=\"110.0\" width=\"20\" height=\"68.0\"/><rect x=\"196.0\" y=\"33.5\" width=\"20\" height=\"144.5\"/><rect x=\"234.0\" y=\"84.5\" width=\"20\" height=\"93.5\"/><rect x=\"272.0\" y=\"152.5\" width=\"20\" height=\"25.5\"/><rect x=\"310.0\" y=\"152.5\" width=\"20\" height=\"25.5\"/></g><g font-size=\"10.5\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"92.0\" y=\"194.0\">17</text><text x=\"130.0\" y=\"194.0\">18</text><text x=\"168.0\" y=\"194.0\">19</text><text x=\"206.0\" y=\"194.0\">20</text><text x=\"244.0\" y=\"194.0\">21</text><text x=\"282.0\" y=\"194.0\">22</text><text x=\"320.0\" y=\"194.0\">23</text><text x=\"24\" y=\"96\" font-size=\"10\">liczba</text><text x=\"24\" y=\"108\" font-size=\"10\">jabłek</text><text x=\"212\" y=\"210\" font-size=\"10.5\">masa jabłka (w dag)</text></g></svg>",
    "tableData": {
      "headers": [
        "Masa jabłka (w dag)",
        "17",
        "18",
        "19",
        "20",
        "21",
        "22",
        "23"
      ],
      "rows": [
        [
          "Liczba jabłek",
          "2",
          "6",
          "8",
          "17",
          "11",
          "3",
          "3"
        ]
      ]
    },
    "options": [
      {
        "key": "A",
        "label": "3/7"
      },
      {
        "key": "B",
        "label": "5/7"
      },
      {
        "key": "C",
        "label": "18/25"
      },
      {
        "key": "D",
        "label": "9/10"
      }
    ],
    "pdfPage": 28,
    "requiresPdfReference": true,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 32
  },
  {
    "id": "mmap-2023-p0-12-z29-2",
    "taskNumber": "29.2",
    "type": "multiple_choice",
    "maxPoints": 1,
    "prompt": "W hurtowni owoców wyselekcjonowane jabłko spełnia normę jakości, gdy jego masa (po zaokrągleniu do pełnych dekagramów) mieści się w przedziale [19 dag, 21 dag]. Pobrano próbę kontrolną liczącą 50 jabłek i następnie zważono każde z nich. Na poniższym wykresie słupkowym przedstawiono rozkład masy jabłek w badanej próbie. Na osi poziomej podano – wyrażoną w dekagramach – masę jabłka (w zaokrągleniu do pełnych dekagramów), a na osi pionowej przedstawiono liczbę jabłek o określonej masie. Dokończ zdanie tak, aby było prawdziwe. Wybierz odpowiedź A albo B oraz jej uzasadnienie 1., 2. albo 3. Zaznacz dwie odpowiedzi (jedną z A–B i jedną z 1–3).",
    "mathExpression": "Dominanta masy 50 zważonych jabłek (w zaokrągleniu do pełnych dekagramów) z pobranej próby kontrolnej jest równa …, ponieważ …",
    "figureSvg": "<svg viewBox=\"0 0 380 218\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Wykres słupkowy rozkładu masy 50 jabłek: 17 dag (2), 18 dag (6), 19 dag (8), 20 dag (17), 21 dag (11), 22 dag (3), 23 dag (3)\"><line x1=\"63.0\" y1=\"178.0\" x2=\"68.0\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"161.0\" x2=\"356.0\" y2=\"161.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"161.0\" x2=\"68.0\" y2=\"161.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"144.0\" x2=\"356.0\" y2=\"144.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"144.0\" x2=\"68.0\" y2=\"144.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"127.0\" x2=\"356.0\" y2=\"127.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"127.0\" x2=\"68.0\" y2=\"127.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"110.0\" x2=\"356.0\" y2=\"110.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"110.0\" x2=\"68.0\" y2=\"110.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"93.0\" x2=\"356.0\" y2=\"93.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"93.0\" x2=\"68.0\" y2=\"93.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"76.0\" x2=\"356.0\" y2=\"76.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"76.0\" x2=\"68.0\" y2=\"76.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"59.0\" x2=\"356.0\" y2=\"59.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"59.0\" x2=\"68.0\" y2=\"59.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"42.0\" x2=\"356.0\" y2=\"42.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"42.0\" x2=\"68.0\" y2=\"42.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"68.0\" y1=\"25.0\" x2=\"356.0\" y2=\"25.0\" stroke=\"currentColor\" stroke-opacity=\"0.2\" stroke-width=\"1\"/><line x1=\"63.0\" y1=\"25.0\" x2=\"68.0\" y2=\"25.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><path d=\"M68.0,20 V178.0 H356.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><g font-size=\"10\" fill=\"currentColor\" text-anchor=\"end\"><text x=\"60.0\" y=\"181.5\">0</text><text x=\"60.0\" y=\"164.5\">2</text><text x=\"60.0\" y=\"147.5\">4</text><text x=\"60.0\" y=\"130.5\">6</text><text x=\"60.0\" y=\"113.5\">8</text><text x=\"60.0\" y=\"96.5\">10</text><text x=\"60.0\" y=\"79.5\">12</text><text x=\"60.0\" y=\"62.5\">14</text><text x=\"60.0\" y=\"45.5\">16</text><text x=\"60.0\" y=\"28.5\">18</text></g><g fill=\"currentColor\" fill-opacity=\"0.26\" stroke=\"currentColor\" stroke-width=\"1.2\"><rect x=\"82.0\" y=\"161.0\" width=\"20\" height=\"17.0\"/><rect x=\"120.0\" y=\"127.0\" width=\"20\" height=\"51.0\"/><rect x=\"158.0\" y=\"110.0\" width=\"20\" height=\"68.0\"/><rect x=\"196.0\" y=\"33.5\" width=\"20\" height=\"144.5\"/><rect x=\"234.0\" y=\"84.5\" width=\"20\" height=\"93.5\"/><rect x=\"272.0\" y=\"152.5\" width=\"20\" height=\"25.5\"/><rect x=\"310.0\" y=\"152.5\" width=\"20\" height=\"25.5\"/></g><g font-size=\"10.5\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"92.0\" y=\"194.0\">17</text><text x=\"130.0\" y=\"194.0\">18</text><text x=\"168.0\" y=\"194.0\">19</text><text x=\"206.0\" y=\"194.0\">20</text><text x=\"244.0\" y=\"194.0\">21</text><text x=\"282.0\" y=\"194.0\">22</text><text x=\"320.0\" y=\"194.0\">23</text><text x=\"24\" y=\"96\" font-size=\"10\">liczba</text><text x=\"24\" y=\"108\" font-size=\"10\">jabłek</text><text x=\"212\" y=\"210\" font-size=\"10.5\">masa jabłka (w dag)</text></g></svg>",
    "tableData": {
      "headers": [
        "Masa jabłka (w dag)",
        "17",
        "18",
        "19",
        "20",
        "21",
        "22",
        "23"
      ],
      "rows": [
        [
          "Liczba jabłek",
          "2",
          "6",
          "8",
          "17",
          "11",
          "3",
          "3"
        ]
      ]
    },
    "options": [
      {
        "key": "A",
        "label": "20 dag"
      },
      {
        "key": "B",
        "label": "23 dag"
      },
      {
        "key": "1",
        "label": "ta masa jest największa w tej próbie."
      },
      {
        "key": "2",
        "label": "iloczyn tej masy i liczby jabłek o takiej masie jest największy w tej próbie."
      },
      {
        "key": "3",
        "label": "ta masa występuje najliczniej w tej próbie."
      }
    ],
    "pdfPage": 29,
    "requiresPdfReference": true,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 33
  },
  {
    "id": "mmap-2023-p0-12-z30",
    "taskNumber": "30",
    "type": "open",
    "maxPoints": 4,
    "prompt": "Zgodnie z założeniem architekta okno na poddaszu ma mieć kształt trapezu równoramiennego, który nie jest równoległobokiem. Dłuższa podstawa trapezu ma mieć długość 12 dm, a suma długości krótszej podstawy i wysokości tego trapezu ma być równa 18 dm. Oblicz, jaką długość powinna mieć krótsza podstawa tego trapezu, tak aby pole powierzchni okna było największe. Oblicz to pole. Zapisz obliczenia.",
    "mathExpression": "a = 12 dm,   b + h = 18 dm   (0 < b < 12)",
    "placeholder": "Wyznacz dziedzinę dla krótszej podstawy b, zapisz funkcję pola P(b), oblicz wierzchołek paraboli i maksymalne pole...",
    "pdfPage": 30,
    "requiresPdfReference": false,
    "sheetId": "mat-2023-f2023-podst-probna-12",
    "orderIndex": 34
  }
];

  const ANSWER_KEYS = {
  "mmap-2023-p0-12-z1": {
    "taskId": "mmap-2023-p0-12-z1",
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
        "Krok 1: Zamieniamy ułamek zwykły w wykładniku na dziesiętny: 2/5 = 0,4.",
        "Krok 2: Korzystamy ze wzoru na iloczyn potęg o tej samej podstawie: 3^(−2,4) · 3^(0,4) = 3^(−2,4 + 0,4) = 3^(−2).",
        "Krok 3: Podnosimy potęgę do potęgi: (3^(−2))^(1/2) = 3^(−2 · 1/2) = 3^(−1) = 1/3 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z2": {
    "taskId": "mmap-2023-p0-12-z2",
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
        "Krok 1: Korzystamy ze wzoru na różnicę logarytmów o tej samej podstawie: log₂ 96 − log₂ 3 = log₂(96 / 3) = log₂ 32.",
        "Krok 2: Ponieważ 32 = 2⁵, mamy log₂ 32 = log₂(2⁵) = 5 (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z3": {
    "taskId": "mmap-2023-p0-12-z3",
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
        "Krok 1: Oznaczmy wpłaconą kwotę przez K. Korzystamy ze wzoru na procent składany dla 2 lat przy oprocentowaniu 5%: K₂ = K · (1 + 0,05)² = 1,05² · K = 1,1025 · K.",
        "Krok 2: Układamy równanie: 1,1025 · K = 4851.",
        "Krok 3: Wyznaczamy K = 4851 / 1,1025 = 4400 zł (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z4": {
    "taskId": "mmap-2023-p0-12-z4",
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
        "Krok 1: Z rysunku odczytujemy przedział otwarty (−3, 7) — kółka na końcach są niezamalowane.",
        "Krok 2: Wyznaczamy środek przedziału: x₀ = (−3 + 7) / 2 = 2 oraz połowę jego długości (promień): r = 7 − 2 = 5.",
        "Krok 3: Zbiór liczb odległych od 2 o mniej niż 5 jednostek opisuje nierówność |x − 2| < 5 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z5": {
    "taskId": "mmap-2023-p0-12-z5",
    "officialAnswer": "Dowód: dla n = 2k + 1 (k ∈ ℤ) mamy 3n² + 4n + 1 = 4(3k² + 5k + 2).",
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Każdą liczbę całkowitą nieparzystą n możemy zapisać w postaci n = 2k + 1, gdzie k ∈ ℤ.",
        "Krok 2: Podstawiamy n = 2k + 1 do danego wyrażenia: 3(2k + 1)² + 4(2k + 1) + 1 = 3(4k² + 4k + 1) + 8k + 4 + 1 = 12k² + 12k + 3 + 8k + 5 = 12k² + 20k + 8.",
        "Krok 3: Wyłączamy liczbę 4 przed nawias: 12k² + 20k + 8 = 4(3k² + 5k + 2).",
        "Krok 4: Ponieważ k ∈ ℤ, wartość 3k² + 5k + 2 jest liczbą całkowitą, więc liczba 4(3k² + 5k + 2) jest podzielna przez 4, co kończy dowód."
      ],
      "pointsBreakdown": "Zadanie za 2 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z6": {
    "taskId": "mmap-2023-p0-12-z6",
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
        "Krok 1: Z pierwszego równania wyznaczamy x: x = 3y − 5.",
        "Krok 2: Podstawiamy do drugiego równania: 2(3y − 5) + y + 3 = 0 ⇒ 6y − 10 + y + 3 = 0 ⇒ 7y = 7 ⇒ y = 1.",
        "Krok 3: Obliczamy x = 3 · 1 − 5 = −2. Rozwiązaniem jest para x = −2 i y = 1 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z7": {
    "taskId": "mmap-2023-p0-12-z7",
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
        "Krok 1: Rozkładamy liczniki i mianowniki na czynniki: x² + 4x + 4 = (x + 2)², x² + 2x = x(x + 2) oraz 2x + 6 = 2(x + 3).",
        "Krok 2: Zapisujemy iloczyn: [(x + 3) / (x + 2)²] · [x(x + 2) / (2(x + 3))].",
        "Krok 3: Dla x ≠ −3 oraz x ≠ −2 skracamy wspólne czynniki (x + 3) oraz (x + 2), otrzymując x / [2(x + 2)] = x / (2x + 4) (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z8": {
    "taskId": "mmap-2023-p0-12-z8",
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
        "Krok 1: Skoro W(x) = (x + 1) · Q(x), to liczba (−1) jest pierwiastkiem wielomianu W, czyli W(−1) = 0.",
        "Krok 2: Podstawiamy x = −1: −3 · (−1)³ − (−1)² + k · (−1) + 1 = 0 ⇒ 3 − 1 − k + 1 = 0 ⇒ 3 − k = 0.",
        "Krok 3: Stąd k = 3 (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z9": {
    "taskId": "mmap-2023-p0-12-z9",
    "officialAnswer": "x = −3/2, x = −√5, x = √5",
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Przenosimy wszystkie wyrazy na lewą stronę: 2x³ + 3x² − 10x − 15 = 0.",
        "Krok 2: Grupujemy wyrazy i wyłączamy wspólne czynniki przed nawias: x²(2x + 3) − 5(2x + 3) = 0.",
        "Krok 3: Wyłączamy (2x + 3) przed nawias: (2x + 3)(x² − 5) = 0.",
        "Krok 4: Iloczyn jest równy zeru, gdy co najmniej jeden z czynników jest zerem: 2x + 3 = 0 ⇒ x = −3/2 lub x² − 5 = 0 ⇒ x = −√5 albo x = √5."
      ],
      "pointsBreakdown": "Zadanie za 3 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z10": {
    "taskId": "mmap-2023-p0-12-z10",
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
        "Krok 1: Sprawdzamy miejsce zerowe funkcji f: −1/6 x + 2/3 = 0 ⇒ 1/6 x = 2/3 ⇒ x = 4 (lub f(4) = −4/6 + 2/3 = 0). Pierwsze stwierdzenie jest prawdziwe (P).",
        "Krok 2: Punkt przecięcia wykresu z osią Oy ma współrzędne (0, f(0)), a f(0) = 2/3 ≠ −1/6, więc ten punkt to (0, 2/3). Drugie stwierdzenie jest fałszywe (F)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z11-1": {
    "taskId": "mmap-2023-p0-12-z11-1",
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
        "Krok 1: Odczytujemy z wykresu położenie wierzchołka paraboli: W = (4, −2).",
        "Krok 2: Ramiona paraboli są skierowane do góry, więc najmniejsza wartość funkcji wynosi −2, a wartości rosną nieograniczenie. Zatem zbiór wartości to [−2, +∞) (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z11-2": {
    "taskId": "mmap-2023-p0-12-z11-2",
    "officialAnswer": "(2, 6)",
    "acceptedValues": [
      "(2, 6)",
      "(2,6)",
      "(2; 6)",
      "(2;6)"
    ],
    "isInterval": true,
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Z wykresu odczytujemy miejsca zerowe funkcji f: x₁ = 2 oraz x₂ = 6.",
        "Krok 2: Fragment paraboli leżący ściśle pod osią Ox (f(x) < 0) odpowiada argumentom pomiędzy miejscami zerowymi, bez nich samych — jest to przedział otwarty (2, 6)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z11-3": {
    "taskId": "mmap-2023-p0-12-z11-3",
    "officialAnswer": "AB (A oraz B)",
    "acceptedValues": [
      "A",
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
        "Krok 1: Z wykresu odczytujemy wierzchołek W = (4, −2) oraz punkt przecięcia z osią Oy: (0, 6).",
        "Krok 2: Podstawiamy do postaci kanonicznej f(x) = a(x − 4)² − 2: dla x = 0 mamy a(0 − 4)² − 2 = 6 ⇒ 16a = 8 ⇒ a = 1/2. Stąd f(x) = 1/2 (x − 4)² − 2 (odpowiedź B).",
        "Krok 3: Z miejsc zerowych 2 i 6 oraz współczynnika a = 1/2 otrzymujemy postać iloczynową f(x) = 1/2 (x − 2)(x − 6) (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie za 2 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z11-4": {
    "taskId": "mmap-2023-p0-12-z11-4",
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
        "Krok 1: Wykres funkcji g(x) = f(x + 1) powstaje przez przesunięcie wykresu funkcji f o 1 jednostkę w lewo (wzdłuż osi Ox).",
        "Krok 2: Wierzchołek W = (4, −2) przechodzi na (3, −2), a miejsca zerowe 2 i 6 przechodzą na 1 i 5 (ponadto punkt (0, 6) przechodzi na (−1, 6)).",
        "Krok 3: Takie położenie paraboli przedstawiono na rysunku B (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z12": {
    "taskId": "mmap-2023-p0-12-z12",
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
        "Krok 1: Podstawiamy x = 20 do wzoru funkcji T(x): T(20) = 78 · 2^(−0,05 · 20) + 22.",
        "Krok 2: Obliczamy wykładnik: −0,05 · 20 = −1, więc 2^(−1) = 1/2.",
        "Krok 3: Stąd T(20) = 78 · 1/2 + 22 = 39 + 22 = 61 °C (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z13": {
    "taskId": "mmap-2023-p0-12-z13",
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
        "Krok 1: Obliczamy różnicę ciągu arytmetycznego: r = a₃ − a₂ = 9 − 4 = 5.",
        "Krok 2: Wyznaczamy szósty wyraz ciągu: a₆ = a₃ + 3r = 9 + 3 · 5 = 9 + 15 = 24 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z14": {
    "taskId": "mmap-2023-p0-12-z14",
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
        "Krok 1: Pierwszy wyraz ciągu jest równy sumie jednego wyrazu: a₁ = S₁ = 4 · (2¹ − 1) = 4 · 1 = 4. Pierwsze stwierdzenie jest prawdziwe (P).",
        "Krok 2: Obliczamy sumę dwóch pierwszych wyrazów: S₂ = 4 · (2² − 1) = 4 · 3 = 12.",
        "Krok 3: Wyznaczamy drugi wyraz: a₂ = S₂ − S₁ = 12 − 4 = 8 ≠ 12. Drugie stwierdzenie jest fałszywe (F)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z15": {
    "taskId": "mmap-2023-p0-12-z15",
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
        "Krok 1: Korzystamy z własności trzech kolejnych wyrazów ciągu geometrycznego: 12² = (1 − 2a) · 48.",
        "Krok 2: Rozwiązujemy równanie: 144 = 48(1 − 2a) ⇒ 1 − 2a = 3 ⇒ −2a = 2 ⇒ a = −1 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z16": {
    "taskId": "mmap-2023-p0-12-z16",
    "officialAnswer": "16.1: B | 16.2: D",
    "subAnswers": {
      "s1": {
        "accepted": [
          "B",
          "B."
        ],
        "label": "16.1. Kąt α (tg α = −2/3)",
        "points": 1
      },
      "s2": {
        "accepted": [
          "D",
          "D."
        ],
        "label": "16.2. Kąt β (cos β = 1/√10)",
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
        "Krok 1: Dla kąta α ∈ (0°, 180°) mamy tg α = y / x = −2/3 < 0, więc drugie ramię leży w II ćwiartce (x < 0, y > 0).",
        "Krok 2: Sprawdzamy punkty w II ćwiartce: A = (−2, 3) daje tg = −3/2, E = (−1, 3) daje tg = −3, natomiast B = (−3, 2) daje tg α = 2 / (−3) = −2/3. Zatem kąt α jest na rysunku B.",
        "Krok 3: Dla kąta β ∈ (0°, 180°) mamy cos β = x / r = 1 / √10 > 0, więc drugie ramię leży w I ćwiartce (x > 0, y > 0).",
        "Krok 4: Dla punktu D = (1, 3) promień wodzący wynosi r = √(1² + 3²) = √10, skąd cos β = 1 / √10. Zatem kąt β jest na rysunku D."
      ],
      "pointsBreakdown": "Zadanie za 2 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z17": {
    "taskId": "mmap-2023-p0-12-z17",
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
        "Krok 1: Z jedynki trygonometrycznej sin² α + cos² α = 1 obliczamy cos² α = 1 − (√5 / 3)² = 1 − 5/9 = 4/9.",
        "Krok 2: Ponieważ kąt α jest ostry, cos α > 0, więc cos α = 2/3.",
        "Krok 3: Wyznaczamy tangens: tg α = sin α / cos α = (√5 / 3) / (2 / 3) = √5 / 2 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z18": {
    "taskId": "mmap-2023-p0-12-z18",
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
        "Krok 1: Współczynnik kierunkowy prostej l wynosi a_l = 3/2. Z warunku prostopadłości prostych a_k · a_l = −1 mamy a_k = −2/3.",
        "Krok 2: Prosta k ma postać y = −2/3 x + b i przechodzi przez punkt P = (6, 0): 0 = (−2/3) · 6 + b ⇒ 0 = −4 + b ⇒ b = 4.",
        "Krok 3: Zatem prosta k ma równanie y = −2/3 x + 4 (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z19": {
    "taskId": "mmap-2023-p0-12-z19",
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
        "Krok 1: Proste k oraz l są równoległe wtedy i tylko wtedy, gdy mają równe współczynniki kierunkowe: 2m − 1 = −1/2.",
        "Krok 2: Rozwiązujemy równanie: 2m = 1 − 1/2 = 1/2 ⇒ m = 1/4 (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z20": {
    "taskId": "mmap-2023-p0-12-z20",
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
        "Krok 1: Odległość środka S = (4, −2) od osi Ox (prostej y = 0) jest równa promieniowi okręgu: r = |−2| = 2, więc r² = 4.",
        "Krok 2: Podstawiamy S = (4, −2) oraz r² = 4 do równania okręgu (x − a)² + (y − b)² = r²: (x − 4)² + (y + 2)² = 4 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z21": {
    "taskId": "mmap-2023-p0-12-z21",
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
        "Krok 1: Obliczamy długość boku a = |KL| trójkąta równobocznego: a = √((−1 − (−7))² + (4 − (−2))²) = √(6² + 6²) = √72 = 6√2 (czyli a² = 72).",
        "Krok 2: Obliczamy pole trójkąta równobocznego: P = (a²√3) / 4 = (72√3) / 4 = 18√3 (odpowiedź D)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z22": {
    "taskId": "mmap-2023-p0-12-z22",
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
        "Krok 1: Promień OA poprowadzony do punktu styczności A jest prostopadły do stycznej k, więc kąt między średnicą AC i prostą k ma miarę 90°.",
        "Krok 2: Stąd miara kąta wpisanego BAC wynosi |∠BAC| = 90° − 32° = 58°.",
        "Krok 3: Kąt środkowy BOC jest oparty na tym samym łuku BC co kąt wpisany BAC, więc ma miarę dwa razy większą: |∠BOC| = 2 · 58° = 116° (odpowiedź B)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z23": {
    "taskId": "mmap-2023-p0-12-z23",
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
        "Krok 1: Przekątne rombu przecinają się pod kątem prostym w punkcie S i dzielą się na połowy, więc |AS| = |AC| / 2 = 6.",
        "Krok 2: W trójkącie prostokątnym ASB (∠ASB = 90°) mamy tg 30° = |BS| / |AS|, skąd |BS| = 6 · (√3 / 3) = 2√3. Krótsza przekątna ma zatem długość |BD| = 2 · |BS| = 4√3.",
        "Krok 3: Obliczamy pole rombu: P = (|AC| · |BD|) / 2 = (12 · 4√3) / 2 = 24√3 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z24": {
    "taskId": "mmap-2023-p0-12-z24",
    "officialAnswer": "r = 7",
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: W trójkątach APC i DPB kąty ∠APC i ∠DPB są wierzchołkowe (równe), a kąty wpisane ∠PAC i ∠PDB są oparte na tym samym łuku BC, więc także są równe. Zatem △APC ~ △DPB (cecha kk).",
        "Krok 2: Z podobieństwa trójkątów (lub twierdzenia o przecinających się cięciwach) mamy |PA| / |PD| = |PC| / |PB|, czyli |PA| · |PB| = |PC| · |PD|.",
        "Krok 3: Podstawiamy dane: |PA| · 4 = 8 · 5 ⇒ 4 · |PA| = 40 ⇒ |PA| = 10.",
        "Krok 4: Średnica okręgu wynosi |AB| = |PA| + |PB| = 10 + 4 = 14, więc promień okręgu O jest równy r = 14 / 2 = 7."
      ],
      "pointsBreakdown": "Zadanie za 2 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z25": {
    "taskId": "mmap-2023-p0-12-z25",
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
        "Krok 1: Sześcian ma trzy pary równoległych przeciwległych ścian, oddalonych od siebie o długość krawędzi a = 5.",
        "Krok 2: Dla dowolnego punktu P wewnątrz sześcianu suma odległości od dwóch równoległych ścian jest równa długości krawędzi 5 (d(P, ABCD) + d(P, EFGH) = 5, i analogicznie dla dwóch pozostałych par).",
        "Krok 3: Łączna suma odległości punktu P od wszystkich sześciu ścian wynosi 3 · 5 = 15 (odpowiedź A)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z26": {
    "taskId": "mmap-2023-p0-12-z26",
    "officialAnswer": "10",
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Niech a > 0 będzie długością krawędzi kwadratowej podstawy, H > 0 wysokością ostrosłupa, a h_b > 0 wysokością ściany bocznej. Odcinek łączący spodek wysokości ostrosłupa ze środkiem krawędzi podstawy ma długość a/2.",
        "Krok 2: W zaznaczonym trójkącie prostokątnym mamy tg α = H / (a/2) = 4/3. Przyjmijmy a/2 = 3k oraz H = 4k dla k > 0 (wówczas a = 6k).",
        "Krok 3: Ze wzoru na objętość ostrosłupa: V = 1/3 · a² · H = 1/3 · (6k)² · 4k = 48k³. Z warunku 48k³ = 384 otrzymujemy k³ = 8, czyli k = 2.",
        "Krok 4: Zatem H = 8 oraz a/2 = 6 (a = 12). Z twierdzenia Pitagorasa wysokość ściany bocznej wynosi h_b = √(H² + (a/2)²) = √(8² + 6²) = √100 = 10."
      ],
      "pointsBreakdown": "Zadanie za 3 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z27": {
    "taskId": "mmap-2023-p0-12-z27",
    "officialAnswer": "840",
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Wyznaczamy wszystkie możliwe trójki (c₁, c₂, c₃) pierwszych trzech cyfr tworzących ciąg arytmetyczny o różnicy r = −3 (c₂ = c₁ − 3, c₃ = c₁ − 6). Ponieważ cyfry należą do {0, 1, …, 9}, musi zachodzić c₁ ≥ 6 i c₁ ≤ 9, co daje 4 trójki: (9, 6, 3), (8, 5, 2), (7, 4, 1) oraz (6, 3, 0).",
        "Krok 2: W każdej z tych 4 trójek pierwsze trzy cyfry są już różne i niezerowe na początku, a pozostałe 3 pozycje uzupełniamy różnymi cyframi spośród 7 niewykorzystanych jeszcze cyfr.",
        "Krok 3: Czwartą cyfrę wybieramy na 7 sposobów, piątą na 6 sposobów, a szóstą na 5 sposobów.",
        "Krok 4: Z reguły mnożenia wszystkich takich numerów CAN jest: 4 · 7 · 6 · 5 = 840."
      ],
      "pointsBreakdown": "Zadanie za 2 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z28": {
    "taskId": "mmap-2023-p0-12-z28",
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
        "Krok 1: Liczba wszystkich możliwych wyników dwukrotnego rzutu kostką wynosi |Ω| = 6 · 6 = 36.",
        "Krok 2: Iloczyn dwóch liczb całkowitych jest nieparzysty wtedy i tylko wtedy, gdy obie te liczby są nieparzyste (czyli obie należą do {1, 3, 5}).",
        "Krok 3: Liczba par sprzyjających to |A| = 3 · 3 = 9, więc P(A) = 9 / 36 = 1/4 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z29-1": {
    "taskId": "mmap-2023-p0-12-z29-1",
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
        "Krok 1: Z wykresu odczytujemy liczbę jabłek o masach w przedziale domkniętym [19 dag, 21 dag]: dla 19 dag jest 8 jabłek, dla 20 dag jest 17 jabłek, a dla 21 dag jest 11 jabłek.",
        "Krok 2: Liczba jabłek spełniających normę jakości wynosi 8 + 17 + 11 = 36.",
        "Krok 3: Prawdopodobieństwo wylosowania takiego jabłka spośród 50 wynosi 36 / 50 = 18/25 (odpowiedź C)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z29-2": {
    "taskId": "mmap-2023-p0-12-z29-2",
    "officialAnswer": "A3 (A oraz 3)",
    "acceptedValues": [
      "A",
      "3"
    ],
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Dominanta (moda) to wartość cechy, która występuje w badanej próbie najczęściej (najliczniej).",
        "Krok 2: Z wykresu odczytujemy najwyższy słupek dla masy 20 dag (17 jabłek), więc dominanta wynosi 20 dag (odpowiedź A), ponieważ ta masa występuje najliczniej w tej próbie (uzasadnienie 3)."
      ],
      "pointsBreakdown": "Zadanie za 1 pkt — sugerowane etapy rozwiązania według standardu CKE."
    }
  },
  "mmap-2023-p0-12-z30": {
    "taskId": "mmap-2023-p0-12-z30",
    "officialAnswer": "b = 3 dm, P_max = 112,5 dm² (225/2 dm²)",
    "sourceType": "editorial_verified",
    "sourceLabel": "Opracowanie MaturaHub (brak oficjalnego klucza CKE)",
    "scoringUrl": "",
    "criteria": [],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Rozwiązanie opracowane przez MaturaHub (brak oficjalnych zasad oceniania CKE dla tego terminu diagnostycznego).",
      "steps": [
        "Krok 1: Oznaczmy przez b długość krótszej podstawy (w dm), a przez h wysokość trapezu (w dm). Z warunku b + h = 18 mamy h = 18 − b. Ponieważ krótsza podstawa jest dodatnia i ściśle krótsza od dłuższej podstawy (trapez nie jest równoległobokiem), mamy b ∈ (0, 12) (wtedy także h = 18 − b > 6 > 0).",
        "Krok 2: Zapisujemy pole powierzchni trapezu jako funkcję długości b: P(b) = ((12 + b) / 2) · (18 − b) = 1/2 · (216 − 12b + 18b − b²) = −1/2 b² + 3b + 108.",
        "Krok 3: Wykresem funkcji kwadratowej P(b) jest fragment paraboli o ramionach skierowanych w dół (współczynnik przy b² wynosi −1/2 < 0), więc największą wartość osiąga ona w wierzchołku dla b_w = −3 / (2 · (−1/2)) = 3.",
        "Krok 4: Ponieważ 3 ∈ (0, 12), szukana długość krótszej podstawy wynosi b = 3 dm, a największe pole powierzchni okna jest równe P(3) = ((12 + 3) / 2) · (18 − 3) = (15 / 2) · 15 = 225/2 = 112,5 dm²."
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
