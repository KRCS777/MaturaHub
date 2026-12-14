(function (global) {
  'use strict';

  // Zweryfikowany arkusz (Język angielski): ang-2023-f2023-podst-maj
  const MH = (global.MaturaHub = global.MaturaHub || {});

  const TASKS = [
  {
    "id": "mjap-2023-p0-z1-1",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "1.1",
    "orderIndex": 1,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie wywiad z archeologiem. Zaznacz, czy zdanie 1.1 jest zgodne z treścią nagrania (T – True), czy nie (F – False).",
    "requiresPdfReference": false,
    "mathExpression": "Mark found employment in Egypt because he could draw very well.",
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
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.mp3",
    "audioLabel": "Zadanie 1 · Wywiad z archeologiem (odtwórz część dla Zadania 1)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2023-p0-z1-2",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "1.2",
    "orderIndex": 2,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie wywiad z archeologiem. Zaznacz, czy zdanie 1.2 jest zgodne z treścią nagrania (T – True), czy nie (F – False).",
    "requiresPdfReference": false,
    "mathExpression": "A well-known professor encouraged Mark to start studying archaeology.",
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
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.mp3",
    "audioLabel": "Zadanie 1 · Wywiad z archeologiem (odtwórz część dla Zadania 1)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2023-p0-z1-3",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "1.3",
    "orderIndex": 3,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie wywiad z archeologiem. Zaznacz, czy zdanie 1.3 jest zgodne z treścią nagrania (T – True), czy nie (F – False).",
    "requiresPdfReference": false,
    "mathExpression": "Mark stopped working in Egypt because of a natural disaster there.",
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
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.mp3",
    "audioLabel": "Zadanie 1 · Wywiad z archeologiem (odtwórz część dla Zadania 1)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2023-p0-z1-4",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "1.4",
    "orderIndex": 4,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie wywiad z archeologiem. Zaznacz, czy zdanie 1.4 jest zgodne z treścią nagrania (T – True), czy nie (F – False).",
    "requiresPdfReference": false,
    "mathExpression": "Mark once discovered a vase made of gold.",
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
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.mp3",
    "audioLabel": "Zadanie 1 · Wywiad z archeologiem (odtwórz część dla Zadania 1)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2023-p0-z1-5",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "1.5",
    "orderIndex": 5,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie wywiad z archeologiem. Zaznacz, czy zdanie 1.5 jest zgodne z treścią nagrania (T – True), czy nie (F – False).",
    "requiresPdfReference": false,
    "mathExpression": "At present, Mark works as a journalist.",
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
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.mp3",
    "audioLabel": "Zadanie 1 · Wywiad z archeologiem (odtwórz część dla Zadania 1)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2023-p0-z2-1",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "2.1",
    "orderIndex": 6,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie pięć wypowiedzi związanych z domami. Do wypowiedzi 2.1 dopasuj właściwe zdanie (A–F). Jedno zdanie jest dodatkowe i nie pasuje do żadnej wypowiedzi.",
    "requiresPdfReference": false,
    "mathExpression": "Wypowiedź 2.1 — The speaker...",
    "options": [
      {
        "key": "A",
        "label": "describes a house which he/she discovered on the way to work."
      },
      {
        "key": "B",
        "label": "recommends visiting a house owned by a famous film director."
      },
      {
        "key": "C",
        "label": "gives information about a house to people who are on a tour."
      },
      {
        "key": "D",
        "label": "encourages people to book a stay at a certain house."
      },
      {
        "key": "E",
        "label": "talks about a house built only for use in a film."
      },
      {
        "key": "F",
        "label": "explains how a certain type of house is made."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.mp3",
    "audioLabel": "Zadanie 2 · Pięć wypowiedzi o domach (odtwórz część dla Zadania 2)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2023-p0-z2-2",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "2.2",
    "orderIndex": 7,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie pięć wypowiedzi związanych z domami. Do wypowiedzi 2.2 dopasuj właściwe zdanie (A–F). Jedno zdanie jest dodatkowe i nie pasuje do żadnej wypowiedzi.",
    "requiresPdfReference": false,
    "mathExpression": "Wypowiedź 2.2 — The speaker...",
    "options": [
      {
        "key": "A",
        "label": "describes a house which he/she discovered on the way to work."
      },
      {
        "key": "B",
        "label": "recommends visiting a house owned by a famous film director."
      },
      {
        "key": "C",
        "label": "gives information about a house to people who are on a tour."
      },
      {
        "key": "D",
        "label": "encourages people to book a stay at a certain house."
      },
      {
        "key": "E",
        "label": "talks about a house built only for use in a film."
      },
      {
        "key": "F",
        "label": "explains how a certain type of house is made."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.mp3",
    "audioLabel": "Zadanie 2 · Pięć wypowiedzi o domach (odtwórz część dla Zadania 2)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2023-p0-z2-3",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "2.3",
    "orderIndex": 8,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie pięć wypowiedzi związanych z domami. Do wypowiedzi 2.3 dopasuj właściwe zdanie (A–F). Jedno zdanie jest dodatkowe i nie pasuje do żadnej wypowiedzi.",
    "requiresPdfReference": false,
    "mathExpression": "Wypowiedź 2.3 — The speaker...",
    "options": [
      {
        "key": "A",
        "label": "describes a house which he/she discovered on the way to work."
      },
      {
        "key": "B",
        "label": "recommends visiting a house owned by a famous film director."
      },
      {
        "key": "C",
        "label": "gives information about a house to people who are on a tour."
      },
      {
        "key": "D",
        "label": "encourages people to book a stay at a certain house."
      },
      {
        "key": "E",
        "label": "talks about a house built only for use in a film."
      },
      {
        "key": "F",
        "label": "explains how a certain type of house is made."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.mp3",
    "audioLabel": "Zadanie 2 · Pięć wypowiedzi o domach (odtwórz część dla Zadania 2)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2023-p0-z2-4",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "2.4",
    "orderIndex": 9,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie pięć wypowiedzi związanych z domami. Do wypowiedzi 2.4 dopasuj właściwe zdanie (A–F). Jedno zdanie jest dodatkowe i nie pasuje do żadnej wypowiedzi.",
    "requiresPdfReference": false,
    "mathExpression": "Wypowiedź 2.4 — The speaker...",
    "options": [
      {
        "key": "A",
        "label": "describes a house which he/she discovered on the way to work."
      },
      {
        "key": "B",
        "label": "recommends visiting a house owned by a famous film director."
      },
      {
        "key": "C",
        "label": "gives information about a house to people who are on a tour."
      },
      {
        "key": "D",
        "label": "encourages people to book a stay at a certain house."
      },
      {
        "key": "E",
        "label": "talks about a house built only for use in a film."
      },
      {
        "key": "F",
        "label": "explains how a certain type of house is made."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.mp3",
    "audioLabel": "Zadanie 2 · Pięć wypowiedzi o domach (odtwórz część dla Zadania 2)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2023-p0-z2-5",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "2.5",
    "orderIndex": 10,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie pięć wypowiedzi związanych z domami. Do wypowiedzi 2.5 dopasuj właściwe zdanie (A–F). Jedno zdanie jest dodatkowe i nie pasuje do żadnej wypowiedzi.",
    "requiresPdfReference": false,
    "mathExpression": "Wypowiedź 2.5 — The speaker...",
    "options": [
      {
        "key": "A",
        "label": "describes a house which he/she discovered on the way to work."
      },
      {
        "key": "B",
        "label": "recommends visiting a house owned by a famous film director."
      },
      {
        "key": "C",
        "label": "gives information about a house to people who are on a tour."
      },
      {
        "key": "D",
        "label": "encourages people to book a stay at a certain house."
      },
      {
        "key": "E",
        "label": "talks about a house built only for use in a film."
      },
      {
        "key": "F",
        "label": "explains how a certain type of house is made."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.mp3",
    "audioLabel": "Zadanie 2 · Pięć wypowiedzi o domach (odtwórz część dla Zadania 2)",
    "pdfPage": 4
  },
  {
    "id": "mjap-2023-p0-z3-1",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "3.1",
    "orderIndex": 11,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie trzy teksty. Wybierz właściwą odpowiedź (A, B albo C) dla zadania 3.1 (Tekst 1).",
    "requiresPdfReference": false,
    "mathExpression": "Which is the correct order of the events?",
    "options": [
      {
        "key": "A",
        "label": "calling his wife – offering a reward to the cyclist – getting the car keys"
      },
      {
        "key": "B",
        "label": "offering a reward to the cyclist – getting the car keys – calling his wife"
      },
      {
        "key": "C",
        "label": "calling his wife – getting the car keys – offering a reward to the cyclist"
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.mp3",
    "audioLabel": "Zadanie 3 · Tekst 1 (odtwórz część dla Zadania 3)",
    "pdfPage": 5
  },
  {
    "id": "mjap-2023-p0-z3-2",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "3.2",
    "orderIndex": 12,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie trzy teksty. Wybierz właściwą odpowiedź (A, B albo C) dla zadania 3.2 (Tekst 2).",
    "requiresPdfReference": false,
    "mathExpression": "The speaker tells this story in order to",
    "options": [
      {
        "key": "A",
        "label": "warn listeners to keep their food away from bears."
      },
      {
        "key": "B",
        "label": "amuse listeners with a joke about a bear in a shop."
      },
      {
        "key": "C",
        "label": "advise listeners what to take with them when camping in bear territory."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.mp3",
    "audioLabel": "Zadanie 3 · Tekst 2 (odtwórz część dla Zadania 3)",
    "pdfPage": 5
  },
  {
    "id": "mjap-2023-p0-z3-3",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "3.3",
    "orderIndex": 13,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie trzy teksty. Wybierz właściwą odpowiedź (A, B albo C) dla zadania 3.3 (Tekst 3).",
    "requiresPdfReference": false,
    "mathExpression": "Which sunglasses suit the woman best?",
    "options": [
      {
        "key": "A",
        "label": "round ones"
      },
      {
        "key": "B",
        "label": "triangular ones"
      },
      {
        "key": "C",
        "label": "rectangular ones"
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.mp3",
    "audioLabel": "Zadanie 3 · Tekst 3 (odtwórz część dla Zadania 3)",
    "pdfPage": 5
  },
  {
    "id": "mjap-2023-p0-z3-4",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "3.4",
    "orderIndex": 14,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie trzy teksty. Wybierz właściwą odpowiedź (A, B albo C) dla zadania 3.4 (Tekst 3).",
    "requiresPdfReference": false,
    "mathExpression": "The difference between the two pairs of sunglasses which the woman buys is in their",
    "options": [
      {
        "key": "A",
        "label": "shape."
      },
      {
        "key": "B",
        "label": "brand."
      },
      {
        "key": "C",
        "label": "size."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.mp3",
    "audioLabel": "Zadanie 3 · Tekst 3 (odtwórz część dla Zadania 3)",
    "pdfPage": 5
  },
  {
    "id": "mjap-2023-p0-z3-5",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "3.5",
    "orderIndex": 15,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Usłyszysz dwukrotnie trzy teksty. Wybierz właściwą odpowiedź (A, B albo C) dla zadania 3.5 (Tekst 3).",
    "requiresPdfReference": false,
    "mathExpression": "The woman is talking with",
    "options": [
      {
        "key": "A",
        "label": "a doctor."
      },
      {
        "key": "B",
        "label": "a shop assistant."
      },
      {
        "key": "C",
        "label": "a member of her family."
      }
    ],
    "audioUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.mp3",
    "audioLabel": "Zadanie 3 · Tekst 3 (odtwórz część dla Zadania 3)",
    "pdfPage": 5
  },
  {
    "id": "mjap-2023-p0-z4-1",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "4.1",
    "orderIndex": 16,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst o projektantce mody Verze Wang. Dobierz właściwy nagłówek (A–F) do części 4.1. Dwa nagłówki zostały podane dodatkowo.",
    "requiresPdfReference": false,
    "passageTitle": "VERA WANG: A SUCCESSFUL AMERICAN FASHION DESIGNER",
    "passage": "4.1.\nAs a young girl, Vera Wang was passionate about figure skating. She competed professionally throughout her teens. Her ambition was to become a member of the USA national figure skating team and take part in the Olympics. Unfortunately, when she was 16, she failed to qualify for the Olympics. After this disappointment, Vera decided to stop skating.\n\n4.2.\nShe began studying art history at Sara Lawrence College and spent her summers working at the Yves Saint Laurent store in her home city. One day at the store, she met a man who worked for Vogue – a famous fashion magazine. To her surprise, he invited her to work for the magazine as an assistant to the fashion director. Within a year, Wang was promoted and became one of the magazine’s youngest ever senior fashion editors.\n\n4.3.\nIn 1987, Vera Wang left Vogue to take a job as a design director at Ralph Lauren. A short time later, she began planning her wedding. Because she was unable to find a wedding dress that satisfied her, she designed one herself. This made her realize that she had the talent and passion necessary to become a professional dress designer. In 1990, Wang quit her job at Ralph Lauren and opened her own clothing boutique with the plan to design and sell her own collections.\n\n4.4.\nAt first, her shop offered clothes only from well-known designers. Then, she gradually started adding her own designs. She first received international attention during the 1994 Winter Olympics. She had designed a costume that figure skater Nancy Kerrigan wore while skating. Soon, celebrities from many countries were wearing her dresses at various events and her designs were a popular topic of discussion on top TV shows.\n\nNa podstawie: hbr.org",
    "mathExpression": "Nagłówek dla części 4.1:",
    "options": [
      {
        "key": "A",
        "label": "LACK OF SATISFACTION LEADING TO A NEW BUSINESS IDEA"
      },
      {
        "key": "B",
        "label": "A DISAPPOINTMENT CAUSED BY A SKATING COSTUME"
      },
      {
        "key": "C",
        "label": "DESIGNS WHICH GAINED WORLDWIDE POPULARITY"
      },
      {
        "key": "D",
        "label": "LOSING CONTROL OVER A SKATING BUSINESS"
      },
      {
        "key": "E",
        "label": "AN UNEXPECTED OFFER OF EMPLOYMENT"
      },
      {
        "key": "F",
        "label": "A DREAM WHICH DID NOT COME TRUE"
      }
    ],
    "pdfPage": 6
  },
  {
    "id": "mjap-2023-p0-z4-2",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "4.2",
    "orderIndex": 17,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst o projektantce mody Verze Wang. Dobierz właściwy nagłówek (A–F) do części 4.2. Dwa nagłówki zostały podane dodatkowo.",
    "requiresPdfReference": false,
    "passageTitle": "VERA WANG: A SUCCESSFUL AMERICAN FASHION DESIGNER",
    "passage": "4.1.\nAs a young girl, Vera Wang was passionate about figure skating. She competed professionally throughout her teens. Her ambition was to become a member of the USA national figure skating team and take part in the Olympics. Unfortunately, when she was 16, she failed to qualify for the Olympics. After this disappointment, Vera decided to stop skating.\n\n4.2.\nShe began studying art history at Sara Lawrence College and spent her summers working at the Yves Saint Laurent store in her home city. One day at the store, she met a man who worked for Vogue – a famous fashion magazine. To her surprise, he invited her to work for the magazine as an assistant to the fashion director. Within a year, Wang was promoted and became one of the magazine’s youngest ever senior fashion editors.\n\n4.3.\nIn 1987, Vera Wang left Vogue to take a job as a design director at Ralph Lauren. A short time later, she began planning her wedding. Because she was unable to find a wedding dress that satisfied her, she designed one herself. This made her realize that she had the talent and passion necessary to become a professional dress designer. In 1990, Wang quit her job at Ralph Lauren and opened her own clothing boutique with the plan to design and sell her own collections.\n\n4.4.\nAt first, her shop offered clothes only from well-known designers. Then, she gradually started adding her own designs. She first received international attention during the 1994 Winter Olympics. She had designed a costume that figure skater Nancy Kerrigan wore while skating. Soon, celebrities from many countries were wearing her dresses at various events and her designs were a popular topic of discussion on top TV shows.\n\nNa podstawie: hbr.org",
    "mathExpression": "Nagłówek dla części 4.2:",
    "options": [
      {
        "key": "A",
        "label": "LACK OF SATISFACTION LEADING TO A NEW BUSINESS IDEA"
      },
      {
        "key": "B",
        "label": "A DISAPPOINTMENT CAUSED BY A SKATING COSTUME"
      },
      {
        "key": "C",
        "label": "DESIGNS WHICH GAINED WORLDWIDE POPULARITY"
      },
      {
        "key": "D",
        "label": "LOSING CONTROL OVER A SKATING BUSINESS"
      },
      {
        "key": "E",
        "label": "AN UNEXPECTED OFFER OF EMPLOYMENT"
      },
      {
        "key": "F",
        "label": "A DREAM WHICH DID NOT COME TRUE"
      }
    ],
    "pdfPage": 6
  },
  {
    "id": "mjap-2023-p0-z4-3",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "4.3",
    "orderIndex": 18,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst o projektantce mody Verze Wang. Dobierz właściwy nagłówek (A–F) do części 4.3. Dwa nagłówki zostały podane dodatkowo.",
    "requiresPdfReference": false,
    "passageTitle": "VERA WANG: A SUCCESSFUL AMERICAN FASHION DESIGNER",
    "passage": "4.1.\nAs a young girl, Vera Wang was passionate about figure skating. She competed professionally throughout her teens. Her ambition was to become a member of the USA national figure skating team and take part in the Olympics. Unfortunately, when she was 16, she failed to qualify for the Olympics. After this disappointment, Vera decided to stop skating.\n\n4.2.\nShe began studying art history at Sara Lawrence College and spent her summers working at the Yves Saint Laurent store in her home city. One day at the store, she met a man who worked for Vogue – a famous fashion magazine. To her surprise, he invited her to work for the magazine as an assistant to the fashion director. Within a year, Wang was promoted and became one of the magazine’s youngest ever senior fashion editors.\n\n4.3.\nIn 1987, Vera Wang left Vogue to take a job as a design director at Ralph Lauren. A short time later, she began planning her wedding. Because she was unable to find a wedding dress that satisfied her, she designed one herself. This made her realize that she had the talent and passion necessary to become a professional dress designer. In 1990, Wang quit her job at Ralph Lauren and opened her own clothing boutique with the plan to design and sell her own collections.\n\n4.4.\nAt first, her shop offered clothes only from well-known designers. Then, she gradually started adding her own designs. She first received international attention during the 1994 Winter Olympics. She had designed a costume that figure skater Nancy Kerrigan wore while skating. Soon, celebrities from many countries were wearing her dresses at various events and her designs were a popular topic of discussion on top TV shows.\n\nNa podstawie: hbr.org",
    "mathExpression": "Nagłówek dla części 4.3:",
    "options": [
      {
        "key": "A",
        "label": "LACK OF SATISFACTION LEADING TO A NEW BUSINESS IDEA"
      },
      {
        "key": "B",
        "label": "A DISAPPOINTMENT CAUSED BY A SKATING COSTUME"
      },
      {
        "key": "C",
        "label": "DESIGNS WHICH GAINED WORLDWIDE POPULARITY"
      },
      {
        "key": "D",
        "label": "LOSING CONTROL OVER A SKATING BUSINESS"
      },
      {
        "key": "E",
        "label": "AN UNEXPECTED OFFER OF EMPLOYMENT"
      },
      {
        "key": "F",
        "label": "A DREAM WHICH DID NOT COME TRUE"
      }
    ],
    "pdfPage": 6
  },
  {
    "id": "mjap-2023-p0-z4-4",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "4.4",
    "orderIndex": 19,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst o projektantce mody Verze Wang. Dobierz właściwy nagłówek (A–F) do części 4.4. Dwa nagłówki zostały podane dodatkowo.",
    "requiresPdfReference": false,
    "passageTitle": "VERA WANG: A SUCCESSFUL AMERICAN FASHION DESIGNER",
    "passage": "4.1.\nAs a young girl, Vera Wang was passionate about figure skating. She competed professionally throughout her teens. Her ambition was to become a member of the USA national figure skating team and take part in the Olympics. Unfortunately, when she was 16, she failed to qualify for the Olympics. After this disappointment, Vera decided to stop skating.\n\n4.2.\nShe began studying art history at Sara Lawrence College and spent her summers working at the Yves Saint Laurent store in her home city. One day at the store, she met a man who worked for Vogue – a famous fashion magazine. To her surprise, he invited her to work for the magazine as an assistant to the fashion director. Within a year, Wang was promoted and became one of the magazine’s youngest ever senior fashion editors.\n\n4.3.\nIn 1987, Vera Wang left Vogue to take a job as a design director at Ralph Lauren. A short time later, she began planning her wedding. Because she was unable to find a wedding dress that satisfied her, she designed one herself. This made her realize that she had the talent and passion necessary to become a professional dress designer. In 1990, Wang quit her job at Ralph Lauren and opened her own clothing boutique with the plan to design and sell her own collections.\n\n4.4.\nAt first, her shop offered clothes only from well-known designers. Then, she gradually started adding her own designs. She first received international attention during the 1994 Winter Olympics. She had designed a costume that figure skater Nancy Kerrigan wore while skating. Soon, celebrities from many countries were wearing her dresses at various events and her designs were a popular topic of discussion on top TV shows.\n\nNa podstawie: hbr.org",
    "mathExpression": "Nagłówek dla części 4.4:",
    "options": [
      {
        "key": "A",
        "label": "LACK OF SATISFACTION LEADING TO A NEW BUSINESS IDEA"
      },
      {
        "key": "B",
        "label": "A DISAPPOINTMENT CAUSED BY A SKATING COSTUME"
      },
      {
        "key": "C",
        "label": "DESIGNS WHICH GAINED WORLDWIDE POPULARITY"
      },
      {
        "key": "D",
        "label": "LOSING CONTROL OVER A SKATING BUSINESS"
      },
      {
        "key": "E",
        "label": "AN UNEXPECTED OFFER OF EMPLOYMENT"
      },
      {
        "key": "F",
        "label": "A DREAM WHICH DID NOT COME TRUE"
      }
    ],
    "pdfPage": 7
  },
  {
    "id": "mjap-2023-p0-z5-1",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "5.1",
    "orderIndex": 20,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj cztery teksty (A–D). Dopasuj do zdania 5.1 właściwy tekst (A–D). Jeden tekst nie pasuje do żadnego zdania.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D",
    "passage": "Tekst A — When planning a plane trip...\n• Avoid direct flights, book connecting flights instead.\n• Book your flight at least three weeks in advance.\n• Be flexible with the dates of your flight! Wednesdays are the best days to fly and Sundays are the worst.\n• To get the cheapest tickets, book your flight on a Sunday. This is the day when most airlines announce their special offers.\nThis way, you’ll have more money in your pocket! (Na podstawie: www.quora.com)\n\nTekst B — WALK MORE, WAIT LESS\nSome years ago, Houston airport received a large number of complaints from passengers who had to wait for their suitcases in the arrivals terminal. The airport administration made a careful analysis. They found that passengers spent just one minute walking from the arrival gate to the baggage pick-up area, and then seven minutes on average waiting for their bags. The airport administration moved the arrival gate further away, so passengers now have to walk six minutes instead of one, before they can pick up their luggage. Complaints have dropped to nearly zero since then. It seems that people prefer walking to just standing and waiting. (Na podstawie: www.nytimes.com)\n\nTekst C — ONEIKA the TRAVELLER (Blog)\nYou won’t believe what happened! Last Monday, on my return journey to New York, I had to spend almost 10 hours at Istanbul Airport. But I wasn’t unhappy. Instead of just sitting there and getting bored I bought some souvenirs, tried some local Turkish dishes and relaxed at one of the airport cafés. And guess what! While exploring the airport and its attractions, I came across an art gallery with an exhibition of 20 amazing portraits. They were not painted but made from recycled rubbish such as leaflets, tickets and plastic bags thrown away by passengers at Istanbul Airport.\n(Na podstawie: internationalairportreview.com)\n\nTekst D — Recenzja książki\nThe First World War is over and Wally Shiers, an airplane mechanic, has promised his girlfriend, Helena, that he will return home and marry her. But fighter pilot Ross Smith asks Wally to join him to compete in a dangerous air race. A £10,000 prize has been offered for the first airmen to fly from England to Australia. Ross is a talented and brave pilot. Who could say “no” to his request? Wally writes to Helena to say he won’t be home for another year. The drama of that year is excitingly told by Lainie Anderson right from the first page. She uses real diaries and letters to describe one of the most important chapters in aviation history.\n(Na podstawie: www.wakefieldpress.com.au)",
    "mathExpression": "This text describes how an airport solved the problem of annoyed passengers.",
    "options": [
      {
        "key": "A",
        "label": "Tekst A (When planning a plane trip...)"
      },
      {
        "key": "B",
        "label": "Tekst B (WALK MORE, WAIT LESS)"
      },
      {
        "key": "C",
        "label": "Tekst C (ONEIKA the TRAVELLER)"
      },
      {
        "key": "D",
        "label": "Tekst D (Wally Shiers / Lainie Anderson)"
      }
    ],
    "pdfPage": 10
  },
  {
    "id": "mjap-2023-p0-z5-2",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "5.2",
    "orderIndex": 21,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj cztery teksty (A–D). Dopasuj do zdania 5.2 właściwy tekst (A–D). Jeden tekst nie pasuje do żadnego zdania.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D",
    "passage": "Tekst A — When planning a plane trip...\n• Avoid direct flights, book connecting flights instead.\n• Book your flight at least three weeks in advance.\n• Be flexible with the dates of your flight! Wednesdays are the best days to fly and Sundays are the worst.\n• To get the cheapest tickets, book your flight on a Sunday. This is the day when most airlines announce their special offers.\nThis way, you’ll have more money in your pocket! (Na podstawie: www.quora.com)\n\nTekst B — WALK MORE, WAIT LESS\nSome years ago, Houston airport received a large number of complaints from passengers who had to wait for their suitcases in the arrivals terminal. The airport administration made a careful analysis. They found that passengers spent just one minute walking from the arrival gate to the baggage pick-up area, and then seven minutes on average waiting for their bags. The airport administration moved the arrival gate further away, so passengers now have to walk six minutes instead of one, before they can pick up their luggage. Complaints have dropped to nearly zero since then. It seems that people prefer walking to just standing and waiting. (Na podstawie: www.nytimes.com)\n\nTekst C — ONEIKA the TRAVELLER (Blog)\nYou won’t believe what happened! Last Monday, on my return journey to New York, I had to spend almost 10 hours at Istanbul Airport. But I wasn’t unhappy. Instead of just sitting there and getting bored I bought some souvenirs, tried some local Turkish dishes and relaxed at one of the airport cafés. And guess what! While exploring the airport and its attractions, I came across an art gallery with an exhibition of 20 amazing portraits. They were not painted but made from recycled rubbish such as leaflets, tickets and plastic bags thrown away by passengers at Istanbul Airport.\n(Na podstawie: internationalairportreview.com)\n\nTekst D — Recenzja książki\nThe First World War is over and Wally Shiers, an airplane mechanic, has promised his girlfriend, Helena, that he will return home and marry her. But fighter pilot Ross Smith asks Wally to join him to compete in a dangerous air race. A £10,000 prize has been offered for the first airmen to fly from England to Australia. Ross is a talented and brave pilot. Who could say “no” to his request? Wally writes to Helena to say he won’t be home for another year. The drama of that year is excitingly told by Lainie Anderson right from the first page. She uses real diaries and letters to describe one of the most important chapters in aviation history.\n(Na podstawie: www.wakefieldpress.com.au)",
    "mathExpression": "This text may be useful to people who are looking for travel bargains.",
    "options": [
      {
        "key": "A",
        "label": "Tekst A (When planning a plane trip...)"
      },
      {
        "key": "B",
        "label": "Tekst B (WALK MORE, WAIT LESS)"
      },
      {
        "key": "C",
        "label": "Tekst C (ONEIKA the TRAVELLER)"
      },
      {
        "key": "D",
        "label": "Tekst D (Wally Shiers / Lainie Anderson)"
      }
    ],
    "pdfPage": 10
  },
  {
    "id": "mjap-2023-p0-z5-3",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "5.3",
    "orderIndex": 22,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj cztery teksty (A–D). Dopasuj do zdania 5.3 właściwy tekst (A–D). Jeden tekst nie pasuje do żadnego zdania.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D",
    "passage": "Tekst A — When planning a plane trip...\n• Avoid direct flights, book connecting flights instead.\n• Book your flight at least three weeks in advance.\n• Be flexible with the dates of your flight! Wednesdays are the best days to fly and Sundays are the worst.\n• To get the cheapest tickets, book your flight on a Sunday. This is the day when most airlines announce their special offers.\nThis way, you’ll have more money in your pocket! (Na podstawie: www.quora.com)\n\nTekst B — WALK MORE, WAIT LESS\nSome years ago, Houston airport received a large number of complaints from passengers who had to wait for their suitcases in the arrivals terminal. The airport administration made a careful analysis. They found that passengers spent just one minute walking from the arrival gate to the baggage pick-up area, and then seven minutes on average waiting for their bags. The airport administration moved the arrival gate further away, so passengers now have to walk six minutes instead of one, before they can pick up their luggage. Complaints have dropped to nearly zero since then. It seems that people prefer walking to just standing and waiting. (Na podstawie: www.nytimes.com)\n\nTekst C — ONEIKA the TRAVELLER (Blog)\nYou won’t believe what happened! Last Monday, on my return journey to New York, I had to spend almost 10 hours at Istanbul Airport. But I wasn’t unhappy. Instead of just sitting there and getting bored I bought some souvenirs, tried some local Turkish dishes and relaxed at one of the airport cafés. And guess what! While exploring the airport and its attractions, I came across an art gallery with an exhibition of 20 amazing portraits. They were not painted but made from recycled rubbish such as leaflets, tickets and plastic bags thrown away by passengers at Istanbul Airport.\n(Na podstawie: internationalairportreview.com)\n\nTekst D — Recenzja książki\nThe First World War is over and Wally Shiers, an airplane mechanic, has promised his girlfriend, Helena, that he will return home and marry her. But fighter pilot Ross Smith asks Wally to join him to compete in a dangerous air race. A £10,000 prize has been offered for the first airmen to fly from England to Australia. Ross is a talented and brave pilot. Who could say “no” to his request? Wally writes to Helena to say he won’t be home for another year. The drama of that year is excitingly told by Lainie Anderson right from the first page. She uses real diaries and letters to describe one of the most important chapters in aviation history.\n(Na podstawie: www.wakefieldpress.com.au)",
    "mathExpression": "This text is a review of a book which is based on a true story.",
    "options": [
      {
        "key": "A",
        "label": "Tekst A (When planning a plane trip...)"
      },
      {
        "key": "B",
        "label": "Tekst B (WALK MORE, WAIT LESS)"
      },
      {
        "key": "C",
        "label": "Tekst C (ONEIKA the TRAVELLER)"
      },
      {
        "key": "D",
        "label": "Tekst D (Wally Shiers / Lainie Anderson)"
      }
    ],
    "pdfPage": 10
  },
  {
    "id": "mjap-2023-p0-z5-4",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "5.4",
    "orderIndex": 23,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Uzupełnij lukę 5.4 w wiadomości Michaela do Alice zgodnie z treścią tekstów A–D w języku angielskim (maksymalnie trzy wyrazy).",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D oraz wiadomość Michaela",
    "passage": "Tekst A — When planning a plane trip...\n• Avoid direct flights, book connecting flights instead.\n• Book your flight at least three weeks in advance.\n• Be flexible with the dates of your flight! Wednesdays are the best days to fly and Sundays are the worst.\n• To get the cheapest tickets, book your flight on a Sunday. This is the day when most airlines announce their special offers.\nThis way, you’ll have more money in your pocket! (Na podstawie: www.quora.com)\n\nTekst B — WALK MORE, WAIT LESS\nSome years ago, Houston airport received a large number of complaints from passengers who had to wait for their suitcases in the arrivals terminal. The airport administration made a careful analysis. They found that passengers spent just one minute walking from the arrival gate to the baggage pick-up area, and then seven minutes on average waiting for their bags. The airport administration moved the arrival gate further away, so passengers now have to walk six minutes instead of one, before they can pick up their luggage. Complaints have dropped to nearly zero since then. It seems that people prefer walking to just standing and waiting. (Na podstawie: www.nytimes.com)\n\nTekst C — ONEIKA the TRAVELLER (Blog)\nYou won’t believe what happened! Last Monday, on my return journey to New York, I had to spend almost 10 hours at Istanbul Airport. But I wasn’t unhappy. Instead of just sitting there and getting bored I bought some souvenirs, tried some local Turkish dishes and relaxed at one of the airport cafés. And guess what! While exploring the airport and its attractions, I came across an art gallery with an exhibition of 20 amazing portraits. They were not painted but made from recycled rubbish such as leaflets, tickets and plastic bags thrown away by passengers at Istanbul Airport.\n(Na podstawie: internationalairportreview.com)\n\nTekst D — Recenzja książki\nThe First World War is over and Wally Shiers, an airplane mechanic, has promised his girlfriend, Helena, that he will return home and marry her. But fighter pilot Ross Smith asks Wally to join him to compete in a dangerous air race. A £10,000 prize has been offered for the first airmen to fly from England to Australia. Ross is a talented and brave pilot. Who could say “no” to his request? Wally writes to Helena to say he won’t be home for another year. The drama of that year is excitingly told by Lainie Anderson right from the first page. She uses real diaries and letters to describe one of the most important chapters in aviation history.\n(Na podstawie: www.wakefieldpress.com.au)\n\n--- Wiadomość Michaela do Alice (uzupełnij luki 5.4.–5.7. maksymalnie trzema wyrazami po angielsku) ---\nHi Alice,\nI’m so happy that you are coming to Australia for your summer holiday. I’m looking forward to showing you round Sydney, my hometown.\nIf you want to save money on airline tickets, choose connecting flights instead of direct ones. I suggest going via Istanbul. The airport is truly amazing there. There is even 5.4. [___], where you can enjoy an exhibition of twenty fantastic portraits. The most unusual thing about the pictures is that the materials used to make them were collected at 5.5. [___].\nAnother useful tip is to buy your tickets online a few weeks before you fly. I read that it’s important not only what day of the week you actually fly, but also when you make the booking. To have a chance of getting the best price you should book your ticket on 5.6. [___].\nYour journey will be a long one, so take a good book with you. I’ve recently read a wonderful historical novel. The main character, who worked during the war as 5.7. [___], decides to take part in an air race from Europe to Australia while his girlfriend waits for him at home. It’s a story full of romance and adventure. I’m sure you’ll love it!\nI can’t wait to see you in Sydney!\nBye for now, Michael",
    "mathExpression": "Luka 5.4.: There is even [___], where you can enjoy an exhibition of twenty fantastic portraits.",
    "placeholder": "Wpisz odpowiedź w języku angielskim (maks. 3 wyrazy)...",
    "pdfPage": 11
  },
  {
    "id": "mjap-2023-p0-z5-5",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "5.5",
    "orderIndex": 24,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Uzupełnij lukę 5.5 w wiadomości Michaela do Alice zgodnie z treścią tekstów A–D w języku angielskim (maksymalnie trzy wyrazy).",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D oraz wiadomość Michaela",
    "passage": "Tekst A — When planning a plane trip...\n• Avoid direct flights, book connecting flights instead.\n• Book your flight at least three weeks in advance.\n• Be flexible with the dates of your flight! Wednesdays are the best days to fly and Sundays are the worst.\n• To get the cheapest tickets, book your flight on a Sunday. This is the day when most airlines announce their special offers.\nThis way, you’ll have more money in your pocket! (Na podstawie: www.quora.com)\n\nTekst B — WALK MORE, WAIT LESS\nSome years ago, Houston airport received a large number of complaints from passengers who had to wait for their suitcases in the arrivals terminal. The airport administration made a careful analysis. They found that passengers spent just one minute walking from the arrival gate to the baggage pick-up area, and then seven minutes on average waiting for their bags. The airport administration moved the arrival gate further away, so passengers now have to walk six minutes instead of one, before they can pick up their luggage. Complaints have dropped to nearly zero since then. It seems that people prefer walking to just standing and waiting. (Na podstawie: www.nytimes.com)\n\nTekst C — ONEIKA the TRAVELLER (Blog)\nYou won’t believe what happened! Last Monday, on my return journey to New York, I had to spend almost 10 hours at Istanbul Airport. But I wasn’t unhappy. Instead of just sitting there and getting bored I bought some souvenirs, tried some local Turkish dishes and relaxed at one of the airport cafés. And guess what! While exploring the airport and its attractions, I came across an art gallery with an exhibition of 20 amazing portraits. They were not painted but made from recycled rubbish such as leaflets, tickets and plastic bags thrown away by passengers at Istanbul Airport.\n(Na podstawie: internationalairportreview.com)\n\nTekst D — Recenzja książki\nThe First World War is over and Wally Shiers, an airplane mechanic, has promised his girlfriend, Helena, that he will return home and marry her. But fighter pilot Ross Smith asks Wally to join him to compete in a dangerous air race. A £10,000 prize has been offered for the first airmen to fly from England to Australia. Ross is a talented and brave pilot. Who could say “no” to his request? Wally writes to Helena to say he won’t be home for another year. The drama of that year is excitingly told by Lainie Anderson right from the first page. She uses real diaries and letters to describe one of the most important chapters in aviation history.\n(Na podstawie: www.wakefieldpress.com.au)\n\n--- Wiadomość Michaela do Alice (uzupełnij luki 5.4.–5.7. maksymalnie trzema wyrazami po angielsku) ---\nHi Alice,\nI’m so happy that you are coming to Australia for your summer holiday. I’m looking forward to showing you round Sydney, my hometown.\nIf you want to save money on airline tickets, choose connecting flights instead of direct ones. I suggest going via Istanbul. The airport is truly amazing there. There is even 5.4. [___], where you can enjoy an exhibition of twenty fantastic portraits. The most unusual thing about the pictures is that the materials used to make them were collected at 5.5. [___].\nAnother useful tip is to buy your tickets online a few weeks before you fly. I read that it’s important not only what day of the week you actually fly, but also when you make the booking. To have a chance of getting the best price you should book your ticket on 5.6. [___].\nYour journey will be a long one, so take a good book with you. I’ve recently read a wonderful historical novel. The main character, who worked during the war as 5.7. [___], decides to take part in an air race from Europe to Australia while his girlfriend waits for him at home. It’s a story full of romance and adventure. I’m sure you’ll love it!\nI can’t wait to see you in Sydney!\nBye for now, Michael",
    "mathExpression": "Luka 5.5.: ...the materials used to make them were collected at [___].",
    "placeholder": "Wpisz odpowiedź w języku angielskim (maks. 3 wyrazy)...",
    "pdfPage": 11
  },
  {
    "id": "mjap-2023-p0-z5-6",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "5.6",
    "orderIndex": 25,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Uzupełnij lukę 5.6 w wiadomości Michaela do Alice zgodnie z treścią tekstów A–D w języku angielskim (maksymalnie trzy wyrazy).",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D oraz wiadomość Michaela",
    "passage": "Tekst A — When planning a plane trip...\n• Avoid direct flights, book connecting flights instead.\n• Book your flight at least three weeks in advance.\n• Be flexible with the dates of your flight! Wednesdays are the best days to fly and Sundays are the worst.\n• To get the cheapest tickets, book your flight on a Sunday. This is the day when most airlines announce their special offers.\nThis way, you’ll have more money in your pocket! (Na podstawie: www.quora.com)\n\nTekst B — WALK MORE, WAIT LESS\nSome years ago, Houston airport received a large number of complaints from passengers who had to wait for their suitcases in the arrivals terminal. The airport administration made a careful analysis. They found that passengers spent just one minute walking from the arrival gate to the baggage pick-up area, and then seven minutes on average waiting for their bags. The airport administration moved the arrival gate further away, so passengers now have to walk six minutes instead of one, before they can pick up their luggage. Complaints have dropped to nearly zero since then. It seems that people prefer walking to just standing and waiting. (Na podstawie: www.nytimes.com)\n\nTekst C — ONEIKA the TRAVELLER (Blog)\nYou won’t believe what happened! Last Monday, on my return journey to New York, I had to spend almost 10 hours at Istanbul Airport. But I wasn’t unhappy. Instead of just sitting there and getting bored I bought some souvenirs, tried some local Turkish dishes and relaxed at one of the airport cafés. And guess what! While exploring the airport and its attractions, I came across an art gallery with an exhibition of 20 amazing portraits. They were not painted but made from recycled rubbish such as leaflets, tickets and plastic bags thrown away by passengers at Istanbul Airport.\n(Na podstawie: internationalairportreview.com)\n\nTekst D — Recenzja książki\nThe First World War is over and Wally Shiers, an airplane mechanic, has promised his girlfriend, Helena, that he will return home and marry her. But fighter pilot Ross Smith asks Wally to join him to compete in a dangerous air race. A £10,000 prize has been offered for the first airmen to fly from England to Australia. Ross is a talented and brave pilot. Who could say “no” to his request? Wally writes to Helena to say he won’t be home for another year. The drama of that year is excitingly told by Lainie Anderson right from the first page. She uses real diaries and letters to describe one of the most important chapters in aviation history.\n(Na podstawie: www.wakefieldpress.com.au)\n\n--- Wiadomość Michaela do Alice (uzupełnij luki 5.4.–5.7. maksymalnie trzema wyrazami po angielsku) ---\nHi Alice,\nI’m so happy that you are coming to Australia for your summer holiday. I’m looking forward to showing you round Sydney, my hometown.\nIf you want to save money on airline tickets, choose connecting flights instead of direct ones. I suggest going via Istanbul. The airport is truly amazing there. There is even 5.4. [___], where you can enjoy an exhibition of twenty fantastic portraits. The most unusual thing about the pictures is that the materials used to make them were collected at 5.5. [___].\nAnother useful tip is to buy your tickets online a few weeks before you fly. I read that it’s important not only what day of the week you actually fly, but also when you make the booking. To have a chance of getting the best price you should book your ticket on 5.6. [___].\nYour journey will be a long one, so take a good book with you. I’ve recently read a wonderful historical novel. The main character, who worked during the war as 5.7. [___], decides to take part in an air race from Europe to Australia while his girlfriend waits for him at home. It’s a story full of romance and adventure. I’m sure you’ll love it!\nI can’t wait to see you in Sydney!\nBye for now, Michael",
    "mathExpression": "Luka 5.6.: To have a chance of getting the best price you should book your ticket on [___].",
    "placeholder": "Wpisz odpowiedź w języku angielskim (maks. 3 wyrazy)...",
    "pdfPage": 11
  },
  {
    "id": "mjap-2023-p0-z5-7",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "5.7",
    "orderIndex": 26,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Uzupełnij lukę 5.7 w wiadomości Michaela do Alice zgodnie z treścią tekstów A–D w języku angielskim (maksymalnie trzy wyrazy).",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 5 · Teksty A–D oraz wiadomość Michaela",
    "passage": "Tekst A — When planning a plane trip...\n• Avoid direct flights, book connecting flights instead.\n• Book your flight at least three weeks in advance.\n• Be flexible with the dates of your flight! Wednesdays are the best days to fly and Sundays are the worst.\n• To get the cheapest tickets, book your flight on a Sunday. This is the day when most airlines announce their special offers.\nThis way, you’ll have more money in your pocket! (Na podstawie: www.quora.com)\n\nTekst B — WALK MORE, WAIT LESS\nSome years ago, Houston airport received a large number of complaints from passengers who had to wait for their suitcases in the arrivals terminal. The airport administration made a careful analysis. They found that passengers spent just one minute walking from the arrival gate to the baggage pick-up area, and then seven minutes on average waiting for their bags. The airport administration moved the arrival gate further away, so passengers now have to walk six minutes instead of one, before they can pick up their luggage. Complaints have dropped to nearly zero since then. It seems that people prefer walking to just standing and waiting. (Na podstawie: www.nytimes.com)\n\nTekst C — ONEIKA the TRAVELLER (Blog)\nYou won’t believe what happened! Last Monday, on my return journey to New York, I had to spend almost 10 hours at Istanbul Airport. But I wasn’t unhappy. Instead of just sitting there and getting bored I bought some souvenirs, tried some local Turkish dishes and relaxed at one of the airport cafés. And guess what! While exploring the airport and its attractions, I came across an art gallery with an exhibition of 20 amazing portraits. They were not painted but made from recycled rubbish such as leaflets, tickets and plastic bags thrown away by passengers at Istanbul Airport.\n(Na podstawie: internationalairportreview.com)\n\nTekst D — Recenzja książki\nThe First World War is over and Wally Shiers, an airplane mechanic, has promised his girlfriend, Helena, that he will return home and marry her. But fighter pilot Ross Smith asks Wally to join him to compete in a dangerous air race. A £10,000 prize has been offered for the first airmen to fly from England to Australia. Ross is a talented and brave pilot. Who could say “no” to his request? Wally writes to Helena to say he won’t be home for another year. The drama of that year is excitingly told by Lainie Anderson right from the first page. She uses real diaries and letters to describe one of the most important chapters in aviation history.\n(Na podstawie: www.wakefieldpress.com.au)\n\n--- Wiadomość Michaela do Alice (uzupełnij luki 5.4.–5.7. maksymalnie trzema wyrazami po angielsku) ---\nHi Alice,\nI’m so happy that you are coming to Australia for your summer holiday. I’m looking forward to showing you round Sydney, my hometown.\nIf you want to save money on airline tickets, choose connecting flights instead of direct ones. I suggest going via Istanbul. The airport is truly amazing there. There is even 5.4. [___], where you can enjoy an exhibition of twenty fantastic portraits. The most unusual thing about the pictures is that the materials used to make them were collected at 5.5. [___].\nAnother useful tip is to buy your tickets online a few weeks before you fly. I read that it’s important not only what day of the week you actually fly, but also when you make the booking. To have a chance of getting the best price you should book your ticket on 5.6. [___].\nYour journey will be a long one, so take a good book with you. I’ve recently read a wonderful historical novel. The main character, who worked during the war as 5.7. [___], decides to take part in an air race from Europe to Australia while his girlfriend waits for him at home. It’s a story full of romance and adventure. I’m sure you’ll love it!\nI can’t wait to see you in Sydney!\nBye for now, Michael",
    "mathExpression": "Luka 5.7.: The main character, who worked during the war as [___], decides to take part in an air race...",
    "placeholder": "Wpisz odpowiedź w języku angielskim (maks. 3 wyrazy)...",
    "pdfPage": 11
  },
  {
    "id": "mjap-2023-p0-z6-1",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "6.1",
    "orderIndex": 27,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst (zadanie 6). Wybierz właściwą odpowiedź (A, B, C albo D) dla pytania 6.1.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 6 · Tekst literacki (In Dublin’s Fair City)",
    "passage": "“Can I help you, Miss?” – I heard a strong male voice behind me.\n“I’m going up to deck A. Isn’t this the right way?” I replied. And then I added: “I’ve just received an invitation from Oona Sheehan to visit her in her first-class cabin.” I quickly showed him the message I had got from Oona. “Very good, Miss. Allow me to go with you,” the man said. He led me up to Oona’s cabin, knocked on the door and we entered. “If you please, madam, there’s a young lady to see you – her name is Molly Murphy.”\n“How good of you to come, Molly,” Oona said.\n“Miss Sheehan, why exactly did you invite me?” I asked a moment after the steward had left the cabin. “You hardly know me!”\nOona said: “Molly, I know that you are a lady detective, so you must be the kind of woman who likes a challenge and perhaps you would like to earn some extra money on this trip. I have a small proposition for you. It’s not always easy being me. I can never be alone, never have a chance to be myself. Even now, on this ship, in the middle of the ocean. People follow me like puppy dogs. It can become very tiring. I’m taking this trip home because my doctor has ordered me to slow down and rest. I would like some peace and quiet during the voyage.”\n“You said you had a proposition for me,” I said.\n“Yes. I want to change places with you on this voyage,” Oona said to my surprise.\n“You want what?” I asked.\n“Exactly what I said. For this voyage I want to become Molly Murphy, and I want you to stay in this cabin and become Oona Sheehan.”\n“But that’s absurd,” I said.\n“I’ve thought it all out. I’ll announce that I am feeling ill and I am staying in my cabin. If anyone knocks on the door and tries to talk to you, tell them that you have a terrible sore throat,” Oona said.\n“Let me get this right. You’ll take my second-class cabin, down on E deck?” I asked.\n“Yes. Say you’ll agree, and I’ll pay you straight away,” Oona said.\nI thought for a moment. “I’ll do it,” I said.\nShe handed me a hundred dollars. Then she said: “Let’s exchange clothing and I’ll make my way down to E deck. And of course, feel free to use anything you like.” When we had switched clothes, she left. I stood in my new cabin, still feeling shocked. This was certainly the strangest thing which had ever happened to me. I was about to start a great adventure in my new role as Oona Sheehan. Then I heard someone knocking on my door.\n“Come in,” I called, trying to sound like a famous actress with a sore throat. A pretty young woman entered the room and smiled politely.\n“Good morning, Miss Murphy, I’m Rose, and Miss Sheehan has just asked me to look after you and give you whatever you need.”\nI realized that it was going to be an unusual voyage.\n\nNa podstawie: In Dublin’s Fair City by Rhys Bowen",
    "mathExpression": "From the beginning of the text, we learn that the steward",
    "options": [
      {
        "key": "A",
        "label": "told Molly to show an invitation."
      },
      {
        "key": "B",
        "label": "went with Molly to Oona’s cabin."
      },
      {
        "key": "C",
        "label": "didn’t allow Molly to go up to deck A."
      },
      {
        "key": "D",
        "label": "explained to Molly how to get to Oona’s cabin."
      }
    ],
    "pdfPage": 13
  },
  {
    "id": "mjap-2023-p0-z6-2",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "6.2",
    "orderIndex": 28,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst (zadanie 6). Wybierz właściwą odpowiedź (A, B, C albo D) dla pytania 6.2.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 6 · Tekst literacki (In Dublin’s Fair City)",
    "passage": "“Can I help you, Miss?” – I heard a strong male voice behind me.\n“I’m going up to deck A. Isn’t this the right way?” I replied. And then I added: “I’ve just received an invitation from Oona Sheehan to visit her in her first-class cabin.” I quickly showed him the message I had got from Oona. “Very good, Miss. Allow me to go with you,” the man said. He led me up to Oona’s cabin, knocked on the door and we entered. “If you please, madam, there’s a young lady to see you – her name is Molly Murphy.”\n“How good of you to come, Molly,” Oona said.\n“Miss Sheehan, why exactly did you invite me?” I asked a moment after the steward had left the cabin. “You hardly know me!”\nOona said: “Molly, I know that you are a lady detective, so you must be the kind of woman who likes a challenge and perhaps you would like to earn some extra money on this trip. I have a small proposition for you. It’s not always easy being me. I can never be alone, never have a chance to be myself. Even now, on this ship, in the middle of the ocean. People follow me like puppy dogs. It can become very tiring. I’m taking this trip home because my doctor has ordered me to slow down and rest. I would like some peace and quiet during the voyage.”\n“You said you had a proposition for me,” I said.\n“Yes. I want to change places with you on this voyage,” Oona said to my surprise.\n“You want what?” I asked.\n“Exactly what I said. For this voyage I want to become Molly Murphy, and I want you to stay in this cabin and become Oona Sheehan.”\n“But that’s absurd,” I said.\n“I’ve thought it all out. I’ll announce that I am feeling ill and I am staying in my cabin. If anyone knocks on the door and tries to talk to you, tell them that you have a terrible sore throat,” Oona said.\n“Let me get this right. You’ll take my second-class cabin, down on E deck?” I asked.\n“Yes. Say you’ll agree, and I’ll pay you straight away,” Oona said.\nI thought for a moment. “I’ll do it,” I said.\nShe handed me a hundred dollars. Then she said: “Let’s exchange clothing and I’ll make my way down to E deck. And of course, feel free to use anything you like.” When we had switched clothes, she left. I stood in my new cabin, still feeling shocked. This was certainly the strangest thing which had ever happened to me. I was about to start a great adventure in my new role as Oona Sheehan. Then I heard someone knocking on my door.\n“Come in,” I called, trying to sound like a famous actress with a sore throat. A pretty young woman entered the room and smiled politely.\n“Good morning, Miss Murphy, I’m Rose, and Miss Sheehan has just asked me to look after you and give you whatever you need.”\nI realized that it was going to be an unusual voyage.\n\nNa podstawie: In Dublin’s Fair City by Rhys Bowen",
    "mathExpression": "Oona invited Molly to her cabin because she",
    "options": [
      {
        "key": "A",
        "label": "felt very tired of being alone."
      },
      {
        "key": "B",
        "label": "knew that Molly wanted to meet her."
      },
      {
        "key": "C",
        "label": "wanted Molly to do something for her."
      },
      {
        "key": "D",
        "label": "was interested in what a detective does."
      }
    ],
    "pdfPage": 13
  },
  {
    "id": "mjap-2023-p0-z6-3",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "6.3",
    "orderIndex": 29,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst (zadanie 6). Wybierz właściwą odpowiedź (A, B, C albo D) dla pytania 6.3.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 6 · Tekst literacki (In Dublin’s Fair City)",
    "passage": "“Can I help you, Miss?” – I heard a strong male voice behind me.\n“I’m going up to deck A. Isn’t this the right way?” I replied. And then I added: “I’ve just received an invitation from Oona Sheehan to visit her in her first-class cabin.” I quickly showed him the message I had got from Oona. “Very good, Miss. Allow me to go with you,” the man said. He led me up to Oona’s cabin, knocked on the door and we entered. “If you please, madam, there’s a young lady to see you – her name is Molly Murphy.”\n“How good of you to come, Molly,” Oona said.\n“Miss Sheehan, why exactly did you invite me?” I asked a moment after the steward had left the cabin. “You hardly know me!”\nOona said: “Molly, I know that you are a lady detective, so you must be the kind of woman who likes a challenge and perhaps you would like to earn some extra money on this trip. I have a small proposition for you. It’s not always easy being me. I can never be alone, never have a chance to be myself. Even now, on this ship, in the middle of the ocean. People follow me like puppy dogs. It can become very tiring. I’m taking this trip home because my doctor has ordered me to slow down and rest. I would like some peace and quiet during the voyage.”\n“You said you had a proposition for me,” I said.\n“Yes. I want to change places with you on this voyage,” Oona said to my surprise.\n“You want what?” I asked.\n“Exactly what I said. For this voyage I want to become Molly Murphy, and I want you to stay in this cabin and become Oona Sheehan.”\n“But that’s absurd,” I said.\n“I’ve thought it all out. I’ll announce that I am feeling ill and I am staying in my cabin. If anyone knocks on the door and tries to talk to you, tell them that you have a terrible sore throat,” Oona said.\n“Let me get this right. You’ll take my second-class cabin, down on E deck?” I asked.\n“Yes. Say you’ll agree, and I’ll pay you straight away,” Oona said.\nI thought for a moment. “I’ll do it,” I said.\nShe handed me a hundred dollars. Then she said: “Let’s exchange clothing and I’ll make my way down to E deck. And of course, feel free to use anything you like.” When we had switched clothes, she left. I stood in my new cabin, still feeling shocked. This was certainly the strangest thing which had ever happened to me. I was about to start a great adventure in my new role as Oona Sheehan. Then I heard someone knocking on my door.\n“Come in,” I called, trying to sound like a famous actress with a sore throat. A pretty young woman entered the room and smiled politely.\n“Good morning, Miss Murphy, I’m Rose, and Miss Sheehan has just asked me to look after you and give you whatever you need.”\nI realized that it was going to be an unusual voyage.\n\nNa podstawie: In Dublin’s Fair City by Rhys Bowen",
    "mathExpression": "Before Molly made her decision, Oona",
    "options": [
      {
        "key": "A",
        "label": "put on Molly’s clothes."
      },
      {
        "key": "B",
        "label": "paid Molly 100 dollars."
      },
      {
        "key": "C",
        "label": "told Molly what to say."
      },
      {
        "key": "D",
        "label": "advised Molly to stay in bed."
      }
    ],
    "pdfPage": 13
  },
  {
    "id": "mjap-2023-p0-z6-4",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "6.4",
    "orderIndex": 30,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst (zadanie 6). Wybierz właściwą odpowiedź (A, B, C albo D) dla pytania 6.4.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 6 · Tekst literacki (In Dublin’s Fair City)",
    "passage": "“Can I help you, Miss?” – I heard a strong male voice behind me.\n“I’m going up to deck A. Isn’t this the right way?” I replied. And then I added: “I’ve just received an invitation from Oona Sheehan to visit her in her first-class cabin.” I quickly showed him the message I had got from Oona. “Very good, Miss. Allow me to go with you,” the man said. He led me up to Oona’s cabin, knocked on the door and we entered. “If you please, madam, there’s a young lady to see you – her name is Molly Murphy.”\n“How good of you to come, Molly,” Oona said.\n“Miss Sheehan, why exactly did you invite me?” I asked a moment after the steward had left the cabin. “You hardly know me!”\nOona said: “Molly, I know that you are a lady detective, so you must be the kind of woman who likes a challenge and perhaps you would like to earn some extra money on this trip. I have a small proposition for you. It’s not always easy being me. I can never be alone, never have a chance to be myself. Even now, on this ship, in the middle of the ocean. People follow me like puppy dogs. It can become very tiring. I’m taking this trip home because my doctor has ordered me to slow down and rest. I would like some peace and quiet during the voyage.”\n“You said you had a proposition for me,” I said.\n“Yes. I want to change places with you on this voyage,” Oona said to my surprise.\n“You want what?” I asked.\n“Exactly what I said. For this voyage I want to become Molly Murphy, and I want you to stay in this cabin and become Oona Sheehan.”\n“But that’s absurd,” I said.\n“I’ve thought it all out. I’ll announce that I am feeling ill and I am staying in my cabin. If anyone knocks on the door and tries to talk to you, tell them that you have a terrible sore throat,” Oona said.\n“Let me get this right. You’ll take my second-class cabin, down on E deck?” I asked.\n“Yes. Say you’ll agree, and I’ll pay you straight away,” Oona said.\nI thought for a moment. “I’ll do it,” I said.\nShe handed me a hundred dollars. Then she said: “Let’s exchange clothing and I’ll make my way down to E deck. And of course, feel free to use anything you like.” When we had switched clothes, she left. I stood in my new cabin, still feeling shocked. This was certainly the strangest thing which had ever happened to me. I was about to start a great adventure in my new role as Oona Sheehan. Then I heard someone knocking on my door.\n“Come in,” I called, trying to sound like a famous actress with a sore throat. A pretty young woman entered the room and smiled politely.\n“Good morning, Miss Murphy, I’m Rose, and Miss Sheehan has just asked me to look after you and give you whatever you need.”\nI realized that it was going to be an unusual voyage.\n\nNa podstawie: In Dublin’s Fair City by Rhys Bowen",
    "mathExpression": "When Oona left the cabin,",
    "options": [
      {
        "key": "A",
        "label": "Rose entered the room without Molly’s permission."
      },
      {
        "key": "B",
        "label": "she sent Rose to take care of Molly."
      },
      {
        "key": "C",
        "label": "she invited Molly to visit Rose."
      },
      {
        "key": "D",
        "label": "Molly started to worry."
      }
    ],
    "pdfPage": 13
  },
  {
    "id": "mjap-2023-p0-z6-5",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "6.5",
    "orderIndex": 31,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst (zadanie 6). Wybierz właściwą odpowiedź (A, B, C albo D) dla pytania 6.5.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 6 · Tekst literacki (In Dublin’s Fair City)",
    "passage": "“Can I help you, Miss?” – I heard a strong male voice behind me.\n“I’m going up to deck A. Isn’t this the right way?” I replied. And then I added: “I’ve just received an invitation from Oona Sheehan to visit her in her first-class cabin.” I quickly showed him the message I had got from Oona. “Very good, Miss. Allow me to go with you,” the man said. He led me up to Oona’s cabin, knocked on the door and we entered. “If you please, madam, there’s a young lady to see you – her name is Molly Murphy.”\n“How good of you to come, Molly,” Oona said.\n“Miss Sheehan, why exactly did you invite me?” I asked a moment after the steward had left the cabin. “You hardly know me!”\nOona said: “Molly, I know that you are a lady detective, so you must be the kind of woman who likes a challenge and perhaps you would like to earn some extra money on this trip. I have a small proposition for you. It’s not always easy being me. I can never be alone, never have a chance to be myself. Even now, on this ship, in the middle of the ocean. People follow me like puppy dogs. It can become very tiring. I’m taking this trip home because my doctor has ordered me to slow down and rest. I would like some peace and quiet during the voyage.”\n“You said you had a proposition for me,” I said.\n“Yes. I want to change places with you on this voyage,” Oona said to my surprise.\n“You want what?” I asked.\n“Exactly what I said. For this voyage I want to become Molly Murphy, and I want you to stay in this cabin and become Oona Sheehan.”\n“But that’s absurd,” I said.\n“I’ve thought it all out. I’ll announce that I am feeling ill and I am staying in my cabin. If anyone knocks on the door and tries to talk to you, tell them that you have a terrible sore throat,” Oona said.\n“Let me get this right. You’ll take my second-class cabin, down on E deck?” I asked.\n“Yes. Say you’ll agree, and I’ll pay you straight away,” Oona said.\nI thought for a moment. “I’ll do it,” I said.\nShe handed me a hundred dollars. Then she said: “Let’s exchange clothing and I’ll make my way down to E deck. And of course, feel free to use anything you like.” When we had switched clothes, she left. I stood in my new cabin, still feeling shocked. This was certainly the strangest thing which had ever happened to me. I was about to start a great adventure in my new role as Oona Sheehan. Then I heard someone knocking on my door.\n“Come in,” I called, trying to sound like a famous actress with a sore throat. A pretty young woman entered the room and smiled politely.\n“Good morning, Miss Murphy, I’m Rose, and Miss Sheehan has just asked me to look after you and give you whatever you need.”\nI realized that it was going to be an unusual voyage.\n\nNa podstawie: In Dublin’s Fair City by Rhys Bowen",
    "mathExpression": "Which is the best title for the story?",
    "options": [
      {
        "key": "A",
        "label": "AN UNSUCCESSFUL MEETING"
      },
      {
        "key": "B",
        "label": "AN UNWANTED PASSENGER"
      },
      {
        "key": "C",
        "label": "AN UNPLEASANT GUEST"
      },
      {
        "key": "D",
        "label": "AN UNEXPECTED OFFER"
      }
    ],
    "pdfPage": 13
  },
  {
    "id": "mjap-2023-p0-z7-1",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "7.1",
    "orderIndex": 32,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst o Bryanie Andersonie. Wybierz zdanie (A–E), które poprawnie uzupełnia lukę 7.1. Jedno zdanie jest dodatkowe.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 7 · BRYAN ANDERSON",
    "passage": "An elderly woman was standing by her car, which was parked on the side of the road. A driver passing by saw that she had a problem, so he stopped near her Mercedes and got out. 7.1. _____ This made the woman feel more comfortable although she didn’t like talking to people she did not know. The man smiled and introduced himself: “My name is Bryan Anderson.”\n\nWhen he took a closer look at her car, he noticed that one of the tyres was flat. It took him some time to change it. 7.2. _____ Bryan smiled and said: “If you really want to pay me back, the next time you see someone in need, try to help.”\n\nLater that evening, the owner of the Mercedes stopped at a small café. 7.3. _____ She had probably spent the whole day on her feet, but she still had a smile on her face and quickly took the customer’s order. The woman really admired the waitress, and then she remembered Bryan. She finished her meal and paid with a hundred-dollar bill. 7.4. _____ There was only a piece of paper on the table with a note on it, which said: “Somebody once helped me, just like I’m helping you now.” The waitress found another four hundred dollars under the note. That night, when she got home, she told her husband: “Everything is going to be all right, Bryan Anderson.”\n\nNa podstawie: www.inspirationalstories.eu",
    "mathExpression": "Uzupełnienie luki 7.1:",
    "options": [
      {
        "key": "A",
        "label": "When he had finished, the woman asked how much she owed him."
      },
      {
        "key": "B",
        "label": "Inside, the woman saw a young waitress who looked tired but friendly."
      },
      {
        "key": "C",
        "label": "The woman knew that the man did not realize how much she needed it."
      },
      {
        "key": "D",
        "label": "The woman looked worried, so the stranger said he was there to help her."
      },
      {
        "key": "E",
        "label": "The waitress went to get the change but when she came back, the woman was not there."
      }
    ],
    "pdfPage": 14
  },
  {
    "id": "mjap-2023-p0-z7-2",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "7.2",
    "orderIndex": 33,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst o Bryanie Andersonie. Wybierz zdanie (A–E), które poprawnie uzupełnia lukę 7.2. Jedno zdanie jest dodatkowe.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 7 · BRYAN ANDERSON",
    "passage": "An elderly woman was standing by her car, which was parked on the side of the road. A driver passing by saw that she had a problem, so he stopped near her Mercedes and got out. 7.1. _____ This made the woman feel more comfortable although she didn’t like talking to people she did not know. The man smiled and introduced himself: “My name is Bryan Anderson.”\n\nWhen he took a closer look at her car, he noticed that one of the tyres was flat. It took him some time to change it. 7.2. _____ Bryan smiled and said: “If you really want to pay me back, the next time you see someone in need, try to help.”\n\nLater that evening, the owner of the Mercedes stopped at a small café. 7.3. _____ She had probably spent the whole day on her feet, but she still had a smile on her face and quickly took the customer’s order. The woman really admired the waitress, and then she remembered Bryan. She finished her meal and paid with a hundred-dollar bill. 7.4. _____ There was only a piece of paper on the table with a note on it, which said: “Somebody once helped me, just like I’m helping you now.” The waitress found another four hundred dollars under the note. That night, when she got home, she told her husband: “Everything is going to be all right, Bryan Anderson.”\n\nNa podstawie: www.inspirationalstories.eu",
    "mathExpression": "Uzupełnienie luki 7.2:",
    "options": [
      {
        "key": "A",
        "label": "When he had finished, the woman asked how much she owed him."
      },
      {
        "key": "B",
        "label": "Inside, the woman saw a young waitress who looked tired but friendly."
      },
      {
        "key": "C",
        "label": "The woman knew that the man did not realize how much she needed it."
      },
      {
        "key": "D",
        "label": "The woman looked worried, so the stranger said he was there to help her."
      },
      {
        "key": "E",
        "label": "The waitress went to get the change but when she came back, the woman was not there."
      }
    ],
    "pdfPage": 14
  },
  {
    "id": "mjap-2023-p0-z7-3",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "7.3",
    "orderIndex": 34,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst o Bryanie Andersonie. Wybierz zdanie (A–E), które poprawnie uzupełnia lukę 7.3. Jedno zdanie jest dodatkowe.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 7 · BRYAN ANDERSON",
    "passage": "An elderly woman was standing by her car, which was parked on the side of the road. A driver passing by saw that she had a problem, so he stopped near her Mercedes and got out. 7.1. _____ This made the woman feel more comfortable although she didn’t like talking to people she did not know. The man smiled and introduced himself: “My name is Bryan Anderson.”\n\nWhen he took a closer look at her car, he noticed that one of the tyres was flat. It took him some time to change it. 7.2. _____ Bryan smiled and said: “If you really want to pay me back, the next time you see someone in need, try to help.”\n\nLater that evening, the owner of the Mercedes stopped at a small café. 7.3. _____ She had probably spent the whole day on her feet, but she still had a smile on her face and quickly took the customer’s order. The woman really admired the waitress, and then she remembered Bryan. She finished her meal and paid with a hundred-dollar bill. 7.4. _____ There was only a piece of paper on the table with a note on it, which said: “Somebody once helped me, just like I’m helping you now.” The waitress found another four hundred dollars under the note. That night, when she got home, she told her husband: “Everything is going to be all right, Bryan Anderson.”\n\nNa podstawie: www.inspirationalstories.eu",
    "mathExpression": "Uzupełnienie luki 7.3:",
    "options": [
      {
        "key": "A",
        "label": "When he had finished, the woman asked how much she owed him."
      },
      {
        "key": "B",
        "label": "Inside, the woman saw a young waitress who looked tired but friendly."
      },
      {
        "key": "C",
        "label": "The woman knew that the man did not realize how much she needed it."
      },
      {
        "key": "D",
        "label": "The woman looked worried, so the stranger said he was there to help her."
      },
      {
        "key": "E",
        "label": "The waitress went to get the change but when she came back, the woman was not there."
      }
    ],
    "pdfPage": 14
  },
  {
    "id": "mjap-2023-p0-z7-4",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "7.4",
    "orderIndex": 35,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst o Bryanie Andersonie. Wybierz zdanie (A–E), które poprawnie uzupełnia lukę 7.4. Jedno zdanie jest dodatkowe.",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 7 · BRYAN ANDERSON",
    "passage": "An elderly woman was standing by her car, which was parked on the side of the road. A driver passing by saw that she had a problem, so he stopped near her Mercedes and got out. 7.1. _____ This made the woman feel more comfortable although she didn’t like talking to people she did not know. The man smiled and introduced himself: “My name is Bryan Anderson.”\n\nWhen he took a closer look at her car, he noticed that one of the tyres was flat. It took him some time to change it. 7.2. _____ Bryan smiled and said: “If you really want to pay me back, the next time you see someone in need, try to help.”\n\nLater that evening, the owner of the Mercedes stopped at a small café. 7.3. _____ She had probably spent the whole day on her feet, but she still had a smile on her face and quickly took the customer’s order. The woman really admired the waitress, and then she remembered Bryan. She finished her meal and paid with a hundred-dollar bill. 7.4. _____ There was only a piece of paper on the table with a note on it, which said: “Somebody once helped me, just like I’m helping you now.” The waitress found another four hundred dollars under the note. That night, when she got home, she told her husband: “Everything is going to be all right, Bryan Anderson.”\n\nNa podstawie: www.inspirationalstories.eu",
    "mathExpression": "Uzupełnienie luki 7.4:",
    "options": [
      {
        "key": "A",
        "label": "When he had finished, the woman asked how much she owed him."
      },
      {
        "key": "B",
        "label": "Inside, the woman saw a young waitress who looked tired but friendly."
      },
      {
        "key": "C",
        "label": "The woman knew that the man did not realize how much she needed it."
      },
      {
        "key": "D",
        "label": "The woman looked worried, so the stranger said he was there to help her."
      },
      {
        "key": "E",
        "label": "The waitress went to get the change but when she came back, the woman was not there."
      }
    ],
    "pdfPage": 14
  },
  {
    "id": "mjap-2023-p0-z8-1",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "8.1",
    "orderIndex": 36,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Uzupełnij minidialog 8.1. Wybierz jedną z opcji: A, B albo C.",
    "requiresPdfReference": false,
    "mathExpression": "X: I wonder why they aren’t here yet.\nY: _____\nX: Let’s ask Jimmy then. He might know.",
    "options": [
      {
        "key": "A",
        "label": "It’s not a good piece of advice."
      },
      {
        "key": "B",
        "label": "Jimmy wants to know too."
      },
      {
        "key": "C",
        "label": "I have no idea."
      }
    ],
    "pdfPage": 15
  },
  {
    "id": "mjap-2023-p0-z8-2",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "8.2",
    "orderIndex": 37,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Uzupełnij minidialog 8.2. Wybierz jedną z opcji: A, B albo C.",
    "requiresPdfReference": false,
    "mathExpression": "X: You did such a good job. Congratulations!\nY: _____\nX: The others are impressed, too.",
    "options": [
      {
        "key": "A",
        "label": "I’m glad you liked it."
      },
      {
        "key": "B",
        "label": "I’m sure I’ll do my best."
      },
      {
        "key": "C",
        "label": "I’m afraid I could be right."
      }
    ],
    "pdfPage": 15
  },
  {
    "id": "mjap-2023-p0-z8-3",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "8.3",
    "orderIndex": 38,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Uzupełnij minidialog 8.3. Wybierz jedną z opcji: A, B albo C.",
    "requiresPdfReference": false,
    "mathExpression": "X: They look so similar. I don’t know which one I should choose.\nY: _____ take both?\nX: Great. I’ll do that. Thanks.",
    "options": [
      {
        "key": "A",
        "label": "What makes you"
      },
      {
        "key": "B",
        "label": "Do you have to"
      },
      {
        "key": "C",
        "label": "Why don’t you"
      }
    ],
    "pdfPage": 15
  },
  {
    "id": "mjap-2023-p0-z9-1",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "9.1",
    "orderIndex": 39,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Zadanie 9.1. Spośród podanych wyrazów (A, B, C) wybierz ten, który poprawnie uzupełnia luki w obu zdaniach.",
    "requiresPdfReference": false,
    "mathExpression": "• After reading this text, _____ to page 27 and look at the pictures.\n• If you want to look good in the photo, _____ your head a bit to the left.",
    "options": [
      {
        "key": "A",
        "label": "go"
      },
      {
        "key": "B",
        "label": "put"
      },
      {
        "key": "C",
        "label": "turn"
      }
    ],
    "pdfPage": 16
  },
  {
    "id": "mjap-2023-p0-z9-2",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "9.2",
    "orderIndex": 40,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Zadanie 9.2. Spośród podanych wyrazów (A, B, C) wybierz ten, który poprawnie uzupełnia luki w obu zdaniach.",
    "requiresPdfReference": false,
    "mathExpression": "• Mr Brown is getting old, and he seems to be in _____ health.\n• They were still too _____ to buy the car of their dreams.",
    "options": [
      {
        "key": "A",
        "label": "bad"
      },
      {
        "key": "B",
        "label": "poor"
      },
      {
        "key": "C",
        "label": "serious"
      }
    ],
    "pdfPage": 16
  },
  {
    "id": "mjap-2023-p0-z9-3",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "9.3",
    "orderIndex": 41,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Zadanie 9.3. Spośród podanych wyrazów (A, B, C) wybierz ten, który poprawnie uzupełnia luki w obu zdaniach.",
    "requiresPdfReference": false,
    "mathExpression": "• Don’t forget to let the cat _____ soon. He’s in the garden now.\n• Did you hand _____ your essay on time? The deadline was yesterday.",
    "options": [
      {
        "key": "A",
        "label": "in"
      },
      {
        "key": "B",
        "label": "out"
      },
      {
        "key": "C",
        "label": "over"
      }
    ],
    "pdfPage": 16
  },
  {
    "id": "mjap-2023-p0-z9-4",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "9.4",
    "orderIndex": 42,
    "type": "single_choice",
    "maxPoints": 1,
    "prompt": "Zadanie 9.4. Spośród podanych wyrazów (A, B, C) wybierz ten, który poprawnie uzupełnia luki w obu zdaniach.",
    "requiresPdfReference": false,
    "mathExpression": "• If you win the competition, you’ll get _____ tickets to the cinema.\n• Jean likes spending her _____ time cycling.",
    "options": [
      {
        "key": "A",
        "label": "cheap"
      },
      {
        "key": "B",
        "label": "easy"
      },
      {
        "key": "C",
        "label": "free"
      }
    ],
    "pdfPage": 16
  },
  {
    "id": "mjap-2023-p0-z10-1",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "10.1",
    "orderIndex": 43,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst i uzupełnij lukę 10.1 dokładnie jednym wyrazem, aby powstał spójny i logiczny tekst (wymagana pełna poprawność gramatyczna i ortograficzna).",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 10 · UNDERWATER CABINET MEETING",
    "passage": "Some time ago, there was an unusual government meeting about the problem of global warming. The Maldivian president and eleven ministers dived 3.8 metres below the sea surface 10.1. _____ meet at tables underwater. They were there with diving instructors 10.2. _____ were hired to make sure that everybody was safe. The politicians were dressed 10.3. _____ black diving suits and were wearing masks and oxygen tanks. Using white boards and hand signals to communicate they spent half an hour on the seabed. The president hopes the event will remind people about the dangers of climate change.\n\nNa podstawie: www.reuters.com",
    "mathExpression": "Luka 10.1.: ...dived 3.8 metres below the sea surface [___] meet at tables underwater.",
    "placeholder": "Wpisz dokładnie jeden wyraz...",
    "pdfPage": 17
  },
  {
    "id": "mjap-2023-p0-z10-2",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "10.2",
    "orderIndex": 44,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst i uzupełnij lukę 10.2 dokładnie jednym wyrazem, aby powstał spójny i logiczny tekst (wymagana pełna poprawność gramatyczna i ortograficzna).",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 10 · UNDERWATER CABINET MEETING",
    "passage": "Some time ago, there was an unusual government meeting about the problem of global warming. The Maldivian president and eleven ministers dived 3.8 metres below the sea surface 10.1. _____ meet at tables underwater. They were there with diving instructors 10.2. _____ were hired to make sure that everybody was safe. The politicians were dressed 10.3. _____ black diving suits and were wearing masks and oxygen tanks. Using white boards and hand signals to communicate they spent half an hour on the seabed. The president hopes the event will remind people about the dangers of climate change.\n\nNa podstawie: www.reuters.com",
    "mathExpression": "Luka 10.2.: ...with diving instructors [___] were hired to make sure that everybody was safe.",
    "placeholder": "Wpisz dokładnie jeden wyraz...",
    "pdfPage": 17
  },
  {
    "id": "mjap-2023-p0-z10-3",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "10.3",
    "orderIndex": 45,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Przeczytaj tekst i uzupełnij lukę 10.3 dokładnie jednym wyrazem, aby powstał spójny i logiczny tekst (wymagana pełna poprawność gramatyczna i ortograficzna).",
    "requiresPdfReference": false,
    "passageTitle": "Zadanie 10 · UNDERWATER CABINET MEETING",
    "passage": "Some time ago, there was an unusual government meeting about the problem of global warming. The Maldivian president and eleven ministers dived 3.8 metres below the sea surface 10.1. _____ meet at tables underwater. They were there with diving instructors 10.2. _____ were hired to make sure that everybody was safe. The politicians were dressed 10.3. _____ black diving suits and were wearing masks and oxygen tanks. Using white boards and hand signals to communicate they spent half an hour on the seabed. The president hopes the event will remind people about the dangers of climate change.\n\nNa podstawie: www.reuters.com",
    "mathExpression": "Luka 10.3.: The politicians were dressed [___] black diving suits...",
    "placeholder": "Wpisz dokładnie jeden wyraz...",
    "pdfPage": 17
  },
  {
    "id": "mjap-2023-p0-z11-1",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "11.1",
    "orderIndex": 46,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Zadanie 11.1. Przetłumacz na język angielski fragment podany w nawiasie (maksymalnie trzy wyrazy; wymagana pełna poprawność gramatyczna i ortograficzna).",
    "requiresPdfReference": false,
    "mathExpression": "(Czy mogę użyć) _____ your laptop for a while?",
    "placeholder": "Wpisz przetłumaczony fragment (maks. 3 wyrazy)...",
    "pdfPage": 18
  },
  {
    "id": "mjap-2023-p0-z11-2",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "11.2",
    "orderIndex": 47,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Zadanie 11.2. Przetłumacz na język angielski fragment podany w nawiasie (maksymalnie trzy wyrazy; wymagana pełna poprawność gramatyczna i ortograficzna).",
    "requiresPdfReference": false,
    "mathExpression": "This city is worth visiting. I (nigdy nie widziałam) _____ such beautiful buildings in my life. They are really amazing.",
    "placeholder": "Wpisz przetłumaczony fragment (maks. 3 wyrazy)...",
    "pdfPage": 18
  },
  {
    "id": "mjap-2023-p0-z11-3",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "11.3",
    "orderIndex": 48,
    "type": "text",
    "maxPoints": 1,
    "prompt": "Zadanie 11.3. Przetłumacz na język angielski fragment podany w nawiasie (maksymalnie trzy wyrazy; wymagana pełna poprawność gramatyczna i ortograficzna).",
    "requiresPdfReference": false,
    "mathExpression": "Don’t make (tak dużo hałasu) _____ when the baby is sleeping.",
    "placeholder": "Wpisz przetłumaczony fragment (maks. 3 wyrazy)...",
    "pdfPage": 18
  },
  {
    "id": "mjap-2023-p0-z12",
    "sheetId": "ang-2023-f2023-podst-maj",
    "taskNumber": "12",
    "orderIndex": 49,
    "type": "open",
    "maxPoints": 12,
    "prompt": "W ubiegłym tygodniu wygrałeś(-aś) konkurs fotograficzny dla młodzieży. W e-mailu do kolegi z Anglii:\n• wyjaśnij powody uczestnictwa w tym konkursie\n• opisz, co przedstawia Twoje zwycięskie zdjęcie\n• zrelacjonuj przebieg wręczania nagród\n• zachęć kolegę do udziału w konkursie fotograficznym w przyszłym roku i napisz, w jaki sposób pomożesz mu przygotować się do tego konkursu.\n\nNapisz swoją wypowiedź w języku angielskim (80–130 wyrazów, nie licząc słów podanych na początku). Podpisz się jako XYZ.",
    "requiresPdfReference": false,
    "mathExpression": "Początek czystopisu:\nHi Mark,\nGuess what! Last week I won a photo competition for teenagers.",
    "placeholder": "Kontynuuj e-mail w języku angielskim (pamiętaj o rozwinięciu wszystkich 4 kropek i podpisie XYZ)...",
    "openLabel": "Twoja wypowiedź pisemna (e-mail, zadanie otwarte)",
    "showWordCount": true,
    "wordCountRange": "80–130 wyrazów",
    "pdfPage": 19
  }
];

  const ANSWER_KEYS = {
  "mjap-2023-p0-z1-1": {
    "taskId": "mjap-2023-p0-z1-1",
    "officialAnswer": "T",
    "acceptedValues": [
      "T"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 4",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: T.",
      "steps": [
        "Odsłuchaj wywiad z archeologiem w nagraniu CKE (Zadanie 1).",
        "Rozmówca potwierdza, że zatrudniono go w Egipcie właśnie ze względu na jego bardzo dobrą umiejętność rysowania (dokumentacja znalezisk)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z1-2": {
    "taskId": "mjap-2023-p0-z1-2",
    "officialAnswer": "F",
    "acceptedValues": [
      "F"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 4",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: F.",
      "steps": [
        "Odsłuchaj wywiad z archeologiem w nagraniu CKE (Zadanie 1).",
        "Z nagrania wynika inny powód rozpoczęcia studiów archeologicznych niż zachęta znanego profesora."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z1-3": {
    "taskId": "mjap-2023-p0-z1-3",
    "officialAnswer": "F",
    "acceptedValues": [
      "F"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 4",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: F.",
      "steps": [
        "Odsłuchaj wywiad z archeologiem w nagraniu CKE (Zadanie 1).",
        "Przerwanie pracy w Egipcie nie było spowodowane klęską żywiołową."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z1-4": {
    "taskId": "mjap-2023-p0-z1-4",
    "officialAnswer": "F",
    "acceptedValues": [
      "F"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 4",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: F.",
      "steps": [
        "Odsłuchaj wywiad z archeologiem w nagraniu CKE (Zadanie 1).",
        "Odkryta waza nie była wykonana ze złota."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z1-5": {
    "taskId": "mjap-2023-p0-z1-5",
    "officialAnswer": "T",
    "acceptedValues": [
      "T"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 4",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: T.",
      "steps": [
        "Odsłuchaj wywiad z archeologiem w nagraniu CKE (Zadanie 1).",
        "Rozmówca potwierdza swoją obecną pracę w charakterze dziennikarza."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z2-1": {
    "taskId": "mjap-2023-p0-z2-1",
    "officialAnswer": "E",
    "acceptedValues": [
      "E"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 4 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: E.",
      "steps": [
        "W nagraniu zwróć uwagę na główną intencję i słowa kluczowe wypowiedzi (unikanie pułapek typu identyczne słowo 'film').",
        "II.2) Określanie głównej myśli wypowiedzi — wypowiedź dotyczy domu zbudowanego wyłącznie na potrzeby planu filmowego."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z2-2": {
    "taskId": "mjap-2023-p0-z2-2",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 4 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "W nagraniu zwróć uwagę na główną intencję i słowa kluczowe wypowiedzi (unikanie pułapek typu identyczne słowo 'film').",
        "II.4) Określanie kontekstu wypowiedzi — mówca jest przewodnikiem oprowadzającym uczestników wycieczki po domu."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z2-3": {
    "taskId": "mjap-2023-p0-z2-3",
    "officialAnswer": "F",
    "acceptedValues": [
      "F"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 4 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: F.",
      "steps": [
        "W nagraniu zwróć uwagę na główną intencję i słowa kluczowe wypowiedzi (unikanie pułapek typu identyczne słowo 'film').",
        "II.2) Określanie głównej myśli wypowiedzi — rozmówca wyjaśnia sposób powstawania określonego rodzaju domów."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z2-4": {
    "taskId": "mjap-2023-p0-z2-4",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 4 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: D.",
      "steps": [
        "W nagraniu zwróć uwagę na główną intencję i słowa kluczowe wypowiedzi (unikanie pułapek typu identyczne słowo 'film').",
        "II.3) Określanie intencji nadawcy — celem wypowiedzi jest zachęcenie odbiorców do rezerwacji pobytu."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z2-5": {
    "taskId": "mjap-2023-p0-z2-5",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 4 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: A.",
      "steps": [
        "W nagraniu zwróć uwagę na główną intencję i słowa kluczowe wypowiedzi (unikanie pułapek typu identyczne słowo 'film').",
        "II.2) Określanie głównej myśli wypowiedzi — mówca opisuje dom zauważony w drodze do pracy."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z3-1": {
    "taskId": "mjap-2023-p0-z3-1",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 5 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "II.6) Układanie informacji w porządku chronologicznym z nagrania Tekst 1."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z3-2": {
    "taskId": "mjap-2023-p0-z3-2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 5 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: A.",
      "steps": [
        "II.3) Określanie intencji nadawcy w Tekście 2 — ostrzeżenie przed zostawianiem jedzenia w obecności niedźwiedzi."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z3-3": {
    "taskId": "mjap-2023-p0-z3-3",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 5 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "II.5) Wyszukiwanie szczegółowej informacji z Tekstu 3 — prostokątne oprawki najlepiej pasują kobiecie."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z3-4": {
    "taskId": "mjap-2023-p0-z3-4",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 5 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "II.5) Różnica między dwiema kupowanymi parami dotyczy ich rozmiaru."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z3-5": {
    "taskId": "mjap-2023-p0-z3-5",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 5 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: B.",
      "steps": [
        "II.4) Kontekst rozmowy w sklepie z okularami wskazuje na sprzedawcę (shop assistant)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z4-1": {
    "taskId": "mjap-2023-p0-z4-1",
    "officialAnswer": "F",
    "acceptedValues": [
      "F"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 5 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: F.",
      "steps": [
        "Fragment 4.1 opisuje niespełnione marzenie o występie na igrzyskach olimpijskich ('failed to qualify for the Olympics')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z4-2": {
    "taskId": "mjap-2023-p0-z4-2",
    "officialAnswer": "E",
    "acceptedValues": [
      "E"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 5 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: E.",
      "steps": [
        "Fragment 4.2 mówi o niespodziewanej propozycji pracy w Vogue ('To her surprise, he invited her to work for the magazine')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z4-3": {
    "taskId": "mjap-2023-p0-z4-3",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 5 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: A.",
      "steps": [
        "W 4.3 niezadowolenie z braku odpowiedniej sukni ślubnej doprowadziło do założenia własnego butiku ('unable to find a wedding dress that satisfied her... opened her own clothing boutique')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z4-4": {
    "taskId": "mjap-2023-p0-z4-4",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 5 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "W 4.4 projekty Very Wang zdobyły międzynarodową sławę i zainteresowanie mediów na całym świecie ('international attention', 'celebrities from many countries')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z5-1": {
    "taskId": "mjap-2023-p0-z5-1",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 6 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: B.",
      "steps": [
        "Tekst B opisuje, jak lotnisko w Houston rozwiązało problem skarg pasażerów czekających na bagaż."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z5-2": {
    "taskId": "mjap-2023-p0-z5-2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 6 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: A.",
      "steps": [
        "Tekst A podaje porady, jak kupić najtańsze bilety lotnicze ('book your flight on a Sunday... cheapest tickets')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z5-3": {
    "taskId": "mjap-2023-p0-z5-3",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 6 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: D.",
      "steps": [
        "Tekst D recenzuje książkę Lainie Anderson opartą na prawdziwych dziennikach i listach historycznych."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z5-4": {
    "taskId": "mjap-2023-p0-z5-4",
    "officialAnswer": "an art gallery",
    "acceptedValues": [
      "an art gallery",
      "art gallery",
      "a art gallery",
      "the art gallery",
      "gallery",
      "picture gallery",
      "museum",
      "art museum",
      "exhibition",
      "art exhibition",
      "an exhibition",
      "an art exhibition",
      "galery"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 7",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna, komunikatywna i precyzyjna odpowiedź w języku angielskim (maks. 3 wyrazy), spójna z luką.",
      "0 pkt – odpowiedź niezgodna z tekstem, nieprecyzyjna, błędna ortograficznie w wyrazie wysokiej frekwencji lub przekraczająca limit 3 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: an art gallery.",
      "steps": [
        "Odniesienie do Tekstu C: kluczowe jest wskazanie, że na lotnisku w Stambule znajduje się galeria sztuki (an art gallery).",
        "Zgodnie z zasadami CKE (str. 7): akceptowane są m.in. 'an art gallery', 'art gallery', 'gallery', 'picture gallery', '(art) museum', '(art) exhibition'. Limit: maks. 3 wyrazy."
      ],
      "pointsBreakdown": "1 pkt — akceptowane również inne merytorycznie poprawne odpowiedzi spełniające kryteria CKE."
    }
  },
  "mjap-2023-p0-z5-5": {
    "taskId": "mjap-2023-p0-z5-5",
    "officialAnswer": "the airport",
    "acceptedValues": [
      "the airport",
      "istanbul airport",
      "a airport",
      "an airport",
      "airport",
      "the istanbul airport",
      "a istanbul airport",
      "an istanbul airport",
      "the airport itself",
      "this airport",
      "that airport",
      "the same airport",
      "airport in istanbul",
      "airport terminal",
      "terminal",
      "airport area",
      "istambul airport",
      "instanbul airport",
      "airport bins",
      "airport rubbish bins",
      "airport garbage bins",
      "airport's rubbish bins",
      "airport's garbage bins",
      "airport trash cans",
      "the airport's garbage",
      "the airport's rubbish",
      "airport from rubbish",
      "airport from garbage",
      "airport from waste"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 8",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna, komunikatywna i precyzyjna odpowiedź w języku angielskim (maks. 3 wyrazy), spójna z luką.",
      "0 pkt – odpowiedź niezgodna z tekstem, nieprecyzyjna, błędna ortograficznie w wyrazie wysokiej frekwencji lub przekraczająca limit 3 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: the airport.",
      "steps": [
        "Odniesienie do Tekstu C ('thrown away by passengers at Istanbul Airport').",
        "Zgodnie z zasadami CKE (str. 8): odpowiedzi oczekiwane to 'the airport' lub 'Istanbul airport' (akceptowane także m.in. 'airport', 'this/that airport', 'airport terminal', 'airport rubbish bins')."
      ],
      "pointsBreakdown": "1 pkt — akceptowane również inne merytorycznie poprawne odpowiedzi spełniające kryteria CKE."
    }
  },
  "mjap-2023-p0-z5-6": {
    "taskId": "mjap-2023-p0-z5-6",
    "officialAnswer": "a Sunday",
    "acceptedValues": [
      "a sunday",
      "sunday",
      "sundays",
      "any sunday",
      "on a sunday"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 9",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna, komunikatywna i precyzyjna odpowiedź w języku angielskim (maks. 3 wyrazy), spójna z luką.",
      "0 pkt – odpowiedź niezgodna z tekstem, nieprecyzyjna, błędna ortograficznie w wyrazie wysokiej frekwencji lub przekraczająca limit 3 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: a Sunday.",
      "steps": [
        "Odniesienie do Tekstu A ('To get the cheapest tickets, book your flight on a Sunday').",
        "Wymagana pełna poprawność ortograficzna nazwy dnia tygodnia ('a Sunday', 'Sunday', 'Sundays', 'any Sunday', 'on a Sunday')."
      ],
      "pointsBreakdown": "1 pkt — akceptowane również inne merytorycznie poprawne odpowiedzi spełniające kryteria CKE."
    }
  },
  "mjap-2023-p0-z5-7": {
    "taskId": "mjap-2023-p0-z5-7",
    "officialAnswer": "an airplane mechanic",
    "acceptedValues": [
      "an airplane mechanic",
      "airplane mechanic",
      "plane mechanic",
      "a plane mechanic",
      "aircraft mechanic",
      "an aircraft mechanic",
      "aeroplane mechanic",
      "an aeroplane mechanic"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 10",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – poprawna, komunikatywna i precyzyjna odpowiedź w języku angielskim (maks. 3 wyrazy), spójna z luką.",
      "0 pkt – odpowiedź niezgodna z tekstem, nieprecyzyjna, błędna ortograficznie w wyrazie wysokiej frekwencji lub przekraczająca limit 3 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: an airplane mechanic.",
      "steps": [
        "Odniesienie do Tekstu D ('Wally Shiers, an airplane mechanic...').",
        "Zgodnie z zasadami CKE (str. 10): konieczne jest określenie mechanika samolotowego (samo 'a mechanic' jest niewystarczająco precyzyjne). Akceptowane także 'plane/aircraft/aeroplane mechanic'."
      ],
      "pointsBreakdown": "1 pkt — akceptowane również inne merytorycznie poprawne odpowiedzi spełniające kryteria CKE."
    }
  },
  "mjap-2023-p0-z6-1": {
    "taskId": "mjap-2023-p0-z6-1",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 11 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: B.",
      "steps": [
        "Steward powiedział 'Allow me to go with you' i zaprowadził Molly do kabiny Oony ('He led me up to Oona's cabin')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z6-2": {
    "taskId": "mjap-2023-p0-z6-2",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 11 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "Oona zaproponowała Molly zamianę miejsc i ról podczas rejsu, czyli miała dla niej zadanie."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z6-3": {
    "taskId": "mjap-2023-p0-z6-3",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 11 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "Zanim Molly powiedziała 'I’ll do it', Oona poinstruowała ją, co ma mówić osobom pukającym do drzwi ('tell them that you have a terrible sore throat'). Pieniądze przekazała i przebrała się dopiero po zgodzie."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z6-4": {
    "taskId": "mjap-2023-p0-z6-4",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 11 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: B.",
      "steps": [
        "Rose mówi wprost: 'Miss Sheehan has just asked me to look after you'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z6-5": {
    "taskId": "mjap-2023-p0-z6-5",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 11 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: D.",
      "steps": [
        "Głównym wątkiem opowiadania jest nieoczekiwana propozycja zamiany ról złożona Molly przez Oonę."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z7-1": {
    "taskId": "mjap-2023-p0-z7-1",
    "officialAnswer": "D",
    "acceptedValues": [
      "D"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 11 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: D.",
      "steps": [
        "Nieznajomy widzi zmartwioną kobietę i mówi, że chce pomóc — zdanie po luce ('This made the woman feel more comfortable...') odnosi się właśnie do jego zapewnienia."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z7-2": {
    "taskId": "mjap-2023-p0-z7-2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 11 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: A.",
      "steps": [
        "Po zmianie koła ('When he had finished...') kobieta pyta, ile jest winna — pasuje bezpośrednio do odpowiedzi Bryana ('If you really want to pay me back...')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z7-3": {
    "taskId": "mjap-2023-p0-z7-3",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 11 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: B.",
      "steps": [
        "Kobieta wchodzi do kawiarni, widzi młodą kelnerkę ('Inside... a young waitress') — kolejne zdanie ('She had probably spent...') opisuje tę kelnerkę."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z7-4": {
    "taskId": "mjap-2023-p0-z7-4",
    "officialAnswer": "E",
    "acceptedValues": [
      "E"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 11 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: E.",
      "steps": [
        "Po zapłaceniu studolarówką kelnerka poszła po resztę, ale gdy wróciła, kobiety już nie było; została jedynie karteczka na stole."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z8-1": {
    "taskId": "mjap-2023-p0-z8-1",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 12 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "Skoro Y nie ma pojęcia ('I have no idea'), naturalną reakcją X jest propozycja zapytania Jimmy'ego ('Let's ask Jimmy then')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z8-2": {
    "taskId": "mjap-2023-p0-z8-2",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 12 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: A.",
      "steps": [
        "Odpowiedź na gratulacje za dobrze wykonaną pracę to podziękowanie/radość ('I'm glad you liked it'), po czym X dodaje 'The others are impressed, too.'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z8-3": {
    "taskId": "mjap-2023-p0-z8-3",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 12 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "Wyrażenie 'Why don’t you + bezokolicznik' służy do składania propozycji, na którą X odpowiada 'Great. I’ll do that.'."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z9-1": {
    "taskId": "mjap-2023-p0-z9-1",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 12 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "Czasownik 'turn' pasuje do obu kontekstów: 'turn to page 27' (przejdź na stronę 27) oraz 'turn your head' (odwróć/przechyl głowę)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z9-2": {
    "taskId": "mjap-2023-p0-z9-2",
    "officialAnswer": "B",
    "acceptedValues": [
      "B"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 12 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: B.",
      "steps": [
        "Przymiotnik 'poor' tworzy kolokację 'in poor health' (w słabym zdrowiu) oraz oznacza 'biedny' w drugim zdaniu ('too poor to buy...')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z9-3": {
    "taskId": "mjap-2023-p0-z9-3",
    "officialAnswer": "A",
    "acceptedValues": [
      "A"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 12 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: A.",
      "steps": [
        "Przyimek 'in' pasuje do 'let the cat in' (wpuścić kota z ogrodu do środka) oraz 'hand in an essay' (oddać/złożyć wypracowanie)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z9-4": {
    "taskId": "mjap-2023-p0-z9-4",
    "officialAnswer": "C",
    "acceptedValues": [
      "C"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 12 (Wersja A)",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – odpowiedź poprawna.",
      "0 pkt – odpowiedź niepoprawna albo brak odpowiedzi."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: C.",
      "steps": [
        "Słowo 'free' znaczy zarówno 'darmowe bilety' (free tickets), jak i 'czas wolny' (free time)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z10-1": {
    "taskId": "mjap-2023-p0-z10-1",
    "officialAnswer": "to",
    "acceptedValues": [
      "to"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 12–13",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – wyraz poprawny gramatycznie i ortograficznie.",
      "0 pkt – wyraz niepoprawny lub błąd ortograficzny (np. w 10.2 błędem jest 'which'/'they')."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: to.",
      "steps": [
        "Bezokolicznik celu ('to meet' — aby się spotkać)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z10-2": {
    "taskId": "mjap-2023-p0-z10-2",
    "officialAnswer": "who / that",
    "acceptedValues": [
      "who",
      "that"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 12–13",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – wyraz poprawny gramatycznie i ortograficznie.",
      "0 pkt – wyraz niepoprawny lub błąd ortograficzny (np. w 10.2 błędem jest 'which'/'they')."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: who / that.",
      "steps": [
        "Zaimek względny odnoszący się do osób ('diving instructors who/that were hired')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z10-3": {
    "taskId": "mjap-2023-p0-z10-3",
    "officialAnswer": "in",
    "acceptedValues": [
      "in"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 12–13",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – wyraz poprawny gramatycznie i ortograficznie.",
      "0 pkt – wyraz niepoprawny lub błąd ortograficzny (np. w 10.2 błędem jest 'which'/'they')."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: in.",
      "steps": [
        "Stałe połączenie przyimkowe 'be dressed in' (być ubranym w)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z11-1": {
    "taskId": "mjap-2023-p0-z11-1",
    "officialAnswer": "May/Can/Could/Might I use",
    "acceptedValues": [
      "may i use",
      "can i use",
      "could i use",
      "might i use"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 13",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – fragment całkowicie poprawny gramatycznie i ortograficznie (maks. 3 wyrazy).",
      "0 pkt – błąd gramatyczny/ortograficzny lub przekroczony limit 3 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: May/Can/Could/Might I use.",
      "steps": [
        "Prośba o pozwolenie na użycie przedmiotu: May/Can/Could/Might I use (uwaga CKE: wyraz 'borrow' zamiast 'use' oraz mała litera 'i' są błędne)."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z11-2": {
    "taskId": "mjap-2023-p0-z11-2",
    "officialAnswer": "have never seen / never have seen / haven't ever seen / never saw",
    "acceptedValues": [
      "have never seen",
      "never have seen",
      "haven't ever seen",
      "have not ever seen",
      "never saw"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 13",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – fragment całkowicie poprawny gramatycznie i ortograficznie (maks. 3 wyrazy).",
      "0 pkt – błąd gramatyczny/ortograficzny lub przekroczony limit 3 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: have never seen / never have seen / haven't ever seen / never saw.",
      "steps": [
        "Doświadczenie życiowe z określeniem 'in my life' wymaga czasu Present Perfect ('have never seen' / 'haven't ever seen') lub formy 'never saw' uznawanej przez CKE."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z11-3": {
    "taskId": "mjap-2023-p0-z11-3",
    "officialAnswer": "so much noise / that much noise / this much noise",
    "acceptedValues": [
      "so much noise",
      "that much noise",
      "this much noise"
    ],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 13",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "1 pkt – fragment całkowicie poprawny gramatycznie i ortograficznie (maks. 3 wyrazy).",
      "0 pkt – błąd gramatyczny/ortograficzny lub przekroczony limit 3 wyrazów."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Oficjalna odpowiedź CKE: so much noise / that much noise / this much noise.",
      "steps": [
        "Rzeczownik 'noise' jest w tym kontekście niepoliczalny — 'tak dużo' tłumaczymy jako 'so/that/this much noise' (nie 'too much' ani 'so many noises')."
      ],
      "pointsBreakdown": "1 pkt za poprawną odpowiedź zgodną z zasadami oceniania CKE."
    }
  },
  "mjap-2023-p0-z12": {
    "taskId": "mjap-2023-p0-z12",
    "officialAnswer": "Wypowiedź otwarta (0–12 pkt): Treść 0–5, Spójność i logika 0–2, Zakres środków 0–3, Poprawność środków 0–2.",
    "acceptedValues": [],
    "sourceType": "official_cke",
    "sourceLabel": "Zasady oceniania CKE MJAP-P0-100 (5 maja 2023), str. 15–30",
    "scoringUrl": "https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf",
    "criteria": [
      "Treść (0–5 pkt): ocena, do ilu z 4 podpunktów zdający się odniósł i ile rozwinął szczegółowo (zob. tabela CKE str. 16).",
      "Spójność i logika (0–2 pkt): płynne połączenie z podanym początkiem i powiązania wewnątrz tekstu.",
      "Zakres środków językowych (0–3 pkt): zróżnicowane słownictwo i struktury gramatyczne na poziomie B1 lub wyższym.",
      "Poprawność środków językowych (0–2 pkt): błędy gramatyczne, leksykalne i ortograficzne oraz ich wpływ na komunikatywność.",
      "Uwaga: praca do 60 wyrazów oceniana jest wyłącznie w kryterium treści (0 pkt za pozostałe kryteria)."
    ],
    "explanation": {
      "verificationStatus": "editorial_verified",
      "summary": "Zadanie otwarte z wypowiedzi pisemnej (0–12 pkt). Poniżej wskazówki konstrukcyjne MaturaHub oparte na zasadach oceniania CKE.",
      "steps": [
        "Akapit 1 (powody udziału): podaj konkretny powód/cel ze spójnikiem przyczynowym, np. 'I decided to take part in it because photography has been my passion since childhood and I wanted to test my skills.'",
        "Akapit 2 (opis zwycięskiego zdjęcia): opisz wprost, co znajduje się na zdjęciu konkursowym (obiekty, tło, pora dnia), np. 'My winning photo shows an old wooden pier on a foggy lake at sunrise.'",
        "Akapit 3 (przebieg wręczania nagród): użyj czasu przeszłego i opisz co najmniej jedną czynność z ceremonii, np. 'During the award ceremony at the city hall, the mayor gave a short speech, handed me a brand-new camera and everybody clapped.'",
        "Akapit 4 (zachęta + forma pomocy): zrealizuj oba człony — zachęć kolegę ('You should definitely enter next year’s competition') i konkretnie napisz, jak mu pomożesz ('I can lend you my camera and teach you how to edit photos'). Zakończ pozdrowieniem i podpisem XYZ."
      ],
      "pointsBreakdown": "Zadanie otwarte (0–12 pkt) — samodzielna ocena na podstawie czterech kryteriów CKE."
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
