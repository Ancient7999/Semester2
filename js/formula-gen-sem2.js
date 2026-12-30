/**
 * Semester 2 — unlimited formula practice generators.
 *
 * Mirrors the legacy generator architecture:
 *   FORMULA_METADATA + QUESTION_GENERATORS + generateQuestion(keys)
 * exposed as `window.Sem2FormulaGen`, plus SUBJECT sets used by the standalone practice page.
 *
 * Subjects covered (calculation-bearing only):
 *   chem-general          — Chemistry-General  (Ch 2 mole/equations, Ch 3 solutions, Ch 4 acid–base, Ch 5 ΔEN)
 *   chem-practical        — Chemistry-Practical (Lab 2 BMI: metric + imperial)
 *   english-for-medicine  — English for Medicine (Unit 9/10 BMI benchmarks)
 *
 * Every call makes new numbers; all facts/formulas/constants match the Semester 2 Study Notes.
 * No external dependencies. Works in a browser (window) and in Node (module.exports).
 */
(function (global) {
  'use strict';

  const AVOGADRO = 6.02e23;
  const KW = 1e-14;
  const PKA_ACETIC = 4.74;

  /* Atomic masses used in the Semester 2 notes (same rounding). */
  const AM = { H: 1.008, C: 12.01, N: 14.01, O: 16.00, Na: 22.99, S: 32.07, Cl: 35.45, Ca: 40.08 };

  const FORMULA_METADATA = {
    /* ---------- Chemistry-General ---------- */
    cg_moleMass:        { name: 'Mole–mass conversions',   description: 'n = m ÷ MM', variants: ['n from m', 'm from n'], subject: 'chem-general', chapter: 'Ch 2' },
    cg_avogadro:        { name: 'Avogadro conversions',   description: 'N = n × 6.02 × 10²³', variants: ['moles → atoms', 'mass → molecules', 'molecules → moles'], subject: 'chem-general', chapter: 'Ch 2' },
    cg_molarMass:       { name: 'Molar mass',             description: 'MM = Σ (atomic mass × subscript)', variants: ['molar mass of a compound'], subject: 'chem-general', chapter: 'Ch 2' },
    cg_percentComposition: { name: 'Percent composition', description: '% E = (n × E mass ÷ compound MM) × 100', variants: ['% of an element'], subject: 'chem-general', chapter: 'Ch 2' },
    cg_empiricalFormula: { name: 'Empirical → molecular formula', description: 'n = MM ÷ empirical MM; molecular = empirical × n', variants: ['molecular formula from empirical formula and MM'], subject: 'chem-general', chapter: 'Ch 2' },
    cg_percentYield:    { name: 'Percent yield',          description: '% yield = actual ÷ theoretical × 100', variants: ['% yield', 'actual from % yield', 'theoretical from % yield'], subject: 'chem-general', chapter: 'Ch 2' },
    cg_limiting:        { name: 'Limiting reagent',       description: 'compare mol ÷ coefficient; smallest = limiting reagent', variants: ['identify the L.R.', 'moles of product from the L.R.'], subject: 'chem-general', chapter: 'Ch 2' },
    cg_massPercent:     { name: '% w/w',                  description: '% w/w = g solute ÷ g SOLUTION × 100', variants: ['solute + solvent', 'solute + solution', 'mass of solute', 'mass of solution'], subject: 'chem-general', chapter: 'Ch 3' },
    cg_volumePercent:   { name: '% v/v',                  description: '% v/v = mL solute ÷ mL SOLUTION × 100', variants: ['solute + solvent', 'solute + solution', 'volume of solute', 'volume of solution'], subject: 'chem-general', chapter: 'Ch 3' },
    cg_weightVolume:    { name: '% w/v',                  description: '% w/v = g solute ÷ mL SOLUTION × 100', variants: ['% w/v', 'mass of solute', 'volume of solution'], subject: 'chem-general', chapter: 'Ch 3' },
    cg_ppm:             { name: 'ppm & ppb',              description: 'ppm = (g solute ÷ g solution) × 10⁶', variants: ['ppm', 'ppb', 'mass of solute from ppm'], subject: 'chem-general', chapter: 'Ch 3' },
    cg_moleFraction:    { name: 'Mole fraction',          description: 'χ = mol component ÷ total moles', variants: ['two components', 'complement', 'from masses'], subject: 'chem-general', chapter: 'Ch 3' },
    cg_molality:        { name: 'Molality',               description: 'm = mol solute ÷ kg solvent', variants: ['m from mol & kg', 'm from mass', 'mol from m', 'kg solvent', 'mass of solute'], subject: 'chem-general', chapter: 'Ch 3' },
    cg_molarity:        { name: 'Molarity',               description: 'M = mol solute ÷ L solution', variants: ['M from mol & L', 'M from mass & mL', 'mol from M & mL'], subject: 'chem-general', chapter: 'Ch 3' },
    cg_massForMolarity: { name: 'Mass for a molar solution', description: 'mass = M × MM × V(mL) ÷ 1000', variants: ['mass to weigh', 'volume from mass'], subject: 'chem-general', chapter: 'Ch 3' },
    cg_dilution:        { name: 'Dilution',               description: 'M₁V₁ = M₂V₂', variants: ['V₁', 'M₂', 'V₂', 'water added'], subject: 'chem-general', chapter: 'Ch 3' },
    cg_normality:       { name: 'Normality & equivalents', description: 'N = n × M; eq wt = MM ÷ n', variants: ['N from M', 'M from N', 'equivalent weight', 'N from mass', 'mass for a target N'], subject: 'chem-general', chapter: 'Ch 4' },
    cg_titration:       { name: 'Titration',              description: 'N₁V₁ = N₂V₂', variants: ['unknown volume', 'unknown normality'], subject: 'chem-general', chapter: 'Ch 4' },
    cg_pH:              { name: 'pH & [H⁺]',              description: 'pH = −log[H⁺]', variants: ['pH from [H⁺]', '[H⁺] from pH', '[OH⁻] from pH', 'pH from [OH⁻]'], subject: 'chem-general', chapter: 'Ch 4' },
    cg_phBase:          { name: 'pH of a strong base',    description: 'pOH = −log[OH⁻]; pH = 14 − pOH', variants: ['pH of a base (n OH⁻)', 'pH from [OH⁻]', 'pOH of a base'], subject: 'chem-general', chapter: 'Ch 4' },
    cg_buffer:          { name: 'Buffer pH',              description: 'pH = pKa + log([salt] ÷ [acid])', variants: ['pH from moles', 'pH from ratio', 'ratio from pH'], subject: 'chem-general', chapter: 'Ch 4' },
    cg_deltaEN:         { name: 'ΔEN & bond type',        description: 'ΔEN = EN(high) − EN(low)', variants: ['ΔEN from EN values', 'bond type', 'missing EN'], subject: 'chem-general', chapter: 'Ch 5' },

    /* ---------- Chemistry-Practical ---------- */
    cp_bmiMetric:       { name: 'BMI (metric)',           description: 'BMI = weight (kg) ÷ height (m)²', variants: ['metres', 'centimetres', 'weight for a BMI'], subject: 'chem-practical', chapter: 'Lab 2' },
    cp_bmiImperial:     { name: 'BMI (imperial)',         description: 'BMI = 703 × weight (lb) ÷ height (in)²', variants: ['BMI', 'weight for a BMI'], subject: 'chem-practical', chapter: 'Lab 2' },
    cp_bmiCategory:     { name: 'BMI categories',         description: '< 18.5 thin · 18.5–24.9 healthy · 25–29.9 overweight · ≥ 30 obese', variants: ['classify a BMI', 'classify from weight & height'], subject: 'chem-practical', chapter: 'Lab 2' },

    /* ---------- English-for-Medicine ---------- */
    eng_bmi:            { name: 'BMI & benchmarks',       description: 'BMI = weight (kg) ÷ height (m)²', variants: ['compute BMI', 'overweight / obesity benchmark'], subject: 'english-for-medicine', chapter: 'Unit 9–10' }
  };

  const QUESTION_GENERATORS = {};

  /* ============================ helpers (Finals-main compatible) ============================ */
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function randInt(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function clean(x) { return Number(x.toPrecision(12)); }
  function rnd(lo, hi, step) { step = step || 1; return clean(lo + Math.floor(Math.random() * (Math.round((hi - lo) / step) + 1)) * step); }
  function rndE(lo, hi, step, e) { return clean(rnd(lo, hi, step) * Math.pow(10, e)); }
  function shuffle(a) { const x = a.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = x[i]; x[i] = x[j]; x[j] = t; } return x; }
  function toSuperscript(exp) { const map = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '+': '⁺' }; return String(exp).split('').map(function (c) { return map[c] || c; }).join(''); }
  function trimZeros(t) { t = String(t); return t.indexOf('.') < 0 ? t : t.replace(/0+$/, '').replace(/\.$/, ''); }
  function fmtSci(n, digits) {
    if (!Number.isFinite(n)) return String(n);
    const d = digits == null ? 3 : digits; const abs = Math.abs(n);
    if (abs !== 0 && (abs >= 1e4 || abs < 1e-2)) {
      let exp = Math.floor(Math.log10(abs)); let mant = n / Math.pow(10, exp);
      if (Math.abs(Number(mant.toFixed(d))) >= 10) { exp += 1; mant = n / Math.pow(10, exp); }
      return trimZeros(mant.toFixed(d)) + ' × 10' + toSuperscript(exp);
    }
    if (Math.abs(n - Math.round(n)) < 1e-9) return String(Math.round(n)).replace('-', '−');
    const dd = abs !== 0 && abs < 1 ? Math.max(d, 2 - Math.floor(Math.log10(abs))) : d;
    return trimZeros(n.toFixed(dd)).replace('-', '−');
  }
  function fmtWithUnit(n, unit, digits) { return fmtSci(n, digits) + (unit ? ' ' + unit : ''); }
  function mapLine(valueText, symbol) { return valueText + ' → ' + symbol; }

  function buildOpts(ans, unit, digits, extra) {
    const mults = [0.25, 0.5, 2, 4, 0.1, 10, 0.2, 5, 1.5, 0.75, 3, 1 / 3];
    const vals = [ans]; const labels = [fmtWithUnit(ans, unit, digits)];
    function tryAdd(c) {
      if (!Number.isFinite(c)) return;
      const minDiff = Math.max(Math.abs(ans) * 0.02, 1e-30);
      if (!vals.every(function (v) { return Math.abs(v - c) >= minDiff; })) return;
      const l = fmtWithUnit(c, unit, digits); if (labels.indexOf(l) >= 0) return;
      vals.push(c); labels.push(l);
    }
    (extra || []).forEach(function (c) { if (vals.length < 4) tryAdd(c); });
    let tries = 0;
    while (vals.length < 4 && tries < 80) { tries++; tryAdd(ans * pick(mults)); }
    let k = 1; while (vals.length < 4 && k < 200) { tryAdd(ans === 0 ? k : ans * (1 + 0.37 * k)); k++; }
    while (vals.length < 4) {
      const c = (ans === 0 ? (vals.length + 1) : ans * (10 + vals.length * 10));
      let l = fmtWithUnit(c, unit, digits);
      if (labels.indexOf(l) >= 0) l = l + ' ';
      vals.push(c); labels.push(l);
    }
    const order = shuffle([0, 1, 2, 3]);
    return { options: order.map(function (i) { return labels[i]; }), correct: order.indexOf(0), value: ans };
  }

  function workedFor(key, variant, hint, map, plug, ans, unit, digits, resultLabel) {
    const res = resultLabel || fmtWithUnit(ans, unit, digits);
    const base = FORMULA_METADATA[key].description, lhs = String(hint).split('=')[0].trim();
    const recip = /^1\s*\/\s*(.+)$/.exec(lhs), inner = recip && /^1 \/ \((.*)\)$/.exec(String(plug));
    const target = recip ? recip[1].trim() : lhs;
    const sub = inner ? lhs + ' = ' + inner[1] + ' = ' + fmtWithUnit(1 / ans, unit ? unit + '⁻¹' : '', digits) + ', so ' + target + ' = ' + plug : lhs + ' = ' + plug;
    const resLine = target + ' = ' + res;
    const worked = {
      caseNote: '', branch: '',
      givens: (map || []).map(function (l) { const p = String(l).split(' → '); return p.length === 2 ? p[1] + ' = ' + p[0] : String(l); }),
      equation: base, rearranged: hint !== base ? hint : '', substitution: sub, result: resLine
    };
    const steps = inner ? [hint, sub, resLine] : [hint, '= ' + plug, '= ' + res];
    return { res: res, sub: sub, inner: inner, resLine: resLine, worked: worked, steps: steps };
  }

  function packItem(key, variant, q, hint, map, plug, built, explain, w) {
    const md = FORMULA_METADATA[key];
    return {
      type: 'mcq',
      id: 'FORM2_' + key + '_' + Date.now().toString(36) + '_' + Math.floor(Math.random() * 1e6).toString(36),
      cat: 'Formulas · ' + md.name,
      q: q,
      options: built.options,
      correct: built.correct,
      answerValue: built.value,
      explain: explain,
      formulaKey: key,
      _formulaVariant: variant,
      formulaHint: hint,
      formulaMap: map || [],
      formulaPlugIn: plug || '',
      formulaSteps: (w && w.steps) || [],
      formulaName: md.name,
      formulaEq: md.description,
      formulaWorked: (w && w.worked) || null,
      subject: md.subject,
      __formulaMode: true
    };
  }

  /** Numeric-answer question. extra = candidate distractors; explainTail = extra explanation sentence. */
  function done(key, variant, q, hint, map, plug, ans, unit, digits, extra, explainTail) {
    const w = workedFor(key, variant, hint, map, plug, ans, unit, digits);
    const built = buildOpts(ans, unit, digits, extra);
    const explain = (w.inner ? w.sub + ' = ' + w.res : hint + ' = ' + plug + ' = ' + w.res) + '.' + (explainTail ? ' ' + explainTail : '');
    return packItem(key, variant, q, hint, map, plug, built, explain, w);
  }

  /** Text-choice question (categories, bond type, limiting reagent, molecular formula …). */
  function doneChoice(key, variant, q, hint, map, plug, correctLabel, wrongLabels, answerValue, explain, resultLine) {
    const labels = [correctLabel];
    (wrongLabels || []).forEach(function (l) { if (labels.indexOf(l) < 0 && labels.length < 4) labels.push(l); });
    let k = 1; while (labels.length < 4) labels.push(correctLabel + ' '.repeat(k++));
    const order = shuffle([0, 1, 2, 3]);
    const built = { options: order.map(function (i) { return labels[i]; }), correct: order.indexOf(0), value: answerValue };
    const w = workedFor(key, variant, hint, map, plug, answerValue, '', 2, resultLine || correctLabel);
    return packItem(key, variant, q, hint, map, plug, built, explain, w);
  }

  /* ============================ Chemistry-General data ============================ */
  const MM_ELEMENTS = [
    { name: 'lithium', symbol: 'Li', mm: 6.941 },
    { name: 'copper', symbol: 'Cu', mm: 63.54 },
    { name: 'sodium', symbol: 'Na', mm: 22.99 },
    { name: 'iron', symbol: 'Fe', mm: 55.85 }
  ];
  const MM_COMPOUNDS = [
    { name: 'CO₂', mm: 44.01 },
    { name: 'H₂O', mm: 18.02 },
    { name: 'NaOH', mm: 40.00 },
    { name: 'NaCl', mm: 58.44 },
    { name: 'HCl', mm: 36.46 },
    { name: 'H₂SO₄', mm: 98.08 },
    { name: 'Ca(OH)₂', mm: 74.10 },
    { name: 'C₂H₆O', mm: 46.07 },
    { name: 'C₆H₁₂O₆', mm: 180.16 },
    { name: 'C₁₂H₂₂O₁₁', mm: 342.30 }
  ];
  const SOLUTES_MM = [
    { name: 'NaOH', mm: 40.00 },
    { name: 'NaCl', mm: 58.44 },
    { name: 'HCl', mm: 36.46 },
    { name: 'H₂SO₄', mm: 98.08 },
    { name: 'NiCl₂', mm: 129.60 },
    { name: 'KOH', mm: 56.11 },
    { name: 'C₆H₁₂O₆', mm: 180.16 },
    { name: 'CaCl₂', mm: 110.98 }
  ];
  const NORMALITY_SPECIES = [
    { name: 'HCl', n: 1, mm: 36.46 },
    { name: 'H₂SO₄', n: 2, mm: 98.08 },
    { name: 'H₃PO₄', n: 3, mm: 98.00 },
    { name: 'NaOH', n: 1, mm: 40.00 },
    { name: 'Ca(OH)₂', n: 2, mm: 74.10 }
  ];

  /* ---------- Ch 2 ---------- */

  QUESTION_GENERATORS.cg_moleMass = function () {
    const v = randInt(0, 1);
    const useEl = Math.random() < 0.4;
    const sub = useEl ? pick(MM_ELEMENTS) : pick(MM_COMPOUNDS);
    const name = useEl ? (sub.name + ' (' + sub.symbol + ')') : sub.name;
    const MM = sub.mm;
    if (v === 0) {
      const m = rnd(1, 60, 0.1);
      const n = m / MM;
      return done('cg_moleMass', v,
        'How many moles are in ' + m + ' g of ' + name + '? (MM = ' + MM + ' g/mol)',
        'n = m ÷ MM',
        [mapLine(m + ' g', 'm'), mapLine(MM + ' g/mol', 'MM')],
        m + ' ÷ ' + MM, n, 'mol', 2, [m * MM]);
    }
    const n0 = rnd(0.25, 5, 0.05);
    const m0 = clean(n0 * MM);
    return done('cg_moleMass', v,
      'What is the mass of ' + n0 + ' mol of ' + name + '? (MM = ' + MM + ' g/mol)',
      'm = n × MM',
      [mapLine(n0 + ' mol', 'n'), mapLine(MM + ' g/mol', 'MM')],
      n0 + ' × ' + MM, m0, 'g', 2);
  };

  QUESTION_GENERATORS.cg_avogadro = function () {
    const v = randInt(0, 2);
    if (v === 0) {
      const n0 = rnd(0.25, 5, 0.05);
      const N = n0 * AVOGADRO;
      return done('cg_avogadro', v,
        'How many atoms are in ' + n0 + ' mol of ' + pick(['lithium', 'copper', 'sodium', 'iron']) + '? (N_A = 6.02 × 10²³)',
        'N = n × 6.02 × 10²³',
        [mapLine(n0 + ' mol', 'n'), mapLine('6.02 × 10²³ /mol', 'N_A')],
        n0 + ' × 6.02 × 10²³', N, 'atoms', 3, [n0 * 1e24]);
    }
    if (v === 1) {
      const sub = pick(MM_COMPOUNDS);
      const m0 = rnd(1, 90, 0.5);
      const n0 = m0 / sub.mm;
      const N = n0 * AVOGADRO;
      return done('cg_avogadro', v,
        'How many molecules are in ' + m0 + ' g of ' + sub.name + '? (MM = ' + sub.mm + ' g/mol; N_A = 6.02 × 10²³)',
        'N = (m ÷ MM) × 6.02 × 10²³',
        [mapLine(m0 + ' g', 'm'), mapLine(sub.mm + ' g/mol', 'MM'), mapLine('6.02 × 10²³ /mol', 'N_A')],
        '(' + m0 + ' ÷ ' + sub.mm + ') × 6.02 × 10²³', N, 'molecules', 3);
    }
    const fine = pick([
      ['1.204 × 10²⁴', 2], ['1.806 × 10²⁴', 3], ['2.408 × 10²⁴', 4], ['3.01 × 10²⁴', 5], ['6.02 × 10²³', 1]
    ]);
    return done('cg_avogadro', v,
      'How many moles are in ' + fine[0] + ' ' + pick(['atoms', 'molecules']) + '? (N_A = 6.02 × 10²³)',
      'n = N ÷ (6.02 × 10²³)',
      [mapLine(fine[0] + ' particles', 'N'), mapLine('6.02 × 10²³ /mol', 'N_A')],
      '(' + fine[0] + ') ÷ (6.02 × 10²³)', fine[1], 'mol', 2);
  };

  const MM_CASES = [
    { f: 'CO₂', parts: [['C', 1], ['O', 2]] },
    { f: 'H₂O', parts: [['H', 2], ['O', 1]] },
    { f: 'NaOH', parts: [['Na', 1], ['O', 1], ['H', 1]] },
    { f: 'NaCl', parts: [['Na', 1], ['Cl', 1]] },
    { f: 'CH₄', parts: [['C', 1], ['H', 4]] },
    { f: 'NH₃', parts: [['N', 1], ['H', 3]] },
    { f: 'O₂', parts: [['O', 2]] },
    { f: 'C₂H₆O', parts: [['C', 2], ['H', 6], ['O', 1]] },
    { f: 'H₂SO₄', parts: [['H', 2], ['S', 1], ['O', 4]] },
    { f: 'Ca(OH)₂', parts: [['Ca', 1], ['O', 2], ['H', 2]] },
    { f: 'C₆H₁₂O₆', parts: [['C', 6], ['H', 12], ['O', 6]] }
  ];

  QUESTION_GENERATORS.cg_molarMass = function () {
    const c = pick(MM_CASES);
    let total = 0;
    c.parts.forEach(function (p) { total += p[1] * AM[p[0]]; });
    total = clean(total);
    const els = [];
    c.parts.forEach(function (p) { if (els.indexOf(p[0]) < 0) els.push(p[0]); });
    const massText = els.map(function (e) { return e + ' = ' + String(AM[e]); }).join(', ');
    const plug = c.parts.map(function (p) { return p[1] === 1 ? String(AM[p[0]]) : p[1] + ' × ' + AM[p[0]]; }).join(' + ');
    return done('cg_molarMass', 0,
      'What is the molar mass of ' + c.f + '? (' + massText + ')',
      'MM = Σ (atomic mass × subscript)',
      c.parts.map(function (p) { return mapLine(String(AM[p[0]]), p[0]); }),
      plug, total, 'g/mol', 2);
  };

  const PC_CASES = [
    { f: 'C₂H₆O', parts: [['C', 2], ['H', 6], ['O', 1]] },
    { f: 'H₂O', parts: [['H', 2], ['O', 1]] },
    { f: 'CO₂', parts: [['C', 1], ['O', 2]] },
    { f: 'CH₄', parts: [['C', 1], ['H', 4]] },
    { f: 'NaCl', parts: [['Na', 1], ['Cl', 1]] },
    { f: 'C₆H₁₂O₆', parts: [['C', 6], ['H', 12], ['O', 6]] },
    { f: 'NH₃', parts: [['N', 1], ['H', 3]] },
    { f: 'H₂SO₄', parts: [['H', 2], ['S', 1], ['O', 4]] }
  ];
  const EL_NAMES = { H: 'hydrogen', C: 'carbon', N: 'nitrogen', O: 'oxygen', Na: 'sodium', S: 'sulfur', Cl: 'chlorine' };

  QUESTION_GENERATORS.cg_percentComposition = function () {
    const c = pick(PC_CASES);
    const part = pick(c.parts);
    const el = part[0];
    let total = 0;
    c.parts.forEach(function (p) { total += p[1] * AM[p[0]]; });
    total = clean(total);
    const partMass = part[1] * AM[el];
    const pct = partMass / total * 100;
    const els = [];
    c.parts.forEach(function (p) { if (els.indexOf(p[0]) < 0) els.push(p[0]); });
    const massText = els.map(function (e) { return e + ' = ' + String(AM[e]); }).join(', ');
    return done('cg_percentComposition', 0,
      'What is the percentage by mass of ' + EL_NAMES[el] + ' in ' + c.f + '? (' + massText + ')',
      '% E = (n × E mass ÷ compound MM) × 100',
      c.parts.map(function (p) { return mapLine(String(AM[p[0]]), p[0]); }),
      '(' + part[1] + ' × ' + AM[el] + ' ÷ ' + total.toFixed(2) + ') × 100',
      pct, '%', 2, [100 - pct, clean(partMass)]);
  };

  const EMP_CASES = [
    { emp: 'CH₂O', empMM: '30.03', mm: 180.16, mol: 'C₆H₁₂O₆', alts: ['C₂H₄O₂', 'C₃H₆O₃', 'C₅H₁₀O₅'], n: 6 },
    { emp: 'CH₂O', empMM: '30.03', mm: 90.08, mol: 'C₃H₆O₃', alts: ['C₂H₄O₂', 'C₄H₈O₄', 'C₆H₁₂O₆'], n: 3 },
    { emp: 'CH', empMM: '13.02', mm: 78.11, mol: 'C₆H₆', alts: ['C₂H₂', 'C₃H₃', 'C₅H₅'], n: 6 },
    { emp: 'HO', empMM: '17.01', mm: 34.01, mol: 'H₂O₂', alts: ['H₃O₃', 'H₄O₄', 'H₂O'], n: 2 }
  ];

  QUESTION_GENERATORS.cg_empiricalFormula = function () {
    const c = pick(EMP_CASES);
    return doneChoice('cg_empiricalFormula', 0,
      'A compound has the empirical formula ' + c.emp + ' and a molar mass of ' + c.mm + ' g/mol. What is its molecular formula?',
      'n = MM ÷ empirical MM; molecular formula = empirical formula × n',
      [mapLine(c.mm + ' g/mol', 'MM'), mapLine(c.empMM + ' g/mol', 'MM empirical')],
      c.mm + ' ÷ ' + c.empMM + ' ≈ ' + c.n + ' → ' + c.emp + ' × ' + c.n,
      c.mol, c.alts, c.n,
      'n = ' + c.mm + ' ÷ ' + c.empMM + ' ≈ ' + c.n + ', so multiply every subscript in ' + c.emp + ' by ' + c.n + ': ' + c.mol + '.',
      'molecular formula = ' + c.mol);
  };

  QUESTION_GENERATORS.cg_percentYield = function () {
    const v = randInt(0, 2);
    const pct = pick([62, 70, 75, 80, 85, 90, 92, 95]);
    if (v === 0) {
      const th = rnd(40, 220, 5);
      const actual = clean(th * pct / 100);
      const ans = actual / th * 100;
      return done('cg_percentYield', v,
        'A reaction has a theoretical yield of ' + th + ' g. The actual yield is ' + fmtSci(actual, 2) + ' g. What is the percent yield?',
        '% yield = actual ÷ theoretical × 100',
        [mapLine(fmtSci(actual, 2) + ' g', 'actual'), mapLine(th + ' g', 'theoretical')],
        fmtSci(actual, 2) + ' ÷ ' + th + ' × 100', ans, '%', 1, [100 - ans]);
    }
    if (v === 1) {
      const th = rnd(40, 220, 5);
      const actual = clean(th * pct / 100);
      return done('cg_percentYield', v,
        'The theoretical yield of a reaction is ' + th + ' g. If the percent yield is ' + pct + '%, what mass is actually obtained?',
        'actual yield = theoretical × % yield ÷ 100',
        [mapLine(th + ' g', 'theoretical'), mapLine(pct + '%', '% yield')],
        th + ' × ' + pct + ' ÷ 100', actual, 'g', 2, [th - actual]);
    }
    const actual = rnd(20, 200, 5);
    const th = actual * 100 / pct;
    return done('cg_percentYield', v,
      'An actual yield of ' + actual + ' g was obtained, which is a ' + pct + '% yield. What was the theoretical yield?',
      'theoretical = actual × 100 ÷ % yield',
      [mapLine(actual + ' g', 'actual'), mapLine(pct + '%', '% yield')],
      actual + ' × 100 ÷ ' + pct, th, 'g', 2);
  };

  QUESTION_GENERATORS.cg_limiting = function () {
    const v = randInt(0, 1);
    const a = rnd(0.5, 5, 0.25);
    const b = rnd(1.5, 12, 0.5);
    const qa = a / 1, qb = b / 3;
    const equal = Math.abs(qa - qb) < 1e-9;
    const lim = equal ? 'Both are limiting' : (qa < qb ? 'N₂' : 'H₂');
    const map = [mapLine(a + ' mol', 'N₂'), mapLine(b + ' mol', 'H₂')];
    if (v === 0) {
      const wrong = ['N₂', 'H₂', 'Both are limiting', 'Neither is limiting'].filter(function (x) { return x !== lim; });
      return doneChoice('cg_limiting', v,
        'For the reaction N₂ + 3H₂ → 2NH₃, you mix ' + a + ' mol N₂ with ' + b + ' mol H₂. Which reactant is the limiting reagent?',
        'Limiting reagent = reactant with the smaller (mol ÷ coefficient)',
        map,
        'N₂: ' + a + ' ÷ 1 = ' + fmtSci(qa, 3) + '; H₂: ' + b + ' ÷ 3 = ' + fmtSci(qb, 3),
        lim, wrong, lim,
        'Divide each amount by its coefficient: N₂ gives ' + fmtSci(qa, 3) + ' and H₂ gives ' + fmtSci(qb, 3) + '. ' +
          (equal ? 'The ratios are equal, so both reactants are used up together (both are limiting).' : 'The smaller value belongs to ' + lim + ', so ' + lim + ' is the limiting reagent.'),
        'limiting reagent = ' + lim);
    }
    const minQ = Math.min(qa, qb);
    const molNH3 = clean(2 * minQ);
    const which = equal ? 'both reactants' : lim;
    return done('cg_limiting', v,
      'For the reaction N₂ + 3H₂ → 2NH₃, you mix ' + a + ' mol N₂ with ' + b + ' mol H₂. What is the maximum number of moles of NH₃ that can be formed?',
      'mol product = coefficient × smaller (mol reactant ÷ its coefficient)',
      map,
      '2 × min(' + a + ' ÷ 1, ' + b + ' ÷ 3) = 2 × ' + fmtSci(minQ, 3),
      molNH3, 'mol', 2, [clean(a + b), clean(2 * Math.max(qa, qb))],
      which + ' is limiting; 1 mol N₂ gives 2 mol NH₃ and 3 mol H₂ give 2 mol NH₃.');
  };

  /* ---------- Ch 3 ---------- */

  QUESTION_GENERATORS.cg_massPercent = function () {
    const v = randInt(0, 3);
    if (v === 0) {
      const solute = rnd(2, 30, 0.5), solvent = rnd(20, 150, 1);
      const soln = clean(solute + solvent);
      const ans = solute / soln * 100;
      return done('cg_massPercent', v,
        solute + ' g of NaCl is dissolved in ' + solvent + ' g of water. What is the % w/w concentration of the solution?',
        '% w/w = g solute ÷ g SOLUTION × 100',
        [mapLine(solute + ' g', 'solute'), mapLine(solvent + ' g', 'solvent')],
        solute + ' ÷ (' + solute + ' + ' + solvent + ') × 100', ans, '%', 1,
        [solute / solvent * 100, 100 - ans],
        'The mass of the solution is the mass of solute PLUS the mass of solvent.');
    }
    if (v === 1) {
      const solute = rnd(2, 30, 0.5), soln = rnd(40, 200, 5);
      const ans = solute / soln * 100;
      return done('cg_massPercent', v,
        'What is the % w/w concentration of a solution that contains ' + solute + ' g of solute in ' + soln + ' g of solution?',
        '% w/w = g solute ÷ g SOLUTION × 100',
        [mapLine(solute + ' g', 'solute'), mapLine(soln + ' g', 'solution')],
        solute + ' ÷ ' + soln + ' × 100', ans, '%', 1, [100 - ans]);
    }
    if (v === 2) {
      const p = pick([5, 10, 15, 20, 25, 30, 40]);
      const soln = pick([50, 100, 150, 200, 250, 400, 500]);
      const ans = p * soln / 100;
      return done('cg_massPercent', v,
        'How many grams of solute are in ' + soln + ' g of a ' + p + '% w/w solution?',
        'g solute = % w/w × g solution ÷ 100',
        [mapLine(p + '%', '% w/w'), mapLine(soln + ' g', 'solution')],
        p + ' × ' + soln + ' ÷ 100', ans, 'g', 2);
    }
    const p = pick([5, 10, 15, 20, 25, 30, 40]);
    const solute = pick([5, 10, 15, 20, 25, 30, 40]);
    const ans = solute * 100 / p;
    return done('cg_massPercent', v,
      'A ' + p + '% w/w solution contains ' + solute + ' g of solute. What is the total mass of the solution?',
      'g solution = g solute × 100 ÷ % w/w',
      [mapLine(p + '%', '% w/w'), mapLine(solute + ' g', 'solute')],
      solute + ' × 100 ÷ ' + p, ans, 'g', 2);
  };

  QUESTION_GENERATORS.cg_volumePercent = function () {
    const v = randInt(0, 3);
    if (v === 0) {
      const solute = rnd(2, 30, 0.5), solvent = rnd(20, 100, 1);
      const soln = clean(solute + solvent);
      const ans = solute / soln * 100;
      return done('cg_volumePercent', v,
        solute + ' mL of alcohol is mixed with ' + solvent + ' mL of water. Assuming volumes add, what is the % v/v of alcohol in the solution?',
        '% v/v = mL solute ÷ mL SOLUTION × 100',
        [mapLine(solute + ' mL', 'solute'), mapLine(solvent + ' mL', 'solvent')],
        solute + ' ÷ (' + solute + ' + ' + solvent + ') × 100', ans, '%', 1, [solute / solvent * 100, 100 - ans]);
    }
    if (v === 1) {
      const solute = rnd(2, 30, 0.5), soln = rnd(40, 150, 5);
      const ans = solute / soln * 100;
      return done('cg_volumePercent', v,
        'What is the % v/v concentration of a solution containing ' + solute + ' mL of alcohol in ' + soln + ' mL of solution?',
        '% v/v = mL solute ÷ mL SOLUTION × 100',
        [mapLine(solute + ' mL', 'solute'), mapLine(soln + ' mL', 'solution')],
        solute + ' ÷ ' + soln + ' × 100', ans, '%', 1, [100 - ans]);
    }
    if (v === 2) {
      const p = pick([5, 10, 15, 20, 25, 30, 40]);
      const soln = pick([50, 100, 150, 200, 250, 500]);
      const ans = p * soln / 100;
      return done('cg_volumePercent', v,
        'How many mL of alcohol are in ' + soln + ' mL of a ' + p + '% v/v solution?',
        'mL solute = % v/v × mL solution ÷ 100',
        [mapLine(p + '%', '% v/v'), mapLine(soln + ' mL', 'solution')],
        p + ' × ' + soln + ' ÷ 100', ans, 'mL', 2);
    }
    const p = pick([5, 10, 15, 20, 25, 30, 40]);
    const solute = pick([5, 10, 15, 20, 25, 30, 40]);
    const ans = solute * 100 / p;
    return done('cg_volumePercent', v,
      'A ' + p + '% v/v solution contains ' + solute + ' mL of alcohol. What is the total volume of the solution?',
      'mL solution = mL solute × 100 ÷ % v/v',
      [mapLine(p + '%', '% v/v'), mapLine(solute + ' mL', 'solute')],
      solute + ' × 100 ÷ ' + p, ans, 'mL', 2);
  };

  QUESTION_GENERATORS.cg_weightVolume = function () {
    const v = randInt(0, 2);
    if (v === 0) {
      const g = rnd(1, 20, 0.5), mL = rnd(50, 300, 10);
      const ans = g / mL * 100;
      return done('cg_weightVolume', v,
        'What is the % w/v concentration of a solution containing ' + g + ' g of NaCl in ' + mL + ' mL of solution?',
        '% w/v = g solute ÷ mL SOLUTION × 100',
        [mapLine(g + ' g', 'solute'), mapLine(mL + ' mL', 'solution')],
        g + ' ÷ ' + mL + ' × 100', ans, '%', 2);
    }
    if (v === 1) {
      const p = pick([1, 2, 5, 10, 15, 20, 25]);
      const mL = pick([50, 100, 150, 200, 250, 500, 1000]);
      const ans = p * mL / 100;
      return done('cg_weightVolume', v,
        'How many grams of solute are needed to prepare ' + mL + ' mL of a ' + p + '% w/v solution?',
        'g solute = % w/v × mL solution ÷ 100',
        [mapLine(p + '%', '% w/v'), mapLine(mL + ' mL', 'solution')],
        p + ' × ' + mL + ' ÷ 100', ans, 'g', 2);
    }
    const p = pick([1, 2, 5, 10, 15, 20, 25]);
    const g = pick([2, 5, 10, 15, 20, 25, 30]);
    const ans = g * 100 / p;
    return done('cg_weightVolume', v,
      'A ' + p + '% w/v solution contains ' + g + ' g of solute. What is the volume of the solution?',
      'mL solution = g solute × 100 ÷ % w/v',
      [mapLine(p + '%', '% w/v'), mapLine(g + ' g', 'solute')],
      g + ' × 100 ÷ ' + p, ans, 'mL', 1);
  };

  QUESTION_GENERATORS.cg_ppm = function () {
    const v = randInt(0, 2);
    if (v === 0) {
      const g = rnd(0.1, 2, 0.1), sol = rnd(300, 1000, 10);
      const ans = g / sol * 1e6;
      return done('cg_ppm', v,
        'A sample contains ' + g + ' g of solute in ' + sol + ' g of solution. What is the concentration in ppm? (ppm = g solute per 10⁶ g solution)',
        'ppm = (g solute ÷ g solution) × 10⁶',
        [mapLine(g + ' g', 'solute'), mapLine(sol + ' g', 'solution')],
        g + ' ÷ ' + sol + ' × 10⁶', ans, 'ppm', 1);
    }
    if (v === 1) {
      const g = rnd(0.1, 2, 0.1), sol = rnd(300, 1000, 10);
      const ans = g / sol * 1e9;
      return done('cg_ppm', v,
        'A sample contains ' + g + ' g of solute in ' + sol + ' g of solution. What is the concentration in ppb?',
        'ppb = (g solute ÷ g solution) × 10⁹',
        [mapLine(g + ' g', 'solute'), mapLine(sol + ' g', 'solution')],
        g + ' ÷ ' + sol + ' × 10⁹', ans, 'ppb', 2);
    }
    const ppm = pick([50, 100, 250, 400, 500, 800]);
    const sol = pick([100, 200, 500, 1000, 2000]);
    const ans = ppm * sol / 1e6;
    return done('cg_ppm', v,
      'A solution has a concentration of ' + ppm + ' ppm and a total mass of ' + sol + ' g. What mass of solute does it contain?',
      'g solute = ppm × g solution ÷ 10⁶',
      [mapLine(ppm + ' ppm', 'ppm'), mapLine(sol + ' g', 'solution')],
      ppm + ' × ' + sol + ' ÷ 10⁶', ans, 'g', 3);
  };

  QUESTION_GENERATORS.cg_moleFraction = function () {
    const v = randInt(0, 2);
    if (v === 0) {
      const a = rnd(0.1, 2, 0.05), b = rnd(1, 10, 0.25);
      const ans = a / (a + b);
      return done('cg_moleFraction', v,
        'A solution contains ' + a + ' mol of NaOH and ' + b + ' mol of H₂O. What is the mole fraction of NaOH?',
        'χ = mol component ÷ total moles',
        [mapLine(a + ' mol', 'NaOH'), mapLine(b + ' mol', 'H₂O')],
        a + ' ÷ (' + a + ' + ' + b + ')', ans, '', 3);
    }
    if (v === 1) {
      const chi = rnd(0.55, 0.95, 0.01);
      const ans = 1 - chi;
      return done('cg_moleFraction', v,
        'In a two-component solution, the mole fraction of water is ' + chi.toFixed(2) + '. What is the mole fraction of the solute?',
        'χ(solute) = 1 − χ(water)',
        [mapLine(chi.toFixed(2), 'χ(water)')],
        '1 − ' + chi.toFixed(2), ans, '', 2);
    }
    const m1 = rnd(2, 12, 0.5), m2 = rnd(15, 60, 1);
    const n1 = m1 / 58.44, n2 = m2 / 18.02;
    const ans = n1 / (n1 + n2);
    return done('cg_moleFraction', v,
      m1 + ' g of NaCl is dissolved in ' + m2 + ' g of water. What is the mole fraction of NaCl? (NaCl = 58.44 g/mol, H₂O = 18.02 g/mol)',
      'χ = mol component ÷ total moles',
      [mapLine(m1 + ' g', 'NaCl'), mapLine(m2 + ' g', 'H₂O')],
      '(' + m1 + ' ÷ 58.44) ÷ [(' + m1 + ' ÷ 58.44) + (' + m2 + ' ÷ 18.02)]', ans, '', 3);
  };

  QUESTION_GENERATORS.cg_molality = function () {
    const v = randInt(0, 4);
    if (v === 0) {
      const n = rnd(0.1, 2, 0.05), kg = rnd(0.1, 2, 0.05);
      const ans = n / kg;
      return done('cg_molality', v,
        'A solution contains ' + n + ' mol of solute in ' + kg + ' kg of solvent. What is its molality?',
        'm = mol solute ÷ kg solvent',
        [mapLine(n + ' mol', 'solute'), mapLine(kg + ' kg', 'solvent')],
        n + ' ÷ ' + kg, ans, 'mol/kg', 3);
    }
    if (v === 1) {
      const sub = pick(SOLUTES_MM);
      const g = rnd(2, 30, 0.5), water = rnd(30, 300, 5);
      const n = g / sub.mm, kg = water / 1000;
      const ans = n / kg;
      return done('cg_molality', v,
        g + ' g of ' + sub.name + ' is dissolved in ' + water + ' g of water. What is the molality? (MM ' + sub.name + ' = ' + sub.mm + ' g/mol)',
        'm = (g solute ÷ MM) ÷ kg solvent',
        [mapLine(g + ' g', 'solute'), mapLine(water + ' g', 'water'), mapLine(sub.mm + ' g/mol', 'MM')],
        '(' + g + ' ÷ ' + sub.mm + ') ÷ (' + water + ' ÷ 1000)', ans, 'mol/kg', 3);
    }
    if (v === 2) {
      const mm = rnd(0.1, 2, 0.05), kg = rnd(0.1, 2, 0.05);
      const ans = mm * kg;
      return done('cg_molality', v,
        'How many moles of solute are in ' + kg + ' kg of solvent if the molality is ' + mm + ' mol/kg?',
        'mol solute = m × kg solvent',
        [mapLine(mm + ' mol/kg', 'm'), mapLine(kg + ' kg', 'solvent')],
        mm + ' × ' + kg, ans, 'mol', 3);
    }
    if (v === 3) {
      const mm = rnd(0.1, 2, 0.05), n = rnd(0.1, 2, 0.05);
      const ans = n / mm;
      return done('cg_molality', v,
        'What mass of solvent (kg) contains ' + n + ' mol of solute if the molality is ' + mm + ' mol/kg?',
        'kg solvent = mol solute ÷ m',
        [mapLine(n + ' mol', 'solute'), mapLine(mm + ' mol/kg', 'm')],
        n + ' ÷ ' + mm, ans, 'kg', 3);
    }
    const sub = pick(SOLUTES_MM);
    const mm = rnd(0.1, 1.5, 0.05), kg = rnd(0.1, 1, 0.05);
    const ans = mm * kg * sub.mm;
    return done('cg_molality', v,
      'What mass of ' + sub.name + ' (MM = ' + sub.mm + ' g/mol) is needed to make a ' + mm + ' mol/kg solution in ' + kg + ' kg of solvent?',
      'mass = m × kg solvent × MM',
      [mapLine(mm + ' mol/kg', 'm'), mapLine(kg + ' kg', 'solvent'), mapLine(sub.mm + ' g/mol', 'MM')],
      mm + ' × ' + kg + ' × ' + sub.mm, ans, 'g', 2);
  };

  QUESTION_GENERATORS.cg_molarity = function () {
    const v = randInt(0, 2);
    const sub = pick(SOLUTES_MM);
    if (v === 0) {
      const n = rnd(0.1, 2, 0.05), L = rnd(0.1, 2, 0.05);
      const ans = n / L;
      return done('cg_molarity', v,
        'A solution contains ' + n + ' mol of solute in ' + L + ' L of solution. What is its molarity?',
        'M = mol solute ÷ L solution',
        [mapLine(n + ' mol', 'solute'), mapLine(L + ' L', 'solution')],
        n + ' ÷ ' + L, ans, 'M', 3);
    }
    if (v === 1) {
      const g = rnd(1, 25, 0.5), mL = rnd(50, 500, 10);
      const ans = (g / sub.mm) / (mL / 1000);
      return done('cg_molarity', v,
        g + ' g of ' + sub.name + ' is dissolved in enough water to make ' + mL + ' mL of solution. What is the molarity? (MM ' + sub.name + ' = ' + sub.mm + ' g/mol)',
        'M = (g ÷ MM) ÷ (mL ÷ 1000)',
        [mapLine(g + ' g', 'solute'), mapLine(mL + ' mL', 'solution'), mapLine(sub.mm + ' g/mol', 'MM')],
        '(' + g + ' ÷ ' + sub.mm + ') ÷ (' + mL + ' ÷ 1000)', ans, 'M', 3);
    }
    const M = rnd(0.05, 1.5, 0.05), mL = rnd(25, 500, 25);
    const ans = M * mL / 1000;
    return done('cg_molarity', v,
      'How many moles of solute are in ' + mL + ' mL of a ' + M + ' M solution?',
      'mol solute = M × L solution',
      [mapLine(M + ' M', 'M'), mapLine(mL + ' mL', 'solution')],
      M + ' × (' + mL + ' ÷ 1000)', ans, 'mol', 3);
  };

  QUESTION_GENERATORS.cg_massForMolarity = function () {
    const v = randInt(0, 1);
    const sub = pick(SOLUTES_MM);
    if (v === 0) {
      const M = rnd(0.05, 1.5, 0.05), mL = pick([25, 50, 100, 150, 200, 250, 500]);
      const ans = M * sub.mm * mL / 1000;
      return done('cg_massForMolarity', v,
        'What mass of ' + sub.name + ' (MM = ' + sub.mm + ' g/mol) is needed to prepare ' + mL + ' mL of a ' + M + ' M solution?',
        'mass = M × MM × V(mL) ÷ 1000',
        [mapLine(M + ' M', 'M'), mapLine(mL + ' mL', 'V'), mapLine(sub.mm + ' g/mol', 'MM')],
        M + ' × ' + sub.mm + ' × ' + mL + ' ÷ 1000', ans, 'g', 2,
        [M * sub.mm * mL]);
    }
    const g = rnd(1, 30, 0.5), M = pick([0.1, 0.2, 0.25, 0.5, 1.0]);
    const ans = g / sub.mm / M * 1000;
    return done('cg_massForMolarity', v,
      'What volume (mL) of a ' + M + ' M solution can be prepared from ' + g + ' g of ' + sub.name + '? (MM = ' + sub.mm + ' g/mol)',
      'V(mL) = mass ÷ MM ÷ M × 1000',
      [mapLine(g + ' g', 'mass'), mapLine(sub.mm + ' g/mol', 'MM'), mapLine(M + ' M', 'M')],
      g + ' ÷ ' + sub.mm + ' ÷ ' + M + ' × 1000', ans, 'mL', 2);
  };

  function dilutionPick() {
    for (let t = 0; t < 400; t++) {
      const M1 = pick([0.5, 1.0, 2.0, 4.0, 5.0, 10.0]);
      const V2 = pick([20, 25, 40, 50, 60, 80, 100, 150, 200, 250, 500]);
      const M2 = pick([0.025, 0.05, 0.1, 0.2, 0.25, 0.5]);
      if (M2 >= M1) continue;
      const V1 = clean(M2 * V2 / M1);
      if (V1 <= 0 || V1 >= V2) continue;
      if (Math.abs(V1 - Math.round(V1 * 10) / 10) > 1e-9) continue;
      return { M1: M1, M2: M2, V1: V1, V2: V2 };
    }
    return { M1: 4.0, M2: 0.2, V1: 3, V2: 60 };
  }

  QUESTION_GENERATORS.cg_dilution = function () {
    const v = randInt(0, 3);
    const d = dilutionPick();
    const map = [mapLine(d.M1 + ' M', 'M₁'), mapLine(d.M2 + ' M', 'M₂'), mapLine(d.V1 + ' mL', 'V₁'), mapLine(d.V2 + ' mL', 'V₂')];
    if (v === 0) {
      return done('cg_dilution', v,
        'You need to prepare ' + d.V2 + ' mL of ' + d.M2 + ' M HNO₃ from a ' + d.M1 + ' M stock solution. What volume of stock is needed?',
        'V₁ = M₂V₂ ÷ M₁',
        [mapLine(d.M1 + ' M', 'M₁'), mapLine(d.M2 + ' M', 'M₂'), mapLine(d.V2 + ' mL', 'V₂')],
        '(' + d.M2 + ' × ' + d.V2 + ') ÷ ' + d.M1, d.V1, 'mL', 2);
    }
    if (v === 1) {
      return done('cg_dilution', v,
        'What is the final concentration if ' + d.V1 + ' mL of a ' + d.M1 + ' M stock solution is diluted to ' + d.V2 + ' mL?',
        'M₂ = M₁V₁ ÷ V₂',
        [mapLine(d.M1 + ' M', 'M₁'), mapLine(d.V1 + ' mL', 'V₁'), mapLine(d.V2 + ' mL', 'V₂')],
        '(' + d.M1 + ' × ' + d.V1 + ') ÷ ' + d.V2, d.M2, 'M', 3);
    }
    if (v === 2) {
      return done('cg_dilution', v,
        'To what final volume must ' + d.V1 + ' mL of a ' + d.M1 + ' M stock solution be diluted to obtain a ' + d.M2 + ' M solution?',
        'V₂ = M₁V₁ ÷ M₂',
        [mapLine(d.M1 + ' M', 'M₁'), mapLine(d.V1 + ' mL', 'V₁'), mapLine(d.M2 + ' M', 'M₂')],
        '(' + d.M1 + ' × ' + d.V1 + ') ÷ ' + d.M2, d.V2, 'mL', 2);
    }
    const water = clean(d.V2 - d.V1);
    return done('cg_dilution', v,
      'How much water must be added to ' + d.V1 + ' mL of a ' + d.M1 + ' M stock solution to obtain a ' + d.M2 + ' M solution?',
      'V₂ = M₁V₁ ÷ M₂; water added = V₂ − V₁',
      [mapLine(d.M1 + ' M', 'M₁'), mapLine(d.V1 + ' mL', 'V₁'), mapLine(d.M2 + ' M', 'M₂')],
      '(' + d.M1 + ' × ' + d.V1 + ') ÷ ' + d.M2 + ' − ' + d.V1, water, 'mL', 2);
  };

  /* ---------- Ch 4 ---------- */

  QUESTION_GENERATORS.cg_normality = function () {
    const v = randInt(0, 4);
    const sp = pick(NORMALITY_SPECIES);
    if (v === 0) {
      const M = rnd(0.05, 1, 0.05);
      const ans = sp.n * M;
      return done('cg_normality', v,
        'What is the normality of a ' + M + ' M ' + sp.name + ' solution? (n = ' + sp.n + ' for ' + sp.name + ')',
        'N = n × M',
        [mapLine(M + ' M', 'M'), mapLine(String(sp.n), 'n')],
        sp.n + ' × ' + M, ans, 'N', 3);
    }
    if (v === 1) {
      const N = rnd(0.1, 2, 0.05);
      const ans = N / sp.n;
      return done('cg_normality', v,
        'What is the molarity of a ' + N + ' N ' + sp.name + ' solution? (n = ' + sp.n + ')',
        'M = N ÷ n',
        [mapLine(N + ' N', 'N'), mapLine(String(sp.n), 'n')],
        N + ' ÷ ' + sp.n, ans, 'M', 3);
    }
    if (v === 2) {
      const ans = sp.mm / sp.n;
      return done('cg_normality', v,
        'What is the equivalent weight of ' + sp.name + '? (MM = ' + sp.mm + ' g/mol; n = ' + sp.n + ')',
        'eq wt = MM ÷ n',
        [mapLine(sp.mm + ' g/mol', 'MM'), mapLine(String(sp.n), 'n')],
        sp.mm + ' ÷ ' + sp.n, ans, 'g/eq', 2);
    }
    if (v === 3) {
      const g = rnd(2, 40, 0.5), mL = rnd(100, 1000, 50);
      const eqwt = sp.mm / sp.n;
      const ans = (g / eqwt) / (mL / 1000);
      return done('cg_normality', v,
        g + ' g of ' + sp.name + ' is dissolved to make ' + mL + ' mL of solution. What is the normality? (MM = ' + sp.mm + ' g/mol, n = ' + sp.n + ')',
        'N = (g ÷ eq wt) ÷ L',
        [mapLine(g + ' g', 'mass'), mapLine(mL + ' mL', 'volume'), mapLine(sp.mm + ' g/mol', 'MM'), mapLine(String(sp.n), 'n')],
        '(' + g + ' ÷ (' + sp.mm + ' ÷ ' + sp.n + ')) ÷ (' + mL + ' ÷ 1000)', ans, 'N', 3, null,
        'eq wt = MM ÷ n = ' + sp.mm + ' ÷ ' + sp.n + ' = ' + fmtSci(eqwt, 2) + ' g/eq.');
    }
    const N = rnd(0.1, 1, 0.05), mL = pick([100, 250, 500, 1000]);
    const ans = N * (sp.mm / sp.n) * mL / 1000;
    return done('cg_normality', v,
      'What mass of ' + sp.name + ' (MM = ' + sp.mm + ' g/mol, n = ' + sp.n + ') is needed to prepare ' + mL + ' mL of a ' + N + ' N solution?',
      'mass = N × eq wt × V(mL) ÷ 1000',
      [mapLine(N + ' N', 'N'), mapLine(mL + ' mL', 'V'), mapLine(sp.mm + ' g/mol', 'MM'), mapLine(String(sp.n), 'n')],
      N + ' × (' + sp.mm + ' ÷ ' + sp.n + ') × ' + mL + ' ÷ 1000', ans, 'g', 2, null,
      'eq wt = MM ÷ n = ' + sp.mm + ' ÷ ' + sp.n + ' = ' + fmtSci(sp.mm / sp.n, 2) + ' g/eq.');
  };

  function titrationPick() {
    const Ns = [0.05, 0.1, 0.2, 0.25, 0.5, 1.0];
    const Vs = [10, 20, 25, 30, 40, 50, 100];
    for (let t = 0; t < 400; t++) {
      const N1 = pick(Ns), N2 = pick(Ns), V1 = pick(Vs);
      const V2 = clean(N1 * V1 / N2);
      if (V2 < 1 || V2 > 500) continue;
      if (Math.abs(V2 - Math.round(V2 * 10) / 10) > 1e-9) continue;
      return { N1: N1, V1: V1, N2: N2, V2: V2 };
    }
    return { N1: 0.1, V1: 30, N2: 0.5, V2: 6 };
  }

  QUESTION_GENERATORS.cg_titration = function () {
    const v = randInt(0, 1);
    const t = titrationPick();
    if (v === 0) {
      return done('cg_titration', v,
        'What volume of ' + t.N2 + ' N NaOH reacts with ' + t.V1 + ' mL of ' + t.N1 + ' N H₂SO₄? (N₁V₁ = N₂V₂)',
        'V₂ = N₁V₁ ÷ N₂',
        [mapLine(t.N1 + ' N', 'N₁'), mapLine(t.V1 + ' mL', 'V₁'), mapLine(t.N2 + ' N', 'N₂')],
        '(' + t.N1 + ' × ' + t.V1 + ') ÷ ' + t.N2, t.V2, 'mL', 2);
    }
    return done('cg_titration', v,
      t.V2 + ' mL of ' + t.N2 + ' N NaOH is needed to neutralise ' + t.V1 + ' mL of H₂SO₄. What is the normality of the acid? (N₁V₁ = N₂V₂)',
      'N₁ = N₂V₂ ÷ V₁',
      [mapLine(t.N2 + ' N', 'N₂'), mapLine(t.V2 + ' mL', 'V₂'), mapLine(t.V1 + ' mL', 'V₁')],
      '(' + t.N2 + ' × ' + t.V2 + ') ÷ ' + t.V1, t.N1, 'N', 3);
  };

  QUESTION_GENERATORS.cg_pH = function () {
    const v = randInt(0, 3);
    if (v === 0) {
      const x = randInt(1, 13);
      const hText = '1.0 × 10' + toSuperscript(-x);
      return done('cg_pH', v,
        'A solution has [H⁺] = ' + hText + ' M. What is its pH?',
        'pH = −log[H⁺]',
        [mapLine(hText + ' M', '[H⁺]')],
        '−log(' + hText + ')', x, '', 2,
        [x + 1, x - 1, 14 - x].filter(function (z) { return z > 0; }));
    }
    if (v === 1) {
      const pH = randInt(1, 13);
      const ans = Math.pow(10, -pH);
      return done('cg_pH', v,
        'What is the hydrogen-ion concentration [H⁺] of a solution with pH = ' + pH + '?',
        '[H⁺] = 10⁻ᵖᴴ',
        [mapLine('pH = ' + pH, 'pH')],
        '10' + toSuperscript(-pH), ans, 'M', 3);
    }
    if (v === 2) {
      const pH = randInt(8, 13);
      const pOH = 14 - pH;
      const ans = Math.pow(10, -pOH);
      return done('cg_pH', v,
        'What is the hydroxide-ion concentration [OH⁻] of a solution with pH = ' + pH + '? (Kw = 1.0 × 10⁻¹⁴)',
        '[OH⁻] = 10⁻ᵖᴼᴴ',
        [mapLine('pH = ' + pH, 'pH')],
        '10' + toSuperscript(-pOH), ans, 'M', 3, null,
        'pOH = 14 − pH = 14 − ' + pH + ' = ' + pOH + ', so [OH⁻] = 10' + toSuperscript(-pOH) + ' M.');
    }
    const x = randInt(2, 13);
    const ohText = '1.0 × 10' + toSuperscript(-x);
    return done('cg_pH', v,
      'A solution has [OH⁻] = ' + ohText + ' M. What is its pH? (Kw = 1.0 × 10⁻¹⁴)',
      'pH = 14 − pOH',
      [mapLine(ohText + ' M', '[OH⁻]')],
      '14 − (−log(' + ohText + ')) = 14 − ' + x, 14 - x, '', 2,
      [x, 14 - x + 1, 14 - x - 1].filter(function (z) { return z > 0; }),
      'pOH = −log[OH⁻] = ' + x + '.');
  };

  const BASES = [
    { name: 'NaOH', n: 1, strong: 'NaOH is a strong base' },
    { name: 'KOH', n: 1, strong: 'KOH is a strong base' },
    { name: 'Ca(OH)₂', n: 2, strong: 'Ca(OH)₂ is a strong base' }
  ];

  QUESTION_GENERATORS.cg_phBase = function () {
    const v = randInt(0, 2);
    const base = pick(BASES);
    const M = pick([0.001, 0.002, 0.0025, 0.004, 0.005, 0.008, 0.01, 0.02, 0.025, 0.05]);
    const oh = clean(base.n * M);
    const pOH = -Math.log10(oh);
    const pH = 14 - pOH;
    const pOHs = pOH.toFixed(2);
    const pHs = pH.toFixed(2);
    if (v === 0) {
      const trap = clean(14 + Math.log10(M)); // the pH you get if the ×n for OH⁻ is forgotten
      const extra = [trap, pH + 1, pH - 1];
      return done('cg_phBase', v,
        'What is the pH of a ' + M + ' M ' + base.name + ' solution at 25 °C? (' + base.strong + '; Kw = 1.0 × 10⁻¹⁴)',
        'pH = 14 − pOH',
        [mapLine(M + ' M', 'M'), mapLine(base.n + ' OH⁻ per formula unit', 'n')],
        '14 − (−log(' + base.n + ' × ' + M + ')) = 14 − ' + pOHs,
        pH, '', 2, extra,
        '[OH⁻] = ' + base.n + ' × ' + M + ' = ' + oh + ' M; pOH = −log(' + oh + ') ≈ ' + pOHs + '; pH = 14 − ' + pOHs + ' ≈ ' + pHs + '.');
    }
    if (v === 1) {
      const ohList = [0.001, 0.002, 0.004, 0.005, 0.008, 0.01, 0.02, 0.05];
      const o = pick(ohList);
      const p = -Math.log10(o);
      const ph = 14 - p;
      return done('cg_phBase', v,
        'A solution has [OH⁻] = ' + o + ' M at 25 °C. What is its pH? (Kw = 1.0 × 10⁻¹⁴)',
        'pH = 14 − pOH',
        [mapLine(o + ' M', '[OH⁻]')],
        '14 − (−log(' + o + ')) = 14 − ' + p.toFixed(2),
        ph, '', 2, [p, ph + 1, ph - 1]);
    }
    return done('cg_phBase', v,
      'What is the pOH of a ' + M + ' M ' + base.name + ' solution at 25 °C? (' + base.strong + '; [OH⁻] = n × M)',
      'pOH = −log[OH⁻]',
      [mapLine(M + ' M', 'M'), mapLine(base.n + ' OH⁻ per formula unit', 'n')],
      '−log(' + base.n + ' × ' + M + ') = −log(' + oh + ')',
      pOH, '', 2, [14 - pOH, pOH + 1, pOH - 1]);
  };

  QUESTION_GENERATORS.cg_buffer = function () {
    const v = randInt(0, 2);
    if (v === 0) {
      let salt, acid;
      do { salt = pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]); acid = pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]); } while (salt === acid);
      const ans = PKA_ACETIC + Math.log10(salt / acid);
      return done('cg_buffer', v,
        'A buffer contains ' + salt + ' mol of sodium acetate and ' + acid + ' mol of acetic acid in 1.00 L. What is the pH? (pKa of acetic acid = ' + PKA_ACETIC + ')',
        'pH = pKa + log([salt] ÷ [acid])',
        [mapLine(salt + ' mol', 'salt'), mapLine(acid + ' mol', 'acid'), mapLine(String(PKA_ACETIC), 'pKa')],
        PKA_ACETIC + ' + log(' + salt + ' ÷ ' + acid + ')', ans, '', 2,
        [PKA_ACETIC, PKA_ACETIC - Math.log10(salt / acid)]); // pKa itself, and the inverted-ratio trap
    }
    if (v === 1) {
      const ratio = pick([0.25, 0.5, 2, 4, 10]);
      const ans = PKA_ACETIC + Math.log10(ratio);
      return done('cg_buffer', v,
        'An acetic acid / sodium acetate buffer has [salt] ÷ [acid] = ' + ratio + '. What is its pH? (pKa = ' + PKA_ACETIC + ')',
        'pH = pKa + log([salt] ÷ [acid])',
        [mapLine(String(ratio), '[salt] ÷ [acid]'), mapLine(String(PKA_ACETIC), 'pKa')],
        PKA_ACETIC + ' + log(' + ratio + ')', ans, '', 2,
        [PKA_ACETIC, PKA_ACETIC - Math.log10(ratio)]);
    }
    const pH = pick([4.44, 4.74, 5.04, 5.34]);
    const ratio = Math.pow(10, pH - PKA_ACETIC);
    return done('cg_buffer', v,
      'An acetic acid buffer has pH = ' + pH + '. What is the ratio [salt] ÷ [acid]? (pKa = ' + PKA_ACETIC + ')',
      '[salt] ÷ [acid] = 10^(pH − pKa)',
      [mapLine('pH = ' + pH, 'pH'), mapLine(String(PKA_ACETIC), 'pKa')],
      '10^(' + pH + ' − ' + PKA_ACETIC + ')', ratio, '', 2,
      [1 / ratio, pH - PKA_ACETIC, 1]);
  };

  const EN_PAIRS = [
    { a: 'K', ea: 0.8, b: 'Cl', eb: 3.0, delta: 2.2, bond: 'Ionic' },
    { a: 'Cs', ea: 0.7, b: 'S', eb: 2.5, delta: 1.8, bond: 'Ionic' },
    { a: 'O', ea: 3.5, b: 'S', eb: 2.5, delta: 1.0, bond: 'Polar covalent' },
    { a: 'Si', ea: 1.8, b: 'O', eb: 3.5, delta: 1.7, bond: 'Polar covalent' },
    { a: 'N', ea: 3.0, b: 'N', eb: 3.0, delta: 0.0, bond: 'Nonpolar covalent' },
    { a: 'Cl', ea: 3.0, b: 'Br', eb: 2.8, delta: 0.2, bond: 'Nonpolar covalent' }
  ];

  QUESTION_GENERATORS.cg_deltaEN = function () {
    const v = randInt(0, 2);
    let p = pick(EN_PAIRS);
    if (v === 2) { while (p.a === p.b) p = pick(EN_PAIRS); } // 'the more electronegative atom' needs an unequal pair
    const hi = Math.max(p.ea, p.eb), lo = Math.min(p.ea, p.eb);
    const hiSym = p.ea >= p.eb ? p.a : p.b, loSym = p.ea >= p.eb ? p.b : p.a;
    if (v === 0) {
      return done('cg_deltaEN', v,
        'Using the electronegativity values ' + loSym + ' = ' + lo + ' and ' + hiSym + ' = ' + hi + ', what is ΔEN for the ' + p.a + '–' + p.b + ' bond?',
        'ΔEN = EN(high) − EN(low)',
        [mapLine(String(lo), loSym), mapLine(String(hi), hiSym)],
        hi + ' − ' + lo, p.delta, '', 1, null,
        'ΔEN = ' + p.delta + ' → ' + p.bond.toLowerCase() + ' bond.');
    }
    if (v === 1) {
      const wrong = ['Ionic', 'Polar covalent', 'Nonpolar covalent', 'Metallic'].filter(function (x) { return x !== p.bond; });
      return doneChoice('cg_deltaEN', v,
        'What type of bond forms between ' + p.a + ' (EN ' + p.ea + ') and ' + p.b + ' (EN ' + p.eb + ')?',
        'ΔEN = EN(high) − EN(low); ≥ 1.8 ionic · 0.5–1.7 polar covalent · ≤ 0.4 nonpolar covalent',
        [mapLine(String(p.ea), p.a), mapLine(String(p.eb), p.b)],
        p.delta + ' → ' + p.bond,
        p.bond, wrong, p.bond,
        'ΔEN = ' + hi + ' − ' + lo + ' = ' + p.delta + '. With ΔEN = ' + p.delta + ', the bond is ' + p.bond.toLowerCase() + '.',
        'bond type = ' + p.bond);
    }
    return done('cg_deltaEN', v,
      'The ΔEN of the ' + p.a + '–' + p.b + ' bond is ' + p.delta + ' and its more electronegative atom has EN = ' + hi + '. What is the EN of the other atom?',
      'EN(low) = EN(high) − ΔEN',
      [mapLine(String(p.delta), 'ΔEN'), mapLine(String(hi), 'EN(high)')],
      hi + ' − ' + p.delta, lo, '', 1);
  };

  /* ============================ Chemistry-Practical ============================ */
  function bmiCategory(b) {
    if (b < 18.5) return 'Thin';
    if (b < 25) return 'Healthy';
    if (b < 30) return 'Overweight';
    return 'Obese';
  }
  function nearBmiBoundary(b) { return Math.abs(b - 18.5) < 0.2 || Math.abs(b - 25) < 0.2 || Math.abs(b - 30) < 0.2 || b < 14 || b > 45; }

  QUESTION_GENERATORS.cp_bmiMetric = function () {
    const v = randInt(0, 2);
    if (v === 0) {
      let h, w, b, tries = 0;
      do { h = rnd(1.50, 1.95, 0.01); w = rnd(45, 125, 0.5); b = w / (h * h); tries++; } while (nearBmiBoundary(b) && tries < 300);
      return done('cp_bmiMetric', v,
        'A student weighs ' + w + ' kg and is ' + h + ' m tall. Calculate the BMI.',
        'BMI = weight (kg) ÷ height (m)²',
        [mapLine(w + ' kg', 'weight'), mapLine(h + ' m', 'height')],
        w + ' ÷ ' + h + '²', b, 'kg/m²', 1, null,
        'A BMI of ' + fmtSci(b, 1) + ' falls in the ' + bmiCategory(b) + ' range (< 18.5 thin · 18.5–24.9 healthy · 25–29.9 overweight · ≥ 30 obese).');
    }
    if (v === 1) {
      let hcm, w, b, tries = 0;
      do { hcm = randInt(150, 195); w = rnd(45, 125, 0.5); b = w / Math.pow(hcm / 100, 2); tries++; } while (nearBmiBoundary(b) && tries < 300);
      const hm = hcm / 100;
      return done('cp_bmiMetric', v,
        'A patient weighs ' + w + ' kg and is ' + hcm + ' cm tall. Calculate the BMI.',
        'BMI = weight (kg) ÷ height (m)²  (convert cm → m first)',
        [mapLine(w + ' kg', 'weight'), mapLine(hcm + ' cm', 'height')],
        w + ' ÷ (' + hcm + ' ÷ 100)² = ' + w + ' ÷ ' + fmtSci(hm, 2) + '²', b, 'kg/m²', 1, null,
        'A BMI of ' + fmtSci(b, 1) + ' falls in the ' + bmiCategory(b) + ' range.');
    }
    const target = rnd(17, 34, 0.5);
    const h = rnd(1.55, 1.92, 0.01);
    const w = clean(target * h * h);
    return done('cp_bmiMetric', v,
      'What weight (kg) corresponds to a BMI of ' + target + ' for a person ' + h + ' m tall?',
      'weight = BMI × height²',
      [mapLine(target + ' kg/m²', 'BMI'), mapLine(h + ' m', 'height')],
      target + ' × ' + h + '²', w, 'kg', 1);
  };

  QUESTION_GENERATORS.cp_bmiImperial = function () {
    const v = randInt(0, 1);
    if (v === 0) {
      let lb, inch, b, tries = 0;
      do { lb = rnd(90, 260, 1); inch = rnd(58, 76, 1); b = 703 * lb / (inch * inch); tries++; } while (nearBmiBoundary(b) && tries < 300);
      return done('cp_bmiImperial', v,
        'A person weighs ' + lb + ' lb and is ' + inch + ' in tall. Calculate the BMI using the imperial formula.',
        'BMI = 703 × weight (lb) ÷ height (in)²',
        [mapLine(lb + ' lb', 'weight'), mapLine(inch + ' in', 'height')],
        '703 × ' + lb + ' ÷ ' + inch + '²', b, 'kg/m²', 1, null,
        'A BMI of ' + fmtSci(b, 1) + ' falls in the ' + bmiCategory(b) + ' range.');
    }
    const target = rnd(17, 34, 0.5);
    const inch = randInt(58, 76);
    const lb = clean(target * inch * inch / 703);
    return done('cp_bmiImperial', v,
      'What weight (lb) corresponds to a BMI of ' + target + ' for a person ' + inch + ' in tall? (BMI = 703 × lb ÷ in²)',
      'weight (lb) = BMI × height (in)² ÷ 703',
      [mapLine(target + ' kg/m²', 'BMI'), mapLine(inch + ' in', 'height')],
      target + ' × ' + inch + '² ÷ 703', lb, 'lb', 1);
  };

  QUESTION_GENERATORS.cp_bmiCategory = function () {
    const v = randInt(0, 1);
    const cats = ['Thin', 'Healthy', 'Overweight', 'Obese'];
    if (v === 0) {
      const b = pick([17.2, 18.4, 18.5, 22.0, 24.8, 24.9, 25.0, 27.5, 29.5, 29.9, 30.0, 33.4, 38.0]);
      const cat = bmiCategory(b);
      const wrong = cats.filter(function (c) { return c !== cat; });
      return doneChoice('cp_bmiCategory', v,
        'A person has a BMI of ' + b + ' kg/m². Which category does this fall into?',
        '< 18.5 thin · 18.5–24.9 healthy · 25–29.9 overweight · ≥ 30 obese',
        [mapLine('BMI = ' + b, 'BMI')],
        'BMI = ' + b + ' → ' + cat,
        cat, wrong, cat,
        'The ranges are: < 18.5 Thin; 18.5 to 24.9 Healthy; 25 to 29.9 Overweight; 30 and above Obese. A BMI of ' + b + ' is ' + cat + '. At a boundary value, use the range: 18.5 is healthy, 25.0 is overweight, 30.0 is obese.',
        'category = ' + cat);
    }
    let h, w, b, tries = 0;
    do { h = rnd(1.50, 1.95, 0.01); w = rnd(45, 125, 0.5); b = w / (h * h); tries++; } while (nearBmiBoundary(b) && tries < 300);
    const cat = bmiCategory(b);
    const wrong = cats.filter(function (c) { return c !== cat; });
    return doneChoice('cp_bmiCategory', v,
      'A student weighs ' + w + ' kg and is ' + h + ' m tall. Which BMI category is correct?',
      'BMI = weight (kg) ÷ height (m)²; then compare with the categories',
      [mapLine(w + ' kg', 'weight'), mapLine(h + ' m', 'height')],
      w + ' ÷ ' + h + '² = ' + fmtSci(b, 1),
      cat, wrong, cat,
      'BMI = ' + w + ' ÷ ' + h + '² ≈ ' + fmtSci(b, 1) + '. With the ranges (< 18.5 Thin; 18.5–24.9 Healthy; 25–29.9 Overweight; ≥ 30 Obese) this is ' + cat + '.',
      'category = ' + cat);
  };

  /* ============================ English-for-Medicine ============================ */
  QUESTION_GENERATORS.eng_bmi = function () {
    const v = randInt(0, 1);
    if (v === 0) {
      let h, w, b, tries = 0;
      do { h = rnd(1.55, 1.92, 0.01); w = rnd(48, 120, 0.5); b = w / (h * h); tries++; } while (nearBmiBoundary(b) && tries < 300);
      return done('eng_bmi', v,
        'A patient weighs ' + w + ' kg and is ' + h + ' m tall. Calculate the BMI (kg/m²).',
        'BMI = weight (kg) ÷ height (m)²',
        [mapLine(w + ' kg', 'weight'), mapLine(h + ' m', 'height')],
        w + ' ÷ ' + h + '²', b, 'kg/m²', 1, null,
        'Benchmarks: overweight = BMI of 25 (or more); obesity = BMI of 30+. (BMI is not usable for children.)');
    }
    const b = pick([25.0, 26.5, 28.0, 29.5, 30.0, 32.0, 35.0, 38.0]);
    const cat = b < 30 ? 'Overweight' : 'Obesity';
    const wrong = ['Overweight', 'Obesity', 'Healthy weight (below 25)', 'Underweight (below 18.5)'].filter(function (x) { return x !== cat; });
    const desc = b < 30 ? 'overweight (BMI of 25 or more)' : 'obesity (BMI of 30+)';
    return doneChoice('eng_bmi', v,
      'According to the benchmarks (overweight = BMI of 25 or more; obesity = BMI of 30+), a patient with a BMI of ' + b + ' is best described as:',
      'overweight = BMI of 25 (or more) · obesity = BMI of 30+',
      [mapLine('BMI = ' + b, 'BMI')],
      'BMI = ' + b + ' → ' + desc,
      cat === 'Overweight' ? 'Overweight (25 or more, below 30)' : 'Obesity (30+)', wrong, cat,
      'The benchmark for overweight is a BMI of 25 or more, and for obesity a BMI of 30+. A BMI of ' + b + ' is in the ' + desc + ' range.',
      'category = ' + cat);
  };

  /* ============================ sets, registry, public API ============================ */
  const SETS = {
    'chem-general': ['cg_moleMass', 'cg_avogadro', 'cg_molarMass', 'cg_percentComposition', 'cg_empiricalFormula', 'cg_percentYield', 'cg_limiting', 'cg_massPercent', 'cg_volumePercent', 'cg_weightVolume', 'cg_ppm', 'cg_moleFraction', 'cg_molality', 'cg_molarity', 'cg_massForMolarity', 'cg_dilution', 'cg_normality', 'cg_titration', 'cg_pH', 'cg_phBase', 'cg_buffer', 'cg_deltaEN'],
    'chem-practical': ['cp_bmiMetric', 'cp_bmiImperial', 'cp_bmiCategory'],
    'english-for-medicine': ['eng_bmi']
  };
  const SUBJECT_META = {
    'chem-general': { name: 'Chemistry – General', short: 'Chemistry-General', scope: 'PT1: Ch 1–2 · PT2: Ch 3–4 · Finals-only: Ch 5' },
    'chem-practical': { name: 'Chemistry – Practical', short: 'Chemistry-Practical', scope: 'All 14 labs are Finals-only' },
    'english-for-medicine': { name: 'English for Medicine', short: 'English-for-Medicine', scope: 'PT1: units 7–8 · PT2: units 9–10 · Finals-only: units 11–12 + ERD' }
  };

  function allKeys() { return Object.keys(QUESTION_GENERATORS); }
  function generateQuestion(selectedKeys) {
    const keys = (selectedKeys && selectedKeys.length ? selectedKeys : allKeys()).filter(function (k) { return QUESTION_GENERATORS[k]; });
    return QUESTION_GENERATORS[pick(keys.length ? keys : allKeys())]();
  }
  function register(key, meta, fn) { FORMULA_METADATA[key] = meta; QUESTION_GENERATORS[key] = fn; }

  const helpers = {
    done: done, doneChoice: doneChoice, pick: pick, randInt: randInt, rnd: rnd, rndE: rndE, clean: clean,
    mapLine: mapLine, fmtSci: fmtSci, fmtWithUnit: fmtWithUnit, toSuperscript: toSuperscript, trimZeros: trimZeros,
    buildOpts: buildOpts, AVOGADRO: AVOGADRO, KW: KW
  };

  const api = { formulaSubjects: ["chem-general","chem-practical","english-for-medicine"],
    FORMULA_METADATA: FORMULA_METADATA,
    QUESTION_GENERATORS: QUESTION_GENERATORS,
    generateQuestion: generateQuestion,
    allKeys: allKeys,
    fmtSci: fmtSci,
    register: register,
    helpers: helpers,
    SETS: SETS,
    SUBJECT_META: SUBJECT_META,
    VERSION: '1.0.0'
  };

  global.Sem2FormulaGen = api;
  global.FinalsFormulaGen = api; // the Semester 2 quiz engine (formula-practice.js) reads window.FinalsFormulaGen
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
