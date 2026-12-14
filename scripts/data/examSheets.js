/* ==========================================================================
   MaturaHub — Oficjalna baza arkuszy maturalnych CKE
   Wszystkie predefiniowane rekordy pochodzą bezpośrednio ze zweryfikowanych
   publikacji Centralnej Komisji Egzaminacyjnej (cke.gov.pl / egzaminy.gov.pl).
   Zawiera również obsługę ręcznego dodawania i weryfikacji rekordów lokalnie.
   ========================================================================== */

(function (global) {
  'use strict';

  const STORAGE_KEY = 'maturahub_custom_sheets_v1';

  const OFFICIAL_SOURCES = {
    egzaminy: 'https://egzaminy.gov.pl/egzamin-maturalny/materialy-egzaminacyjne',
    ckeMain: 'https://cke.gov.pl/egzamin-maturalny/',
    ckeF2023_2026: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/arkusze/2026-2/',
    ckeF2023_2025: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/arkusze/2025-2/',
    ckeF2023_2024: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/arkusze/2024-2/',
    ckeF2023_2023: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/arkusze/2023-2/',
    ckeF2023_probna_2026_03:
      'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/materialy-dodatkowe/probny-egzamin-maturalny-marzec-2026/',
    ckeF2023_diag_2024_12:
      'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/materialy-dodatkowe/arkusze-diagnostyczne-grudzien-2024/',
    ckeF2023_diag_2023_12:
      'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/materialy-dodatkowe/arkusze-diagnostyczne-grudzien-2023/',
    ckeF2023_diag_2022_12:
      'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/materialy-dodatkowe/10384-2/',
    ckeF2023_diag_2022_09:
      'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/materialy-dodatkowe/arkusze-diagnostyczne-wrzesien-2022/',
    ckeF2023_pokaz_2022_03:
      'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/materialy-dodatkowe/arkusze-pokazowe-marzec-2022/',
    ckeF2015_2024: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2015/2024-2-2/',
    ckeF2015_2023: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2015/arkusze/2023-2/',
    ckeF2015_2022: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2015/arkusze/2022-2/',
    ckeF2015_2021: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2015/arkusze/2021-2/',
    ckeF2015_2020: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2015/arkusze/2020-2/',
    ckeF2015_2019: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2015/arkusze/2019-2/',
    ckeF2015_2018: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2015/arkusze/2018-2/',
    ckeF2015_2017: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2015/arkusze/2017-2/',
    ckeF2015_2016: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2015/arkusze/2016-2/',
    ckeF2015_2015: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2015/arkusze/2015-2/',
    ckeF2015_probna_2021:
      'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2015/materialy-dodatkowe/probny-egzamin-maturalny-2021/',
    ckeF2015_probna_2020:
      'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2015/materialy-dodatkowe/probny-egzamin-maturalny-2020/',
    ckeF2015_probna_2015:
      'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2015/materialy-dodatkowe/probny-egzamin/matematyka-poziom-podstawowy-i-rozszerzony/',
    ckeF2015_przykl_2015:
      'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2015/materialy-dodatkowe/przykladowe-arkusze/matematyka-poziom-podstawowy-i-rozszerzony/'
  };

  /**
   * Pomocnicza fabryka rekordów arkuszy dla dowolnego przedmiotu.
   * Ułatwia bezpieczne dodawanie kolejnych przedmiotów (angielski, biologia, chemia itd.)
   * bez powielania powtarzalnych pól metadanych.
   */
  function createSubjectSheets(subjectSlug, subjectName, entries) {
    return entries.map(function (entry) {
      const sheet = {
        id: entry.id,
        code: entry.code,
        subjectSlug: subjectSlug,
        subjectName: subjectName,
        year: entry.year,
        formula: entry.formula,
        level: entry.level,
        session: entry.session,
        materialType: entry.materialType,
        pdfUrl: entry.pdfUrl,
        scoringUrl: entry.scoringUrl || null,
        sourceName: entry.sourceName || 'CKE (Formuła ' + entry.formula + ')',
        sourceUrl: entry.sourceUrl,
        verificationStatus: entry.verificationStatus || 'zweryfikowany',
        verifiedAt: entry.verifiedAt || '2026-12-13'
      };
      if (typeof entry.durationMinutes === 'number') {
        sheet.durationMinutes = entry.durationMinutes;
      }
      if (typeof entry.maxPoints === 'number') {
        sheet.maxPoints = entry.maxPoints;
      }
      if (entry.audioUrl) {
        sheet.audioUrl = entry.audioUrl;
      }
      return sheet;
    });
  }

  const SESSION_SORT_ORDER = {
    maj: 0,
    czerwiec: 1,
    sierpien: 2,
    probna: 3
  };

  function compareSheets(a, b, sortOrder) {
    const yearDiff = sortOrder === 'asc' ? a.year - b.year : b.year - a.year;
    if (yearDiff !== 0) return yearDiff;

    const sessA =
      Object.prototype.hasOwnProperty.call(SESSION_SORT_ORDER, a.session)
        ? SESSION_SORT_ORDER[a.session]
        : 9;
    const sessB =
      Object.prototype.hasOwnProperty.call(SESSION_SORT_ORDER, b.session)
        ? SESSION_SORT_ORDER[b.session]
        : 9;
    if (sessA !== sessB) return sessA - sessB;

    if (String(a.formula) !== String(b.formula)) {
      return String(b.formula).localeCompare(String(a.formula));
    }

    if (a.level !== b.level) {
      return a.level === 'podstawowy' ? -1 : 1;
    }

    const subjDiff = String(a.subjectName || '').localeCompare(String(b.subjectName || ''), 'pl');
    if (subjDiff !== 0) return subjDiff;

    return String(a.code || '').localeCompare(String(b.code || ''), 'pl');
  }

  const BASE_VERIFIED_CKE_SHEETS = [
    /* --- MATEMATYKA · FORMUŁA 2023 --- */
    {
      id: 'mat-2025-f2023-podst-maj-a',
      code: 'MMAP-P0-100-A-2505',
      subjectSlug: 'matematyka',
      subjectName: 'Matematyka',
      year: 2025,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 180,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/Matematyka/poziom_podstawowy/MMAP-P0-100-A-2505-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2025,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },
    {
      id: 'mat-2025-f2023-podst-maj-b',
      code: 'MMAP-P0-100-B-2505',
      subjectSlug: 'matematyka',
      subjectName: 'Matematyka',
      year: 2025,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja B)',
      durationMinutes: 180,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/Matematyka/poziom_podstawowy/MMAP-P0-100-B-2505-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-P0-100-2505-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2025,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },
    {
      id: 'mat-2025-f2023-rozsz-maj',
      code: 'MMAP-R0-100-A-2505',
      subjectSlug: 'matematyka',
      subjectName: 'Matematyka',
      year: 2025,
      formula: '2023',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      durationMinutes: 180,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/Matematyka/poziom_rozszerzony/MMAP-R0-100-A-2505-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MMAP-R0-100-2505-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2025,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },
    {
      id: 'mat-2024-f2023-podst-maj-a',
      code: 'MMAP-P0-100-A-2405',
      subjectSlug: 'matematyka',
      subjectName: 'Matematyka',
      year: 2024,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 180,
      maxPoints: 46,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-A-2405-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2024,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },
    {
      id: 'mat-2024-f2023-rozsz-maj',
      code: 'MMAP-R0-100-A-2405',
      subjectSlug: 'matematyka',
      subjectName: 'Matematyka',
      year: 2024,
      formula: '2023',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      durationMinutes: 180,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-A-2405-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-2405-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2024,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },
    {
      id: 'mat-2023-f2023-podst-maj',
      code: 'MMAP-P0-100-2305',
      subjectSlug: 'matematyka',
      subjectName: 'Matematyka',
      year: 2023,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 180,
      maxPoints: 46,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/MMAP-P0-100-2305-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2023,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },
    {
      id: 'mat-2023-f2023-rozsz-maj',
      code: 'MMAP-R0-100-2305',
      subjectSlug: 'matematyka',
      subjectName: 'Matematyka',
      year: 2023,
      formula: '2023',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      durationMinutes: 180,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/MMAP-R0-100-2305.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/MMAP-R0-100-2305-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2023,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },

    /* --- MATEMATYKA · FORMUŁA 2015 --- */
    {
      id: 'mat-2024-f2015-podst-maj',
      code: 'EMAP-P0-100-A-2405',
      subjectSlug: 'matematyka',
      subjectName: 'Matematyka',
      year: 2024,
      formula: '2015',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 170,
      maxPoints: 46,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/EMAP-P0-100-A-2405-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/EMAP-P0-100-2405-zasady.pdf',
      sourceName: 'CKE (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2024,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },
    {
      id: 'mat-2024-f2015-rozsz-maj',
      code: 'EMAP-R0-100-A-2405',
      subjectSlug: 'matematyka',
      subjectName: 'Matematyka',
      year: 2024,
      formula: '2015',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/EMAP-R0-100-A-2405-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2024/Matematyka/poziom_rozszerzony/EMAP-R0-100-2405%20zasady.pdf',
      sourceName: 'CKE (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2024,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },
    {
      id: 'mat-2023-f2015-podst-maj',
      code: 'EMAP-P0-100-2305',
      subjectSlug: 'matematyka',
      subjectName: 'Matematyka',
      year: 2023,
      formula: '2015',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 170,
      maxPoints: 46,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/EMAP-P0-100-2305.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2023/Matematyka/poziom_podstawowy/EMAP-P0-100-2305-zasady.pdf',
      sourceName: 'CKE (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2023,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },
    {
      id: 'mat-2023-f2015-rozsz-maj',
      code: 'EMAP-R0-100-2305',
      subjectSlug: 'matematyka',
      subjectName: 'Matematyka',
      year: 2023,
      formula: '2015',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/EMAP-R0-100-2305.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2023/Matematyka/poziom_rozszerzony/EMAP-R0-100-2305-zasady.pdf',
      sourceName: 'CKE (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2023,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },

    /* --- JĘZYK POLSKI · FORMUŁA 2023 --- */
    {
      id: 'pol-2026-f2023-podst-maj-cz1',
      code: 'MPOP-P1-100-A-2605',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2026,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz 1 — Testy',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Jezyk_polski/poziom_podstawowy/MPOP-P1-100-A-2605-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Jezyk_polski/poziom_podstawowy/MPOP-P1-100-2605-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2026,
      durationMinutes: 240,
      maxPoints: 25,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-14'
    },
    {
      id: 'pol-2026-f2023-podst-maj-cz2',
      code: 'MPOP-P2-100-A-2605',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2026,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz 2 — Wypracowanie',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Jezyk_polski/poziom_podstawowy/MPOP-P2-100-A-2605-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Jezyk_polski/poziom_podstawowy/MPOP-P2-100-2605-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2026,
      durationMinutes: 240,
      maxPoints: 35,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-14'
    },
    {
      id: 'pol-2025-f2023-podst-maj-cz1',
      code: 'MPOP-P1-100-A-2505',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2025,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz 1 — Testy',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/Jezyk_polski/poziom_podstawowy/MPOP-P1-100-A-2505-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MPOP-P1-100-2505-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2025,
      durationMinutes: 240,
      maxPoints: 25,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-14'
    },
    {
      id: 'pol-2025-f2023-podst-maj-cz2',
      code: 'MPOP-P2-100-A-2505',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2025,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz 2 — Wypracowanie',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/Jezyk_polski/poziom_podstawowy/MPOP-P2-100-A-2505-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MPOP-P2-100-2505-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2025,
      durationMinutes: 240,
      maxPoints: 35,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-14'
    },
    {
      id: 'pol-2025-f2023-rozsz-maj',
      code: 'MPOP-R0-100-A-2505',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2025,
      formula: '2023',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/Jezyk_polski/poziom_rozszerzony/MPOP-R0-100-A-2505-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MPOP-R0-100-2505-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2025,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },
    {
      id: 'pol-2024-f2023-podst-maj-cz1',
      code: 'MPOP-P1-100-A-2405',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2024,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz 1 — Testy',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_polski/poziom_podstawowy/MPOP-P1-100-A-2405-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_polski/poziom_podstawowy/MPOP-P1-100-2405-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2024,
      durationMinutes: 240,
      maxPoints: 25,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-14'
    },
    {
      id: 'pol-2024-f2023-podst-maj-cz2',
      code: 'MPOP-P2-100-A-2405',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2024,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz 2 — Wypracowanie',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_polski/poziom_podstawowy/MPOP-P2-100-A-2405-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_polski/poziom_podstawowy/MPOP-P2-100-2405-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2024,
      durationMinutes: 240,
      maxPoints: 35,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-14'
    },
    {
      id: 'pol-2024-f2023-rozsz-maj',
      code: 'MPOP-R0-100-A-2405',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2024,
      formula: '2023',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_polski/poziom_rozszerzony/MPOP-R0-100-A-2405-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_polski/poziom_rozszerzony/MPOP-R0-100-2405-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2024,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },
    {
      id: 'pol-2023-f2023-podst-maj-cz1',
      code: 'MPOP-P1-100-2305',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2023,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz 1 — Test',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_polski/poziom_podstawowy/MPOP-P1-100-2305.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_polski/poziom_podstawowy/MPOP-P1-100-2305-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2023,
      durationMinutes: 240,
      maxPoints: 25,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-14'
    },
    {
      id: 'pol-2023-f2023-podst-maj-cz2',
      code: 'MPOP-P2-100-2305',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2023,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz 2 — Wypracowanie',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_polski/poziom_podstawowy/MPOP-P2-100-2305.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_polski/poziom_podstawowy/MPOP-P2-100-2305-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2023,
      durationMinutes: 240,
      maxPoints: 35,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-14'
    },
    {
      id: 'pol-2023-f2023-rozsz-maj',
      code: 'MPOP-R0-100-2305',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2023,
      formula: '2023',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_polski/poziom_rozszerzony/MPOP-R0-100-2305.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_polski/poziom_rozszerzony/MPOP-R0-100-2305-zasady.pdf',
      sourceName: 'CKE (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2023,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },

    /* --- JĘZYK POLSKI · FORMUŁA 2015 --- */
    {
      id: 'pol-2024-f2015-podst-maj-cz1',
      code: 'EPOP-P1-100-A-2405',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2024,
      formula: '2015',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz 1 — Test',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2024/Jezyk_polski/poziom_podstawowy/EPOP-P1-100-A-2405-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2024/Jezyk_polski/poziom_podstawowy/EPOP-P1-P2-100-2405-zasady.pdf',
      sourceName: 'CKE (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2024,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },
    {
      id: 'pol-2024-f2015-podst-maj-cz2',
      code: 'EPOP-P2-100-A-2405',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2024,
      formula: '2015',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz 2 — Wypracowanie',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2024/Jezyk_polski/poziom_podstawowy/EPOP-P2-100-A-2405-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2024/Jezyk_polski/poziom_podstawowy/EPOP-P1-P2-100-2405-zasady.pdf',
      sourceName: 'CKE (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2024,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },
    {
      id: 'pol-2024-f2015-rozsz-maj',
      code: 'EPOP-R0-100-A-2405',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2024,
      formula: '2015',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2024/Jezyk_polski/poziom_rozszerzony/EPOP-R0-100-A-2405-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2024/Jezyk_polski/poziom_rozszerzony/EPOP-R0-100-2405-zasady.pdf',
      sourceName: 'CKE (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2024,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },
    {
      id: 'pol-2023-f2015-podst-maj-cz1',
      code: 'EPOP-P1-100-2305',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2023,
      formula: '2015',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz 1 — Test',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2023/Jezyk_polski/poziom_podstawowy/EPOP-P1-100-2305.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2023/Jezyk_polski/poziom_podstawowy/EPOP-P1_P2-100-2305-zasady.pdf',
      sourceName: 'CKE (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2023,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },
    {
      id: 'pol-2023-f2015-podst-maj-cz2',
      code: 'EPOP-P2-100-2305',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2023,
      formula: '2015',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz 2 — Wypracowanie',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2023/Jezyk_polski/poziom_podstawowy/EPOP-P2-100-2305.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2023/Jezyk_polski/poziom_podstawowy/EPOP-P1_P2-100-2305-zasady.pdf',
      sourceName: 'CKE (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2023,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    },
    {
      id: 'pol-2023-f2015-rozsz-maj',
      code: 'EPOP-R0-100-2305',
      subjectSlug: 'jezyk-polski',
      subjectName: 'Język polski',
      year: 2023,
      formula: '2015',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2023/Jezyk_polski/poziom_rozszerzony/EPOP-R0-100-2305.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2023/Jezyk_polski/poziom_rozszerzony/EPOP-R0-100-2305-zasady.pdf',
      sourceName: 'CKE (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2023,
      verificationStatus: 'zweryfikowany',
      verifiedAt: '2026-12-13'
    }
  ];

  /* --- ROZSZERZONA BAZA MATEMATYKI (2015–2026) --- */
  const MATEMATYKA_ADDITIONAL_SHEETS = createSubjectSheets('matematyka', 'Matematyka', [
    /* Formuła 2023 — 2026 */
    {
      id: 'mat-2026-f2023-podst-maj-a',
      code: 'MMAP-P0-100-A-2605',
      year: 2026,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 180,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-A-2605-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2026
    },
    {
      id: 'mat-2026-f2023-podst-maj-b',
      code: 'MMAP-P0-100-B-2605',
      year: 2026,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja B)',
      durationMinutes: 180,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-B-2605-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_podstawowy/MMAP-P0-100-2605-zasady.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2026
    },
    {
      id: 'mat-2026-f2023-rozsz-maj',
      code: 'MMAP-R0-100-A-2605',
      year: 2026,
      formula: '2023',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      durationMinutes: 180,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_rozszerzony/MMAP-R0-100-A-2605-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Matematyka/poziom_rozszerzony/MMAP-R0-100-2605-zasady.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2026
    },
    {
      id: 'mat-2026-f2023-podst-probna-03',
      code: 'MMAP-P0-100-A-2601',
      year: 2026,
      formula: '2023',
      level: 'podstawowy',
      session: 'probna',
      materialType: 'Próbny egzamin maturalny (marzec 2026)',
      durationMinutes: 180,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-A-2601-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/probny_egzamin/2026_marzec/Matematyka/MMAP-P0-100-2601-zasady.pdf',
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_probna_2026_03
    },

    /* Formuła 2023 — 2024 (wersja B + test diagnostyczny) */
    {
      id: 'mat-2024-f2023-podst-maj-b',
      code: 'MMAP-P0-100-B-2405',
      year: 2024,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja B)',
      durationMinutes: 180,
      maxPoints: 46,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-B-2405-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-2405-zasady.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2024
    },
    {
      id: 'mat-2024-f2023-podst-probna-12',
      code: 'MMAP-P0-100-A-2412',
      year: 2024,
      formula: '2023',
      level: 'podstawowy',
      session: 'probna',
      materialType: 'Test diagnostyczny (grudzień 2024)',
      durationMinutes: 180,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Probny/2024/Matematyka/poziom_podstawowy/MMAP-P0-100-A-2412-arkusz.pdf',
      scoringUrl: null,
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_diag_2024_12
    },
    {
      id: 'mat-2024-f2023-rozsz-probna-12',
      code: 'MMAP-R0-100-A-2412',
      year: 2024,
      formula: '2023',
      level: 'rozszerzony',
      session: 'probna',
      materialType: 'Test diagnostyczny (grudzień 2024)',
      durationMinutes: 180,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Probny/2024/Matematyka/poziom_rozszerzony/MMAP-R0-100-A-2412-arkusz.pdf',
      scoringUrl: null,
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_diag_2024_12
    },

    /* Formuła 2023 — 2023 (test diagnostyczny) */
    {
      id: 'mat-2023-f2023-podst-probna-12',
      code: 'MMAP-P0-100-A-2312',
      year: 2023,
      formula: '2023',
      level: 'podstawowy',
      session: 'probna',
      materialType: 'Test diagnostyczny (grudzień 2023)',
      durationMinutes: 180,
      maxPoints: 46,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/diagnostyczne_12_23/matematyka/MMAP-P0-100-A-2312-arkusz.pdf',
      scoringUrl: null,
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_diag_2023_12
    },

    /* Formuła 2023 — 2022 (pokazowe i diagnostyczne przed pierwszą maturą 2023) */
    {
      id: 'mat-2022-f2023-podst-probna-12',
      code: 'MMAP-P0-100-2212',
      year: 2022,
      formula: '2023',
      level: 'podstawowy',
      session: 'probna',
      materialType: 'Test diagnostyczny (grudzień 2022)',
      durationMinutes: 180,
      maxPoints: 46,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/diagnostyczne_12/matematyka/MMAP-P0-100-2212.pdf',
      scoringUrl: null,
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_diag_2022_12
    },
    {
      id: 'mat-2022-f2023-rozsz-probna-12',
      code: 'MMAP-R0-100-2212',
      year: 2022,
      formula: '2023',
      level: 'rozszerzony',
      session: 'probna',
      materialType: 'Test diagnostyczny (grudzień 2022)',
      durationMinutes: 180,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/diagnostyczne_12/matematyka/MMAP-R0-100-2212.pdf',
      scoringUrl: null,
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_diag_2022_12
    },
    {
      id: 'mat-2022-f2023-podst-probna-09',
      code: 'MMAP-P0-100-2209',
      year: 2022,
      formula: '2023',
      level: 'podstawowy',
      session: 'probna',
      materialType: 'Test diagnostyczny (wrzesień 2022)',
      durationMinutes: 180,
      maxPoints: 46,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/diagnostyczne/matematyka/MMAP-P0-100-2209.pdf',
      scoringUrl: null,
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_diag_2022_09
    },
    {
      id: 'mat-2022-f2023-podst-probna-03',
      code: 'MMAP-P0-100-2203',
      year: 2022,
      formula: '2023',
      level: 'podstawowy',
      session: 'probna',
      materialType: 'Arkusz pokazowy CKE (marzec 2022)',
      durationMinutes: 180,
      maxPoints: 46,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/pokazowe/Matematyka_PP/MMAP-P0-100-2203.pdf',
      scoringUrl: null,
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_pokaz_2022_03
    },
    {
      id: 'mat-2022-f2023-rozsz-probna-03',
      code: 'MMAP-R0-100-2203',
      year: 2022,
      formula: '2023',
      level: 'rozszerzony',
      session: 'probna',
      materialType: 'Arkusz pokazowy CKE (marzec 2022)',
      durationMinutes: 180,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/materialy_dodatkowe/pokazowe/Matematyka_PR/MMAP-R0-100-2203.pdf',
      scoringUrl: null,
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2023)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_pokaz_2022_03
    },

    /* Formuła 2015 — 2024 (wersja B) */
    {
      id: 'mat-2024-f2015-podst-maj-b',
      code: 'EMAP-P0-100-B-2405',
      year: 2024,
      formula: '2015',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja B)',
      durationMinutes: 170,
      maxPoints: 46,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/EMAP-P0-100-B-2405-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2024/Matematyka/poziom_podstawowy/EMAP-P0-100-2405-zasady.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2024
    },

    /* Formuła 2015 — 2022 */
    {
      id: 'mat-2022-f2015-podst-maj',
      code: 'EMAP-P0-100-2205',
      year: 2022,
      formula: '2015',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 170,
      maxPoints: 45,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2022/Matematyka/poziom_podstawowy/EMAP-P0-100-2205.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2022/Zasady_oceniania/EMAP-P0-100-2205-zasady.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2022
    },
    {
      id: 'mat-2022-f2015-rozsz-maj',
      code: 'EMAP-R0-100-2205',
      year: 2022,
      formula: '2015',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      durationMinutes: 180,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2022/Matematyka/poziom_rozszerzony/EMAP-R0-100-2205.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2022/Zasady_oceniania/EMAP-R0-100-2205-zasady.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2022
    },

    /* Formuła 2015 — 2021 (maj + próbna marzec) */
    {
      id: 'mat-2021-f2015-podst-maj',
      code: 'EMAP-P0-100-2105',
      year: 2021,
      formula: '2015',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 170,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2021/Matematyka/poziom_podstawowy/EMAP-P0-100-2105.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2021/Zasady_Oceniania/EMAP-P0-100-2105-zasady.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2021
    },
    {
      id: 'mat-2021-f2015-rozsz-maj',
      code: 'EMAP-R0-100-2105',
      year: 2021,
      formula: '2015',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      durationMinutes: 180,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2021/Matematyka/poziom_rozszerzony/EMAP-R0-100-2105.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2021/Zasady_Oceniania/EMAP-R0-100-2105-zasady.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2021
    },
    {
      id: 'mat-2021-f2015-podst-probna-03',
      code: 'EMAP-P0-100-2103',
      year: 2021,
      formula: '2015',
      level: 'podstawowy',
      session: 'probna',
      materialType: 'Test diagnostyczny (marzec 2021)',
      durationMinutes: 170,
      maxPoints: 45,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Probny/2021/EMAP-P0-100-2103.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Probny/2021/EMAP-P0-100-2103-zasady.pdf',
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_probna_2021
    },
    {
      id: 'mat-2021-f2015-rozsz-probna-03',
      code: 'EMAP-R0-100-2103',
      year: 2021,
      formula: '2015',
      level: 'rozszerzony',
      session: 'probna',
      materialType: 'Test diagnostyczny (marzec 2021)',
      durationMinutes: 180,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Probny/2021/EMAP-R0-100-2103.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Probny/2021/EMAP-R0-100-2103-zasady.pdf',
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_probna_2021
    },

    /* Formuła 2015 — 2020 (termin główny przesunięty na czerwiec + próbna kwiecień) */
    {
      id: 'mat-2020-f2015-podst-maj',
      code: 'MMA-P1_1P-202',
      year: 2020,
      formula: '2015',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (termin główny, czerwiec 2020)',
      durationMinutes: 170,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2020/formula_od_2015/matematyka/MMA-P1_1P-202.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2020/formula_od_2015/Zasady_oceniania/MMA-PP-202_zasady.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2020
    },
    {
      id: 'mat-2020-f2015-rozsz-maj',
      code: 'MMA-R1_1P-202',
      year: 2020,
      formula: '2015',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (termin główny, czerwiec 2020)',
      durationMinutes: 180,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2020/formula_od_2015/matematyka/MMA-R1_1P-202.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2020/formula_od_2015/Zasady_oceniania/MMA-PR-202_zasady.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2020
    },
    {
      id: 'mat-2020-f2015-podst-probna-04',
      code: 'MMA-P1_1P (próbna 2020)',
      year: 2020,
      formula: '2015',
      level: 'podstawowy',
      session: 'probna',
      materialType: 'Próbny egzamin maturalny (kwiecień 2020)',
      durationMinutes: 170,
      pdfUrl: 'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Probny/2020/MMA-P1_1P.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Probny/2020/MMA-P1_1P-zasady.pdf',
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_probna_2020
    },
    {
      id: 'mat-2020-f2015-rozsz-probna-04',
      code: 'MMA-R1_1P (próbna 2020)',
      year: 2020,
      formula: '2015',
      level: 'rozszerzony',
      session: 'probna',
      materialType: 'Próbny egzamin maturalny (kwiecień 2020)',
      durationMinutes: 180,
      pdfUrl: 'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Probny/2020/MMA-R1_1P.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Probny/2020/MMA-R1-1P-zasady.pdf',
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_probna_2020
    },

    /* Formuła 2015 — 2019..2015 (termin główny) */
    {
      id: 'mat-2019-f2015-podst-maj',
      code: 'MMA-P1_1P-192',
      year: 2019,
      formula: '2015',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 170,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2019/formula_od_2015/matematyka/MMA-P1_1P-192.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2019/formula_od_2015/Zasady_oceniania/MMA-P1_1P-192_model.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2019
    },
    {
      id: 'mat-2019-f2015-rozsz-maj',
      code: 'MMA-R1_1P-192',
      year: 2019,
      formula: '2015',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      durationMinutes: 180,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2019/formula_od_2015/matematyka/MMA-R1_1P-192.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2019/formula_od_2015/Zasady_oceniania/MMA-R1_1P-192_model.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2019
    },
    {
      id: 'mat-2018-f2015-podst-maj',
      code: 'MMA-P1_1P-182',
      year: 2018,
      formula: '2015',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 170,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2018/formula_od_2015/matematyka/MMA-P1_1P-182.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2018/formula_od_2015/Zasady_oceniania/MMA-P1_1P-182_zasady_oceniania.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2018
    },
    {
      id: 'mat-2018-f2015-rozsz-maj',
      code: 'MMA-R1_1P-182',
      year: 2018,
      formula: '2015',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      durationMinutes: 180,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2018/formula_od_2015/matematyka/MMA-R1_1P-182.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2018/formula_od_2015/Zasady_oceniania/MMA-R1_1P-182_zasady_oceniania.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2018
    },
    {
      id: 'mat-2017-f2015-podst-maj',
      code: 'MMA-P1_1P-172',
      year: 2017,
      formula: '2015',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 170,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2017/formula_od_2015/matematyka/MMA-P1_1P-172.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2017/formula_od_2015/zasady_oceniania/MMA-P1-N.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2017
    },
    {
      id: 'mat-2017-f2015-rozsz-maj',
      code: 'MMA-R1_1P-172',
      year: 2017,
      formula: '2015',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      durationMinutes: 180,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2017/formula_od_2015/matematyka/MMA-R1_1P-172.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2017/formula_od_2015/zasady_oceniania/MMA-R1-N.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2017
    },
    {
      id: 'mat-2016-f2015-podst-maj',
      code: 'MMA-P1_1P-162',
      year: 2016,
      formula: '2015',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 170,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2016/formula_od_2015/MMA-P1_1P-162.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2016/formula_od_2015/zasady_oceniania/MMA-P1-N.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2016
    },
    {
      id: 'mat-2016-f2015-rozsz-maj',
      code: 'MMA-R1_1P-162',
      year: 2016,
      formula: '2015',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      durationMinutes: 180,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2016/formula_od_2015/MMA-R1_1P-162.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2016/formula_od_2015/zasady_oceniania/MMA-R1-N.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2016
    },
    {
      id: 'mat-2015-f2015-podst-maj',
      code: 'MMA-P1_1P-152',
      year: 2015,
      formula: '2015',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 170,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2015/formula_od_2015/MMA-P1_1P-152.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2015/formula_od_2015/odpowiedzi/MMA-P1-N.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2015
    },
    {
      id: 'mat-2015-f2015-rozsz-maj',
      code: 'MMA-R1_1P-152',
      year: 2015,
      formula: '2015',
      level: 'rozszerzony',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny',
      durationMinutes: 180,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2015/formula_od_2015/MMA-R1_1P-152.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Arkusze_egzaminacyjne/2015/formula_od_2015/odpowiedzi/MMA-R1-N.pdf',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_2015
    },

    /* Formuła 2015 — 2015 próbna (grudzień 2014) oraz przykładowe zestawy CKE */
    {
      id: 'mat-2015-f2015-podst-probna-2014',
      code: 'MMA 2015 (PP · A1)',
      year: 2015,
      formula: '2015',
      level: 'podstawowy',
      session: 'probna',
      materialType: 'Próbny egzamin maturalny (grudzień 2014 — przed maturą 2015)',
      durationMinutes: 170,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/egzamin_probny_2015/matematyka_pp/A1/A1Matematyka_PP_arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/egzamin_probny_2015/matematyka_pp/Schemat_oceniania_matematykaPP_GRUDZIEN2014.pdf',
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_probna_2015
    },
    {
      id: 'mat-2015-f2015-rozsz-probna-2014',
      code: 'MMA 2015 (PR · A1)',
      year: 2015,
      formula: '2015',
      level: 'rozszerzony',
      session: 'probna',
      materialType: 'Próbny egzamin maturalny (grudzień 2014 — przed maturą 2015)',
      durationMinutes: 180,
      maxPoints: 50,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/egzamin_probny_2015/matematyka_pr/A1Matematyka_PR_arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/egzamin_probny_2015/matematyka_pr/Matematyka_PR_model_odpowiedzi.pdf',
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_probna_2015
    },
    {
      id: 'mat-2015-f2015-podst-przykl',
      code: 'Przykładowy 2015 PP (A1)',
      year: 2015,
      formula: '2015',
      level: 'podstawowy',
      session: 'probna',
      materialType: 'Arkusz przykładowy CKE (Formuła 2015)',
      durationMinutes: 170,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Przykladowe_arkusze/2015/matematyka_PP/matematyka_PP_A1.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Przykladowe_arkusze/2015/matematyka_PP/matematyka_Model_PP_A2_A3_A4_A6_A7.pdf',
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_przykl_2015
    },
    {
      id: 'mat-2015-f2015-rozsz-przykl',
      code: 'Przykładowy 2015 PR (A1)',
      year: 2015,
      formula: '2015',
      level: 'rozszerzony',
      session: 'probna',
      materialType: 'Arkusz przykładowy CKE (Formuła 2015)',
      durationMinutes: 180,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Przykladowe_arkusze/2015/matematyka_PR/matematyka_PR_A1.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Przykladowe_arkusze/2015/matematyka_PR/matematyka_PR_model_A1_A2_A3_A4_A6_A7.pdf',
      sourceName: 'CKE · Materiały dodatkowe (Formuła 2015)',
      sourceUrl: OFFICIAL_SOURCES.ckeF2015_przykl_2015
    }
  ]);

  const JEZYK_ANGIELSKI_F2023_SHEETS = createSubjectSheets('jezyk-angielski', 'Język angielski', [
    {
      id: 'ang-2023-f2023-podst-maj',
      code: 'MJAP-P0-100-2305',
      year: 2023,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 120,
      maxPoints: 60,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305-zasady.pdf',
      audioUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2023/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-2305.mp3',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2023
    },
    {
      id: 'ang-2024-f2023-podst-maj-a',
      code: 'MJAP-P0-100-A-2405',
      year: 2024,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 120,
      maxPoints: 60,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-A-2405-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf',
      audioUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2024
    },
    {
      id: 'ang-2024-f2023-podst-maj-b',
      code: 'MJAP-P0-100-B-2405',
      year: 2024,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja B)',
      durationMinutes: 120,
      maxPoints: 60,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-B-2405-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-K00-MJAU-100-2405-zasady.pdf',
      audioUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2024/Jezyk_angielski/poziom_podstawowy/MJA-P-100-2405.mp3',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2024
    },
    {
      id: 'ang-2025-f2023-podst-maj-a',
      code: 'MJAP-P0-100-A-2505',
      year: 2025,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 120,
      maxPoints: 60,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-A-2505-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MJAP-P0-100-200-660-2505_MJAU-P0-100-2505-zasady.pdf',
      audioUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/Jezyk_angielski/poziom_podstawowy/MJAP-P-100-2505_MJAU-P-100-2505.mp3',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2025
    },
    {
      id: 'ang-2025-f2023-podst-maj-b',
      code: 'MJAP-P0-100-B-2505',
      year: 2025,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja B)',
      durationMinutes: 120,
      maxPoints: 60,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-B-2505-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/zasady_oceniania/MJAP-P0-100-200-660-2505_MJAU-P0-100-2505-zasady.pdf',
      audioUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2025/Jezyk_angielski/poziom_podstawowy/MJAP-P-100-2505_MJAU-P-100-2505.mp3',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2025
    },
    {
      id: 'ang-2026-f2023-podst-maj-a',
      code: 'MJAP-P0-100-A-2605',
      year: 2026,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja A)',
      durationMinutes: 120,
      maxPoints: 60,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-A-2605-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-2605-zasady.pdf',
      audioUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Jezyk_angielski/poziom_podstawowy/MJAP-P-100-2605.mp3',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2026
    },
    {
      id: 'ang-2026-f2023-podst-maj-b',
      code: 'MJAP-P0-100-B-2605',
      year: 2026,
      formula: '2023',
      level: 'podstawowy',
      session: 'maj',
      materialType: 'Arkusz egzaminacyjny (wersja B)',
      durationMinutes: 120,
      maxPoints: 60,
      pdfUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-B-2605-arkusz.pdf',
      scoringUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Jezyk_angielski/poziom_podstawowy/MJAP-P0-100-200-660-2605-zasady.pdf',
      audioUrl:
        'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Arkusze_egzaminacyjne/2026/Jezyk_angielski/poziom_podstawowy/MJAP-P-100-2605.mp3',
      sourceUrl: OFFICIAL_SOURCES.ckeF2023_2026
    }
  ]);

  /* Miejsce na kolejne przedmioty przez createSubjectSheets(slug, nazwa, [...]):
     - biologia, chemia, fizyka, geografia, historia,
       wiedza-o-spoleczenstwie, informatyka */
  const VERIFIED_CKE_SHEETS = BASE_VERIFIED_CKE_SHEETS.concat(MATEMATYKA_ADDITIONAL_SHEETS)
    .concat(JEZYK_ANGIELSKI_F2023_SHEETS)
    .slice()
    .sort(function (a, b) {
      return compareSheets(a, b, 'desc');
    });

  function loadCustomSheets() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustomSheets(list) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      /* Ignoruj brak dostępu do localStorage */
    }
  }

  function getAllExamSheets() {
    return VERIFIED_CKE_SHEETS.concat(loadCustomSheets());
  }

  function getExamSheetById(id) {
    return (
      getAllExamSheets().find(function (sheet) {
        return sheet.id === id;
      }) || null
    );
  }

  function addCustomExamSheet(record) {
    const custom = loadCustomSheets();
    custom.unshift(record);
    saveCustomSheets(custom);
    return record;
  }

  function toggleCustomVerification(id) {
    const custom = loadCustomSheets();
    let changed = false;
    const updated = custom.map(function (item) {
      if (item.id !== id) return item;
      changed = true;
      return Object.assign({}, item, {
        verificationStatus:
          item.verificationStatus === 'zweryfikowany' ? 'oczekuje' : 'zweryfikowany',
        verifiedAt: new Date().toISOString().slice(0, 10)
      });
    });
    if (changed) saveCustomSheets(updated);
    return changed;
  }

  function removeCustomExamSheet(id) {
    const custom = loadCustomSheets().filter(function (item) {
      return item.id !== id;
    });
    saveCustomSheets(custom);
  }

  function formatSessionLabel(session) {
    const map = {
      maj: 'Maj (termin główny)',
      czerwiec: 'Czerwiec (dodatkowy)',
      sierpien: 'Sierpień (poprawkowy)',
      probna: 'Próbna / diagnostyczna'
    };
    return map[session] || session;
  }

  function formatLevelLabel(level) {
    return level === 'podstawowy' ? 'Poziom podstawowy' : 'Poziom rozszerzony';
  }

  function getSheetDurationMinutes(sheet) {
    if (sheet && typeof sheet.durationMinutes === 'number' && sheet.durationMinutes > 0) {
      return sheet.durationMinutes;
    }
    return 180;
  }

  global.MaturaHub = global.MaturaHub || {};
  global.MaturaHub.OFFICIAL_SOURCES = OFFICIAL_SOURCES;
  global.MaturaHub.createSubjectSheets = createSubjectSheets;
  global.MaturaHub.compareSheets = compareSheets;
  global.MaturaHub.getAllExamSheets = getAllExamSheets;
  global.MaturaHub.getExamSheetById = getExamSheetById;
  global.MaturaHub.addCustomExamSheet = addCustomExamSheet;
  global.MaturaHub.toggleCustomVerification = toggleCustomVerification;
  global.MaturaHub.removeCustomExamSheet = removeCustomExamSheet;
  global.MaturaHub.loadCustomSheets = loadCustomSheets;
  global.MaturaHub.formatSessionLabel = formatSessionLabel;
  global.MaturaHub.formatLevelLabel = formatLevelLabel;
  global.MaturaHub.getSheetDurationMinutes = getSheetDurationMinutes;
})(window);
