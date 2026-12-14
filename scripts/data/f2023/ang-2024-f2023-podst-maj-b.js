(function (global) {
  'use strict';

  // Zweryfikowany arkusz (Język angielski): ang-2024-f2023-podst-maj-b
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mjap-2024-p0b-z1-1",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "1.1",
    "orderIndex": 1,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie rozmowę z kobietą prowadzącą taksówkę. Zaznacz, czy zdanie 1.1. jest zgodne z treścią nagrania (T – True), czy nie (F – False).",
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
    "id": "mjap-2024-p0b-z1-2",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "1.2",
    "orderIndex": 2,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie rozmowę z kobietą prowadzącą taksówkę. Zaznacz, czy zdanie 1.2. jest zgodne z treścią nagrania (T – True), czy nie (F – False).",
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
    "id": "mjap-2024-p0b-z1-3",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "1.3",
    "orderIndex": 3,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie rozmowę z kobietą prowadzącą taksówkę. Zaznacz, czy zdanie 1.3. jest zgodne z treścią nagrania (T – True), czy nie (F – False).",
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
    "id": "mjap-2024-p0b-z1-4",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "1.4",
    "orderIndex": 4,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie rozmowę z kobietą prowadzącą taksówkę. Zaznacz, czy zdanie 1.4. jest zgodne z treścią nagrania (T – True), czy nie (F – False).",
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
    "id": "mjap-2024-p0b-z1-5",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "1.5",
    "orderIndex": 5,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie rozmowę z kobietą prowadzącą taksówkę. Zaznacz, czy zdanie 1.5. jest zgodne z treścią nagrania (T – True), czy nie (F – False).",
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
    "id": "mjap-2024-p0b-z2-1",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "2.1",
    "orderIndex": 6,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie pięć wypowiedzi na temat butelek. Do wypowiedzi 2.1. dopasuj odpowiadające jej zdanie (A–F). Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.",
    "requiresPdfReference": false,
    "mathExpression": "Wypowiedź 2.1. — The speaker",
    "options": [
      {
        "key": "A",
        "label": "is giving visitors a tour of a place."
      },
      {
        "key": "B",
        "label": "is pleased with the results of a competition."
      },
      {
        "key": "C",
        "label": "talks about an idea which wasn’t successful."
      },
      {
        "key": "D",
        "label": "encourages listeners to buy a certain product."
      },
      {
        "key": "E",
        "label": "recommends a change in how glass is recycled."
      },
      {
        "key": "F",
        "label": "invites listeners to take part in a weekend workshop."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 2 · Pięć wypowiedzi na temat butelek (odtwórz część dla Zadania 2)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2024-p0b-z2-2",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "2.2",
    "orderIndex": 7,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie pięć wypowiedzi na temat butelek. Do wypowiedzi 2.2. dopasuj odpowiadające jej zdanie (A–F). Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.",
    "requiresPdfReference": false,
    "mathExpression": "Wypowiedź 2.2. — The speaker",
    "options": [
      {
        "key": "A",
        "label": "is giving visitors a tour of a place."
      },
      {
        "key": "B",
        "label": "is pleased with the results of a competition."
      },
      {
        "key": "C",
        "label": "talks about an idea which wasn’t successful."
      },
      {
        "key": "D",
        "label": "encourages listeners to buy a certain product."
      },
      {
        "key": "E",
        "label": "recommends a change in how glass is recycled."
      },
      {
        "key": "F",
        "label": "invites listeners to take part in a weekend workshop."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 2 · Pięć wypowiedzi na temat butelek (odtwórz część dla Zadania 2)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2024-p0b-z2-3",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "2.3",
    "orderIndex": 8,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie pięć wypowiedzi na temat butelek. Do wypowiedzi 2.3. dopasuj odpowiadające jej zdanie (A–F). Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.",
    "requiresPdfReference": false,
    "mathExpression": "Wypowiedź 2.3. — The speaker",
    "options": [
      {
        "key": "A",
        "label": "is giving visitors a tour of a place."
      },
      {
        "key": "B",
        "label": "is pleased with the results of a competition."
      },
      {
        "key": "C",
        "label": "talks about an idea which wasn’t successful."
      },
      {
        "key": "D",
        "label": "encourages listeners to buy a certain product."
      },
      {
        "key": "E",
        "label": "recommends a change in how glass is recycled."
      },
      {
        "key": "F",
        "label": "invites listeners to take part in a weekend workshop."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 2 · Pięć wypowiedzi na temat butelek (odtwórz część dla Zadania 2)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2024-p0b-z2-4",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "2.4",
    "orderIndex": 9,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie pięć wypowiedzi na temat butelek. Do wypowiedzi 2.4. dopasuj odpowiadające jej zdanie (A–F). Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.",
    "requiresPdfReference": false,
    "mathExpression": "Wypowiedź 2.4. — The speaker",
    "options": [
      {
        "key": "A",
        "label": "is giving visitors a tour of a place."
      },
      {
        "key": "B",
        "label": "is pleased with the results of a competition."
      },
      {
        "key": "C",
        "label": "talks about an idea which wasn’t successful."
      },
      {
        "key": "D",
        "label": "encourages listeners to buy a certain product."
      },
      {
        "key": "E",
        "label": "recommends a change in how glass is recycled."
      },
      {
        "key": "F",
        "label": "invites listeners to take part in a weekend workshop."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 2 · Pięć wypowiedzi na temat butelek (odtwórz część dla Zadania 2)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2024-p0b-z2-5",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "2.5",
    "orderIndex": 10,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie pięć wypowiedzi na temat butelek. Do wypowiedzi 2.5. dopasuj odpowiadające jej zdanie (A–F). Jedno zdanie zostało podane dodatkowo i nie pasuje do żadnej wypowiedzi.",
    "requiresPdfReference": false,
    "mathExpression": "Wypowiedź 2.5. — The speaker",
    "options": [
      {
        "key": "A",
        "label": "is giving visitors a tour of a place."
      },
      {
        "key": "B",
        "label": "is pleased with the results of a competition."
      },
      {
        "key": "C",
        "label": "talks about an idea which wasn’t successful."
      },
      {
        "key": "D",
        "label": "encourages listeners to buy a certain product."
      },
      {
        "key": "E",
        "label": "recommends a change in how glass is recycled."
      },
      {
        "key": "F",
        "label": "invites listeners to take part in a weekend workshop."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 2 · Pięć wypowiedzi na temat butelek (odtwórz część dla Zadania 2)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2024-p0b-z3-1",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "3.1",
    "orderIndex": 11,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie dwa teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania dla zadania 3.1. (Tekst 1.).",
    "requiresPdfReference": false,
    "mathExpression": "What was found in the woman’s bag?",
    "options": [
      {
        "key": "A",
        "label": "cosmetics"
      },
      {
        "key": "B",
        "label": "jewellery"
      },
      {
        "key": "C",
        "label": "clothes"
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 3 · Tekst 1 (odtwórz część dla Zadania 3)",
    "pdfPage": 5
  },
  {
    "id": "mjap-2024-p0b-z3-2",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "3.2",
    "orderIndex": 12,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie dwa teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania dla zadania 3.2. (Tekst 1.).",
    "requiresPdfReference": false,
    "mathExpression": "The woman who is talking to the policeman is",
    "options": [
      {
        "key": "A",
        "label": "a shop assistant."
      },
      {
        "key": "B",
        "label": "a security guard."
      },
      {
        "key": "C",
        "label": "a customer."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 3 · Tekst 1 (odtwórz część dla Zadania 3)",
    "pdfPage": 5
  },
  {
    "id": "mjap-2024-p0b-z3-3",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "3.3",
    "orderIndex": 13,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie dwa teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania dla zadania 3.3. (Tekst 2.).",
    "requiresPdfReference": false,
    "mathExpression": "What did Julian and his wife do?",
    "options": [
      {
        "key": "A",
        "label": "They rented an apartment in a castle."
      },
      {
        "key": "B",
        "label": "They bought a castle to renovate."
      },
      {
        "key": "C",
        "label": "They lived and worked in a castle."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 3 · Tekst 2 (odtwórz część dla Zadania 3)",
    "pdfPage": 5
  },
  {
    "id": "mjap-2024-p0b-z3-4",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "3.4",
    "orderIndex": 14,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie dwa teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania dla zadania 3.4. (Tekst 2.).",
    "requiresPdfReference": false,
    "mathExpression": "During the time spent in the castle, the couple were NOT able to",
    "options": [
      {
        "key": "A",
        "label": "use electric lights."
      },
      {
        "key": "B",
        "label": "heat their bedroom."
      },
      {
        "key": "C",
        "label": "cook inside the castle."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 3 · Tekst 2 (odtwórz część dla Zadania 3)",
    "pdfPage": 5
  },
  {
    "id": "mjap-2024-p0b-z3-5",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "3.5",
    "orderIndex": 15,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie dwa teksty. Z podanych odpowiedzi wybierz właściwą, zgodną z treścią nagrania dla zadania 3.5. (Tekst 2.).",
    "requiresPdfReference": false,
    "mathExpression": "At the end of the recording, Julian",
    "options": [
      {
        "key": "A",
        "label": "invites listeners to visit him at the castle."
      },
      {
        "key": "B",
        "label": "complains about the decision to open a hotel in the forest."
      },
      {
        "key": "C",
        "label": "expresses his opinion about a place where you can relax."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3",
    "audioLabel": "Zadanie 3 · Tekst 2 (odtwórz część dla Zadania 3)",
    "pdfPage": 5
  },
  {
    "id": "mjap-2024-p0b-z4-1",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "4.1",
    "orderIndex": 16,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst. Dobierz właściwy nagłówek (A–F) do części tekstu 4.1. Dwa nagłówki zostały podane dodatkowo i nie pasują do żadnej części tekstu.",
    "requiresPdfReference": false,
    "passageTitle": "UNDERWATER MUSEUM",
    "passage": "4.1.\nThe National Marine Park in Cancun, Mexico, is visited each year by over 750,000 divers. They come to see the world’s most amazing coral reef. Unfortunately, they also cause a lot of damage. In 2009, the park’s authorities decided to create an underwater sculpture museum as an alternative destination for divers, and in this way, protect the endangered coral reef and the sea creatures which depend on it.\n\n4.2.\nThe nearly 500 life-size human figures displayed in the Cancun Underwater Museum were modelled on members of the local community and presented in various poses. There is, for example, a little girl with a smile on her face looking up to the surface, six business people with their heads buried in the sand, paying no attention to their surroundings, and a tired-looking man behind a desk with a dog sitting next to him.\n\n4.3.\nThe crystal-clear waters of the Caribbean Sea make it easy to admire the sculptures. Visitors who are water sports enthusiasts usually choose snorkelling or scuba diving to explore this museum wonderland. For tourists who want to avoid getting wet on their trip to the museum, there are guided tours in a boat with a bottom made of glass. You can also book a day trip that combines the glass-bottom boat tour with a guided snorkelling tour with all necessary equipment included.\n\n4.4.\nMost boats offering scuba diving tours of the museum leave in the early morning so you need to plan your transport to the port carefully. Any resort hotel should be able to arrange this for you. A diving licence is not necessary; however, having one is certainly a plus. Visitors without a diving licence have to take a short training course on the proper use of diving equipment and can only dive if accompanied by an instructor. While diving, you should avoid touching the sculptures or disturbing the marine life in any way. Also, wearing eco-friendly sunscreen is a must.\n\nNa podstawie: www.trip.com",
    "mathExpression": "Nagłówek dla części 4.1.:",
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
        "label": "RULES AND ADVICE FOR UNDERWATER VISITORS"
      },
      {
        "key": "D",
        "label": "AN IDEA TO SAVE A PLACE OF NATURAL BEAUTY"
      },
      {
        "key": "E",
        "label": "VARIOUS WAYS TO VIEW THE SCULPTURES"
      },
      {
        "key": "F",
        "label": "SCULPTURES SHOWING DIFFERENT PEOPLE"
      }
    ],
    "pdfPage": 6
  },
  {
    "id": "mjap-2024-p0b-z4-2",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "4.2",
    "orderIndex": 17,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst. Dobierz właściwy nagłówek (A–F) do części tekstu 4.2. Dwa nagłówki zostały podane dodatkowo i nie pasują do żadnej części tekstu.",
    "requiresPdfReference": false,
    "passageTitle": "UNDERWATER MUSEUM",
    "passage": "4.1.\nThe National Marine Park in Cancun, Mexico, is visited each year by over 750,000 divers. They come to see the world’s most amazing coral reef. Unfortunately, they also cause a lot of damage. In 2009, the park’s authorities decided to create an underwater sculpture museum as an alternative destination for divers, and in this way, protect the endangered coral reef and the sea creatures which depend on it.\n\n4.2.\nThe nearly 500 life-size human figures displayed in the Cancun Underwater Museum were modelled on members of the local community and presented in various poses. There is, for example, a little girl with a smile on her face looking up to the surface, six business people with their heads buried in the sand, paying no attention to their surroundings, and a tired-looking man behind a desk with a dog sitting next to him.\n\n4.3.\nThe crystal-clear waters of the Caribbean Sea make it easy to admire the sculptures. Visitors who are water sports enthusiasts usually choose snorkelling or scuba diving to explore this museum wonderland. For tourists who want to avoid getting wet on their trip to the museum, there are guided tours in a boat with a bottom made of glass. You can also book a day trip that combines the glass-bottom boat tour with a guided snorkelling tour with all necessary equipment included.\n\n4.4.\nMost boats offering scuba diving tours of the museum leave in the early morning so you need to plan your transport to the port carefully. Any resort hotel should be able to arrange this for you. A diving licence is not necessary; however, having one is certainly a plus. Visitors without a diving licence have to take a short training course on the proper use of diving equipment and can only dive if accompanied by an instructor. While diving, you should avoid touching the sculptures or disturbing the marine life in any way. Also, wearing eco-friendly sunscreen is a must.\n\nNa podstawie: www.trip.com",
    "mathExpression": "Nagłówek dla części 4.2.:",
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
        "label": "RULES AND ADVICE FOR UNDERWATER VISITORS"
      },
      {
        "key": "D",
        "label": "AN IDEA TO SAVE A PLACE OF NATURAL BEAUTY"
      },
      {
        "key": "E",
        "label": "VARIOUS WAYS TO VIEW THE SCULPTURES"
      },
      {
        "key": "F",
        "label": "SCULPTURES SHOWING DIFFERENT PEOPLE"
      }
    ],
    "pdfPage": 6
  },
  {
    "id": "mjap-2024-p0b-z4-3",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "4.3",
    "orderIndex": 18,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst. Dobierz właściwy nagłówek (A–F) do części tekstu 4.3. Dwa nagłówki zostały podane dodatkowo i nie pasują do żadnej części tekstu.",
    "requiresPdfReference": false,
    "passageTitle": "UNDERWATER MUSEUM",
    "passage": "4.1.\nThe National Marine Park in Cancun, Mexico, is visited each year by over 750,000 divers. They come to see the world’s most amazing coral reef. Unfortunately, they also cause a lot of damage. In 2009, the park’s authorities decided to create an underwater sculpture museum as an alternative destination for divers, and in this way, protect the endangered coral reef and the sea creatures which depend on it.\n\n4.2.\nThe nearly 500 life-size human figures displayed in the Cancun Underwater Museum were modelled on members of the local community and presented in various poses. There is, for example, a little girl with a smile on her face looking up to the surface, six business people with their heads buried in the sand, paying no attention to their surroundings, and a tired-looking man behind a desk with a dog sitting next to him.\n\n4.3.\nThe crystal-clear waters of the Caribbean Sea make it easy to admire the sculptures. Visitors who are water sports enthusiasts usually choose snorkelling or scuba diving to explore this museum wonderland. For tourists who want to avoid getting wet on their trip to the museum, there are guided tours in a boat with a bottom made of glass. You can also book a day trip that combines the glass-bottom boat tour with a guided snorkelling tour with all necessary equipment included.\n\n4.4.\nMost boats offering scuba diving tours of the museum leave in the early morning so you need to plan your transport to the port carefully. Any resort hotel should be able to arrange this for you. A diving licence is not necessary; however, having one is certainly a plus. Visitors without a diving licence have to take a short training course on the proper use of diving equipment and can only dive if accompanied by an instructor. While diving, you should avoid touching the sculptures or disturbing the marine life in any way. Also, wearing eco-friendly sunscreen is a must.\n\nNa podstawie: www.trip.com",
    "mathExpression": "Nagłówek dla części 4.3.:",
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
        "label": "RULES AND ADVICE FOR UNDERWATER VISITORS"
      },
      {
        "key": "D",
        "label": "AN IDEA TO SAVE A PLACE OF NATURAL BEAUTY"
      },
      {
        "key": "E",
        "label": "VARIOUS WAYS TO VIEW THE SCULPTURES"
      },
      {
        "key": "F",
        "label": "SCULPTURES SHOWING DIFFERENT PEOPLE"
      }
    ],
    "pdfPage": 6
  },
  {
    "id": "mjap-2024-p0b-z4-4",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "4.4",
    "orderIndex": 19,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst. Dobierz właściwy nagłówek (A–F) do części tekstu 4.4. Dwa nagłówki zostały podane dodatkowo i nie pasują do żadnej części tekstu.",
    "requiresPdfReference": false,
    "passageTitle": "UNDERWATER MUSEUM",
    "passage": "4.1.\nThe National Marine Park in Cancun, Mexico, is visited each year by over 750,000 divers. They come to see the world’s most amazing coral reef. Unfortunately, they also cause a lot of damage. In 2009, the park’s authorities decided to create an underwater sculpture museum as an alternative destination for divers, and in this way, protect the endangered coral reef and the sea creatures which depend on it.\n\n4.2.\nThe nearly 500 life-size human figures displayed in the Cancun Underwater Museum were modelled on members of the local community and presented in various poses. There is, for example, a little girl with a smile on her face looking up to the surface, six business people with their heads buried in the sand, paying no attention to their surroundings, and a tired-looking man behind a desk with a dog sitting next to him.\n\n4.3.\nThe crystal-clear waters of the Caribbean Sea make it easy to admire the sculptures. Visitors who are water sports enthusiasts usually choose snorkelling or scuba diving to explore this museum wonderland. For tourists who want to avoid getting wet on their trip to the museum, there are guided tours in a boat with a bottom made of glass. You can also book a day trip that combines the glass-bottom boat tour with a guided snorkelling tour with all necessary equipment included.\n\n4.4.\nMost boats offering scuba diving tours of the museum leave in the early morning so you need to plan your transport to the port carefully. Any resort hotel should be able to arrange this for you. A diving licence is not necessary; however, having one is certainly a plus. Visitors without a diving licence have to take a short training course on the proper use of diving equipment and can only dive if accompanied by an instructor. While diving, you should avoid touching the sculptures or disturbing the marine life in any way. Also, wearing eco-friendly sunscreen is a must.\n\nNa podstawie: www.trip.com",
    "mathExpression": "Nagłówek dla części 4.4.:",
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
        "label": "RULES AND ADVICE FOR UNDERWATER VISITORS"
      },
      {
        "key": "D",
        "label": "AN IDEA TO SAVE A PLACE OF NATURAL BEAUTY"
      },
      {
        "key": "E",
        "label": "VARIOUS WAYS TO VIEW THE SCULPTURES"
      },
      {
        "key": "F",
        "label": "SCULPTURES SHOWING DIFFERENT PEOPLE"
      }
    ],
    "pdfPage": 7
  },
  {
    "id": "mjap-2024-p0b-z5-1",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "5.1",
    "orderIndex": 20,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj cztery teksty (A–D). Dopasuj do zdania 5.1. właściwy tekst (A–D). Jeden tekst nie pasuje do żadnego zdania.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D",
    "passage": "Tekst A — A GREAT IDEA FOR CYCLISTS\nIt’s important to be safe when riding a bike. This weekend course is for cyclists who want to feel confident riding on the streets, even in bad weather conditions. We will teach you how to be prepared for anything that might happen. What equipment do you need? How should you ride when it’s dark outside? These questions and more are answered during this practical course. You’ll also be trained on how to clean a bike chain and change tyres. You will save a lot of money as a cyclist if you service your bike yourself. No bicycle is needed for this course. You can practise on our bikes. If you have any questions, please don’t hesitate to contact us (phone: 425-829-2356; email: info@bike.org).\n(Na podstawie: sfbike.org)\n\nTekst B — ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET\nNAME: MONICA\nHow do you like riding to your destination?\n☐ As quickly as possible | ☑ Comfortably and safely\nAre your routes smooth or bumpy?\n☑ Smooth | ☐ Bumpy\nDo you want a chic-looking bike?\n☑ Yes! | ☐ No – it doesn’t matter\nDo you want an electric bike?\n☐ Yes | ☑ No – I make my own power!\nRESULT: Thank you, Monica, for answering the questions. You should get a city bike! City bikes are very popular. They’re slower than other bikes but very comfortable and easy to get on and off. These bikes are often fitted with baskets or bags so that you can carry things with you.\n(Na podstawie: discerningcyclist.com)\n\nTekst C — A CLEVER SOLUTION\nVanMoof is a company in Holland which produces great city bikes. A few years ago, they were not making as much money as they had expected because a lot of their bikes got damaged while being transported to their clients. So, they decided to do something about it. The obvious solution was to use stronger boxes, but VanMoof came up with a cheaper idea. They realized that couriers are more careful when they deliver TVs. So VanMoof started to send their bikes in boxes which are the same size and shape as those used for very large TVs. Since the introduction of the new packaging last year, they no longer get so many complaints about damaged bikes.\n(Na podstawie: www.boredpanda.com)\n\nTekst D — TRANSFORM YOUR BIKE\nHave you heard about FUNBIKE stores? One of them is located on Magnolia Lane. You can take your standard bike there and it will be turned into an electric one for just a small part of the cost of a new electric bike. Mr Robin Hughes, a representative of FUNBIKE, says, “People are beginning to learn that the great thing about electric bikes is that you can choose to pedal yourself or use the motor when you get tired or the road is steep. Either way, you will become more active yourself, you will use your car less and do something good for the planet.”\n(Na podstawie: www.bbc.com)",
    "mathExpression": "In this text cyclists are asked about their preferences.",
    "options": [
      {
        "key": "A",
        "label": "Tekst A (A GREAT IDEA FOR CYCLISTS)"
      },
      {
        "key": "B",
        "label": "Tekst B (ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET)"
      },
      {
        "key": "C",
        "label": "Tekst C (A CLEVER SOLUTION)"
      },
      {
        "key": "D",
        "label": "Tekst D (TRANSFORM YOUR BIKE)"
      }
    ],
    "pdfPage": 10
  },
  {
    "id": "mjap-2024-p0b-z5-2",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "5.2",
    "orderIndex": 21,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj cztery teksty (A–D). Dopasuj do zdania 5.2. właściwy tekst (A–D). Jeden tekst nie pasuje do żadnego zdania.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D",
    "passage": "Tekst A — A GREAT IDEA FOR CYCLISTS\nIt’s important to be safe when riding a bike. This weekend course is for cyclists who want to feel confident riding on the streets, even in bad weather conditions. We will teach you how to be prepared for anything that might happen. What equipment do you need? How should you ride when it’s dark outside? These questions and more are answered during this practical course. You’ll also be trained on how to clean a bike chain and change tyres. You will save a lot of money as a cyclist if you service your bike yourself. No bicycle is needed for this course. You can practise on our bikes. If you have any questions, please don’t hesitate to contact us (phone: 425-829-2356; email: info@bike.org).\n(Na podstawie: sfbike.org)\n\nTekst B — ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET\nNAME: MONICA\nHow do you like riding to your destination?\n☐ As quickly as possible | ☑ Comfortably and safely\nAre your routes smooth or bumpy?\n☑ Smooth | ☐ Bumpy\nDo you want a chic-looking bike?\n☑ Yes! | ☐ No – it doesn’t matter\nDo you want an electric bike?\n☐ Yes | ☑ No – I make my own power!\nRESULT: Thank you, Monica, for answering the questions. You should get a city bike! City bikes are very popular. They’re slower than other bikes but very comfortable and easy to get on and off. These bikes are often fitted with baskets or bags so that you can carry things with you.\n(Na podstawie: discerningcyclist.com)\n\nTekst C — A CLEVER SOLUTION\nVanMoof is a company in Holland which produces great city bikes. A few years ago, they were not making as much money as they had expected because a lot of their bikes got damaged while being transported to their clients. So, they decided to do something about it. The obvious solution was to use stronger boxes, but VanMoof came up with a cheaper idea. They realized that couriers are more careful when they deliver TVs. So VanMoof started to send their bikes in boxes which are the same size and shape as those used for very large TVs. Since the introduction of the new packaging last year, they no longer get so many complaints about damaged bikes.\n(Na podstawie: www.boredpanda.com)\n\nTekst D — TRANSFORM YOUR BIKE\nHave you heard about FUNBIKE stores? One of them is located on Magnolia Lane. You can take your standard bike there and it will be turned into an electric one for just a small part of the cost of a new electric bike. Mr Robin Hughes, a representative of FUNBIKE, says, “People are beginning to learn that the great thing about electric bikes is that you can choose to pedal yourself or use the motor when you get tired or the road is steep. Either way, you will become more active yourself, you will use your car less and do something good for the planet.”\n(Na podstawie: www.bbc.com)",
    "mathExpression": "This text is for people who want to improve their cycling skills.",
    "options": [
      {
        "key": "A",
        "label": "Tekst A (A GREAT IDEA FOR CYCLISTS)"
      },
      {
        "key": "B",
        "label": "Tekst B (ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET)"
      },
      {
        "key": "C",
        "label": "Tekst C (A CLEVER SOLUTION)"
      },
      {
        "key": "D",
        "label": "Tekst D (TRANSFORM YOUR BIKE)"
      }
    ],
    "pdfPage": 10
  },
  {
    "id": "mjap-2024-p0b-z5-3",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "5.3",
    "orderIndex": 22,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj cztery teksty (A–D). Dopasuj do zdania 5.3. właściwy tekst (A–D). Jeden tekst nie pasuje do żadnego zdania.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D",
    "passage": "Tekst A — A GREAT IDEA FOR CYCLISTS\nIt’s important to be safe when riding a bike. This weekend course is for cyclists who want to feel confident riding on the streets, even in bad weather conditions. We will teach you how to be prepared for anything that might happen. What equipment do you need? How should you ride when it’s dark outside? These questions and more are answered during this practical course. You’ll also be trained on how to clean a bike chain and change tyres. You will save a lot of money as a cyclist if you service your bike yourself. No bicycle is needed for this course. You can practise on our bikes. If you have any questions, please don’t hesitate to contact us (phone: 425-829-2356; email: info@bike.org).\n(Na podstawie: sfbike.org)\n\nTekst B — ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET\nNAME: MONICA\nHow do you like riding to your destination?\n☐ As quickly as possible | ☑ Comfortably and safely\nAre your routes smooth or bumpy?\n☑ Smooth | ☐ Bumpy\nDo you want a chic-looking bike?\n☑ Yes! | ☐ No – it doesn’t matter\nDo you want an electric bike?\n☐ Yes | ☑ No – I make my own power!\nRESULT: Thank you, Monica, for answering the questions. You should get a city bike! City bikes are very popular. They’re slower than other bikes but very comfortable and easy to get on and off. These bikes are often fitted with baskets or bags so that you can carry things with you.\n(Na podstawie: discerningcyclist.com)\n\nTekst C — A CLEVER SOLUTION\nVanMoof is a company in Holland which produces great city bikes. A few years ago, they were not making as much money as they had expected because a lot of their bikes got damaged while being transported to their clients. So, they decided to do something about it. The obvious solution was to use stronger boxes, but VanMoof came up with a cheaper idea. They realized that couriers are more careful when they deliver TVs. So VanMoof started to send their bikes in boxes which are the same size and shape as those used for very large TVs. Since the introduction of the new packaging last year, they no longer get so many complaints about damaged bikes.\n(Na podstawie: www.boredpanda.com)\n\nTekst D — TRANSFORM YOUR BIKE\nHave you heard about FUNBIKE stores? One of them is located on Magnolia Lane. You can take your standard bike there and it will be turned into an electric one for just a small part of the cost of a new electric bike. Mr Robin Hughes, a representative of FUNBIKE, says, “People are beginning to learn that the great thing about electric bikes is that you can choose to pedal yourself or use the motor when you get tired or the road is steep. Either way, you will become more active yourself, you will use your car less and do something good for the planet.”\n(Na podstawie: www.bbc.com)",
    "mathExpression": "The author of this text describes how a business dealt with a financial problem.",
    "options": [
      {
        "key": "A",
        "label": "Tekst A (A GREAT IDEA FOR CYCLISTS)"
      },
      {
        "key": "B",
        "label": "Tekst B (ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET)"
      },
      {
        "key": "C",
        "label": "Tekst C (A CLEVER SOLUTION)"
      },
      {
        "key": "D",
        "label": "Tekst D (TRANSFORM YOUR BIKE)"
      }
    ],
    "pdfPage": 10
  },
  {
    "id": "mjap-2024-p0b-z5-4",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "5.4",
    "orderIndex": 23,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj wiadomość, którą Monica wysłała do kolegi. Uzupełnij lukę 5.4. zgodnie z treścią tekstów (A–D), tak aby jak najbardziej precyzyjnie oddać ich sens. Lukę należy uzupełnić w języku angielskim (maksymalnie pięć wyrazów).",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D oraz wiadomość Moniki",
    "passage": "Tekst A — A GREAT IDEA FOR CYCLISTS\nIt’s important to be safe when riding a bike. This weekend course is for cyclists who want to feel confident riding on the streets, even in bad weather conditions. We will teach you how to be prepared for anything that might happen. What equipment do you need? How should you ride when it’s dark outside? These questions and more are answered during this practical course. You’ll also be trained on how to clean a bike chain and change tyres. You will save a lot of money as a cyclist if you service your bike yourself. No bicycle is needed for this course. You can practise on our bikes. If you have any questions, please don’t hesitate to contact us (phone: 425-829-2356; email: info@bike.org).\n(Na podstawie: sfbike.org)\n\nTekst B — ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET\nNAME: MONICA\nHow do you like riding to your destination?\n☐ As quickly as possible | ☑ Comfortably and safely\nAre your routes smooth or bumpy?\n☑ Smooth | ☐ Bumpy\nDo you want a chic-looking bike?\n☑ Yes! | ☐ No – it doesn’t matter\nDo you want an electric bike?\n☐ Yes | ☑ No – I make my own power!\nRESULT: Thank you, Monica, for answering the questions. You should get a city bike! City bikes are very popular. They’re slower than other bikes but very comfortable and easy to get on and off. These bikes are often fitted with baskets or bags so that you can carry things with you.\n(Na podstawie: discerningcyclist.com)\n\nTekst C — A CLEVER SOLUTION\nVanMoof is a company in Holland which produces great city bikes. A few years ago, they were not making as much money as they had expected because a lot of their bikes got damaged while being transported to their clients. So, they decided to do something about it. The obvious solution was to use stronger boxes, but VanMoof came up with a cheaper idea. They realized that couriers are more careful when they deliver TVs. So VanMoof started to send their bikes in boxes which are the same size and shape as those used for very large TVs. Since the introduction of the new packaging last year, they no longer get so many complaints about damaged bikes.\n(Na podstawie: www.boredpanda.com)\n\nTekst D — TRANSFORM YOUR BIKE\nHave you heard about FUNBIKE stores? One of them is located on Magnolia Lane. You can take your standard bike there and it will be turned into an electric one for just a small part of the cost of a new electric bike. Mr Robin Hughes, a representative of FUNBIKE, says, “People are beginning to learn that the great thing about electric bikes is that you can choose to pedal yourself or use the motor when you get tired or the road is steep. Either way, you will become more active yourself, you will use your car less and do something good for the planet.”\n(Na podstawie: www.bbc.com)\n\n--- Wiadomość Moniki do Adama (uzupełnij luki 5.4.–5.7. maksymalnie pięcioma wyrazami po angielsku) ---\nHi Adam,\nI know you are a keen cyclist so I want to tell you that I’m going to get a new bike soon and I plan to start cycling a lot! I’ve never liked my old bike so I rarely use it. But my mum loves it so I will give it to her. But before that, I’m going to take it to a special shop where they will change it into 5.4. [___]. Then it will be much easier for my mum to ride.\nWhen I was wondering about what type of bike I should buy for myself, I filled in an online questionnaire and the feedback was that I should get a city bike. These bikes aren’t 5.5. [___] but they are very comfortable and well-equipped. I’ve just read about a Dutch company which produces city bikes and I’ve ordered one. I’m quite sure the bike won’t arrive damaged because the 5.6. [___] will look as if it contains a TV set so the courier will be more careful. When I get the bike, I’ll go cycling every day! I recently spent two days learning how to take care of a bike and ride it safely. Now I’m not afraid to cycle at night or when 5.7. [___]. I hope that after riding the bike for a few months I’ll be fitter and I’ll be able to go on a long cycling trip. Perhaps we could go together?\nSee you soon,\nMonica",
    "mathExpression": "Luka 5.4.: ...where they will change it into [___]. Then it will be much easier for my mum to ride.",
    "placeholder": "Wpisz odpowiedź w języku angielskim (maks. 5 wyrazów)...",
    "pdfPage": 11
  },
  {
    "id": "mjap-2024-p0b-z5-5",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "5.5",
    "orderIndex": 24,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj wiadomość, którą Monica wysłała do kolegi. Uzupełnij lukę 5.5. zgodnie z treścią tekstów (A–D), tak aby jak najbardziej precyzyjnie oddać ich sens. Lukę należy uzupełnić w języku angielskim (maksymalnie pięć wyrazów).",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D oraz wiadomość Moniki",
    "passage": "Tekst A — A GREAT IDEA FOR CYCLISTS\nIt’s important to be safe when riding a bike. This weekend course is for cyclists who want to feel confident riding on the streets, even in bad weather conditions. We will teach you how to be prepared for anything that might happen. What equipment do you need? How should you ride when it’s dark outside? These questions and more are answered during this practical course. You’ll also be trained on how to clean a bike chain and change tyres. You will save a lot of money as a cyclist if you service your bike yourself. No bicycle is needed for this course. You can practise on our bikes. If you have any questions, please don’t hesitate to contact us (phone: 425-829-2356; email: info@bike.org).\n(Na podstawie: sfbike.org)\n\nTekst B — ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET\nNAME: MONICA\nHow do you like riding to your destination?\n☐ As quickly as possible | ☑ Comfortably and safely\nAre your routes smooth or bumpy?\n☑ Smooth | ☐ Bumpy\nDo you want a chic-looking bike?\n☑ Yes! | ☐ No – it doesn’t matter\nDo you want an electric bike?\n☐ Yes | ☑ No – I make my own power!\nRESULT: Thank you, Monica, for answering the questions. You should get a city bike! City bikes are very popular. They’re slower than other bikes but very comfortable and easy to get on and off. These bikes are often fitted with baskets or bags so that you can carry things with you.\n(Na podstawie: discerningcyclist.com)\n\nTekst C — A CLEVER SOLUTION\nVanMoof is a company in Holland which produces great city bikes. A few years ago, they were not making as much money as they had expected because a lot of their bikes got damaged while being transported to their clients. So, they decided to do something about it. The obvious solution was to use stronger boxes, but VanMoof came up with a cheaper idea. They realized that couriers are more careful when they deliver TVs. So VanMoof started to send their bikes in boxes which are the same size and shape as those used for very large TVs. Since the introduction of the new packaging last year, they no longer get so many complaints about damaged bikes.\n(Na podstawie: www.boredpanda.com)\n\nTekst D — TRANSFORM YOUR BIKE\nHave you heard about FUNBIKE stores? One of them is located on Magnolia Lane. You can take your standard bike there and it will be turned into an electric one for just a small part of the cost of a new electric bike. Mr Robin Hughes, a representative of FUNBIKE, says, “People are beginning to learn that the great thing about electric bikes is that you can choose to pedal yourself or use the motor when you get tired or the road is steep. Either way, you will become more active yourself, you will use your car less and do something good for the planet.”\n(Na podstawie: www.bbc.com)\n\n--- Wiadomość Moniki do Adama (uzupełnij luki 5.4.–5.7. maksymalnie pięcioma wyrazami po angielsku) ---\nHi Adam,\nI know you are a keen cyclist so I want to tell you that I’m going to get a new bike soon and I plan to start cycling a lot! I’ve never liked my old bike so I rarely use it. But my mum loves it so I will give it to her. But before that, I’m going to take it to a special shop where they will change it into 5.4. [___]. Then it will be much easier for my mum to ride.\nWhen I was wondering about what type of bike I should buy for myself, I filled in an online questionnaire and the feedback was that I should get a city bike. These bikes aren’t 5.5. [___] but they are very comfortable and well-equipped. I’ve just read about a Dutch company which produces city bikes and I’ve ordered one. I’m quite sure the bike won’t arrive damaged because the 5.6. [___] will look as if it contains a TV set so the courier will be more careful. When I get the bike, I’ll go cycling every day! I recently spent two days learning how to take care of a bike and ride it safely. Now I’m not afraid to cycle at night or when 5.7. [___]. I hope that after riding the bike for a few months I’ll be fitter and I’ll be able to go on a long cycling trip. Perhaps we could go together?\nSee you soon,\nMonica",
    "mathExpression": "Luka 5.5.: These bikes aren’t [___] but they are very comfortable and well-equipped.",
    "placeholder": "Wpisz odpowiedź w języku angielskim (maks. 5 wyrazów)...",
    "pdfPage": 11
  },
  {
    "id": "mjap-2024-p0b-z5-6",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "5.6",
    "orderIndex": 25,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj wiadomość, którą Monica wysłała do kolegi. Uzupełnij lukę 5.6. zgodnie z treścią tekstów (A–D), tak aby jak najbardziej precyzyjnie oddać ich sens. Lukę należy uzupełnić w języku angielskim (maksymalnie pięć wyrazów).",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D oraz wiadomość Moniki",
    "passage": "Tekst A — A GREAT IDEA FOR CYCLISTS\nIt’s important to be safe when riding a bike. This weekend course is for cyclists who want to feel confident riding on the streets, even in bad weather conditions. We will teach you how to be prepared for anything that might happen. What equipment do you need? How should you ride when it’s dark outside? These questions and more are answered during this practical course. You’ll also be trained on how to clean a bike chain and change tyres. You will save a lot of money as a cyclist if you service your bike yourself. No bicycle is needed for this course. You can practise on our bikes. If you have any questions, please don’t hesitate to contact us (phone: 425-829-2356; email: info@bike.org).\n(Na podstawie: sfbike.org)\n\nTekst B — ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET\nNAME: MONICA\nHow do you like riding to your destination?\n☐ As quickly as possible | ☑ Comfortably and safely\nAre your routes smooth or bumpy?\n☑ Smooth | ☐ Bumpy\nDo you want a chic-looking bike?\n☑ Yes! | ☐ No – it doesn’t matter\nDo you want an electric bike?\n☐ Yes | ☑ No – I make my own power!\nRESULT: Thank you, Monica, for answering the questions. You should get a city bike! City bikes are very popular. They’re slower than other bikes but very comfortable and easy to get on and off. These bikes are often fitted with baskets or bags so that you can carry things with you.\n(Na podstawie: discerningcyclist.com)\n\nTekst C — A CLEVER SOLUTION\nVanMoof is a company in Holland which produces great city bikes. A few years ago, they were not making as much money as they had expected because a lot of their bikes got damaged while being transported to their clients. So, they decided to do something about it. The obvious solution was to use stronger boxes, but VanMoof came up with a cheaper idea. They realized that couriers are more careful when they deliver TVs. So VanMoof started to send their bikes in boxes which are the same size and shape as those used for very large TVs. Since the introduction of the new packaging last year, they no longer get so many complaints about damaged bikes.\n(Na podstawie: www.boredpanda.com)\n\nTekst D — TRANSFORM YOUR BIKE\nHave you heard about FUNBIKE stores? One of them is located on Magnolia Lane. You can take your standard bike there and it will be turned into an electric one for just a small part of the cost of a new electric bike. Mr Robin Hughes, a representative of FUNBIKE, says, “People are beginning to learn that the great thing about electric bikes is that you can choose to pedal yourself or use the motor when you get tired or the road is steep. Either way, you will become more active yourself, you will use your car less and do something good for the planet.”\n(Na podstawie: www.bbc.com)\n\n--- Wiadomość Moniki do Adama (uzupełnij luki 5.4.–5.7. maksymalnie pięcioma wyrazami po angielsku) ---\nHi Adam,\nI know you are a keen cyclist so I want to tell you that I’m going to get a new bike soon and I plan to start cycling a lot! I’ve never liked my old bike so I rarely use it. But my mum loves it so I will give it to her. But before that, I’m going to take it to a special shop where they will change it into 5.4. [___]. Then it will be much easier for my mum to ride.\nWhen I was wondering about what type of bike I should buy for myself, I filled in an online questionnaire and the feedback was that I should get a city bike. These bikes aren’t 5.5. [___] but they are very comfortable and well-equipped. I’ve just read about a Dutch company which produces city bikes and I’ve ordered one. I’m quite sure the bike won’t arrive damaged because the 5.6. [___] will look as if it contains a TV set so the courier will be more careful. When I get the bike, I’ll go cycling every day! I recently spent two days learning how to take care of a bike and ride it safely. Now I’m not afraid to cycle at night or when 5.7. [___]. I hope that after riding the bike for a few months I’ll be fitter and I’ll be able to go on a long cycling trip. Perhaps we could go together?\nSee you soon,\nMonica",
    "mathExpression": "Luka 5.6.: ...because the [___] will look as if it contains a TV set so the courier will be more careful.",
    "placeholder": "Wpisz odpowiedź w języku angielskim (maks. 5 wyrazów)...",
    "pdfPage": 11
  },
  {
    "id": "mjap-2024-p0b-z5-7",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "5.7",
    "orderIndex": 26,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj wiadomość, którą Monica wysłała do kolegi. Uzupełnij lukę 5.7. zgodnie z treścią tekstów (A–D), tak aby jak najbardziej precyzyjnie oddać ich sens. Lukę należy uzupełnić w języku angielskim (maksymalnie pięć wyrazów).",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D oraz wiadomość Moniki",
    "passage": "Tekst A — A GREAT IDEA FOR CYCLISTS\nIt’s important to be safe when riding a bike. This weekend course is for cyclists who want to feel confident riding on the streets, even in bad weather conditions. We will teach you how to be prepared for anything that might happen. What equipment do you need? How should you ride when it’s dark outside? These questions and more are answered during this practical course. You’ll also be trained on how to clean a bike chain and change tyres. You will save a lot of money as a cyclist if you service your bike yourself. No bicycle is needed for this course. You can practise on our bikes. If you have any questions, please don’t hesitate to contact us (phone: 425-829-2356; email: info@bike.org).\n(Na podstawie: sfbike.org)\n\nTekst B — ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET\nNAME: MONICA\nHow do you like riding to your destination?\n☐ As quickly as possible | ☑ Comfortably and safely\nAre your routes smooth or bumpy?\n☑ Smooth | ☐ Bumpy\nDo you want a chic-looking bike?\n☑ Yes! | ☐ No – it doesn’t matter\nDo you want an electric bike?\n☐ Yes | ☑ No – I make my own power!\nRESULT: Thank you, Monica, for answering the questions. You should get a city bike! City bikes are very popular. They’re slower than other bikes but very comfortable and easy to get on and off. These bikes are often fitted with baskets or bags so that you can carry things with you.\n(Na podstawie: discerningcyclist.com)\n\nTekst C — A CLEVER SOLUTION\nVanMoof is a company in Holland which produces great city bikes. A few years ago, they were not making as much money as they had expected because a lot of their bikes got damaged while being transported to their clients. So, they decided to do something about it. The obvious solution was to use stronger boxes, but VanMoof came up with a cheaper idea. They realized that couriers are more careful when they deliver TVs. So VanMoof started to send their bikes in boxes which are the same size and shape as those used for very large TVs. Since the introduction of the new packaging last year, they no longer get so many complaints about damaged bikes.\n(Na podstawie: www.boredpanda.com)\n\nTekst D — TRANSFORM YOUR BIKE\nHave you heard about FUNBIKE stores? One of them is located on Magnolia Lane. You can take your standard bike there and it will be turned into an electric one for just a small part of the cost of a new electric bike. Mr Robin Hughes, a representative of FUNBIKE, says, “People are beginning to learn that the great thing about electric bikes is that you can choose to pedal yourself or use the motor when you get tired or the road is steep. Either way, you will become more active yourself, you will use your car less and do something good for the planet.”\n(Na podstawie: www.bbc.com)\n\n--- Wiadomość Moniki do Adama (uzupełnij luki 5.4.–5.7. maksymalnie pięcioma wyrazami po angielsku) ---\nHi Adam,\nI know you are a keen cyclist so I want to tell you that I’m going to get a new bike soon and I plan to start cycling a lot! I’ve never liked my old bike so I rarely use it. But my mum loves it so I will give it to her. But before that, I’m going to take it to a special shop where they will change it into 5.4. [___]. Then it will be much easier for my mum to ride.\nWhen I was wondering about what type of bike I should buy for myself, I filled in an online questionnaire and the feedback was that I should get a city bike. These bikes aren’t 5.5. [___] but they are very comfortable and well-equipped. I’ve just read about a Dutch company which produces city bikes and I’ve ordered one. I’m quite sure the bike won’t arrive damaged because the 5.6. [___] will look as if it contains a TV set so the courier will be more careful. When I get the bike, I’ll go cycling every day! I recently spent two days learning how to take care of a bike and ride it safely. Now I’m not afraid to cycle at night or when 5.7. [___]. I hope that after riding the bike for a few months I’ll be fitter and I’ll be able to go on a long cycling trip. Perhaps we could go together?\nSee you soon,\nMonica",
    "mathExpression": "Luka 5.7.: Now I’m not afraid to cycle at night or when [___].",
    "placeholder": "Wpisz odpowiedź w języku angielskim (maks. 5 wyrazów)...",
    "pdfPage": 11
  },
  {
    "id": "mjap-2024-p0b-z6-1",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "6.1",
    "orderIndex": 27,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst (zadanie 6). Wybierz właściwą odpowiedź (A, B, C albo D), zgodną z treścią tekstu, dla pytania 6.1.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 6 · Tekst literacki (Notes from a Big Country)",
    "passage": "I went into one of my favourite local restaurants recently and sat down at a table near the door. The place was practically empty, so most of the tables were free. After a couple of minutes, a member of the staff came up to me and said, “I see you’ve seated yourself.”\n“Yes,” I replied.\n“Didn’t you see the ‘Please Wait to Be Seated’ sign?” she asked angrily.\nI’d been to that restaurant many times and, of course, I’d seen the sign before.\n“Gosh, I didn’t notice it,” I said.\n“Well, you may have to wait some time for the waiter to come to you,” she said.\nThere was no other customer within 50 feet, but that wasn’t the point. The point was that I had ignored the notice. Sometimes the American love of order goes too far.\n\nTo take another example, some years ago, America’s airlines began requiring passengers to present photographic identification when checking in for a domestic flight. The first time I heard of this was when I showed up to catch a plane at an airport 120 miles from my home.\n“I need to see your picture ID*,” said the check-in agent.\n“Really? I don’t think I have any,” I said and began emptying my pockets, and then pulling my cards from my wallet. In the end, I found an ID with my picture. It was an old driving licence.\n“I can’t accept it; it’s fifteen years old,” he said. “I need something with a recent picture of you.”\nI took a deep breath and searched my luggage. Finally, I remembered I had a copy of one of my books with a recent photo of me on the cover. I handed it to him proudly.\nHe looked at the book and then at the printed list of acceptable IDs. “Books are not on our list,” he said.\n“I’m sure it isn’t, but it’s still me. It couldn’t be more me.” I lowered my voice and looked closer at him. “Are you seriously suggesting that I ordered this book to be printed so I could get on a plane to Buffalo?”\nHe looked hard at me for another minute, then called a colleague. They exchanged opinions and called more people to discuss it. We ended up with a crowd of three check-in agents, their manager, the manager’s boss and two baggage handlers.\n“What is the point of all this anyway?” I said to the manager. “Why do you need a picture ID?”\n“It’s a Federal Aviation Administration rule,” he said.\n“But why is it a rule?”\n“You see the requirement is not simply to identify yourself, but to identify yourself in a way that precisely matches a written instruction,” he answered.\nIn the end, the manager told the agent to check me in, but warned me not to try anything like that again.\n\nNa podstawie: Bill Bryson, Notes from a Big Country\n* ID – identity document.",
    "mathExpression": "The woman working in the restaurant was annoyed because the author",
    "options": [
      {
        "key": "A",
        "label": "had chosen a seat in the restaurant himself."
      },
      {
        "key": "B",
        "label": "had sat in the wrong part of the restaurant."
      },
      {
        "key": "C",
        "label": "had refused to follow her to another table."
      },
      {
        "key": "D",
        "label": "had expected to be served immediately."
      }
    ],
    "pdfPage": 13
  },
  {
    "id": "mjap-2024-p0b-z6-2",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "6.2",
    "orderIndex": 28,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst (zadanie 6). Wybierz właściwą odpowiedź (A, B, C albo D), zgodną z treścią tekstu, dla pytania 6.2.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 6 · Tekst literacki (Notes from a Big Country)",
    "passage": "I went into one of my favourite local restaurants recently and sat down at a table near the door. The place was practically empty, so most of the tables were free. After a couple of minutes, a member of the staff came up to me and said, “I see you’ve seated yourself.”\n“Yes,” I replied.\n“Didn’t you see the ‘Please Wait to Be Seated’ sign?” she asked angrily.\nI’d been to that restaurant many times and, of course, I’d seen the sign before.\n“Gosh, I didn’t notice it,” I said.\n“Well, you may have to wait some time for the waiter to come to you,” she said.\nThere was no other customer within 50 feet, but that wasn’t the point. The point was that I had ignored the notice. Sometimes the American love of order goes too far.\n\nTo take another example, some years ago, America’s airlines began requiring passengers to present photographic identification when checking in for a domestic flight. The first time I heard of this was when I showed up to catch a plane at an airport 120 miles from my home.\n“I need to see your picture ID*,” said the check-in agent.\n“Really? I don’t think I have any,” I said and began emptying my pockets, and then pulling my cards from my wallet. In the end, I found an ID with my picture. It was an old driving licence.\n“I can’t accept it; it’s fifteen years old,” he said. “I need something with a recent picture of you.”\nI took a deep breath and searched my luggage. Finally, I remembered I had a copy of one of my books with a recent photo of me on the cover. I handed it to him proudly.\nHe looked at the book and then at the printed list of acceptable IDs. “Books are not on our list,” he said.\n“I’m sure it isn’t, but it’s still me. It couldn’t be more me.” I lowered my voice and looked closer at him. “Are you seriously suggesting that I ordered this book to be printed so I could get on a plane to Buffalo?”\nHe looked hard at me for another minute, then called a colleague. They exchanged opinions and called more people to discuss it. We ended up with a crowd of three check-in agents, their manager, the manager’s boss and two baggage handlers.\n“What is the point of all this anyway?” I said to the manager. “Why do you need a picture ID?”\n“It’s a Federal Aviation Administration rule,” he said.\n“But why is it a rule?”\n“You see the requirement is not simply to identify yourself, but to identify yourself in a way that precisely matches a written instruction,” he answered.\nIn the end, the manager told the agent to check me in, but warned me not to try anything like that again.\n\nNa podstawie: Bill Bryson, Notes from a Big Country\n* ID – identity document.",
    "mathExpression": "At the airport, the author was told that he",
    "options": [
      {
        "key": "A",
        "label": "had to catch a later flight."
      },
      {
        "key": "B",
        "label": "would have to travel 120 miles to another airport."
      },
      {
        "key": "C",
        "label": "needed two IDs to get on the plane."
      },
      {
        "key": "D",
        "label": "had an ID which was not acceptable."
      }
    ],
    "pdfPage": 13
  },
  {
    "id": "mjap-2024-p0b-z6-3",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "6.3",
    "orderIndex": 29,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst (zadanie 6). Wybierz właściwą odpowiedź (A, B, C albo D), zgodną z treścią tekstu, dla pytania 6.3.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 6 · Tekst literacki (Notes from a Big Country)",
    "passage": "I went into one of my favourite local restaurants recently and sat down at a table near the door. The place was practically empty, so most of the tables were free. After a couple of minutes, a member of the staff came up to me and said, “I see you’ve seated yourself.”\n“Yes,” I replied.\n“Didn’t you see the ‘Please Wait to Be Seated’ sign?” she asked angrily.\nI’d been to that restaurant many times and, of course, I’d seen the sign before.\n“Gosh, I didn’t notice it,” I said.\n“Well, you may have to wait some time for the waiter to come to you,” she said.\nThere was no other customer within 50 feet, but that wasn’t the point. The point was that I had ignored the notice. Sometimes the American love of order goes too far.\n\nTo take another example, some years ago, America’s airlines began requiring passengers to present photographic identification when checking in for a domestic flight. The first time I heard of this was when I showed up to catch a plane at an airport 120 miles from my home.\n“I need to see your picture ID*,” said the check-in agent.\n“Really? I don’t think I have any,” I said and began emptying my pockets, and then pulling my cards from my wallet. In the end, I found an ID with my picture. It was an old driving licence.\n“I can’t accept it; it’s fifteen years old,” he said. “I need something with a recent picture of you.”\nI took a deep breath and searched my luggage. Finally, I remembered I had a copy of one of my books with a recent photo of me on the cover. I handed it to him proudly.\nHe looked at the book and then at the printed list of acceptable IDs. “Books are not on our list,” he said.\n“I’m sure it isn’t, but it’s still me. It couldn’t be more me.” I lowered my voice and looked closer at him. “Are you seriously suggesting that I ordered this book to be printed so I could get on a plane to Buffalo?”\nHe looked hard at me for another minute, then called a colleague. They exchanged opinions and called more people to discuss it. We ended up with a crowd of three check-in agents, their manager, the manager’s boss and two baggage handlers.\n“What is the point of all this anyway?” I said to the manager. “Why do you need a picture ID?”\n“It’s a Federal Aviation Administration rule,” he said.\n“But why is it a rule?”\n“You see the requirement is not simply to identify yourself, but to identify yourself in a way that precisely matches a written instruction,” he answered.\nIn the end, the manager told the agent to check me in, but warned me not to try anything like that again.\n\nNa podstawie: Bill Bryson, Notes from a Big Country\n* ID – identity document.",
    "mathExpression": "The author showed the check-in agent a copy of his book in order to",
    "options": [
      {
        "key": "A",
        "label": "attract the attention of people standing nearby."
      },
      {
        "key": "B",
        "label": "check if his books were on the agent’s list."
      },
      {
        "key": "C",
        "label": "identify himself with an up-to-date photograph."
      },
      {
        "key": "D",
        "label": "prove that he was a well-known writer."
      }
    ],
    "pdfPage": 13
  },
  {
    "id": "mjap-2024-p0b-z6-4",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "6.4",
    "orderIndex": 30,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst (zadanie 6). Wybierz właściwą odpowiedź (A, B, C albo D), zgodną z treścią tekstu, dla pytania 6.4.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 6 · Tekst literacki (Notes from a Big Country)",
    "passage": "I went into one of my favourite local restaurants recently and sat down at a table near the door. The place was practically empty, so most of the tables were free. After a couple of minutes, a member of the staff came up to me and said, “I see you’ve seated yourself.”\n“Yes,” I replied.\n“Didn’t you see the ‘Please Wait to Be Seated’ sign?” she asked angrily.\nI’d been to that restaurant many times and, of course, I’d seen the sign before.\n“Gosh, I didn’t notice it,” I said.\n“Well, you may have to wait some time for the waiter to come to you,” she said.\nThere was no other customer within 50 feet, but that wasn’t the point. The point was that I had ignored the notice. Sometimes the American love of order goes too far.\n\nTo take another example, some years ago, America’s airlines began requiring passengers to present photographic identification when checking in for a domestic flight. The first time I heard of this was when I showed up to catch a plane at an airport 120 miles from my home.\n“I need to see your picture ID*,” said the check-in agent.\n“Really? I don’t think I have any,” I said and began emptying my pockets, and then pulling my cards from my wallet. In the end, I found an ID with my picture. It was an old driving licence.\n“I can’t accept it; it’s fifteen years old,” he said. “I need something with a recent picture of you.”\nI took a deep breath and searched my luggage. Finally, I remembered I had a copy of one of my books with a recent photo of me on the cover. I handed it to him proudly.\nHe looked at the book and then at the printed list of acceptable IDs. “Books are not on our list,” he said.\n“I’m sure it isn’t, but it’s still me. It couldn’t be more me.” I lowered my voice and looked closer at him. “Are you seriously suggesting that I ordered this book to be printed so I could get on a plane to Buffalo?”\nHe looked hard at me for another minute, then called a colleague. They exchanged opinions and called more people to discuss it. We ended up with a crowd of three check-in agents, their manager, the manager’s boss and two baggage handlers.\n“What is the point of all this anyway?” I said to the manager. “Why do you need a picture ID?”\n“It’s a Federal Aviation Administration rule,” he said.\n“But why is it a rule?”\n“You see the requirement is not simply to identify yourself, but to identify yourself in a way that precisely matches a written instruction,” he answered.\nIn the end, the manager told the agent to check me in, but warned me not to try anything like that again.\n\nNa podstawie: Bill Bryson, Notes from a Big Country\n* ID – identity document.",
    "mathExpression": "The manager at the airport told the author to",
    "options": [
      {
        "key": "A",
        "label": "search his personal luggage once again."
      },
      {
        "key": "B",
        "label": "follow the regulations in the future."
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
    "id": "mjap-2024-p0b-z6-5",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "6.5",
    "orderIndex": 31,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst (zadanie 6). Wybierz właściwą odpowiedź (A, B, C albo D), zgodną z treścią tekstu, dla pytania 6.5.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 6 · Tekst literacki (Notes from a Big Country)",
    "passage": "I went into one of my favourite local restaurants recently and sat down at a table near the door. The place was practically empty, so most of the tables were free. After a couple of minutes, a member of the staff came up to me and said, “I see you’ve seated yourself.”\n“Yes,” I replied.\n“Didn’t you see the ‘Please Wait to Be Seated’ sign?” she asked angrily.\nI’d been to that restaurant many times and, of course, I’d seen the sign before.\n“Gosh, I didn’t notice it,” I said.\n“Well, you may have to wait some time for the waiter to come to you,” she said.\nThere was no other customer within 50 feet, but that wasn’t the point. The point was that I had ignored the notice. Sometimes the American love of order goes too far.\n\nTo take another example, some years ago, America’s airlines began requiring passengers to present photographic identification when checking in for a domestic flight. The first time I heard of this was when I showed up to catch a plane at an airport 120 miles from my home.\n“I need to see your picture ID*,” said the check-in agent.\n“Really? I don’t think I have any,” I said and began emptying my pockets, and then pulling my cards from my wallet. In the end, I found an ID with my picture. It was an old driving licence.\n“I can’t accept it; it’s fifteen years old,” he said. “I need something with a recent picture of you.”\nI took a deep breath and searched my luggage. Finally, I remembered I had a copy of one of my books with a recent photo of me on the cover. I handed it to him proudly.\nHe looked at the book and then at the printed list of acceptable IDs. “Books are not on our list,” he said.\n“I’m sure it isn’t, but it’s still me. It couldn’t be more me.” I lowered my voice and looked closer at him. “Are you seriously suggesting that I ordered this book to be printed so I could get on a plane to Buffalo?”\nHe looked hard at me for another minute, then called a colleague. They exchanged opinions and called more people to discuss it. We ended up with a crowd of three check-in agents, their manager, the manager’s boss and two baggage handlers.\n“What is the point of all this anyway?” I said to the manager. “Why do you need a picture ID?”\n“It’s a Federal Aviation Administration rule,” he said.\n“But why is it a rule?”\n“You see the requirement is not simply to identify yourself, but to identify yourself in a way that precisely matches a written instruction,” he answered.\nIn the end, the manager told the agent to check me in, but warned me not to try anything like that again.\n\nNa podstawie: Bill Bryson, Notes from a Big Country\n* ID – identity document.",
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
        "label": "A MISSED CHANCE"
      },
      {
        "key": "D",
        "label": "PROBLEMS CAUSED BY RULES"
      }
    ],
    "pdfPage": 13
  },
  {
    "id": "mjap-2024-p0b-z7-1",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "7.1",
    "orderIndex": 32,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst, z którego usunięto cztery zdania. Wybierz zdanie (A–E), które poprawnie uzupełnia lukę 7.1., aby otrzymać spójny i logiczny tekst. Jedno zdanie zostało podane dodatkowo.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 7 · A BRILLIANT REPLY",
    "passage": "Did you know about the friendship between the two famous geniuses, the physicist Albert Einstein, and the silent movie star, Charlie Chaplin? It started during Einstein’s US tour in the early 1930s. 7.1. _____ His work as a scientist was so admired that he was even given the keys to the city! Later, he went to California in order to give a lecture at the California Institute of Technology. Because he was known as a huge film lover, he was invited to watch a film at Universal Studios. 7.2. _____ The man agreed to do so. Even though Einstein and Chaplin had exchanged letters, this was the first time the two geniuses met in person. Shortly after, they took a tour of Universal Studios. They also had lunch together, during which they talked about many serious social and political issues. 7.3. _____ For example, Einstein said to Chaplin, “What I most admire about your art is its universality. You don’t say a word, yet the world understands you!” 7.4. _____ He said, “True. But your glory is even greater! The whole world admires you, even though they don’t understand a word of what you say.”\n\nNa podstawie: www.openculture.com",
    "mathExpression": "Uzupełnienie luki 7.1.:",
    "options": [
      {
        "key": "A",
        "label": "While there, he asked a film director to arrange a meeting with Chaplin."
      },
      {
        "key": "B",
        "label": "He arrived in America in December 1930 and visited New York first."
      },
      {
        "key": "C",
        "label": "Chaplin’s reply to this was both intelligent and full of humour."
      },
      {
        "key": "D",
        "label": "The two extraordinary men also shared some amusing moments."
      },
      {
        "key": "E",
        "label": "Chaplin went on tour of the USA at the same time."
      }
    ],
    "pdfPage": 14
  },
  {
    "id": "mjap-2024-p0b-z7-2",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "7.2",
    "orderIndex": 33,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst, z którego usunięto cztery zdania. Wybierz zdanie (A–E), które poprawnie uzupełnia lukę 7.2., aby otrzymać spójny i logiczny tekst. Jedno zdanie zostało podane dodatkowo.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 7 · A BRILLIANT REPLY",
    "passage": "Did you know about the friendship between the two famous geniuses, the physicist Albert Einstein, and the silent movie star, Charlie Chaplin? It started during Einstein’s US tour in the early 1930s. 7.1. _____ His work as a scientist was so admired that he was even given the keys to the city! Later, he went to California in order to give a lecture at the California Institute of Technology. Because he was known as a huge film lover, he was invited to watch a film at Universal Studios. 7.2. _____ The man agreed to do so. Even though Einstein and Chaplin had exchanged letters, this was the first time the two geniuses met in person. Shortly after, they took a tour of Universal Studios. They also had lunch together, during which they talked about many serious social and political issues. 7.3. _____ For example, Einstein said to Chaplin, “What I most admire about your art is its universality. You don’t say a word, yet the world understands you!” 7.4. _____ He said, “True. But your glory is even greater! The whole world admires you, even though they don’t understand a word of what you say.”\n\nNa podstawie: www.openculture.com",
    "mathExpression": "Uzupełnienie luki 7.2.:",
    "options": [
      {
        "key": "A",
        "label": "While there, he asked a film director to arrange a meeting with Chaplin."
      },
      {
        "key": "B",
        "label": "He arrived in America in December 1930 and visited New York first."
      },
      {
        "key": "C",
        "label": "Chaplin’s reply to this was both intelligent and full of humour."
      },
      {
        "key": "D",
        "label": "The two extraordinary men also shared some amusing moments."
      },
      {
        "key": "E",
        "label": "Chaplin went on tour of the USA at the same time."
      }
    ],
    "pdfPage": 14
  },
  {
    "id": "mjap-2024-p0b-z7-3",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "7.3",
    "orderIndex": 34,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst, z którego usunięto cztery zdania. Wybierz zdanie (A–E), które poprawnie uzupełnia lukę 7.3., aby otrzymać spójny i logiczny tekst. Jedno zdanie zostało podane dodatkowo.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 7 · A BRILLIANT REPLY",
    "passage": "Did you know about the friendship between the two famous geniuses, the physicist Albert Einstein, and the silent movie star, Charlie Chaplin? It started during Einstein’s US tour in the early 1930s. 7.1. _____ His work as a scientist was so admired that he was even given the keys to the city! Later, he went to California in order to give a lecture at the California Institute of Technology. Because he was known as a huge film lover, he was invited to watch a film at Universal Studios. 7.2. _____ The man agreed to do so. Even though Einstein and Chaplin had exchanged letters, this was the first time the two geniuses met in person. Shortly after, they took a tour of Universal Studios. They also had lunch together, during which they talked about many serious social and political issues. 7.3. _____ For example, Einstein said to Chaplin, “What I most admire about your art is its universality. You don’t say a word, yet the world understands you!” 7.4. _____ He said, “True. But your glory is even greater! The whole world admires you, even though they don’t understand a word of what you say.”\n\nNa podstawie: www.openculture.com",
    "mathExpression": "Uzupełnienie luki 7.3.:",
    "options": [
      {
        "key": "A",
        "label": "While there, he asked a film director to arrange a meeting with Chaplin."
      },
      {
        "key": "B",
        "label": "He arrived in America in December 1930 and visited New York first."
      },
      {
        "key": "C",
        "label": "Chaplin’s reply to this was both intelligent and full of humour."
      },
      {
        "key": "D",
        "label": "The two extraordinary men also shared some amusing moments."
      },
      {
        "key": "E",
        "label": "Chaplin went on tour of the USA at the same time."
      }
    ],
    "pdfPage": 14
  },
  {
    "id": "mjap-2024-p0b-z7-4",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "7.4",
    "orderIndex": 35,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst, z którego usunięto cztery zdania. Wybierz zdanie (A–E), które poprawnie uzupełnia lukę 7.4., aby otrzymać spójny i logiczny tekst. Jedno zdanie zostało podane dodatkowo.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 7 · A BRILLIANT REPLY",
    "passage": "Did you know about the friendship between the two famous geniuses, the physicist Albert Einstein, and the silent movie star, Charlie Chaplin? It started during Einstein’s US tour in the early 1930s. 7.1. _____ His work as a scientist was so admired that he was even given the keys to the city! Later, he went to California in order to give a lecture at the California Institute of Technology. Because he was known as a huge film lover, he was invited to watch a film at Universal Studios. 7.2. _____ The man agreed to do so. Even though Einstein and Chaplin had exchanged letters, this was the first time the two geniuses met in person. Shortly after, they took a tour of Universal Studios. They also had lunch together, during which they talked about many serious social and political issues. 7.3. _____ For example, Einstein said to Chaplin, “What I most admire about your art is its universality. You don’t say a word, yet the world understands you!” 7.4. _____ He said, “True. But your glory is even greater! The whole world admires you, even though they don’t understand a word of what you say.”\n\nNa podstawie: www.openculture.com",
    "mathExpression": "Uzupełnienie luki 7.4.:",
    "options": [
      {
        "key": "A",
        "label": "While there, he asked a film director to arrange a meeting with Chaplin."
      },
      {
        "key": "B",
        "label": "He arrived in America in December 1930 and visited New York first."
      },
      {
        "key": "C",
        "label": "Chaplin’s reply to this was both intelligent and full of humour."
      },
      {
        "key": "D",
        "label": "The two extraordinary men also shared some amusing moments."
      },
      {
        "key": "E",
        "label": "Chaplin went on tour of the USA at the same time."
      }
    ],
    "pdfPage": 14
  },
  {
    "id": "mjap-2024-p0b-z8-1",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "8.1",
    "orderIndex": 36,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Uzupełnij minidialog 8.1. Wybierz spośród podanych opcji (A, B albo C) brakującą wypowiedź lub jej fragment, tak aby otrzymać spójny i logiczny tekst.",
    "requiresPdfReference": false,
    "mathExpression": "X: Let’s take the lift. | Y: _____ We’ll have to use the stairs instead.",
    "options": [
      {
        "key": "A",
        "label": "It’s just here."
      },
      {
        "key": "B",
        "label": "It’s much faster."
      },
      {
        "key": "C",
        "label": "It’s not working."
      }
    ],
    "pdfPage": 15
  },
  {
    "id": "mjap-2024-p0b-z8-2",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "8.2",
    "orderIndex": 37,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Uzupełnij minidialog 8.2. Wybierz spośród podanych opcji (A, B albo C) brakującą wypowiedź lub jej fragment, tak aby otrzymać spójny i logiczny tekst.",
    "requiresPdfReference": false,
    "mathExpression": "X: Nice to see you, Dave. Sorry, Betty’s not at home at the moment. | Y: OK. _____ | X: But not earlier than 6 p.m. She’s gone to the doctor’s.",
    "options": [
      {
        "key": "A",
        "label": "I’ll come back later, then."
      },
      {
        "key": "B",
        "label": "It’ll take me too long, I’m afraid."
      },
      {
        "key": "C",
        "label": "She won’t be home any time soon."
      }
    ],
    "pdfPage": 15
  },
  {
    "id": "mjap-2024-p0b-z8-3",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "8.3",
    "orderIndex": 38,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Uzupełnij minidialog 8.3. Wybierz spośród podanych opcji (A, B albo C) brakującą wypowiedź lub jej fragment, tak aby otrzymać spójny i logiczny tekst.",
    "requiresPdfReference": false,
    "mathExpression": "X: Excuse me. _____ | Y: It’s not mine. I only have this small bag.",
    "options": [
      {
        "key": "A",
        "label": "Where have you put my luggage?"
      },
      {
        "key": "B",
        "label": "Who does this luggage belong to?"
      },
      {
        "key": "C",
        "label": "Why didn’t you take any luggage?"
      }
    ],
    "pdfPage": 15
  },
  {
    "id": "mjap-2024-p0b-z9-1",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "9.1",
    "orderIndex": 39,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Zadanie 9.1. Spośród podanych opcji (A, B albo C) wybierz tę, która najlepiej oddaje sens wyróżnionego zdania lub jego fragmentu.",
    "requiresPdfReference": false,
    "mathExpression": "Why don’t we take part in the competition?",
    "options": [
      {
        "key": "A",
        "label": "What about taking part in the competition?"
      },
      {
        "key": "B",
        "label": "Why are we taking part in the competition?"
      },
      {
        "key": "C",
        "label": "Which competition would you like to take part in?"
      }
    ],
    "pdfPage": 16
  },
  {
    "id": "mjap-2024-p0b-z9-2",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "9.2",
    "orderIndex": 40,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Zadanie 9.2. Spośród podanych opcji (A, B albo C) wybierz tę, która najlepiej oddaje sens wyróżnionego fragmentu zdania.",
    "requiresPdfReference": false,
    "mathExpression": "It is not necessary for you to help me if you are busy. (wyróżniony fragment: „It is not necessary for you to help”)",
    "options": [
      {
        "key": "A",
        "label": "You mustn’t help"
      },
      {
        "key": "B",
        "label": "You don’t need to help"
      },
      {
        "key": "C",
        "label": "You couldn’t help"
      }
    ],
    "pdfPage": 16
  },
  {
    "id": "mjap-2024-p0b-z9-3",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "9.3",
    "orderIndex": 41,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Zadanie 9.3. Spośród podanych opcji (A, B albo C) wybierz tę, która najlepiej oddaje sens wyróżnionego zdania.",
    "requiresPdfReference": false,
    "mathExpression": "He wasn’t strong enough to lift the suitcase.",
    "options": [
      {
        "key": "A",
        "label": "He was so strong that he lifted the suitcase easily."
      },
      {
        "key": "B",
        "label": "He lifted the suitcase although he was weak."
      },
      {
        "key": "C",
        "label": "He was too weak to lift the suitcase."
      }
    ],
    "pdfPage": 16
  },
  {
    "id": "mjap-2024-p0b-z9-4",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "9.4",
    "orderIndex": 42,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Zadanie 9.4. Spośród podanych opcji (A, B albo C) wybierz tę, która najlepiej oddaje sens wyróżnionego fragmentu zdania.",
    "requiresPdfReference": false,
    "mathExpression": "When I was a teenager, I often played football but now I don’t. I’m too busy. (wyróżniony fragment: „often played”)",
    "options": [
      {
        "key": "A",
        "label": "wanted to play"
      },
      {
        "key": "B",
        "label": "had to play"
      },
      {
        "key": "C",
        "label": "used to play"
      }
    ],
    "pdfPage": 16
  },
  {
    "id": "mjap-2024-p0b-z10-1",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "10.1",
    "orderIndex": 43,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst. Uzupełnij lukę 10.1., wpisując jeden wyraz z ramki w odpowiedniej formie, tak aby powstał spójny i logiczny tekst. Wymagana jest pełna poprawność gramatyczna i ortograficzna. Jeden wyraz podano dodatkowo.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 10 · A PUB WITH CATS",
    "passage": "Wyrazy z ramki (jeden wyraz jest dodatkowy): attract · call · invite · jump\n\nThe Bag of Nails in Bristol, England, is not a typical pub. There are cats everywhere and there is a big sign warning visitors that dogs aren’t allowed inside. The Bag of Nails is often 10.1. _____ Bristol’s ‘cat pub’. The owner, Luke Daniels, says: “My pub is not a trendy cat café. The cats just happen to live here and they seem to be quite happy. The main 10.2. _____ in my pub is not the cats, but the room where guests can play lots of different board games.”\n\nBut how did the cats get there? Luke explains that the first one, Molly, was adopted by him when he became the owner of the pub 10 years ago. All the other cats were born in the pub. Now, fifteen cats are living there. Some of them surprise guests by suddenly 10.3. _____ onto the chairs. Others are shy and run upstairs to where Luke lives. There’s no doubt that the pub is very popular with cat lovers. Why not drop by when you’re in town?\n\nNa podstawie: www.atlasobscura.com",
    "mathExpression": "Luka 10.1.: The Bag of Nails is often [___] Bristol’s ‘cat pub’.",
    "placeholder": "Wpisz dokładnie jeden wyraz...",
    "pdfPage": 17
  },
  {
    "id": "mjap-2024-p0b-z10-2",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "10.2",
    "orderIndex": 44,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst. Uzupełnij lukę 10.2., wpisując jeden wyraz z ramki w odpowiedniej formie, tak aby powstał spójny i logiczny tekst. Wymagana jest pełna poprawność gramatyczna i ortograficzna. Jeden wyraz podano dodatkowo.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 10 · A PUB WITH CATS",
    "passage": "Wyrazy z ramki (jeden wyraz jest dodatkowy): attract · call · invite · jump\n\nThe Bag of Nails in Bristol, England, is not a typical pub. There are cats everywhere and there is a big sign warning visitors that dogs aren’t allowed inside. The Bag of Nails is often 10.1. _____ Bristol’s ‘cat pub’. The owner, Luke Daniels, says: “My pub is not a trendy cat café. The cats just happen to live here and they seem to be quite happy. The main 10.2. _____ in my pub is not the cats, but the room where guests can play lots of different board games.”\n\nBut how did the cats get there? Luke explains that the first one, Molly, was adopted by him when he became the owner of the pub 10 years ago. All the other cats were born in the pub. Now, fifteen cats are living there. Some of them surprise guests by suddenly 10.3. _____ onto the chairs. Others are shy and run upstairs to where Luke lives. There’s no doubt that the pub is very popular with cat lovers. Why not drop by when you’re in town?\n\nNa podstawie: www.atlasobscura.com",
    "mathExpression": "Luka 10.2.: The main [___] in my pub is not the cats, but the room where guests can play lots of different board games.",
    "placeholder": "Wpisz dokładnie jeden wyraz...",
    "pdfPage": 17
  },
  {
    "id": "mjap-2024-p0b-z10-3",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "10.3",
    "orderIndex": 45,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst. Uzupełnij lukę 10.3., wpisując jeden wyraz z ramki w odpowiedniej formie, tak aby powstał spójny i logiczny tekst. Wymagana jest pełna poprawność gramatyczna i ortograficzna. Jeden wyraz podano dodatkowo.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 10 · A PUB WITH CATS",
    "passage": "Wyrazy z ramki (jeden wyraz jest dodatkowy): attract · call · invite · jump\n\nThe Bag of Nails in Bristol, England, is not a typical pub. There are cats everywhere and there is a big sign warning visitors that dogs aren’t allowed inside. The Bag of Nails is often 10.1. _____ Bristol’s ‘cat pub’. The owner, Luke Daniels, says: “My pub is not a trendy cat café. The cats just happen to live here and they seem to be quite happy. The main 10.2. _____ in my pub is not the cats, but the room where guests can play lots of different board games.”\n\nBut how did the cats get there? Luke explains that the first one, Molly, was adopted by him when he became the owner of the pub 10 years ago. All the other cats were born in the pub. Now, fifteen cats are living there. Some of them surprise guests by suddenly 10.3. _____ onto the chairs. Others are shy and run upstairs to where Luke lives. There’s no doubt that the pub is very popular with cat lovers. Why not drop by when you’re in town?\n\nNa podstawie: www.atlasobscura.com",
    "mathExpression": "Luka 10.3.: Some of them surprise guests by suddenly [___] onto the chairs.",
    "placeholder": "Wpisz dokładnie jeden wyraz...",
    "pdfPage": 17
  },
  {
    "id": "mjap-2024-p0b-z11-1",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "11.1",
    "orderIndex": 46,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Zadanie 11.1. Wykorzystując wyraz podany drukowanymi literami, uzupełnij zdanie z luką, tak aby zachować sens zdania wyjściowego (maksymalnie cztery wyrazy, wliczając wyraz podany; nie zmieniaj jego formy; wymagana pełna poprawność ortograficzna i gramatyczna).",
    "requiresPdfReference": false,
    "mathExpression": "Mobile phones cost as much as they did last year. | Słowo kluczowe: CHANGED | The prices of mobile phones [___] last year.",
    "placeholder": "Wpisz uzupełnienie luki w języku angielskim (maks. 4 wyrazy)...",
    "pdfPage": 18
  },
  {
    "id": "mjap-2024-p0b-z11-2",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "11.2",
    "orderIndex": 47,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Zadanie 11.2. Wykorzystując wyraz podany drukowanymi literami, uzupełnij zdanie z luką, tak aby zachować sens zdania wyjściowego (maksymalnie cztery wyrazy, wliczając wyraz podany; nie zmieniaj jego formy; wymagana pełna poprawność ortograficzna i gramatyczna).",
    "requiresPdfReference": false,
    "mathExpression": "They might have problems with booking a flight to Paris at the last minute. | Słowo kluczowe: THEM | It might be difficult [___] a flight to Paris at the last minute.",
    "placeholder": "Wpisz uzupełnienie luki w języku angielskim (maks. 4 wyrazy)...",
    "pdfPage": 18
  },
  {
    "id": "mjap-2024-p0b-z11-3",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "11.3",
    "orderIndex": 48,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Zadanie 11.3. Wykorzystując wyraz podany drukowanymi literami, uzupełnij zdanie z luką, tak aby zachować sens zdania wyjściowego (maksymalnie cztery wyrazy, wliczając wyraz podany; nie zmieniaj jego formy; wymagana pełna poprawność ortograficzna i gramatyczna).",
    "requiresPdfReference": false,
    "mathExpression": "May I borrow your chemistry book? | Słowo kluczowe: MIND | Do you [___] borrow your chemistry book?",
    "placeholder": "Wpisz uzupełnienie luki w języku angielskim (maks. 4 wyrazy)...",
    "pdfPage": 18
  },
  {
    "id": "mjap-2024-p0b-z12",
    "sheetId": "ang-2024-f2023-podst-maj-b",
    "taskNumber": "12",
    "orderIndex": 49,
    "type": "open",
    "maxPoints": 12,
    "prompt": "Właśnie wróciłeś(-aś) z wycieczki, na którą postanowiłeś(-aś) wybrać się w pojedynkę – bez towarzystwa. We wpisie na swoim blogu:\n• poinformuj, dokąd się wybrałeś(-aś), i wyjaśnij, dlaczego zdecydowałeś(-aś) się pojechać w pojedynkę\n• zrelacjonuj nieoczekiwane spotkanie, które miało miejsce w trakcie wycieczki\n• opisz pamiątkę przywiezioną z wycieczki\n• doradź czytelnikom bloga, o czym muszą pamiętać, gdy wybierają się na wycieczkę w pojedynkę.\n\nNapisz swoją wypowiedź w języku angielskim. Rozwiń swoją wypowiedź w każdym z czterech podpunktów, tak aby osoba nieznająca polecenia w języku polskim uzyskała wszystkie wskazane w nim informacje. Długość wypowiedzi powinna wynosić od 80 do 130 wyrazów (nie licząc wyrazów podanych na początku wypowiedzi).",
    "requiresPdfReference": false,
    "mathExpression": "Początek czystopisu: Hi, everyone! I’m back from my trip. I went on it all by myself.",
    "placeholder": "Kontynuuj wpis na blogu w języku angielskim (pamiętaj o rozwinięciu wszystkich 4 podpunktów)...",
    "openLabel": "Twoja wypowiedź pisemna (zadanie otwarte)",
    "showWordCount": true,
    "wordCountRange": "80–130 wyrazów",
    "pdfPage": 19
  }
];

  const ANSWER_KEYS = {
  "mjap-2024-p0b-z1-1": {
    "taskId": "mjap-2024-p0b-z1-1",
    "officialAnswer": "F",
    "acceptedValues": [
      "F"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: F (False).",
      "steps": [
        "Odsłuchaj rozmowę z kobietą prowadzącą taksówkę w nagraniu CKE (Zadanie 1).",
        "II.5) Znajdowanie określonych informacji w wypowiedzi — informacja o doradzeniu znajomemu przystąpienia do egzaminu na taksówkarza jest niezgodna z treścią nagrania."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z1-2": {
    "taskId": "mjap-2024-p0b-z1-2",
    "officialAnswer": "F",
    "acceptedValues": [
      "F"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: F (False).",
      "steps": [
        "Odsłuchaj rozmowę ze Stellą w nagraniu CKE (Zadanie 1).",
        "II.5) Zdanie mówiące o problemach ze zdaniem egzaminu „The Knowledge” jest niezgodne z treścią nagrania."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z1-3": {
    "taskId": "mjap-2024-p0b-z1-3",
    "officialAnswer": "T",
    "acceptedValues": [
      "T"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: T (True).",
      "steps": [
        "Odsłuchaj rozmowę ze Stellą w nagraniu CKE (Zadanie 1).",
        "II.5) W nagraniu Stella potwierdza, że nie przeszkadza jej praca w porze nocnej."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z1-4": {
    "taskId": "mjap-2024-p0b-z1-4",
    "officialAnswer": "T",
    "acceptedValues": [
      "T"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: T (True).",
      "steps": [
        "Odsłuchaj rozmowę ze Stellą w nagraniu CKE (Zadanie 1).",
        "II.5) Stella wyraża zadowolenie z zarobków uzyskiwanych z prowadzenia taksówki."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z1-5": {
    "taskId": "mjap-2024-p0b-z1-5",
    "officialAnswer": "T",
    "acceptedValues": [
      "T"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: T (True).",
      "steps": [
        "Odsłuchaj rozmowę ze Stellą w nagraniu CKE (Zadanie 1).",
        "II.5) Rozmówczyni potwierdza, że lubi rozmawiać ze swoimi pasażerami."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z2-1": {
    "taskId": "mjap-2024-p0b-z2-1",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): A.",
      "steps": [
        "Odsłuchaj wypowiedź 2.1. w nagraniu CKE, zwracając uwagę na kontekst sytuacyjny.",
        "II.4) Określanie kontekstu wypowiedzi — mówca oprowadza zwiedzających po danym miejscu ('is giving visitors a tour of a place')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z2-2": {
    "taskId": "mjap-2024-p0b-z2-2",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): C.",
      "steps": [
        "Odsłuchaj wypowiedź 2.2. w nagraniu CKE i uchwyć jej główny sens.",
        "II.2) Określanie głównej myśli wypowiedzi — mówca opowiada o pomyśle, który nie zakończył się sukcesem ('talks about an idea which wasn’t successful')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z2-3": {
    "taskId": "mjap-2024-p0b-z2-3",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): D.",
      "steps": [
        "Odsłuchaj wypowiedź 2.3. w nagraniu CKE, zwracając uwagę na cel nadawcy.",
        "II.3) Określanie intencji nadawcy wypowiedzi — mówca zachęca słuchaczy do zakupu konkretnego produktu ('encourages listeners to buy a certain product')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z2-4": {
    "taskId": "mjap-2024-p0b-z2-4",
    "officialAnswer": "F",
    "acceptedValues": [
      "F"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): F.",
      "steps": [
        "Odsłuchaj wypowiedź 2.4. w nagraniu CKE, zwracając uwagę na intencję wypowiedzi.",
        "II.3) Określanie intencji nadawcy wypowiedzi — mówca zaprasza słuchaczy na weekendowe warsztaty ('invites listeners to take part in a weekend workshop')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z2-5": {
    "taskId": "mjap-2024-p0b-z2-5",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 4 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): B.",
      "steps": [
        "Odsłuchaj wypowiedź 2.5. w nagraniu CKE i wyciągnij wniosek z podanych informacji.",
        "II.7) Wyciąganie wniosków z wypowiedzi — mówca jest zadowolony z wyników konkursu ('is pleased with the results of a competition')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z3-1": {
    "taskId": "mjap-2024-p0b-z3-1",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): C.",
      "steps": [
        "Odsłuchaj Tekst 1. w Zadaniu 3 i wychwyć szczegółową informację o zawartości torby.",
        "II.5) Znajdowanie określonych informacji w wypowiedzi — w torbie kobiety znaleziono ubrania ('clothes')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z3-2": {
    "taskId": "mjap-2024-p0b-z3-2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): A.",
      "steps": [
        "Odsłuchaj Tekst 1. w Zadaniu 3, zwracając uwagę na role rozmówców.",
        "II.4) Określanie kontekstu wypowiedzi — kobieta rozmawiająca z policjantem jest ekspedientką w sklepie ('a shop assistant')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z3-3": {
    "taskId": "mjap-2024-p0b-z3-3",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): C.",
      "steps": [
        "Odsłuchaj Tekst 2. w Zadaniu 3 i sprawdź, co zrobili Julian i jego żona.",
        "II.5) Znajdowanie określonych informacji — para mieszkała i pracowała w zamku ('They lived and worked in a castle')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z3-4": {
    "taskId": "mjap-2024-p0b-z3-4",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): A.",
      "steps": [
        "Odsłuchaj Tekst 2. w Zadaniu 3, zwracając uwagę na warunki panujące w zamku (przeczenie NOT).",
        "II.5) Znajdowanie określonych informacji — podczas pobytu w zamku para nie mogła korzystać ze światła elektrycznego ('use electric lights')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z3-5": {
    "taskId": "mjap-2024-p0b-z3-5",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): C.",
      "steps": [
        "Odsłuchaj końcową część Tekstu 2. w Zadaniu 3.",
        "II.3) Określanie intencji nadawcy wypowiedzi — pod koniec nagrania Julian wyraża swoją opinię o miejscu, w którym można odpocząć ('expresses his opinion about a place where you can relax')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z4-1": {
    "taskId": "mjap-2024-p0b-z4-1",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): D.",
      "steps": [
        "Akapit 4.1. opisuje pomysł stworzenia podwodnego muzeum rzeźb jako alternatywy dla nurków, aby ochronić zagrożoną rafę koralową i morskie stworzenia ('protect the endangered coral reef').",
        "Odpowiada to nagłówkowi D: 'AN IDEA TO SAVE A PLACE OF NATURAL BEAUTY'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z4-2": {
    "taskId": "mjap-2024-p0b-z4-2",
    "officialAnswer": "F",
    "acceptedValues": [
      "F"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): F.",
      "steps": [
        "Akapit 4.2. opisuje blisko 500 naturalnej wielkości postaci ludzkich wzorowanych na mieszkańcach (uśmiechnięta dziewczynka, sześcioro ludzi biznesu, zmęczony mężczyzna za biurkiem).",
        "Pasuje to do nagłówka F: 'SCULPTURES SHOWING DIFFERENT PEOPLE'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z4-3": {
    "taskId": "mjap-2024-p0b-z4-3",
    "officialAnswer": "E",
    "acceptedValues": [
      "E"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): E.",
      "steps": [
        "Akapit 4.3. przedstawia różne sposoby podziwiania rzeźb: snorkeling, nurkowanie z akwalungiem oraz wycieczki łodzią ze szklanym dnem lub pakiety łączone.",
        "Odpowiada to nagłówkowi E: 'VARIOUS WAYS TO VIEW THE SCULPTURES'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z4-4": {
    "taskId": "mjap-2024-p0b-z4-4",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 5 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): C.",
      "steps": [
        "Akapit 4.4. zawiera zasady i praktyczne wskazówki dla odwiedzających: zaplanowanie transportu, wymóg krótkiego szkolenia i opieki instruktora bez licencji, zakaz dotykania rzeźb i płoszenia zwierząt oraz konieczność użycia ekologicznego kremu z filtrem.",
        "Odpowiada to nagłówkowi C: 'RULES AND ADVICE FOR UNDERWATER VISITORS'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z5-1": {
    "taskId": "mjap-2024-p0b-z5-1",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 6 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): B.",
      "steps": [
        "Tekst B ('ANSWER THE QUESTIONS TO DECIDE WHAT BIKE TO GET') to kwestionariusz pytający rowerzystę o preferencje jazdy (komfort/szybkość, nawierzchnia, wygląd, napęd elektryczny)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z5-2": {
    "taskId": "mjap-2024-p0b-z5-2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 6 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): A.",
      "steps": [
        "Tekst A ('A GREAT IDEA FOR CYCLISTS') reklamuje praktyczny kurs weekendowy uczący pewnej jazdy po ulicach oraz podstawowego serwisowania roweru."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z5-3": {
    "taskId": "mjap-2024-p0b-z5-3",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 6 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): C.",
      "steps": [
        "Tekst C ('A CLEVER SOLUTION') opisuje, jak holenderska firma VanMoof poradziła sobie ze stratami finansowymi wynikającymi z uszkodzeń rowerów w transporcie, zmieniając pudełka na przypominające opakowania dużych telewizorów."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z5-4": {
    "taskId": "mjap-2024-p0b-z5-4",
    "officialAnswer": "an electric one / an electric bike/bicycle",
    "acceptedValues": [
      "an electric one",
      "an electric bike",
      "an electric bicycle",
      "electric",
      "a electric",
      "an electric",
      "an electrical bike",
      "electrical bike",
      "a electrical bike",
      "the electrical bike",
      "an electrical bicycle",
      "electric vehicle",
      "a electric vehicle",
      "an electric vehicle",
      "ev",
      "an ev",
      "a ev",
      "e-bike",
      "an e-bike",
      "a e-bike",
      "ebike",
      "an ebike",
      "motor bike",
      "a motor bike",
      "an motor bike",
      "the motor bike",
      "motorbike",
      "a motorbike",
      "a bike with electric motor",
      "a bike with electric engine",
      "bike with electric motor",
      "bike with electric engine",
      "bike with an electric motor",
      "bike with an electric engine",
      "electric bike",
      "a electric bike",
      "the electric bike",
      "electric bicycle",
      "a electric bicycle",
      "the electric bicycle",
      "electric one",
      "a electric one",
      "the electric one",
      "a great electric bike",
      "a fantastic electric bike",
      "a cheaper electric bike",
      "great electric bike",
      "fantastic electric bike",
      "cheaper electric bike",
      "an ecological bike",
      "ecological bike",
      "a ecological bike",
      "an electric cycle",
      "electric cycle",
      "a electric cycle",
      "an electric two-wheeler",
      "electric two-wheeler",
      "an electric two wheeler",
      "a new electric bike",
      "new electric bike",
      "an new electric bike",
      "a new electric bicycle",
      "a new electric one"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 6–8)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna, komunikatywna i precyzyjna odpowiedź w języku angielskim (maks. 5 wyrazów), wskazująca na rower elektryczny.",
      "0 pkt – odpowiedź niezgodna z tekstem (np. 'city bike', 'electronic bike'), błędna ortograficznie w wyrazie wysokiej frekwencji (np. 'electrick') lub przekraczająca limit 5 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: an electric one / an electric bike/bicycle.",
      "steps": [
        "Odniesienie do Tekstu D (w wersji B: 'TRANSFORM YOUR BIKE'): 'You can take your standard bike there and it will be turned into an electric one'.",
        "Zgodnie z zasadami CKE (str. 7–8): kluczowe jest wskazanie, że rower został przerobiony na rower elektryczny (wymagany poprawny zapis wyrazów 'electric', 'bike', 'bicycle'). Limit: maks. 5 wyrazów."
      ],
      "pointsBreakdown": "1 pkt — akceptowane również inne merytorycznie poprawne odpowiedzi spełniające kryteria CKE."
    }
  },
  "mjap-2024-p0b-z5-5": {
    "taskId": "mjap-2024-p0b-z5-5",
    "officialAnswer": "fast / very fast",
    "acceptedValues": [
      "fast",
      "very fast",
      "as fast as others",
      "as fast as other bikes",
      "so fast as other types",
      "as fast as different bikes",
      "so fast as others",
      "so fast as other bikes",
      "as fast as other types",
      "as fast as other ones",
      "so fast as other ones",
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
      "quickest on the road",
      "the quickest on the road",
      "fastest",
      "the fastest",
      "fastest ones",
      "the fastest ones",
      "fast compared to other bikes",
      "fast comparing to other bikes",
      "aren't fast",
      "are not fast",
      "speedy",
      "quick",
      "swift",
      "very quick",
      "very speedy",
      "quicker",
      "quicker than other bikes",
      "too fast",
      "really fast",
      "so fast",
      "that fast",
      "as fast",
      "riding fast",
      "the fastest one",
      "fastest one"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 6, 8–9)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna, komunikatywna i precyzyjna odpowiedź w języku angielskim (maks. 5 wyrazów), wskazująca, że rowery miejskie nie są szybkie / tak szybkie jak inne rowery.",
      "0 pkt – odpowiedź niezgodna z tekstem (np. 'slow'), niejasna lub niespójna z konstrukcją 'aren't ___' bądź przekraczająca limit 5 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: fast / very fast.",
      "steps": [
        "Odniesienie do Tekstu B (w wersji B: 'RESULT' dla Moniki): 'They’re slower than other bikes but very comfortable...'.",
        "Zgodnie z zasadami CKE (str. 8–9): w luce po przeczeniu 'These bikes aren’t...' należy wskazać, że nie są one szybkie ('fast', 'very fast', 'as fast as other bikes', 'faster than other bikes', 'quick'). Limit: maks. 5 wyrazów."
      ],
      "pointsBreakdown": "1 pkt — akceptowane również inne merytorycznie poprawne odpowiedzi spełniające kryteria CKE."
    }
  },
  "mjap-2024-p0b-z5-6": {
    "taskId": "mjap-2024-p0b-z5-6",
    "officialAnswer": "box / packaging / box/packaging with the bike inside",
    "acceptedValues": [
      "box",
      "packaging",
      "box with the bike inside",
      "packaging with the bike inside",
      "box they send",
      "box it'll arrive in",
      "box it will arrive in",
      "box that it comes in",
      "box it comes in",
      "box it arrives in",
      "box containing it",
      "shape and size of box",
      "shape and size of the box",
      "size and shape of box",
      "shape of the package",
      "shape of the box",
      "size of the box",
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
      "box with my bike",
      "package with the bike inside",
      "parcel with the bike inside",
      "new packaging"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 6, 9–10)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna, komunikatywna i precyzyjna odpowiedź w języku angielskim (maks. 5 wyrazów), wskazująca na pudełko/opakowanie/paczkę z rowerem.",
      "0 pkt – odpowiedź niezgodna z tekstem (np. 'packet', 'strong box'), niespójna z kontekstem (np. 'bike', 'couriers') lub przekraczająca limit 5 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: box / packaging / box/packaging with the bike inside.",
      "steps": [
        "Odniesienie do Tekstu C (w wersji B: 'A CLEVER SOLUTION'): 'VanMoof started to send their bikes in boxes which are the same size and shape as those used for very large TVs.'",
        "Zgodnie z zasadami CKE (str. 9–10): wymagany jest poprawny zapis wyrazu 'box' (lub bliskoznacznych 'packaging', 'package', 'parcel', także z doprecyzowaniem zawartości w ramach limitu maks. 5 wyrazów)."
      ],
      "pointsBreakdown": "1 pkt — akceptowane również inne merytorycznie poprawne odpowiedzi spełniające kryteria CKE."
    }
  },
  "mjap-2024-p0b-z5-7": {
    "taskId": "mjap-2024-p0b-z5-7",
    "officialAnswer": "the weather is bad / there is bad weather / there are bad weather conditions",
    "acceptedValues": [
      "the weather is bad",
      "there is bad weather",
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
      "anything bad happens",
      "anything happens",
      "some problems happen",
      "something bad happens",
      "something happens",
      "my chain breaks",
      "my tyre breaks",
      "my tire breaks",
      "the chain breaks",
      "the tyre breaks",
      "a tyre breaks",
      "the tires need changing",
      "the tyres need changing",
      "tyres need changing",
      "tires need changing",
      "i am riding in city",
      "i ride in the city",
      "i am riding in the city",
      "i ride on the streets",
      "i am riding on the streets",
      "the weather is poor",
      "the weather is difficult",
      "the weather isn't good",
      "the weather is not good",
      "weather isn't good",
      "weather is bad",
      "the weather conditions aren't good",
      "the weather conditions are not good",
      "the weather conditions get bad",
      "weather conditions are bad",
      "weather conditions get bad",
      "the weather gets bad",
      "there's a bad weather conditions",
      "there is a bad weather conditions",
      "outside is a bad weather",
      "outside is bad weather",
      "the weather won't be good",
      "weather won't be good",
      "the weather conditions is bad",
      "weather conditions is bad",
      "is bad weather",
      "is a bad weather",
      "it's bad weather",
      "it's a bad weather",
      "it is bad weather",
      "it is a bad weather",
      "are bad weather conditions",
      "there is bad weather condition",
      "there's bad weather condition",
      "it is bad weather conditions",
      "it's bad weather conditions"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 6, 10–11)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna, komunikatywna i precyzyjna odpowiedź w języku angielskim (maks. 5 wyrazów), wskazująca złą pogodę lub inne trudności z tekstu.",
      "0 pkt – odpowiedź nieprecyzyjna (np. 'there are weather conditions'), niespójna ze spójnikiem 'when' (np. samo 'bad weather'), zawierająca błąd zmieniający znaczenie ('bed weather', 'brakes') lub przekraczająca limit 5 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: the weather is bad / there is bad weather / there are bad weather conditions.",
      "steps": [
        "Odniesienie do Tekstu A (w wersji B: 'A GREAT IDEA FOR CYCLISTS'): '...feel confident riding on the streets, even in bad weather conditions' oraz przygotowanie na ewentualne problemy ('anything that might happen', 'clean a bike chain and change tyres').",
        "Zgodnie z zasadami CKE (str. 10–11): po spójniku 'when' wymagane jest pełne sformułowanie warunku (np. 'the weather is bad', 'there is bad weather', 'there are bad weather conditions', 'it is snowing / it rains a lot', 'my chain / tyre breaks'). Limit: maks. 5 wyrazów."
      ],
      "pointsBreakdown": "1 pkt — akceptowane również inne merytorycznie poprawne odpowiedzi spełniające kryteria CKE."
    }
  },
  "mjap-2024-p0b-z6-1": {
    "taskId": "mjap-2024-p0b-z6-1",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 12 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): A.",
      "steps": [
        "Pracownica restauracji zapytała ze złością: 'Didn’t you see the „Please Wait to Be Seated” sign?', widząc, że autor sam zajął stolik ('I see you’ve seated yourself').",
        "Poprawna jest odpowiedź A: 'had chosen a seat in the restaurant himself.'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z6-2": {
    "taskId": "mjap-2024-p0b-z6-2",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 12 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): D.",
      "steps": [
        "Pracownik odprawy odmówił przyjęcia starego prawa jazdy sprzed 15 lat ('I can’t accept it; it’s fifteen years old'), a następnie nie zaakceptował książki z listą dopuszczalnych dokumentów ('Books are not on our list').",
        "Poprawna jest odpowiedź D: 'had an ID which was not acceptable.'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z6-3": {
    "taskId": "mjap-2024-p0b-z6-3",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 12 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): C.",
      "steps": [
        "Gdy pracownik poprosił o aktualne zdjęcie ('I need something with a recent picture of you'), autor podał mu egzemplarz własnej książki z niedawnym zdjęciem na okładce ('with a recent photo of me on the cover').",
        "Poprawna jest odpowiedź C: 'identify himself with an up-to-date photograph.'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z6-4": {
    "taskId": "mjap-2024-p0b-z6-4",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 12 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): B.",
      "steps": [
        "W ostatnim zdaniu tekstu kierownik pozwolił odprawić autora, ale ostrzegł go, aby nie próbował niczego podobnego w przyszłości ('warned me not to try anything like that again').",
        "Oznacza to polecenie przestrzegania przepisów w przyszłości — odpowiedź B ('follow the regulations in the future')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z6-5": {
    "taskId": "mjap-2024-p0b-z6-5",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 12 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): D.",
      "steps": [
        "Obie opisane historie (restauracja z tabliczką 'Please Wait to Be Seated' oraz sztywne przepisy FAA dotyczące dokumentu tożsamości) ilustrują kłopoty wywołane kurczowym trzymaniem się reguł ('Sometimes the American love of order goes too far').",
        "Najlepszym tytułem jest D: 'PROBLEMS CAUSED BY RULES'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z7-1": {
    "taskId": "mjap-2024-p0b-z7-1",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): B.",
      "steps": [
        "Zdanie B ('He arrived in America in December 1930 and visited New York first.') rozwija wzmiankę o podróży Einsteina po USA na początku lat 30. i wyjaśnia, do jakiego miasta odnosi się wyrażenie 'the keys to the city' w kolejnym zdaniu."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z7-2": {
    "taskId": "mjap-2024-p0b-z7-2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): A.",
      "steps": [
        "W zdaniu przed luką 7.2. Einstein został zaproszony do Universal Studios, a po luce czytamy: 'The man agreed to do so.' ('Mężczyzna zgodził się to zrobić').",
        "Zdanie A ('While there, he asked a film director to arrange a meeting with Chaplin.') wprowadza reżysera filmowego ('the man') oraz prośbę o zorganizowanie spotkania z Chaplinem."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z7-3": {
    "taskId": "mjap-2024-p0b-z7-3",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): D.",
      "steps": [
        "Po zdaniu o rozmowach na poważne tematy społeczne i polityczne następuje kontrastujące zdanie D ('The two extraordinary men also shared some amusing moments.'), po którym podany jest zabawny przykład wymiany uprzejmości ('For example...')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z7-4": {
    "taskId": "mjap-2024-p0b-z7-4",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): C.",
      "steps": [
        "Po komplementach Einsteina pod adresem Chaplina zdanie C ('Chaplin’s reply to this was both intelligent and full of humour.') zapowiada dowcipną ripostę aktora przytoczoną zaraz po luce ('He said...')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z8-1": {
    "taskId": "mjap-2024-p0b-z8-1",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): C.",
      "steps": [
        "Osoba X proponuje jazdę windą, a osoba Y informuje, że trzeba będzie skorzystać ze schodów ('We’ll have to use the stairs instead.'), co logicznie wynika z awarii windy: 'It’s not working.' (C)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z8-2": {
    "taskId": "mjap-2024-p0b-z8-2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): A.",
      "steps": [
        "Skoro Betty nie ma w domu, Dave zapowiada, że wróci później ('I’ll come back later, then.' — A), na co gospodarz precyzuje porę powrotu: 'But not earlier than 6 p.m.'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z8-3": {
    "taskId": "mjap-2024-p0b-z8-3",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): B.",
      "steps": [
        "Odpowiedź Y ('It’s not mine. I only have this small bag.') jest bezpośrednią reakcją na pytanie o właściciela bagażu: 'Who does this luggage belong to?' (B)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z9-1": {
    "taskId": "mjap-2024-p0b-z9-1",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): A.",
      "steps": [
        "Konstrukcja 'Why don’t we + czasownik' wyraża propozycję wspólnego działania i jest równoważna wyrażeniu 'What about + czasownik z końcówką -ing?' ('What about taking part in the competition?' — A)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z9-2": {
    "taskId": "mjap-2024-p0b-z9-2",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): B.",
      "steps": [
        "Wyrażenie 'It is not necessary for you to help' oznacza brak konieczności ('nie musisz pomagać'), co odpowiada formie 'You don’t need to help' (B). Opcja 'mustn’t' oznacza zakaz."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z9-3": {
    "taskId": "mjap-2024-p0b-z9-3",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): C.",
      "steps": [
        "'He wasn’t strong enough to lift the suitcase' (nie był wystarczająco silny, by podnieść walizkę) ma dokładnie takie samo znaczenie jak 'He was too weak to lift the suitcase' (był zbyt słaby, by ją podnieść — C)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z9-4": {
    "taskId": "mjap-2024-p0b-z9-4",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 13 — Wersja B)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE (Wersja B): C.",
      "steps": [
        "Powtarzającą się czynność w przeszłości, której już się nie wykonuje ('often played ... but now I don’t'), wyraża konstrukcja 'used to play' (C)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z10-1": {
    "taskId": "mjap-2024-p0b-z10-1",
    "officialAnswer": "called",
    "acceptedValues": [
      "called"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 14)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – wyraz z ramki w odpowiedniej formie, poprawny gramatycznie i ortograficznie.",
      "0 pkt – wyraz niepoprawny lub błąd ortograficzny (np. 'calling', 'calls', 'called in', 'invited')."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: called.",
      "steps": [
        "Konstrukcja strony biernej czasu Present Simple ('is often called ...' — jest często nazywany 'kocim pubem' w Bristolu) wymaga imiesłowu biernego 'called' od czasownika 'call' z ramki."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z10-2": {
    "taskId": "mjap-2024-p0b-z10-2",
    "officialAnswer": "attraction",
    "acceptedValues": [
      "attraction"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 14)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – wyraz z ramki w odpowiedniej formie, poprawny gramatycznie i ortograficznie.",
      "0 pkt – wyraz niepoprawny lub błąd ortograficzny (np. 'attractions', 'attractive', 'attracting')."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: attraction.",
      "steps": [
        "Po określeniu 'The main ...' oraz przed czasownikiem 'is' potrzebny jest rzeczownik w liczbie pojedynczej: 'attraction' utworzony od czasownika 'attract' z ramki ('główną atrakcją')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z10-3": {
    "taskId": "mjap-2024-p0b-z10-3",
    "officialAnswer": "jumping",
    "acceptedValues": [
      "jumping"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 14)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – wyraz z ramki w odpowiedniej formie, poprawny gramatycznie i ortograficznie.",
      "0 pkt – wyraz niepoprawny lub błąd ortograficzny (np. 'jumped', 'jumps', 'is jumping')."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: jumping.",
      "steps": [
        "Po przyimku 'by' ('surprise guests by suddenly ...' — zaskakują gości, nagle wskakując na krzesła) czasownik 'jump' przyjmuje formę gerund (z końcówką -ing): 'jumping'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z11-1": {
    "taskId": "mjap-2024-p0b-z11-1",
    "officialAnswer": "have not/haven't changed since/from",
    "acceptedValues": [
      "have not changed since",
      "have not changed from",
      "haven't changed since",
      "haven't changed from",
      "haven't changed compared to",
      "haven't changed comparing to",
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
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 15–16)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – fragment całkowicie poprawny gramatycznie i ortograficznie (maks. 4 wyrazy, niezmieniona forma słowa 'CHANGED').",
      "0 pkt – błąd gramatyczny/ortograficzny (np. 'hasn't changed', 'didn't change since', 'weren't changed' bez przyimka) lub przekroczony limit 4 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: have not/haven't changed since/from.",
      "steps": [
        "Podmiot w zdaniu to liczba mnoga ('The prices of mobile phones'), dlatego wymagane jest orzeczenie w liczbie mnogiej ('haven't changed' / 'have not changed').",
        "Ponieważ sytuacja trwa od zeszłego roku do teraz, najlepiej użyć czasu Present Perfect z przyimkiem 'since' ('haven't changed since last year'). W kluczu CKE dopuszczone są również warianty z 'from', 'compared to' oraz formy 'weren't changed since/from'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z11-2": {
    "taskId": "mjap-2024-p0b-z11-2",
    "officialAnswer": "for them to book/reserve",
    "acceptedValues": [
      "for them to book",
      "for them to reserve"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 15–16)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "1 pkt – fragment całkowicie poprawny gramatycznie i ortograficznie (maks. 4 wyrazy, niezmieniona forma słowa 'THEM').",
      "0 pkt – błąd gramatyczny/ortograficzny (np. 'to them to book', 'for them to take/get', 'booking for them') lub przekroczony limit 4 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: for them to book/reserve.",
      "steps": [
        "Po konstrukcji 'It might be difficult' wprowadzamy wykonawcę czynności poprzez 'for + zaimek osobowy + to + bezokolicznik': 'for them to book' (lub 'for them to reserve')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z11-3": {
    "taskId": "mjap-2024-p0b-z11-3",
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
      "1 pkt – fragment całkowicie poprawny gramatycznie i ortograficznie (maks. 4 wyrazy, niezmieniona forma słowa 'MIND').",
      "0 pkt – błąd gramatyczny/ortograficzny (np. 'mind if I'll/would/could', 'mind letting me to', samo 'mind') lub przekroczony limit 4 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: mind if I / mind it if I / mind letting me / mind allowing me to.",
      "steps": [
        "Uprzejmą prośbę o pozwolenie wyrażamy konstrukcją 'Do you mind if I + czasownik w czasie Present Simple?' -> 'Do you mind if I borrow your chemistry book?' (lub 'mind it if I', 'mind letting me', 'mind allowing me to').",
        "Uwaga CKE: w tej konstrukcji nie używamy 'will', 'would' ani 'could' po 'if I', a po 'letting me' nie dodajemy 'to' przed 'borrow'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2024-p0b-z12": {
    "taskId": "mjap-2024-p0b-z12",
    "officialAnswer": "Wypowiedź otwarta (0–12 pkt): Treść 0–5, Spójność i logika 0–2, Zakres środków językowych 0–3, Poprawność środków językowych 0–2.",
    "acceptedValues": [],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (maj 2024, str. 17–33)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf",
    "criteria": [
      "Treść (0–5 pkt): ocena, do ilu z 4 podpunktów zdający się odniósł i ile rozwinął w zadowalającym stopniu (zob. tabela CKE str. 18).",
      "Spójność i logika wypowiedzi (0–2 pkt): płynne połączenie z podanym początkiem wpisu na blogu, klarowność i logiczne powiązania wewnątrz tekstu.",
      "Zakres środków językowych (0–3 pkt): zróżnicowane słownictwo i struktury gramatyczne na poziomie B1 (lub wyższym) oraz precyzyjne sformułowania.",
      "Poprawność środków językowych (0–2 pkt): poprawność gramatyczna, leksykalna i ortograficzna oraz wpływ błędów na komunikatywność.",
      "Uwaga: wypowiedź licząca 60 wyrazów lub mniej oceniana jest wyłącznie w kryterium treści (0 pkt za pozostałe kryteria)."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zadanie otwarte z wypowiedzi pisemnej (0–12 pkt). Wskazówki konstrukcyjne MaturaHub oparte na oficjalnych zasadach oceniania CKE (str. 17–33).",
      "steps": [
        "Podpunkt 1 (dokąd i dlaczego w pojedynkę): użyj czasu przeszłego, podając miejsce (np. 'I went to the mountains / Italy'), oraz wskaż powód samotnego wyjazdu (samo 'I went there alone' nie realizuje drugiego członu — dodaj np. 'because I wanted to feel independent and relax at my own pace').",
        "Podpunkt 2 (nieoczekiwane spotkanie): opisz w czasie przeszłym przypadkowe, nieplanowane spotkanie osoby, zwierzęcia lub obserwowane wydarzenie wraz z okolicznościami lub reakcją (zaplanowane spotkania oraz zdanie 'I didn’t meet anybody' nie są akceptowane).",
        "Podpunkt 3 (opis pamiątki): nie poprzestawaj na samej nazwie przedmiotu — opisz jego wygląd, materiał, kształt lub przeznaczenie i dodaj szczegół rozwijający (np. gdzie teraz stoi lub co przypomina).",
        "Podpunkt 4 (rada dla czytelników bloga): sformułuj wyraźną wskazówkę dla podróżujących w pojedynkę (np. bezpieczeństwo, dokumenty, mapa offline, powiadamianie bliskich) i uzasadnij ją. Zadbaj o spójne nawiązanie do podanego początku wpisu oraz długość 80–130 wyrazów."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–12 pkt) — samodzielna ocena na podstawie czterech kryteriów CKE (Treść 0–5, Spójność i logika 0–2, Zakres środków 0–3, Poprawność środków 0–2)."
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
