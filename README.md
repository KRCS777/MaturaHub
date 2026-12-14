# MaturaHub — Interaktywna platforma do przygotowania do matury

Minimalistyczna polska platforma edukacyjna w stylu *Modern Editorial* z obsługą trybu jasnego i ciemnego (Dark Mode), oficjalną bazą arkuszy CKE oraz interaktywnym rozwiązywaniem zadań online.

## Główne funkcjonalności

- **Tryb jasny i tryb ciemny (`scripts/data/theme.js` + `styles/tokens.css`):** pełny Dark Mode z grafitowym tłem, przełącznikiem w prawym górnym rogu nawigacji, zapisem w `localStorage`, uwzględnieniem preferencji systemowych oraz natychmiastową inicjalizacją w `<head>` bez migania motywu.
- **Rozwiązywanie arkuszy online (`scripts/pages/examPage.js`):**
  - Po wybraniu arkusza dwie opcje: **A. Otwórz oryginalny arkusz PDF CKE** lub **B. Rozwiązuj online**.
  - **Tryb nauki:** natychmiastowe sprawdzanie odpowiedzi przy zadaniu, dostęp do oficjalnych odpowiedzi, kryteriów oceniania CKE, wyjaśnień krok po kroku oraz samooceny zadań otwartych.
  - **Tryb egzaminacyjny:** zegar odliczający czas z automatycznym zakończeniem po upływie limitu, brak podpowiedzi podczas rozwiązywania, automatyczny zapis w `localStorage` i podsumowanie po zakończeniu.
- **Odtwarzanie zadań z PDF (`scripts/data/tasks.js`):** obsługa zadań jednokrotnego wyboru, wielokrotnego wyboru, Prawda/Fałsz, liczbowych, tekstowych i otwartych (z ilustracjami SVG, tabelami, numerem strony PDF i opcjonalnym wczytaniem własnego PDF obok zadania) oraz ręczne dodawanie zadań.
- **System odpowiedzi i sprawdzania CKE (`scripts/data/answerKeys.js`):** 11 zweryfikowanych zadań z oficjalnego arkusza CKE Matematyka 2025 (`MMAP-P0-100-A-2505`), rozróżnianie statusów weryfikacji (CKE / redakcja / AI nieweryfikowane) i ewaluator odpowiedzi z ochroną przed automatycznym punktowaniem zadań otwartych.
- **Podsumowanie i statystyki (`scripts/data/examResults.js`):** punkty, procent, liczba poprawnych, błędnych i wymagających oceny, lista zadań do powtórki oraz pełny przegląd odpowiedzi z możliwością ręcznej oceny zadań otwartych.

## Struktura danych (gotowa pod Supabase)

```text
scripts/data/
├── examSheets.js   # Arkusze CKE i ręczne dodawanie rekordów
├── tasks.js        # Zadania powiązane z arkuszami (sheetId + taskNumber)
├── answerKeys.js   # Oficjalne klucze, kryteria oceniania, wyjaśnienia i ewaluator
├── examResults.js  # Sesje rozwiązywania i historia wyników
├── solutions.js    # Agregator widokowy odpowiedzi
├── subjects.js     # 10 przedmiotów maturalnych
├── theme.js        # Zarządzanie motywem Light/Dark
└── icons.js        # Minimalistyczne ikony UI
```

## Uruchomienie lokalne

```powershell
python server.py
```

Następnie otwórz adres `http://127.0.0.1:8000`.
