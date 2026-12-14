(function (global) {
  'use strict';

  // Zweryfikowany arkusz (Język polski PP): pol-2023-f2023-podst-maj-cz2
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mpop-2023-p2-z18",
    "sheetId": "pol-2023-f2023-podst-maj-cz2",
    "taskNumber": "18",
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
        "prompt": "Człowiek – istota pełna sprzeczności.\n\nW pracy odwołaj się do:\n• wybranej lektury obowiązkowej – utworu epickiego albo dramatycznego\n• innego utworu literackiego – może to być również utwór poetycki\n• wybranych kontekstów."
      },
      {
        "label": "Temat 2.",
        "prompt": "Co sprawia, że człowiek staje się dla drugiego człowieka bohaterem?\n\nW pracy odwołaj się do:\n• wybranej lektury obowiązkowej – utworu epickiego albo dramatycznego\n• innego utworu literackiego – może to być również utwór poetycki\n• wybranych kontekstów."
      }
    ],
    "requirements": [
      "W wypracowaniu rozważ problem podany w temacie. Przedstaw również swoje zdanie i je uzasadnij.",
      "W rozważaniach przedstaw argumenty, odwołując się do utworów literackich oraz do wybranych kontekstów (np. historycznoliterackiego, literackiego, biograficznego, kulturowego, religijnego, mitologicznego, biblijnego, historycznego, filozoficznego, egzystencjalnego, politycznego, społecznego).",
      "Jednym z utworów literackich musi być lektura obowiązkowa, wybrana spośród lektur wymienionych na stronach 3 i 4 tego arkusza egzaminacyjnego.",
      "Twoja praca powinna liczyć co najmniej 300 wyrazów."
    ],
    "passageTitle": "Wykaz lektur obowiązkowych (str. 3–4 arkusza MPOP-P2-100-2305)",
    "passage": "Lista lektur obowiązkowych w roku szkolnym 2022/2023 i 2023/2024 (Arkusz 2 — wykaz CKE, str. 3–4):\n\nPOZIOM PODSTAWOWY:\n• Biblia (fragmenty Księgi Rodzaju, Księgi Hioba, Księgi Koheleta, Pieśni nad Pieśniami, Księgi Psalmów, Apokalipsy św. Jana)\n• Jan Parandowski, Mitologia, cz. I Grecja; Homer, Iliada (fragmenty); Sofokles, Antygona\n• Lament świętokrzyski (fragmenty); Legenda o św. Aleksym (fragmenty); Rozmowa Mistrza Polikarpa ze Śmiercią (fragmenty); Kwiatki świętego Franciszka z Asyżu (fragmenty); Pieśń o Rolandzie (fragmenty); Gall Anonim, Kronika polska (fragmenty)\n• Dante Alighieri, Boska Komedia (fragmenty); Jan Kochanowski, Odprawa posłów greckich; Piotr Skarga, Kazania sejmowe (fragmenty); Jan Chryzostom Pasek, Pamiętniki (fragmenty)\n• William Szekspir, Makbet; Molier, Skąpiec\n• Adam Mickiewicz, Konrad Wallenrod, Dziady cz. III; Juliusz Słowacki, Kordian\n• Bolesław Prus, Lalka; Eliza Orzeszkowa, Gloria victis; Henryk Sienkiewicz, Potop; Fiodor Dostojewski, Zbrodnia i kara\n• Stanisław Wyspiański, Wesele; Stefan Żeromski, Przedwiośnie\n• Tadeusz Borowski (Proszę państwa do gazu, Ludzie, którzy szli); Gustaw Herling-Grudziński, Inny świat; Hanna Krall, Zdążyć przed Panem Bogiem; Albert Camus, Dżuma; George Orwell, Rok 1984\n• Sławomir Mrożek, Tango; Marek Nowakowski (Raport o stanie wojennym – wybrane opowiadanie, Górą „Edek”); Jacek Dukaj, Katedra; Andrzej Stasiuk, Miejsce; Olga Tokarczuk, Profesor Andrews w Warszawie\nPonadto z zakresu szkoły podstawowej: Ignacy Krasicki (bajki), Adam Mickiewicz (Dziady cz. II, Pan Tadeusz), Juliusz Słowacki (Balladyna).\n\nINNE LEKTURY OBOWIĄZKOWE (zgodne z podstawą programową, do których również można się odwołać):\nWilliam Szekspir (Romeo i Julia), Ignacy Krasicki (wybrane satyry), Adam Mickiewicz (wybrane ballady, w tym Romantyczność), Bolesław Prus (Z legend dawnego Egiptu), Władysław Stanisław Reymont (Chłopi t. I – Jesień), Stefan Żeromski (Rozdzióbią nas kruki, wrony…), Witold Gombrowicz (Ferdydurke – fragmenty), Józef Mackiewicz (Droga donikąd – fragmenty), Antoni Libera (Madame), Ryszard Kapuściński (Podróże z Herodotem – fragmenty) oraz z SP: Aleksander Fredro (Zemsta).",
    "openLabel": "Wypracowanie maturalne (co najmniej 300 wyrazów)",
    "placeholder": "Rozpocznij od wskazania numeru wybranego tematu (np. Temat 1 lub Temat 2) i napisz spójną wypowiedź argumentacyjną...",
    "pdfPage": 5,
    "requiresPdfReference": false
  }
];

  const ANSWER_KEYS = {
  "mpop-2023-p2-z18": {
    "taskId": "mpop-2023-p2-z18",
    "officialAnswer": "Wypowiedź argumentacyjna (0–35 pkt): 1. Spełnienie formalnych warunków polecenia (0–1 pkt), 2. Kompetencje literackie i kulturowe (0–16 pkt), 3. Kompozycja: struktura 0–3, spójność 0–3, styl 0–1 (razem 0–7 pkt), 4. Język: zakres i poprawność 0–7, ortografia 0–2, interpunkcja 0–2 (razem 0–11 pkt).",
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MPOP-P2-100 (4 maja 2023, str. 2–25)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_polski/poziom_podstawowy/MPOP-P2-100-2305-zasady.pdf",
    "criteria": [
      "1. Spełnienie formalnych warunków polecenia (0–1 pkt): brak błędu kardynalnego, analityczne odwołanie do lektury obowiązkowej z arkusza, odniesienie do problemu tematu, forma wypowiedzi argumentacyjnej. Uwaga: 0 pkt w kryterium 1. oznacza 0 pkt za całe wypracowanie.",
      "2. Kompetencje literackie i kulturowe (0–16 pkt): funkcjonalność dwóch utworów literackich (lektura obowiązkowa + inny utwór literacki), bogata/zadowalająca argumentacja oraz funkcjonalne wykorzystanie co najmniej dwóch kontekstów (−1 pkt za każdy błąd rzeczowy).",
      "3. Kompozycja wypowiedzi (0–7 pkt): 3a. struktura i podział akapitowy (0–3 pkt), 3b. spójność wewnątrz- i międzyakapitowa (0–3 pkt), 3c. stosowność stylu (0–1 pkt).",
      "4. Język wypowiedzi (0–11 pkt): 4a. zakres i poprawność środków językowych (0–7 pkt), 4b. poprawność ortograficzna (0–2 pkt: maks. 1 błąd na 2 pkt), 4c. poprawność interpunkcyjna (0–2 pkt: maks. 8 błędów na 2 pkt).",
      "Próg długości (zasada CKE str. 2): praca licząca mniej niż 300 wyrazów jest oceniana wyłącznie w kryteriach 1. i 2. (0 pkt w kryteriach 3. i 4.)."
    ],
    "explanation": {
      "verificationStatus": "official_cke",
      "summary": "Uszczegółowienia CKE dla Tematu 1 i Tematu 2 (str. 7–9 zasad oceniania).",
      "steps": [
        "Temat 1 („Człowiek – istota pełna sprzeczności”): wymagane jest ukazanie co najmniej dwóch sprzeczności (np. w myślach, cechach charakteru, poglądach, między czynami a słowami) na poziomie jednostki lub zbiorowości oraz wyrażenie własnego stanowiska.",
        "Temat 2 („Co sprawia, że człowiek staje się dla drugiego człowieka bohaterem?”): utwór uznaje się za w pełni funkcjonalny, gdy praca wskazuje przykład bohaterstwa, określa relację (kto dla kogo staje się bohaterem) oraz nazywa czynnik sprawczy.",
        "W obu tematach należy odwołać się analitycznie (nie wyłącznie przez streszczenie lub zdanie informacyjne) do co najmniej jednej lektury obowiązkowej z wykazu arkusza, drugiego utworu literackiego oraz dwóch kontekstów (mogą należeć do jednej kategorii, np. oba historyczne)."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–35 pkt). Wersja przygotowana pod samodzielną ocenę według kryteriów CKE (bez automatycznego oceniania AI na tym etapie)."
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
