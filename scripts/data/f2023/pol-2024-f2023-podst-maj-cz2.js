(function (global) {
  'use strict';

  // Zweryfikowany arkusz (Język polski PP): pol-2024-f2023-podst-maj-cz2
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mpop-2024-p2-z17",
    "sheetId": "pol-2024-f2023-podst-maj-cz2",
    "taskNumber": "17",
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
        "prompt": "Bunt i jego konsekwencje dla człowieka.\n\nW pracy odwołaj się do:\n• lektury obowiązkowej – wybranej spośród lektur wymienionych na stronach 3 i 4 tego arkusza egzaminacyjnego\n• innego utworu literackiego – może to być również utwór poetycki\n• wybranych kontekstów."
      },
      {
        "label": "Temat 2.",
        "prompt": "Jak relacja z drugą osobą kształtuje człowieka?\n\nW pracy odwołaj się do:\n• lektury obowiązkowej – wybranej spośród lektur wymienionych na stronach 3 i 4 tego arkusza egzaminacyjnego\n• innego utworu literackiego – może to być również utwór poetycki\n• wybranych kontekstów."
      }
    ],
    "requirements": [
      "W wypracowaniu rozważ problem podany w temacie. Przedstaw również swoje zdanie i je uzasadnij.",
      "W rozważaniach przedstaw argumenty, odwołując się do utworów literackich oraz do wybranych kontekstów (np. historycznoliterackiego, literackiego, biograficznego, kulturowego, mitologicznego, biblijnego, religijnego, historycznego, filozoficznego, egzystencjalnego, politycznego, społecznego).",
      "Jednym z utworów literackich musi być lektura obowiązkowa, wybrana spośród lektur wymienionych na stronach 3 i 4 tego arkusza egzaminacyjnego.",
      "Twoja praca powinna liczyć co najmniej 300 wyrazów."
    ],
    "passageTitle": "Wykaz lektur obowiązkowych (str. 3–4 arkusza MPOP-P2-100-2405)",
    "passage": "Lista lektur obowiązkowych w roku szkolnym 2023/2024 (zgodna z wymaganiami egzaminacyjnymi — Arkusz 2, str. 3–4):\n\nPOZIOM PODSTAWOWY:\n• Biblia, w tym fragmenty Księgi Rodzaju, Księgi Hioba, Księgi Koheleta, Pieśni nad Pieśniami, Księgi Psalmów, Apokalipsy św. Jana\n• Jan Parandowski, Mitologia, cz. I Grecja; Homer, Iliada (fragmenty); Sofokles, Antygona\n• Lament świętokrzyski (fragmenty); Legenda o św. Aleksym (fragmenty); Rozmowa Mistrza Polikarpa ze Śmiercią (fragmenty); Kwiatki świętego Franciszka z Asyżu (fragmenty); Pieśń o Rolandzie (fragmenty); Gall Anonim, Kronika polska (fragmenty)\n• Dante Alighieri, Boska Komedia (fragmenty); Jan Kochanowski, Odprawa posłów greckich; Piotr Skarga, Kazania sejmowe (fragmenty); Jan Chryzostom Pasek, Pamiętniki (fragmenty)\n• William Szekspir, Makbet; Molier, Skąpiec\n• Adam Mickiewicz, Konrad Wallenrod, Dziady cz. III; Juliusz Słowacki, Kordian\n• Bolesław Prus, Lalka; Eliza Orzeszkowa, Gloria victis; Henryk Sienkiewicz, Potop; Fiodor Dostojewski, Zbrodnia i kara\n• Stanisław Wyspiański, Wesele; Stefan Żeromski, Przedwiośnie\n• Tadeusz Borowski, opowiadania: Proszę państwa do gazu, Ludzie, którzy szli; Gustaw Herling-Grudziński, Inny świat; Hanna Krall, Zdążyć przed Panem Bogiem; Albert Camus, Dżuma; George Orwell, Rok 1984\n• Sławomir Mrożek, Tango; Marek Nowakowski, Raport o stanie wojennym (wybrane opowiadanie), Górą „Edek” (z tomu Prawo prerii); Jacek Dukaj, Katedra (z tomu W kraju niewiernych); Andrzej Stasiuk, Miejsce (z tomu Opowieści galicyjskie); Olga Tokarczuk, Profesor Andrews w Warszawie (z tomu Gra na wielu bębenkach)\nPonadto z zakresu szkoły podstawowej: Ignacy Krasicki, bajki; Adam Mickiewicz, Dziady cz. II, Pan Tadeusz; Juliusz Słowacki, Balladyna.\n\nPOZIOM ROZSZERZONY:\n• Homer, Odyseja (fragmenty); Arystoteles, Poetyka, Retoryka (fragmenty); Platon, Państwo (fragmenty); św. Augustyn, Wyznania (fragmenty); św. Tomasz z Akwinu, Summa teologiczna (fragmenty); Michel de Montaigne, Próby (fragmenty)\n• William Szekspir, Hamlet; Juliusz Słowacki, Lilla Weneda; Zygmunt Krasiński, Nie-Boska Komedia; realistyczna lub naturalistyczna powieść europejska (Honoré de Balzac, Ojciec Goriot lub Charles Dickens, Klub Pickwicka, lub Mikołaj Gogol, Martwe dusze, lub Gustaw Flaubert, Pani Bovary)\n• Stanisław Wyspiański, Noc listopadowa; Franz Kafka, Proces (fragmenty); Michaił Bułhakow, Mistrz i Małgorzata; Stanisław Ignacy Witkiewicz, Szewcy; Bruno Schulz, wybrane opowiadania z tomu Sklepy cynamonowe; Tadeusz Konwicki, Mała Apokalipsa; Sławomir Mrożek, wybrane opowiadania.\n\nINNE LEKTURY OBOWIĄZKOWE (zgodne z podstawą programową), DO KTÓRYCH RÓWNIEŻ MOŻNA SIĘ ODWOŁAĆ:\nPoziom podstawowy: William Szekspir, Romeo i Julia; Ignacy Krasicki, wybrane satyry; Adam Mickiewicz, wybrane ballady, w tym Romantyczność; Bolesław Prus, Z legend dawnego Egiptu; Władysław Stanisław Reymont, Chłopi (tom I – Jesień); Stefan Żeromski, Rozdzióbią nas kruki, wrony…; Witold Gombrowicz, Ferdydurke (fragmenty); Józef Mackiewicz, Droga donikąd (fragmenty); Antoni Libera, Madame; Ryszard Kapuściński, Podróże z Herodotem (fragmenty).\nPonadto z zakresu szkoły podstawowej: Aleksander Fredro, Zemsta.\nPoziom rozszerzony: Arystofanes, Chmury; Wergiliusz, Eneida (fragmenty); François Rabelais, Gargantua i Pantagruel (fragmenty); Jan Kochanowski, Treny (wyłącznie jako cykl poetycki); Jorge Luis Borges, wybrane opowiadanie; Janusz Głowacki, Antygona w Nowym Jorku.",
    "openLabel": "Wypracowanie maturalne (co najmniej 300 wyrazów)",
    "placeholder": "Rozpocznij od wskazania numeru wybranego tematu (np. Temat 1 lub Temat 2) i napisz spójną wypowiedź argumentacyjną...",
    "pdfPage": 5,
    "requiresPdfReference": false
  }
];

  const ANSWER_KEYS = {
  "mpop-2024-p2-z17": {
    "taskId": "mpop-2024-p2-z17",
    "officialAnswer": "Wypowiedź argumentacyjna (0–35 pkt): 1. Spełnienie formalnych warunków polecenia (0–1 pkt), 2. Kompetencje literackie i kulturowe (0–16 pkt), 3. Kompozycja: struktura 0–3, spójność 0–3, styl 0–1 (razem 0–7 pkt), 4. Język: zakres i poprawność 0–7, ortografia 0–2, interpunkcja 0–2 (razem 0–11 pkt).",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MPOP-P2-100 (7 maja 2024, str. 2–25)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_polski/poziom_podstawowy/MPOP-P2-100-2405-zasady.pdf",
    "criteria": [
      "1. Spełnienie formalnych warunków polecenia (SFWP, 0–1 pkt): brak błędu kardynalnego (także gdy lektura obowiązkowa użyta jako kontekst), odwołanie analityczne do lektury obowiązkowej ze str. 3–4 arkusza, praca przynajmniej częściowo dotyczy problemu tematu i jest wypowiedzią argumentacyjną (nie jest planem ani w punktach). Uwaga: 0 pkt w kryterium 1. oznacza 0 pkt w pozostałych kryteriach.",
      "2. Kompetencje literackie i kulturowe (KLiK, 0–16 pkt): funkcjonalność dwóch utworów (lektury obowiązkowej oraz innego utworu literackiego) – 13–16 pkt (oba w pełni funkcjonalnie), 9–12 pkt (jeden w pełni, drugi częściowo), 5–8 pkt (oba częściowo ALBO jeden w pełni i drugi niefunkcjonalnie), 1–4 pkt (tylko jeden częściowo), 0 pkt (żaden przynajmniej częściowo); bogata/zadowalająca/powierzchowna argumentacja oraz funkcjonalność dwóch kontekstów; −1 pkt za każdy błąd rzeczowy (0 pkt końcowych w KLiK oznacza 0 pkt w kryteriach 3. i 4.).",
      "3. Kompozycja wypowiedzi (0–7 pkt): 3a. struktura wypowiedzi (0–3 pkt: organizacja problemowa vs formalna oraz podział na wstęp, część zasadniczą, zakończenie i akapity), 3b. spójność wypowiedzi (0–3 pkt: 0–2 zaburzeń = 3 pkt, 3–5 = 2 pkt, 6–8 lub niespójny wstęp/zakończenie = 1 pkt, 9+ lub oba niespójne = 0 pkt), 3c. styl wypowiedzi (0–1 pkt: stosowny do odmiany pisanej i sytuacji komunikacyjnej).",
      "4. Język wypowiedzi (0–11 pkt): 4a. zakres i poprawność środków językowych (0–7 pkt: szeroki/zadowalający/wąski zakres przy ≤5 błędach daje 7/6/5 pkt; kolejne progi błędów 6–8, 9–11, 12–14, 15–17, 18–21, 22–25, 26+), 4b. poprawność ortograficzna (0–2 pkt: 0–1 błędów = 2 pkt, 2–4 = 1 pkt, 5+ = 0 pkt; z dostosowaniem: 0–4 / 5–8 / 9+), 4c. poprawność interpunkcyjna (0–2 pkt: 0–8 błędów = 2 pkt, 9–16 = 1 pkt, 17+ = 0 pkt; z dostosowaniem: 0–15 / 16–30 / 31+).",
      "Próg długości i niesamodzielność (zasady CKE str. 2): wypowiedź zawierająca mniej niż 300 wyrazów jest oceniana wyłącznie w kryteriach 1. i 2. (0 pkt w kryteriach 3. i 4.). Brak rozwinięcia lub przepisanie fragmentów z cz. 1./2. bez komentarza daje 0 pkt."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Uszczegółowienia CKE dla Tematu 1 i Tematu 2 oraz zasady ogólne (str. 2–3 i 7–15 zasad oceniania).",
      "steps": [
        "Temat 1 („Bunt i jego konsekwencje dla człowieka.”): „bunt” oznacza sprzeciw, protest, opór jednostki lub zbiorowości (np. czynny, bierny) albo namawianie do niego; „konsekwencja” to następstwo/rezultat/skutek (społeczny, psychologiczny, moralny, polityczny, ekonomiczny); „człowiek” to każda postać literacka (także niebędąca człowiekiem, a w kontekście również np. filmowa) – jednostka albo zbiorowość/ludzkość. Temat można zrealizować m.in. z perspektywy buntownika, osoby, przeciwko której się zbuntowano, lub otoczenia. Utwór jest w pełni funkcjonalny, gdy argumentacja przedstawia bunt ORAZ omawia jego konsekwencje (częściowo funkcjonalny – bunt ALBO konsekwencje); praca przynajmniej częściowo dotyczy problemu, gdy omawia bunt ALBO konsekwencje ORAZ zawiera opinię albo uzasadnienie.",
        "Temat 2 („Jak relacja z drugą osobą kształtuje człowieka?”): „relacja” to związek lub zależność między ludźmi (np. ukochanymi, przyjaciółmi, członkami rodziny lub społeczności), grupami społecznymi albo osobą a grupą; „człowiek/osoba” to każda postać literacka (w tym niebędąca człowiekiem) – jednostka albo zbiorowość; „kształtować” oznacza powodować nabranie określonych cech, wpływać na kogoś lub zmieniać go (zachowanie, postawę, sposób pojmowania), a „jak kształtuje” obejmuje efekt lub sposób/proces kształtowania (wzajemnie albo jednostronnie). Utwór jest w pełni funkcjonalny, gdy argumentacja omawia relację z drugą osobą ORAZ kształtowanie człowieka (częściowo – relację ALBO kształtowanie); praca przynajmniej częściowo dotyczy problemu, gdy omawia relację ALBO kształtowanie ORAZ zawiera opinię albo uzasadnienie.",
        "Wymagania tekstowe i kontekstowe (str. 2–3, 18–21): wypracowanie wymaga formy argumentacyjnej (do pełnej realizacji polecenia wystarczą dwa argumenty; samo streszczenie nie jest argumentem) oraz analitycznego (nie wyłącznie informacyjnego) odwołania do dowolnej lektury obowiązkowej ze str. 3–4 arkusza i drugiego utworu literackiego (za utwór literacki nie uznaje się komiksu, powieści obrazkowej, mangi, scenariusza filmowego ani gry komputerowej – mogą być kontekstem), a także dwóch kontekstów (mogą należeć do jednej kategorii). Każda księga biblijna liczy się jako lektura obowiązkowa (błąd rzeczowy w Biblii nie jest błędem kardynalnym).",
        "Zasady oceny języka i zapisu (str. 3): do liczby wyrazów wlicza się tytuły i śródtytuły; nie są błędami językowymi powtórzenia słów z tematu („bunt”, „konsekwencje”, „relacje”, „kształtowanie”); pominięcie cudzysłowu w tytule utworu jest błędem interpunkcyjnym (konsekwentnie powtórzony błąd przy tym samym tytule liczy się raz)."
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
