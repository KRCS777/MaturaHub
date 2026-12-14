(function (global) {
  'use strict';

  // Zweryfikowany arkusz (Język polski PP): pol-2025-f2023-podst-maj-cz2
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mpop-2025-p2-z15",
    "sheetId": "pol-2025-f2023-podst-maj-cz2",
    "taskNumber": "15",
    "orderIndex": 1,
    "type": "open",
    "maxPoints": 35,
    "minWords": 300,
    "showWordCount": true,
    "evaluationSchema": "polish_essay_cke_2023",
    "prompt": "Wybierz jeden z poniższych tematów i napisz wypracowanie.",
    "essayTopics": [
      {
        "label": "Temat 1.",
        "prompt": "Źródło nadziei w czasach trudnych dla człowieka.\n\nW pracy odwołaj się do:\n• lektury obowiązkowej – wybranej spośród lektur wymienionych na stronach 3 i 4 tego arkusza egzaminacyjnego\n• innego utworu literackiego – może to być również utwór poetycki\n• wybranych kontekstów."
      },
      {
        "label": "Temat 2.",
        "prompt": "Jak błędna ocena sytuacji wpływa na życie człowieka?\n\nW pracy odwołaj się do:\n• lektury obowiązkowej – wybranej spośród lektur wymienionych na stronach 3 i 4 tego arkusza egzaminacyjnego\n• innego utworu literackiego – może to być również utwór poetycki\n• wybranych kontekstów."
      }
    ],
    "requirements": [
      "W wypracowaniu rozważ problem podany w temacie. Przedstaw również swoje zdanie i je uzasadnij.",
      "W rozważaniach przedstaw argumenty, odwołując się do utworów literackich oraz do wybranych kontekstów (np. historycznoliterackiego, literackiego, biograficznego, kulturowego, mitologicznego, biblijnego, religijnego, historycznego, filozoficznego, egzystencjalnego, politycznego, społecznego).",
      "Jednym z utworów literackich musi być lektura obowiązkowa, wybrana spośród lektur wymienionych na stronach 3 i 4 tego arkusza egzaminacyjnego.",
      "Twoja praca powinna liczyć co najmniej 300 wyrazów."
    ],
    "passageTitle": "Wykaz lektur obowiązkowych (str. 3–4 arkusza MPOP-P2-100-2505)",
    "passage": "Lista lektur obowiązkowych (zgodna z podstawą programową z 2024 r.), do których można się odwołać w wypracowaniu (Arkusz 2 — wykaz CKE, str. 3–4):\n\nZAKRES PODSTAWOWY:\n• Biblia, w tym fragmenty Księgi Rodzaju, Księgi Hioba, Księgi Koheleta, Pieśni nad Pieśniami, Księgi Psalmów, Apokalipsy św. Jana\n• Jan Parandowski, Mitologia, cz. I Grecja\n• Homer, Iliada (fragmenty)\n• Sofokles, Antygona\n• Lament świętokrzyski (fragmenty)\n• Rozmowa Mistrza Polikarpa ze Śmiercią (fragmenty)\n• Pieśń o Rolandzie (fragmenty)\n• William Szekspir, Makbet\n• Molier, Skąpiec\n• Ignacy Krasicki, wybrana satyra\n• Adam Mickiewicz, wybrane ballady, w tym Romantyczność, Dziady cz. III\n• Bolesław Prus, Lalka\n• Henryk Sienkiewicz, Potop (fragmenty)\n• Fiodor Dostojewski, Zbrodnia i kara\n• Stanisław Wyspiański, Wesele\n• Władysław Stanisław Reymont, Chłopi (fragmenty)\n• Stefan Żeromski, Przedwiośnie\n• Witold Gombrowicz, Ferdydurke (fragmenty)\n• Tadeusz Borowski, Proszę państwa do gazu\n• Gustaw Herling-Grudziński, Inny świat (fragmenty)\n• Hanna Krall, Zdążyć przed Panem Bogiem\n• Albert Camus, Dżuma\n• George Orwell, Rok 1984\n• Sławomir Mrożek, Tango\n• Marek Nowakowski, Górą „Edek” (z tomu Prawo prerii)\n• Andrzej Stasiuk, Miejsce (z tomu Opowieści galicyjskie)\n• Olga Tokarczuk, Profesor Andrews w Warszawie (z tomu Gra na wielu bębenkach)\n• Ryszard Kapuściński, Podróże z Herodotem (fragmenty)\nPonadto z zakresu szkoły podstawowej:\n• Ignacy Krasicki, bajki\n• Adam Mickiewicz, Dziady cz. II, Pan Tadeusz (księgi: I, II, IV, X, XI, XII)\n• Aleksander Fredro, Zemsta\n• Juliusz Słowacki, Balladyna\n\nZAKRES ROZSZERZONY:\n• Homer, Odyseja (fragmenty)\n• Dante Alighieri, Boska Komedia (fragmenty)\n• Jan Kochanowski, Treny (jako cykl poetycki)\n• William Szekspir, Hamlet\n• Juliusz Słowacki, Kordian\n• realistyczna lub naturalistyczna powieść europejska (Honoré de Balzac, Ojciec Goriot lub Charles Dickens, Klub Pickwicka, lub Mikołaj Gogol, Martwe dusze, lub Gustaw Flaubert, Pani Bovary)\n• Franz Kafka, Proces (fragmenty)\n• Michaił Bułhakow, Mistrz i Małgorzata\n• Stanisław Ignacy Witkiewicz, Szewcy\n• Bruno Schulz, wybrane opowiadania z tomu Sklepy cynamonowe\n• Tadeusz Konwicki, Mała Apokalipsa\n• Janusz Głowacki, Antygona w Nowym Jorku\n• Sławomir Mrożek, wybrane opowiadanie\n• wybrany esej Gustawa Herlinga-Grudzińskiego, Zbigniewa Herberta\n\nINNE LEKTURY OBOWIĄZKOWE (zgodne z podstawą programową z 2018 r.), do których również można się odwołać w wypracowaniu:\n\nZakres podstawowy:\n• Legenda o św. Aleksym (fragmenty)\n• Kwiatki świętego Franciszka z Asyżu (fragmenty)\n• Gall Anonim, Kronika polska (fragmenty)\n• Jan Kochanowski, Odprawa posłów greckich\n• Piotr Skarga, Kazania sejmowe (fragmenty)\n• Jan Chryzostom Pasek, Pamiętniki (fragmenty)\n• William Szekspir, Romeo i Julia\n• Adam Mickiewicz, Konrad Wallenrod\n• Zygmunt Krasiński, Nie-Boska Komedia\n• Bolesław Prus, Z legend dawnego Egiptu\n• Eliza Orzeszkowa, Gloria victis\n• Stefan Żeromski, Rozdzióbią nas kruki, wrony…\n• Tadeusz Borowski, Ludzie, którzy szli\n• Józef Mackiewicz, Droga donikąd (fragmenty)\n• Marek Nowakowski, Raport o stanie wojennym (wybrane opowiadanie)\n• Jacek Dukaj, Katedra (z tomu W kraju niewiernych)\n• Antoni Libera, Madame\nPonadto z zakresu szkoły podstawowej:\n• Adam Mickiewicz, Pan Tadeusz\n\nZakres rozszerzony:\n• Arystoteles, Poetyka, Retoryka (fragmenty)\n• Platon, Państwo (fragmenty)\n• Arystofanes, Chmury\n• Wergiliusz, Eneida (fragmenty)\n• św. Augustyn, Wyznania (fragmenty)\n• św. Tomasz z Akwinu, Summa teologiczna (fragmenty)\n• François Rabelais, Gargantua i Pantagruel (fragmenty)\n• Michel de Montaigne, Próby (fragmenty)\n• Juliusz Słowacki, Lilla Weneda\n• Stanisław Wyspiański, Noc listopadowa\n• Jorge Luis Borges, wybrane opowiadanie",
    "openLabel": "Wypracowanie maturalne (co najmniej 300 wyrazów)",
    "placeholder": "Rozpocznij od wskazania numeru wybranego tematu (np. Temat 1 lub Temat 2) i napisz spójną wypowiedź argumentacyjną...",
    "pdfPage": 5,
    "requiresPdfReference": false
  }
];

  const ANSWER_KEYS = {
  "mpop-2025-p2-z15": {
    "taskId": "mpop-2025-p2-z15",
    "officialAnswer": "Wypowiedź argumentacyjna (0–35 pkt): 1. Spełnienie formalnych warunków polecenia (0–1 pkt), 2. Kompetencje literackie i kulturowe (0–16 pkt), 3. Kompozycja: struktura 0–3, spójność 0–3, styl 0–1 (razem 0–7 pkt), 4. Język: zakres i poprawność 0–7, ortografia 0–2, interpunkcja 0–2 (razem 0–11 pkt).",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MPOP-P2-100 (5 maja 2025, str. 2–25)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MPOP-P2-100-2505-zasady.pdf",
    "criteria": [
      "1. Spełnienie formalnych warunków polecenia (SFWP, 0–1 pkt): brak błędu kardynalnego (także gdy lektura obowiązkowa przywołana jako kontekst; w przypadku lektur obowiązkowych błąd kardynalny dotyczy wyłącznie lektur do omówienia w całości, nie we fragmentach), analityczne odwołanie do lektury obowiązkowej ze str. 3–4 arkusza, praca przynajmniej częściowo dotyczy problemu wskazanego w poleceniu i przynajmniej częściowo jest wypowiedzią argumentacyjną (nie jest napisana w formie planu albo w punktach). Uwaga: 0 pkt w kryterium 1. oznacza 0 pkt we wszystkich pozostałych kryteriach.",
      "2. Kompetencje literackie i kulturowe (KLiK, 0–16 pkt): funkcjonalność dwóch utworów (lektury obowiązkowej oraz innego utworu literackiego) – 13–16 pkt (dwa utwory w pełni funkcjonalnie), 9–12 pkt (jeden w pełni, drugi częściowo), 5–8 pkt (oba częściowo ALBO tylko jeden w pełni i drugi niefunkcjonalnie), 1–4 pkt (tylko jeden częściowo), 0 pkt (żaden przynajmniej w części funkcjonalnie); poziom argumentacji (bogata/trafna/zadowalająca/powierzchowna), erudycja oraz funkcjonalne wykorzystanie co najmniej dwóch kontekstów; −1 pkt za każdy błąd rzeczowy (od 0 do 16, bez punktów ujemnych; 0 pkt końcowych w KLiK oznacza 0 pkt w kryteriach 3. i 4.).",
      "3. Kompozycja wypowiedzi (0–7 pkt): 3a. struktura wypowiedzi (0–3 pkt: organizacja treściowa problemowa vs próba/częściowo problemowa/wyłącznie formalna vs niezorganizowana oraz podział wypowiedzi w skali ogólnej – wstęp, część zasadnicza, zakończenie – i w zakresie struktury akapitów), 3b. spójność wypowiedzi (0–3 pkt: 0–2 zaburzeń = 3 pkt, 3–5 = 2 pkt, 6–8 lub wstęp/zakończenie niespójne z jedną częścią = 1 pkt, 9+ lub wstęp/zakończenie niespójne z obiema pozostałymi częściami = 0 pkt), 3c. styl wypowiedzi (0–1 pkt: w całości lub w przeważającej części – orientacyjnie 2/3 pracy – stosowny do odmiany pisanej i sytuacji komunikacyjnej, jednorodny albo funkcjonalnie niejednorodny).",
      "4. Język wypowiedzi (0–11 pkt): 4a. zakres i poprawność środków językowych (0–7 pkt: szeroki/zadowalający/wąski zakres przy ≤5 błędach daje 7/6/5 pkt; kolejne progi błędów językowych: 6–8, 9–11, 12–14, 15–17, 18–21, 22–25, 26+), 4b. poprawność ortograficzna (0–2 pkt: 0–1 błędów = 2 pkt, 2–4 = 1 pkt, 5+ = 0 pkt; z dostosowaniem dla dysleksji/dysortografii/dysgrafii: 0–4 / 5–8 / 9+), 4c. poprawność interpunkcyjna (0–2 pkt: 0–8 błędów = 2 pkt, 9–16 = 1 pkt, 17+ = 0 pkt; z dostosowaniem: 0–15 / 16–30 / 31+).",
      "Próg długości, brak rozwinięcia i niesamodzielność (zasady CKE str. 2): wypowiedź zawierająca mniej niż 300 wyrazów jest oceniana wyłącznie w kryteriach 1. i 2. (0 pkt w kryteriach 3. i 4.). Wypowiedź w całości nieczytelna, bez rozwinięcia (np. tylko wstęp) lub z fragmentami przepisanymi z cz. 1./2. arkusza bez interpretacji/komentarza otrzymuje 0 pkt; praca niesamodzielna (z innego źródła/od innego zdającego) skutkuje unieważnieniem egzaminu."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Uszczegółowienia CKE dla Tematu 1 i Tematu 2 oraz zasady ogólne (str. 2–3 i 7–25 zasad oceniania).",
      "steps": [
        "Temat 1 („Źródło nadziei w czasach trudnych dla człowieka.”): „źródło” oznacza przyczynę/inspirację (coś lub ktoś); „nadzieja” – oczekiwanie/życzenie, że spełni się coś pożądanego; „czasy trudne” – okres, gdy dzieje się coś nieprzyjemnego, niełatwego, dramatycznego, wymagającego wysiłku, rozumiany w wymiarze jednostkowym/zbiorowym (np. dzieciństwo, młodość, dorosłość, starość, czas podróży, czas bycia z kimś w relacji) albo historycznym (np. epoka, wydarzenie); „człowiek” – każda postać literacka (w przypadku kontekstów również np. filmowa), w tym postacie niebędące ludźmi, jednostka ALBO zbiorowość (grupa ludzi) / bohater zbiorowy / ludzkość (wymiar uniwersalny). Wypracowanie przynajmniej częściowo dotyczy problemu, gdy zdający: a) omówił nadzieję w czasach trudnych dla człowieka ORAZ b) praca zawiera opinię albo uzasadnienie. Utwór jest wykorzystany w pełni funkcjonalnie, gdy argumentacja: a) omawia źródło nadziei dla człowieka ORAZ b) określa czasy trudne dla człowieka (częściowo funkcjonalnie – a) nadzieję w czasach trudnych dla człowieka ALBO b) źródło nadziei dla człowieka).",
        "Temat 2 („Jak błędna ocena sytuacji wpływa na życie człowieka?”): „sytuacja” to wydarzenie, warunki/okoliczności, stan rzeczy; „błędna ocena sytuacji” – niewłaściwy osąd dotyczący rzeczywistości, fałszywe przekonanie; „wpływać” oznacza np. powodować nabranie określonych cech, wpływać na kogoś, czyjeś zachowanie, postawę, sposób pojmowania czegoś lub zmieniać je; „jak wpływa” obejmuje efekt wpływania oraz sposób/proces wpływania; „człowiek/osoba” – każda postać literacka (w przypadku kontekstów również np. filmowa), w tym postacie niebędące ludźmi, jednostka ALBO zbiorowość (grupa ludzi) / bohater zbiorowy / ludzkość (wymiar uniwersalny). Wypracowanie przynajmniej częściowo dotyczy problemu, gdy zdający: a) odniósł się do błędnej oceny sytuacji ORAZ b) praca zawiera opinię albo uzasadnienie. Utwór jest wykorzystany w pełni funkcjonalnie, gdy argumentacja omawia: a) błędną ocenę sytuacji ORAZ b) wpływ błędnej oceny sytuacji na życie człowieka (częściowo funkcjonalnie – a) błędną ocenę sytuacji ALBO b) wpływ błędnej oceny sytuacji na życie człowieka).",
        "Wymagania tekstowe i kontekstowe (str. 2–3, 18–21): wypracowanie można zrealizować w dowolnej formie wypowiedzi argumentacyjnej (np. rozprawka, szkic krytyczny, przemówienie, list otwarty, artykuł, esej); do pełnej realizacji polecenia wystarczy przywołanie dwóch argumentów (samo streszczenie nie stanowi argumentu). Wymagane jest analityczne (nie wyłącznie informacyjne) odwołanie do dowolnej lektury obowiązkowej ze str. 3–4 arkusza, innego utworu literackiego oraz dwóch kontekstów (mogą należeć do tej samej kategorii). Za utwór literacki nie uznaje się komiksu, powieści obrazkowej, mangi, scenariusza filmowego ani gry komputerowej (mogą stanowić kontekst); utworów literackich i tekstów piosenek obcojęzycznych nieprzetłumaczonych na język polski nie traktuje się ani jako utworów literackich, ani jako kontekstów. Każda księga biblijna uznawana jest za lekturę obowiązkową (błąd rzeczowy w Biblii nie jest błędem kardynalnym); zbiory mitów inne niż „Mitologia” Jana Parandowskiego mogą stanowić kontekst, ale nie lekturę obowiązkową.",
        "Zasady oceny języka i zapisu (str. 3, 25): do sumy wyrazów wlicza się wszystkie wyrazy, w tym tytuły i śródtytuły (liczbę wyrażoną cyframi traktuje się jako jeden wyraz; wyraz napisany rozdzielnie zamiast łącznie liczy się jako dwa wyrazy). Nie są błędami językowymi powtórzenia wyrazów z tematu: „człowiek”, „nadzieja”, „czasy trudne”, „błędna ocena”, „wpływać”. Dopuszczalne są różne wersje pisowni m.in. tytułów: „Rozmowa Mistrza Polikarpa ze Śmiercią” / „Rozmowa mistrza Polikarpa ze Śmiercią” / „Dialog Mistrza Polikarpa ze Śmiercią” / „Dialog mistrza Polikarpa ze Śmiercią”, „Boska Komedia” / „Boska komedia”, „Nie-Boska Komedia” / „Nie-Boska komedia”, „Mała Apokalipsa” / „Mała apokalipsa”, „Rozdzióbią nas kruki, wrony…” / „Rozdziobią nas kruki, wrony…”, „Inny świat” / „Inny Świat”, „Rok 1984” / „1984”, „Górą „Edek” ” / „Górą Edek” (przy konsekwentnym stosowaniu wybranej wersji). Pominięcie cudzysłowu w zapisie tytułu utworu literackiego jest błędem interpunkcyjnym (konsekwentnie powtórzony przy tym samym tytule liczy się raz)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–35 pkt): 1. SFWP (0–1 pkt) + 2. KLiK (0–16 pkt) + 3. Kompozycja (0–7 pkt: 3a 0–3, 3b 0–3, 3c 0–1) + 4. Język (0–11 pkt: 4a 0–7, 4b 0–2, 4c 0–2)."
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
