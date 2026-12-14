/* ==========================================================================
   MaturaHub — Zaawansowany silnik normalizacji, parsowania AST
   i matematycznej równoważności odpowiedzi (Matematyka CKE)
   ========================================================================== */

(function (root, factory) {
  'use strict';
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    root.MaturaHub = root.MaturaHub || {};
    root.MaturaHub.MathValidator = factory();
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const SUPERSCRIPT_MAP = {
    '⁰': '0',
    '¹': '1',
    '²': '2',
    '³': '3',
    '⁴': '4',
    '⁵': '5',
    '⁶': '6',
    '⁷': '7',
    '⁸': '8',
    '⁹': '9',
    '⁺': '+',
    '⁻': '-',
    'ⁿ': 'n',
    'ˣ': 'x',
    'ʸ': 'y',
    'ᵏ': 'k',
    'ᵗ': 't'
  };

  const SUBSCRIPT_MAP = {
    '₀': '0',
    '₁': '1',
    '₂': '2',
    '₃': '3',
    '₄': '4',
    '₅': '5',
    '₆': '6',
    '₇': '7',
    '₈': '8',
    '₉': '9'
  };

  const UNICODE_FRACTIONS = {
    '½': '1/2',
    '⅓': '1/3',
    '⅔': '2/3',
    '¼': '1/4',
    '¾': '3/4',
    '⅕': '1/5',
    '⅖': '2/5',
    '⅗': '3/5',
    '⅘': '4/5',
    '⅙': '1/6',
    '⅚': '5/6',
    '⅛': '1/8',
    '⅜': '3/8',
    '⅝': '5/8',
    '⅞': '7/8'
  };

  const PL_FRACTION_NUM = {
    jeden: 1,
    jedna: 1,
    jedno: 1,
    dwa: 2,
    dwie: 2,
    trzy: 3,
    cztery: 4,
    'pięć': 5,
    piec: 5,
    'sześć': 6,
    szesc: 6,
    siedem: 7,
    osiem: 8,
    'dziewięć': 9,
    dziewiec: 9,
    'dziesięć': 10,
    dziesiec: 10,
    'jedenaście': 11,
    jedenascie: 11,
    'dwanaście': 12,
    dwanascie: 12,
    'trzynaście': 13,
    trzynascie: 13,
    'czternaście': 14,
    czternascie: 14,
    'piętnaście': 15,
    pietnascie: 15,
    'szesnaście': 16,
    szesnascie: 16,
    'siedemnaście': 17,
    siedemnascie: 17,
    'osiemnaście': 18,
    osiemnascie: 18,
    'dziewiętnaście': 19,
    dziewietnascie: 19,
    'dwadzieścia': 20,
    dwadziescia: 20
  };

  const PL_FRACTION_DEN = {
    druga: 2,
    drugie: 2,
    drugich: 2,
    trzecia: 3,
    trzecie: 3,
    trzecich: 3,
    czwarta: 4,
    czwarte: 4,
    czwartych: 4,
    'piąta': 5,
    piata: 5,
    'piąte': 5,
    piate: 5,
    'piątych': 5,
    piatych: 5,
    'szósta': 6,
    szosta: 6,
    'szóste': 6,
    szoste: 6,
    'szóstych': 6,
    szostych: 6,
    'siódma': 7,
    siodma: 7,
    'siódme': 7,
    siodme: 7,
    'siódmych': 7,
    siodmych: 7,
    'ósma': 8,
    osma: 8,
    'ósme': 8,
    osme: 8,
    'ósmych': 8,
    osmych: 8,
    'dziewiąta': 9,
    dziewiata: 9,
    'dziewiąte': 9,
    dziewiate: 9,
    'dziewiątych': 9,
    dziewiatych: 9,
    'dziesiąta': 10,
    dziesiata: 10,
    'dziesiąte': 10,
    dziesiate: 10,
    'dziesiątych': 10,
    dziesiatych: 10,
    jedenasta: 11,
    jedenaste: 11,
    jedenastych: 11,
    dwunasta: 12,
    dwunaste: 12,
    dwunastych: 12,
    trzynasta: 13,
    trzynaste: 13,
    trzynastych: 13,
    czternasta: 14,
    czternaste: 14,
    czternastych: 14,
    'piętnasta': 15,
    pietnasta: 15,
    'piętnaste': 15,
    pietnaste: 15,
    'piętnastych': 15,
    pietnastych: 15,
    szesnasta: 16,
    szesnaste: 16,
    szesnastych: 16,
    dwudziesta: 20,
    dwudzieste: 20,
    dwudziestych: 20,
    setna: 100,
    setne: 100,
    setnych: 100
  };

  const GREEK_ANGLE_NAMES = ['alpha', 'beta', 'gamma', 'delta', 'theta', 'phi', 'omega'];
  const TRIG_FUNCTIONS = { sin: true, cos: true, tg: true, tan: true, ctg: true, cot: true };
  const MATH_FUNCTIONS = {
    sqrt: true,
    cbrt: true,
    sin: true,
    cos: true,
    tg: true,
    tan: true,
    ctg: true,
    cot: true,
    ln: true,
    log: true,
    abs: true
  };

  const SAMPLE_SCALARS = [
    -7.31, -4.73, -2.89, -1.61, -0.47, 0.37, 0.83, 1.37, 1.91, 2.63, 3.47, 4.91, 6.13, 8.27, 10.41,
    12.73, 15.19, 19.37
  ];

  function normalizeDashes(str) {
    return String(str || '').replace(/[−–—‒]/g, '-');
  }

  function collapsePolishThousands(str) {
    return String(str || '').replace(/\b\d{1,3}(?:[ \u00A0]\d{3})+\b/g, function (m) {
      return m.replace(/[ \u00A0]/g, '');
    });
  }

  function convertSingleDecimalCommas(str) {
    return String(str || '').replace(/\d+(?:,\d+)+/g, function (match) {
      const parts = match.split(',');
      return parts.length === 2 ? parts[0] + '.' + parts[1] : match;
    });
  }

  function normalizeSuperscriptsAndSubscripts(str) {
    let out = String(str || '').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿˣʸᵏᵗ]+/g, function (run) {
      let mapped = '';
      for (let i = 0; i < run.length; i += 1) {
        mapped += SUPERSCRIPT_MAP[run[i]] || '';
      }
      return '^(' + mapped + ')';
    });

    out = out.replace(/[₀₁₂₃₄₅₆₇₈₉]+/g, function (run) {
      let mapped = '';
      for (let i = 0; i < run.length; i += 1) {
        mapped += SUBSCRIPT_MAP[run[i]] || '';
      }
      return mapped;
    });

    out = out.replace(/(\d)([½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞])/g, function (_, whole, frac) {
      return '(' + whole + '+' + (UNICODE_FRACTIONS[frac] || '') + ')';
    });

    out = out.replace(/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]/g, function (frac) {
      return '(' + (UNICODE_FRACTIONS[frac] || '') + ')';
    });

    return out;
  }

  function replacePolishTextFractions(str) {
    let out = String(str || '').replace(/\bpółtora\b|\bpoltora\b/gi, '(3/2)');
    out = out.replace(/\bpół\b|\bpol\b/gi, '(1/2)');
    out = out.replace(/\bćwierć\b|\bcwierc\b/gi, '(1/4)');

    out = out.replace(/([a-zA-Z0-9ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]+)\s+([a-zA-Z0-9ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]+)/g, function (
      full,
      w1,
      w2
    ) {
      const n = PL_FRACTION_NUM[w1.toLowerCase()];
      const d = PL_FRACTION_DEN[w2.toLowerCase()];
      if (n && d) return '(' + n + '/' + d + ')';
      return full;
    });

    /* Dzielenie słowne: "podzielone przez", "dzielone przez", "przez" (nigdy "podzielna przez") */
    out = out.replace(/\b(?:po)?dzielon[ae]\s+przez\b/gi, ' / ');
    out = out.replace(/([a-zA-Z0-9)π√])\s+przez\s+(?=[a-zA-Z0-9(π√+-])/gi, function (
      full,
      left,
      offset,
      wholeStr
    ) {
      const before = wholeStr.slice(Math.max(0, offset - 15), offset + left.length).toLowerCase();
      if (/podzieln[aeyo]?$/.test(before)) return full;
      return left + ' / ';
    });

    return out;
  }

  function replacePolishRootsAndPowers(str) {
    let out = String(str || '');

    /* Potęgi słowne */
    out = out.replace(/\bdo\s+(?:potęgi\s+)?drugiej\b|\bdo\s+kwadratu\b/gi, '^(2)');
    out = out.replace(/\bdo\s+(?:potęgi\s+)?trzeciej\b|\bdo\s+sześcianu\b|\bdo\s+szescianu\b/gi, '^(3)');
    out = out.replace(/\bdo\s+potęgi\s*\(([^)]+)\)/gi, '^($1)');
    out = out.replace(/\bdo\s+potęgi\s+([+-]?(?:\d+(?:[.,]\d+)?|[a-zA-Zπ]+))/gi, '^($1)');
    out = out.replace(/\bdo\s+(\d+)\s*-?(?:ej|tej|szej|giej)?\s+potęgi\b/gi, '^($1)');

    /* Pierwiastki słowne i symbole */
    out = out.replace(
      /pierwiast(?:ek|ka|ki|ków|kow)\s+(?:sześcienny|trzeciego\s+stopnia)\s+z\s+/gi,
      ' cbrt '
    );
    out = out.replace(
      /pierwiast(?:ek|ka|ki|ków|kow)\s+(?:(?:kwadratowy|drugiego\s+stopnia)\s+)?z\s+/gi,
      ' sqrt '
    );
    out = out.replace(/∛/g, ' cbrt ');
    out = out.replace(/√/g, ' sqrt ');

    return out;
  }

  function normalizeInfinitySymbols(str) {
    return String(str || '')
      .replace(/\\infty\b/gi, '∞')
      .replace(
        /([+-]?)\s*(?:(plus|minus)\s+)?(?:nieskończonoś(?:ć|ci)|nieskonczonosc(?:i)?|infinity|inf|oo)(?![a-zA-Z0-9_])/gi,
        function (_, sign, signWord) {
          const isMinus =
            sign === '-' || (signWord && String(signWord).toLowerCase() === 'minus');
          return (isMinus ? '-' : sign === '+' ? '+' : '') + '∞';
        }
      )
      .replace(/\bminus\s*∞/gi, '-∞')
      .replace(/\bplus\s*∞/gi, '+∞')
      .replace(/([+-])\s+∞/g, '$1∞');
  }

  function replaceGreekAndSetSymbols(str) {
    let out = String(str || '');

    /* Greckie symbole -> nazwy ze spacjami na granicach słów, by nie skleić np. cosβ lub 3π */
    out = out.replace(/π|\\pi\b/gi, ' pi ');
    out = out.replace(/α|\\alpha\b|\balfa\b/gi, ' alpha ');
    out = out.replace(/β|\\beta\b|\bbeta\b/gi, ' beta ');
    out = out.replace(/γ|\\gamma\b|\bgamma\b/gi, ' gamma ');
    out = out.replace(/δ|\\delta\b|\bdelta\b/gi, ' delta ');
    out = out.replace(/θ|\\theta\b|\btheta\b|\bteta\b/gi, ' theta ');
    out = out.replace(/[φϕ]|\\phi\b|\bphi\b|\bfi\b/gi, ' phi ');
    out = out.replace(/ω|\\omega\b|\bomega\b/gi, ' omega ');

    /* Nieskończoność -> canonical ∞ */
    out = normalizeInfinitySymbols(out);

    /* Zbiory liczbowe i przynależność */
    out = out.replace(
      /\\notin\b|nie\s+nale[żz]y\s+do(?:\s+(?:zbioru|przedzia[łl]u))?|nie\s+jest\s+elementem(?:\s+(?:zbioru|przedzia[łl]u))?/gi,
      ' ∉ '
    );
    out = out.replace(
      /\\in\b|nale[żz]y\s+do(?:\s+(?:zbioru|przedzia[łl]u))?|nalezy\s+do(?:\s+(?:zbioru|przedzia[łl]u))?|jest\s+elementem(?:\s+(?:zbioru|przedzia[łl]u))?|jest\s+z\s+przedzia[łl]u/gi,
      ' ∈ '
    );
    out = out.replace(/\\cup\b/gi, ' ∪ ');
    out = out.replace(
      /\\mathbb\{Z\}|\\Z\b|zbior(?:u|ze)?\s+liczb\s+ca[łl]kowitych|liczby\s+ca[łl]kowite|liczb\s+ca[łl]kowitych|ca[łl]kowitych/gi,
      ' ℤ '
    );
    out = out.replace(
      /\\mathbb\{R\}|\\R\b|zbior(?:u|ze)?\s+liczb\s+rzeczywistych|liczby\s+rzeczywiste|liczb\s+rzeczywistych/gi,
      ' ℝ '
    );
    out = out.replace(/\\mathbb\{N\}|\\N\b|liczby\s+naturalne|liczb\s+naturalnych/gi, ' ℕ ');
    out = out.replace(/∈\s*Z\b/g, '∈ ℤ').replace(/∈\s*R\b/g, '∈ ℝ').replace(/∈\s*N\b/g, '∈ ℕ');

    return out;
  }

  function normalizeMathText(raw, options) {
    const opts = options || {};
    let s = normalizeDashes(raw)
      .replace(/[\u00A0\u200B\u202F]/g, ' ')
      .replace(/[·•×⋅]/g, '*')
      .replace(/÷/g, '/');

    if (opts.colonAsDivision) {
      s = s.replace(/:/g, '/');
    }

    s = normalizeSuperscriptsAndSubscripts(s);
    s = collapsePolishThousands(s);
    s = replacePolishTextFractions(s);
    s = replacePolishRootsAndPowers(s);
    s = replaceGreekAndSetSymbols(s);
    s = s.replace(/\s+/g, ' ').trim();
    return s;
  }

  function splitByTopLevelSep(str, sepChar) {
    const parts = [];
    let depth = 0;
    let start = 0;
    for (let i = 0; i < str.length; i += 1) {
      const ch = str[i];
      if (ch === '(' || ch === '[' || ch === '{') depth += 1;
      else if (ch === ')' || ch === ']' || ch === '}') depth = Math.max(0, depth - 1);
      else if (ch === sepChar && depth === 0) {
        parts.push(str.slice(start, i));
        start = i + 1;
      }
    }
    parts.push(str.slice(start));
    return parts;
  }

  function splitTopLevelWords(str, regexPattern) {
    const re = new RegExp(regexPattern, 'gi');
    const results = [];
    let depth = 0;
    let lastIdx = 0;
    let i = 0;
    while (i < str.length) {
      const ch = str[i];
      if (ch === '(' || ch === '[' || ch === '{') depth += 1;
      else if (ch === ')' || ch === ']' || ch === '}') depth = Math.max(0, depth - 1);
      else if (depth === 0) {
        re.lastIndex = i;
        const m = re.exec(str);
        if (m && m.index === i) {
          results.push(str.slice(lastIdx, i).trim());
          lastIdx = i + m[0].length;
          i = lastIdx;
          continue;
        }
      }
      i += 1;
    }
    results.push(str.slice(lastIdx).trim());
    return results.filter(Boolean);
  }

  /* Tokenizacja wyrażeń matematycznych */
  function tokenizeMath(rawStr) {
    let s = normalizeMathText(rawStr, { colonAsDivision: true });
    s = convertSingleDecimalCommas(s);
    if (!s) return null;

    const rawTokens = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (ch === ' ') {
        i += 1;
        continue;
      }
      if (ch === '∞') {
        rawTokens.push({ type: 'inf' });
        i += 1;
        continue;
      }
      if (ch === '°') {
        rawTokens.push({ type: 'deg' });
        i += 1;
        continue;
      }
      if (ch === '%') {
        rawTokens.push({ type: 'pct' });
        i += 1;
        continue;
      }
      /* Wartość bezwzględna / długość odcinka |AB| */
      if (ch === '|') {
        const segMatch = s.slice(i).match(/^\|([A-Z]{2,4})\|/);
        if (segMatch) {
          rawTokens.push({ type: 'ident', val: 'seg_' + segMatch[1] });
          i += segMatch[0].length;
          continue;
        }
        rawTokens.push({ type: 'bar' });
        i += 1;
        continue;
      }
      /* Liczby: zakaz łączenia oddzielonych spacją liczb (np. "3 2") */
      if (/[0-9.]/.test(ch)) {
        const m = s.slice(i).match(/^\d+(?:\.\d+)?/);
        if (!m || m[0] === '.') return null;
        rawTokens.push({ type: 'num', val: Number(m[0]), text: m[0] });
        i += m[0].length;
        continue;
      }
      /* Identyfikatory i nazwy funkcji */
      if (/[a-zA-Z_]/.test(ch)) {
        const m = s.slice(i).match(/^[a-zA-Z_][a-zA-Z0-9_]*/);
        const word = m[0];
        i += word.length;
        const lower = word.toLowerCase();

        if (lower === 'pi') {
          rawTokens.push({ type: 'pi' });
          continue;
        }
        if (MATH_FUNCTIONS[lower]) {
          let fname = lower;
          if (fname === 'tan') fname = 'tg';
          if (fname === 'cot') fname = 'ctg';
          rawTokens.push({ type: 'func', val: fname });
          continue;
        }
        /* Rozbij sklejone wieloliterowe zmienne jak "pk" -> "p", "k" lub "pk2" jeśli nie jest nazwą specjalną */
        const knownSpecial =
          GREEK_ANGLE_NAMES.indexOf(lower) !== -1 ||
          /^P_[A-Za-z0-9]+$/.test(word) ||
          /^(?:[a-zA-Z]\d+|[A-Z][a-z]?\d*|[a-zA-Z]+_[A-Za-z0-9]+)$/.test(word);

        if (knownSpecial || word.length === 1) {
          rawTokens.push({ type: 'ident', val: word });
        } else if (/^[a-zA-Z]+$/.test(word)) {
          for (let j = 0; j < word.length; j += 1) {
            rawTokens.push({ type: 'ident', val: word[j] });
          }
        } else {
          rawTokens.push({ type: 'ident', val: word });
        }
        continue;
      }
      if ('+-*/^()'.indexOf(ch) !== -1) {
        rawTokens.push({ type: 'op', val: ch });
        i += 1;
        continue;
      }
      return null;
    }

    /* Jawne mnożenie niejawne (NIGDY między dwoma num -> odrzuci "3 2") */
    const tokens = [];
    for (let t = 0; t < rawTokens.length; t += 1) {
      const curr = rawTokens[t];
      if (tokens.length > 0) {
        const prev = tokens[tokens.length - 1];
        const prevEndsVal =
          prev.type === 'num' ||
          prev.type === 'pi' ||
          prev.type === 'ident' ||
          prev.type === 'deg' ||
          prev.type === 'pct' ||
          (prev.type === 'op' && prev.val === ')');
        const currStartsVal =
          curr.type === 'pi' ||
          curr.type === 'ident' ||
          curr.type === 'func' ||
          (curr.type === 'op' && curr.val === '(') ||
          (curr.type === 'num' && prev.type !== 'num' && prev.type !== 'pi' && prev.type !== 'ident');
        if (prevEndsVal && currStartsVal) {
          tokens.push({ type: 'op', val: '*' });
        }
      }
      tokens.push(curr);
    }

    return tokens;
  }

  /* Rekurencyjny parser AST wyrażeń matematycznych */
  function parseMathAst(rawStr) {
    const tokens = tokenizeMath(rawStr);
    if (!tokens || tokens.length === 0) return null;

    let pos = 0;

    function peek() {
      return pos < tokens.length ? tokens[pos] : null;
    }

    function consume() {
      return tokens[pos++];
    }

    function parseAddSub() {
      let left = parseMulDiv();
      if (!left) return null;
      while (peek() && peek().type === 'op' && (peek().val === '+' || peek().val === '-')) {
        const op = consume().val;
        const right = parseMulDiv();
        if (!right) return null;
        left = { kind: 'bin', op: op, left: left, right: right };
      }
      return left;
    }

    function parseMulDiv() {
      let left = parseUnary();
      if (!left) return null;
      while (peek() && peek().type === 'op' && (peek().val === '*' || peek().val === '/')) {
        const op = consume().val;
        const right = parseUnary();
        if (!right) return null;
        left = { kind: 'bin', op: op, left: left, right: right };
      }
      return left;
    }

    function parseUnary() {
      const tok = peek();
      if (tok && tok.type === 'op' && (tok.val === '+' || tok.val === '-')) {
        consume();
        const inner = parseUnary();
        if (!inner) return null;
        return tok.val === '+' ? inner : { kind: 'neg', arg: inner };
      }
      return parsePower();
    }

    function parsePower() {
      const base = parsePostfix();
      if (!base) return null;
      if (peek() && peek().type === 'op' && peek().val === '^') {
        consume();
        const exp = parseUnary();
        if (!exp) return null;
        return { kind: 'bin', op: '^', left: base, right: exp };
      }
      return base;
    }

    function parsePostfix() {
      let node = parsePrimary();
      if (!node) return null;
      while (peek() && (peek().type === 'deg' || peek().type === 'pct')) {
        const tok = consume();
        if (tok.type === 'deg') {
          node = { kind: 'deg', arg: node };
        } else {
          node = { kind: 'pct', arg: node };
        }
      }
      return node;
    }

    /* Argument funkcji bez nawiasów (np. cos beta, sin 2x, cos 60°) */
    function parseBareFuncArg() {
      let left = parseUnary();
      if (!left) return null;
      /* Zwiąż ścisłe mnożenie wewnątrz np. sin 2x, ale przerwij przed + / - / / */
      while (peek() && peek().type === 'op' && peek().val === '*') {
        consume();
        const right = parseUnary();
        if (!right) return null;
        left = { kind: 'bin', op: '*', left: left, right: right };
      }
      return left;
    }

    function parsePrimary() {
      const tok = peek();
      if (!tok) return null;

      if (tok.type === 'num') {
        consume();
        return { kind: 'num', val: tok.val, text: tok.text };
      }
      if (tok.type === 'pi') {
        consume();
        return { kind: 'pi' };
      }
      if (tok.type === 'inf') {
        consume();
        return { kind: 'inf' };
      }
      if (tok.type === 'ident') {
        consume();
        return { kind: 'var', name: tok.val };
      }
      if (tok.type === 'func') {
        const fname = consume().val;
        let powerExp = null;
        if (peek() && peek().type === 'op' && peek().val === '^') {
          consume();
          powerExp = parseUnary();
          if (!powerExp) return null;
        }
        let arg = null;
        if (peek() && peek().type === 'op' && peek().val === '(') {
          consume();
          arg = parseAddSub();
          if (!arg || !peek() || peek().type !== 'op' || peek().val !== ')') return null;
          consume();
        } else if (fname === 'sqrt' || fname === 'cbrt') {
          /* Pierwiastek bez nawiasów wiąże tylko bezpośrednio następujący czynnik (np. 125√3π = 125*(√3)*π) */
          arg = parsePostfix();
          if (!arg) return null;
        } else {
          arg = parseBareFuncArg();
          if (!arg) return null;
        }
        let callNode = { kind: 'call', name: fname, arg: arg };
        if (powerExp) {
          callNode = { kind: 'bin', op: '^', left: callNode, right: powerExp };
        }
        return callNode;
      }
      if (tok.type === 'bar') {
        consume();
        const inner = parseAddSub();
        if (!inner || !peek() || peek().type !== 'bar') return null;
        consume();
        return { kind: 'call', name: 'abs', arg: inner };
      }
      if (tok.type === 'op' && tok.val === '(') {
        consume();
        const inner = parseAddSub();
        if (!inner || !peek() || peek().type !== 'op' || peek().val !== ')') return null;
        consume();
        return inner;
      }
      return null;
    }

    const ast = parseAddSub();
    if (!ast || pos !== tokens.length) return null;
    return ast;
  }

  function collectAstMetadata(node, info) {
    if (!node) return info;
    if (node.kind === 'pi') info.hasPi = true;
    else if (node.kind === 'inf') info.hasInf = true;
    else if (node.kind === 'pct') info.hasPct = true;
    else if (node.kind === 'deg') info.hasDeg = true;
    else if (node.kind === 'var') info.vars[node.name] = true;
    else if (node.kind === 'neg' || node.kind === 'deg' || node.kind === 'pct' || node.kind === 'call') {
      collectAstMetadata(node.arg, info);
    } else if (node.kind === 'bin') {
      collectAstMetadata(node.left, info);
      collectAstMetadata(node.right, info);
    }
    return info;
  }

  function getAstMeta(node) {
    return collectAstMetadata(node, {
      hasPi: false,
      hasInf: false,
      hasPct: false,
      hasDeg: false,
      vars: {}
    });
  }

  function evalAst(node, env, opts) {
    if (!node) return NaN;
    const piVal = opts && typeof opts.piVal === 'number' ? opts.piVal : Math.PI;
    switch (node.kind) {
      case 'num':
        return node.val;
      case 'pi':
        return piVal;
      case 'inf':
        return Infinity;
      case 'var':
        return env && typeof env[node.name] === 'number' ? env[node.name] : NaN;
      case 'neg': {
        const v = evalAst(node.arg, env, opts);
        return -v;
      }
      case 'deg': {
        const v = evalAst(node.arg, env, opts);
        if (opts && opts.standaloneDegreeValue) return v;
        return (v * piVal) / 180;
      }
      case 'pct': {
        const v = evalAst(node.arg, env, opts);
        return v * 0.01;
      }
      case 'call': {
        const x = evalAst(node.arg, env, opts);
        if (!Number.isFinite(x)) return NaN;
        switch (node.name) {
          case 'sqrt':
            return x < -1e-12 ? NaN : Math.sqrt(Math.max(0, x));
          case 'cbrt':
            return Math.cbrt(x);
          case 'abs':
            return Math.abs(x);
          case 'sin':
            return Math.sin(x);
          case 'cos':
            return Math.cos(x);
          case 'tg': {
            const c = Math.cos(x);
            return Math.abs(c) < 1e-12 ? NaN : Math.sin(x) / c;
          }
          case 'ctg': {
            const s = Math.sin(x);
            return Math.abs(s) < 1e-12 ? NaN : Math.cos(x) / s;
          }
          case 'ln':
            return x <= 0 ? NaN : Math.log(x);
          case 'log':
            return x <= 0 ? NaN : Math.log10(x);
          default:
            return NaN;
        }
      }
      case 'bin': {
        const l = evalAst(node.left, env, opts);
        const r = evalAst(node.right, env, opts);
        if (node.op === '+') return l + r;
        if (node.op === '-') return l - r;
        if (node.op === '*') return l * r;
        if (node.op === '/') {
          if (r === 0 || !Number.isFinite(r)) return NaN;
          return l / r;
        }
        if (node.op === '^') {
          if (!Number.isFinite(l) || !Number.isFinite(r)) return NaN;
          if (l < 0 && !Number.isInteger(r)) {
            /* Obsłuż pierwiastki nieparzystego stopnia typu (-8)^(1/3) = -2? Ostrożnie: w R unikamy niespójności */
            return NaN;
          }
          if (l === 0 && r < 0) return NaN;
          return Math.pow(l, r);
        }
        return NaN;
      }
      default:
        return NaN;
    }
  }

  function evaluateScalarMath(rawExpr, customPi) {
    const ast = parseMathAst(rawExpr);
    if (!ast) return NaN;
    const meta = getAstMeta(ast);
    if (Object.keys(meta.vars).length > 0) return NaN;
    return evalAst(ast, {}, { piVal: typeof customPi === 'number' ? customPi : Math.PI });
  }

  function numsClose(a, b, customTol) {
    if (a === b) return true;
    if (a === Infinity || b === Infinity || a === -Infinity || b === -Infinity) return false;
    if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
    if (typeof customTol === 'number') return Math.abs(a - b) <= customTol;
    const scale = Math.max(1, Math.abs(a), Math.abs(b));
    return Math.abs(a - b) <= 1e-7 * scale;
  }

  /* ========================================================================
     SILNIK ALGEBRY SYMBOLICZNEJ (Q, SymPoly, SymRat, GCD/Sturm 1D)
     ORAZ ANALIZA DZIEDZINY FUNKCJI
     ======================================================================== */
  function bigAbs(a) {
    return a < 0n ? -a : a;
  }

  function bigGcd(a, b) {
    let x = bigAbs(a);
    let y = bigAbs(b);
    while (y !== 0n) {
      const t = x % y;
      x = y;
      y = t;
    }
    return x === 0n ? 1n : x;
  }

  function qMake(num, den) {
    const d0 = den === undefined ? 1n : BigInt(den);
    let n = BigInt(num);
    if (d0 === 0n) return null;
    if (n === 0n) return { n: 0n, d: 1n };
    let d = d0;
    if (d < 0n) {
      n = -n;
      d = -d;
    }
    const g = bigGcd(n, d);
    return { n: n / g, d: d / g };
  }

  const Q_ZERO = { n: 0n, d: 1n };
  const Q_ONE = { n: 1n, d: 1n };

  function qIsZero(q) {
    return q.n === 0n;
  }

  function qIsOne(q) {
    return q.n === 1n && q.d === 1n;
  }

  function qEq(a, b) {
    return a.n === b.n && a.d === b.d;
  }

  function qNeg(a) {
    return a.n === 0n ? Q_ZERO : { n: -a.n, d: a.d };
  }

  function qAdd(a, b) {
    if (a.n === 0n) return b;
    if (b.n === 0n) return a;
    return qMake(a.n * b.d + b.n * a.d, a.d * b.d);
  }

  function qSub(a, b) {
    return qAdd(a, qNeg(b));
  }

  function qMul(a, b) {
    if (a.n === 0n || b.n === 0n) return Q_ZERO;
    return qMake(a.n * b.n, a.d * b.d);
  }

  function qDiv(a, b) {
    if (b.n === 0n) return null;
    if (a.n === 0n) return Q_ZERO;
    return qMake(a.n * b.d, a.d * b.n);
  }

  function qPowInt(a, k) {
    if (!Number.isInteger(k) || Math.abs(k) > 24) return null;
    if (k === 0) return Q_ONE;
    if (k < 0) {
      const inv = qDiv(Q_ONE, a);
      return inv ? qPowInt(inv, -k) : null;
    }
    let res = Q_ONE;
    let base = a;
    let e = k;
    while (e > 0) {
      if (e % 2 === 1) res = qMul(res, base);
      e = Math.floor(e / 2);
      if (e > 0) base = qMul(base, base);
    }
    return res;
  }

  function qFromDecimalStr(str) {
    const clean = String(str || '').trim().replace(',', '.');
    if (!/^[+-]?\d+(?:\.\d+)?$/.test(clean)) return null;
    const neg = clean[0] === '-';
    const body = clean.replace(/^[+-]/, '');
    const parts = body.split('.');
    if (parts.length === 1) {
      const val = BigInt(parts[0]);
      return qMake(neg ? -val : val, 1n);
    }
    const fracLen = parts[1].length;
    if (fracLen > 12) return null;
    const den = 10n ** BigInt(fracLen);
    const num = BigInt(parts[0] + parts[1]);
    return qMake(neg ? -num : num, den);
  }

  function qToNum(q) {
    if (!q) return NaN;
    return Number(q.n) / Number(q.d);
  }

  /* Rozkład stałej nieujemnej q pod √ na postać (num/den) * √rad */
  function factorSqrtRat(q) {
    if (!q || q.n < 0n) return null;
    if (q.n === 0n) return { coeff: Q_ZERO, rad: 1 };
    const prod = q.n * q.d;
    if (prod > 1000000000000n) return null;
    let n = Number(prod);
    let out = 1;
    for (let p = 2; p * p <= n; p += 1) {
      while (n % (p * p) === 0) {
        out *= p;
        n = Math.floor(n / (p * p));
      }
      if (p > 2000) return null;
    }
    return {
      coeff: qMake(BigInt(out), q.d),
      rad: n
    };
  }

  function factorCbrtRat(q) {
    if (!q) return null;
    if (q.n === 0n) return { coeff: Q_ZERO, rad: 1 };
    const neg = q.n < 0n;
    const absN = bigAbs(q.n);
    const prod = absN * q.d * q.d;
    if (prod > 1000000000000n) return null;
    let n = Number(prod);
    let out = 1;
    for (let p = 2; p * p * p <= n; p += 1) {
      while (n % (p * p * p) === 0) {
        out *= p;
        n = Math.floor(n / (p * p * p));
      }
      if (p > 1000) return null;
    }
    const signedOut = neg ? -BigInt(out) : BigInt(out);
    return {
      coeff: qMake(signedOut, q.d),
      rad: n
    };
  }

  function makeMonomialKey(expMap) {
    const keys = Object.keys(expMap)
      .filter(function (k) {
        return expMap[k] !== 0;
      })
      .sort();
    if (keys.length === 0) return '';
    return keys
      .map(function (k) {
        return k + '^' + expMap[k];
      })
      .join('*');
  }

  function polyFromTerms(termList) {
    const terms = Object.create(null);
    let count = 0;
    for (let i = 0; i < termList.length; i += 1) {
      const t = termList[i];
      if (!t || qIsZero(t.coeff)) continue;
      const key = makeMonomialKey(t.exps);
      if (terms[key]) {
        const summed = qAdd(terms[key].coeff, t.coeff);
        if (qIsZero(summed)) {
          delete terms[key];
          count -= 1;
        } else {
          terms[key].coeff = summed;
        }
      } else {
        count += 1;
        if (count > 260) return null;
        const cleanExps = Object.create(null);
        Object.keys(t.exps).forEach(function (k) {
          if (t.exps[k] !== 0) cleanExps[k] = t.exps[k];
        });
        terms[key] = { exps: cleanExps, coeff: t.coeff };
      }
    }
    return { terms: terms };
  }

  function polyConst(q) {
    if (!q || qIsZero(q)) return { terms: Object.create(null) };
    const terms = Object.create(null);
    terms[''] = { exps: Object.create(null), coeff: q };
    return { terms: terms };
  }

  function polyGen(name) {
    const terms = Object.create(null);
    const exps = Object.create(null);
    exps[name] = 1;
    terms[name + '^1'] = { exps: exps, coeff: Q_ONE };
    return { terms: terms };
  }

  function polyIsZero(p) {
    return !p || Object.keys(p.terms).length === 0;
  }

  function polyAdd(a, b) {
    if (!a || !b) return null;
    const list = [];
    Object.keys(a.terms).forEach(function (k) {
      list.push({ exps: a.terms[k].exps, coeff: a.terms[k].coeff });
    });
    Object.keys(b.terms).forEach(function (k) {
      list.push({ exps: b.terms[k].exps, coeff: b.terms[k].coeff });
    });
    return polyFromTerms(list);
  }

  function polyNeg(a) {
    if (!a) return null;
    const list = [];
    Object.keys(a.terms).forEach(function (k) {
      list.push({ exps: a.terms[k].exps, coeff: qNeg(a.terms[k].coeff) });
    });
    return polyFromTerms(list);
  }

  function polySub(a, b) {
    return polyAdd(a, polyNeg(b));
  }

  function polyEqual(a, b) {
    if (!a || !b) return false;
    return polyIsZero(polySub(a, b));
  }

  function polyAsPureRat(p) {
    if (!p) return null;
    const keys = Object.keys(p.terms);
    if (keys.length === 0) return Q_ZERO;
    if (keys.length === 1 && keys[0] === '') return p.terms[''].coeff;
    return null;
  }

  function polyHasUserVars(p) {
    if (!p) return false;
    const keys = Object.keys(p.terms);
    for (let i = 0; i < keys.length; i += 1) {
      const exps = p.terms[keys[i]].exps;
      const names = Object.keys(exps);
      for (let j = 0; j < names.length; j += 1) {
        if (names[j].indexOf('__') !== 0) return true;
      }
    }
    return false;
  }

  function polyHasPi(p) {
    if (!p) return false;
    const keys = Object.keys(p.terms);
    for (let i = 0; i < keys.length; i += 1) {
      if (p.terms[keys[i]].exps.__pi__) return true;
    }
    return false;
  }

  function polyGetAllGenerators(p) {
    const gens = Object.create(null);
    if (!p) return gens;
    Object.keys(p.terms).forEach(function (k) {
      Object.keys(p.terms[k].exps).forEach(function (g) {
        gens[g] = true;
      });
    });
    return gens;
  }

  function polyMul(a, b, radExprMap) {
    if (!a || !b) return null;
    if (polyIsZero(a) || polyIsZero(b)) return polyConst(Q_ZERO);
    const aKeys = Object.keys(a.terms);
    const bKeys = Object.keys(b.terms);
    let acc = polyConst(Q_ZERO);

    for (let i = 0; i < aKeys.length; i += 1) {
      const ta = a.terms[aKeys[i]];
      for (let j = 0; j < bKeys.length; j += 1) {
        const tb = b.terms[bKeys[j]];
        let coeff = qMul(ta.coeff, tb.coeff);
        const exps = Object.create(null);
        Object.keys(ta.exps).forEach(function (g) {
          exps[g] = (exps[g] || 0) + ta.exps[g];
        });
        Object.keys(tb.exps).forEach(function (g) {
          exps[g] = (exps[g] || 0) + tb.exps[g];
        });

        let termPoly = null;
        const extraPolyList = [];
        const gNames = Object.keys(exps);
        for (let gi = 0; gi < gNames.length; gi += 1) {
          const g = gNames[gi];
          const expVal = exps[g];
          if (g.indexOf('__sr_') === 0 && expVal >= 2) {
            const rad = BigInt(g.slice(5));
            const pairs = Math.floor(expVal / 2);
            const rem = expVal % 2;
            const factor = qPowInt(qMake(rad, 1n), pairs);
            if (!factor) return null;
            coeff = qMul(coeff, factor);
            if (rem === 0) delete exps[g];
            else exps[g] = rem;
          } else if (g.indexOf('__cr_') === 0 && expVal >= 3) {
            const crad = BigInt(g.slice(5));
            const triples = Math.floor(expVal / 3);
            const crem = expVal % 3;
            const cfactor = qPowInt(qMake(crad, 1n), triples);
            if (!cfactor) return null;
            coeff = qMul(coeff, cfactor);
            if (crem === 0) delete exps[g];
            else exps[g] = crem;
          } else if (g.indexOf('__esr_') === 0 && expVal >= 2 && radExprMap && radExprMap[g]) {
            const pairsE = Math.floor(expVal / 2);
            const remE = expVal % 2;
            if (remE === 0) delete exps[g];
            else exps[g] = remE;
            for (let pIdx = 0; pIdx < pairsE; pIdx += 1) {
              extraPolyList.push(radExprMap[g]);
            }
          }
        }

        const baseTermExps = Object.create(null);
        Object.keys(exps).forEach(function (g) {
          if (exps[g] !== 0) baseTermExps[g] = exps[g];
        });
        termPoly = polyFromTerms([{ exps: baseTermExps, coeff: coeff }]);
        if (!termPoly) return null;
        for (let ep = 0; ep < extraPolyList.length; ep += 1) {
          termPoly = polyMul(termPoly, extraPolyList[ep], radExprMap);
          if (!termPoly) return null;
        }
        acc = polyAdd(acc, termPoly);
        if (!acc) return null;
      }
    }
    return acc;
  }

  function polyPowInt(p, k, radExprMap) {
    if (!p || !Number.isInteger(k) || k < 0 || k > 16) return null;
    if (k === 0) return polyConst(Q_ONE);
    let res = polyConst(Q_ONE);
    let base = p;
    let e = k;
    while (e > 0) {
      if (e % 2 === 1) {
        res = polyMul(res, base, radExprMap);
        if (!res) return null;
      }
      e = Math.floor(e / 2);
      if (e > 0) {
        base = polyMul(base, base, radExprMap);
        if (!base) return null;
      }
    }
    return res;
  }

  function polyToNum(p, piVal, varEnv) {
    if (!p) return NaN;
    const keys = Object.keys(p.terms);
    let sum = 0;
    for (let i = 0; i < keys.length; i += 1) {
      const term = p.terms[keys[i]];
      let val = qToNum(term.coeff);
      if (!Number.isFinite(val)) return NaN;
      const names = Object.keys(term.exps);
      for (let j = 0; j < names.length; j += 1) {
        const g = names[j];
        const e = term.exps[g];
        let base;
        if (g === '__pi__') {
          base = piVal;
        } else if (g.indexOf('__sr_') === 0) {
          base = Math.sqrt(Number(g.slice(5)));
        } else if (g.indexOf('__cr_') === 0) {
          base = Math.cbrt(Number(g.slice(5)));
        } else if (varEnv && typeof varEnv[g] === 'number') {
          base = varEnv[g];
        } else {
          return NaN;
        }
        val *= Math.pow(base, e);
      }
      sum += val;
    }
    return sum;
  }

  function polyKeyCanonical(p) {
    if (!p) return '';
    const keys = Object.keys(p.terms).sort();
    return keys
      .map(function (k) {
        const t = p.terms[k];
        return (k || '1') + ':' + t.coeff.n.toString() + '/' + t.coeff.d.toString();
      })
      .join('+');
  }

  /* Konwersja AST -> { num, den, denFactors, divByZeroConstant, radExprMap } */
  function astToSymRat(ast, opts) {
    const cfg = opts || {};
    const piMode = cfg.piMode || 'exact';
    const radExprMap = cfg.radExprMap || Object.create(null);
    const collectedDenFactors = [];
    let divByZeroConst = false;

    function convert(node) {
      if (!node) return null;
      switch (node.kind) {
        case 'num': {
          const q = node.text ? qFromDecimalStr(node.text) : qFromDecimalStr(String(node.val));
          if (!q) return null;
          return { num: polyConst(q), den: polyConst(Q_ONE) };
        }
        case 'pi': {
          if (piMode === '3.14') {
            return { num: polyConst(qMake(314n, 100n)), den: polyConst(Q_ONE) };
          }
          return { num: polyGen('__pi__'), den: polyConst(Q_ONE) };
        }
        case 'var':
          return { num: polyGen(node.name), den: polyConst(Q_ONE) };
        case 'neg': {
          const inner = convert(node.arg);
          if (!inner) return null;
          return { num: polyNeg(inner.num), den: inner.den };
        }
        case 'deg': {
          const innerDeg = convert(node.arg);
          if (!innerDeg) return null;
          const piGen = piMode === '3.14' ? polyConst(qMake(314n, 100n)) : polyGen('__pi__');
          const numD = polyMul(innerDeg.num, piGen, radExprMap);
          const denD = polyMul(innerDeg.den, polyConst(qMake(180n, 1n)), radExprMap);
          if (!numD || !denD) return null;
          return { num: numD, den: denD };
        }
        case 'pct': {
          const innerPct = convert(node.arg);
          if (!innerPct) return null;
          const denP = polyMul(innerPct.den, polyConst(qMake(100n, 1n)), radExprMap);
          if (!denP) return null;
          return { num: innerPct.num, den: denP };
        }
        case 'call': {
          if (node.name !== 'sqrt' && node.name !== 'cbrt') return null;
          const argRat = convert(node.arg);
          if (!argRat) return null;
          const argDenConst = polyAsPureRat(argRat.den);
          const argNumConst = polyAsPureRat(argRat.num);
          if (argDenConst && argNumConst) {
            const fullQ = qDiv(argNumConst, argDenConst);
            if (!fullQ) return null;
            if (node.name === 'sqrt') {
              const f = factorSqrtRat(fullQ);
              if (!f) return null;
              let p = polyConst(f.coeff);
              if (f.rad !== 1) p = polyMul(p, polyGen('__sr_' + f.rad), radExprMap);
              return p ? { num: p, den: polyConst(Q_ONE) } : null;
            }
            const fc = factorCbrtRat(fullQ);
            if (!fc) return null;
            let pc = polyConst(fc.coeff);
            if (fc.rad !== 1) pc = polyMul(pc, polyGen('__cr_' + fc.rad), radExprMap);
            return pc ? { num: pc, den: polyConst(Q_ONE) } : null;
          }
          /* Obsługa sqrt(wielomian) ze zmienną tylko dla prostych wielomianów bez zagnieżdżonych innych __esr_ */
          if (node.name === 'sqrt' && cfg.allowExprSqrt && argDenConst && !polyHasUserVars(argRat.den)) {
            const pNorm = polyMul(argRat.num, polyConst(qDiv(Q_ONE, argDenConst)), radExprMap);
            if (!pNorm) return null;
            const gens = polyGetAllGenerators(pNorm);
            const hasNestedExprSqrt = Object.keys(gens).some(function (g) {
              return g.indexOf('__esr_') === 0;
            });
            if (!hasNestedExprSqrt) {
              const gKey = '__esr_' + polyKeyCanonical(pNorm);
              /* Nie tworzymy generatora o nazwie zbyt długiej */
              if (gKey.length <= 80) {
                radExprMap[gKey] = pNorm;
                return { num: polyGen(gKey), den: polyConst(Q_ONE) };
              }
            }
          }
          return null;
        }
        case 'bin': {
          const L = convert(node.left);
          const R = convert(node.right);
          if (!L || !R) return null;
          if (node.op === '+') {
            const n1 = polyMul(L.num, R.den, radExprMap);
            const n2 = polyMul(R.num, L.den, radExprMap);
            const den = polyMul(L.den, R.den, radExprMap);
            const num = polyAdd(n1, n2);
            return num && den ? { num: num, den: den } : null;
          }
          if (node.op === '-') {
            const n1 = polyMul(L.num, R.den, radExprMap);
            const n2 = polyMul(R.num, L.den, radExprMap);
            const den = polyMul(L.den, R.den, radExprMap);
            const num = polySub(n1, n2);
            return num && den ? { num: num, den: den } : null;
          }
          if (node.op === '*') {
            const num = polyMul(L.num, R.num, radExprMap);
            const den = polyMul(L.den, R.den, radExprMap);
            return num && den ? { num: num, den: den } : null;
          }
          if (node.op === '/') {
            if (polyIsZero(R.num)) {
              divByZeroConst = true;
              return null;
            }
            collectedDenFactors.push(R.num);
            const num = polyMul(L.num, R.den, radExprMap);
            const den = polyMul(L.den, R.num, radExprMap);
            return num && den ? { num: num, den: den } : null;
          }
          if (node.op === '^') {
            const expConst = polyAsPureRat(R.num);
            const expDen = polyAsPureRat(R.den);
            if (!expConst || !expDen) return null;
            const expQ = qDiv(expConst, expDen);
            if (!expQ || expQ.d !== 1n) return null;
            const k = Number(expQ.n);
            if (!Number.isInteger(k) || Math.abs(k) > 16) {
              /* Stała bez zmiennych i bez pierwiastków o dużej potędze np. 2501^4: liczmy dokładne BigInt */
              if (
                !polyHasUserVars(L.num) &&
                !polyHasUserVars(L.den) &&
                Math.abs(k) <= 64
              ) {
                const lNumQ = polyAsPureRat(L.num);
                const lDenQ = polyAsPureRat(L.den);
                if (lNumQ && lDenQ) {
                  const baseQ = qDiv(lNumQ, lDenQ);
                  if (baseQ) {
                    const pwr = qPowInt(baseQ, k);
                    if (pwr) return { num: polyConst(pwr), den: polyConst(Q_ONE) };
                  }
                }
              }
              return null;
            }
            if (k < 0) {
              if (polyIsZero(L.num)) {
                divByZeroConst = true;
                return null;
              }
              collectedDenFactors.push(L.num);
              const numP = polyPowInt(L.den, -k, radExprMap);
              const denP = polyPowInt(L.num, -k, radExprMap);
              return numP && denP ? { num: numP, den: denP } : null;
            }
            const numP = polyPowInt(L.num, k, radExprMap);
            const denP = polyPowInt(L.den, k, radExprMap);
            return numP && denP ? { num: numP, den: denP } : null;
          }
          return null;
        }
        default:
          return null;
      }
    }

    const res = convert(ast);
    if (!res) return divByZeroConst ? { divByZeroConstant: true } : null;
    return {
      num: res.num,
      den: res.den,
      denFactors: collectedDenFactors,
      radExprMap: radExprMap,
      divByZeroConstant: false
    };
  }

  /* Podstawienie symboliczne r_sym = N_r / D_r w miejsce zmiennej varName w wielomianie P */
  function evalSymPolyAtVarRat(poly, varName, rootNumPoly, rootDenPoly, radExprMap) {
    if (!poly) return null;
    let maxDeg = 0;
    const keys = Object.keys(poly.terms);
    for (let i = 0; i < keys.length; i += 1) {
      const deg = poly.terms[keys[i]].exps[varName] || 0;
      if (deg > maxDeg) maxDeg = deg;
    }
    if (maxDeg === 0) return { num: poly, den: polyConst(Q_ONE) };
    if (maxDeg > 16) return null;

    let accNum = polyConst(Q_ZERO);
    const denTotal = polyPowInt(rootDenPoly, maxDeg, radExprMap);
    if (!denTotal) return null;

    for (let i = 0; i < keys.length; i += 1) {
      const term = poly.terms[keys[i]];
      const deg = term.exps[varName] || 0;
      const otherExps = Object.create(null);
      Object.keys(term.exps).forEach(function (g) {
        if (g !== varName) otherExps[g] = term.exps[g];
      });
      const coeffPoly = polyFromTerms([{ exps: otherExps, coeff: term.coeff }]);
      if (!coeffPoly) return null;
      const numPow = polyPowInt(rootNumPoly, deg, radExprMap);
      const denPow = polyPowInt(rootDenPoly, maxDeg - deg, radExprMap);
      if (!numPow || !denPow) return null;
      const part = polyMul(polyMul(coeffPoly, numPow, radExprMap), denPow, radExprMap);
      accNum = polyAdd(accNum, part);
      if (!accNum) return null;
    }
    return { num: accNum, den: denTotal };
  }

  /* Algebra wielomianów 1D nad Q (do NWD, redukcji bezkwadratowej i twierdzenia Sturma) */
  function poly1DFromSymPureQ(poly, varName) {
    if (!poly) return null;
    const keys = Object.keys(poly.terms);
    let maxDeg = 0;
    for (let i = 0; i < keys.length; i += 1) {
      const exps = poly.terms[keys[i]].exps;
      const names = Object.keys(exps);
      for (let j = 0; j < names.length; j += 1) {
        if (names[j] !== varName) return null;
      }
      const d = exps[varName] || 0;
      if (d > maxDeg) maxDeg = d;
    }
    const coeffs = [];
    for (let k = 0; k <= maxDeg; k += 1) coeffs.push(Q_ZERO);
    for (let i = 0; i < keys.length; i += 1) {
      const t = poly.terms[keys[i]];
      const d = t.exps[varName] || 0;
      coeffs[d] = qAdd(coeffs[d], t.coeff);
    }
    return poly1DTrim(coeffs);
  }

  function poly1DTrim(coeffs) {
    const out = coeffs.slice();
    while (out.length > 0 && qIsZero(out[out.length - 1])) out.pop();
    return out;
  }

  function poly1DMakeMonic(coeffs) {
    const p = poly1DTrim(coeffs);
    if (p.length === 0) return [];
    const lead = p[p.length - 1];
    return p.map(function (c) {
      return qDiv(c, lead);
    });
  }

  function poly1DSub(a, b) {
    const len = Math.max(a.length, b.length);
    const out = [];
    for (let i = 0; i < len; i += 1) {
      out.push(qSub(a[i] || Q_ZERO, b[i] || Q_ZERO));
    }
    return poly1DTrim(out);
  }

  function poly1DMul(a, b) {
    if (a.length === 0 || b.length === 0) return [];
    const out = [];
    for (let k = 0; k < a.length + b.length - 1; k += 1) out.push(Q_ZERO);
    for (let i = 0; i < a.length; i += 1) {
      if (qIsZero(a[i])) continue;
      for (let j = 0; j < b.length; j += 1) {
        if (qIsZero(b[j])) continue;
        out[i + j] = qAdd(out[i + j], qMul(a[i], b[j]));
      }
    }
    return poly1DTrim(out);
  }

  function poly1DDivMod(a, b) {
    const div = poly1DTrim(b);
    if (div.length === 0) return null;
    const rem = poly1DTrim(a);
    const degB = div.length - 1;
    if (rem.length - 1 < degB) return { q: [], r: rem };
    const quot = [];
    for (let i = 0; i < rem.length - degB; i += 1) quot.push(Q_ZERO);
    const leadB = div[degB];
    for (let k = rem.length - 1; k >= degB; k -= 1) {
      const c = rem[k];
      if (qIsZero(c)) continue;
      const factor = qDiv(c, leadB);
      if (!factor) return null;
      /* Kontrola wielkości liczb BigInt aby nie przeciążyć obliczeń */
      if (bigAbs(factor.n) > 10n ** 36n || factor.d > 10n ** 36n) return null;
      quot[k - degB] = factor;
      for (let j = 0; j <= degB; j += 1) {
        rem[k - degB + j] = qSub(rem[k - degB + j], qMul(factor, div[j]));
      }
    }
    return { q: poly1DTrim(quot), r: poly1DTrim(rem) };
  }

  function poly1DGcd(a, b) {
    let x = poly1DTrim(a);
    let y = poly1DTrim(b);
    let iter = 0;
    while (y.length > 0) {
      iter += 1;
      if (iter > 32) return null;
      const dm = poly1DDivMod(x, y);
      if (!dm) return null;
      x = y;
      y = dm.r;
    }
    return poly1DMakeMonic(x);
  }

  function poly1DDeriv(a) {
    if (a.length <= 1) return [];
    const out = [];
    for (let i = 1; i < a.length; i += 1) {
      out.push(qMul(a[i], qMake(BigInt(i), 1n)));
    }
    return poly1DTrim(out);
  }

  function poly1DSquareFree(a) {
    const p = poly1DMakeMonic(a);
    if (p.length <= 1) return p;
    const dp = poly1DDeriv(p);
    const g = poly1DGcd(p, dp);
    if (!g) return null;
    if (g.length <= 1) return p;
    const dm = poly1DDivMod(p, g);
    return dm ? poly1DMakeMonic(dm.q) : null;
  }

  function sturmSignVariations(seq) {
    let changes = 0;
    let prevSign = 0;
    for (let i = 0; i < seq.length; i += 1) {
      const s = seq[i];
      if (s === 0) continue;
      if (prevSign !== 0 && s !== prevSign) changes += 1;
      prevSign = s;
    }
    return changes;
  }

  /* Twierdzenie Sturma na (-∞, +∞): zwraca liczbę rzeczywistych pierwiastków bezkwadratowego wielomianu nad Q */
  function sturmCountRealRoots1D(a) {
    const p0 = poly1DSquareFree(a);
    if (!p0) return null;
    if (p0.length <= 1) return 0;
    if (p0.length === 2) return 1;
    const p1 = poly1DDeriv(p0);
    const chain = [p0, p1];
    let iter = 0;
    while (chain[chain.length - 1].length > 1) {
      iter += 1;
      if (iter > 32) return null;
      const prev2 = chain[chain.length - 2];
      const prev1 = chain[chain.length - 1];
      const dm = poly1DDivMod(prev2, prev1);
      if (!dm) return null;
      if (dm.r.length === 0) break;
      const negR = dm.r.map(qNeg);
      chain.push(negR);
    }
    const signsNegInf = chain.map(function (poly) {
      const deg = poly.length - 1;
      const lead = poly[deg];
      const leadSign = lead.n > 0n ? 1 : -1;
      return deg % 2 === 0 ? leadSign : -leadSign;
    });
    const signsPosInf = chain.map(function (poly) {
      const lead = poly[poly.length - 1];
      return lead.n > 0n ? 1 : -1;
    });
    return sturmSignVariations(signsNegInf) - sturmSignVariations(signsPosInf);
  }

  /* ========================================================================
     ANALIZA DZIEDZINY WYRAŻEŃ (MIANOWNIKI, PIERWIASTKI, LOGARYTMY, TG/CTG)
     ======================================================================== */
  function splitProductAstFactors(node, out) {
    if (!node) return;
    if (node.kind === 'bin' && node.op === '*') {
      splitProductAstFactors(node.left, out);
      splitProductAstFactors(node.right, out);
    } else if (
      node.kind === 'bin' &&
      node.op === '^' &&
      node.right.kind === 'num' &&
      Number.isInteger(node.right.val) &&
      node.right.val > 0
    ) {
      splitProductAstFactors(node.left, out);
    } else {
      out.push(node);
    }
  }

  function isNegativeConstAst(ast) {
    const v = evaluateScalarMathNode(ast, Math.PI);
    return Number.isFinite(v) && v < -1e-12;
  }

  function isEvenDenomFractionAst(ast) {
    if (!ast) return false;
    const rat = astToSymRat(ast, { piMode: 'exact' });
    if (rat && !rat.divByZeroConstant) {
      const n = polyAsPureRat(rat.num);
      const d = polyAsPureRat(rat.den);
      if (n && d) {
        const q = qDiv(n, d);
        if (q && q.d !== 1n && q.d % 2n === 0n) return true;
        if (q && q.d !== 1n) return false;
      }
    }
    const v = evaluateScalarMathNode(ast, Math.PI);
    return Number.isFinite(v) && !Number.isInteger(v);
  }

  function evaluateScalarMathNode(node, piVal) {
    const meta = getAstMeta(node);
    if (Object.keys(meta.vars).length > 0) return NaN;
    return evalAst(node, {}, { piVal: piVal || Math.PI });
  }

  /* Ekstrakcja jawnych warunków dziedziny zapisanych po przecinku / w nawiasie np. "x, x ≠ 17" lub "x + 2 (dla x ≠ 2)" */
  function splitExpressionAndDomainExclusions(rawStr) {
    const raw = String(rawStr || '').trim();
    if (!raw) return { coreExpr: raw, exclusions: [] };

    /* Sprawdź najpierw czy istnieje wyraźny warunek z ≠, != albo końcowy nawias (dla x ...) */
    if (!/[≠]|!=/.test(raw)) {
      return { coreExpr: raw, exclusions: [] };
    }

    /* Rozbij ewentualne końcowe nawiasy (dla x ≠ ...) lub część po przecinku/średniku/gdzie/dla */
    let core = raw;
    let tail = '';

    const parenTail = raw.match(/^(.*?)\s*\(\s*(?:(?:gdzie|dla)\s+)?([^)]*(?:≠|!=)[^)]*)\)\s*$/i);
    if (parenTail && parenTail[1].trim()) {
      core = parenTail[1].trim();
      tail = parenTail[2].trim();
    } else {
      const sepMatch = raw.match(/^(.*?)\s*(?:[,;]|\b(?:gdzie|dla)\b)\s*((?:(?:gdzie|dla)\s+)?[a-zA-Z0-9\s,;\(\)+*/^.,−-]*?(?:≠|!=)[\s\S]*)$/i);
      if (sepMatch && sepMatch[1].trim()) {
        core = sepMatch[1].trim();
        tail = sepMatch[2].trim();
      }
    }

    if (!tail) return { coreExpr: raw, exclusions: [] };

    tail = tail.replace(/^(?:gdzie|dla)\s+/i, '').trim();
    const pieces = splitTopLevelWords(tail, '\\s*(?:\\boraz\\b|\\bi\\b|;|,)\\s*');
    const exclusions = [];
    for (let i = 0; i < pieces.length; i += 1) {
      const p = normalizeDashes(pieces[i]).trim();
      if (!p) continue;
      const m = p.match(/^(.+?)\s*(?:≠|!=)\s*(.+)$/);
      if (m) {
        const lhsAst = parseMathAst(m[1].trim());
        const rhsAst = parseMathAst(m[2].trim());
        if (!lhsAst || !rhsAst) return { coreExpr: raw, exclusions: [], parseFailed: true };
        exclusions.push({ kind: 'neq', ast: { kind: 'bin', op: '-', left: lhsAst, right: rhsAst } });
      } else {
        /* Obsługa np. "x ≠ 2, -2" -> drugi element to "-2" po lewej zmiennej */
        const prevVar = exclusions.length > 0 ? exclusions[exclusions.length - 1].varAst : null;
        const valAst = parseMathAst(p);
        if (prevVar && valAst) {
          exclusions.push({ kind: 'neq', ast: { kind: 'bin', op: '-', left: prevVar, right: valAst }, varAst: prevVar });
        } else {
          return { coreExpr: raw, exclusions: [], parseFailed: true };
        }
      }
      if (m) {
        exclusions[exclusions.length - 1].varAst = parseMathAst(m[1].trim());
      }
    }
    return { coreExpr: core, exclusions: exclusions };
  }

  function collectDomainConstraints(ast, explicitExclusions) {
    const conds = {
      zeroForbidden: [],
      nonNegRequired: [],
      posRequired: [],
      hasNonPolyConds: false
    };

    function addZeroFactor(node) {
      const factors = [];
      splitProductAstFactors(node, factors);
      for (let i = 0; i < factors.length; i += 1) {
        const f = factors[i];
        if (f && (f.kind === 'neg' || (f.kind === 'call' && (f.name === 'sqrt' || f.name === 'cbrt' || f.name === 'abs')))) {
          addZeroFactor(f.arg);
        } else {
          conds.zeroForbidden.push(f);
        }
      }
    }

    function walk(node, inZeroContext) {
      if (!node) return;
      switch (node.kind) {
        case 'neg':
        case 'deg':
        case 'pct':
          walk(node.arg, false);
          return;
        case 'call':
          if (node.name === 'sqrt') {
            if (inZeroContext) {
              conds.posRequired.push(node.arg);
            } else {
              conds.nonNegRequired.push(node.arg);
            }
            conds.hasNonPolyConds = true;
          } else if (node.name === 'ln' || node.name === 'log') {
            conds.posRequired.push(node.arg);
            conds.hasNonPolyConds = true;
          } else if (node.name === 'tg') {
            conds.zeroForbidden.push({ kind: 'call', name: 'cos', arg: node.arg });
            conds.hasNonPolyConds = true;
          } else if (node.name === 'ctg') {
            conds.zeroForbidden.push({ kind: 'call', name: 'sin', arg: node.arg });
            conds.hasNonPolyConds = true;
          }
          walk(node.arg, false);
          return;
        case 'bin':
          if (node.op === '/') {
            addZeroFactor(node.right);
            if (node.right.kind === 'call' && node.right.name === 'sqrt') {
              conds.posRequired.push(node.right.arg);
            }
            walk(node.left, false);
            walk(node.right, true);
            return;
          }
          if (node.op === '^') {
            if (isNegativeConstAst(node.right)) {
              addZeroFactor(node.left);
              if (node.left.kind === 'call' && node.left.name === 'sqrt') {
                conds.posRequired.push(node.left.arg);
              }
            }
            if (isEvenDenomFractionAst(node.right)) {
              if (isNegativeConstAst(node.right)) {
                conds.posRequired.push(node.left);
              } else {
                conds.nonNegRequired.push(node.left);
              }
              conds.hasNonPolyConds = true;
            }
            walk(node.left, false);
            walk(node.right, false);
            return;
          }
          walk(node.left, false);
          walk(node.right, false);
          return;
        default:
          return;
      }
    }

    walk(ast, false);
    if (Array.isArray(explicitExclusions)) {
      explicitExclusions.forEach(function (ex) {
        if (ex && ex.ast) addZeroFactor(ex.ast);
      });
    }
    return conds;
  }

  /* Ekstrakcja współczynników liczbowych (i symbolicznych dla st.1) wielomianu w 1 zmiennej */
  function extractPoly1DSymbolicCoeffs(symPoly, varName) {
    if (!symPoly) return null;
    const keys = Object.keys(symPoly.terms);
    let maxDeg = 0;
    for (let i = 0; i < keys.length; i += 1) {
      const exps = symPoly.terms[keys[i]].exps;
      const d = exps[varName] || 0;
      if (d > maxDeg) maxDeg = d;
      const names = Object.keys(exps);
      for (let j = 0; j < names.length; j += 1) {
        const g = names[j];
        if (g !== varName && g.indexOf('__') !== 0) return null;
        if (g.indexOf('__esr_') === 0) return null;
      }
    }
    const bucket = [];
    for (let d = 0; d <= maxDeg; d += 1) bucket.push([]);
    for (let i = 0; i < keys.length; i += 1) {
      const t = symPoly.terms[keys[i]];
      const d = t.exps[varName] || 0;
      const cExps = Object.create(null);
      Object.keys(t.exps).forEach(function (g) {
        if (g !== varName) cExps[g] = t.exps[g];
      });
      bucket[d].push({ exps: cExps, coeff: t.coeff });
    }
    const polys = bucket.map(polyFromTerms);
    if (polys.some(function (p) { return !p; })) return null;
    while (polys.length > 0 && polyIsZero(polys[polys.length - 1])) polys.pop();
    return polys;
  }

  /* Wyznacza rzeczywiste pierwiastki (symboliczne + numeryczne) pojedynczego czynnika w 1 zmiennej */
  function extractRealRoots1D(factorAst, varName, evalOpts) {
    const piVal = evalOpts.piVal || Math.PI;
    const piMode = Math.abs(piVal - 3.14) < 1e-6 ? '3.14' : 'exact';
    const roots = [];
    const meta = getAstMeta(factorAst);
    const fVars = Object.keys(meta.vars);
    if (fVars.length === 0) {
      const c = evalAst(factorAst, {}, evalOpts);
      if (Number.isFinite(c) && Math.abs(c) < 1e-12) return { everywhereZero: true, roots: [], resolved: true };
      return { everywhereZero: false, roots: [], resolved: true };
    }

    const symRat = astToSymRat(factorAst, { piMode: piMode });
    if (symRat && !symRat.divByZeroConstant) {
      const symCoeffs = extractPoly1DSymbolicCoeffs(symRat.num, varName);
      if (symCoeffs) {
        const deg = symCoeffs.length - 1;
        if (deg <= 0) {
          return {
            everywhereZero: deg < 0,
            roots: [],
            resolved: true
          };
        }
        const numCoeffs = symCoeffs.map(function (cp) {
          return polyToNum(cp, piVal, {});
        });
        if (deg === 1 && Math.abs(numCoeffs[1]) > 1e-13) {
          roots.push({
            num: -numCoeffs[0] / numCoeffs[1],
            symNum: polyNeg(symCoeffs[0]),
            symDen: symCoeffs[1]
          });
          return { everywhereZero: false, roots: roots, resolved: true, symNumPoly: symRat.num };
        }
        if (deg === 2 && Math.abs(numCoeffs[2]) > 1e-13) {
          const a = numCoeffs[2];
          const b = numCoeffs[1];
          const c = numCoeffs[0];
          const discPoly = polySub(
            polyMul(symCoeffs[1], symCoeffs[1]),
            polyMul(polyConst(qMake(4n, 1n)), polyMul(symCoeffs[2], symCoeffs[0]))
          );
          const discNum = discPoly ? polyToNum(discPoly, piVal, {}) : b * b - 4 * a * c;
          if (discPoly && polyIsZero(discPoly)) {
            roots.push({
              num: -b / (2 * a),
              symNum: polyNeg(symCoeffs[1]),
              symDen: polyMul(polyConst(qMake(2n, 1n)), symCoeffs[2])
            });
            return { everywhereZero: false, roots: roots, resolved: true, symNumPoly: symRat.num };
          }
          if (discNum < -1e-12) {
            return { everywhereZero: false, roots: [], resolved: true, symNumPoly: symRat.num };
          }
          if (discNum >= -1e-12) {
            const sd = Math.sqrt(Math.max(0, discNum));
            const r1 = (-b - sd) / (2 * a);
            const r2 = (-b + sd) / (2 * a);
            roots.push({ num: r1 });
            if (Math.abs(r1 - r2) > 1e-10) roots.push({ num: r2 });
            return { everywhereZero: false, roots: roots, resolved: true, symNumPoly: symRat.num };
          }
        }
        /* Dla wielomianu st >= 3 nad Q używamy Sturma i skanu szerokozakresowego */
        const pureQ = poly1DFromSymPureQ(symRat.num, varName);
        let sturmCount = pureQ ? sturmCountRealRoots1D(pureQ) : null;
        if (sturmCount === 0) {
          return { everywhereZero: false, roots: [], resolved: true, symNumPoly: symRat.num };
        }
        const scanned = scanRealRootsNumeric1D(function (x) {
          return polyToNum(symRat.num, piVal, makeSingleVarEnv(varName, x));
        });
        scanned.forEach(function (rx) {
          roots.push({ num: rx });
        });
        const resolved = sturmCount !== null ? roots.length >= sturmCount : roots.length > 0;
        return {
          everywhereZero: false,
          roots: roots,
          resolved: resolved,
          pureQ: pureQ,
          symNumPoly: symRat.num
        };
      }
    }

    /* Wyrażenie niewymierne / transcendentalne (sin, cos, sqrt(x), ln) */
    const scannedNonPoly = scanRealRootsNumeric1D(function (x) {
      return evalAst(factorAst, makeSingleVarEnv(varName, x), evalOpts);
    });
    scannedNonPoly.forEach(function (rx) {
      roots.push({ num: rx });
    });
    return { everywhereZero: false, roots: roots, resolved: false };
  }

  function makeSingleVarEnv(varName, val) {
    const env = {};
    env[varName] = val;
    return env;
  }

  function scanRealRootsNumeric1D(fn) {
    const grid = [];
    for (let p = -6; p <= 6; p += 1) {
      const base = Math.pow(3, p);
      if (base >= 1e-5 && base <= 2000) {
        grid.push(-base);
        grid.push(base);
      }
    }
    for (let x = -60; x <= 60; x += 0.5) grid.push(x);
    [-500, -250, -100, 100, 250, 500, -1000, 1000].forEach(function (v) {
      grid.push(v);
    });
    grid.push(0);
    const uniq = Array.from(new Set(grid)).sort(function (a, b) {
      return a - b;
    });

    const found = [];
    function pushUnique(r) {
      if (!Number.isFinite(r)) return;
      for (let i = 0; i < found.length; i += 1) {
        if (Math.abs(found[i] - r) <= 1e-7 * Math.max(1, Math.abs(r))) return;
      }
      found.push(r);
    }

    let prevX = null;
    let prevY = NaN;
    for (let i = 0; i < uniq.length; i += 1) {
      const x = uniq[i];
      const y = fn(x);
      if (Number.isFinite(y) && Math.abs(y) < 1e-11) {
        pushUnique(x);
      }
      if (prevX !== null && Number.isFinite(prevY) && Number.isFinite(y)) {
        if ((prevY < 0 && y > 0) || (prevY > 0 && y < 0)) {
          let lo = prevX;
          let hi = x;
          let fLo = prevY;
          for (let it = 0; it < 54; it += 1) {
            const mid = 0.5 * (lo + hi);
            const fMid = fn(mid);
            if (!Number.isFinite(fMid)) break;
            if (Math.abs(fMid) < 1e-14) {
              lo = hi = mid;
              break;
            }
            if ((fLo < 0 && fMid < 0) || (fLo > 0 && fMid > 0)) {
              lo = mid;
              fLo = fMid;
            } else {
              hi = mid;
            }
          }
          pushUnique(0.5 * (lo + hi));
        }
      }
      prevX = x;
      prevY = y;
    }
    return found;
  }

  function isRootMatchedInConstraints(rootInfo, varName, targetConds, targetAst, evalOpts) {
    const piVal = evalOpts.piVal || Math.PI;
    const piMode = Math.abs(piVal - 3.14) < 1e-6 ? '3.14' : 'exact';
    const env = makeSingleVarEnv(varName, rootInfo.num);

    /* 1. Bezpośrednio w docelowym AST daje NaN w tym punkcie (np. pierwiastek parzysty lub dzielenie przez 0) */
    const tv = evalAst(targetAst, env, evalOpts);
    if (!Number.isFinite(tv)) return true;

    /* 2. Symboliczne sprawdzenie zerowania któregokolwiek mianownika lub warunku granicznego celu */
    const allCands = targetConds.zeroForbidden
      .concat(targetConds.posRequired)
      .concat(targetConds.nonNegRequired);

    for (let i = 0; i < allCands.length; i += 1) {
      const cand = allCands[i];
      if (rootInfo.symNum && rootInfo.symDen && !polyIsZero(rootInfo.symDen)) {
        const candRat = astToSymRat(cand, { piMode: piMode });
        if (candRat && !candRat.divByZeroConstant) {
          const evalSym = evalSymPolyAtVarRat(
            candRat.num,
            varName,
            rootInfo.symNum,
            rootInfo.symDen,
            candRat.radExprMap
          );
          if (evalSym && polyIsZero(evalSym.num)) return true;
        }
      }
      const cv = evalAst(cand, env, evalOpts);
      if (!Number.isFinite(cv)) return true;
      /* Dla małego zera w mianowniku uwzględniamy błąd zaokrąglenia np. √2*√2 - 2 */
      const deltaProbe = Math.abs(rootInfo.num) * 1e-6 + 1e-6;
      const cvPlus = evalAst(cand, makeSingleVarEnv(varName, rootInfo.num + deltaProbe), evalOpts);
      const scale = Math.max(1, Math.abs(cvPlus));
      if (Math.abs(cv) <= 1e-9 * scale) return true;
    }
    return false;
  }

  /* Pełna weryfikacja zgodności dziedzin dwóch wyrażeń */
  function checkDomainsCompatible(astE, astU, evalOpts, opts) {
    const cfg = opts || {};
    const expConds = collectDomainConstraints(astE, cfg.expExclusions);
    const usrConds = collectDomainConstraints(astU, cfg.usrExclusions);
    const expVars = Object.keys(getAstMeta(astE).vars).sort();
    const usrVars = Object.keys(getAstMeta(astU).vars).sort();
    if (expVars.length !== usrVars.length) return 'not_equivalent';

    const probePoints = [];

    /* Przypadek 0: brak zmiennych -> sprawdź skończoność i ewentualne wykluczenia stałe */
    if (expVars.length === 0) {
      const ve = evalAst(astE, {}, evalOpts);
      const vu = evalAst(astU, {}, evalOpts);
      if (Number.isFinite(ve) !== Number.isFinite(vu)) return 'not_equivalent';
      return 'compatible';
    }

    /* Przypadek 1: jedna zmienna (najczęstsze zadania CKE z dziedziną funkcji) */
    if (expVars.length === 1) {
      const vName = expVars[0];
      const piVal = evalOpts.piVal || Math.PI;
      const piMode = Math.abs(piVal - 3.14) < 1e-6 ? '3.14' : 'exact';

      /* 1a. Symboliczne porównanie wielomianowych mianowników nad Q (Tw. Sturma) gdy brak niewymiernych/funkcji */
      const pureQListE = [];
      const pureQListU = [];
      let allExpPureQ = !expConds.hasNonPolyConds;
      let allUsrPureQ = !usrConds.hasNonPolyConds;

      if (allExpPureQ) {
        for (let i = 0; i < expConds.zeroForbidden.length; i += 1) {
          const r = astToSymRat(expConds.zeroForbidden[i], { piMode: piMode });
          const pq = r && !r.divByZeroConstant ? poly1DFromSymPureQ(r.num, vName) : null;
          if (!pq) {
            allExpPureQ = false;
            break;
          }
          if (pq.length === 0) return 'not_equivalent';
          if (pq.length > 1) pureQListE.push(pq);
        }
      }
      if (allUsrPureQ) {
        for (let i = 0; i < usrConds.zeroForbidden.length; i += 1) {
          const r = astToSymRat(usrConds.zeroForbidden[i], { piMode: piMode });
          const pq = r && !r.divByZeroConstant ? poly1DFromSymPureQ(r.num, vName) : null;
          if (!pq) {
            allUsrPureQ = false;
            break;
          }
          if (pq.length === 0) return 'not_equivalent';
          if (pq.length > 1) pureQListU.push(pq);
        }
      }

      if (allExpPureQ && allUsrPureQ) {
        let prodE = [Q_ONE];
        pureQListE.forEach(function (pq) {
          prodE = poly1DMul(prodE, pq);
        });
        let prodU = [Q_ONE];
        pureQListU.forEach(function (pq) {
          prodU = poly1DMul(prodU, pq);
        });
        const sfE = poly1DSquareFree(prodE);
        const sfU = poly1DSquareFree(prodU);
        if (sfE && sfU) {
          const g = poly1DGcd(sfE, sfU);
          if (g) {
            const remE = poly1DDivMod(sfE, g);
            const remU = poly1DDivMod(sfU, g);
            if (remE && remU) {
              const cntE = sturmCountRealRoots1D(remE.q);
              const cntU = sturmCountRealRoots1D(remU.q);
              if (cntE !== null && cntU !== null) {
                return cntE === 0 && cntU === 0 ? 'compatible' : 'not_equivalent';
              }
            }
          }
        }
      }

      /* 1b. Ogólna analiza czynników (ułamki, pierwiastki, logarytmy, tg/ctg) */
      let anyUnresolved = false;

      function inspectSide(sideConds, otherConds, sideAst, otherAst) {
        for (let i = 0; i < sideConds.zeroForbidden.length; i += 1) {
          const fInfo = extractRealRoots1D(sideConds.zeroForbidden[i], vName, evalOpts);
          if (fInfo.everywhereZero) return 'not_equivalent';
          if (!fInfo.resolved) anyUnresolved = true;
          for (let r = 0; r < fInfo.roots.length; r += 1) {
            const root = fInfo.roots[r];
            probePoints.push(root.num);
            probePoints.push(root.num - 0.05);
            probePoints.push(root.num + 0.05);
            if (!isRootMatchedInConstraints(root, vName, otherConds, otherAst, evalOpts)) {
              return 'not_equivalent';
            }
          }
        }

        const boundConds = sideConds.nonNegRequired.concat(sideConds.posRequired);
        for (let i = 0; i < boundConds.length; i += 1) {
          const bInfo = extractRealRoots1D(boundConds[i], vName, evalOpts);
          for (let r = 0; r < bInfo.roots.length; r += 1) {
            const rv = bInfo.roots[r].num;
            probePoints.push(rv);
            probePoints.push(rv - 1e-4, rv + 1e-4, rv - 0.1, rv + 0.1, rv - 1, rv + 1, rv - 5, rv + 5);
          }
        }
        return 'ok';
      }

      const sideRes1 = inspectSide(expConds, usrConds, astE, astU);
      if (sideRes1 === 'not_equivalent') return 'not_equivalent';
      const sideRes2 = inspectSide(usrConds, expConds, astU, astE);
      if (sideRes2 === 'not_equivalent') return 'not_equivalent';

      /* Testy graniczne skończoności na zebranych punktach + szerokiej siatce R */
      const wideGrid = [-1000, -100, -25, -17, -10, -5, -4, -3, -2, -1, -0.5, 0, 0.5, 1, 2, 3, 4, 5, 10, 17, 25, 100, 1000];
      const allPts = probePoints.concat(wideGrid);
      for (let i = 0; i < allPts.length; i += 1) {
        const px = allPts[i];
        if (!Number.isFinite(px)) continue;
        const env = makeSingleVarEnv(vName, px);
        const ve = evalAst(astE, env, evalOpts);
        const vu = evalAst(astU, env, evalOpts);
        const eBad =
          !Number.isFinite(ve) ||
          isZeroInConds(expConds, env, evalOpts) ||
          isPointExcludedExplicitly(cfg.expExclusions, env, evalOpts);
        const uBad =
          !Number.isFinite(vu) ||
          isZeroInConds(usrConds, env, evalOpts) ||
          isPointExcludedExplicitly(cfg.usrExclusions, env, evalOpts);
        if (eBad !== uBad) return 'not_equivalent';
      }

      if (anyUnresolved && (expConds.zeroForbidden.length > 0 || usrConds.zeroForbidden.length > 0)) {
        /* Sprawdź, czy poza nierozstrzygniętym czynnikiem mianowniki są identyczne jako SymRat */
        if (!areDenominatorSetsStructurallySame(expConds, usrConds, evalOpts)) {
          return 'needs_review';
        }
      }
      return 'compatible';
    }

    /* Przypadek 2: wiele zmiennych (np. (x² - y²)/(x - y) vs x + y) */
    const multiSlices = [-4.73, -1.61, 0.37, 1.37, 2.63];
    const targetVar = expVars[0];
    function checkMultiSide(condsA, astB) {
      for (let i = 0; i < condsA.zeroForbidden.length; i += 1) {
        const factor = condsA.zeroForbidden[i];
        const fMeta = getAstMeta(factor);
        const fVars = Object.keys(fMeta.vars);
        if (fVars.length === 0) continue;
        for (let sIdx = 0; sIdx < multiSlices.length; sIdx += 1) {
          const baseEnv = {};
          for (let v = 1; v < expVars.length; v += 1) {
            baseEnv[expVars[v]] = multiSlices[(sIdx + v) % multiSlices.length];
          }
          const roots = scanRealRootsNumeric1D(function (xv) {
            const e = Object.assign({}, baseEnv);
            e[targetVar] = xv;
            return evalAst(factor, e, evalOpts);
          });
          for (let r = 0; r < roots.length; r += 1) {
            const pt = Object.assign({}, baseEnv);
            pt[targetVar] = roots[r];
            const vb = evalAst(astB, pt, evalOpts);
            if (Number.isFinite(vb) && !isZeroInConds(collectDomainConstraints(astB), pt, evalOpts)) {
              return 'not_equivalent';
            }
          }
        }
      }
      return 'ok';
    }

    if (checkMultiSide(expConds, astU) === 'not_equivalent') return 'not_equivalent';
    if (checkMultiSide(usrConds, astE) === 'not_equivalent') return 'not_equivalent';

    const multiEnvs = buildProbeEnvs(expVars);
    for (let i = 0; i < multiEnvs.length; i += 1) {
      const ve = evalAst(astE, multiEnvs[i], evalOpts);
      const vu = evalAst(astU, multiEnvs[i], evalOpts);
      if (Number.isFinite(ve) !== Number.isFinite(vu)) return 'not_equivalent';
    }
    if (
      (expConds.zeroForbidden.length > 0 || usrConds.zeroForbidden.length > 0 || expConds.hasNonPolyConds || usrConds.hasNonPolyConds) &&
      !areDenominatorSetsStructurallySame(expConds, usrConds, evalOpts)
    ) {
      return 'needs_review';
    }
    return 'compatible';
  }

  function isPointExcludedExplicitly(exclusions, env, evalOpts) {
    if (!Array.isArray(exclusions) || exclusions.length === 0) return false;
    for (let i = 0; i < exclusions.length; i += 1) {
      const v = evalAst(exclusions[i].ast, env, evalOpts);
      if (Number.isFinite(v) && Math.abs(v) < 1e-10) return true;
    }
    return false;
  }

  function isZeroInConds(conds, env, evalOpts) {
    for (let i = 0; i < conds.zeroForbidden.length; i += 1) {
      const v = evalAst(conds.zeroForbidden[i], env, evalOpts);
      if (!Number.isFinite(v)) return true;
      if (Math.abs(v) <= 1e-9) return true;
    }
    return false;
  }

  function areDenominatorSetsStructurallySame(cE, cU, evalOpts) {
    if (cE.zeroForbidden.length !== cU.zeroForbidden.length) return false;
    if (cE.nonNegRequired.length !== cU.nonNegRequired.length) return false;
    if (cE.posRequired.length !== cU.posRequired.length) return false;
    const piMode = Math.abs((evalOpts.piVal || Math.PI) - 3.14) < 1e-6 ? '3.14' : 'exact';
    function factorListKeys(list) {
      return list
        .map(function (node) {
          const r = astToSymRat(node, { piMode: piMode });
          if (r && !r.divByZeroConstant) return polyKeyCanonical(r.num) + '//' + polyKeyCanonical(r.den);
          return normalizeMathText(JSON.stringify(node));
        })
        .sort();
    }
    const ke = factorListKeys(cE.zeroForbidden);
    const ku = factorListKeys(cU.zeroForbidden);
    for (let i = 0; i < ke.length; i += 1) {
      if (ke[i] !== ku[i]) return false;
    }
    return true;
  }

  function buildProbeEnvs(varNames) {
    const envs = [];
    const nVars = varNames.length;
    for (let idx = 0; idx < SAMPLE_SCALARS.length; idx += 1) {
      const env = {};
      for (let v = 0; v < nVars; v += 1) {
        const pick = (idx * (v + 3) + v * 5) % SAMPLE_SCALARS.length;
        env[varNames[v]] = SAMPLE_SCALARS[pick];
      }
      envs.push(env);
    }
    return envs;
  }

  /* Porównanie w pojedynczym trybie pi ('exact' lub '3.14') łączące analizę symboliczną, dziedzinę i próbkowanie */
  function compareAstsSingleMode(astExpected, astUser, piMode, options) {
    const opts = options || {};
    const expMeta = getAstMeta(astExpected);
    const usrMeta = getAstMeta(astUser);
    const expVars = Object.keys(expMeta.vars).sort();
    const usrVars = Object.keys(usrMeta.vars).sort();
    if (expVars.length !== usrVars.length) return 'not_equivalent';
    for (let i = 0; i < expVars.length; i += 1) {
      if (expVars[i] !== usrVars[i]) return 'not_equivalent';
    }

    const piVal = piMode === '3.14' ? 3.14 : Math.PI;
    const evalOpts = { piVal: piVal };

    /* 1. Warstwa symboliczna (wielomiany, ułamki wymierne, stałe z √ i π) */
    const sharedRadMap = Object.create(null);
    const symE = astToSymRat(astExpected, {
      piMode: piMode,
      allowExprSqrt: true,
      radExprMap: sharedRadMap
    });
    const symU = astToSymRat(astUser, {
      piMode: piMode,
      allowExprSqrt: true,
      radExprMap: sharedRadMap
    });
    let symOutcome = null;
    if (symE && symU) {
      if (symE.divByZeroConstant || symU.divByZeroConstant) {
        return symE.divByZeroConstant && symU.divByZeroConstant ? 'needs_review' : 'not_equivalent';
      }
      const diff = polySub(
        polyMul(symE.num, symU.den, sharedRadMap),
        polyMul(symU.num, symE.den, sharedRadMap)
      );
      if (diff !== null) {
        if (polyIsZero(diff)) {
          symOutcome = 'equivalent';
        } else if (typeof opts.tolerance !== 'number' || expVars.length > 0) {
          symOutcome = 'not_equivalent';
        }
      }
    }

    /* 2. Kontrola dziedziny funkcji (w tym jawne wykluczenia i ułamki/pierwiastki/logarytmy) */
    const domStatus = checkDomainsCompatible(astExpected, astUser, evalOpts, opts);
    if (domStatus === 'not_equivalent') return 'not_equivalent';
    if (symOutcome === 'not_equivalent') return 'not_equivalent';

    /* 3. Stałe liczbowe (brak zmiennych) */
    if (expVars.length === 0) {
      if (symOutcome === 'equivalent' && domStatus === 'compatible') {
        return 'equivalent';
      }
      const vE = evalAst(astExpected, {}, evalOpts);
      const vU = evalAst(astUser, {}, evalOpts);
      if (numsClose(vE, vU, opts.tolerance)) {
        return domStatus === 'compatible' ? 'equivalent' : 'needs_review';
      }

      if (expMeta.hasDeg && !usrMeta.hasDeg) {
        const vEPlain = evalAst(astExpected, {}, { piVal: piVal, standaloneDegreeValue: true });
        if (numsClose(vEPlain, vU, opts.tolerance)) {
          return domStatus === 'compatible' ? 'equivalent' : 'needs_review';
        }
      }
      if (expMeta.hasPct && !usrMeta.hasPct) {
        const vEPercent = evalAst(astExpected, {}, evalOpts) * 100;
        if (numsClose(vEPercent, vU, opts.tolerance)) {
          return domStatus === 'compatible' ? 'equivalent' : 'needs_review';
        }
      }
      return 'not_equivalent';
    }

    /* 4. Funkcje ze zmiennymi — próbkowanie jako weryfikacja wtórna / główna dla wyrażeń transcendentalnych */
    if (domStatus === 'needs_review') return 'needs_review';

    const envs = buildProbeEnvs(expVars);
    let agreed = 0;
    for (let i = 0; i < envs.length; i += 1) {
      const eExcl = isPointExcludedExplicitly(opts.expExclusions, envs[i], evalOpts);
      const uExcl = isPointExcludedExplicitly(opts.usrExclusions, envs[i], evalOpts);
      const vE = evalAst(astExpected, envs[i], evalOpts);
      const vU = evalAst(astUser, envs[i], evalOpts);
      const eUndefined = eExcl || !Number.isFinite(vE);
      const uUndefined = uExcl || !Number.isFinite(vU);
      if (eUndefined !== uUndefined) return 'not_equivalent';
      if (eUndefined) continue;
      if (numsClose(vE, vU, opts.tolerance)) {
        agreed += 1;
      } else {
        return 'not_equivalent';
      }
    }

    if (symOutcome === 'equivalent' && domStatus === 'compatible' && agreed >= 4) {
      return 'equivalent';
    }
    if (symOutcome === 'equivalent' && domStatus === 'compatible' && envs.length > 0 && agreed === 0) {
      /* Dziedzina pusta na wszystkich punktach próbnych: ostrożnie do oceny */
      return 'needs_review';
    }
    if (symOutcome === null && domStatus === 'compatible' && agreed >= 10) {
      return 'equivalent';
    }
    if (agreed < 10) return 'needs_review';
    return 'not_equivalent';
  }

  function areAstsEquivalent(astExpected, astUser, options) {
    const opts = options || {};
    const expMeta = getAstMeta(astExpected);
    const usrMeta = getAstMeta(astUser);

    const exactRes = compareAstsSingleMode(astExpected, astUser, 'exact', opts);
    if (exactRes === 'equivalent') return 'equivalent';

    const hasPiInvolved = expMeta.hasPi || usrMeta.hasPi;
    if (!hasPiInvolved) {
      return exactRes;
    }

    /* Jeśli w zadaniu podano jawną tolerancję liczbową, wynik spoza tolerancji względem dokładnego π pozostaje niepoprawny */
    if (typeof opts.tolerance === 'number') {
      return exactRes;
    }

    /* Gdy kontekst zadania dopuszcza przybliżenie 3,14 (np. allowPiApprox: true) */
    if (opts.allowPiApprox === true) {
      const approxRes = compareAstsSingleMode(astExpected, astUser, '3.14', opts);
      if (approxRes === 'equivalent') return 'equivalent';
      return exactRes === 'needs_review' || approxRes === 'needs_review'
        ? 'needs_review'
        : 'not_equivalent';
    }

    /* Tryb domyślny ścisły: NIE zamieniaj π automatycznie na 3,14.
       Dla wyrażeń liczbowych stałych bez zmiennych, jeśli użytkownik użył szkolnego przybliżenia 3,14 -> 'needs_review' ("Do oceny").
       Dla wzorów funkcji ze zmiennymi (np. V(h), P(x), x + π) zamiana π na 3,14 pozostaje 'not_equivalent'. */
    const hasVars =
      Object.keys(expMeta.vars).length > 0 || Object.keys(usrMeta.vars).length > 0;
    if (!hasVars && !opts.isFunctionFormula) {
      const approxDiag = compareAstsSingleMode(astExpected, astUser, '3.14', opts);
      if (approxDiag === 'equivalent') {
        if (opts.outMeta) opts.outMeta.piApproxDetected = true;
        return 'needs_review';
      }
    }

    return exactRes;
  }

  /* ========================================================================
     PRZEDZIAŁY I NIERÓWNOŚCI LINIOWE
     ======================================================================== */
  function endpointsEqual(a, b) {
    if (a === b) return true;
    if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
    return Math.abs(a - b) <= 1e-9;
  }

  function parseSingleInterval(rawPart) {
    const part = normalizeDashes(rawPart).trim();
    const match = part.match(/^([(\[<])([\s\S]*)([\])>])$/);
    if (!match) return null;

    const leftBr = match[1];
    const inside = match[2].trim();
    const rightBr = match[3];

    if (leftBr === '>' || leftBr === ']' || leftBr === ')') return null;
    if (rightBr === '<' || rightBr === '[' || rightBr === '(') return null;

    const leftClosed = leftBr === '[' || leftBr === '<';
    const rightClosed = rightBr === ']' || rightBr === '>';

    const semiParts = splitByTopLevelSep(inside, ';');
    let rawLeft;
    let rawRight;
    if (semiParts.length === 2) {
      rawLeft = semiParts[0];
      rawRight = semiParts[1];
    } else if (semiParts.length === 1) {
      const commaParts = splitByTopLevelSep(inside, ',');
      if (commaParts.length === 2) {
        rawLeft = commaParts[0];
        rawRight = commaParts[1];
      } else {
        const spaceCommaParts = splitTopLevelWords(inside, ',\\s+');
        if (spaceCommaParts.length !== 2) return null;
        rawLeft = spaceCommaParts[0];
        rawRight = spaceCommaParts[1];
      }
    } else {
      return null;
    }

    const leftVal = evaluateScalarMath(rawLeft);
    const rightVal = evaluateScalarMath(rawRight);
    if (Number.isNaN(leftVal) || Number.isNaN(rightVal)) return null;
    if (leftVal === Infinity || rightVal === -Infinity) return null;
    if (leftVal === -Infinity && leftClosed) return null;
    if (rightVal === Infinity && rightClosed) return null;

    if (leftVal > rightVal + 1e-9) return null;
    if (endpointsEqual(leftVal, rightVal) && !(leftClosed && rightClosed)) {
      return null;
    }

    return {
      left: leftVal,
      leftClosed: leftClosed,
      right: rightVal,
      rightClosed: rightClosed
    };
  }

  function normalizeIntervalSegments(parsed) {
    const copy = parsed.map(function (iv) {
      return Object.assign({}, iv);
    });
    copy.sort(function (a, b) {
      if (!endpointsEqual(a.left, b.left)) return a.left < b.left ? -1 : 1;
      if (a.leftClosed !== b.leftClosed) return a.leftClosed ? -1 : 1;
      return 0;
    });

    const merged = [];
    for (let i = 0; i < copy.length; i += 1) {
      const curr = copy[i];
      if (merged.length === 0) {
        merged.push(curr);
        continue;
      }
      const prev = merged[merged.length - 1];
      const overlaps = prev.right === Infinity || curr.left < prev.right - 1e-9;
      const touches = endpointsEqual(curr.left, prev.right) && (prev.rightClosed || curr.leftClosed);
      if (overlaps || touches) {
        if (curr.right > prev.right + 1e-9) {
          prev.right = curr.right;
          prev.rightClosed = curr.rightClosed;
        } else if (endpointsEqual(curr.right, prev.right)) {
          prev.rightClosed = prev.rightClosed || curr.rightClosed;
        }
      } else {
        merged.push(curr);
      }
    }
    return merged;
  }

  function parseInequalityAsInterval(rawExpr) {
    let s = normalizeDashes(rawExpr)
      .replace(/[\u00A0\u200B]/g, ' ')
      .replace(/≤/g, '<=')
      .replace(/≥/g, '>=')
      .trim();

    /* Nierówność podwójna: a < x < b lub a <= x <= b */
    const doubleMatch = s.match(/^(.+?)\s*(<=|<)\s*([a-zA-Z])\s*(<=|<)\s*(.+)$/);
    if (doubleMatch) {
      const l = evaluateScalarMath(doubleMatch[1]);
      const r = evaluateScalarMath(doubleMatch[5]);
      if (Number.isNaN(l) || Number.isNaN(r) || l > r + 1e-9) return null;
      const lc = doubleMatch[2] === '<=';
      const rc = doubleMatch[4] === '<=';
      if (endpointsEqual(l, r) && !(lc && rc)) return null;
      return {
        interval: { left: l, leftClosed: lc, right: r, rightClosed: rc },
        varName: doubleMatch[3].toLowerCase()
      };
    }

    const singleRight = s.match(/^([a-zA-Z])\s*(<=|>=|<|>)\s*(.+)$/);
    if (singleRight) {
      const v = evaluateScalarMath(singleRight[3]);
      if (Number.isNaN(v)) return null;
      const op = singleRight[2];
      if (op === '>' || op === '>=') {
        if (v === Infinity) return null;
        return {
          interval: { left: v, leftClosed: op === '>=' && Number.isFinite(v), right: Infinity, rightClosed: false },
          varName: singleRight[1].toLowerCase()
        };
      }
      if (v === -Infinity) return null;
      return {
        interval: { left: -Infinity, leftClosed: false, right: v, rightClosed: op === '<=' && Number.isFinite(v) },
        varName: singleRight[1].toLowerCase()
      };
    }

    const singleLeft = s.match(/^(.+?)\s*(<=|>=|<|>)\s*([a-zA-Z])$/);
    if (singleLeft) {
      const v = evaluateScalarMath(singleLeft[1]);
      if (Number.isNaN(v)) return null;
      const op = singleLeft[2];
      if (op === '<' || op === '<=') {
        if (v === Infinity) return null;
        return {
          interval: { left: v, leftClosed: op === '<=' && Number.isFinite(v), right: Infinity, rightClosed: false },
          varName: singleLeft[3].toLowerCase()
        };
      }
      if (v === -Infinity) return null;
      return {
        interval: { left: -Infinity, leftClosed: false, right: v, rightClosed: op === '>=' && Number.isFinite(v) },
        varName: singleLeft[3].toLowerCase()
      };
    }

    return null;
  }

  function parseIntervalSetWithMeta(rawInput) {
    let s = normalizeDashes(rawInput).replace(/[\u00A0\u200B]/g, ' ').trim();
    if (!s) return null;

    /* Odrzuć zanegowaną przynależność */
    if (/∉|\\notin\b|\bnie\s+nale[żz]y\b|\bnie\s+jest\s+elementem\b/i.test(s)) {
      return null;
    }

    s = normalizeInfinitySymbols(s).replace(/\\cup\b/gi, '∪').replace(/\\in\b/gi, '∈');

    let prefixVar = null;
    const prefixMatch = s.match(
      /^(?:([a-zA-Z](?:\([a-zA-Z]\))?|zw|d)\s*(?:∈|nale[żz]y\s+do(?:\s+(?:przedzia[łl]u|zbioru))?|nalezy\s+do(?:\s+(?:przedzia[łl]u|zbioru))?|jest\s+elementem(?:\s+(?:zbioru|przedzia[łl]u))?|=)\s*|(?:∈|nale[żz]y\s+do(?:\s+(?:przedzia[łl]u|zbioru))?|jest\s+elementem(?:\s+(?:zbioru|przedzia[łl]u))?)\s*)/i
    );
    if (prefixMatch) {
      if (prefixMatch[1]) prefixVar = prefixMatch[1].toLowerCase();
      s = s.slice(prefixMatch[0].length).trim();
    }

    if (!s) return null;
    if (/^(?:∅|zbi[oó]r\s+pusty)$/i.test(s)) return { varName: prefixVar, intervals: [] };
    if (/^(?:ℝ|R)$/.test(s)) {
      return {
        varName: prefixVar,
        intervals: [{ left: -Infinity, leftClosed: false, right: Infinity, rightClosed: false }]
      };
    }

    const rawSegments = splitTopLevelWords(s, '\\s*(?:∪|∨|\\blub\\b|\\bu\\b)\\s*');
    const parsed = [];
    for (let i = 0; i < rawSegments.length; i += 1) {
      const single = parseSingleInterval(rawSegments[i]);
      if (single) {
        parsed.push(single);
        continue;
      }
      const ineq = parseInequalityAsInterval(rawSegments[i]);
      if (!ineq) return null;
      if (!prefixVar && ineq.varName) prefixVar = ineq.varName;
      parsed.push(ineq.interval);
    }

    return {
      varName: prefixVar,
      intervals: normalizeIntervalSegments(parsed)
    };
  }

  function parseIntervalSet(rawInput) {
    const res = parseIntervalSetWithMeta(rawInput);
    return res ? res.intervals : null;
  }

  function areIntervalSetsEqual(setA, setB) {
    if (!Array.isArray(setA) || !Array.isArray(setB)) return false;
    if (setA.length !== setB.length) return false;
    for (let i = 0; i < setA.length; i += 1) {
      const a = setA[i];
      const b = setB[i];
      if (a.leftClosed !== b.leftClosed || a.rightClosed !== b.rightClosed) return false;
      if (!endpointsEqual(a.left, b.left) || !endpointsEqual(a.right, b.right)) return false;
    }
    return true;
  }

  /* ========================================================================
     ZBIORY ROZWIĄZAŃ PARAMETRYCZNYCH (ROWNANIA TRYGONOMETRYCZNE) I SKOŃCZONE
     ======================================================================== */
  function extractParamCondition(rawStr) {
    let s = normalizeMathText(rawStr);
    let cond = { declared: false, validIntSet: true, paramName: null };

    /* Sprawdź obecność złych ograniczeń parametru k (np. k ∈ R, k ∈ N, k > 0) */
    const condRegex = /(?:[,;]?\s*(?:\(\s*)?(?:dla(?:\s+ka[żz]dego)?|gdzie)?\s*([knmc])\s*(?:∈|nale[żz]y|=|<|>|<=|>=)\s*([^)]+)\)?)\s*$/i;
    const m = s.match(condRegex);
    if (m) {
      const pName = m[1].toLowerCase();
      const setExpr = m[2].trim();
      const fullTail = m[0];
      /* Obetnij ogon warunku tylko jeśli to faktycznie warunek (ma ∈ lub Z/R/N/gdzie/dla/nierówność) */
      if (/gdzie|dla|∈|ℤ|ℝ|ℕ|\b[ZRC]\b|[<>]/i.test(fullTail)) {
        cond.declared = true;
        cond.paramName = pName;
        const isIntZ = /^(?:ℤ|Z|C)(?:\s*[-+]?.*)?$/i.test(setExpr);
        const hasDisallowedSet = /ℝ|\bR\b|ℕ|\bN\b|[<>]|\(|\)|\[|\]/i.test(setExpr);
        cond.validIntSet = isIntZ && !hasDisallowedSet;
        s = s.slice(0, m.index).replace(/[,;]\s*$/, '').trim();
      }
    }

    return { body: s, condition: cond };
  }

  function expandPlusMinus(branchStr) {
    if (branchStr.indexOf('±') === -1 && branchStr.indexOf('∓') === -1) return [branchStr];
    return [
      branchStr.replace(/±/g, '+').replace(/∓/g, '-'),
      branchStr.replace(/±/g, '-').replace(/∓/g, '+')
    ];
  }

  function parseTrigBranchFamily(rawBranch, declaredParam, defaultLhsVar) {
    let branch = rawBranch.trim();
    if (!branch) return null;
    if (branch.indexOf('=') !== -1) {
      const eqParts = splitByTopLevelSep(branch, '=');
      if (eqParts.length !== 2) return null;
      const lhs = eqParts[0].trim();
      const rhs = eqParts[1].trim();
      if (lhs === defaultLhsVar) {
        branch = rhs;
      } else if (rhs === defaultLhsVar) {
        branch = lhs;
      } else {
        return null;
      }
    }

    const ast = parseMathAst(branch);
    if (!ast) return null;
    const meta = getAstMeta(ast);
    const vars = Object.keys(meta.vars);
    let paramVar = declaredParam || 'k';
    if (vars.length > 1) return null;
    if (vars.length === 1) {
      if (declaredParam && vars[0] !== declaredParam) return null;
      if (['k', 'n', 'm', 'l', 'c'].indexOf(vars[0].toLowerCase()) === -1) return null;
      paramVar = vars[0];
    }

    function extractLinear(piValue) {
      const env0 = {};
      env0[paramVar] = 0;
      const env1 = {};
      env1[paramVar] = 1;
      const env2 = {};
      env2[paramVar] = 2;
      const opts = { piVal: piValue };
      const v0 = evalAst(ast, env0, opts);
      const v1 = evalAst(ast, env1, opts);
      const v2 = evalAst(ast, env2, opts);
      if (!Number.isFinite(v0) || !Number.isFinite(v1) || !Number.isFinite(v2)) return null;
      const step = v1 - v0;
      const step2 = v2 - v1;
      if (Math.abs(step - step2) > 1e-7 * Math.max(1, Math.abs(step))) return null;
      return { base: v0, period: Math.abs(step), hasPi: meta.hasPi };
    }

    const exact = extractLinear(Math.PI);
    if (!exact) return null;
    const approx314 = extractLinear(3.14);
    return { exact: exact, approx314: approx314, hasPi: meta.hasPi };
  }

  function pointInFamily(x, fam, use314) {
    const f = use314 ? fam.approx314 : fam.exact;
    if (f.period < 1e-9) return Math.abs(x - f.base) <= 1e-6;
    const k = (x - f.base) / f.period;
    const nearest = Math.round(k);
    return Math.abs(k - nearest) * f.period <= 1e-6 * Math.max(1, f.period);
  }

  function parseTrigSolutionSet(rawStr) {
    const extracted = extractParamCondition(rawStr);
    if (!extracted.condition.validIntSet) return { invalidCondition: true };
    const body = convertSingleDecimalCommas(extracted.body);
    if (!body) return null;

    const rawBranches = splitTopLevelWords(body, '\\s*(?:lub|∨|,|;)\\s*');
    if (rawBranches.length === 0) return null;

    let lhsVar = 'x';
    const firstEq = splitByTopLevelSep(rawBranches[0], '=');
    if (firstEq.length === 2 && /^[a-zA-Z]$/.test(firstEq[0].trim())) {
      lhsVar = firstEq[0].trim();
    }

    const families = [];
    for (let i = 0; i < rawBranches.length; i += 1) {
      const expanded = expandPlusMinus(rawBranches[i]);
      for (let e = 0; e < expanded.length; e += 1) {
        const fam = parseTrigBranchFamily(expanded[e], extracted.condition.paramName, lhsVar);
        if (!fam) return null;
        families.push(fam);
      }
    }

    /* Zbiór parametryczny jest sensowny gdy przynajmniej jedna gałąź ma okres > 0 albo zadeklarowano param */
    const hasPeriodic = families.some(function (f) {
      return f.exact.period > 1e-9;
    });
    if (!hasPeriodic && !extracted.condition.declared) return null;

    return { lhsVar: lhsVar, families: families, condition: extracted.condition };
  }

  function areTrigSolutionSetsEqual(setExp, setUsr, trigOpts) {
    const cfg = trigOpts || {};
    if (!setExp || !setUsr || setExp.invalidCondition || setUsr.invalidCondition) return 'not_equivalent';
    if (setExp.lhsVar !== setUsr.lhsVar) return 'not_equivalent';

    function checkMode(use314) {
      for (let i = 0; i < setExp.families.length; i += 1) {
        const fam = use314 ? setExp.families[i].approx314 : setExp.families[i].exact;
        for (let k = -15; k <= 15; k += 1) {
          const x = fam.base + fam.period * k;
          const covered = setUsr.families.some(function (uf) {
            return pointInFamily(x, uf, use314);
          });
          if (!covered) return false;
        }
      }
      for (let i = 0; i < setUsr.families.length; i += 1) {
        const fam = use314 ? setUsr.families[i].approx314 : setUsr.families[i].exact;
        for (let k = -15; k <= 15; k += 1) {
          const x = fam.base + fam.period * k;
          const covered = setExp.families.some(function (ef) {
            return pointInFamily(x, ef, use314);
          });
          if (!covered) return false;
        }
      }
      return true;
    }

    if (checkMode(false)) return 'equivalent';

    const involvesPi =
      setExp.families.some(function (f) { return f.hasPi; }) ||
      setUsr.families.some(function (f) { return f.hasPi; });
    if (!involvesPi) return 'not_equivalent';

    if (cfg.allowPiApprox === true) {
      return checkMode(true) ? 'equivalent' : 'not_equivalent';
    }

    if (checkMode(true)) {
      if (cfg.outMeta) cfg.outMeta.piApproxDetected = true;
      return 'needs_review';
    }
    return 'not_equivalent';
  }

  /* ========================================================================
     RÓWNANIA IMPLICITNE ORAZ FUNKCJE / PRZYPISANIA
     ======================================================================== */
  function stripGreekAngleNames(ast) {
    /* Zbiera kolejno użyte greckie kąty w wyrażeniu do mapowania bijektywnego */
    const seen = [];
    function walk(node) {
      if (!node) return;
      if (node.kind === 'var' && GREEK_ANGLE_NAMES.indexOf(node.name) !== -1) {
        if (seen.indexOf(node.name) === -1) seen.push(node.name);
      } else if (node.kind === 'neg' || node.kind === 'deg' || node.kind === 'pct' || node.kind === 'call') {
        walk(node.arg);
      } else if (node.kind === 'bin') {
        walk(node.left);
        walk(node.right);
      }
    }
    walk(ast);
    return seen;
  }

  function renameAstVars(ast, varMap) {
    if (!ast) return null;
    if (ast.kind === 'var') {
      return { kind: 'var', name: varMap[ast.name] || ast.name };
    }
    if (ast.kind === 'neg' || ast.kind === 'deg' || ast.kind === 'pct') {
      return { kind: ast.kind, arg: renameAstVars(ast.arg, varMap) };
    }
    if (ast.kind === 'call') {
      return { kind: 'call', name: ast.name, arg: renameAstVars(ast.arg, varMap) };
    }
    if (ast.kind === 'bin') {
      return {
        kind: 'bin',
        op: ast.op,
        left: renameAstVars(ast.left, varMap),
        right: renameAstVars(ast.right, varMap)
      };
    }
    return ast;
  }

  function areNamedFuncCallsEquivalent(lhsStrA, lhsStrB) {
    const clean = function (s) {
      return normalizeMathText(s)
        .replace(/\s+/g, '')
        .replace(/^\|([a-z]{2,4})\|$/i, '$1')
        .toLowerCase();
    };
    const a = clean(lhsStrA);
    const b = clean(lhsStrB);
    if (a === b) return true;

    /* P(x) vs P lub y dla funkcji; a = ... vs a */
    const fa = a.match(/^([a-z_][a-z0-9_]*)\(([^)]+)\)$/);
    const fb = b.match(/^([a-z_][a-z0-9_]*)\(([^)]+)\)$/);
    if (fa && fb) {
      if (fa[1] === fb[1]) {
        const argA = parseMathAst(fa[2]);
        const argB = parseMathAst(fb[2]);
        if (argA && argB && areAstsEquivalent(argA, argB, { allowPiApprox: false }) === 'equivalent') {
          return true;
        }
      }
      /* cos beta vs cos alfa */
      if (fa[1] === fb[1] && TRIG_FUNCTIONS[fa[1]]) {
        if (
          GREEK_ANGLE_NAMES.indexOf(fa[2]) !== -1 &&
          GREEK_ANGLE_NAMES.indexOf(fb[2]) !== -1
        ) {
          return { angleFrom: fb[2], angleTo: fa[2] };
        }
      }
    }

    /* cos beta vs cos alpha (bez nawiasów po normalize) */
    const ta = a.match(/^(sin|cos|tg|tan|ctg|cot)\(?([a-z]+)\)?$/);
    const tb = b.match(/^(sin|cos|tg|tan|ctg|cot)\(?([a-z]+)\)?$/);
    if (ta && tb) {
      const f1 = ta[1] === 'tan' ? 'tg' : ta[1] === 'cot' ? 'ctg' : ta[1];
      const f2 = tb[1] === 'tan' ? 'tg' : tb[1] === 'cot' ? 'ctg' : tb[1];
      if (
        f1 === f2 &&
        GREEK_ANGLE_NAMES.indexOf(ta[2]) !== -1 &&
        GREEK_ANGLE_NAMES.indexOf(tb[2]) !== -1
      ) {
        return { angleFrom: tb[2], angleTo: ta[2] };
      }
    }

    /* P(x) vs y lub P */
    if (fa && (b === fa[1] || (fa[2] === 'x' && b === 'y'))) return true;
    if (fb && (a === fb[1] || (fb[2] === 'x' && a === 'y'))) return true;

    return false;
  }

  function checkSymbolicEquationProportionality(diff1Ast, diff2Ast, piMode, requirePositiveRatio) {
    const radMap = Object.create(null);
    const s1 = astToSymRat(diff1Ast, { piMode: piMode, radExprMap: radMap });
    const s2 = astToSymRat(diff2Ast, { piMode: piMode, radExprMap: radMap });
    if (!s1 || !s2 || s1.divByZeroConstant || s2.divByZeroConstant) return null;

    const p1 = polyMul(s1.num, s2.den, radMap);
    const p2 = polyMul(s2.num, s1.den, radMap);
    if (!p1 || !p2) return null;
    const keys1 = Object.keys(p1.terms).sort();
    const keys2 = Object.keys(p2.terms).sort();
    if (keys1.length === 0 || keys1.length !== keys2.length) return false;
    for (let i = 0; i < keys1.length; i += 1) {
      if (keys1[i] !== keys2[i]) return false;
    }
    const leadKey = keys1[0];
    const ratio = qDiv(p1.terms[leadKey].coeff, p2.terms[leadKey].coeff);
    if (!ratio || qIsZero(ratio)) return false;
    if (requirePositiveRatio && ratio.n <= 0n) return false;
    const scaled = polyMul(polyConst(ratio), p2, radMap);
    return polyEqual(p1, scaled);
  }

  function areImplicitEquationsEquivalent(astL1, astR1, astL2, astR2, eqOpts) {
    const reqOpts = eqOpts || {};
    const diff1 = { kind: 'bin', op: '-', left: astL1, right: astR1 };
    const diff2 = { kind: 'bin', op: '-', left: astL2, right: astR2 };
    const meta1 = getAstMeta(diff1);
    const meta2 = getAstMeta(diff2);
    const vars1 = Object.keys(meta1.vars).sort();
    const vars2 = Object.keys(meta2.vars).sort();
    if (vars1.length === 0 || vars1.length !== vars2.length) return false;
    for (let i = 0; i < vars1.length; i += 1) {
      if (vars1[i] !== vars2[i]) return false;
    }

    const piModes = reqOpts.allowPiApprox && (meta1.hasPi || meta2.hasPi) ? ['exact', '3.14'] : ['exact'];
    const envs = buildProbeEnvs(vars1);

    for (let m = 0; m < piModes.length; m += 1) {
      const piMode = piModes[m];
      const piVal = piMode === '3.14' ? 3.14 : Math.PI;
      const symEq = checkSymbolicEquationProportionality(diff1, diff2, piMode, reqOpts.requirePositiveRatio);
      if (symEq === false) continue;

      const opts = { piVal: piVal };
      let baseRatio = null;
      let nonZeroCount = 0;
      let valid = true;

      for (let i = 0; i < envs.length; i += 1) {
        const v1 = evalAst(diff1, envs[i], opts);
        const v2 = evalAst(diff2, envs[i], opts);
        if (!Number.isFinite(v1) || !Number.isFinite(v2)) continue;
        if (Math.abs(v1) < 1e-12 && Math.abs(v2) < 1e-12) continue;
        if (Math.abs(v1) < 1e-12 || Math.abs(v2) < 1e-12) {
          valid = false;
          break;
        }
        nonZeroCount += 1;
        const ratio = v1 / v2;
        if (baseRatio === null) {
          baseRatio = ratio;
        } else if (!numsClose(ratio, baseRatio)) {
          valid = false;
          break;
        }
      }

      if (valid && nonZeroCount >= 8 && baseRatio !== null && Math.abs(baseRatio) > 1e-12) {
        if (reqOpts.requirePositiveRatio && baseRatio <= 0) {
          continue;
        }
        if (symEq === true || symEq === null) return true;
      }
    }

    return false;
  }

  function stripOptionalUnit(rawStr) {
    let s = normalizeDashes(rawStr).replace(/\s+/g, ' ').trim();
    let unit = '';
    const unitMatch = s.match(
      /\s+(m²|m\^2|m2|cm²|cm\^2|dm²|dm\^2|km|cm|dm|mm|m|zł|zl|pln|stopni|mC|milikulombów|milikulombow|°C|C|biletów ulgowych|biletow ulgowych|dób|dob|dni|klientów|klientow)$/i
    );
    if (unitMatch) {
      unit = unitMatch[1].toLowerCase().replace(/\^2|2$/, '²');
      s = s.slice(0, unitMatch.index).trim();
    }
    return { text: s, unit: unit };
  }

  function unitsCompatible(u1, u2) {
    if (!u1 || !u2) return true;
    const norm = function (u) {
      return u
        .replace('zl', 'zł')
        .replace('milikulombów', 'mc')
        .replace('milikulombow', 'mc')
        .replace('°c', 'c');
    };
    return norm(u1) === norm(u2);
  }

  function parsePointTuple(rawStr) {
    let s = normalizeDashes(rawStr).trim();
    const labelMatch = s.match(/^([A-Za-z][A-Za-z0-9_]*)\s*=\s*(.+)$/);
    let label = null;
    if (labelMatch) {
      label = labelMatch[1];
      s = labelMatch[2].trim();
    }
    const paren = s.match(/^\(([\s\S]*)\)$/);
    if (!paren) return null;
    const inside = paren[1].trim();
    let parts = splitByTopLevelSep(inside, ';');
    if (parts.length <= 1) {
      const spaceComma = splitTopLevelWords(inside, ',\\s+');
      const rawComma = splitByTopLevelSep(inside, ',');
      parts = rawComma.length === spaceComma.length ? rawComma : spaceComma;
    }
    if (parts.length < 2) return null;
    const asts = [];
    for (let i = 0; i < parts.length; i += 1) {
      const a = parseMathAst(parts[i]);
      if (!a) return null;
      asts.push(a);
    }
    return { label: label, coords: asts };
  }

  function splitTopLevelInequality(rawStr) {
    const trimmed = String(rawStr || '').trim();
    if (!trimmed || /^<.*>$/.test(trimmed)) return null;
    const s = normalizeMathText(trimmed)
      .replace(/[≥⩾]/g, '>=')
      .replace(/[≤⩽]/g, '<=');
    let depth = 0;
    let found = null;
    for (let i = 0; i < s.length; i += 1) {
      const ch = s[i];
      if (ch === '(' || ch === '[') depth += 1;
      else if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
      else if (depth === 0) {
        const two = s.slice(i, i + 2);
        if (two === '>=' || two === '<=') {
          if (found) return null;
          found = { idx: i, len: 2, op: two };
          i += 1;
        } else if (ch === '>' || ch === '<') {
          if (found) return null;
          found = { idx: i, len: 1, op: ch };
        }
      }
    }
    if (!found) return null;
    const left = s.slice(0, found.idx).trim();
    const right = s.slice(found.idx + found.len).trim();
    if (!left || !right) return null;
    const flipped = found.op === '<' || found.op === '<=';
    return {
      left: flipped ? right : left,
      right: flipped ? left : right,
      strict: found.op === '>' || found.op === '<'
    };
  }

  function isNamedFunctionLhs(lhsStr) {
    const clean = normalizeMathText(lhsStr || '').replace(/\s+/g, '');
    return /^[a-zA-Z_][a-zA-Z0-9_]*\([a-zA-Z][a-zA-Z0-9_,]*\)$/.test(clean);
  }

  function compareSingleClauses(expStr, usrStr, opts) {
    const eDomSplit = splitExpressionAndDomainExclusions(expStr);
    const uDomSplit = splitExpressionAndDomainExclusions(usrStr);
    if (eDomSplit.parseFailed || uDomSplit.parseFailed) return null;

    const eUnit = stripOptionalUnit(eDomSplit.coreExpr);
    const uUnit = stripOptionalUnit(uDomSplit.coreExpr);
    if (!unitsCompatible(eUnit.unit, uUnit.unit)) return 'not_equivalent';

    const exp = eUnit.text;
    const usr = uUnit.text;
    const cmpOptsBase = {
      allowPiApprox: Boolean(opts.allowPiApprox),
      tolerance: opts.tolerance,
      expExclusions: eDomSplit.exclusions,
      usrExclusions: uDomSplit.exclusions,
      outMeta: opts.outMeta
    };

    /* 1. Równanie z dokładnie jednym '=' */
    const eEq = splitByTopLevelSep(exp, '=');
    const uEq = splitByTopLevelSep(usr, '=');

    if (eEq.length === 2 && uEq.length === 2) {
      const lhsPatterns = [
        [eEq[0].trim(), eEq[1].trim(), uEq[0].trim(), uEq[1].trim()],
        [eEq[0].trim(), eEq[1].trim(), uEq[1].trim(), uEq[0].trim()]
      ];
      for (let p = 0; p < lhsPatterns.length; p += 1) {
        const pair = lhsPatterns[p];
        const lMatch = areNamedFuncCallsEquivalent(pair[0], pair[2]);
        if (lMatch) {
          const eAst = parseMathAst(pair[1]);
          let uAst = parseMathAst(pair[3]);
          if (eAst && uAst) {
            if (typeof lMatch === 'object' && lMatch.angleFrom) {
              const map = {};
              map[lMatch.angleFrom] = lMatch.angleTo;
              uAst = renameAstVars(uAst, map);
            }
            const eqRes = areAstsEquivalent(
              eAst,
              uAst,
              Object.assign({}, cmpOptsBase, {
                isFunctionFormula: isNamedFunctionLhs(pair[0]) || isNamedFunctionLhs(pair[2])
              })
            );
            if (eqRes === 'equivalent') return 'equivalent';
            if (eqRes === 'needs_review') return 'needs_review';
            if (!areNamedFuncCallsEquivalent(pair[0], pair[3])) {
              return 'not_equivalent';
            }
          }
        }
      }

      /* Równanie niejawne (np. okrąg lub prosta: (x-6/5)^2+(y+3/5)^2=16/5) */
      const eL = parseMathAst(eEq[0]);
      const eR = parseMathAst(eEq[1]);
      const uL = parseMathAst(uEq[0]);
      const uR = parseMathAst(uEq[1]);
      if (eL && eR && uL && uR) {
        if (areImplicitEquationsEquivalent(eL, eR, uL, uR, { allowPiApprox: Boolean(opts.allowPiApprox) })) {
          return 'equivalent';
        }
        return 'not_equivalent';
      }
    }

    /* 2. Gdy wzorzec ma etykietę (np. P(x) = 2x³/(x²-16) lub V = 128), a uczeń podał samo wyrażenie 2x^3:(x^2-16) lub 128 */
    if (eEq.length === 2 && uEq.length === 1 && opts.allowOmittedLhs) {
      const eAst = parseMathAst(eEq[1]);
      const uAst = parseMathAst(usr);
      if (eAst && uAst) {
        const lhsMeta = parseMathAst(eEq[0]);
        const lhsStrClean = normalizeMathText(eEq[0]).replace(/\s+/g, '');
        const isNamedTarget =
          /^(?:[a-zA-Z0-9_]+\([^)]+\)|\|[A-Z]{2,4}\|)$/.test(lhsStrClean) ||
          (lhsMeta && lhsMeta.kind === 'var') ||
          (lhsMeta && lhsMeta.kind === 'call' && TRIG_FUNCTIONS[lhsMeta.name]);
        if (isNamedTarget) {
          return areAstsEquivalent(
            eAst,
            uAst,
            Object.assign({}, cmpOptsBase, { isFunctionFormula: isNamedFunctionLhs(eEq[0]) })
          );
        }
      }
    }

    /* 2b. Nierówność algebraiczna wielozmiennowa lub jednowymiarowa, np. (x + y)(x - y)² >= 0 */
    const eIneq = splitTopLevelInequality(exp);
    const uIneq = splitTopLevelInequality(usr);
    if (eIneq || uIneq) {
      if (!eIneq || !uIneq || eIneq.strict !== uIneq.strict) return 'not_equivalent';
      const ieL = parseMathAst(eIneq.left);
      const ieR = parseMathAst(eIneq.right);
      const iuL = parseMathAst(uIneq.left);
      const iuR = parseMathAst(uIneq.right);
      if (ieL && ieR && iuL && iuR) {
        return areImplicitEquationsEquivalent(ieL, ieR, iuL, iuR, {
          requirePositiveRatio: true,
          allowPiApprox: Boolean(opts.allowPiApprox)
        })
          ? 'equivalent'
          : 'not_equivalent';
      }
    }

    /* 3. Punkt / krotka, np. C = (11/10, -3/10) lub (32, 4, 1/2) */
    const ptE = parsePointTuple(exp);
    const ptU = parsePointTuple(usr);
    if (ptE && ptU) {
      if (ptE.label && ptU.label && ptE.label.toLowerCase() !== ptU.label.toLowerCase()) {
        return 'not_equivalent';
      }
      if (ptE.coords.length !== ptU.coords.length) return 'not_equivalent';
      let sawPtReview = false;
      for (let i = 0; i < ptE.coords.length; i += 1) {
        const cr = areAstsEquivalent(ptE.coords[i], ptU.coords[i], cmpOptsBase);
        if (cr === 'not_equivalent') return 'not_equivalent';
        if (cr === 'needs_review') sawPtReview = true;
      }
      return sawPtReview ? 'needs_review' : 'equivalent';
    }

    /* 4. Zwykłe wyrażenie / liczba */
    const astE = parseMathAst(exp);
    const astU = parseMathAst(usr);
    if (astE && astU) {
      return areAstsEquivalent(astE, astU, cmpOptsBase);
    }
    if (astE && !astU) {
      const uSpaced = collapsePolishThousands(normalizeDashes(usr)).trim();
      if (/^[-+\d.,*/^()\s]+$/.test(uSpaced) && /\d\s+\d/.test(uSpaced)) {
        return 'not_equivalent';
      }
    }

    return null;
  }

  function splitTrailingAnnotationParen(oa) {
    const trimmed = String(oa || '').trim();
    if (!trimmed.endsWith(')')) return null;
    let depth = 0;
    let openIdx = -1;
    for (let i = trimmed.length - 1; i >= 0; i -= 1) {
      const ch = trimmed[i];
      if (ch === ')') depth += 1;
      else if (ch === '(') {
        depth -= 1;
        if (depth === 0) {
          openIdx = i;
          break;
        }
      }
    }
    if (openIdx <= 0) return null;
    if (!/\s$/.test(trimmed.slice(0, openIdx))) return null;
    const prefix = trimmed.slice(0, openIdx).trim();
    const inner = trimmed.slice(openIdx + 1, -1).trim();
    if (
      !prefix ||
      /[=∈∪+\-*/·:^,;(\|)]$/.test(prefix) ||
      /\b(?:lub|albo|oraz|i|nale[żz]y\s+do|jest\s+elementem)$/i.test(prefix)
    ) {
      return null;
    }
    const isAltVerb =
      /^(?:lub|albo)\s+/i.test(inner) || (/^dla\s+/i.test(inner) && !/[≠]|!=/.test(inner));
    const prefixUnit = stripOptionalUnit(prefix).unit;
    const innerUnit = stripOptionalUnit(inner).unit;
    const isAltUnitScalar =
      Boolean(prefixUnit) &&
      innerUnit === prefixUnit &&
      inner.indexOf(',') === -1 &&
      inner.indexOf(';') === -1 &&
      /^[\d√π−-]/.test(inner);
    if (!isAltVerb && !isAltUnitScalar) return null;
    return { mainPart: prefix, inner: inner };
  }

  function extractCandidateTargets(officialAnswer, acceptedList) {
    const rawList = [];
    if (Array.isArray(acceptedList)) {
      acceptedList.forEach(function (v) {
        if (v && String(v).trim()) rawList.push(String(v).trim());
      });
    }
    if (officialAnswer && String(officialAnswer).trim()) {
      const oa = String(officialAnswer).trim();
      if (!/^Dow[óo]d:/i.test(oa)) {
        /* Obsługa dopisków typu "P = 22,14 (lub 1107/50)", "−4 (dla x = 1)" lub "112,5 dm² (225/2 dm²)" bez ucinania przedziałów/ułamków */
        const splitAnnot = splitTrailingAnnotationParen(oa);
        if (splitAnnot) {
          rawList.push(splitAnnot.mainPart);
          const altMatch = splitAnnot.inner.match(/^(?:lub|albo)\s+(.+)$/i);
          if (altMatch) {
            rawList.push(altMatch[1].trim());
          } else if (
            !/^dla\s+/i.test(splitAnnot.inner) &&
            splitConjunctionClauses(splitAnnot.mainPart) === null
          ) {
            rawList.push(splitAnnot.inner);
          }
        } else {
          rawList.push(oa);
        }
      }
    }

    /* Rozwiń wyłącznie pojedyncze łańcuchy równości typu "|BC| = √52 = 2√13", NIGDY wielozdaniowych "a = 3√6, cos β = 5/14" */
    const expanded = [];
    rawList.forEach(function (cand) {
      expanded.push(cand);
      const eqSegs = splitByTopLevelSep(normalizeDashes(cand), '=');
      if (eqSegs.length === 3 && !/[,;]|\b(?:oraz|lub|albo|i)\b/i.test(cand)) {
        expanded.push(eqSegs[0].trim() + ' = ' + eqSegs[2].trim());
        expanded.push(eqSegs[2].trim());
      }
    });

    return expanded;
  }

  function isProseExplanation(str) {
    const raw = String(str || '').trim();
    if (!raw) return false;
    if (raw.indexOf('\n') !== -1) return true;
    if (raw.length > 160) return true;
    if (/[⇒⇔]/.test(raw)) return true;
    const norm = normalizeMathText(raw)
      .replace(/\b[A-Za-z]_[A-Za-z0-9△]+\b/g, ' ')
      .replace(/\|[A-Z]{2,6}\|/g, ' ')
      .replace(/(\d)([a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ])/g, '$1 $2');
    const cleaned = norm
      .replace(
        /\b(?:gdzie|dla|lub|albo|oraz|i|sin|cos|tg|tan|ctg|cot|ln|log|sqrt|cbrt|abs|pi|alpha|beta|gamma|delta|theta|phi|omega|inf|nieskonczonosc|niesko[ńn]czono[śs][ćc]|minus|plus|nalezy|nale[żz]y|do|jest|elementem|potegi|pot[ęe]gi|kwadratu|pierwiastek|pierwiastki|pierwiastk[oó]w|liczby|calych|ca[łl]ych|calkowitych|ca[łl]kowitych|calkowite|ca[łl]kowite|przez|podzielone|podzielić|podzielic|m[²2]?|cm[²2]?|dm[²2]?|km|mm|z[lł]|pln|stopni|mC|°C|bilet[oó]w|ulgowych|d[oó]b|dni|klient[oó]w|milikulomb[oó]w)\b/gi,
        ''
      )
      .trim();
    return /[a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ]{4,}/.test(cleaned);
  }

  function splitFiniteSetOrDisjunction(rawStr) {
    let s = convertSingleDecimalCommas(normalizeDashes(rawStr).trim());
    const setPrefix = s.match(/^(?:[a-zA-Z]\s*∈\s*)?\{\s*([\s\S]+?)\s*\}$/);
    let varName = null;
    if (setPrefix) {
      const mVar = s.match(/^([a-zA-Z])\s*∈/);
      if (mVar) varName = mVar[1];
      s = setPrefix[1];
    }
    const items = splitTopLevelWords(s, '\\s*(?:lub|∨|,|;)\\s*');
    if (items.length < 2) return null;

    /* Sprawdź czy elementy mają ten sam prefiks "x = ..." albo są punktami / liczbami */
    const astItems = [];
    for (let i = 0; i < items.length; i += 1) {
      let item = items[i].trim();
      const eq = splitByTopLevelSep(item, '=');
      if (eq.length === 2 && /^[a-zA-Z]$/.test(eq[0].trim())) {
        if (!varName) varName = eq[0].trim();
        else if (varName !== eq[0].trim()) return null;
        item = eq[1].trim();
      } else if (eq.length > 1) {
        return null;
      }
      const pt = parsePointTuple(item);
      if (pt) {
        astItems.push({ type: 'point', point: pt });
      } else {
        const ast = parseMathAst(item);
        if (!ast || Object.keys(getAstMeta(ast).vars).length > 0) return null;
        astItems.push({ type: 'scalar', ast: ast });
      }
    }
    return { varName: varName, items: astItems };
  }

  function areFiniteSetsEqual(setA, setB, opts) {
    const cfg = opts || {};
    if (!setA || !setB) return 'not_equivalent';
    if (setA.items.length !== setB.items.length) return 'not_equivalent';
    if (setA.varName && setB.varName && setA.varName !== setB.varName) return 'not_equivalent';

    function checkWithApprox(allowPi) {
      const used = [];
      let sawReview = false;
      const cmpCfg = { allowPiApprox: allowPi, tolerance: cfg.tolerance, outMeta: cfg.outMeta };
      for (let i = 0; i < setA.items.length; i += 1) {
        const a = setA.items[i];
        let matched = false;
        for (let j = 0; j < setB.items.length; j += 1) {
          if (used[j]) continue;
          const b = setB.items[j];
          if (a.type !== b.type) continue;
          if (a.type === 'scalar') {
            const res = areAstsEquivalent(a.ast, b.ast, cmpCfg);
            if (res === 'equivalent') {
              used[j] = true;
              matched = true;
              break;
            }
            if (res === 'needs_review') sawReview = true;
          } else if (a.type === 'point' && a.point.coords.length === b.point.coords.length) {
            let allOk = true;
            for (let c = 0; c < a.point.coords.length; c += 1) {
              const cr = areAstsEquivalent(a.point.coords[c], b.point.coords[c], cmpCfg);
              if (cr !== 'equivalent') {
                if (cr === 'needs_review') sawReview = true;
                allOk = false;
                break;
              }
            }
            if (allOk) {
              used[j] = true;
              matched = true;
              break;
            }
          }
        }
        if (!matched) return sawReview ? 'needs_review' : 'not_equivalent';
      }
      return 'equivalent';
    }

    return checkWithApprox(Boolean(cfg.allowPiApprox));
  }

  function splitConjunctionClauses(rawStr) {
    const s = convertSingleDecimalCommas(normalizeMathText(rawStr));
    const clauses = splitTopLevelWords(s, '\\s*(?:\\boraz\\b|\\bi\\b|;|,)\\s*');
    if (clauses.length < 2) return null;
    return clauses;
  }

  function compareAgainstSingleCandidate(candStr, userStr, opts) {
    const exp = String(candStr || '').trim();
    const usr = String(userStr || '').trim();
    if (!exp || !usr) return 'not_equivalent';

    /* A. Przedziały / nierówności */
    const expInterval = parseIntervalSetWithMeta(exp);
    const looksLikeIntervalOrInequality =
      Boolean(opts.isInterval) ||
      Boolean(expInterval) ||
      /[∈∪<>≤≥⩽⩾]|nale[żz]y|przedzia|\binf\b|niesko[ńn]czono[śs][ćc]/i.test(usr);

    if (expInterval) {
      const usrInterval = parseIntervalSetWithMeta(usr);
      if (usrInterval && areIntervalSetsEqual(expInterval.intervals, usrInterval.intervals)) {
        if (
          expInterval.varName &&
          usrInterval.varName &&
          expInterval.varName !== usrInterval.varName
        ) {
          return 'not_equivalent';
        }
        return 'equivalent';
      }
      return 'not_equivalent';
    }
    if (opts.isInterval) {
      return 'not_equivalent';
    }

    /* B. Skończone zbiory rozwiązań (np. x = -2 lub x = 2/3 lub x = 2 albo {π/6, π/4, ...}) */
    const expFinite = splitFiniteSetOrDisjunction(exp);
    const usrFinite = splitFiniteSetOrDisjunction(usr);
    if (expFinite && usrFinite) {
      return areFiniteSetsEqual(expFinite, usrFinite, opts);
    }

    /* C. Równania trygonometryczne z parametrem (k ∈ ℤ) */
    const expTrig = parseTrigSolutionSet(exp);
    if (expTrig && !expTrig.invalidCondition) {
      const usrTrig = parseTrigSolutionSet(usr);
      if (!usrTrig) {
        return isProseExplanation(usr) ? 'needs_review' : 'not_equivalent';
      }
      if (usrTrig.invalidCondition) return 'not_equivalent';
      return areTrigSolutionSetsEqual(expTrig, usrTrig, opts);
    }

    /* D. Złożone odpowiedzi wieloczłonowe ("oraz" / "," / ";" np. a = 3√6 oraz cos β = 5/14) */
    const hasExplicitDomTail = splitExpressionAndDomainExclusions(usr).exclusions.length > 0;
    const expClauses = splitConjunctionClauses(exp);
    if (expClauses && !hasExplicitDomTail) {
      const usrClauses = splitConjunctionClauses(usr);
      if (!usrClauses || usrClauses.length !== expClauses.length) {
        return isProseExplanation(usr) ? 'needs_review' : 'not_equivalent';
      }
      const used = [];
      let sawClauseReview = false;
      for (let i = 0; i < expClauses.length; i += 1) {
        let matched = false;
        for (let j = 0; j < usrClauses.length; j += 1) {
          if (used[j]) continue;
          const res = compareSingleClauses(
            expClauses[i],
            usrClauses[j],
            Object.assign({}, opts, { allowOmittedLhs: false })
          );
          if (res === 'equivalent') {
            used[j] = true;
            matched = true;
            break;
          }
          if (res === 'needs_review') sawClauseReview = true;
        }
        if (!matched) {
          if (sawClauseReview || isProseExplanation(usr)) return 'needs_review';
          return 'not_equivalent';
        }
      }
      return 'equivalent';
    }

    /* E. Pojedyncze wyrażenie, punkt lub równanie (w tym okręgi i funkcje wymierne) */
    const singleRes = compareSingleClauses(
      exp,
      usr,
      Object.assign({}, opts, { allowOmittedLhs: true })
    );
    if (singleRes === 'equivalent') return 'equivalent';
    if (singleRes === 'needs_review') return 'needs_review';
    if (singleRes === 'not_equivalent') return 'not_equivalent';

    return looksLikeIntervalOrInequality && !parseIntervalSetWithMeta(usr)
      ? 'not_equivalent'
      : 'needs_review';
  }

  function compareMathAnswers(userResponse, officialAnswer, acceptedList, options) {
    const outMeta = { piApproxDetected: false };
    const opts = Object.assign({}, options || {}, { outMeta: outMeta });
    const usr = String(userResponse || '').trim();
    if (!usr) return { outcome: 'not_equivalent', reason: 'empty' };

    const candidates = extractCandidateTargets(officialAnswer, acceptedList);
    if (candidates.length === 0) {
      return { outcome: 'needs_review', reason: 'no_computable_target' };
    }

    if (isProseExplanation(usr)) {
      return { outcome: 'needs_review', reason: 'prose_explanation' };
    }

    let sawNeedsReview = false;
    for (let i = 0; i < candidates.length; i += 1) {
      const res = compareAgainstSingleCandidate(candidates[i], usr, opts);
      if (res === 'equivalent') {
        return { outcome: 'equivalent', reason: 'mathematical_equivalence' };
      }
      if (res === 'needs_review') {
        sawNeedsReview = true;
      }
    }

    if (sawNeedsReview) {
      return {
        outcome: 'needs_review',
        reason: outMeta.piApproxDetected ? 'pi_approximation_needs_review' : 'indeterminate'
      };
    }

    return {
      outcome: 'not_equivalent',
      reason: 'value_mismatch'
    };
  }

  return {
    normalizeMathText: normalizeMathText,
    parseMathAst: parseMathAst,
    evaluateScalarMath: evaluateScalarMath,
    parseIntervalSet: parseIntervalSet,
    parseIntervalSetWithMeta: parseIntervalSetWithMeta,
    areIntervalSetsEqual: areIntervalSetsEqual,
    parseTrigSolutionSet: parseTrigSolutionSet,
    areTrigSolutionSetsEqual: areTrigSolutionSetsEqual,
    compareMathAnswers: compareMathAnswers
  };
});
