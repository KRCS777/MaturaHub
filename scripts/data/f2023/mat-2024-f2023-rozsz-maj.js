(function (global) {
  'use strict';

  // Zweryfikowany arkusz: mat-2024-f2023-rozsz-maj
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mmap-2024-r0-z1",
    "sheetId": "mat-2024-f2023-rozsz-maj",
    "taskNumber": "1",
    "orderIndex": 1,
    "type": "open",
    "maxPoints": 2,
    "prompt": "W chwili początkowej (t = 0) filiżanka z gorącą kawą znajduje się w pokoju, a temperatura tej kawy jest równa 80 °C. Temperatura w pokoju (temperatura otoczenia) jest stała i równa 20 °C. Temperatura T tej kawy zmienia się w czasie zgodnie z zależnością T(t) = (T_p − T_z) · k^(−t) + T_z dla t ≥ 0, gdzie: T – temperatura kawy wyrażona w stopniach Celsjusza, t – czas wyrażony w minutach, liczony od chwili początkowej, T_p – temperatura początkowa kawy wyrażona w stopniach Celsjusza, T_z – temperatura otoczenia wyrażona w stopniach Celsjusza, k – stała charakterystyczna dla danej cieczy. Po 10 minutach, licząc od chwili początkowej, kawa ostygła do temperatury 65 °C. Oblicz temperaturę tej kawy po następnych pięciu minutach. Wynik podaj w stopniach Celsjusza, w zaokrągleniu do jedności. Zapisz obliczenia.",
    "mathExpression": "T(t) = (T_p − T_z) · k^(−t) + T_z   dla  t ≥ 0",
    "placeholder": "Podstaw T_p = 80, T_z = 20 oraz T(10) = 65, wyznacz k^(−10) i oblicz T(15)...",
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-z2",
    "sheetId": "mat-2024-f2023-rozsz-maj",
    "taskNumber": "2",
    "orderIndex": 2,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Oblicz granicę. Zapisz obliczenia.",
    "mathExpression": "lim(x→2⁻) [ (x³ − 8) / (x − 2)² ]",
    "placeholder": "Rozłóż licznik ze wzoru na różnicę sześcianów, uprość ułamek dla x ≠ 2 i określ znak mianownika...",
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-z3",
    "sheetId": "mat-2024-f2023-rozsz-maj",
    "taskNumber": "3",
    "orderIndex": 3,
    "type": "open",
    "maxPoints": 3,
    "prompt": "W pewnym zakładzie mleczarskim śmietana produkowana jest w 200-gramowych opakowaniach. Prawdopodobieństwo zdarzenia, że w losowo wybranym opakowaniu śmietana zawiera mniej niż 36% tłuszczu, jest równe 0,01. Kontroli poddajemy 10 losowo wybranych opakowań ze śmietaną. Oblicz prawdopodobieństwo zdarzenia polegającego na tym, że wśród opakowań poddanych tej kontroli będzie co najwyżej jedno opakowanie ze śmietaną, która zawiera mniej niż 36% tłuszczu. Wynik zapisz w postaci ułamka dziesiętnego w zaokrągleniu do części tysięcznych. Zapisz obliczenia.",
    "mathExpression": "",
    "placeholder": "Określ p = 0,01 oraz q = 0,99 i oblicz sumę P(S₁₀⁰) + P(S₁₀¹) ze schematu Bernoullego...",
    "pdfPage": 6,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-z4",
    "sheetId": "mat-2024-f2023-rozsz-maj",
    "taskNumber": "4",
    "orderIndex": 4,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Funkcja f jest określona wzorem f(x) = (x³ − 3x + 2) / x dla każdej liczby rzeczywistej x różnej od zera. W kartezjańskim układzie współrzędnych (x, y) punkt P, o pierwszej współrzędnej równej 2, należy do wykresu funkcji f. Prosta o równaniu y = ax + b jest styczna do wykresu funkcji f w punkcie P. Oblicz współczynniki a oraz b w równaniu tej stycznej. Zapisz obliczenia.",
    "mathExpression": "f(x) = (x³ − 3x + 2) / x   (x ≠ 0),   x_P = 2,   y = ax + b",
    "placeholder": "Wyznacz pochodną f'(x), oblicz a = f'(2), a następnie b z warunku f(2) = 2a + b...",
    "pdfPage": 7,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-z5",
    "sheetId": "mat-2024-f2023-rozsz-maj",
    "taskNumber": "5",
    "orderIndex": 5,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Wykaż, że jeżeli log₅ 4 = a oraz log₄ 3 = b, to",
    "mathExpression": "log₁₂ 80 = (2a + 1) / (a · (1 + b))",
    "placeholder": "Zamień podstawę logarytmu log₁₂ 80 na 4 (lub 5), rozpisz logarytmy iloczynów i podstaw a oraz b...",
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-z6",
    "sheetId": "mat-2024-f2023-rozsz-maj",
    "taskNumber": "6",
    "orderIndex": 6,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Rozważamy wszystkie liczby naturalne, w których zapisie dziesiętnym nie powtarza się jakakolwiek cyfra oraz dokładnie trzy cyfry są nieparzyste i dokładnie dwie cyfry są parzyste. Oblicz, ile jest wszystkich takich liczb. Zapisz obliczenia.",
    "mathExpression": "",
    "placeholder": "Wybierz cyfry nieparzyste i parzyste, oblicz liczbę ciągów pięciocyfrowych i uwzględnij brak zera na początku...",
    "pdfPage": 9,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-z7",
    "sheetId": "mat-2024-f2023-rozsz-maj",
    "taskNumber": "7",
    "orderIndex": 7,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Trzywyrazowy ciąg (x, y, z) jest geometryczny i rosnący. Suma wyrazów tego ciągu jest równa 105. Liczby x, y oraz z są – odpowiednio – pierwszym, drugim oraz szóstym wyrazem ciągu arytmetycznego (aₙ), określonego dla każdej liczby naturalnej n ≥ 1. Oblicz x, y oraz z. Zapisz obliczenia.",
    "mathExpression": "x + y + z = 105,   (x, y, z) = (a₁, a₂, a₆) — ciąg geometryczny rosnący",
    "placeholder": "Zapisz y = x + r oraz z = x + 5r, wykorzystaj sumę x + y + z = 105 oraz własność y² = xz...",
    "pdfPage": 10,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-z8",
    "sheetId": "mat-2024-f2023-rozsz-maj",
    "taskNumber": "8",
    "orderIndex": 8,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Dany jest trójkąt ABC, który nie jest równoramienny. W tym trójkącie miara kąta ABC jest dwa razy większa od miary kąta BAC. Wykaż, że długości boków tego trójkąta spełniają warunek",
    "mathExpression": "|AC|² = |BC|² + |AB| · |BC|",
    "placeholder": "Oznacz kąty α i 2α, poprowadź dwusieczną kąta ABC (lub zastosuj tw. sinusów i tw. cosinusów) i wykaż równość...",
    "pdfPage": 12,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-z9",
    "sheetId": "mat-2024-f2023-rozsz-maj",
    "taskNumber": "9",
    "orderIndex": 9,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Dany jest kwadrat ABCD o boku długości a. Punkt E jest środkiem boku CD. Przekątna BD dzieli trójkąt ACE na dwie figury: AGF oraz CEFG (zobacz rysunek). Oblicz pola figur AGF oraz CEFG. Zapisz obliczenia.",
    "mathExpression": "",
    "figureSvg": "<svg viewBox=\"0 0 260 220\" class=\"task-figure-svg\" role=\"img\" aria-label=\"Kwadrat ABCD o boku a ze środkiem E na boku CD, przekątnymi AC i BD przecinającymi się w G oraz odcinkiem AE przecinającym BD w punkcie F\"><rect x=\"50\" y=\"30\" width=\"160\" height=\"160\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"50\" y1=\"190\" x2=\"210\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"30\" x2=\"210\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"190\" x2=\"130\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"48\" y=\"22\" font-size=\"12\" font-style=\"italic\" text-anchor=\"end\" fill=\"currentColor\">D</text><text x=\"130\" y=\"22\" font-size=\"12\" font-style=\"italic\" text-anchor=\"middle\" fill=\"currentColor\">E</text><text x=\"212\" y=\"22\" font-size=\"12\" font-style=\"italic\" text-anchor=\"start\" fill=\"currentColor\">C</text><text x=\"48\" y=\"206\" font-size=\"12\" font-style=\"italic\" text-anchor=\"end\" fill=\"currentColor\">A</text><text x=\"130\" y=\"206\" font-size=\"12\" font-style=\"italic\" text-anchor=\"middle\" fill=\"currentColor\">a</text><text x=\"212\" y=\"206\" font-size=\"12\" font-style=\"italic\" text-anchor=\"start\" fill=\"currentColor\">B</text><text x=\"91\" y=\"88\" font-size=\"12\" font-style=\"italic\" text-anchor=\"end\" fill=\"currentColor\">F</text><text x=\"130\" y=\"130\" font-size=\"12\" font-style=\"italic\" text-anchor=\"middle\" fill=\"currentColor\">G</text></svg>",
    "placeholder": "Uzasadnij położenie punktu F (np. jako środka ciężkości ΔACD lub z podobieństwa ΔABF ~ ΔEDF) i oblicz pola...",
    "pdfPage": 14,
    "requiresPdfReference": true
  },
  {
    "id": "mmap-2024-r0-z10",
    "sheetId": "mat-2024-f2023-rozsz-maj",
    "taskNumber": "10",
    "orderIndex": 10,
    "type": "open",
    "maxPoints": 5,
    "prompt": "Rozwiąż równanie w zbiorze [0, 2π]. Zapisz obliczenia.",
    "mathExpression": "sin(4x) − sin(2x) = 4cos²x − 3,   x ∈ [0, 2π]",
    "placeholder": "Zastosuj wzory na funkcje podwojonego kąta, sprowadź równanie do postaci iloczynowej i wyznacz rozwiązania w [0, 2π]...",
    "pdfPage": 16,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-z11",
    "sheetId": "mat-2024-f2023-rozsz-maj",
    "taskNumber": "11",
    "orderIndex": 11,
    "type": "open",
    "maxPoints": 5,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) środek S okręgu o promieniu √5 leży na prostej o równaniu y = x + 1. Przez punkt A = (1, 2), którego odległość od punktu S jest większa od √5, poprowadzono dwie proste styczne do tego okręgu w punktach – odpowiednio – B i C. Pole czworokąta ABSC jest równe 15. Oblicz współrzędne punktu S. Rozważ wszystkie przypadki. Zapisz obliczenia.",
    "mathExpression": "r = √5,   S ∈ {(x, y) : y = x + 1},   A = (1, 2),   |AS| > √5,   P_ABSC = 15",
    "placeholder": "Oblicz długość odcinka stycznej |AB| = |AC| z pola deltoidu ABSC, wyznacz |AS| z tw. Pitagorasa i rozwiąż równanie dla x_S...",
    "pdfPage": 18,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-z12",
    "sheetId": "mat-2024-f2023-rozsz-maj",
    "taskNumber": "12",
    "orderIndex": 12,
    "type": "open",
    "maxPoints": 6,
    "prompt": "Wyznacz wszystkie wartości parametru m, dla których równanie x² − (3m + 1) · x + 2m² + m + 1 = 0 ma dwa różne rozwiązania rzeczywiste x₁, x₂ spełniające warunek x₁³ + x₂³ + 3 · x₁ · x₂ · (x₁ + x₂ − 3) ≤ 3m − 7. Zapisz obliczenia.",
    "mathExpression": "x² − (3m + 1) · x + 2m² + m + 1 = 0,   x₁ ≠ x₂,   x₁³ + x₂³ + 3 · x₁ · x₂ · (x₁ + x₂ − 3) ≤ 3m − 7",
    "placeholder": "Rozwiąż warunek Δ > 0, przekształć lewą stronę nierówności z wykorzystaniem wzorów Viète'a i wyznacz część wspólną...",
    "pdfPage": 20,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-z13-1",
    "sheetId": "mat-2024-f2023-rozsz-maj",
    "taskNumber": "13.1",
    "orderIndex": 13,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Rozważamy wszystkie graniastosłupy prawidłowe trójkątne o objętości 3456, których krawędź podstawy ma długość nie większą niż 8√3. Wykaż, że pole P powierzchni całkowitej graniastosłupa w zależności od długości a krawędzi podstawy graniastosłupa jest określone wzorem",
    "mathExpression": "P(a) = (a² · √3) / 2 + (13824√3) / a",
    "placeholder": "Wyznacz wysokość H z objętości V = (a²√3 / 4) · H = 3456 i podstaw do wzoru P = 2P_p + P_b...",
    "pdfPage": 23,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2024-r0-z13-2",
    "sheetId": "mat-2024-f2023-rozsz-maj",
    "taskNumber": "13.2",
    "orderIndex": 14,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Rozważamy wszystkie graniastosłupy prawidłowe trójkątne o objętości 3456, których krawędź podstawy ma długość nie większą niż 8√3. Pole P powierzchni całkowitej graniastosłupa w zależności od długości a krawędzi podstawy graniastosłupa jest określone wzorem P(a) = (a² · √3) / 2 + 13824√3 / a dla a ∈ (0, 8√3]. Wyznacz długość krawędzi podstawy tego z rozważanych graniastosłupów, którego pole powierzchni całkowitej jest najmniejsze. Oblicz to najmniejsze pole. Zapisz obliczenia.",
    "mathExpression": "P(a) = (a² · √3) / 2 + (13824√3) / a   dla  a ∈ (0, 8√3]",
    "placeholder": "Oblicz pochodną P'(a), sprawdź miejsce zerowe względem dziedziny (0, 8√3], zbadaj monotoniczność i oblicz minimum...",
    "pdfPage": 24,
    "requiresPdfReference": false
  }
];

  const ANSWER_KEYS = {
  "mmap-2024-r0-z1": {
    "taskId": "mmap-2024-r0-z1",
    "officialAnswer": "59 °C",
    "acceptedValues": [
      "59",
      "59 °C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2024), str. 2–3",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-2405-zasady.pdf",
    "criteria": [
      "2 pkt – poprawna metoda obliczenia temperatury kawy po 15 minutach oraz poprawny wynik zaokrąglony do jedności: 59 °C.",
      "1 pkt – obliczenie k^(−10): 45/60.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 2 zasad oceniania).",
      "steps": [
        "Z warunków zadania mamy T_p = 80, T_z = 20 oraz T(10) = 65, więc 65 = (80 − 20) · k^(−10) + 20.",
        "Przekształcamy równanie: 60 · k^(−10) = 45, skąd k^(−10) = 45/60 = 3/4.",
        "Po następnych pięciu minutach mija łącznie t = 15 minut od chwili początkowej, zatem T(15) = (80 − 20) · k^(−15) + 20 = 60 · (k^(−10))^1,5 + 20.",
        "Podstawiamy k^(−10) = 3/4: T(15) = 60 · (3/4)^1,5 + 20 = 60 · (3/4) · (√3 / 2) + 20 = 45√3 / 2 + 20 ≈ 58,97 ≈ 59 (°C)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny poprawności metody i obliczeń (akceptowany także Sposób II od chwili t = 10 jako nowej chwili początkowej)."
    }
  },
  "mmap-2024-r0-z2": {
    "taskId": "mmap-2024-r0-z2",
    "officialAnswer": "−∞",
    "acceptedValues": [
      "-∞",
      "−∞"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2024), str. 3–4",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-2405-zasady.pdf",
    "criteria": [
      "2 pkt – poprawna metoda obliczenia granicy oraz poprawny wynik: (−∞).",
      "1 pkt – zapisanie wyrażenia (x³ − 8) / (x − 2)² w postaci (x² + 2x + 4) / (x − 2) (lub x + 4 + 12 / (x − 2)) ALBO zapisanie równości lim(x→2⁻) (x³ − 8) / (x − 2)² = lim(x→2⁻) 3x² / (2x − 4).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 3 zasad oceniania).",
      "steps": [
        "Przekształcamy wyrażenie (x³ − 8) / (x − 2)² dla x ≠ 2, korzystając ze wzoru na różnicę sześcianów: x³ − 8 = (x − 2)(x² + 2x + 4).",
        "Skracamy czynnik (x − 2): (x³ − 8) / (x − 2)² = (x − 2)(x² + 2x + 4) / (x − 2)² = (x² + 2x + 4) / (x − 2).",
        "Wyznaczamy granice licznika i mianownika przy x → 2⁻: lim(x→2⁻) (x² + 2x + 4) = 2² + 2 · 2 + 4 = 12 oraz lim(x→2⁻) (x − 2) = 0⁻ (dla x < 2 mamy x − 2 < 0).",
        "Zatem iloraz dąży do granicy niewłaściwej ujemnej: lim(x→2⁻) [ (x³ − 8) / (x − 2)² ] = −∞."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny uzasadnienia granicy (akceptowane także Sposoby II i III: reguła de l’Hospitala oraz definicja granicy)."
    }
  },
  "mmap-2024-r0-z3": {
    "taskId": "mmap-2024-r0-z3",
    "officialAnswer": "0,996",
    "acceptedValues": [
      "0,996",
      "0.996"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2024), str. 5–6",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-2405-zasady.pdf",
    "criteria": [
      "3 pkt – zastosowanie poprawnej metody i poprawny wynik: 0,996.",
      "2 pkt – zapisanie poprawnego prawdopodobieństwa uzyskania co najwyżej jednego sukcesu w dziesięciu próbach Bernoullego, np. P = C(10, 0) · (0,99)¹⁰ + C(10, 1) · (0,01)¹ · (0,99)⁹ lub P = (0,99)¹⁰ + 10 · 0,01 · (0,99)⁹.",
      "1 pkt – zapisanie prawdopodobieństwa sukcesu p = 0,01 i porażki q = 0,99 ALBO zapisanie P = q¹⁰ + 10p · q⁹ ALBO przedstawienie odpowiedniego fragmentu drzewa z prawdopodobieństwami sukcesu i porażki.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwaga: Zapisanie P(S₁₀⁰) oraz P(S₁₀¹) bez ich zsumowania daje max 1 pkt; przyjęcie p = 0,1 i q = 0,9 (lub p = 0,01 i q = 0,9) z konsekwentnym rozwiązaniem daje 2 pkt; przyjęcie p = 0,99 i q = 0,01 z błędną interpretacją wyniku daje 1 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 6 zasad oceniania).",
      "steps": [
        "Sukcesem w pojedynczej próbie Bernoullego jest wylosowanie opakowania ze śmietaną zawierającą mniej niż 36% tłuszczu. Stąd p = 0,01 oraz q = 1 − p = 0,99.",
        "Liczba prób wynosi n = 10. Niech S₁₀ᵏ oznacza zdarzenie polegające na uzyskaniu dokładnie k sukcesów w 10 próbach (k ∈ {0, 1}).",
        "Co najwyżej jedno opakowanie oznacza k = 0 lub k = 1: P = P(S₁₀⁰) + P(S₁₀¹) = C(10, 0) · (0,01)⁰ · (0,99)¹⁰ + C(10, 1) · (0,01)¹ · (0,99)⁹.",
        "Wyłączamy (0,99)⁹ przed nawias i obliczamy: P = (0,99)⁹ · (0,99 + 10 · 0,01) = (0,99)⁹ · 1,09 ≈ 0,913517 · 1,09 ≈ 0,99573 ≈ 0,996."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — wymaga samodzielnej oceny poprawności zapisu schematu Bernoullego i zaokrąglenia."
    }
  },
  "mmap-2024-r0-z4": {
    "taskId": "mmap-2024-r0-z4",
    "officialAnswer": "a = 7/2 oraz b = −5",
    "acceptedValues": [
      "a = 7/2, b = -5",
      "a = 7/2 oraz b = −5",
      "a = 3,5, b = -5"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2024), str. 6–7",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-2405-zasady.pdf",
    "criteria": [
      "3 pkt – zastosowanie poprawnej metody i poprawny wynik: a = 7/2 oraz b = −5.",
      "2 pkt – obliczenie współczynnika kierunkowego stycznej do wykresu funkcji f w punkcie P: a = f'(2) = 7/2.",
      "1 pkt – wyznaczenie pochodnej funkcji f, np. f'(x) = [(3x² − 3) · x − (x³ − 3x + 2) · 1] / x² lub f'(x) = 2x + 2 · (−1 / x²).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwaga: Błędne zastosowanie wzoru na pochodną ilorazu lub błąd przy pochodnej licznika albo mianownika z konsekwentnym obliczeniem a i b daje 1 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 7 zasad oceniania).",
      "steps": [
        "Wyznaczamy pochodną funkcji f dla x ≠ 0, korzystając ze wzoru na pochodną ilorazu: f'(x) = [(3x² − 3) · x − (x³ − 3x + 2) · 1] / x² = (2x³ − 2) / x².",
        "Obliczamy współczynnik kierunkowy a stycznej do wykresu funkcji f w punkcie P o odciętej x_P = 2: a = f'(2) = (2 · 2³ − 2) / 2² = 14 / 4 = 7/2.",
        "Obliczamy drugą współrzędną punktu P: f(2) = (2³ − 3 · 2 + 2) / 2 = 4 / 2 = 2, czyli P = (2, 2).",
        "Ponieważ punkt P należy do stycznej y = ax + b, otrzymujemy f(2) = (7/2) · 2 + b ⇒ 2 = 7 + b ⇒ b = −5.",
        "Szukane współczynniki w równaniu stycznej to a = 7/2 oraz b = −5."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — wymaga samodzielnej oceny poprawności pochodnej i wyznaczenia współczynników."
    }
  },
  "mmap-2024-r0-z5": {
    "taskId": "mmap-2024-r0-z5",
    "officialAnswer": "Dowód: log₁₂ 80 = log₄(16 · 5) / log₄(4 · 3) = (2 + log₄ 5) / (1 + log₄ 3) = (2 + 1/a) / (1 + b) = (2a + 1) / (a · (1 + b))",
    "acceptedValues": [
      "log₁₂ 80 = (2a + 1) / (a · (1 + b))"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2024), str. 8–10",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-2405-zasady.pdf",
    "criteria": [
      "3 pkt – przeprowadzenie pełnego rozumowania.",
      "2 pkt – przekształcenie wyrażenia (2 log₅ 4 + log₄ 3)/(log₅ 4 · (1 + log₄ 3)) lub log₁₂ 80 (lub obu) do postaci wymagającej jednego kroku ze wzorów logarytmicznych ALBO zapisanie równania wymiernego bx + x = 1/a + 2 (Sposób III) ALBO zapisanie 5 = 4^(1/a) oraz 4 = 12^(1/(1 + b)) (Sposób IV).",
      "1 pkt – zastosowanie wzoru na zamianę podstawy logarytmu lub na logarytm iloczynu (np. log₁₂ 80 = log₄ 80 / log₄ 12, 1 + log₄ 3 = log₄(4 · 3)) ALBO zapisanie 5 = 4^(1/a), 3 = 4ᵇ i 12ˣ = 80 (Sposób III) ALBO 4 = 12^(1/(1 + b)) (Sposób IV).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 8–9 zasad oceniania).",
      "steps": [
        "Przekształcamy lewą stronę tezy log₁₂ 80, stosując wzór na zamianę podstawy logarytmu na podstawę 4, a następnie wzór na logarytm iloczynu: log₁₂ 80 = log₄(16 · 5) / log₄(4 · 3) = (log₄ 16 + log₄ 5) / (log₄ 4 + log₄ 3) = (2 + log₄ 5) / (1 + log₄ 3).",
        "Korzystamy ze wzoru na zamianę podstawy logarytmu oraz z założenia log₅ 4 = a: log₄ 5 = log₅ 5 / log₅ 4 = 1 / log₅ 4 = 1/a.",
        "Podstawiamy log₄ 5 = 1/a oraz log₄ 3 = b do przekształconego wyrażenia: log₁₂ 80 = (2 + 1/a) / (1 + b).",
        "Sprowadzamy licznik do wspólnego mianownika: (2 + 1/a) / (1 + b) = ((2a + 1) / a) / (1 + b) = (2a + 1) / (a · (1 + b)), co należało wykazać."
      ],
      "pointsBreakdown": "Zadanie dowodowe (0–3 pkt) — wymaga samodzielnej oceny poprawności rozumowania (akceptowane także Sposoby II–IV)."
    }
  },
  "mmap-2024-r0-z6": {
    "taskId": "mmap-2024-r0-z6",
    "officialAnswer": "11 040",
    "acceptedValues": [
      "11040",
      "11 040"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2024), str. 10–13",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-2405-zasady.pdf",
    "criteria": [
      "3 pkt – zastosowanie poprawnej metody i poprawny wynik: 11 040.",
      "2 pkt – zapisanie L₁ = C(5, 3) · C(5, 2) · 5! oraz liczby podzbiorów C(5, 3) · C(4, 1) (lub L₂ = C(5, 3) · C(4, 1) · 4! oraz C(5, 3) · C(5, 2)) ALBO poprawne zapisanie P lub N wraz z jednym przypadkiem ciągu ALBO Z⁺ lub Z⁻ wraz z jednym przypadkiem ciągu.",
      "1 pkt – zapisanie L₁ (lub L₂) ALBO P (lub N) ALBO Z⁺ (lub Z⁻) ALBO obu liczb zbiorów C(5, 3) · C(5, 2) i C(5, 3) · C(4, 1) ALBO po jednym podprzypadku ciągów zaczynających się od cyfry nieparzystej i parzystej ≠ 0.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (w tym rozpatrywanie liczb innych niż pięciocyfrowe), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 11–12 zasad oceniania).",
      "steps": [
        "Szukane liczby mają dokładnie 3 cyfry nieparzyste (spośród {1, 3, 5, 7, 9}) i 2 cyfry parzyste (spośród {0, 2, 4, 6, 8}), czyli są to liczby pięciocyfrowe o wszystkich cyfrach różnych.",
        "Niech L₁ oznacza liczbę wszystkich ciągów pięcioelementowych o parami różnych wyrazach złożonych z 3 cyfr nieparzystych i 2 parzystych (dopuszcza się 0 na początku). Wybieramy 3 z 5 cyfr nieparzystych, 2 z 5 parzystych i permutujemy 5 cyfr: L₁ = C(5, 3) · C(5, 2) · 5! = 10 · 10 · 120 = 12 000.",
        "Niech L₂ oznacza liczbę takich ciągów, w których pierwszym wyrazem jest cyfra 0. Na pozostałych 4 pozycjach umieszczamy 3 cyfry nieparzyste z 5 oraz 1 cyfrę parzystą spośród {2, 4, 6, 8}: L₂ = C(5, 3) · C(4, 1) · 4! = 10 · 4 · 24 = 960.",
        "Liczba szukanych liczb naturalnych wynosi L₁ − L₂ = 12 000 − 960 = 11 040."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — wymaga samodzielnej oceny poprawności zliczania (akceptowane także Sposoby II i III)."
    }
  },
  "mmap-2024-r0-z7": {
    "taskId": "mmap-2024-r0-z7",
    "officialAnswer": "x = 5, y = 20, z = 80",
    "acceptedValues": [
      "x = 5, y = 20, z = 80"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2024), str. 14–17",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-2405-zasady.pdf",
    "criteria": [
      "4 pkt – zastosowanie poprawnej metody i poprawny wynik: x = 5, y = 20, z = 80.",
      "3 pkt – zapisanie równania z jedną niewiadomą (np. (35 − r)² = (35 − 2r)(35 + 3r) lub y² = (2y − 35)(140 − 3y)) ALBO wyznaczenie r = 3x ALBO zapisanie równania na sumę i obliczenie q = 4 (lub równania q² − 5q + 4 = 0 dla x ≠ 0).",
      "2 pkt – wyrażenie x, y, z przez r (x = 35 − 2r, y = 35 − r, z = 35 + 3r) ALBO zapisanie układu równań z x i r ALBO x = 2y − 35, z = 140 − 3y ALBO wyznaczenie q = 4 z warunku ciągu arytmetycznego.",
      "1 pkt – zapisanie jednego równania wynikającego z warunków ciągu arytmetycznego, geometrycznego lub sumy wyrazów (np. x + (x + r) + (x + 5r) = 105 lub (x + r)² = x(x + 5r), lub y² = xz).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwaga: Dzielenie przez wyrażenie ze zmienną bez zastrzeżenia, że jest ono ≠ 0, ogranicza wynik do max 3 pkt; błąd nierachunkowy (np. wzór na sumę S₆ zamiast x + y + z) ogranicza wynik do max 2 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 15 zasad oceniania).",
      "steps": [
        "Niech r będzie różnicą ciągu arytmetycznego (aₙ). Ponieważ x = a₁, y = a₂ oraz z = a₆, mamy y = x + r oraz z = x + 5r.",
        "Z warunku x + y + z = 105 otrzymujemy x + (x + r) + (x + 5r) = 105 ⇒ 3x + 6r = 105 ⇒ x + 2r = 35 ⇒ x = 35 − 2r. Stąd y = 35 − r oraz z = 35 + 3r.",
        "Z własności ciągu geometrycznego (x, y, z) zachodzi y² = x · z, czyli (35 − r)² = (35 − 2r)(35 + 3r).",
        "Rozpisujemy i porządkujemy: 35² − 70r + r² = 35² + 35r − 6r² ⇒ 7r² − 105r = 0 ⇒ 7r(r − 15) = 0, skąd r = 0 lub r = 15.",
        "Dla r = 0 otrzymujemy x = y = z, co przeczy warunkowi, że ciąg (x, y, z) jest rosnący.",
        "Dla r = 15 dostajemy x = 5, y = 20, z = 80. Ciąg (5, 20, 80) jest geometryczny (q = 4), rosnący, suma wynosi 105, a wyrazy spełniają a₁ = 5, a₂ = 20, a₆ = 80 dla aₙ = 5 + 15(n − 1)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — wymaga samodzielnej oceny uzasadnienia odrzucenia r = 0 i obliczeń (akceptowane także Sposoby II–IV)."
    }
  },
  "mmap-2024-r0-z8": {
    "taskId": "mmap-2024-r0-z8",
    "officialAnswer": "Dowód: |AC|² = |BC|² + |AB| · |BC|",
    "acceptedValues": [
      "|AC|² = |BC|² + |AB| · |BC|"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2024), str. 18–31",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-2405-zasady.pdf",
    "criteria": [
      "4 pkt – przeprowadzenie pełnego rozumowania.",
      "3 pkt – (Sposoby I–V) zapisanie proporcji |AD|/x = c/a i x/a = a/b lub b/a = |EC|/b lub związków w okręgu/trapezie/Pitagorasa ALBO (Sposoby VI–X) wyeliminowanie cos α i zapisanie zależności łączącej boki a, b, c lub wyznaczenie a = 2z − c.",
      "2 pkt – wykazanie podobieństwa ΔEAC ~ ΔABC lub jednej z proporcji x/a = a/b, |AD|/x = c/a ALBO wyznaczenie cos α = b/(2a) ALBO zastosowanie tw. Ptolemeusza lub Pitagorasa dla ΔAKC i ΔBKC.",
      "1 pkt – wskazanie podobieństwa ΔCAB ~ ΔCBD, zdefiniowanie punktu pomocniczego i równoramienności odpowiednich trójkątów ALBO zapisanie równania z tw. sinusów, porównania pól lub tw. cosinusów.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwaga: W sposobach z wysokością CK rozważenie tylko jednego położenia punktu K bez stwierdzenia analogii w drugim przypadku ogranicza ocenę do max 3 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – poprzez dwusieczną kąta ABC, str. 21–22 zasad oceniania).",
      "steps": [
        "Przyjmijmy oznaczenia: a = |BC|, b = |CA|, c = |AB|, α = |∡CAB|, skąd |∡ABC| = 2α.",
        "Niech D będzie punktem przecięcia boku AC z dwusieczną kąta ABC oraz niech x = |DC|. Wówczas |∡CBD| = |∡ABD| = α.",
        "W trójkącie BCD mamy |∡CBD| = α oraz |∡DCB| = |∡ACB| = 180° − 3α, więc |∡BDC| = 2α. Zatem trójkąty CAB i CBD są podobne na mocy cechy kkk.",
        "Z podobieństwa ΔCAB ~ ΔCBD wynika proporcja x/a = a/b, czyli x = a²/b.",
        "Z twierdzenia o dwusiecznej kąta ABC w trójkącie ABC mamy |AD|/x = c/a, czyli (b − x)/x = c/a ⇒ b = x(c/a + 1) ⇒ x = (b · a)/(c + a).",
        "Porównujemy oba wyrażenia na x: a²/b = (b · a)/(c + a). Po podzieleniu przez a > 0 i pomnożeniu przez b(c + a) otrzymujemy b² = a² + c · a, czyli |AC|² = |BC|² + |AB| · |BC|, co należało wykazać."
      ],
      "pointsBreakdown": "Zadanie dowodowe (0–4 pkt) — wymaga samodzielnej oceny poprawności argumentacji geometrycznej lub trygonometrycznej (CKE opisuje aż 10 akceptowanych sposobów I–X)."
    }
  },
  "mmap-2024-r0-z9": {
    "taskId": "mmap-2024-r0-z9",
    "officialAnswer": "P_AGF = 1/12 a² oraz P_CEFG = 1/6 a²",
    "acceptedValues": [
      "P_AGF = 1/12 a², P_CEFG = 1/6 a²",
      "1/12 a², 1/6 a²"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2024), str. 32–39",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-2405-zasady.pdf",
    "criteria": [
      "4 pkt – zastosowanie poprawnej metody i poprawny wynik: P_AGF = 1/12 a² oraz P_CEFG = 1/6 a².",
      "3 pkt – obliczenie pola trójkąta AGF: P_AGF = 1/12 a² ALBO obliczenie pola czworokąta CEFG: P_CEFG = 1/6 a².",
      "2 pkt – obliczenie długości jednego z odcinków FG, DF, AF, FE, BF (np. |FG| = a√2/6, |AF| = a√5/3) ALBO zapisanie P_AGF = P_FDE oraz P_AFD = 4 · P_EFG (lub 2 · P_EDF) ALBO współrzędnych E = (½a, a), F = (⅓a, ⅔a) ALBO pól na siatce 12×12.",
      "1 pkt – zapisanie wraz z uzasadnieniem stosunku podziału 2 : 1 (|DF|:|FG|, |AF|:|FE| lub |BF|:|FD|) ALBO wskazanie skali podobieństwa odpowiednich trójkątów ALBO wyznaczenie równań prostych AE i BD w układzie współrzędnych.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwaga: Przyjęcie błędnego stosunku podziału daje 0 pkt; przyjęcie poprawnego stosunku 2 : 1 bez uzasadnienia ogranicza wynik do max 3 pkt; przyjęcie |∡DAE| = 30° daje 0 pkt (o ile nie nabyto punktów inaczej)."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – poprzez środek ciężkości trójkąta, str. 33 zasad oceniania).",
      "steps": [
        "Przekątne AC i BD kwadratu ABCD przecinają się w połowie w punkcie G, więc DG jest środkową trójkąta ACD. Punkt E jest środkiem boku CD, więc AE również jest środkową trójkąta ACD.",
        "Zatem punkt F przecięcia odcinków AE i DG jest środkiem ciężkości trójkąta ACD, skąd |DF| : |FG| = 2 : 1, czyli |FG| = 1/3 · |DG|.",
        "Trójkąty AGF i AGD mają wspólną wysokość opuszczoną z wierzchołka A na prostą BD, a pole trójkąta AGD stanowi 1/4 pola kwadratu ABCD, czyli P_AGD = 1/4 a².",
        "Stąd P_AGF = 1/3 · P_AGD = 1/3 · 1/4 a² = 1/12 a².",
        "Pole trójkąta ACE jest równe P_ACE = 1/2 · |EC| · |AD| = 1/2 · (1/2 a) · a = 1/4 a².",
        "Zatem pole czworokąta CEFG wynosi P_CEFG = P_ACE − P_AGF = 1/4 a² − 1/12 a² = 1/6 a²."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — wymaga samodzielnej oceny uzasadnienia podziału odcinków i obliczeń (akceptowane także Sposoby II–IX)."
    }
  },
  "mmap-2024-r0-z10": {
    "taskId": "mmap-2024-r0-z10",
    "officialAnswer": "x ∈ {π/6, π/4, 5π/6, 7π/6, 5π/4, 11π/6}",
    "acceptedValues": [
      "π/6, π/4, 5π/6, 7π/6, 5π/4, 11π/6"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2024), str. 40–43",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-2405-zasady.pdf",
    "criteria": [
      "5 pkt – zastosowanie poprawnej metody i poprawny wynik: π/6, π/4, 5π/6, 7π/6, 5π/4, 11π/6.",
      "4 pkt – zapisanie alternatywy równań sin(2x) − 1 = 0 lub 2cos(2x) − 1 = 0 (albo sin x = ±1/2, albo cos x = ±√3/2) oraz rozwiązanie jednego z równań w [0, 2π] (lub odpowiedniej liczby równań w ℝ).",
      "3 pkt – przekształcenie równoważne równania do alternatywy równań trygonometrycznych (np. sin(2x) − 1 = 0 lub 2cos(2x) − 1 = 0) lub do postaci iloczynowej [sin(2x) − 1] · [2cos(2x) − 1] = 0.",
      "2 pkt – przekształcenie równania do postaci sin(2x) · [2cos(2x) − 1] = 2cos(2x) − 1 (lub równoważnej z 4cos²x − 3 albo 1 − 4sin²x).",
      "1 pkt – zastosowanie wzoru na sinus lub cosinus podwojonego kąta albo różnicę sinusów w pierwszym etapie przekształceń.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwaga: Dzielenie przez wyrażenie z x bez rozważenia jego miejsc zerowych albo jednokrotny błąd we wzorze trygonometrycznym ogranicza ocenę do max 3 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 41–42 zasad oceniania).",
      "steps": [
        "Korzystamy ze wzorów na sinus i cosinus podwojonego kąta: sin(4x) = 2 sin(2x) cos(2x) oraz 4cos²x − 3 = 2(2cos²x − 1) − 1 = 2cos(2x) − 1.",
        "Równanie przyjmuje postać: 2 sin(2x) cos(2x) − sin(2x) = 2cos(2x) − 1 ⇒ sin(2x) · [2cos(2x) − 1] − [2cos(2x) − 1] = 0 ⇒ [sin(2x) − 1] · [2cos(2x) − 1] = 0.",
        "Stąd sin(2x) = 1 lub cos(2x) = 1/2.",
        "Dla sin(2x) = 1: 2x = π/2 + 2kπ ⇒ x = π/4 + kπ (k ∈ ℤ). W zbiorze [0, 2π] daje to rozwiązania: π/4 oraz 5π/4.",
        "Dla cos(2x) = 1/2: 2x = π/3 + 2kπ lub 2x = −π/3 + 2kπ ⇒ x = π/6 + kπ lub x = −π/6 + kπ (k ∈ ℤ). W zbiorze [0, 2π] daje to rozwiązania: π/6, 5π/6, 7π/6 oraz 11π/6.",
        "Wszystkie rozwiązania równania w przedziale [0, 2π] to: π/6, π/4, 5π/6, 7π/6, 5π/4, 11π/6."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–5 pkt) — wymaga samodzielnej oceny poprawności przekształceń trygonometrycznych i wyznaczenia wszystkich rozwiązań w [0, 2π] (akceptowany także Sposób II)."
    }
  },
  "mmap-2024-r0-z11": {
    "taskId": "mmap-2024-r0-z11",
    "officialAnswer": "S = (6, 7) oraz S = (−4, −3)",
    "acceptedValues": [
      "S = (6, 7), S = (-4, -3)",
      "S = (6, 7) oraz S = (−4, −3)"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2024), str. 44–47",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-2405-zasady.pdf",
    "criteria": [
      "5 pkt – zastosowanie poprawnej metody i poprawny wynik: S = (6, 7) oraz S = (−4, −3).",
      "4 pkt – obliczenie obydwu wartości x_S: 6 oraz (−4) ALBO obliczenie obu współrzędnych punktu S tylko dla jednego przypadku: S = (6, 7) albo S = (−4, −3).",
      "3 pkt – zapisanie równania z jedną niewiadomą (współrzędną x_S), np. (x_S − 1)² + (x_S + 1 − 2)² = 50 lub |2x_S − (x_S + 1)| / √(2² + (−1)²) = √5.",
      "2 pkt – obliczenie długości m odcinka AB (lub AC) stycznej: 3√5 ALBO obliczenie długości odcinka AS: |AS| = 5√2.",
      "1 pkt – zapisanie S = (x, x + 1) ALBO równania 15 = 2 · ½ · m · √5 ALBO układu trzech równań trygonometrycznych dla trójkątów ABC i BSC.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwaga: Pominięcie ½ we wzorze na pole trójkąta/deltoidu jest błędem rachunkowym; podanie więcej niż dwóch punktów S ogranicza wynik do max 4 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 45–46 zasad oceniania).",
      "steps": [
        "Promienie BS i CS poprowadzone do punktów styczności są prostopadłe do stycznych AB i AC, więc trójkąty ABS i ACS są prostokątne i przystające (cecha bbb, gdyż |AB| = |AC| = m oraz |BS| = |CS| = √5).",
        "Pole czworokąta ABSC jest sumą pól tych dwóch trójkątów: 15 = 2 · (1/2 · m · √5) ⇒ m = 15 / √5 = 3√5.",
        "Z twierdzenia Pitagorasa dla trójkąta prostokątnego ABS obliczamy |AS|² = |AB|² + |BS|² = (3√5)² + (√5)² = 45 + 5 = 50 (czyli |AS| = 5√2 > √5).",
        "Ponieważ środek S leży na prostej y = x + 1, ma współrzędne S = (x_S, x_S + 1).",
        "Z wzoru na odległość punktów A = (1, 2) i S mamy (x_S − 1)² + (x_S + 1 − 2)² = 50 ⇒ 2(x_S − 1)² = 50 ⇒ (x_S − 1)² = 25 ⇒ |x_S − 1| = 5.",
        "Stąd x_S = 6 lub x_S = −4, czyli szukane punkty to S = (6, 7) oraz S = (−4, −3)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–5 pkt) — wymaga samodzielnej oceny rozważenia obu przypadków i obliczeń (akceptowany także Sposób II z kątem między prostymi)."
    }
  },
  "mmap-2024-r0-z12": {
    "taskId": "mmap-2024-r0-z12",
    "officialAnswer": "m ∈ (−∞, −3)",
    "acceptedValues": [
      "(-∞,-3)",
      "m ∈ (−∞, −3)"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2024), str. 48–50",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-2405-zasady.pdf",
    "criteria": [
      "Etap I (1 pkt) – poprawne rozwiązanie nierówności Δ > 0: m ∈ (−∞, −3) ∪ (1, +∞) (rozwiązanie Δ ≥ 0 daje 0 pkt za etap I).",
      "Etap II, 4 pkt – rozwiązanie nierówności z jedną niewiadomą m równoważnej warunkowi zadania: m ∈ (−∞, 1/3].",
      "Etap II, 3 pkt – zapisanie nierówności w postaci iloczynowej W(m) ≤ 0 (np. (3m − 1)(3m + 1)² ≤ 0) ALBO 27m³ + 9m² − 3m − 1 ≤ 0 z wyznaczeniem jednego pierwiastka.",
      "Etap II, 2 pkt – zapisanie nierówności z jedną niewiadomą m: (3m + 1)³ − 9 · (2m² + m + 1) ≤ 3m − 7.",
      "Etap II, 1 pkt – przekształcenie nierówności do postaci pozwalającej na bezpośrednie zastosowanie wzorów Viète’a: (x₁ + x₂)³ − 9x₁x₂ ≤ 3m − 7.",
      "Etap III (1 pkt) – poprawne wyznaczenie części wspólnej warunków z etapów I i II: m ∈ (−∞, −3).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 50 zasad oceniania).",
      "steps": [
        "I etap (Δ > 0): Trójmian ma dwa różne pierwiastki rzeczywiste wtedy i tylko wtedy, gdy Δ = [−(3m + 1)]² − 4 · 1 · (2m² + m + 1) > 0.",
        "Upraszczamy: 9m² + 6m + 1 − 8m² − 4m − 4 > 0 ⇒ m² + 2m − 3 > 0 ⇒ (m − 1)(m + 3) > 0, skąd m ∈ (−∞, −3) ∪ (1, +∞).",
        "II etap: Przekształcamy warunek zadania: x₁³ + x₂³ + 3x₁x₂(x₁ + x₂) − 9x₁x₂ ≤ 3m − 7 ⇒ (x₁ + x₂)³ − 9x₁x₂ ≤ 3m − 7.",
        "Stosujemy wzory Viète’a (x₁ + x₂ = 3m + 1, x₁x₂ = 2m² + m + 1): (3m + 1)³ − 9(2m² + m + 1) ≤ 3m − 7 ⇒ 27m³ + 9m² − 3m − 1 ≤ 0.",
        "Rozkładamy wielomian na czynniki: (3m − 1)(9m² + 3m + 1) + 3m(3m − 1) ≤ 0 ⇒ (3m − 1)(9m² + 6m + 1) ≤ 0 ⇒ (3m − 1)(3m + 1)² ≤ 0, skąd m ∈ (−∞, 1/3].",
        "III etap: Wyznaczamy część wspólną obu warunków: ((−∞, −3) ∪ (1, +∞)) ∩ (−∞, 1/3] = (−∞, −3), czyli m ∈ (−∞, −3)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–6 pkt) — punktowane w trzech etapach: Δ > 0 (1 pkt), warunek ze wzorów Viète’a (4 pkt) oraz część wspólna (1 pkt)."
    }
  },
  "mmap-2024-r0-z13-1": {
    "taskId": "mmap-2024-r0-z13-1",
    "officialAnswer": "Dowód: P(a) = (a² · √3) / 2 + 13824√3 / a",
    "acceptedValues": [
      "P(a) = (a² · √3) / 2 + 13824√3 / a"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2024), str. 51",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-2405-zasady.pdf",
    "criteria": [
      "2 pkt – przeprowadzenie pełnego rozumowania.",
      "1 pkt – wyznaczenie wysokości H graniastosłupa w zależności od długości krawędzi podstawy, np. H = 13824 / (a²√3).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (w tym rozważanie innej bryły niż graniastosłup prawidłowy trójkątny lub rozumowanie tylko dla a = 8√3), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 51 zasad oceniania).",
      "steps": [
        "Podstawą graniastosłupa prawidłowego trójkątnego o krawędzi podstawy a jest trójkąt równoboczny o polu P_p = a²√3 / 4.",
        "Oznaczmy wysokość graniastosłupa przez H. Z warunku objętości mamy 3456 = (a²√3 / 4) · H.",
        "Wyznaczamy H: H = (4 · 3456) / (a²√3) = 13824 / (a²√3) = 4608√3 / a².",
        "Podstawiamy H do wzoru na pole powierzchni całkowitej graniastosłupa: P(a) = 2 · (a²√3 / 4) + 3aH = (a²√3) / 2 + 3a · (4608√3 / a²) = (a² · √3) / 2 + 13824√3 / a."
      ],
      "pointsBreakdown": "Zadanie dowodowe (0–2 pkt) — wymaga samodzielnej oceny wyprowadzenia wzoru dla dowolnego a ∈ (0, 8√3]."
    }
  },
  "mmap-2024-r0-z13-2": {
    "taskId": "mmap-2024-r0-z13-2",
    "officialAnswer": "a = 8√3 oraz P(8√3) = 96√3 + 1728",
    "acceptedValues": [
      "a = 8√3, P = 96√3 + 1728"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2024), str. 52–53",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-2405-zasady.pdf",
    "criteria": [
      "4 pkt – uzasadnienie, że funkcja P przyjmuje wartość najmniejszą dla a = 8√3, i obliczenie wartości najmniejszej funkcji P: 96√3 + 1728.",
      "3 pkt – uzasadnienie (np. poprzez badanie monotoniczności funkcji), że funkcja P przyjmuje wartość najmniejszą dla a = 8√3 ALBO zapisanie tego faktu i obliczenie P(8√3) = 96√3 + 1728.",
      "2 pkt – poprawne rozwiązanie równania a√3 − 13824√3 / a² = 0: a = 24.",
      "1 pkt – wyznaczenie pochodnej funkcji P: P'(a) = a√3 − 13824√3 / a².",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwaga: Otrzymanie miejsca zerowego pochodnej z przedziału (0, 8√3) ogranicza ocenę do max 1 pkt; błędne uzasadnienie minimum dla a = 8√3 odbiera punkt za obliczenie P(8√3)."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 53 zasad oceniania).",
      "steps": [
        "Wyznaczamy pochodną funkcji P(a) = (a²√3) / 2 + 13824√3 / a dla a ∈ (0, 8√3]: P'(a) = a√3 − 13824√3 / a².",
        "Szukamy miejsc zerowych pochodnej: a√3 − 13824√3 / a² = 0 ⇒ a³ = 13824 = 24³ ⇒ a = 24.",
        "Ponieważ 8√3 < 24 (gdyż (8√3)² = 192 < 576 = 24²), miejsce zerowe a = 24 nie należy do dziedziny (0, 8√3].",
        "Badamy znak pochodnej dla a ∈ (0, 8√3]: skoro a < 24, to a³ < 13824, więc P'(a) = √3(a³ − 13824) / a² < 0 w całym przedziale (0, 8√3].",
        "Zatem funkcja P jest malejąca w całym przedziale (0, 8√3] i osiąga wartość najmniejszą na prawym krańcu dziedziny dla a = 8√3.",
        "Obliczamy najmniejsze pole: P(8√3) = ((8√3)² · √3) / 2 + 13824√3 / (8√3) = (192 · √3) / 2 + 1728 = 96√3 + 1728."
      ],
      "pointsBreakdown": "Zadanie optymalizacyjne (0–4 pkt) — wymaga samodzielnej oceny pochodnej, analizy monotoniczności w (0, 8√3] i wyniku."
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
