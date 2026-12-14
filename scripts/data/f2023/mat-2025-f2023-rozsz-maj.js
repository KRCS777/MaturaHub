(function (global) {
  'use strict';

  // Zweryfikowany arkusz: mat-2025-f2023-rozsz-maj
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mmap-2025-r0-z1",
    "sheetId": "mat-2025-f2023-rozsz-maj",
    "taskNumber": "1",
    "orderIndex": 1,
    "type": "open",
    "maxPoints": 2,
    "prompt": "W warunkach laboratoryjnych obserwowano dynamikę wzrostu liczebności populacji pewnego gatunku bakterii. Liczebność N populacji bakterii zmienia się w czasie zgodnie z zależnością wykładniczą N(t) = N₀ · kᵗ dla t ≥ 0, gdzie: N₀ – liczebność populacji w chwili t = 0 rozpoczęcia obserwacji, k – stała dodatnia, charakterystyczna dla danego gatunku bakterii i dla warunków przeprowadzenia obserwacji, t – czas wyrażony w godzinach, liczony od chwili t = 0 rozpoczęcia obserwacji. W chwili rozpoczęcia obserwacji liczebność populacji była równa 10 000, a po dwóch godzinach była równa 15 625. Oblicz, o ile procent wzrastała liczebność populacji tej bakterii w ciągu każdej godziny. Zapisz obliczenia.",
    "mathExpression": "N(t) = N₀ · kᵗ   dla t ≥ 0,   N(0) = 10 000,   N(2) = 15 625",
    "placeholder": "Wyznacz N₀ oraz k z warunków N(0) = 10 000 i N(2) = 15 625, a następnie oblicz procentowy wzrost w ciągu każdej godziny...",
    "pdfPage": 4,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-r0-z2",
    "sheetId": "mat-2025-f2023-rozsz-maj",
    "taskNumber": "2",
    "orderIndex": 2,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Wykaż, że dla każdej dodatniej liczby rzeczywistej a i dla każdej dodatniej liczby rzeczywistej b takich, że b ≠ ½a, prawdziwa jest nierówność",
    "mathExpression": "(a + 2b)³ > 8a²b + 16ab²",
    "placeholder": "Zastosuj wzór na sześcian sumy (lub przekształć nierówność równoważnie do postaci iloczynowej) i uzasadnij znak na podstawie założeń...",
    "pdfPage": 5,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-r0-z3",
    "sheetId": "mat-2025-f2023-rozsz-maj",
    "taskNumber": "3",
    "orderIndex": 3,
    "type": "open",
    "maxPoints": 3,
    "prompt": "W trójkącie równobocznym ABC punkt D leży na boku BC. Stosunek pola trójkąta ABD do pola trójkąta ADC jest równy (√3 − 1) / 2. Oblicz miarę kąta DAC. Zapisz obliczenia.",
    "mathExpression": "ΔABC — równoboczny,   D ∈ BC,   P_ABD / P_ADC = (√3 − 1) / 2",
    "placeholder": "Zastosuj wzór na pole trójkąta (lub stosunek podstaw |BD| / |CD|) i wyznacz miarę kąta DAC...",
    "pdfPage": 6,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-r0-z4",
    "sheetId": "mat-2025-f2023-rozsz-maj",
    "taskNumber": "4",
    "orderIndex": 4,
    "type": "open",
    "maxPoints": 3,
    "prompt": "Doświadczenie losowe polega na czterokrotnym rzucie symetryczną sześcienną kostką do gry, która na każdej ściance ma inną liczbę oczek – od jednego oczka do sześciu oczek. Oblicz prawdopodobieństwo zdarzenia polegającego na tym, że otrzymamy co najmniej jeden raz sześć oczek, pod warunkiem że otrzymamy dokładnie dwa razy pięć oczek. Zapisz obliczenia.",
    "mathExpression": "Czterokrotny rzut kostką,   P(co najmniej raz 6 | dokładnie dwa razy 5)",
    "placeholder": "Wyznacz moce zdarzeń B (dokładnie dwa razy 5 oczek) oraz A ∩ B (co najmniej raz 6 i dokładnie dwa razy 5), a następnie oblicz P(A | B)...",
    "pdfPage": 8,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-r0-z5",
    "sheetId": "mat-2025-f2023-rozsz-maj",
    "taskNumber": "5",
    "orderIndex": 5,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Rozwiąż nierówność. Zapisz obliczenia.",
    "mathExpression": "|x − 2| − 2 · |x + 3| < −2",
    "placeholder": "Wyznacz przedziały (−∞, −3), [−3, 2), [2, +∞), opuść wartości bezwzględne i rozwiąż nierówność w każdym przypadku...",
    "pdfPage": 10,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-r0-z6",
    "sheetId": "mat-2025-f2023-rozsz-maj",
    "taskNumber": "6",
    "orderIndex": 6,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Ciąg (aₙ), określony dla każdej liczby naturalnej n ≥ 1, jest geometryczny i zbieżny. W tym ciągu a₁ + a₃ = 20 i a₁² + a₃² = 328. Oblicz sumę wszystkich wyrazów tego ciągu. Rozważ wszystkie przypadki. Zapisz obliczenia.",
    "mathExpression": "(aₙ) — ciąg geometryczny zbieżny (n ≥ 1),   a₁ + a₃ = 20,   a₁² + a₃² = 328",
    "placeholder": "Oblicz możliwe wartości (a₁, q), odrzuć ilorazy niespełniające warunku zbieżności |q| < 1 i oblicz sumę S dla każdego poprawnego przypadku...",
    "pdfPage": 12,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-r0-z7",
    "sheetId": "mat-2025-f2023-rozsz-maj",
    "taskNumber": "7",
    "orderIndex": 7,
    "type": "open",
    "maxPoints": 4,
    "prompt": "W trapezie ABCD o podstawach AB i CD punkt E jest środkiem ramienia AD, a punkt F jest środkiem ramienia BC trapezu. Stosunek pola trapezu EFCD do pola trapezu ABFE jest równy 1/2. Wykaż, że |CD| / |AB| = 1/5.",
    "mathExpression": "Trapez ABCD (AB ∥ CD),   E — środek AD,   F — środek BC,   P_EFCD / P_ABFE = 1/2   ⇒   |CD| / |AB| = 1/5",
    "placeholder": "Wykorzystaj wzór na długość odcinka łączącego środki ramion d = (a + b) / 2 oraz stosunek pól trapezów EFCD i ABFE...",
    "pdfPage": 14,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-r0-z8",
    "sheetId": "mat-2025-f2023-rozsz-maj",
    "taskNumber": "8",
    "orderIndex": 8,
    "type": "open",
    "maxPoints": 5,
    "prompt": "W kartezjańskim układzie współrzędnych (x, y) dane są okręgi O₁ oraz O₂ o równaniach: O₁: (x − 1)² + (y + 3)² = 5 oraz O₂: (x − 2)² + (y − 4)² = 45. Te okręgi przecinają się w punktach A oraz B. Punkt A ma pierwszą współrzędną dodatnią. Punkt M spełnia warunek wektor AM = −2 · wektor BM. Oblicz współrzędne punktów A, B oraz M. Zapisz obliczenia.",
    "mathExpression": "O₁: (x − 1)² + (y + 3)² = 5,   O₂: (x − 2)² + (y − 4)² = 45,   wektor AM = −2 · wektor BM   (x_A > 0)",
    "placeholder": "Odejmij równania okręgów stronami, wyznacz prostą AB i punkty A, B (x_A > 0), a następnie oblicz współrzędne M z równania wektorowego...",
    "pdfPage": 16,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-r0-z9",
    "sheetId": "mat-2025-f2023-rozsz-maj",
    "taskNumber": "9",
    "orderIndex": 9,
    "type": "open",
    "maxPoints": 5,
    "prompt": "Rozwiąż równanie w przedziale [−π, π]. Zapisz obliczenia.",
    "mathExpression": "3cos²x + √3sin(2x) − 3sin²x = 0,   x ∈ [−π, π]",
    "placeholder": "Zastosuj wzór na cosinus (lub sinus) podwojonego kąta, wyznacz rozwiązania ogólne i wskaż rozwiązania w przedziale [−π, π]...",
    "pdfPage": 18,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-r0-z10",
    "sheetId": "mat-2025-f2023-rozsz-maj",
    "taskNumber": "10",
    "orderIndex": 10,
    "type": "open",
    "maxPoints": 5,
    "prompt": "Podstawą ostrosłupa ABCDS jest kwadrat ABCD. Krawędź boczna SA jest wysokością ostrosłupa, natomiast krawędź podstawy ma długość 3√34. Cosinus kąta β między ścianami bocznymi CDS i BCS tego ostrosłupa jest równy (−9/25). Oblicz pole powierzchni bocznej tego ostrosłupa. Zapisz obliczenia.",
    "mathExpression": "ABCD — kwadrat o boku 3√34,   SA ⊥ (ABCD),   cos β = −9/25",
    "placeholder": "Poprowadź wysokości ścian BCS i CDS do krawędzi CS, oblicz |BE|, |CE|, |SC| oraz |AS|, a następnie pole powierzchni bocznej...",
    "pdfPage": 20,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-r0-z11",
    "sheetId": "mat-2025-f2023-rozsz-maj",
    "taskNumber": "11",
    "orderIndex": 11,
    "type": "open",
    "maxPoints": 6,
    "prompt": "Funkcja f jest określona wzorem f(x) = (2 − m)x² − 2(2m + 1)x + m + 8 dla każdej liczby rzeczywistej x, gdzie m jest liczbą rzeczywistą różną od 2. Wyznacz wszystkie wartości parametru m, dla których funkcja f ma dokładnie dwa miejsca zerowe x₁ oraz x₂ tego samego znaku, które spełniają warunek (x₁ − x₂)² ≤ 180. Zapisz obliczenia.",
    "mathExpression": "f(x) = (2 − m)x² − 2(2m + 1)x + m + 8   (m ≠ 2),   (x₁ − x₂)² ≤ 180",
    "placeholder": "Zapisz warunki istnienia dwóch miejsc zerowych tego samego znaku (Δ > 0, x₁ · x₂ > 0) oraz przekształć (x₁ − x₂)² ≤ 180 do wzorów Viète'a...",
    "pdfPage": 22,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-r0-z12-1",
    "sheetId": "mat-2025-f2023-rozsz-maj",
    "taskNumber": "12.1",
    "orderIndex": 12,
    "type": "open",
    "maxPoints": 2,
    "prompt": "Rozważamy wszystkie stożki, których wysokość jest większa od 5, a odległość środka podstawy od tworzącej jest równa 5. Wykaż, że objętość V stożka, jako funkcja wysokości h stożka, wyraża się wzorem",
    "mathExpression": "V(h) = (π / 3) · 25h³ / (h² − 25)",
    "placeholder": "Rozpatrz trójkąt prostokątny utworzony przez wysokość h, promień podstawy r i tworzącą l, zapisz pole na dwa sposoby i wyznacz r² od h...",
    "pdfPage": 25,
    "requiresPdfReference": false
  },
  {
    "id": "mmap-2025-r0-z12-2",
    "sheetId": "mat-2025-f2023-rozsz-maj",
    "taskNumber": "12.2",
    "orderIndex": 13,
    "type": "open",
    "maxPoints": 4,
    "prompt": "Rozważamy wszystkie stożki, których wysokość jest większa od 5, a odległość środka podstawy od tworzącej jest równa 5. Objętość V stożka, jako funkcja wysokości h stożka, wyraża się wzorem V(h) = (π / 3) · 25h³ / (h² − 25) dla h ∈ (5, +∞). Wyznacz wysokość tego z rozważanych stożków, którego objętość jest najmniejsza. Oblicz tę najmniejszą objętość. Zapisz obliczenia.",
    "mathExpression": "V(h) = (π / 3) · 25h³ / (h² − 25)   dla h ∈ (5, +∞)",
    "placeholder": "Oblicz pochodną V'(h), wyznacz miejsce zerowe w przedziale (5, +∞), uzasadnij minimum przez znak pochodnej i oblicz V(h)...",
    "pdfPage": 26,
    "requiresPdfReference": false
  }
];

  const ANSWER_KEYS = {
  "mmap-2025-r0-z1": {
    "taskId": "mmap-2025-r0-z1",
    "officialAnswer": "25%",
    "acceptedValues": [
      "25%",
      "25"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2025), str. 2",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-R0-100-2505-zasady.pdf",
    "criteria": [
      "2 pkt – zastosowanie poprawnej metody i poprawny wynik: 25%.",
      "1 pkt – zapisanie równania z jedną niewiadomą k, np. 15 625 = 10 000 · k².",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwaga: Jeżeli zdający odgadnie wynik i sprawdzi, że wartość 25% spełnia warunki zadania oraz uzasadni, że jest to jedyne rozwiązanie (np. powołując się na to, że funkcja wykładnicza jest rosnąca), to otrzymuje 2 punkty; natomiast jeżeli takiego uzasadnienia nie przedstawi, to otrzymuje 1 punkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 2 zasad oceniania).",
      "steps": [
        "Z warunków zadania N(0) = 10 000, więc 10 000 = N₀ · k⁰, skąd N₀ = 10 000.",
        "Ponieważ N(2) = 15 625, otrzymujemy równanie 15 625 = 10 000 · k², czyli k² = 1,5625.",
        "Ponieważ stała k jest dodatnia (k > 0), mamy k = √1,5625 = 1,25.",
        "Obliczamy iloraz liczebności po upływie jednej godziny: N(t + 1) / N(t) = (N₀ · kᵗ⁺¹) / (N₀ · kᵗ) = k = 1,25 dla każdego t ≥ 0.",
        "Oznacza to, że w ciągu każdej godziny liczebność populacji zwiększała się o 25%."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–2 pkt) — wymaga samodzielnej oceny poprawności zapisu obliczeń."
    }
  },
  "mmap-2025-r0-z2": {
    "taskId": "mmap-2025-r0-z2",
    "officialAnswer": "Dowód: dla a > 0, b > 0 oraz b ≠ ½a nierówność jest równoważna (a − 2b)²(a + 2b) > 0.",
    "acceptedValues": [
      "(a − 2b)²(a + 2b) > 0"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2025), str. 3–5",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-R0-100-2505-zasady.pdf",
    "criteria": [
      "3 pkt – poprawne przekształcenia i przeprowadzenie pełnego rozumowania (tj. spełnienie kryterium za 2 punkty oraz zapisanie, że a + 2b > 0 oraz uzasadnienie, że dla liczb spełniających warunek b ≠ ½a zachodzi (a − 2b)² > 0).",
      "2 pkt – przekształcenie nierówności do postaci (a − 2b)²(a + 2b) > 0 ALBO (a − 2b)² > 0 ALBO uzasadnienie, że funkcja f osiąga wartość najmniejszą dla a = 2b.",
      "1 pkt – zastosowanie wzoru na sześcian sumy i przekształcenie nierówności do postaci a²(a − 2b) − 4b²(a − 2b) > 0 ALBO (a + 2b)[(a + 2b)² − 8ab] > 0 ALBO (a + 2b)² > 8ab ALBO rozważenie funkcji f(a) = a³ − 2ba² − 4b²a + 8b³ dla a > 0 i wyznaczenie f'(a) = 3a² − 4ba − 4b² oraz a = 2b.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. sprawdzenie prawdziwości nierówności jedynie dla wybranych wartości a i b), albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – grupowanie wyrazów, str. 3–4 zasad oceniania).",
      "steps": [
        "Przekształcamy równoważnie nierówność, korzystając ze wzoru na sześcian sumy: (a + 2b)³ > 8a²b + 16ab² ⇔ a³ + 6a²b + 12ab² + 8b³ − 8a²b − 16ab² > 0.",
        "Redukujemy wyrazy podobne: a³ − 2a²b − 4ab² + 8b³ > 0.",
        "Grupujemy wyrazy i wyłączamy wspólny czynnik: a²(a − 2b) − 4b²(a − 2b) > 0 ⇔ (a − 2b)(a² − 4b²) > 0.",
        "Korzystamy ze wzoru na różnicę kwadratów: (a − 2b)(a − 2b)(a + 2b) > 0, czyli (a − 2b)²(a + 2b) > 0.",
        "Z założenia a > 0 i b > 0, więc a + 2b > 0. Ponieważ b ≠ ½a, to a − 2b ≠ 0 i wtedy (a − 2b)² > 0 jako kwadrat liczby rzeczywistej różnej od zera.",
        "Wyrażenie (a − 2b)²(a + 2b) jest dodatnie jako iloczyn dwóch liczb dodatnich, co kończy dowód nierówności (a + 2b)³ > 8a²b + 16ab² dla danych a i b."
      ],
      "pointsBreakdown": "Zadanie dowodowe (0–3 pkt) — wymaga samodzielnej oceny poprawności rozumowania (akceptowane także Sposoby II i III)."
    }
  },
  "mmap-2025-r0-z3": {
    "taskId": "mmap-2025-r0-z3",
    "officialAnswer": "45°",
    "acceptedValues": [
      "45°",
      "45"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2025), str. 5–12",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-R0-100-2505-zasady.pdf",
    "criteria": [
      "3 pkt – zastosowanie poprawnej metody i poprawny wynik: 45°.",
      "2 pkt – zapisanie równania z jedną niewiadomą (jednym z kątów CAD, BAD, CDA, ADB) z funkcjami trygonometrycznymi tego samego argumentu, np. (sin 60° · cos α − cos 60° · sin α) / sin α = (√3 − 1) / 2, ALBO obliczenie współczynnika kierunkowego prostej AD: 2 − √3, ALBO wyznaczenie długości czterech z pięciu odcinków BD, CD, CE, DE, AE od jednej zmiennej (Sposób II), ALBO obliczenie |BD|/|DF| = |AB|/|AF| = 2/√3 (lub |AD| = √6m i |CD| = 2m w Sposobach III–V).",
      "1 pkt – zapisanie równania z jedną niewiadomą, np. sin(60° − α) / sin α = (√3 − 1) / 2, ALBO zapisanie związku |BD| / |CD| = (√3 − 1) / 2 (lub długości dwóch odcinków w zależności od jednej zmiennej).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – wzór na pole trójkąta z sinusem kąta, str. 6–7 zasad oceniania).",
      "steps": [
        "Przyjmijmy oznaczenia: a – długość boku trójkąta równobocznego ABC, b – długość odcinka AD, α – miara kąta DAC. Ponieważ |∡BAC| = 60°, to |∡BAD| = 60° − α.",
        "Korzystając ze wzoru na pole trójkąta (P = ½ · x · y · sin γ) oraz warunku zadania, otrzymujemy: P_ABD / P_ADC = [½ · a · b · sin(60° − α)] / [½ · a · b · sin α] = sin(60° − α) / sin α = (√3 − 1) / 2.",
        "Ze wzoru na sinus różnicy kątów mamy: (sin 60° · cos α − cos 60° · sin α) / sin α = (√3 − 1) / 2.",
        "Dzielimy licznik przez sin α: sin 60° · (cos α / sin α) − cos 60° = (√3 − 1) / 2.",
        "Podstawiamy sin 60° = √3 / 2 oraz cos 60° = 1/2: (√3 / 2) · (cos α / sin α) − 1/2 = √3 / 2 − 1/2.",
        "Stąd cos α / sin α = 1, czyli tg α = 1. Ponieważ α ∈ (0°, 60°), otrzymujemy |∡DAC| = α = 45°."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — wymaga samodzielnej oceny poprawności rozumowania (akceptowane także Sposoby II–VI)."
    }
  },
  "mmap-2025-r0-z4": {
    "taskId": "mmap-2025-r0-z4",
    "officialAnswer": "9/25",
    "acceptedValues": [
      "9/25",
      "54/150",
      "0,36",
      "0.36"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2025), str. 12–13",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-R0-100-2505-zasady.pdf",
    "criteria": [
      "3 pkt – zastosowanie poprawnej metody i poprawny wynik: 9/25 (lub 54/150).",
      "2 pkt – wyznaczenie mocy zdarzeń B oraz A ∩ B, np. |B| = C(4, 2) · 5 · 5 oraz |A ∩ B| = C(4, 2) · C(2, 1) · 4 + C(4, 2).",
      "1 pkt – wyznaczenie mocy zdarzenia B, np. |B| = C(4, 2) · 5 · 5, ALBO wyznaczenie mocy zdarzenia A ∩ B, np. |A ∩ B| = C(4, 2) · C(2, 1) · 4 + C(4, 2).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwaga: Jeżeli zdający, obliczając P(A ∩ B)/P(B) (lub |A ∩ B|/|B|), pominie w liczniku i mianowniku czynnik C(4, 2) bez stosownego komentarza, to może otrzymać co najwyżej 2 punkty za całe rozwiązanie."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 13 zasad oceniania).",
      "steps": [
        "Zdarzeniami elementarnymi są wszystkie czteroelementowe wariacje z powtórzeniami ze zbioru {1, 2, 3, 4, 5, 6}, więc |Ω| = 6⁴.",
        "Oznaczmy przez A zdarzenie polegające na otrzymaniu co najmniej jeden raz sześciu oczek, a przez B zdarzenie polegające na otrzymaniu dokładnie dwa razy pięciu oczek.",
        "Obliczamy moc zdarzenia B: wybieramy 2 z 4 rzutów dla wyników równych 5 na C(4, 2) sposobów, a na pozostałych dwóch pozycjach może wypaść dowolna liczba ze zbioru {1, 2, 3, 4, 6}. Stąd |B| = C(4, 2) · 5 · 5 = 6 · 25 = 150.",
        "Obliczamy moc zdarzenia A ∩ B: w dwóch pozostałych rzutach poza piątkami może wypaść dokładnie jedna szóstka (C(2, 1) · 4 możliwości) albo dwie szóstki (1 możliwość). Zatem |A ∩ B| = C(4, 2) · C(2, 1) · 4 + C(4, 2) = 6 · 8 + 6 = 54.",
        "Obliczamy prawdopodobieństwo warunkowe: P(A | B) = P(A ∩ B) / P(B) = |A ∩ B| / |B| = 54 / 150 = 9/25."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–3 pkt) — wymaga samodzielnej oceny poprawności obliczeń i kompletnego uzasadnienia."
    }
  },
  "mmap-2025-r0-z5": {
    "taskId": "mmap-2025-r0-z5",
    "officialAnswer": "x ∈ (−∞, −10) ∪ (−2/3, +∞)",
    "acceptedValues": [
      "(-∞,-10)∪(-2/3,+∞)",
      "x ∈ (−∞, −10) ∪ (−2/3, +∞)"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2025), str. 13–16",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-R0-100-2505-zasady.pdf",
    "criteria": [
      "4 pkt – zastosowanie poprawnej metody i poprawny wynik: x ∈ (−∞, −10) ∪ (−2/3, +∞).",
      "3 pkt – zapisanie trzech przedziałów (−∞, −3), [−3, 2) i [2, +∞), opuszczenie modułów i rozwiązanie nierówności w dwóch z nich ALBO rozpisanie czterech przypadków i rozwiązanie dwóch właściwych ALBO koniunkcja bez wartości bezwzględnej ALBO odczytanie z wykresów x = −2/3 i x = −10 ze sprawdzeniem rachunkiem.",
      "2 pkt – zapisanie trzech przedziałów (lub czterech przypadków) oraz nierówności bez modułów w każdym z nich ALBO zapisanie koniunkcji x − 2 < −2 + 2|x + 3| i x − 2 > −(−2 + 2|x + 3|) ALBO narysowanie wykresów f(x) = |x − 2| i g(x) = 2|x + 3| − 2.",
      "1 pkt – zapisanie trzech przedziałów (lub czterech przypadków) i opuszczenie modułów w jednym z nich ALBO rozwiązanie nierówności w jednym przedziale lub przypadku.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwagi: Błąd nierachunkowy w jednym przedziale ogranicza ocenę do max 2 pkt; przedziały niewyczerpujące ℝ lub rozwiązanie graficzne bez sprawdzenia rachunkiem ograniczają ocenę do max 3 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – rozpatrzenie przedziałów, str. 15–16 zasad oceniania).",
      "steps": [
        "Wyznaczamy przedziały wyczerpujące zbiór ℝ, w których wyrażenia pod wartością bezwzględną mają stałe znaki: (−∞, −3), [−3, 2) oraz [2, +∞).",
        "Przypadek 1 (x ∈ (−∞, −3)): nierówność ma postać −x + 2 + 2(x + 3) < −2, czyli x + 8 < −2 ⇒ x < −10. Po uwzględnieniu warunku przedziału otrzymujemy x ∈ (−∞, −10).",
        "Przypadek 2 (x ∈ [−3, 2)): nierówność ma postać −x + 2 − 2(x + 3) < −2, czyli −3x − 4 < −2 ⇒ x > −2/3. Część wspólna z przedziałem [−3, 2) daje x ∈ (−2/3, 2).",
        "Przypadek 3 (x ∈ [2, +∞)): nierówność ma postać x − 2 − 2(x + 3) < −2, czyli −x − 8 < −2 ⇒ x > −6. Część wspólna z przedziałem [2, +∞) daje x ∈ [2, +∞).",
        "Ostatecznie sumujemy rozwiązania ze wszystkich trzech przypadków: x ∈ (−∞, −10) ∪ (−2/3, +∞)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — wymaga samodzielnej oceny poprawności przedziałów i obliczeń (akceptowany także Sposób II)."
    }
  },
  "mmap-2025-r0-z6": {
    "taskId": "mmap-2025-r0-z6",
    "officialAnswer": "27/2 lub 27",
    "acceptedValues": [
      "27/2 lub 27",
      "27/2, 27",
      "13,5 lub 27"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2025), str. 16–21",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-R0-100-2505-zasady.pdf",
    "criteria": [
      "4 pkt – zastosowanie poprawnej metody i poprawny wynik: 27/2 lub 27.",
      "3 pkt – obliczenie wszystkich par (a₁, q): (18, 1/3), (18, −1/3), (2, 3), (2, −3) (lub odpowiednio (a₃, q) / (a₂, q)) ALBO wyznaczenie jednej zbieżnej pary (a₁, q) wraz z sumą S = 27 lub S = 27/2.",
      "2 pkt – obliczenie a₁ = 2 oraz a₁ = 18 (lub a₃ = 18 oraz a₃ = 2, lub q² = 9 oraz q² = 1/9, lub w Sposobie III równania 36/q² + 36q² = 328 lub alternatywy równań dla q).",
      "1 pkt – zapisanie równania z jedną niewiadomą (a₁, a₃, q lub a₂), np. a₁² + (20 − a₁)² = 328 lub a₂² = 36.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwagi: Brak odrzucenia q = ±3 i policzenie dla nich sumy ogranicza ocenę do max 3 pkt; odgadnięcie (a₁, a₃) = (18, 2) i obliczenie obu sum bez wyprowadzenia daje 1 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 18–19 zasad oceniania).",
      "steps": [
        "Niech q oznacza iloraz ciągu (aₙ). Z warunku a₁ + a₃ = 20 wyrażamy a₃ = 20 − a₁ i podstawiamy do równania a₁² + a₃² = 328.",
        "Otrzymujemy a₁² + (20 − a₁)² = 328 ⇒ 2a₁² − 40a₁ + 72 = 0 ⇒ a₁² − 20a₁ + 36 = 0, skąd (a₁ − 2)(a₁ − 18) = 0, czyli a₁ = 2 lub a₁ = 18.",
        "Gdy a₁ = 2, to a₃ = 20 − 2 = 18 i q² = a₃ / a₁ = 9, więc q = −3 lub q = 3. Ponieważ |q| ≥ 1 (przy a₁ ≠ 0), ciąg (aₙ) jest rozbieżny i nie spełnia warunków zadania.",
        "Gdy a₁ = 18, to a₃ = 20 − 18 = 2 i q² = a₃ / a₁ = 1/9, więc q = −1/3 lub q = 1/3. W obu przypadkach |q| < 1, więc ciąg (aₙ) jest zbieżny i istnieje suma wszystkich jego wyrazów.",
        "Dla a₁ = 18 i q = −1/3 obliczamy sumę: S = a₁ / (1 − q) = 18 / (1 − (−1/3)) = 18 / (4/3) = 27/2.",
        "Dla a₁ = 18 i q = 1/3 obliczamy sumę: S = a₁ / (1 − q) = 18 / (1 − 1/3) = 18 / (2/3) = 27."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — wymaga samodzielnej oceny analizy wszystkich przypadków i odrzucenia ciągów rozbieżnych (akceptowane także Sposoby II i III)."
    }
  },
  "mmap-2025-r0-z7": {
    "taskId": "mmap-2025-r0-z7",
    "officialAnswer": "Dowód: |CD| / |AB| = 1/5",
    "acceptedValues": [
      "|CD| / |AB| = 1/5"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2025), str. 21–25",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-R0-100-2505-zasady.pdf",
    "criteria": [
      "4 pkt – poprawne przekształcenia i przeprowadzenie pełnego rozumowania.",
      "3 pkt – zapisanie związku między długościami podstaw trapezu, np. [½ · ((a + b)/2 + b)] / [½ · (a + (a + b)/2)] = 1/2 (lub w Sposobie II wyznaczenie stosunku pól ΔAKE i ΔKFC: 1 : 5).",
      "2 pkt – zapisanie równań P_EFCD / P_ABFE = [½(d + b)·(h/2)] / [½(a + d)·(h/2)], P_EFCD / P_ABFE = 1/2 oraz d = (a + b)/2 ALBO spełnienie dwóch z czterech warunków podziału pól (lub w Sposobie II wyrażenie pól trapezów za pomocą pól ΔAKE i ΔKFC).",
      "1 pkt – spełnienie jednego z czterech warunków dla pól trapezów EFCD, ABFE, ABCD ALBO zapisanie równania d = (a + b)/2 (lub w Sposobie II zależności między polami trójkątów podobnych ACD i AKE oraz ABC i KFC).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. rozpatrywanie trapezu o konkretnych wymiarach), albo brak rozwiązania.",
      "Uwaga: Błędne założenie podobieństwa trapezów ABFE i EFCD ogranicza ocenę do max 1 pkt za zapisanie związku d = (a + b)/2."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I, str. 22–23 zasad oceniania).",
      "steps": [
        "Przyjmijmy oznaczenia: a – długość dłuższej podstawy AB, b – długość krótszej podstawy CD, d – długość odcinka EF łączącego środki ramion trapezu, h – wysokość trapezu ABCD.",
        "Z własności trapezu odcinek EF jest równoległy do podstaw, ma długość d = (a + b) / 2 oraz dzieli wysokość h trapezu na dwie równe części o długości h/2.",
        "Trapezy EFCD i ABFE mają równe wysokości h/2, a stosunek pola trapezu EFCD do pola trapezu ABFE jest równy 1/2, skąd [½ · (d + b) · (h/2)] / [½ · (a + d) · (h/2)] = 1/2.",
        "Po skróceniu przez ½ · (h/2) otrzymujemy (d + b) / (a + d) = 1/2, czyli 2d + 2b = a + d, a więc d + 2b = a.",
        "Podstawiamy d = (a + b) / 2: (a + b) / 2 + 2b = a ⇒ a + b + 4b = 2a ⇒ 5b = a.",
        "Stąd b / a = 1/5, czyli |CD| / |AB| = 1/5, co należało wykazać."
      ],
      "pointsBreakdown": "Zadanie dowodowe (0–4 pkt) — wymaga samodzielnej oceny poprawności rozumowania (akceptowane także Sposoby Ia i II)."
    }
  },
  "mmap-2025-r0-z8": {
    "taskId": "mmap-2025-r0-z8",
    "officialAnswer": "A = (16/5, −13/5), B = (−1, −2) oraz M = (2/5, −11/5)",
    "acceptedValues": [
      "A = (16/5, −13/5), B = (−1, −2), M = (2/5, −11/5)"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2025), str. 25–28",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-R0-100-2505-zasady.pdf",
    "criteria": [
      "5 pkt – zastosowanie poprawnej metody i poprawny wynik: A = (16/5, −13/5), B = (−1, −2) oraz M = (2/5, −11/5).",
      "4 pkt – zapisanie równania wektorowego [x_M − 16/5, y_M + 13/5] = −2 · [x_M + 1, y_M + 2] ALBO układu równań na odległości punktu M od A i B ALBO obliczenie A i B oraz zapisanie x_M = ⅓x_A + ⅔x_B i y_M = ⅓y_A + ⅔y_B.",
      "3 pkt – obliczenie współrzędnych punktów A = (16/5, −13/5) oraz B = (−1, −2) ALBO zapisanie równania z jedną niewiadomą dla punktów przecięcia okręgów oraz wzorów x_M = ⅓x_A + ⅔x_B, y_M = ⅓y_A + ⅔y_B.",
      "2 pkt – zapisanie równania z jedną niewiadomą dla punktów przecięcia okręgów, np. (−7y − 15 − 2)² + (y − 4)² = 45, ALBO wyznaczenie równania prostej AB i wzorów na x_M, y_M ALBO sprawdzenie B = (−1, −2) oraz wyznaczenie prostej AB lub środka odcinka AB.",
      "1 pkt – wyznaczenie równania prostej AB (np. 2x + 14y = −30) ALBO zapisanie równości x_M = ⅓x_A + ⅔x_B i y_M = ⅓y_A + ⅔y_B ALBO sprawdzenie B = (−1, −2) i wyznaczenie współczynnika kierunkowego prostej środków (7).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwagi: Błędne wskazanie punktu A jako (−1, −2) ogranicza ocenę do max 4 pkt; błędy rachunkowe prowadzące do dwóch ujemnych pierwszych współrzędnych punktów przecięcia ograniczają ocenę do max 3 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 27–28 zasad oceniania).",
      "steps": [
        "Rozwiązujemy układ równań okręgów O₁ i O₂, odejmując równania stronami: (x − 1)² + (y + 3)² − (x − 2)² − (y − 4)² = 5 − 45.",
        "Upraszczamy: (x² − 2x + 1 + y² + 6y + 9) − (x² − 4x + 4 + y² − 8y + 16) = −40 ⇒ 2x + 14y = −30 ⇒ x + 7y = −15, skąd x = −7y − 15.",
        "Podstawiamy x = −7y − 15 do równania okręgu O₂: (−7y − 15 − 2)² + (y − 4)² = 45 ⇒ (−7y − 17)² + (y − 4)² = 45.",
        "Porządkujemy równanie kwadratowe: 50y² + 230y + 260 = 0 ⇒ 5y² + 23y + 26 = 0. Jego rozwiązaniami są y = −13/5 lub y = −2.",
        "Dla y = −13/5 otrzymujemy x = −7 · (−13/5) − 15 = 16/5, a dla y = −2 otrzymujemy x = −7 · (−2) − 15 = −1. Ponieważ pierwsza współrzędna punktu A jest dodatnia, mamy A = (16/5, −13/5) oraz B = (−1, −2).",
        "Niech M = (x_M, y_M). Z warunku AM = −2 · BM zapisujemy: [x_M − 16/5, y_M + 13/5] = −2 · [x_M + 1, y_M + 2] = [−2x_M − 2, −2y_M − 4].",
        "Rozwiązujemy układ równań liniowych: x_M − 16/5 = −2x_M − 2 ⇒ 3x_M = 6/5 ⇒ x_M = 2/5 oraz y_M + 13/5 = −2y_M − 4 ⇒ 3y_M = −33/5 ⇒ y_M = −11/5. Zatem M = (2/5, −11/5)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–5 pkt) — wymaga samodzielnej oceny poprawności rachunków oraz poprawnego przypisania punktów A i B."
    }
  },
  "mmap-2025-r0-z9": {
    "taskId": "mmap-2025-r0-z9",
    "officialAnswer": "−2π/3, −π/6, π/3, 5π/6",
    "acceptedValues": [
      "−2π/3, −π/6, π/3, 5π/6",
      "-2π/3, -π/6, π/3, 5π/6"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2025), str. 28–37",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-R0-100-2505-zasady.pdf",
    "criteria": [
      "5 pkt – zastosowanie poprawnej metody i poprawny wynik: (−2π/3), (−π/6), π/3, 5π/6.",
      "4 pkt – zapisanie założenia cos x ≠ 0 (lub cos(2x) ≠ 0) i rozwiązanie w przedziale [−π, π] (Sposoby I–III) ALBO rozwiązanie w ℝ i wykluczenie miejsc zerowych cosinusa ALBO (Sposoby IV–V) rozwiązanie sin(π/3 + 2x) = 0 (lub cos(π/6 − 2x) = 0) w ℝ lub obu równań alternatywy w ℝ.",
      "3 pkt – zapisanie założenia cos x ≠ 0 (lub cos(2x) ≠ 0) i rozwiązanie w ℝ ALBO przekształcenie do alternatywy równań dla tg x i rozwiązanie jednego z nich w [−π, π] ALBO wykluczenie miejsc zerowych cosinusa ALBO (Sposoby IV–V) przekształcenie do sin(π/3 + 2x) = 0 lub cos(π/6 − 2x) = 0.",
      "2 pkt – przekształcenie równania do postaci tg x = √3 lub tg x = −√3/3 ALBO do tg(2x) = −√3 ALBO do (√3/2)cos(2x) + ½sin(2x) = 0 ALBO do alternatywy równań ze Sposobu V.",
      "1 pkt – przekształcenie równania do postaci −3tg²x + 2√3tg x + 3 = 0 ALBO 3cos(2x) + √3sin(2x) = 0 ALBO (√3cos x + sin x − 2sin x)(√3cos x + sin x + 2sin x) = 0 ALBO uzasadnienie wykluczenia x = π/2 + πk.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwagi: Dzielenie przez wyrażenie z niewiadomą bez założenia i bez sprawdzenia przypadku zerowania ogranicza ocenę do max 3 pkt; podnoszenie do kwadratu bez odrzucenia pierwiastków obcych ogranicza do max 3–4 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób II – poprzez cosinus podwojonego kąta i tangens, str. 33–34 zasad oceniania).",
      "steps": [
        "Stosujemy wzór na cosinus podwojonego kąta (cos²x − sin²x = cos(2x)) i zapisujemy równanie w postaci 3cos(2x) + √3sin(2x) = 0.",
        "Rozważamy dwa przypadki. Przypadek 1 (gdy 2x ≠ π/2 + πk, gdzie k ∈ ℤ, czyli cos(2x) ≠ 0): dzielimy równanie przez cos(2x) i otrzymujemy 3 + √3 · tg(2x) = 0 ⇒ tg(2x) = −√3.",
        "Wyznaczamy rozwiązania ogólne: 2x = −π/3 + πk ⇒ x = −π/6 + πk/2, gdzie k ∈ ℤ.",
        "Wypisujemy rozwiązania należące do przedziału [−π, π]: dla k = −1 mamy −2π/3, dla k = 0 mamy −π/6, dla k = 1 mamy π/3, a dla k = 2 mamy 5π/6.",
        "Przypadek 2 (gdy 2x = π/2 + πk, gdzie k ∈ ℤ): ponieważ cos(π/2 + πk) = 0, równanie daje √3sin(π/2 + πk) = 0 ⇒ sin(π/2 + πk) = 0, co przeczy jedynce trygonometrycznej (0² + 0² ≠ 1). W tym przypadku brak rozwiązań.",
        "Ostatecznie rozwiązaniami równania w przedziale [−π, π] są liczby: −2π/3, −π/6, π/3 oraz 5π/6."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–5 pkt) — wymaga samodzielnej oceny analizy założeń przy dzieleniu oraz wyznaczenia rozwiązań w przedziale [−π, π] (akceptowane Sposoby I–V)."
    }
  },
  "mmap-2025-r0-z10": {
    "taskId": "mmap-2025-r0-z10",
    "officialAnswer": "918",
    "acceptedValues": [
      "918"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2025), str. 37–43",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-R0-100-2505-zasady.pdf",
    "criteria": [
      "5 pkt – zastosowanie poprawnej metody i poprawny wynik: 918.",
      "4 pkt – obliczenie dwóch wielkości spośród: (|SC| = 34 i |BE| = 15), (|SC| = 34 i |BS| = 5√34), (|AS| = 4√34 i |SB| = 5√34), (|AS| = 4√34 i |SC| = 34), (|AS| = 4√34 i |BE| = 15) ALBO obliczenie |BS| = 5√34 (lub |AS| = 4√34) wraz ze wskazaniem kąta prostego w ΔSBC.",
      "3 pkt – obliczenie |CE| = 9 oraz zapisanie równania pozwalającego obliczyć SC, SB, SA lub SE ALBO układu równań dla |BS| i |SC| ALBO równania z jedną niewiadomą |BS|, |SC| lub |AS|.",
      "2 pkt – obliczenie x = |BE| = 15 (lub |DE| = 15) ALBO y = |EO| = 6√2 ALBO spełnienie warunku 2) oraz jednego z warunków 3), 4) z kryterium za 1 punkt.",
      "1 pkt – spełnienie jednego z warunków: 1) obliczenie wartości funkcji trygonometrycznej kąta β/2 = |∡BEO|, 2) zastosowanie tw. cosinusów do trójkąta BED: (3√34 · √2)² = 2x² − 2x² · (−9/25), 3) uzasadnienie, że trójkąt SBC (lub SDC) jest prostokątny, 4) uzasadnienie, że trójkąt OEC jest prostokątny.",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania.",
      "Uwagi: Przyjęcie ostrosłupa prawidłowego czworokątnego lub błędna interpretacja kąta między ścianami jako |∡BSD| ogranicza ocenę do max 1 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (Sposób I – poprzez BE, CE, CS, AS, str. 39–40 zasad oceniania).",
      "steps": [
        "Niech E będzie spodkiem wysokości ściany bocznej BCS opuszczonej z wierzchołka B na krawędź CS, a x = |BE|. Ponieważ SA jest wysokością ostrosłupa i ABCD jest kwadratem, trójkąty prostokątne SAB i SAD są przystające (|SB| = |SD|), więc ściany BCS i CDS są przystające i |DE| = |BE| = x.",
        "Kąt β między ścianami BCS i CDS to kąt BED. Z twierdzenia cosinusów dla trójkąta BED (|BD| = 3√34 · √2): (3√34 · √2)² = x² + x² − 2x² · (−9/25) ⇒ 612 = (68/25)x² ⇒ x² = 225 ⇒ x = 15.",
        "Z twierdzenia Pitagorasa dla trójkąta BEC obliczamy |CE|: |CE|² = |BC|² − |BE|² = (3√34)² − 15² = 306 − 225 = 81 ⇒ |CE| = 9.",
        "Ponieważ AB ⊥ BC i odcinek AB jest rzutem prostokątnym SB na płaszczyznę podstawy ABCD, z twierdzenia o trzech prostych prostopadłych wynika, że SB ⊥ BC (trójkąt BCS jest prostokątny przy wierzchołku B).",
        "Trójkąty prostokątne BCS i ECB są podobne (cecha kkk), skąd |CE| / |BC| = |BC| / |SC| ⇒ 9 / (3√34) = (3√34) / |SC| ⇒ |SC| = 306 / 9 = 34.",
        "Z twierdzenia Pitagorasa dla trójkąta ACS (|AC| = 3√34 · √2): |AS|² = |SC|² − |AC|² = 34² − (3√34 · √2)² = 1156 − 612 = 544 = 16 · 34 ⇒ |AS| = 4√34.",
        "Obliczamy pole powierzchni bocznej (dwie przystające ściany SAB, SAD oraz dwie przystające ściany SBC, SDC): P_b = 2 · ½ · |AB| · |AS| + 2 · ½ · x · |SC| = 3√34 · 4√34 + 15 · 34 = 408 + 510 = 918."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–5 pkt) — wymaga samodzielnej oceny wskazania kąta dwuściennego i własności prostopadłości ścian (akceptowane także Sposoby Ia i II)."
    }
  },
  "mmap-2025-r0-z11": {
    "taskId": "mmap-2025-r0-z11",
    "officialAnswer": "m ∈ (−8, −3) ∪ (1, 3/2]",
    "acceptedValues": [
      "(-8,-3)∪(1,3/2]",
      "m ∈ (−8, −3) ∪ (1, 3/2]"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2025), str. 43–47",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-R0-100-2505-zasady.pdf",
    "criteria": [
      "6 pkt – wyznaczenie wszystkich wartości parametru m spełniających jednocześnie warunki m ≠ 2, Δ > 0, x₁ · x₂ > 0 oraz (x₁ − x₂)² ≤ 180: m ∈ (−8, −3) ∪ (1, 3/2].",
      "Etap I (1 pkt) – poprawne rozwiązanie nierówności Δ > 0: m ∈ (−∞, −3) ∪ (1, +∞) (rozwiązanie warunku Δ ≥ 0 daje 0 pkt za ten etap).",
      "Etap II (1 pkt) – zapisanie i poprawne rozwiązanie nierówności (m + 8)/(2 − m) > 0: m ∈ (−8, 2).",
      "Etap III (3 pkt) – rozwiązanie nierówności równoważnej (x₁ − x₂)² ≤ 180: m ∈ (−∞, 3/2] ∪ [13/4, +∞) [2 pkt za zapisanie nierówności z jedną niewiadomą m; 1 pkt za przekształcenie (x₁ − x₂)² ≤ 180 do (x₁ + x₂)² − 4x₁x₂ ≤ 180 lub Δ/a² ≤ 180].",
      "Etap IV (1 pkt) – wyznaczenie części wspólnej rozwiązań etapów I–III oraz warunku m ≠ 2: m ∈ (−8, −3) ∪ (1, 3/2].",
      "Uwagi: Błąd nierachunkowy w etapach I–III odbiera punkt za etap IV; wprowadzenie zbędnego warunku (np. x₁ + x₂ > 0) ogranicza ocenę do max 5 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 45–47 zasad oceniania).",
      "steps": [
        "Ponieważ m ≠ 2, funkcja f jest kwadratowa. Dokładnie dwa miejsca zerowe tego samego znaku istnieją wtedy i tylko wtedy, gdy Δ > 0 oraz x₁ · x₂ > 0.",
        "Etap I (Δ > 0): [−2(2m + 1)]² − 4(2 − m)(m + 8) > 0 ⇒ 16m² + 16m + 4 + 4m² + 24m − 64 > 0 ⇒ 20m² + 40m − 60 > 0 ⇒ 20(m − 1)(m + 3) > 0, skąd m ∈ (−∞, −3) ∪ (1, +∞).",
        "Etap II (x₁ · x₂ > 0 ze wzorów Viète'a): (m + 8) / (2 − m) > 0 ⇔ (m + 8)(2 − m) > 0 ∧ m ≠ 2, skąd m ∈ (−8, 2).",
        "Etap III ((x₁ − x₂)² ≤ 180): zapisujemy (x₁ + x₂)² − 4x₁x₂ ≤ 180 i podstawiamy wzory Viète'a: [2(2m + 1) / (2 − m)]² − 4 · (m + 8) / (2 − m) ≤ 180.",
        "Sprowadzamy do wspólnego mianownika (m − 2)²: [16m² + 16m + 4 + 4(m + 8)(m − 2) − 180(m − 2)²] / (m − 2)² ≤ 0 ⇒ (−160m² + 760m − 780) / (m − 2)² ≤ 0.",
        "Dla m ≠ 2 dzielimy przez (−20) i mamy 8m² − 38m + 39 ≥ 0. Wyróżnik Δ_m = (−38)² − 4 · 8 · 39 = 196, pierwiastki to m = (38 − 14)/16 = 3/2 oraz m = (38 + 14)/16 = 13/4, skąd m ∈ (−∞, 3/2] ∪ [13/4, +∞).",
        "Etap IV: wyznaczamy część wspólną m ≠ 2, m ∈ (−∞, −3) ∪ (1, +∞), m ∈ (−8, 2) oraz m ∈ (−∞, 3/2] ∪ [13/4, +∞), otrzymując m ∈ (−8, −3) ∪ (1, 3/2]."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–6 pkt) — oceniane w czterech etapach (1 + 1 + 3 + 1 pkt) według oficjalnego klucza CKE."
    }
  },
  "mmap-2025-r0-z12-1": {
    "taskId": "mmap-2025-r0-z12-1",
    "officialAnswer": "Dowód: V(h) = (π / 3) · 25h³ / (h² − 25)",
    "acceptedValues": [
      "V(h) = (π/3) · 25h³ / (h² − 25)"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2025), str. 47–48",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-R0-100-2505-zasady.pdf",
    "criteria": [
      "2 pkt – poprawne przekształcenia i przeprowadzenie pełnego rozumowania.",
      "1 pkt – zapisanie związku między promieniem podstawy stożka r a wysokością stożka h, np. ½rh = ½ · 5 · √(h² + r²), (5/r)² + (5/h)² = 1 lub r/5 = h / √(h² − 25).",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę, albo brak rozwiązania."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 47–48 zasad oceniania).",
      "steps": [
        "Rozważmy dowolny z rozważanych stożków. Niech D będzie środkiem podstawy o promieniu r = |DB|, C wierzchołkiem stożka (|DC| = h > 5), a E spodkiem wysokości trójkąta prostokątnego DBC opuszczonej z punktu D na tworzącą BC (|DE| = 5).",
        "Z twierdzenia Pitagorasa dla trójkąta DBC długość tworzącej wynosi |BC| = √(h² + r²).",
        "Zapisujemy pole trójkąta prostokątnego DBC na dwa sposoby: ½ · |DB| · |DC| = ½ · |BC| · |DE|, czyli ½rh = ½ · √(h² + r²) · 5.",
        "Po pomnożeniu przez 2 i podniesieniu obu stron (dodatnich) do kwadratu otrzymujemy r²h² = 25h² + 25r², skąd r²(h² − 25) = 25h².",
        "Ponieważ h > 5, to h² − 25 > 0, więc r² = 25h² / (h² − 25).",
        "Podstawiamy r² do wzoru na objętość stożka: V = ⅓πr²h = ⅓π · [25h² / (h² − 25)] · h = (π / 3) · 25h³ / (h² − 25), co należało wykazać."
      ],
      "pointsBreakdown": "Zadanie dowodowe (0–2 pkt) — wymaga samodzielnej oceny poprawności wyprowadzenia wzoru V(h)."
    }
  },
  "mmap-2025-r0-z12-2": {
    "taskId": "mmap-2025-r0-z12-2",
    "officialAnswer": "h = 5√3 oraz V(5√3) = 125√3π / 2",
    "acceptedValues": [
      "h = 5√3, V = 125√3π / 2",
      "h = 5√3, V = (125√3 / 2)π"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MMAP-R0-100 (maj 2025), str. 48–50",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-R0-100-2505-zasady.pdf",
    "criteria": [
      "4 pkt – uzasadnienie, że funkcja V przyjmuje wartość najmniejszą dla h = 5√3 oraz obliczenie objętości stożka o takiej wysokości: V(5√3) = 125√3π / 2.",
      "3 pkt – uzasadnienie (np. poprzez badanie monotoniczności funkcji), że funkcja V przyjmuje wartość najmniejszą dla h = 5√3.",
      "2 pkt – obliczenie miejsca zerowego pochodnej funkcji V (lub funkcji (3/π) · V): h = 5√3.",
      "1 pkt – wyznaczenie pochodnej funkcji V (lub funkcji (3/π) · V), np. V'(h) = (π/3) · [75h²(h² − 25) − 25h³ · 2h] / (h² − 25)².",
      "0 pkt – rozwiązanie, w którym zastosowano niepoprawną metodę (np. wyznaczanie pochodnej ilorazu jako ilorazu pochodnych), albo brak rozwiązania.",
      "Uwagi: Rozpatrywanie dziedziny ℝ lub ℝ₊ zamiast (5, +∞) przy uzasadnieniu minimum ogranicza ocenę do max 3 pkt; brak uzasadnienia istnienia minimum ogranicza ocenę do max 2 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Oficjalne przykładowe pełne rozwiązanie CKE (str. 50 zasad oceniania).",
      "steps": [
        "Wyznaczamy pochodną funkcji V(h) = (π / 3) · 25h³ / (h² − 25) dla h ∈ (5, +∞): V'(h) = (π / 3) · [75h²(h² − 25) − 25h³ · 2h] / (h² − 25)² = (π / 3) · [25h²(h² − 75)] / (h² − 25)².",
        "Obliczamy miejsca zerowe pochodnej w dziedzinie (5, +∞): 25h²(h² − 75) = 0 ⇒ h = 0 ∉ (5, +∞) lub h = −5√3 ∉ (5, +∞) lub h = 5√3 ∈ (5, +∞).",
        "Badamy znak pochodnej w przedziale (5, +∞): ponieważ (π/3) · 25h² / (h² − 25)² > 0, to V'(h) < 0 ⇔ h² < 75 ∧ h ∈ (5, +∞) ⇔ h ∈ (5, 5√3). Analogicznie V'(h) > 0 dla h ∈ (5√3, +∞).",
        "Zatem funkcja V jest malejąca w przedziale (5, 5√3] i rosnąca w przedziale [5√3, +∞), więc osiąga wartość najmniejszą dla wysokości h = 5√3.",
        "Obliczamy tę najmniejszą objętość: V(5√3) = (π / 3) · [25 · (5√3)³] / [(5√3)² − 25] = (π / 3) · (25 · 375√3) / 50 = (π / 3) · (375√3 / 2) = 125√3π / 2."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–4 pkt) — wymaga samodzielnej oceny poprawności pochodnej, uzasadnienia minimum w dziedzinie (5, +∞) oraz wyniku."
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
