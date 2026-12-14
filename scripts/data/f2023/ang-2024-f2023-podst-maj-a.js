(function (global) {
  'use strict';

  // Zweryfikowany arkusz (Język angielski): ang-2024-f2023-podst-maj-a
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mjap-2024-p0a-z1-1",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "1.1",
    "orderIndex": 1,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie rozmowę z kobietą prowadzącą taksówkę. Zaznacz, czy zdanie 1.1 jest zgodne z treścią nagrania (T – True), czy nie (F – False).",
    "requiresPdfReference": false,
    "mathExpression": "Stella advised her friend to take an exam to become a taxi driver.",
    "options": [
      {
        "key": "T",
        "label": "True (zgodne z nagraniem)"
      },
      {
        "key": "F",
        "label": "False (niezgodne z nagraniem)"
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 1 · Rozmowa z kobietą prowadzącą taksówkę (odtwórz część dla Zadania 1)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2024-p0a-z1-2",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "1.2",
    "orderIndex": 2,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie rozmowę z kobietą prowadzącą taksówkę. Zaznacz, czy zdanie 1.2 jest zgodne z treścią nagrania (T – True), czy nie (F – False).",
    "requiresPdfReference": false,
    "mathExpression": "Stella had problems with passing ‘The Knowledge’ exam.",
    "options": [
      {
        "key": "T",
        "label": "True (zgodne z nagraniem)"
      },
      {
        "key": "F",
        "label": "False (niezgodne z nagraniem)"
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 1 · Rozmowa z kobietą prowadzącą taksówkę (odtwórz część dla Zadania 1)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2024-p0a-z1-3",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "1.3",
    "orderIndex": 3,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie rozmowę z kobietą prowadzącą taksówkę. Zaznacz, czy zdanie 1.3 jest zgodne z treścią nagrania (T – True), czy nie (F – False).",
    "requiresPdfReference": false,
    "mathExpression": "Stella doesn’t mind working at night.",
    "options": [
      {
        "key": "T",
        "label": "True (zgodne z nagraniem)"
      },
      {
        "key": "F",
        "label": "False (niezgodne z nagraniem)"
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 1 · Rozmowa z kobietą prowadzącą taksówkę (odtwórz część dla Zadania 1)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2024-p0a-z1-4",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "1.4",
    "orderIndex": 4,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie rozmowę z kobietą prowadzącą taksówkę. Zaznacz, czy zdanie 1.4 jest zgodne z treścią nagrania (T – True), czy nie (F – False).",
    "requiresPdfReference": false,
    "mathExpression": "Stella is satisfied with the money she earns.",
    "options": [
      {
        "key": "T",
        "label": "True (zgodne z nagraniem)"
      },
      {
        "key": "F",
        "label": "False (niezgodne z nagraniem)"
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 1 · Rozmowa z kobietą prowadzącą taksówkę (odtwórz część dla Zadania 1)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2024-p0a-z1-5",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "1.5",
    "orderIndex": 5,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie rozmowę z kobietą prowadzącą taksówkę. Zaznacz, czy zdanie 1.5 jest zgodne z treścią nagrania (T – True), czy nie (F – False).",
    "requiresPdfReference": false,
    "mathExpression": "Stella enjoys talking to her passengers.",
    "options": [
      {
        "key": "T",
        "label": "True (zgodne z nagraniem)"
      },
      {
        "key": "F",
        "label": "False (niezgodne z nagraniem)"
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 1 · Rozmowa z kobietą prowadzącą taksówkę (odtwórz część dla Zadania 1)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2024-p0a-z2-1",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "2.1",
    "orderIndex": 6,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie pięć wypowiedzi na temat butelek. Do wypowiedzi 2.1 dopasuj właściwe zdanie (A–F). Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.",
    "requiresPdfReference": false,
    "mathExpression": "Wypowiedź 2.1 — The speaker...",
    "options": [
      {
        "key": "A",
        "label": "invites listeners to take part in a weekend workshop."
      },
      {
        "key": "B",
        "label": "recommends a change in how glass is recycled."
      },
      {
        "key": "C",
        "label": "encourages listeners to buy a certain product."
      },
      {
        "key": "D",
        "label": "talks about an idea which wasn’t successful."
      },
      {
        "key": "E",
        "label": "is pleased with the results of a competition."
      },
      {
        "key": "F",
        "label": "is giving visitors a tour of a place."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 2 · Pięć wypowiedzi na temat butelek (odtwórz część dla Zadania 2)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2024-p0a-z2-2",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "2.2",
    "orderIndex": 7,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie pięć wypowiedzi na temat butelek. Do wypowiedzi 2.2 dopasuj właściwe zdanie (A–F). Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.",
    "requiresPdfReference": false,
    "mathExpression": "Wypowiedź 2.2 — The speaker...",
    "options": [
      {
        "key": "A",
        "label": "invites listeners to take part in a weekend workshop."
      },
      {
        "key": "B",
        "label": "recommends a change in how glass is recycled."
      },
      {
        "key": "C",
        "label": "encourages listeners to buy a certain product."
      },
      {
        "key": "D",
        "label": "talks about an idea which wasn’t successful."
      },
      {
        "key": "E",
        "label": "is pleased with the results of a competition."
      },
      {
        "key": "F",
        "label": "is giving visitors a tour of a place."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 2 · Pięć wypowiedzi na temat butelek (odtwórz część dla Zadania 2)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2024-p0a-z2-3",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "2.3",
    "orderIndex": 8,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie pięć wypowiedzi na temat butelek. Do wypowiedzi 2.3 dopasuj właściwe zdanie (A–F). Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.",
    "requiresPdfReference": false,
    "mathExpression": "Wypowiedź 2.3 — The speaker...",
    "options": [
      {
        "key": "A",
        "label": "invites listeners to take part in a weekend workshop."
      },
      {
        "key": "B",
        "label": "recommends a change in how glass is recycled."
      },
      {
        "key": "C",
        "label": "encourages listeners to buy a certain product."
      },
      {
        "key": "D",
        "label": "talks about an idea which wasn’t successful."
      },
      {
        "key": "E",
        "label": "is pleased with the results of a competition."
      },
      {
        "key": "F",
        "label": "is giving visitors a tour of a place."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 2 · Pięć wypowiedzi na temat butelek (odtwórz część dla Zadania 2)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2024-p0a-z2-4",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "2.4",
    "orderIndex": 9,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie pięć wypowiedzi na temat butelek. Do wypowiedzi 2.4 dopasuj właściwe zdanie (A–F). Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.",
    "requiresPdfReference": false,
    "mathExpression": "Wypowiedź 2.4 — The speaker...",
    "options": [
      {
        "key": "A",
        "label": "invites listeners to take part in a weekend workshop."
      },
      {
        "key": "B",
        "label": "recommends a change in how glass is recycled."
      },
      {
        "key": "C",
        "label": "encourages listeners to buy a certain product."
      },
      {
        "key": "D",
        "label": "talks about an idea which wasn’t successful."
      },
      {
        "key": "E",
        "label": "is pleased with the results of a competition."
      },
      {
        "key": "F",
        "label": "is giving visitors a tour of a place."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 2 · Pięć wypowiedzi na temat butelek (odtwórz część dla Zadania 2)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2024-p0a-z2-5",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "2.5",
    "orderIndex": 10,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie pięć wypowiedzi na temat butelek. Do wypowiedzi 2.5 dopasuj właściwe zdanie (A–F). Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.",
    "requiresPdfReference": false,
    "mathExpression": "Wypowiedź 2.5 — The speaker...",
    "options": [
      {
        "key": "A",
        "label": "invites listeners to take part in a weekend workshop."
      },
      {
        "key": "B",
        "label": "recommends a change in how glass is recycled."
      },
      {
        "key": "C",
        "label": "encourages listeners to buy a certain product."
      },
      {
        "key": "D",
        "label": "talks about an idea which wasn’t successful."
      },
      {
        "key": "E",
        "label": "is pleased with the results of a competition."
      },
      {
        "key": "F",
        "label": "is giving visitors a tour of a place."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 2 · Pięć wypowiedzi na temat butelek (odtwórz część dla Zadania 2)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2024-p0a-z3-1",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "3.1",
    "orderIndex": 11,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie dwa teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania dla zadania 3.1 (Tekst 1).",
    "requiresPdfReference": false,
    "mathExpression": "What was found in the woman’s bag?",
    "options": [
      {
        "key": "A",
        "label": "clothes"
      },
      {
        "key": "B",
        "label": "jewellery"
      },
      {
        "key": "C",
        "label": "cosmetics"
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 3 · Tekst 1 (odtwórz część dla Zadania 3)",
    "pdfPage": 5
  },
  {
    "id": "mjap-2024-p0a-z3-2",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "3.2",
    "orderIndex": 12,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie dwa teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania dla zadania 3.2 (Tekst 1).",
    "requiresPdfReference": false,
    "mathExpression": "The woman who is talking to the policeman is",
    "options": [
      {
        "key": "A",
        "label": "a customer."
      },
      {
        "key": "B",
        "label": "a security guard."
      },
      {
        "key": "C",
        "label": "a shop assistant."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 3 · Tekst 1 (odtwórz część dla Zadania 3)",
    "pdfPage": 5
  },
  {
    "id": "mjap-2024-p0a-z3-3",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "3.3",
    "orderIndex": 13,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie dwa teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania dla zadania 3.3 (Tekst 2).",
    "requiresPdfReference": false,
    "mathExpression": "What did Julian and his wife do?",
    "options": [
      {
        "key": "A",
        "label": "They bought a castle to renovate."
      },
      {
        "key": "B",
        "label": "They lived and worked in a castle."
      },
      {
        "key": "C",
        "label": "They rented an apartment in a castle."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 3 · Tekst 2 (odtwórz część dla Zadania 3)",
    "pdfPage": 5
  },
  {
    "id": "mjap-2024-p0a-z3-4",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "3.4",
    "orderIndex": 14,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie dwa teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania dla zadania 3.4 (Tekst 2).",
    "requiresPdfReference": false,
    "mathExpression": "During the time spent in the castle, the couple were NOT able to",
    "options": [
      {
        "key": "A",
        "label": "cook inside the castle."
      },
      {
        "key": "B",
        "label": "heat their bedroom."
      },
      {
        "key": "C",
        "label": "use electric lights."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 3 · Tekst 2 (odtwórz część dla Zadania 3)",
    "pdfPage": 5
  },
  {
    "id": "mjap-2024-p0a-z3-5",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "3.5",
    "orderIndex": 15,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie dwa teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania dla zadania 3.5 (Tekst 2).",
    "requiresPdfReference": false,
    "mathExpression": "At the end of the recording, Julian",
    "options": [
      {
        "key": "A",
        "label": "invites listeners to visit him at the castle."
      },
      {
        "key": "B",
        "label": "expresses his opinion about a place where you can relax."
      },
      {
        "key": "C",
        "label": "complains about the decision to open a hotel in the forest."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 3 · Tekst 2 (odtwórz część dla Zadania 3)",
    "pdfPage": 5
  },
  {
    "id": "mjap-2024-p0a-z4-1",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "4.1",
    "orderIndex": 16,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst. Dobierz właściwy nagłówek (A–F) do części tekstu 4.1. Uwaga: dwa nagłówki zostały podane dodatkowo i nie pasują do żadnej części tekstu.",
    "requiresPdfReference": false,
    "passageTitle": "UNDERWATER MUSEUM",
    "passage": "4.1.\nThe National Marine Park in Cancun, Mexico, is visited each year by over 750,000 divers. They come to see the world’s most amazing coral reef. Unfortunately, they also cause a lot of damage. In 2009, the park’s authorities decided to create an underwater sculpture museum as an alternative destination for divers, and in this way, protect the endangered coral reef and the sea creatures which depend on it.\n\n4.2.\nThe nearly 500 life-size human figures displayed in the Cancun Underwater Museum were modelled on members of the local community and presented in various poses. There is, for example, a little girl with a smile on her face looking up to the surface, six business people with their heads buried in the sand, paying no attention to their surroundings, and a tired-looking man behind a desk with a dog sitting next to him.\n\n4.3.\nThe crystal-clear waters of the Caribbean Sea make it easy to admire the sculptures. Visitors who are water sports enthusiasts usually choose snorkelling or scuba diving to explore this museum wonderland. For tourists who want to avoid getting wet on their trip to the museum, there are guided tours in a boat with a bottom made of glass. You can also book a day trip that combines the glass-bottom boat tour with a guided snorkelling tour with all necessary equipment included.\n\n4.4.\nMost boats offering scuba diving tours of the museum leave in the early morning so you need to plan your transport to the port carefully. Any resort hotel should be able to arrange this for you. A diving licence is not necessary; however, having one is certainly a plus. Visitors without a diving licence have to take a short training course on the proper use of diving equipment and can only dive if accompanied by an instructor. While diving, you should avoid touching the sculptures or disturbing the marine life in any way. Also, wearing eco-friendly sunscreen is a must.\n\nNa podstawie: www.trip.com",
    "mathExpression": "Nagłówek dla części 4.1:",
    "options": [
      {
        "key": "A",
        "label": "UNDERWATER MUSEUM EXHIBITION DAMAGED BY DIVERS"
      },
      {
        "key": "B",
        "label": "PROTECTING THE SCULPTURES FROM SEA CREATURES"
      },
      {
        "key": "C",
        "label": "AN IDEA TO SAVE A PLACE OF NATURAL BEAUTY"
      },
      {
        "key": "D",
        "label": "RULES AND ADVICE FOR UNDERWATER VISITORS"
      },
      {
        "key": "E",
        "label": "SCULPTURES SHOWING DIFFERENT PEOPLE"
      },
      {
        "key": "F",
        "label": "VARIOUS WAYS TO VIEW THE SCULPTURES"
      }
    ],
    "pdfPage": 6
  },
  {
    "id": "mjap-2024-p0a-z4-2",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "4.2",
    "orderIndex": 17,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst. Dobierz właściwy nagłówek (A–F) do części tekstu 4.2. Uwaga: dwa nagłówki zostały podane dodatkowo i nie pasują do żadnej części tekstu.",
    "requiresPdfReference": false,
    "passageTitle": "UNDERWATER MUSEUM",
    "passage": "4.1.\nThe National Marine Park in Cancun, Mexico, is visited each year by over 750,000 divers. They come to see the world’s most amazing coral reef. Unfortunately, they also cause a lot of damage. In 2009, the park’s authorities decided to create an underwater sculpture museum as an alternative destination for divers, and in this way, protect the endangered coral reef and the sea creatures which depend on it.\n\n4.2.\nThe nearly 500 life-size human figures displayed in the Cancun Underwater Museum were modelled on members of the local community and presented in various poses. There is, for example, a little girl with a smile on her face looking up to the surface, six business people with their heads buried in the sand, paying no attention to their surroundings, and a tired-looking man behind a desk with a dog sitting next to him.\n\n4.3.\nThe crystal-clear waters of the Caribbean Sea make it easy to admire the sculptures. Visitors who are water sports enthusiasts usually choose snorkelling or scuba diving to explore this museum wonderland. For tourists who want to avoid getting wet on their trip to the museum, there are guided tours in a boat with a bottom made of glass. You can also book a day trip that combines the glass-bottom boat tour with a guided snorkelling tour with all necessary equipment included.\n\n4.4.\nMost boats offering scuba diving tours of the museum leave in the early morning so you need to plan your transport to the port carefully. Any resort hotel should be able to arrange this for you. A diving licence is not necessary; however, having one is certainly a plus. Visitors without a diving licence have to take a short training course on the proper use of diving equipment and can only dive if accompanied by an instructor. While diving, you should avoid touching the sculptures or disturbing the marine life in any way. Also, wearing eco-friendly sunscreen is a must.\n\nNa podstawie: www.trip.com",
    "mathExpression": "Nagłówek dla części 4.2:",
    "options": [
      {
        "key": "A",
        "label": "UNDERWATER MUSEUM EXHIBITION DAMAGED BY DIVERS"
      },
      {
        "key": "B",
        "label": "PROTECTING THE SCULPTURES FROM SEA CREATURES"
      },
      {
        "key": "C",
        "label": "AN IDEA TO SAVE A PLACE OF NATURAL BEAUTY"
      },
      {
        "key": "D",
        "label": "RULES AND ADVICE FOR UNDERWATER VISITORS"
      },
      {
        "key": "E",
        "label": "SCULPTURES SHOWING DIFFERENT PEOPLE"
      },
      {
        "key": "F",
        "label": "VARIOUS WAYS TO VIEW THE SCULPTURES"
      }
    ],
    "pdfPage": 6
  },
  {
    "id": "mjap-2024-p0a-z4-3",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "4.3",
    "orderIndex": 18,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst. Dobierz właściwy nagłówek (A–F) do części tekstu 4.3. Uwaga: dwa nagłówki zostały podane dodatkowo i nie pasują do żadnej części tekstu.",
    "requiresPdfReference": false,
    "passageTitle": "UNDERWATER MUSEUM",
    "passage": "4.1.\nThe National Marine Park in Cancun, Mexico, is visited each year by over 750,000 divers. They come to see the world’s most amazing coral reef. Unfortunately, they also cause a lot of damage. In 2009, the park’s authorities decided to create an underwater sculpture museum as an alternative destination for divers, and in this way, protect the endangered coral reef and the sea creatures which depend on it.\n\n4.2.\nThe nearly 500 life-size human figures displayed in the Cancun Underwater Museum were modelled on members of the local community and presented in various poses. There is, for example, a little girl with a smile on her face looking up to the surface, six business people with their heads buried in the sand, paying no attention to their surroundings, and a tired-looking man behind a desk with a dog sitting next to him.\n\n4.3.\nThe crystal-clear waters of the Caribbean Sea make it easy to admire the sculptures. Visitors who are water sports enthusiasts usually choose snorkelling or scuba diving to explore this museum wonderland. For tourists who want to avoid getting wet on their trip to the museum, there are guided tours in a boat with a bottom made of glass. You can also book a day trip that combines the glass-bottom boat tour with a guided snorkelling tour with all necessary equipment included.\n\n4.4.\nMost boats offering scuba diving tours of the museum leave in the early morning so you need to plan your transport to the port carefully. Any resort hotel should be able to arrange this for you. A diving licence is not necessary; however, having one is certainly a plus. Visitors without a diving licence have to take a short training course on the proper use of diving equipment and can only dive if accompanied by an instructor. While diving, you should avoid touching the sculptures or disturbing the marine life in any way. Also, wearing eco-friendly sunscreen is a must.\n\nNa podstawie: www.trip.com",
    "mathExpression": "Nagłówek dla części 4.3:",
    "options": [
      {
        "key": "A",
        "label": "UNDERWATER MUSEUM EXHIBITION DAMAGED BY DIVERS"
      },
      {
        "key": "B",
        "label": "PROTECTING THE SCULPTURES FROM SEA CREATURES"
      },
      {
        "key": "C",
        "label": "AN IDEA TO SAVE A PLACE OF NATURAL BEAUTY"
      },
      {
        "key": "D",
        "label": "RULES AND ADVICE FOR UNDERWATER VISITORS"
      },
      {
        "key": "E",
        "label": "SCULPTURES SHOWING DIFFERENT PEOPLE"
      },
      {
        "key": "F",
        "label": "VARIOUS WAYS TO VIEW THE SCULPTURES"
      }
    ],
    "pdfPage": 6
  },
  {
    "id": "mjap-2024-p0a-z4-4",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "4.4",
    "orderIndex": 19,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst. Dobierz właściwy nagłówek (A–F) do części tekstu 4.4. Uwaga: dwa nagłówki zostały podane dodatkowo i nie pasują do żadnej części tekstu.",
    "requiresPdfReference": false,
    "passageTitle": "UNDERWATER MUSEUM",
    "passage": "4.1.\nThe National Marine Park in Cancun, Mexico, is visited each year by over 750,000 divers. They come to see the world’s most amazing coral reef. Unfortunately, they also cause a lot of damage. In 2009, the park’s authorities decided to create an underwater sculpture museum as an alternative destination for divers, and in this way, protect the endangered coral reef and the sea creatures which depend on it.\n\n4.2.\nThe nearly 500 life-size human figures displayed in the Cancun Underwater Museum were modelled on members of the local community and presented in various poses. There is, for example, a little girl with a smile on her face looking up to the surface, six business people with their heads buried in the sand, paying no attention to their surroundings, and a tired-looking man behind a desk with a dog sitting next to him.\n\n4.3.\nThe crystal-clear waters of the Caribbean Sea make it easy to admire the sculptures. Visitors who are water sports enthusiasts usually choose snorkelling or scuba diving to explore this museum wonderland. For tourists who want to avoid getting wet on their trip to the museum, there are guided tours in a boat with a bottom made of glass. You can also book a day trip that combines the glass-bottom boat tour with a guided snorkelling tour with all necessary equipment included.\n\n4.4.\nMost boats offering scuba diving tours of the museum leave in the early morning so you need to plan your transport to the port carefully. Any resort hotel should be able to arrange this for you. A diving licence is not necessary; however, having one is certainly a plus. Visitors without a diving licence have to take a short training course on the proper use of diving equipment and can only dive if accompanied by an instructor. While diving, you should avoid touching the sculptures or disturbing the marine life in any way. Also, wearing eco-friendly sunscreen is a must.\n\nNa podstawie: www.trip.com",
    "mathExpression": "Nagłówek dla części 4.4:",
    "options": [
      {
        "key": "A",
        "label": "UNDERWATER MUSEUM EXHIBITION DAMAGED BY DIVERS"
      },
      {
        "key": "B",
        "label": "PROTECTING THE SCULPTURES FROM SEA CREATURES"
      },
      {
        "key": "C",
        "label": "AN IDEA TO SAVE A PLACE OF NATURAL BEAUTY"
      },
      {
        "key": "D",
        "label": "RULES AND ADVICE FOR UNDERWATER VISITORS"
      },
      {
        "key": "E",
        "label": "SCULPTURES SHOWING DIFFERENT PEOPLE"
      },
      {
        "key": "F",
        "label": "VARIOUS WAYS TO VIEW THE SCULPTURES"
      }
    ],
    "pdfPage": 7
  },
  {
    "id": "mjap-2024-p0a-z5-1",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "5.1",
    "orderIndex": 20,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj cztery teksty (A–D). Dopasuj do zdania 5.1 właściwy tekst (A–D). Uwaga: jeden tekst nie pasuje do żadnego zdania.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D",
    "passage": "Tekst A — A CLEVER SOLUTION\nVanMoof is a company in Holland which produces great city bikes. A few years ago, they were not making as much money as they had expected because a lot of their bikes got damaged while being transported to their clients. So, they decided to do something about it. The obvious solution was to use stronger boxes, but VanMoof came up with a cheaper idea. They realized that couriers are more careful when they deliver TVs. So VanMoof started to send their bikes in boxes which are the same size and shape as those used for very large TVs. Since the introduction of the new packaging last year, they no longer get so many complaints about damaged bikes.\n(Na podstawie: www.boredpanda.com)\n\nTekst B — TRANSFORM YOUR BIKE\nHave you heard about FUNBIKE stores? One of them is located on Magnolia Lane. You can take your standard bike there and it will be turned into an electric one for just a small part of the cost of a new electric bike. Mr Robin Hughes, a representative of FUNBIKE, says, “People are beginning to learn that the great thing about electric bikes is that you can choose to pedal yourself or use the motor when you get tired or the road is steep. Either way, you will become more active yourself, you will use your car less and do something good for the planet.”\n(Na podstawie: www.bbc.com)\n\nTekst C — A GREAT IDEA FOR CYCLISTS\nIt’s important to be safe when riding a bike. This weekend course is for cyclists who want to feel confident riding on the streets, even in bad weather conditions. We will teach you how to be prepared for anything that might happen. What equipment do you need? How should you ride when it’s dark outside? These questions and more are answered during this practical course. You’ll also be trained on how to clean a bike chain and change tyres. You will save a lot of money as a cyclist if you service your bike yourself. No bicycle is needed for this course. You can practise on our bikes. If you have any questions, please don’t hesitate to contact us (phone: 425-829-2356; email: info@bike.org).\n(Na podstawie: sfbike.org)\n\nTekst D — ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET\nNAME: MONICA\nHow do you like riding to your destination?\n[ ] As quickly as possible\n[x] Comfortably and safely\nAre your routes smooth or bumpy?\n[x] Smooth\n[ ] Bumpy\nDo you want a chic-looking bike?\n[x] Yes!\n[ ] No – it doesn’t matter\nDo you want an electric bike?\n[ ] Yes\n[x] No – I make my own power!\n\nRESULT:\nThank you, Monica, for answering the questions. You should get a city bike! City bikes are very popular. They’re slower than other bikes but very comfortable and easy to get on and off. These bikes are often fitted with baskets or bags so that you can carry things with you.\n(Na podstawie: discerningcyclist.com)",
    "mathExpression": "In this text cyclists are asked about their preferences.",
    "options": [
      {
        "key": "A",
        "label": "Tekst A (A CLEVER SOLUTION)"
      },
      {
        "key": "B",
        "label": "Tekst B (TRANSFORM YOUR BIKE)"
      },
      {
        "key": "C",
        "label": "Tekst C (A GREAT IDEA FOR CYCLISTS)"
      },
      {
        "key": "D",
        "label": "Tekst D (ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET)"
      }
    ],
    "pdfPage": 10
  },
  {
    "id": "mjap-2024-p0a-z5-2",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "5.2",
    "orderIndex": 21,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj cztery teksty (A–D). Dopasuj do zdania 5.2 właściwy tekst (A–D). Uwaga: jeden tekst nie pasuje do żadnego zdania.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D",
    "passage": "Tekst A — A CLEVER SOLUTION\nVanMoof is a company in Holland which produces great city bikes. A few years ago, they were not making as much money as they had expected because a lot of their bikes got damaged while being transported to their clients. So, they decided to do something about it. The obvious solution was to use stronger boxes, but VanMoof came up with a cheaper idea. They realized that couriers are more careful when they deliver TVs. So VanMoof started to send their bikes in boxes which are the same size and shape as those used for very large TVs. Since the introduction of the new packaging last year, they no longer get so many complaints about damaged bikes.\n(Na podstawie: www.boredpanda.com)\n\nTekst B — TRANSFORM YOUR BIKE\nHave you heard about FUNBIKE stores? One of them is located on Magnolia Lane. You can take your standard bike there and it will be turned into an electric one for just a small part of the cost of a new electric bike. Mr Robin Hughes, a representative of FUNBIKE, says, “People are beginning to learn that the great thing about electric bikes is that you can choose to pedal yourself or use the motor when you get tired or the road is steep. Either way, you will become more active yourself, you will use your car less and do something good for the planet.”\n(Na podstawie: www.bbc.com)\n\nTekst C — A GREAT IDEA FOR CYCLISTS\nIt’s important to be safe when riding a bike. This weekend course is for cyclists who want to feel confident riding on the streets, even in bad weather conditions. We will teach you how to be prepared for anything that might happen. What equipment do you need? How should you ride when it’s dark outside? These questions and more are answered during this practical course. You’ll also be trained on how to clean a bike chain and change tyres. You will save a lot of money as a cyclist if you service your bike yourself. No bicycle is needed for this course. You can practise on our bikes. If you have any questions, please don’t hesitate to contact us (phone: 425-829-2356; email: info@bike.org).\n(Na podstawie: sfbike.org)\n\nTekst D — ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET\nNAME: MONICA\nHow do you like riding to your destination?\n[ ] As quickly as possible\n[x] Comfortably and safely\nAre your routes smooth or bumpy?\n[x] Smooth\n[ ] Bumpy\nDo you want a chic-looking bike?\n[x] Yes!\n[ ] No – it doesn’t matter\nDo you want an electric bike?\n[ ] Yes\n[x] No – I make my own power!\n\nRESULT:\nThank you, Monica, for answering the questions. You should get a city bike! City bikes are very popular. They’re slower than other bikes but very comfortable and easy to get on and off. These bikes are often fitted with baskets or bags so that you can carry things with you.\n(Na podstawie: discerningcyclist.com)",
    "mathExpression": "This text is for people who want to improve their cycling skills.",
    "options": [
      {
        "key": "A",
        "label": "Tekst A (A CLEVER SOLUTION)"
      },
      {
        "key": "B",
        "label": "Tekst B (TRANSFORM YOUR BIKE)"
      },
      {
        "key": "C",
        "label": "Tekst C (A GREAT IDEA FOR CYCLISTS)"
      },
      {
        "key": "D",
        "label": "Tekst D (ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET)"
      }
    ],
    "pdfPage": 10
  },
  {
    "id": "mjap-2024-p0a-z5-3",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "5.3",
    "orderIndex": 22,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj cztery teksty (A–D). Dopasuj do zdania 5.3 właściwy tekst (A–D). Uwaga: jeden tekst nie pasuje do żadnego zdania.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D",
    "passage": "Tekst A — A CLEVER SOLUTION\nVanMoof is a company in Holland which produces great city bikes. A few years ago, they were not making as much money as they had expected because a lot of their bikes got damaged while being transported to their clients. So, they decided to do something about it. The obvious solution was to use stronger boxes, but VanMoof came up with a cheaper idea. They realized that couriers are more careful when they deliver TVs. So VanMoof started to send their bikes in boxes which are the same size and shape as those used for very large TVs. Since the introduction of the new packaging last year, they no longer get so many complaints about damaged bikes.\n(Na podstawie: www.boredpanda.com)\n\nTekst B — TRANSFORM YOUR BIKE\nHave you heard about FUNBIKE stores? One of them is located on Magnolia Lane. You can take your standard bike there and it will be turned into an electric one for just a small part of the cost of a new electric bike. Mr Robin Hughes, a representative of FUNBIKE, says, “People are beginning to learn that the great thing about electric bikes is that you can choose to pedal yourself or use the motor when you get tired or the road is steep. Either way, you will become more active yourself, you will use your car less and do something good for the planet.”\n(Na podstawie: www.bbc.com)\n\nTekst C — A GREAT IDEA FOR CYCLISTS\nIt’s important to be safe when riding a bike. This weekend course is for cyclists who want to feel confident riding on the streets, even in bad weather conditions. We will teach you how to be prepared for anything that might happen. What equipment do you need? How should you ride when it’s dark outside? These questions and more are answered during this practical course. You’ll also be trained on how to clean a bike chain and change tyres. You will save a lot of money as a cyclist if you service your bike yourself. No bicycle is needed for this course. You can practise on our bikes. If you have any questions, please don’t hesitate to contact us (phone: 425-829-2356; email: info@bike.org).\n(Na podstawie: sfbike.org)\n\nTekst D — ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET\nNAME: MONICA\nHow do you like riding to your destination?\n[ ] As quickly as possible\n[x] Comfortably and safely\nAre your routes smooth or bumpy?\n[x] Smooth\n[ ] Bumpy\nDo you want a chic-looking bike?\n[x] Yes!\n[ ] No – it doesn’t matter\nDo you want an electric bike?\n[ ] Yes\n[x] No – I make my own power!\n\nRESULT:\nThank you, Monica, for answering the questions. You should get a city bike! City bikes are very popular. They’re slower than other bikes but very comfortable and easy to get on and off. These bikes are often fitted with baskets or bags so that you can carry things with you.\n(Na podstawie: discerningcyclist.com)",
    "mathExpression": "The author of this text describes how a business dealt with a financial problem.",
    "options": [
      {
        "key": "A",
        "label": "Tekst A (A CLEVER SOLUTION)"
      },
      {
        "key": "B",
        "label": "Tekst B (TRANSFORM YOUR BIKE)"
      },
      {
        "key": "C",
        "label": "Tekst C (A GREAT IDEA FOR CYCLISTS)"
      },
      {
        "key": "D",
        "label": "Tekst D (ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET)"
      }
    ],
    "pdfPage": 10
  },
  {
    "id": "mjap-2024-p0a-z5-4",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "5.4",
    "orderIndex": 23,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj wiadomość, którą Monica wysłała do kolegi. Uzupełnij lukę 5.4 zgodnie z treścią tekstów (A–D), tak aby jak najbardziej precyzyjnie oddać ich sens. Lukę należy uzupełnić w języku angielskim (maksymalnie pięć wyrazów).",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D oraz wiadomość Moniki",
    "passage": "Tekst A — A CLEVER SOLUTION\nVanMoof is a company in Holland which produces great city bikes. A few years ago, they were not making as much money as they had expected because a lot of their bikes got damaged while being transported to their clients. So, they decided to do something about it. The obvious solution was to use stronger boxes, but VanMoof came up with a cheaper idea. They realized that couriers are more careful when they deliver TVs. So VanMoof started to send their bikes in boxes which are the same size and shape as those used for very large TVs. Since the introduction of the new packaging last year, they no longer get so many complaints about damaged bikes.\n(Na podstawie: www.boredpanda.com)\n\nTekst B — TRANSFORM YOUR BIKE\nHave you heard about FUNBIKE stores? One of them is located on Magnolia Lane. You can take your standard bike there and it will be turned into an electric one for just a small part of the cost of a new electric bike. Mr Robin Hughes, a representative of FUNBIKE, says, “People are beginning to learn that the great thing about electric bikes is that you can choose to pedal yourself or use the motor when you get tired or the road is steep. Either way, you will become more active yourself, you will use your car less and do something good for the planet.”\n(Na podstawie: www.bbc.com)\n\nTekst C — A GREAT IDEA FOR CYCLISTS\nIt’s important to be safe when riding a bike. This weekend course is for cyclists who want to feel confident riding on the streets, even in bad weather conditions. We will teach you how to be prepared for anything that might happen. What equipment do you need? How should you ride when it’s dark outside? These questions and more are answered during this practical course. You’ll also be trained on how to clean a bike chain and change tyres. You will save a lot of money as a cyclist if you service your bike yourself. No bicycle is needed for this course. You can practise on our bikes. If you have any questions, please don’t hesitate to contact us (phone: 425-829-2356; email: info@bike.org).\n(Na podstawie: sfbike.org)\n\nTekst D — ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET\nNAME: MONICA\nHow do you like riding to your destination?\n[ ] As quickly as possible\n[x] Comfortably and safely\nAre your routes smooth or bumpy?\n[x] Smooth\n[ ] Bumpy\nDo you want a chic-looking bike?\n[x] Yes!\n[ ] No – it doesn’t matter\nDo you want an electric bike?\n[ ] Yes\n[x] No – I make my own power!\n\nRESULT:\nThank you, Monica, for answering the questions. You should get a city bike! City bikes are very popular. They’re slower than other bikes but very comfortable and easy to get on and off. These bikes are often fitted with baskets or bags so that you can carry things with you.\n(Na podstawie: discerningcyclist.com)\n\n--- Wiadomość Moniki do Adama (uzupełnij luki 5.4.–5.7. maksymalnie pięcioma wyrazami po angielsku) ---\nHi Adam,\nI know you are a keen cyclist so I want to tell you that I’m going to get a new bike soon and I plan to start cycling a lot! I’ve never liked my old bike so I rarely use it. But my mum loves it so I will give it to her. But before that, I’m going to take it to a special shop where they will change it into 5.4. [___]. Then it will be much easier for my mum to ride.\nWhen I was wondering about what type of bike I should buy for myself, I filled in an online questionnaire and the feedback was that I should get a city bike. These bikes aren’t 5.5. [___] but they are very comfortable and well-equipped. I’ve just read about a Dutch company which produces city bikes and I’ve ordered one. I’m quite sure the bike won’t arrive damaged because the 5.6. [___] will look as if it contains a TV set so the courier will be more careful. When I get the bike, I’ll go cycling every day! I recently spent two days learning how to take care of a bike and ride it safely. Now I’m not afraid to cycle at night or when 5.7. [___]. I hope that after riding the bike for a few months I’ll be fitter and I’ll be able to go on a long cycling trip. Perhaps we could go together?\nSee you soon,\nMonica",
    "mathExpression": "Luka 5.4.: But before that, I’m going to take it to a special shop where they will change it into [___].",
    "placeholder": "Wpisz odpowiedź w języku angielskim (maks. 5 wyrazów)...",
    "pdfPage": 11
  },
  {
    "id": "mjap-2024-p0a-z5-5",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "5.5",
    "orderIndex": 24,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj wiadomość, którą Monica wysłała do kolegi. Uzupełnij lukę 5.5 zgodnie z treścią tekstów (A–D), tak aby jak najbardziej precyzyjnie oddać ich sens. Lukę należy uzupełnić w języku angielskim (maksymalnie pięć wyrazów).",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D oraz wiadomość Moniki",
    "passage": "Tekst A — A CLEVER SOLUTION\nVanMoof is a company in Holland which produces great city bikes. A few years ago, they were not making as much money as they had expected because a lot of their bikes got damaged while being transported to their clients. So, they decided to do something about it. The obvious solution was to use stronger boxes, but VanMoof came up with a cheaper idea. They realized that couriers are more careful when they deliver TVs. So VanMoof started to send their bikes in boxes which are the same size and shape as those used for very large TVs. Since the introduction of the new packaging last year, they no longer get so many complaints about damaged bikes.\n(Na podstawie: www.boredpanda.com)\n\nTekst B — TRANSFORM YOUR BIKE\nHave you heard about FUNBIKE stores? One of them is located on Magnolia Lane. You can take your standard bike there and it will be turned into an electric one for just a small part of the cost of a new electric bike. Mr Robin Hughes, a representative of FUNBIKE, says, “People are beginning to learn that the great thing about electric bikes is that you can choose to pedal yourself or use the motor when you get tired or the road is steep. Either way, you will become more active yourself, you will use your car less and do something good for the planet.”\n(Na podstawie: www.bbc.com)\n\nTekst C — A GREAT IDEA FOR CYCLISTS\nIt’s important to be safe when riding a bike. This weekend course is for cyclists who want to feel confident riding on the streets, even in bad weather conditions. We will teach you how to be prepared for anything that might happen. What equipment do you need? How should you ride when it’s dark outside? These questions and more are answered during this practical course. You’ll also be trained on how to clean a bike chain and change tyres. You will save a lot of money as a cyclist if you service your bike yourself. No bicycle is needed for this course. You can practise on our bikes. If you have any questions, please don’t hesitate to contact us (phone: 425-829-2356; email: info@bike.org).\n(Na podstawie: sfbike.org)\n\nTekst D — ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET\nNAME: MONICA\nHow do you like riding to your destination?\n[ ] As quickly as possible\n[x] Comfortably and safely\nAre your routes smooth or bumpy?\n[x] Smooth\n[ ] Bumpy\nDo you want a chic-looking bike?\n[x] Yes!\n[ ] No – it doesn’t matter\nDo you want an electric bike?\n[ ] Yes\n[x] No – I make my own power!\n\nRESULT:\nThank you, Monica, for answering the questions. You should get a city bike! City bikes are very popular. They’re slower than other bikes but very comfortable and easy to get on and off. These bikes are often fitted with baskets or bags so that you can carry things with you.\n(Na podstawie: discerningcyclist.com)\n\n--- Wiadomość Moniki do Adama (uzupełnij luki 5.4.–5.7. maksymalnie pięcioma wyrazami po angielsku) ---\nHi Adam,\nI know you are a keen cyclist so I want to tell you that I’m going to get a new bike soon and I plan to start cycling a lot! I’ve never liked my old bike so I rarely use it. But my mum loves it so I will give it to her. But before that, I’m going to take it to a special shop where they will change it into 5.4. [___]. Then it will be much easier for my mum to ride.\nWhen I was wondering about what type of bike I should buy for myself, I filled in an online questionnaire and the feedback was that I should get a city bike. These bikes aren’t 5.5. [___] but they are very comfortable and well-equipped. I’ve just read about a Dutch company which produces city bikes and I’ve ordered one. I’m quite sure the bike won’t arrive damaged because the 5.6. [___] will look as if it contains a TV set so the courier will be more careful. When I get the bike, I’ll go cycling every day! I recently spent two days learning how to take care of a bike and ride it safely. Now I’m not afraid to cycle at night or when 5.7. [___]. I hope that after riding the bike for a few months I’ll be fitter and I’ll be able to go on a long cycling trip. Perhaps we could go together?\nSee you soon,\nMonica",
    "mathExpression": "Luka 5.5.: These bikes aren’t [___] but they are very comfortable and well-equipped.",
    "placeholder": "Wpisz odpowiedź w języku angielskim (maks. 5 wyrazów)...",
    "pdfPage": 11
  },
  {
    "id": "mjap-2024-p0a-z5-6",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "5.6",
    "orderIndex": 25,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj wiadomość, którą Monica wysłała do kolegi. Uzupełnij lukę 5.6 zgodnie z treścią tekstów (A–D), tak aby jak najbardziej precyzyjnie oddać ich sens. Lukę należy uzupełnić w języku angielskim (maksymalnie pięć wyrazów).",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D oraz wiadomość Moniki",
    "passage": "Tekst A — A CLEVER SOLUTION\nVanMoof is a company in Holland which produces great city bikes. A few years ago, they were not making as much money as they had expected because a lot of their bikes got damaged while being transported to their clients. So, they decided to do something about it. The obvious solution was to use stronger boxes, but VanMoof came up with a cheaper idea. They realized that couriers are more careful when they deliver TVs. So VanMoof started to send their bikes in boxes which are the same size and shape as those used for very large TVs. Since the introduction of the new packaging last year, they no longer get so many complaints about damaged bikes.\n(Na podstawie: www.boredpanda.com)\n\nTekst B — TRANSFORM YOUR BIKE\nHave you heard about FUNBIKE stores? One of them is located on Magnolia Lane. You can take your standard bike there and it will be turned into an electric one for just a small part of the cost of a new electric bike. Mr Robin Hughes, a representative of FUNBIKE, says, “People are beginning to learn that the great thing about electric bikes is that you can choose to pedal yourself or use the motor when you get tired or the road is steep. Either way, you will become more active yourself, you will use your car less and do something good for the planet.”\n(Na podstawie: www.bbc.com)\n\nTekst C — A GREAT IDEA FOR CYCLISTS\nIt’s important to be safe when riding a bike. This weekend course is for cyclists who want to feel confident riding on the streets, even in bad weather conditions. We will teach you how to be prepared for anything that might happen. What equipment do you need? How should you ride when it’s dark outside? These questions and more are answered during this practical course. You’ll also be trained on how to clean a bike chain and change tyres. You will save a lot of money as a cyclist if you service your bike yourself. No bicycle is needed for this course. You can practise on our bikes. If you have any questions, please don’t hesitate to contact us (phone: 425-829-2356; email: info@bike.org).\n(Na podstawie: sfbike.org)\n\nTekst D — ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET\nNAME: MONICA\nHow do you like riding to your destination?\n[ ] As quickly as possible\n[x] Comfortably and safely\nAre your routes smooth or bumpy?\n[x] Smooth\n[ ] Bumpy\nDo you want a chic-looking bike?\n[x] Yes!\n[ ] No – it doesn’t matter\nDo you want an electric bike?\n[ ] Yes\n[x] No – I make my own power!\n\nRESULT:\nThank you, Monica, for answering the questions. You should get a city bike! City bikes are very popular. They’re slower than other bikes but very comfortable and easy to get on and off. These bikes are often fitted with baskets or bags so that you can carry things with you.\n(Na podstawie: discerningcyclist.com)\n\n--- Wiadomość Moniki do Adama (uzupełnij luki 5.4.–5.7. maksymalnie pięcioma wyrazami po angielsku) ---\nHi Adam,\nI know you are a keen cyclist so I want to tell you that I’m going to get a new bike soon and I plan to start cycling a lot! I’ve never liked my old bike so I rarely use it. But my mum loves it so I will give it to her. But before that, I’m going to take it to a special shop where they will change it into 5.4. [___]. Then it will be much easier for my mum to ride.\nWhen I was wondering about what type of bike I should buy for myself, I filled in an online questionnaire and the feedback was that I should get a city bike. These bikes aren’t 5.5. [___] but they are very comfortable and well-equipped. I’ve just read about a Dutch company which produces city bikes and I’ve ordered one. I’m quite sure the bike won’t arrive damaged because the 5.6. [___] will look as if it contains a TV set so the courier will be more careful. When I get the bike, I’ll go cycling every day! I recently spent two days learning how to take care of a bike and ride it safely. Now I’m not afraid to cycle at night or when 5.7. [___]. I hope that after riding the bike for a few months I’ll be fitter and I’ll be able to go on a long cycling trip. Perhaps we could go together?\nSee you soon,\nMonica",
    "mathExpression": "Luka 5.6.: I’m quite sure the bike won’t arrive damaged because the [___] will look as if it contains a TV set so the courier will be more careful.",
    "placeholder": "Wpisz odpowiedź w języku angielskim (maks. 5 wyrazów)...",
    "pdfPage": 11
  },
  {
    "id": "mjap-2024-p0a-z5-7",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "5.7",
    "orderIndex": 26,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj wiadomość, którą Monica wysłała do kolegi. Uzupełnij lukę 5.7 zgodnie z treścią tekstów (A–D), tak aby jak najbardziej precyzyjnie oddać ich sens. Lukę należy uzupełnić w języku angielskim (maksymalnie pięć wyrazów).",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D oraz wiadomość Moniki",
    "passage": "Tekst A — A CLEVER SOLUTION\nVanMoof is a company in Holland which produces great city bikes. A few years ago, they were not making as much money as they had expected because a lot of their bikes got damaged while being transported to their clients. So, they decided to do something about it. The obvious solution was to use stronger boxes, but VanMoof came up with a cheaper idea. They realized that couriers are more careful when they deliver TVs. So VanMoof started to send their bikes in boxes which are the same size and shape as those used for very large TVs. Since the introduction of the new packaging last year, they no longer get so many complaints about damaged bikes.\n(Na podstawie: www.boredpanda.com)\n\nTekst B — TRANSFORM YOUR BIKE\nHave you heard about FUNBIKE stores? One of them is located on Magnolia Lane. You can take your standard bike there and it will be turned into an electric one for just a small part of the cost of a new electric bike. Mr Robin Hughes, a representative of FUNBIKE, says, “People are beginning to learn that the great thing about electric bikes is that you can choose to pedal yourself or use the motor when you get tired or the road is steep. Either way, you will become more active yourself, you will use your car less and do something good for the planet.”\n(Na podstawie: www.bbc.com)\n\nTekst C — A GREAT IDEA FOR CYCLISTS\nIt’s important to be safe when riding a bike. This weekend course is for cyclists who want to feel confident riding on the streets, even in bad weather conditions. We will teach you how to be prepared for anything that might happen. What equipment do you need? How should you ride when it’s dark outside? These questions and more are answered during this practical course. You’ll also be trained on how to clean a bike chain and change tyres. You will save a lot of money as a cyclist if you service your bike yourself. No bicycle is needed for this course. You can practise on our bikes. If you have any questions, please don’t hesitate to contact us (phone: 425-829-2356; email: info@bike.org).\n(Na podstawie: sfbike.org)\n\nTekst D — ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET\nNAME: MONICA\nHow do you like riding to your destination?\n[ ] As quickly as possible\n[x] Comfortably and safely\nAre your routes smooth or bumpy?\n[x] Smooth\n[ ] Bumpy\nDo you want a chic-looking bike?\n[x] Yes!\n[ ] No – it doesn’t matter\nDo you want an electric bike?\n[ ] Yes\n[x] No – I make my own power!\n\nRESULT:\nThank you, Monica, for answering the questions. You should get a city bike! City bikes are very popular. They’re slower than other bikes but very comfortable and easy to get on and off. These bikes are often fitted with baskets or bags so that you can carry things with you.\n(Na podstawie: discerningcyclist.com)\n\n--- Wiadomość Moniki do Adama (uzupełnij luki 5.4.–5.7. maksymalnie pięcioma wyrazami po angielsku) ---\nHi Adam,\nI know you are a keen cyclist so I want to tell you that I’m going to get a new bike soon and I plan to start cycling a lot! I’ve never liked my old bike so I rarely use it. But my mum loves it so I will give it to her. But before that, I’m going to take it to a special shop where they will change it into 5.4. [___]. Then it will be much easier for my mum to ride.\nWhen I was wondering about what type of bike I should buy for myself, I filled in an online questionnaire and the feedback was that I should get a city bike. These bikes aren’t 5.5. [___] but they are very comfortable and well-equipped. I’ve just read about a Dutch company which produces city bikes and I’ve ordered one. I’m quite sure the bike won’t arrive damaged because the 5.6. [___] will look as if it contains a TV set so the courier will be more careful. When I get the bike, I’ll go cycling every day! I recently spent two days learning how to take care of a bike and ride it safely. Now I’m not afraid to cycle at night or when 5.7. [___]. I hope that after riding the bike for a few months I’ll be fitter and I’ll be able to go on a long cycling trip. Perhaps we could go together?\nSee you soon,\nMonica",
    "mathExpression": "Luka 5.7.: Now I’m not afraid to cycle at night or when [___].",
    "placeholder": "Wpisz odpowiedź w języku angielskim (maks. 5 wyrazów)...",
    "pdfPage": 11
  },
  {
    "id": "mjap-2024-p0a-z6-1",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "6.1",
    "orderIndex": 27,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst (zadanie 6). Z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu (A, B, C albo D) dla pytania 6.1.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 6 · Tekst literacki (Bill Bryson, Notes from a Big Country)",
    "passage": "I went into one of my favourite local restaurants recently and sat down at a table near the door. The place was practically empty, so most of the tables were free. After a couple of minutes, a member of the staff came up to me and said, “I see you’ve seated yourself.”\n“Yes,” I replied.\n“Didn’t you see the ‘Please Wait to Be Seated’ sign?” she asked angrily.\nI’d been to that restaurant many times and, of course, I’d seen the sign before.\n“Gosh, I didn’t notice it,” I said.\n“Well, you may have to wait some time for the waiter to come to you,” she said.\nThere was no other customer within 50 feet, but that wasn’t the point. The point was that I had ignored the notice. Sometimes the American love of order goes too far.\nTo take another example, some years ago, America’s airlines began requiring passengers to present photographic identification when checking in for a domestic flight. The first time I heard of this was when I showed up to catch a plane at an airport 120 miles from my home.\n“I need to see your picture ID*,” said the check-in agent.\n“Really? I don’t think I have any,” I said and began emptying my pockets, and then pulling my cards from my wallet. In the end, I found an ID with my picture. It was an old driving licence.\n“I can’t accept it; it’s fifteen years old,” he said. “I need something with a recent picture of you.”\nI took a deep breath and searched my luggage. Finally, I remembered I had a copy of one of my books with a recent photo of me on the cover. I handed it to him proudly.\nHe looked at the book and then at the printed list of acceptable IDs. “Books are not on our list,” he said.\n“I’m sure it isn’t, but it’s still me. It couldn’t be more me.” I lowered my voice and looked closer at him. “Are you seriously suggesting that I ordered this book to be printed so I could get on a plane to Buffalo?”\nHe looked hard at me for another minute, then called a colleague. They exchanged opinions and called more people to discuss it. We ended up with a crowd of three check-in agents, their manager, the manager’s boss and two baggage handlers.\n“What is the point of all this anyway?” I said to the manager. “Why do you need a picture ID?”\n“It’s a Federal Aviation Administration rule,” he said.\n“But why is it a rule?”\n“You see the requirement is not simply to identify yourself, but to identify yourself in a way that precisely matches a written instruction,” he answered.\nIn the end, the manager told the agent to check me in, but warned me not to try anything like that again.\n\nNa podstawie: Bill Bryson, Notes from a Big Country\n\n* ID – identity document.",
    "mathExpression": "The woman working in the restaurant was annoyed because the author",
    "options": [
      {
        "key": "A",
        "label": "had expected to be served immediately."
      },
      {
        "key": "B",
        "label": "had refused to follow her to another table."
      },
      {
        "key": "C",
        "label": "had sat in the wrong part of the restaurant."
      },
      {
        "key": "D",
        "label": "had chosen a seat in the restaurant himself."
      }
    ],
    "pdfPage": 13
  },
  {
    "id": "mjap-2024-p0a-z6-2",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "6.2",
    "orderIndex": 28,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst (zadanie 6). Z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu (A, B, C albo D) dla pytania 6.2.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 6 · Tekst literacki (Bill Bryson, Notes from a Big Country)",
    "passage": "I went into one of my favourite local restaurants recently and sat down at a table near the door. The place was practically empty, so most of the tables were free. After a couple of minutes, a member of the staff came up to me and said, “I see you’ve seated yourself.”\n“Yes,” I replied.\n“Didn’t you see the ‘Please Wait to Be Seated’ sign?” she asked angrily.\nI’d been to that restaurant many times and, of course, I’d seen the sign before.\n“Gosh, I didn’t notice it,” I said.\n“Well, you may have to wait some time for the waiter to come to you,” she said.\nThere was no other customer within 50 feet, but that wasn’t the point. The point was that I had ignored the notice. Sometimes the American love of order goes too far.\nTo take another example, some years ago, America’s airlines began requiring passengers to present photographic identification when checking in for a domestic flight. The first time I heard of this was when I showed up to catch a plane at an airport 120 miles from my home.\n“I need to see your picture ID*,” said the check-in agent.\n“Really? I don’t think I have any,” I said and began emptying my pockets, and then pulling my cards from my wallet. In the end, I found an ID with my picture. It was an old driving licence.\n“I can’t accept it; it’s fifteen years old,” he said. “I need something with a recent picture of you.”\nI took a deep breath and searched my luggage. Finally, I remembered I had a copy of one of my books with a recent photo of me on the cover. I handed it to him proudly.\nHe looked at the book and then at the printed list of acceptable IDs. “Books are not on our list,” he said.\n“I’m sure it isn’t, but it’s still me. It couldn’t be more me.” I lowered my voice and looked closer at him. “Are you seriously suggesting that I ordered this book to be printed so I could get on a plane to Buffalo?”\nHe looked hard at me for another minute, then called a colleague. They exchanged opinions and called more people to discuss it. We ended up with a crowd of three check-in agents, their manager, the manager’s boss and two baggage handlers.\n“What is the point of all this anyway?” I said to the manager. “Why do you need a picture ID?”\n“It’s a Federal Aviation Administration rule,” he said.\n“But why is it a rule?”\n“You see the requirement is not simply to identify yourself, but to identify yourself in a way that precisely matches a written instruction,” he answered.\nIn the end, the manager told the agent to check me in, but warned me not to try anything like that again.\n\nNa podstawie: Bill Bryson, Notes from a Big Country\n\n* ID – identity document.",
    "mathExpression": "At the airport, the author was told that he",
    "options": [
      {
        "key": "A",
        "label": "would have to travel 120 miles to another airport."
      },
      {
        "key": "B",
        "label": "needed two IDs to get on the plane."
      },
      {
        "key": "C",
        "label": "had an ID which was not acceptable."
      },
      {
        "key": "D",
        "label": "had to catch a later flight."
      }
    ],
    "pdfPage": 13
  },
  {
    "id": "mjap-2024-p0a-z6-3",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "6.3",
    "orderIndex": 29,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst (zadanie 6). Z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu (A, B, C albo D) dla pytania 6.3.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 6 · Tekst literacki (Bill Bryson, Notes from a Big Country)",
    "passage": "I went into one of my favourite local restaurants recently and sat down at a table near the door. The place was practically empty, so most of the tables were free. After a couple of minutes, a member of the staff came up to me and said, “I see you’ve seated yourself.”\n“Yes,” I replied.\n“Didn’t you see the ‘Please Wait to Be Seated’ sign?” she asked angrily.\nI’d been to that restaurant many times and, of course, I’d seen the sign before.\n“Gosh, I didn’t notice it,” I said.\n“Well, you may have to wait some time for the waiter to come to you,” she said.\nThere was no other customer within 50 feet, but that wasn’t the point. The point was that I had ignored the notice. Sometimes the American love of order goes too far.\nTo take another example, some years ago, America’s airlines began requiring passengers to present photographic identification when checking in for a domestic flight. The first time I heard of this was when I showed up to catch a plane at an airport 120 miles from my home.\n“I need to see your picture ID*,” said the check-in agent.\n“Really? I don’t think I have any,” I said and began emptying my pockets, and then pulling my cards from my wallet. In the end, I found an ID with my picture. It was an old driving licence.\n“I can’t accept it; it’s fifteen years old,” he said. “I need something with a recent picture of you.”\nI took a deep breath and searched my luggage. Finally, I remembered I had a copy of one of my books with a recent photo of me on the cover. I handed it to him proudly.\nHe looked at the book and then at the printed list of acceptable IDs. “Books are not on our list,” he said.\n“I’m sure it isn’t, but it’s still me. It couldn’t be more me.” I lowered my voice and looked closer at him. “Are you seriously suggesting that I ordered this book to be printed so I could get on a plane to Buffalo?”\nHe looked hard at me for another minute, then called a colleague. They exchanged opinions and called more people to discuss it. We ended up with a crowd of three check-in agents, their manager, the manager’s boss and two baggage handlers.\n“What is the point of all this anyway?” I said to the manager. “Why do you need a picture ID?”\n“It’s a Federal Aviation Administration rule,” he said.\n“But why is it a rule?”\n“You see the requirement is not simply to identify yourself, but to identify yourself in a way that precisely matches a written instruction,” he answered.\nIn the end, the manager told the agent to check me in, but warned me not to try anything like that again.\n\nNa podstawie: Bill Bryson, Notes from a Big Country\n\n* ID – identity document.",
    "mathExpression": "The author showed the check-in agent a copy of his book in order to",
    "options": [
      {
        "key": "A",
        "label": "prove that he was a well-known writer."
      },
      {
        "key": "B",
        "label": "identify himself with an up-to-date photograph."
      },
      {
        "key": "C",
        "label": "check if his books were on the agent’s list."
      },
      {
        "key": "D",
        "label": "attract the attention of people standing nearby."
      }
    ],
    "pdfPage": 13
  },
  {
    "id": "mjap-2024-p0a-z6-4",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "6.4",
    "orderIndex": 30,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst (zadanie 6). Z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu (A, B, C albo D) dla pytania 6.4.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 6 · Tekst literacki (Bill Bryson, Notes from a Big Country)",
    "passage": "I went into one of my favourite local restaurants recently and sat down at a table near the door. The place was practically empty, so most of the tables were free. After a couple of minutes, a member of the staff came up to me and said, “I see you’ve seated yourself.”\n“Yes,” I replied.\n“Didn’t you see the ‘Please Wait to Be Seated’ sign?” she asked angrily.\nI’d been to that restaurant many times and, of course, I’d seen the sign before.\n“Gosh, I didn’t notice it,” I said.\n“Well, you may have to wait some time for the waiter to come to you,” she said.\nThere was no other customer within 50 feet, but that wasn’t the point. The point was that I had ignored the notice. Sometimes the American love of order goes too far.\nTo take another example, some years ago, America’s airlines began requiring passengers to present photographic identification when checking in for a domestic flight. The first time I heard of this was when I showed up to catch a plane at an airport 120 miles from my home.\n“I need to see your picture ID*,” said the check-in agent.\n“Really? I don’t think I have any,” I said and began emptying my pockets, and then pulling my cards from my wallet. In the end, I found an ID with my picture. It was an old driving licence.\n“I can’t accept it; it’s fifteen years old,” he said. “I need something with a recent picture of you.”\nI took a deep breath and searched my luggage. Finally, I remembered I had a copy of one of my books with a recent photo of me on the cover. I handed it to him proudly.\nHe looked at the book and then at the printed list of acceptable IDs. “Books are not on our list,” he said.\n“I’m sure it isn’t, but it’s still me. It couldn’t be more me.” I lowered my voice and looked closer at him. “Are you seriously suggesting that I ordered this book to be printed so I could get on a plane to Buffalo?”\nHe looked hard at me for another minute, then called a colleague. They exchanged opinions and called more people to discuss it. We ended up with a crowd of three check-in agents, their manager, the manager’s boss and two baggage handlers.\n“What is the point of all this anyway?” I said to the manager. “Why do you need a picture ID?”\n“It’s a Federal Aviation Administration rule,” he said.\n“But why is it a rule?”\n“You see the requirement is not simply to identify yourself, but to identify yourself in a way that precisely matches a written instruction,” he answered.\nIn the end, the manager told the agent to check me in, but warned me not to try anything like that again.\n\nNa podstawie: Bill Bryson, Notes from a Big Country\n\n* ID – identity document.",
    "mathExpression": "The manager at the airport told the author to",
    "options": [
      {
        "key": "A",
        "label": "follow the regulations in the future."
      },
      {
        "key": "B",
        "label": "search his personal luggage once again."
      },
      {
        "key": "C",
        "label": "explain why he didn’t have any ID on him."
      },
      {
        "key": "D",
        "label": "read the instructions after boarding the plane."
      }
    ],
    "pdfPage": 13
  },
  {
    "id": "mjap-2024-p0a-z6-5",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "6.5",
    "orderIndex": 31,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst (zadanie 6). Z podanych odpowiedzi wybierz właściwą, zgodną z treścią tekstu (A, B, C albo D) dla pytania 6.5.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 6 · Tekst literacki (Bill Bryson, Notes from a Big Country)",
    "passage": "I went into one of my favourite local restaurants recently and sat down at a table near the door. The place was practically empty, so most of the tables were free. After a couple of minutes, a member of the staff came up to me and said, “I see you’ve seated yourself.”\n“Yes,” I replied.\n“Didn’t you see the ‘Please Wait to Be Seated’ sign?” she asked angrily.\nI’d been to that restaurant many times and, of course, I’d seen the sign before.\n“Gosh, I didn’t notice it,” I said.\n“Well, you may have to wait some time for the waiter to come to you,” she said.\nThere was no other customer within 50 feet, but that wasn’t the point. The point was that I had ignored the notice. Sometimes the American love of order goes too far.\nTo take another example, some years ago, America’s airlines began requiring passengers to present photographic identification when checking in for a domestic flight. The first time I heard of this was when I showed up to catch a plane at an airport 120 miles from my home.\n“I need to see your picture ID*,” said the check-in agent.\n“Really? I don’t think I have any,” I said and began emptying my pockets, and then pulling my cards from my wallet. In the end, I found an ID with my picture. It was an old driving licence.\n“I can’t accept it; it’s fifteen years old,” he said. “I need something with a recent picture of you.”\nI took a deep breath and searched my luggage. Finally, I remembered I had a copy of one of my books with a recent photo of me on the cover. I handed it to him proudly.\nHe looked at the book and then at the printed list of acceptable IDs. “Books are not on our list,” he said.\n“I’m sure it isn’t, but it’s still me. It couldn’t be more me.” I lowered my voice and looked closer at him. “Are you seriously suggesting that I ordered this book to be printed so I could get on a plane to Buffalo?”\nHe looked hard at me for another minute, then called a colleague. They exchanged opinions and called more people to discuss it. We ended up with a crowd of three check-in agents, their manager, the manager’s boss and two baggage handlers.\n“What is the point of all this anyway?” I said to the manager. “Why do you need a picture ID?”\n“It’s a Federal Aviation Administration rule,” he said.\n“But why is it a rule?”\n“You see the requirement is not simply to identify yourself, but to identify yourself in a way that precisely matches a written instruction,” he answered.\nIn the end, the manager told the agent to check me in, but warned me not to try anything like that again.\n\nNa podstawie: Bill Bryson, Notes from a Big Country\n\n* ID – identity document.",
    "mathExpression": "Which is the best title for the story?",
    "options": [
      {
        "key": "A",
        "label": "AN UNFORTUNATE MISTAKE ON BOARD"
      },
      {
        "key": "B",
        "label": "IMPROVED CUSTOMER SERVICE"
      },
      {
        "key": "C",
        "label": "PROBLEMS CAUSED BY RULES"
      },
      {
        "key": "D",
        "label": "A MISSED CHANCE"
      }
    ],
    "pdfPage": 13
  },
  {
    "id": "mjap-2024-p0a-z7-1",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "7.1",
    "orderIndex": 32,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst, z którego usunięto cztery zdania. Wybierz literę (A–E), którą oznaczono zdanie poprawnie uzupełniające lukę 7.1. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.",
    "requiresPdfReference": false,
    "passageTitle": "A BRILLIANT REPLY",
    "passage": "Did you know about the friendship between the two famous geniuses, the physicist Albert Einstein, and the silent movie star, Charlie Chaplin? It started during Einstein’s US tour in the early 1930s. 7.1. _____ His work as a scientist was so admired that he was even given the keys to the city! Later, he went to California in order to give a lecture at the California Institute of Technology. Because he was known as a huge film lover, he was invited to watch a film at Universal Studios. 7.2. _____ The man agreed to do so. Even though Einstein and Chaplin had exchanged letters, this was the first time the two geniuses met in person. Shortly after, they took a tour of Universal Studios. They also had lunch together, during which they talked about many serious social and political issues. 7.3. _____ For example, Einstein said to Chaplin, “What I most admire about your art is its universality. You don’t say a word, yet the world understands you!” 7.4. _____ He said, “True. But your glory is even greater! The whole world admires you, even though they don’t understand a word of what you say.”\n\nNa podstawie: www.openculture.com",
    "mathExpression": "Uzupełnienie luki 7.1:",
    "options": [
      {
        "key": "A",
        "label": "Chaplin went on tour of the USA at the same time."
      },
      {
        "key": "B",
        "label": "Chaplin’s reply to this was both intelligent and full of humour."
      },
      {
        "key": "C",
        "label": "The two extraordinary men also shared some amusing moments."
      },
      {
        "key": "D",
        "label": "He arrived in America in December 1930 and visited New York first."
      },
      {
        "key": "E",
        "label": "While there, he asked a film director to arrange a meeting with Chaplin."
      }
    ],
    "pdfPage": 14
  },
  {
    "id": "mjap-2024-p0a-z7-2",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "7.2",
    "orderIndex": 33,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst, z którego usunięto cztery zdania. Wybierz literę (A–E), którą oznaczono zdanie poprawnie uzupełniające lukę 7.2. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.",
    "requiresPdfReference": false,
    "passageTitle": "A BRILLIANT REPLY",
    "passage": "Did you know about the friendship between the two famous geniuses, the physicist Albert Einstein, and the silent movie star, Charlie Chaplin? It started during Einstein’s US tour in the early 1930s. 7.1. _____ His work as a scientist was so admired that he was even given the keys to the city! Later, he went to California in order to give a lecture at the California Institute of Technology. Because he was known as a huge film lover, he was invited to watch a film at Universal Studios. 7.2. _____ The man agreed to do so. Even though Einstein and Chaplin had exchanged letters, this was the first time the two geniuses met in person. Shortly after, they took a tour of Universal Studios. They also had lunch together, during which they talked about many serious social and political issues. 7.3. _____ For example, Einstein said to Chaplin, “What I most admire about your art is its universality. You don’t say a word, yet the world understands you!” 7.4. _____ He said, “True. But your glory is even greater! The whole world admires you, even though they don’t understand a word of what you say.”\n\nNa podstawie: www.openculture.com",
    "mathExpression": "Uzupełnienie luki 7.2:",
    "options": [
      {
        "key": "A",
        "label": "Chaplin went on tour of the USA at the same time."
      },
      {
        "key": "B",
        "label": "Chaplin’s reply to this was both intelligent and full of humour."
      },
      {
        "key": "C",
        "label": "The two extraordinary men also shared some amusing moments."
      },
      {
        "key": "D",
        "label": "He arrived in America in December 1930 and visited New York first."
      },
      {
        "key": "E",
        "label": "While there, he asked a film director to arrange a meeting with Chaplin."
      }
    ],
    "pdfPage": 14
  },
  {
    "id": "mjap-2024-p0a-z7-3",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "7.3",
    "orderIndex": 34,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst, z którego usunięto cztery zdania. Wybierz literę (A–E), którą oznaczono zdanie poprawnie uzupełniające lukę 7.3. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.",
    "requiresPdfReference": false,
    "passageTitle": "A BRILLIANT REPLY",
    "passage": "Did you know about the friendship between the two famous geniuses, the physicist Albert Einstein, and the silent movie star, Charlie Chaplin? It started during Einstein’s US tour in the early 1930s. 7.1. _____ His work as a scientist was so admired that he was even given the keys to the city! Later, he went to California in order to give a lecture at the California Institute of Technology. Because he was known as a huge film lover, he was invited to watch a film at Universal Studios. 7.2. _____ The man agreed to do so. Even though Einstein and Chaplin had exchanged letters, this was the first time the two geniuses met in person. Shortly after, they took a tour of Universal Studios. They also had lunch together, during which they talked about many serious social and political issues. 7.3. _____ For example, Einstein said to Chaplin, “What I most admire about your art is its universality. You don’t say a word, yet the world understands you!” 7.4. _____ He said, “True. But your glory is even greater! The whole world admires you, even though they don’t understand a word of what you say.”\n\nNa podstawie: www.openculture.com",
    "mathExpression": "Uzupełnienie luki 7.3:",
    "options": [
      {
        "key": "A",
        "label": "Chaplin went on tour of the USA at the same time."
      },
      {
        "key": "B",
        "label": "Chaplin’s reply to this was both intelligent and full of humour."
      },
      {
        "key": "C",
        "label": "The two extraordinary men also shared some amusing moments."
      },
      {
        "key": "D",
        "label": "He arrived in America in December 1930 and visited New York first."
      },
      {
        "key": "E",
        "label": "While there, he asked a film director to arrange a meeting with Chaplin."
      }
    ],
    "pdfPage": 14
  },
  {
    "id": "mjap-2024-p0a-z7-4",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "7.4",
    "orderIndex": 35,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst, z którego usunięto cztery zdania. Wybierz literę (A–E), którą oznaczono zdanie poprawnie uzupełniające lukę 7.4. Uwaga: jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej luki.",
    "requiresPdfReference": false,
    "passageTitle": "A BRILLIANT REPLY",
    "passage": "Did you know about the friendship between the two famous geniuses, the physicist Albert Einstein, and the silent movie star, Charlie Chaplin? It started during Einstein’s US tour in the early 1930s. 7.1. _____ His work as a scientist was so admired that he was even given the keys to the city! Later, he went to California in order to give a lecture at the California Institute of Technology. Because he was known as a huge film lover, he was invited to watch a film at Universal Studios. 7.2. _____ The man agreed to do so. Even though Einstein and Chaplin had exchanged letters, this was the first time the two geniuses met in person. Shortly after, they took a tour of Universal Studios. They also had lunch together, during which they talked about many serious social and political issues. 7.3. _____ For example, Einstein said to Chaplin, “What I most admire about your art is its universality. You don’t say a word, yet the world understands you!” 7.4. _____ He said, “True. But your glory is even greater! The whole world admires you, even though they don’t understand a word of what you say.”\n\nNa podstawie: www.openculture.com",
    "mathExpression": "Uzupełnienie luki 7.4:",
    "options": [
      {
        "key": "A",
        "label": "Chaplin went on tour of the USA at the same time."
      },
      {
        "key": "B",
        "label": "Chaplin’s reply to this was both intelligent and full of humour."
      },
      {
        "key": "C",
        "label": "The two extraordinary men also shared some amusing moments."
      },
      {
        "key": "D",
        "label": "He arrived in America in December 1930 and visited New York first."
      },
      {
        "key": "E",
        "label": "While there, he asked a film director to arrange a meeting with Chaplin."
      }
    ],
    "pdfPage": 14
  },
  {
    "id": "mjap-2024-p0a-z8-1",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "8.1",
    "orderIndex": 36,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Uzupełnij minidialog 8.1. Wybierz spośród podanych opcji brakującą wypowiedź (A, B albo C), tak aby otrzymać spójny i logiczny tekst.",
    "requiresPdfReference": false,
    "mathExpression": "X: Let’s take the lift.\nY: _____ We’ll have to use the stairs instead.",
    "options": [
      {
        "key": "A",
        "label": "It’s just here."
      },
      {
        "key": "B",
        "label": "It’s not working."
      },
      {
        "key": "C",
        "label": "It’s much faster."
      }
    ],
    "pdfPage": 15
  },
  {
    "id": "mjap-2024-p0a-z8-2",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "8.2",
    "orderIndex": 37,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Uzupełnij minidialog 8.2. Wybierz spośród podanych opcji brakującą wypowiedź (A, B albo C), tak aby otrzymać spójny i logiczny tekst.",
    "requiresPdfReference": false,
    "mathExpression": "X: Nice to see you, Dave. Sorry, Betty’s not at home at the moment.\nY: OK. _____\nX: But not earlier than 6 p.m. She’s gone to the doctor’s.",
    "options": [
      {
        "key": "A",
        "label": "She won’t be home any time soon."
      },
      {
        "key": "B",
        "label": "It’ll take me too long, I’m afraid."
      },
      {
        "key": "C",
        "label": "I’ll come back later, then."
      }
    ],
    "pdfPage": 15
  },
  {
    "id": "mjap-2024-p0a-z8-3",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "8.3",
    "orderIndex": 38,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Uzupełnij minidialog 8.3. Wybierz spośród podanych opcji brakującą wypowiedź (A, B albo C), tak aby otrzymać spójny i logiczny tekst.",
    "requiresPdfReference": false,
    "mathExpression": "X: Excuse me. _____\nY: It’s not mine. I only have this small bag.",
    "options": [
      {
        "key": "A",
        "label": "Who does this luggage belong to?"
      },
      {
        "key": "B",
        "label": "Where have you put my luggage?"
      },
      {
        "key": "C",
        "label": "Why didn’t you take any luggage?"
      }
    ],
    "pdfPage": 15
  },
  {
    "id": "mjap-2024-p0a-z9-1",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "9.1",
    "orderIndex": 39,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W zadaniu 9.1 spośród podanych opcji (A, B albo C) wybierz tę, która najlepiej oddaje sens wyróżnionego zdania.",
    "requiresPdfReference": false,
    "mathExpression": "Wyróżnione zdanie: Why don’t we take part in the competition?",
    "options": [
      {
        "key": "A",
        "label": "Why are we taking part in the competition?"
      },
      {
        "key": "B",
        "label": "What about taking part in the competition?"
      },
      {
        "key": "C",
        "label": "Which competition would you like to take part in?"
      }
    ],
    "pdfPage": 16
  },
  {
    "id": "mjap-2024-p0a-z9-2",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "9.2",
    "orderIndex": 40,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W zadaniu 9.2 spośród podanych opcji (A, B albo C) wybierz tę, która najlepiej oddaje sens wyróżnionego fragmentu zdania.",
    "requiresPdfReference": false,
    "mathExpression": "Zdanie: It is not necessary for you to help me if you are busy.\nWyróżniony fragment: „It is not necessary for you to help”",
    "options": [
      {
        "key": "A",
        "label": "You mustn’t help"
      },
      {
        "key": "B",
        "label": "You couldn’t help"
      },
      {
        "key": "C",
        "label": "You don’t need to help"
      }
    ],
    "pdfPage": 16
  },
  {
    "id": "mjap-2024-p0a-z9-3",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "9.3",
    "orderIndex": 41,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W zadaniu 9.3 spośród podanych opcji (A, B albo C) wybierz tę, która najlepiej oddaje sens wyróżnionego zdania.",
    "requiresPdfReference": false,
    "mathExpression": "Wyróżnione zdanie: He wasn’t strong enough to lift the suitcase.",
    "options": [
      {
        "key": "A",
        "label": "He was too weak to lift the suitcase."
      },
      {
        "key": "B",
        "label": "He lifted the suitcase although he was weak."
      },
      {
        "key": "C",
        "label": "He was so strong that he lifted the suitcase easily."
      }
    ],
    "pdfPage": 16
  },
  {
    "id": "mjap-2024-p0a-z9-4",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "9.4",
    "orderIndex": 42,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "W zadaniu 9.4 spośród podanych opcji (A, B albo C) wybierz tę, która najlepiej oddaje sens wyróżnionego fragmentu zdania.",
    "requiresPdfReference": false,
    "mathExpression": "Zdanie: When I was a teenager, I often played football but now I don’t. I’m too busy.\nWyróżniony fragment: „often played”",
    "options": [
      {
        "key": "A",
        "label": "wanted to play"
      },
      {
        "key": "B",
        "label": "used to play"
      },
      {
        "key": "C",
        "label": "had to play"
      }
    ],
    "pdfPage": 16
  },
  {
    "id": "mjap-2024-p0a-z10-1",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "10.1",
    "orderIndex": 43,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst. Uzupełnij go, wpisując w lukę 10.1 jeden wyraz z ramki w odpowiedniej formie, tak aby powstał spójny i logiczny tekst. Wymagana jest pełna poprawność gramatyczna i ortograficzna wpisywanego wyrazu. Uwaga: jeden wyraz z ramki został podany dodatkowo.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 10 · A PUB WITH CATS",
    "passage": "Wyrazy z ramki: attract | call | invite | jump\n\nThe Bag of Nails in Bristol, England, is not a typical pub. There are cats everywhere and there is a big sign warning visitors that dogs aren’t allowed inside. The Bag of Nails is often 10.1. _____ Bristol’s ‘cat pub’. The owner, Luke Daniels, says: “My pub is not a trendy cat café. The cats just happen to live here and they seem to be quite happy. The main 10.2. _____ in my pub is not the cats, but the room where guests can play lots of different board games.”\n\nBut how did the cats get there? Luke explains that the first one, Molly, was adopted by him when he became the owner of the pub 10 years ago. All the other cats were born in the pub. Now, fifteen cats are living there. Some of them surprise guests by suddenly 10.3. _____ onto the chairs. Others are shy and run upstairs to where Luke lives. There’s no doubt that the pub is very popular with cat lovers. Why not drop by when you’re in town?\n\nNa podstawie: www.atlasobscura.com",
    "mathExpression": "Wyrazy z ramki: attract | call | invite | jump\nLuka 10.1.: The Bag of Nails is often [___] Bristol’s ‘cat pub’.",
    "placeholder": "Wpisz dokładnie jeden wyraz...",
    "pdfPage": 17
  },
  {
    "id": "mjap-2024-p0a-z10-2",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "10.2",
    "orderIndex": 44,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst. Uzupełnij go, wpisując w lukę 10.2 jeden wyraz z ramki w odpowiedniej formie, tak aby powstał spójny i logiczny tekst. Wymagana jest pełna poprawność gramatyczna i ortograficzna wpisywanego wyrazu. Uwaga: jeden wyraz z ramki został podany dodatkowo.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 10 · A PUB WITH CATS",
    "passage": "Wyrazy z ramki: attract | call | invite | jump\n\nThe Bag of Nails in Bristol, England, is not a typical pub. There are cats everywhere and there is a big sign warning visitors that dogs aren’t allowed inside. The Bag of Nails is often 10.1. _____ Bristol’s ‘cat pub’. The owner, Luke Daniels, says: “My pub is not a trendy cat café. The cats just happen to live here and they seem to be quite happy. The main 10.2. _____ in my pub is not the cats, but the room where guests can play lots of different board games.”\n\nBut how did the cats get there? Luke explains that the first one, Molly, was adopted by him when he became the owner of the pub 10 years ago. All the other cats were born in the pub. Now, fifteen cats are living there. Some of them surprise guests by suddenly 10.3. _____ onto the chairs. Others are shy and run upstairs to where Luke lives. There’s no doubt that the pub is very popular with cat lovers. Why not drop by when you’re in town?\n\nNa podstawie: www.atlasobscura.com",
    "mathExpression": "Wyrazy z ramki: attract | call | invite | jump\nLuka 10.2.: The main [___] in my pub is not the cats, but the room where guests can play lots of different board games.",
    "placeholder": "Wpisz dokładnie jeden wyraz...",
    "pdfPage": 17
  },
  {
    "id": "mjap-2024-p0a-z10-3",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "10.3",
    "orderIndex": 45,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst. Uzupełnij go, wpisując w lukę 10.3 jeden wyraz z ramki w odpowiedniej formie, tak aby powstał spójny i logiczny tekst. Wymagana jest pełna poprawność gramatyczna i ortograficzna wpisywanego wyrazu. Uwaga: jeden wyraz z ramki został podany dodatkowo.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 10 · A PUB WITH CATS",
    "passage": "Wyrazy z ramki: attract | call | invite | jump\n\nThe Bag of Nails in Bristol, England, is not a typical pub. There are cats everywhere and there is a big sign warning visitors that dogs aren’t allowed inside. The Bag of Nails is often 10.1. _____ Bristol’s ‘cat pub’. The owner, Luke Daniels, says: “My pub is not a trendy cat café. The cats just happen to live here and they seem to be quite happy. The main 10.2. _____ in my pub is not the cats, but the room where guests can play lots of different board games.”\n\nBut how did the cats get there? Luke explains that the first one, Molly, was adopted by him when he became the owner of the pub 10 years ago. All the other cats were born in the pub. Now, fifteen cats are living there. Some of them surprise guests by suddenly 10.3. _____ onto the chairs. Others are shy and run upstairs to where Luke lives. There’s no doubt that the pub is very popular with cat lovers. Why not drop by when you’re in town?\n\nNa podstawie: www.atlasobscura.com",
    "mathExpression": "Wyrazy z ramki: attract | call | invite | jump\nLuka 10.3.: Some of them surprise guests by suddenly [___] onto the chairs.",
    "placeholder": "Wpisz dokładnie jeden wyraz...",
    "pdfPage": 17
  },
  {
    "id": "mjap-2024-p0a-z11-1",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "11.1",
    "orderIndex": 46,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Wykorzystując wyraz podany drukowanymi literami, uzupełnij zdanie 11.1 z luką, tak aby zachować sens zdania wyjściowego. W lukę można wpisać maksymalnie cztery wyrazy, wliczając wyraz już podany (bez zmiany jego formy). Wymagana jest pełna poprawność ortograficzna i gramatyczna.",
    "requiresPdfReference": false,
    "mathExpression": "Mobile phones cost as much as they did last year.\nWyraz: CHANGED\nThe prices of mobile phones [___] last year.",
    "placeholder": "Wpisz odpowiedź w języku angielskim (maks. 4 wyrazy)...",
    "pdfPage": 18
  },
  {
    "id": "mjap-2024-p0a-z11-2",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "11.2",
    "orderIndex": 47,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Wykorzystując wyraz podany drukowanymi literami, uzupełnij zdanie 11.2 z luką, tak aby zachować sens zdania wyjściowego. W lukę można wpisać maksymalnie cztery wyrazy, wliczając wyraz już podany (bez zmiany jego formy). Wymagana jest pełna poprawność ortograficzna i gramatyczna.",
    "requiresPdfReference": false,
    "mathExpression": "They might have problems with booking a flight to Paris at the last minute.\nWyraz: THEM\nIt might be difficult [___] a flight to Paris at the last minute.",
    "placeholder": "Wpisz odpowiedź w języku angielskim (maks. 4 wyrazy)...",
    "pdfPage": 18
  },
  {
    "id": "mjap-2024-p0a-z11-3",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "11.3",
    "orderIndex": 48,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Wykorzystując wyraz podany drukowanymi literami, uzupełnij zdanie 11.3 z luką, tak aby zachować sens zdania wyjściowego. W lukę można wpisać maksymalnie cztery wyrazy, wliczając wyraz już podany (bez zmiany jego formy). Wymagana jest pełna poprawność ortograficzna i gramatyczna.",
    "requiresPdfReference": false,
    "mathExpression": "May I borrow your chemistry book?\nWyraz: MIND\nDo you [___] borrow your chemistry book?",
    "placeholder": "Wpisz odpowiedź w języku angielskim (maks. 4 wyrazy)...",
    "pdfPage": 18
  },
  {
    "id": "mjap-2024-p0a-z12",
    "sheetId": "ang-2024-f2023-podst-maj-a",
    "taskNumber": "12",
    "orderIndex": 49,
    "type": "open",
    "maxPoints": 12,
    "prompt": "Właśnie wróciłeś(-aś) z wycieczki, na którą postanowiłeś(-aś) wybrać się w pojedynkę – bez towarzystwa. We wpisie na swoim blogu:\n• poinformuj, dokąd się wybrałeś(-aś), i wyjaśnij, dlaczego zdecydowałeś(-aś) się pojechać w pojedynkę\n• zrelacjonuj nieoczekiwane spotkanie, które miało miejsce w trakcie wycieczki\n• opisz pamiątkę przywiezioną z wycieczki\n• doradź czytelnikom bloga, o czym muszą pamiętać, gdy wybierają się na wycieczkę w pojedynkę.\n\nNapisz swoją wypowiedź w języku angielskim. Rozwiń swoją wypowiedź w każdym z czterech podpunktów, tak aby osoba nieznająca polecenia w języku polskim uzyskała wszystkie wskazane w nim informacje. Długość wypowiedzi powinna wynosić od 80 do 130 wyrazów (nie licząc wyrazów podanych na początku wypowiedzi).",
    "requiresPdfReference": false,
    "mathExpression": "Początek czystopisu:\nHi, everyone!\nI’m back from my trip. I went on it all by myself.",
    "placeholder": "Kontynuuj wpis na blogu w języku angielskim (rozwiń wszystkie 4 podpunkty, 80–130 wyrazów)...",
    "openLabel": "Twoja wypowiedź pisemna (zadanie otwarte)",
    "showWordCount": true,
    "wordCountRange": "80–130 wyrazów",
    "pdfPage": 19
  }
];

  const ANSWER_KEYS = {
  "mjap-2024-p0a-z1-1": {
    "taskId": "mjap-2024-p0a-z1-1",
    "officialAnswer": "F",
    "acceptedValues": [
      "F"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: F.",
      "steps": [
        "Odsłuchaj rozmowę ze Stellą w nagraniu CKE (Zadanie 1).",
        "II.5) Zdający znajduje w wypowiedzi określone informacje — z treści nagrania wynika, że stwierdzenie o doradzaniu znajomemu zdawania egzaminu na taksówkarza jest fałszywe (F)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z1-2": {
    "taskId": "mjap-2024-p0a-z1-2",
    "officialAnswer": "F",
    "acceptedValues": [
      "F"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: F.",
      "steps": [
        "Odsłuchaj rozmowę ze Stellą w nagraniu CKE (Zadanie 1).",
        "II.5) Zdający znajduje w wypowiedzi określone informacje — informacja o problemach ze zdaniem egzaminu „The Knowledge” jest niezgodna z nagraniem (F)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z1-3": {
    "taskId": "mjap-2024-p0a-z1-3",
    "officialAnswer": "T",
    "acceptedValues": [
      "T"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: T.",
      "steps": [
        "Odsłuchaj rozmowę ze Stellą w nagraniu CKE (Zadanie 1).",
        "II.5) Zdający znajduje w wypowiedzi określone informacje — rozmówczyni potwierdza, że nie przeszkadza jej praca w nocy (T)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z1-4": {
    "taskId": "mjap-2024-p0a-z1-4",
    "officialAnswer": "T",
    "acceptedValues": [
      "T"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: T.",
      "steps": [
        "Odsłuchaj rozmowę ze Stellą w nagraniu CKE (Zadanie 1).",
        "II.5) Zdający znajduje w wypowiedzi określone informacje — z wypowiedzi wynika, że Stella jest zadowolona z zarobków (T)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z1-5": {
    "taskId": "mjap-2024-p0a-z1-5",
    "officialAnswer": "T",
    "acceptedValues": [
      "T"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: T.",
      "steps": [
        "Odsłuchaj rozmowę ze Stellą w nagraniu CKE (Zadanie 1).",
        "II.5) Zdający znajduje w wypowiedzi określone informacje — Stella lubi rozmawiać z pasażerami (T)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z2-1": {
    "taskId": "mjap-2024-p0a-z2-1",
    "officialAnswer": "F",
    "acceptedValues": [
      "F"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: F.",
      "steps": [
        "Odsłuchaj pierwszą wypowiedź w Zadaniu 2 na nagraniu CKE.",
        "II.4) Zdający określa kontekst wypowiedzi — mówca oprowadza zwiedzających po miejscu (is giving visitors a tour of a place)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z2-2": {
    "taskId": "mjap-2024-p0a-z2-2",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: D.",
      "steps": [
        "Odsłuchaj drugą wypowiedź w Zadaniu 2 na nagraniu CKE.",
        "II.2) Zdający określa główną myśl wypowiedzi — mówca opowiada o pomyśle, który nie odniósł sukcesu (talks about an idea which wasn’t successful)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z2-3": {
    "taskId": "mjap-2024-p0a-z2-3",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "Odsłuchaj trzecią wypowiedź w Zadaniu 2 na nagraniu CKE.",
        "II.3) Zdający określa intencje nadawcy/autora wypowiedzi — mówca zachęca słuchaczy do zakupu konkretnego produktu (encourages listeners to buy a certain product)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z2-4": {
    "taskId": "mjap-2024-p0a-z2-4",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: A.",
      "steps": [
        "Odsłuchaj czwartą wypowiedź w Zadaniu 2 na nagraniu CKE.",
        "II.3) Zdający określa intencje nadawcy/autora wypowiedzi — mówca zaprasza słuchaczy na weekendowe warsztaty (invites listeners to take part in a weekend workshop)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z2-5": {
    "taskId": "mjap-2024-p0a-z2-5",
    "officialAnswer": "E",
    "acceptedValues": [
      "E"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: E.",
      "steps": [
        "Odsłuchaj piątą wypowiedź w Zadaniu 2 na nagraniu CKE.",
        "II.7) Zdający wyciąga wnioski wynikające z informacji zawartych w wypowiedzi — mówca jest zadowolony z wyników konkursu (is pleased with the results of a competition)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z3-1": {
    "taskId": "mjap-2024-p0a-z3-1",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: A.",
      "steps": [
        "Odsłuchaj Tekst 1 w Zadaniu 3 na nagraniu CKE.",
        "II.5) Zdający znajduje w wypowiedzi określone informacje — w torbie kobiety znaleziono ubrania (clothes)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z3-2": {
    "taskId": "mjap-2024-p0a-z3-2",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "Odsłuchaj Tekst 1 w Zadaniu 3 na nagraniu CKE.",
        "II.4) Zdający określa kontekst wypowiedzi — kobieta rozmawiająca z policjantem jest sprzedawczynią w sklepie (a shop assistant)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z3-3": {
    "taskId": "mjap-2024-p0a-z3-3",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: B.",
      "steps": [
        "Odsłuchaj Tekst 2 w Zadaniu 3 na nagraniu CKE.",
        "II.5) Zdający znajduje w wypowiedzi określone informacje — Julian i jego żona mieszkali i pracowali w zamku (They lived and worked in a castle)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z3-4": {
    "taskId": "mjap-2024-p0a-z3-4",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "Odsłuchaj Tekst 2 w Zadaniu 3 na nagraniu CKE.",
        "II.5) Zdający znajduje w wypowiedzi określone informacje — w czasie pobytu w zamku para NIE mogła korzystać z oświetlenia elektrycznego (use electric lights)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z3-5": {
    "taskId": "mjap-2024-p0a-z3-5",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: B.",
      "steps": [
        "Odsłuchaj końcówkę Tekstu 2 w Zadaniu 3 na nagraniu CKE.",
        "II.3) Zdający określa intencje nadawcy/autora wypowiedzi — Julian wyraża opinię o miejscu, w którym można odpocząć (expresses his opinion about a place where you can relax)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z4-1": {
    "taskId": "mjap-2024-p0a-z4-1",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "Akapit 4.1 opisuje pomysł utworzenia podwodnego muzeum rzeźb jako alternatywy dla nurków, aby chronić zagrożoną rafę koralową ('protect the endangered coral reef').",
        "Odpowiada to nagłówkowi C: AN IDEA TO SAVE A PLACE OF NATURAL BEAUTY."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z4-2": {
    "taskId": "mjap-2024-p0a-z4-2",
    "officialAnswer": "E",
    "acceptedValues": [
      "E"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: E.",
      "steps": [
        "Akapit 4.2 przedstawia rzeźby wzorowane na mieszkańcach i przedstawiające różne postacie (uśmiechnięta dziewczynka, sześcioro biznesmenów, zmęczony mężczyzna przy biurku).",
        "Odpowiada to nagłówkowi E: SCULPTURES SHOWING DIFFERENT PEOPLE."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z4-3": {
    "taskId": "mjap-2024-p0a-z4-3",
    "officialAnswer": "F",
    "acceptedValues": [
      "F"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: F.",
      "steps": [
        "Akapit 4.3 wymienia różne sposoby zwiedzania muzeum: snorkeling, nurkowanie z akwalungiem, rejs łodzią ze szklanym dnem lub wycieczkę łączoną.",
        "Odpowiada to nagłówkowi F: VARIOUS WAYS TO VIEW THE SCULPTURES."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z4-4": {
    "taskId": "mjap-2024-p0a-z4-4",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: D.",
      "steps": [
        "Akapit 4.4 zawiera praktyczne porady (planowanie transportu, organizacja przez hotel) oraz zasady bezpieczeństwa i ochrony środowiska (szkolenie bez licencji, zakaz dotykania rzeźb, krem przyjazny dla środowiska).",
        "Odpowiada to nagłówkowi D: RULES AND ADVICE FOR UNDERWATER VISITORS."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z5-1": {
    "taskId": "mjap-2024-p0a-z5-1",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 6, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: D.",
      "steps": [
        "Tekst D ma formę kwestionariusza z pytaniami o preferencje rowerzysty (szybko czy bezpiecznie, gładkie czy wyboiste trasy, wygląd, napęd elektryczny)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z5-2": {
    "taskId": "mjap-2024-p0a-z5-2",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 6, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "Tekst C to oferta weekendowego kursu praktycznego dla rowerzystów chcących nabrać pewności w jeździe po mieście, także po zmroku i w złej pogodzie, oraz nauczyć się serwisowania roweru."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z5-3": {
    "taskId": "mjap-2024-p0a-z5-3",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 6, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: A.",
      "steps": [
        "Tekst A opisuje, jak holenderska firma VanMoof rozwiązała problem mniejszych zysków spowodowanych uszkodzeniami rowerów w transporcie ('not making as much money as they had expected... came up with a cheaper idea')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z5-4": {
    "taskId": "mjap-2024-p0a-z5-4",
    "officialAnswer": "an electric one / an electric bike/bicycle",
    "acceptedValues": [
      "an electric one",
      "a electric one",
      "the electric one",
      "electric one",
      "an electric bike",
      "a electric bike",
      "the electric bike",
      "electric bike",
      "an electric bicycle",
      "a electric bicycle",
      "the electric bicycle",
      "electric bicycle",
      "an electric",
      "a electric",
      "the electric",
      "electric",
      "an electrical bike",
      "a electrical bike",
      "the electrical bike",
      "electrical bike",
      "an electrical one",
      "electrical one",
      "an electrical bicycle",
      "electrical bicycle",
      "an electric vehicle",
      "a electric vehicle",
      "the electric vehicle",
      "electric vehicle",
      "an ev",
      "a ev",
      "the ev",
      "ev",
      "an e-bike",
      "a e-bike",
      "the e-bike",
      "e-bike",
      "an ebike",
      "ebike",
      "an e bike",
      "e bike",
      "a motor bike",
      "an motor bike",
      "the motor bike",
      "motor bike",
      "a motorbike",
      "motorbike",
      "an electric motorbike",
      "electric motorbike",
      "a bike with electric motor",
      "a bike with electric engine",
      "bike with electric motor",
      "bike with electric engine",
      "bike with an electric motor",
      "bike with an electric engine",
      "a great electric bike",
      "great electric bike",
      "a fantastic electric bike",
      "fantastic electric bike",
      "a cheaper electric bike",
      "cheaper electric bike",
      "an ecological bike",
      "a ecological bike",
      "the ecological bike",
      "ecological bike",
      "a great electric one",
      "a fantastic electric one",
      "a cheaper electric one",
      "an electric cycle",
      "a electric cycle",
      "the electric cycle",
      "electric cycle",
      "an electric two-wheeler",
      "a electric two-wheeler",
      "the electric two-wheeler",
      "electric two-wheeler",
      "an electric two wheeler",
      "electric two wheeler",
      "a new electric bike",
      "an new electric bike",
      "the new electric bike",
      "new electric bike",
      "a new electric one",
      "a new electric bicycle"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 7–8)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna, komunikatywna i precyzyjna odpowiedź w języku angielskim (maks. 5 wyrazów), spójna z luką.",
      "0 pkt – odpowiedź niezgodna z tekstem (np. 'city bike', 'an electronic bike'), nieprecyzyjna, błędna ortograficznie w wyrazach wysokiej frekwencji (electric, bike, bicycle) lub przekraczająca limit 5 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: an electric one / an electric bike/bicycle.",
      "steps": [
        "Odniesienie do Tekstu B: 'You can take your standard bike there and it will be turned into an electric one'.",
        "Zgodnie z zasadami CKE (str. 7–8): wymagany jest poprawny zapis wyrazów electric, bike, bicycle; akceptowane są m.in. 'an electric one', 'an electric bike/bicycle', 'an e-bike', '(a) motor bike', 'an electric cycle/two-wheeler', a także pominięcie lub błędny przedimek."
      ],
      "pointsBreakdown": "1 pkt — akceptowane również inne merytorycznie poprawne odpowiedzi spełniające kryteria CKE."
    }
  },
  "mjap-2024-p0a-z5-5": {
    "taskId": "mjap-2024-p0a-z5-5",
    "officialAnswer": "fast / very fast",
    "acceptedValues": [
      "fast",
      "very fast",
      "as fast as others",
      "as fast as other bikes",
      "so fast as other types",
      "as fast as other types",
      "so fast as others",
      "so fast as other bikes",
      "so fast as other ones",
      "as fast as other ones",
      "as fast as the others",
      "as fast as different bikes",
      "so fast as different bikes",
      "fast as other bikes",
      "fast like other bikes",
      "fast as others",
      "fast like others",
      "as fast like other bikes",
      "faster",
      "much faster",
      "faster than other bikes",
      "faster than others",
      "faster than other ones",
      "much faster than other bikes",
      "much faster than others",
      "quickest on the road",
      "the quickest on the road",
      "fastest on the road",
      "the fastest on the road",
      "the fastest ones",
      "fastest ones",
      "the fastest",
      "fastest",
      "fast compared to other bikes",
      "fast comparing to other bikes",
      "fast compared to others",
      "fast comparing to others",
      "aren't fast",
      "are not fast",
      "aren't very fast",
      "are not very fast",
      "speedy",
      "quick",
      "swift",
      "very speedy",
      "very quick",
      "very swift",
      "as quick as others",
      "as quick as other bikes",
      "quicker",
      "much quicker",
      "quicker than other bikes",
      "quicker than others",
      "the quickest",
      "the quickest ones",
      "quickest ones",
      "quickest",
      "too fast",
      "really fast",
      "so fast",
      "that fast",
      "as fast",
      "too quick",
      "really quick",
      "so quick",
      "that quick",
      "as quick",
      "riding fast",
      "the fastest one"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 8–9)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna, komunikatywna i precyzyjna odpowiedź w języku angielskim (maks. 5 wyrazów), spójna z luką.",
      "0 pkt – odpowiedź niezgodna z tekstem (np. 'slow'), niejasna (np. 'fast than other bikes', 'so quickly'), błędna ortograficznie w wyrazach fast, quick, other lub przekraczająca limit 5 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: fast / very fast.",
      "steps": [
        "Odniesienie do Tekstu D: 'They’re slower than other bikes but very comfortable and easy to get on and off.'",
        "Ponieważ zdanie przed luką brzmi 'These bikes aren’t [___]', należy wskazać, że nie są szybkie lub tak szybkie jak inne rowery (np. 'fast', 'very fast', 'as fast as other bikes', 'faster than other bikes', 'speedy/quick/swift')."
      ],
      "pointsBreakdown": "1 pkt — akceptowane również inne merytorycznie poprawne odpowiedzi spełniające kryteria CKE."
    }
  },
  "mjap-2024-p0a-z5-6": {
    "taskId": "mjap-2024-p0a-z5-6",
    "officialAnswer": "box / packaging / box with the bike inside / packaging with the bike inside",
    "acceptedValues": [
      "box",
      "packaging",
      "box with the bike inside",
      "packaging with the bike inside",
      "box they send",
      "packaging they send",
      "box it'll arrive in",
      "box it will arrive in",
      "box it arrives in",
      "box that it comes in",
      "box it comes in",
      "box containing it",
      "packaging containing it",
      "package containing it",
      "parcel containing it",
      "shape and size of box",
      "size and shape of box",
      "shape of the package",
      "shape of the box",
      "size of the box",
      "size of the package",
      "box is large so it",
      "package",
      "parcel",
      "the box",
      "the packaging",
      "the package",
      "the parcel",
      "box where the bike is",
      "box it will be in",
      "box it'll be in",
      "box that contains the bike",
      "box that contains a bike",
      "box containing the bike",
      "box containing a bike",
      "box with the bike",
      "box with a bike",
      "box with my bike inside",
      "box with a bike inside",
      "box with it inside",
      "new packaging",
      "packaging of the bike",
      "package with the bike",
      "package with my bike",
      "parcel with the bike",
      "parcel with my bike",
      "box for the bike",
      "box for my bike"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 9–10)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna, komunikatywna i precyzyjna odpowiedź w języku angielskim (maks. 5 wyrazów), spójna z luką.",
      "0 pkt – odpowiedź niezgodna z tekstem (np. 'packet'), nielogiczna (np. 'bike', 'boxes') lub przekraczająca limit 5 wyrazów; wymagany poprawny zapis wyrazu box."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: box / packaging / box with the bike inside / packaging with the bike inside.",
      "steps": [
        "Odniesienie do Tekstu A: firma wysyła rowery w pudłach o rozmiarze i kształcie dużych telewizorów ('boxes which are the same size and shape as those used for very large TVs... new packaging').",
        "Zgodnie z zasadami CKE (str. 9–10): kluczowe jest wskazanie paczki/pudełka/opakowania w liczbie pojedynczej (po 'the' przed luką), np. 'box', 'packaging', 'package', 'parcel', 'box with the bike inside'."
      ],
      "pointsBreakdown": "1 pkt — akceptowane również inne merytorycznie poprawne odpowiedzi spełniające kryteria CKE."
    }
  },
  "mjap-2024-p0a-z5-7": {
    "taskId": "mjap-2024-p0a-z5-7",
    "officialAnswer": "the weather is bad / there is bad weather / there are bad weather conditions",
    "acceptedValues": [
      "the weather is bad",
      "weather is bad",
      "there is bad weather",
      "there's bad weather",
      "there are bad weather conditions",
      "bad weather conditions appear",
      "bad weather conditions occur",
      "in bad weather",
      "in bad weather conditions",
      "it is snowing",
      "it's snowing",
      "it snows",
      "it rains a lot",
      "it is raining",
      "it's raining",
      "it rains",
      "it is raining heavily",
      "it's raining heavily",
      "anything bad happens",
      "anything happens",
      "some problems happen",
      "problems happen",
      "my chain breaks",
      "my tyre breaks",
      "my tire breaks",
      "a chain breaks",
      "a tyre breaks",
      "a tire breaks",
      "the chain breaks",
      "the tyre breaks",
      "the tire breaks",
      "the tires need changing",
      "the tyres need changing",
      "tires need changing",
      "tyres need changing",
      "my tyres need changing",
      "my tires need changing",
      "i need to change tyres",
      "i need to change tires",
      "i am riding in city",
      "i'm riding in the city",
      "i ride in the city",
      "i ride on the streets",
      "i am riding on streets",
      "i'm riding on the streets",
      "i ride on streets",
      "the weather is poor",
      "the weather is difficult",
      "weather is poor",
      "weather is difficult",
      "the weather is terrible",
      "the weather is awful",
      "the weather isn't good",
      "the weather is not good",
      "weather isn't good",
      "weather is not good",
      "the weather conditions aren't good",
      "weather conditions aren't good",
      "the weather conditions get bad",
      "weather conditions get bad",
      "there's a bad weather conditions",
      "outside is a bad weather",
      "the weather won't be good",
      "the weather conditions is bad",
      "is bad weather",
      "is a bad weather",
      "it's bad weather",
      "it's a bad weather",
      "it is bad weather",
      "it is a bad weather",
      "are bad weather conditions",
      "there is bad weather condition",
      "it is bad weather conditions",
      "it's bad weather conditions"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 10–11)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna, komunikatywna i precyzyjna odpowiedź w języku angielskim (maks. 5 wyrazów), spójna ze spójnikiem 'when' przed luką.",
      "0 pkt – odpowiedź nieprecyzyjna (np. 'there are weather conditions'), niespójna ze spójnikiem 'when' (np. samo 'bad weather'), błędna ortograficznie zmieniająca znaczenie (np. 'brakes' zamiast 'breaks') lub błędny zapis wyrazów weather, bad, ride."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: the weather is bad / there is bad weather / there are bad weather conditions.",
      "steps": [
        "Odniesienie do Tekstu C: kurs dotyczy pewności jazdy nawet w złych warunkach pogodowych ('even in bad weather conditions'), gdy coś niespodziewanego się wydarzy ('anything that might happen') lub trzeba wymienić oponę/wyczyścić łańcuch.",
        "Zgodnie z zasadami CKE (str. 10–11): wymagana jest spójność z fragmentem 'at night or when [___]' — poprawne są np. 'the weather is bad', 'there is bad weather', 'there are bad weather conditions', 'it rains a lot', 'in bad weather'."
      ],
      "pointsBreakdown": "1 pkt — akceptowane również inne merytorycznie poprawne odpowiedzi spełniające kryteria CKE."
    }
  },
  "mjap-2024-p0a-z6-1": {
    "taskId": "mjap-2024-p0a-z6-1",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 12, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: D.",
      "steps": [
        "W restauracji pracownica podeszła ze złością, ponieważ autor sam usiadł przy stoliku mimo tabliczki 'Please Wait to Be Seated' ('I see you’ve seated yourself... Didn’t you see the sign? she asked angrily').",
        "Odpowiada to opcji D: 'had chosen a seat in the restaurant himself'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z6-2": {
    "taskId": "mjap-2024-p0a-z6-2",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 12, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "Na lotnisku agent odprawy odmówił przyjęcia starego prawa jazdy ('I can’t accept it; it’s fifteen years old'), a potem także książki ('Books are not on our list').",
        "Autorowi powiedziano więc, że przedstawiony dokument tożsamości jest nieakceptowalny (opcja C)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z6-3": {
    "taskId": "mjap-2024-p0a-z6-3",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 12, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: B.",
      "steps": [
        "Agent zażądał aktualnego zdjęcia ('I need something with a recent picture of you'), więc autor wręczył mu egzemplarz własnej książki z niedawnym zdjęciem na okładce ('a recent photo of me on the cover').",
        "Celem było potwierdzenie tożsamości aktualną fotografią (opcja B)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z6-4": {
    "taskId": "mjap-2024-p0a-z6-4",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 12, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: A.",
      "steps": [
        "W ostatnim zdaniu kierownik pozwolił odprawić autora, ale ostrzegł go, by nigdy więcej nie próbował czegoś podobnego ('warned me not to try anything like that again').",
        "Oznacza to nakaz przestrzegania przepisów w przyszłości (opcja A: 'follow the regulations in the future')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z6-5": {
    "taskId": "mjap-2024-p0a-z6-5",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 12, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "Oba przykłady w tekście (sztywna zasada 'Please Wait to Be Seated' w pustej restauracji oraz rygorystyczne przepisy FAA o dokumentach ze zdjęciem na lotnisku) ilustrują problemy wynikające ze ślepego trzymania się reguł.",
        "Najlepszym tytułem jest C: PROBLEMS CAUSED BY RULES."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z7-1": {
    "taskId": "mjap-2024-p0a-z7-1",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: D.",
      "steps": [
        "Zdanie przed luką wspomina o podróży Einsteina po USA na początku lat 30., a po luce o wręczeniu kluczy do miasta i późniejszym wyjeździe do Kalifornii.",
        "Zdanie D ('He arrived in America in December 1930 and visited New York first.') naturalnie wprowadza Nowy Jork jako pierwsze miasto."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z7-2": {
    "taskId": "mjap-2024-p0a-z7-2",
    "officialAnswer": "E",
    "acceptedValues": [
      "E"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: E.",
      "steps": [
        "Przed luką Einstein zostaje zaproszony do Universal Studios, a po luce czytamy: 'The man agreed to do so.' oraz o pierwszym spotkaniu z Chaplinem.",
        "Zaimek 'The man' odnosi się do reżysera filmowego ze zdania E ('While there, he asked a film director to arrange a meeting with Chaplin.')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z7-3": {
    "taskId": "mjap-2024-p0a-z7-3",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "Poprzednie zdanie mówi o poważnych tematach społecznych i politycznych ('serious social and political issues'), a zdanie po luce podaje przykład żartobliwej wymiany zdań ('For example...').",
        "Zdanie C ('The two extraordinary men also shared some amusing moments.') stanowi logiczne przejście."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z7-4": {
    "taskId": "mjap-2024-p0a-z7-4",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: B.",
      "steps": [
        "Po komplementach Einsteina następuje przytoczenie słów Chaplina ('He said, “True. But your glory is even greater!...”').",
        "Zapowiada je zdanie B: 'Chaplin’s reply to this was both intelligent and full of humour.'"
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z8-1": {
    "taskId": "mjap-2024-p0a-z8-1",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: B.",
      "steps": [
        "Skoro rozmówcy muszą skorzystać ze schodów zamiast windy ('We’ll have to use the stairs instead'), przyczyną jest to, że winda nie działa ('It’s not working.')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z8-2": {
    "taskId": "mjap-2024-p0a-z8-2",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "Po informacji, że Betty nie ma w domu, X doprecyzowuje: 'But not earlier than 6 p.m.' — jest to logiczna reakcja na zapowiedź powrotu później ('I’ll come back later, then.')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z8-3": {
    "taskId": "mjap-2024-p0a-z8-3",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: A.",
      "steps": [
        "Odpowiedź Y brzmi: 'It’s not mine. I only have this small bag.' — pasuje bezpośrednio do pytania o właściciela bagażu ('Who does this luggage belong to?')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z9-1": {
    "taskId": "mjap-2024-p0a-z9-1",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: B.",
      "steps": [
        "Pytanie 'Why don’t we + bezokolicznik?' wyraża propozycję — ten sam sens ma konstrukcja 'What about + -ing?' ('What about taking part in the competition?')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z9-2": {
    "taskId": "mjap-2024-p0a-z9-2",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "'It is not necessary for you to help' oznacza brak konieczności/obowiązku — odpowiada temu 'You don’t need to help' (natomiast 'mustn’t' oznacza zakaz)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z9-3": {
    "taskId": "mjap-2024-p0a-z9-3",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: A.",
      "steps": [
        "Zdanie 'He wasn’t strong enough to lift the suitcase' oznacza, że nie miał dość siły, aby podnieść walizkę, czyli był na to zbyt słaby ('He was too weak to lift the suitcase.')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z9-4": {
    "taskId": "mjap-2024-p0a-z9-4",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13, Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna odpowiedź.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: B.",
      "steps": [
        "Często wykonywana w przeszłości czynność, która już nie ma miejsca ('often played... but now I don’t'), wyrażana jest przez konstrukcję 'used to + bezokolicznik' ('used to play')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z10-1": {
    "taskId": "mjap-2024-p0a-z10-1",
    "officialAnswer": "called",
    "acceptedValues": [
      "called"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 14)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – wyraz poprawny gramatycznie i ortograficznie.",
      "0 pkt – wyraz niepoprawny lub błąd ortograficzny (np. błędne: 'calling', 'calls', 'called in', 'being called')."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: called.",
      "steps": [
        "Konstrukcja strony biernej w Present Simple ('is often called' — jest często nazywany) wymaga imiesłowu biernego od czasownika 'call', czyli 'called'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z10-2": {
    "taskId": "mjap-2024-p0a-z10-2",
    "officialAnswer": "attraction",
    "acceptedValues": [
      "attraction"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 14)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – wyraz poprawny gramatycznie i ortograficznie.",
      "0 pkt – wyraz niepoprawny lub błąd ortograficzny (np. błędne: 'attractions', 'attractive', 'attracting')."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: attraction.",
      "steps": [
        "Po określniku i przymiotniku 'The main' oraz przed czasownikiem 'is' w liczbie pojedynczej potrzebny jest rzeczownik w liczbie pojedynczej od czasownika 'attract' — 'attraction' (główna atrakcja)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z10-3": {
    "taskId": "mjap-2024-p0a-z10-3",
    "officialAnswer": "jumping",
    "acceptedValues": [
      "jumping"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 14)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – wyraz poprawny gramatycznie i ortograficznie.",
      "0 pkt – wyraz niepoprawny lub błąd ortograficzny (np. błędne: 'is/are jumping', 'jumped', 'jumps')."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: jumping.",
      "steps": [
        "Po przyimku 'by' ('surprise guests by suddenly [___] onto the chairs') czasownik przyjmuje formę gerund (-ing), czyli 'jumping' (wskakując)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z11-1": {
    "taskId": "mjap-2024-p0a-z11-1",
    "officialAnswer": "have not changed since / haven't changed since / haven't changed from",
    "acceptedValues": [
      "have not changed since",
      "have not changed from",
      "haven't changed since",
      "haven't changed from",
      "haven't changed compared to",
      "haven't changed comparing to",
      "haven't changed compared with",
      "aren't changed compared to",
      "aren't changed comparing to",
      "haven't been changed since",
      "haven't changed during the",
      "haven't changed in the",
      "haven't changed for the",
      "haven't changed over the",
      "weren't changed since",
      "weren't changed from",
      "were not changed since",
      "were not changed from",
      "weren't changed during the",
      "didn't get changed since",
      "didn't get changed from",
      "remained not changed since",
      "remained not changed from"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 15)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – fragment całkowicie poprawny gramatycznie i ortograficznie (maks. 4 wyrazy, z niezmienionym wyrazem CHANGED).",
      "0 pkt – błąd gramatyczny/ortograficzny (np. 'hasn’t changed', 'didn’t change since', 'haven’t changed since the', 'weren’t changed' bez przyimka) lub przekroczony limit 4 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: have not changed since / haven't changed since / haven't changed from.",
      "steps": [
        "Podmiot 'The prices of mobile phones' jest w liczbie mnogiej, więc wymaga czasownika posiłkowego 'have' (nie 'has').",
        "Brak zmiany od ubiegłego roku do teraz oddaje Present Perfect + 'since'/'from' ('have not/haven’t changed since/from last year'). CKE (str. 15) akceptuje również m.in. 'haven’t changed during/in/for/over the', 'haven’t changed compared/comparing to', 'weren’t changed since/from'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z11-2": {
    "taskId": "mjap-2024-p0a-z11-2",
    "officialAnswer": "for them to book / for them to reserve",
    "acceptedValues": [
      "for them to book",
      "for them to reserve"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 15)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – fragment całkowicie poprawny gramatycznie i ortograficznie (maks. 4 wyrazy, z niezmienionym wyrazem THEM).",
      "0 pkt – błąd gramatyczny/ortograficzny (np. 'to them to book', 'booking for them', 'for them to take/catch/get') lub przekroczony limit 4 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: for them to book / for them to reserve.",
      "steps": [
        "Po przymiotniku 'difficult' używamy konstrukcji 'for + osoba + to + bezokolicznik', czyli 'for them to book' (lub 'for them to reserve') przed 'a flight'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z11-3": {
    "taskId": "mjap-2024-p0a-z11-3",
    "officialAnswer": "mind if I / mind it if I / mind letting me / mind allowing me to",
    "acceptedValues": [
      "mind if i",
      "mind it if i",
      "mind letting me",
      "mind allowing me to"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 15–16)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – fragment całkowicie poprawny gramatycznie i ortograficznie (maks. 4 wyrazy, z niezmienionym wyrazem MIND).",
      "0 pkt – błąd gramatyczny/ortograficzny (np. 'mind if I’ll', 'mind if I could', 'mind to let me', 'mind letting me to') lub przekroczony limit 4 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: mind if I / mind it if I / mind letting me / mind allowing me to.",
      "steps": [
        "Uprzejma prośba z użyciem 'Do you mind...' przed bezokolicznikiem 'borrow' wymaga struktury 'mind if I' / 'mind it if I' (w czasie teraźniejszym, nie 'will'/'could') albo 'mind letting me' / 'mind allowing me to'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0a-z12": {
    "taskId": "mjap-2024-p0a-z12",
    "officialAnswer": "Wypowiedź otwarta (0–12 pkt): Treść 0–5, Spójność i logika wypowiedzi 0–2, Zakres środków językowych 0–3, Poprawność środków językowych 0–2.",
    "acceptedValues": [],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 17–33)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "Treść (0–5 pkt): ocena, do ilu z 4 podpunktów zdający się odniósł i ile rozwinął w zadowalającym stopniu (tabela CKE str. 18).",
      "Spójność i logika wypowiedzi (0–2 pkt): klarowność i powiązania leksykalno-gramatyczne wewnątrz zdań i między zdaniami/akapitami oraz połączenie z podanym początkiem.",
      "Zakres środków językowych (0–3 pkt): zróżnicowane słownictwo i struktury gramatyczne na poziomie B1 lub wyższym oraz liczne precyzyjne sformułowania.",
      "Poprawność środków językowych (0–2 pkt): błędy gramatyczne, leksykalne i ortograficzne oraz ich wpływ na komunikatywność wypowiedzi.",
      "Uwaga: długość wypowiedzi powinna wynosić 80–130 wyrazów (nie licząc podanego początku); praca licząca 60 wyrazów lub mniej jest oceniana wyłącznie w kryterium treści (0 pkt za pozostałe kryteria)."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zadanie otwarte z wypowiedzi pisemnej (0–12 pkt). Poniżej wskazówki konstrukcyjne MaturaHub opracowane na podstawie zasad oceniania CKE.",
      "steps": [
        "Podpunkt 1 (miejsce i powód samotnego wyjazdu — dwuczłonowy): wskaż cel podróży w czasie przeszłym (np. 'Last week I went to Italy') i konkretny powód wyjazdu w pojedynkę (np. 'I decided to travel solo because I wanted to feel independent and make all decisions on my own'). Samo 'I went there alone' nie realizuje drugiego członu.",
        "Podpunkt 2 (nieoczekiwane spotkanie w czasie przeszłym): opisz przypadkowe spotkanie z osobą, grupą osób, zwierzęciem lub ciekawą sytuację, której byłeś(-aś) świadkiem, podając okoliczności lub reakcję (nie może to być spotkanie zaplanowane ani stwierdzenie, że nikogo nie spotkałeś(-aś)).",
        "Podpunkt 3 (opis pamiątki): opisz konkretny przedmiot lub wspomnienie — podaj cechy takie jak wygląd, przeznaczenie, opinia czy miejsce przechowywania (samo 'It’s a mug' bez opisu nie wystarcza).",
        "Podpunkt 4 (rada dla czytelników): przekaż wyraźną wskazówkę dla osób planujących samotny wyjazd (np. tryb rozkazujący lub 'You should take a power bank and share your location with your family'). Sprawdź płynne nawiązanie do podanego początku wpisu na blogu oraz limit 80–130 wyrazów."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–12 pkt) — samodzielna ocena na podstawie czterech kryteriów CKE (str. 17–33)."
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
