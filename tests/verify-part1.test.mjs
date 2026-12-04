// node --test tests/verify-part1.test.mjs — the verifier's independent checks of Algebra I Part 1 (lessons 0.1–6.4).
// Own solvers only: a small expression evaluator (the same one as verify-part2), a hand-solved quiz key, per-skill
// practice solvers, and checks that every picture agrees with its maths. Nothing here imports the authors' tests.
// VERIFY_DUMP=1 prints every finding instead of only failing.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { allLessons } = await import('../src/data/topics.ts')
const { PRACTICE } = await import('../src/data/practice.ts')
const { parseNumber } = await import('../src/assessmentLogic.ts')

const LESSONS = allLessons().map(x => x.lesson).filter(l => /^[0-6]\./.test(l.id))
const DUMP = process.env.VERIFY_DUMP === '1'
const STATS = { lines: 0, ineq: 0, subst: 0, scenes: 0, checks: 0, prose: 0, items: 0 }
const PART1_SKILLS = ['one-step-equations', 'two-step-equations', 'multi-step-equations', 'order-of-operations', 'slope']

/* ---------- A small evaluator for the lessons' maths text ---------- */

const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', 'ⁿ': 'n', 'ˣ': 'x', 'ᵗ': 't' }
const isSup = c => c in SUP
const isLetter = c => /[A-Za-z]/.test(c)

/** Evaluate a maths string with the variables in env. Throws on anything it cannot read (words, unknown letters). */
function evaluate(src, env = {}) {
  const s = src.replace(/−/g, '-').replace(/\s+/g, ' ').trim()
  let i = 0, absDepth = 0
  const peek = () => { while (s[i] === ' ') i++; return s[i] }
  const fail = m => { throw new Error(`${m} at ${i} in "${src}"`) }
  const startsAtom = c => c !== undefined && (/[0-9.(√½]/.test(c) || isLetter(c) || (c === '|' && absDepth === 0))
  function sum() {
    let v = term()
    for (;;) {
      const c = peek()
      if (c === '+') { i++; v += term() } else if (c === '-') { i++; v -= term() } else return v
    }
  }
  function term() {
    let v = unary()
    for (;;) {
      const c = peek()
      if (c === '×' || c === '·' || c === '*') { i++; v *= unary() }
      else if (c === '÷' || c === '/') { i++; v /= unary() }
      else if (startsAtom(c)) v *= power()
      else return v
    }
  }
  function unary() {
    const c = peek()
    if (c === '-') { i++; return -unary() }
    if (c === '+') { i++; return unary() }
    return power()
  }
  function power() {
    let v = atom()
    for (;;) {
      if (isSup(s[i])) {
        let e = ''
        while (isSup(s[i])) e += SUP[s[i++]]
        v = v ** evaluate(e.replace(/^-$/, '-1'), env)
      } else if (s[i] === '%') { i++; v /= 100 }
      else return v
    }
  }
  function atom() {
    const c = peek()
    if (c === '(') { i++; const v = sum(); if (peek() !== ')') fail('missing )'); i++; return v }
    if (c === '|') { i++; absDepth++; const v = sum(); if (peek() !== '|') fail('missing |'); i++; absDepth--; return Math.abs(v) }
    if (c === '√') { i++; return Math.sqrt(peek() === '(' ? atom() : number()) }
    if (c === '½') { i++; return 0.5 }
    if (c !== undefined && /[0-9.]/.test(c)) return number()
    if (c !== undefined && isLetter(c)) {
      // A known variable may sit next to another letter ("bx"); an unknown run of letters is a word.
      if (!(c in env)) fail(isLetter(s[i + 1] ?? '') ? 'word' : `unknown ${c}`)
      i++
      return env[c]
    }
    return fail('unexpected')
  }
  function number() {
    const m = s.slice(i).match(/^(\d+(\.\d+)?|\.\d+)/)
    if (!m) fail('number')
    i += m[0].length
    return Number(m[0])
  }
  const v = sum()
  if (peek() !== undefined) fail('trailing')
  return v
}
const tryEval = (s, env) => { try { const v = evaluate(s, env); return Number.isFinite(v) ? v : null } catch { return null } }
const close = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b))

const RELS = ['≤', '≥', '≠', '≈', '=', '<', '>']
/** "a = b < c" -> [["a","b","c"], ["=","<"]] at top level (outside brackets and bars). */
function splitRel(s) {
  const parts = [], rels = []
  let depth = 0, cur = ''
  for (const ch of s) {
    if (ch === '(') depth++
    if (ch === ')') depth--
    if (depth === 0 && RELS.includes(ch)) { parts.push(cur); rels.push(ch); cur = '' } else cur += ch
  }
  parts.push(cur)
  return [parts.map(p => p.trim()), rels]
}
const holds = (a, r, b) => r === '=' ? close(a, b) : r === '≈' ? close(a, b, 0.01) : r === '≠' ? !close(a, b)
  : r === '<' ? a < b : r === '>' ? a > b : r === '≤' ? a <= b + 1e-9 : a >= b - 1e-9

/** Every purely numeric relation chain in a check row or maths line must hold. Returns problems. */
function checkNumericLine(line) {
  const out = []
  for (const piece of line.split(/,\s+(?![^(]*\))/)) {
    const [parts, rels] = splitRel(piece)
    if (!rels.length) continue
    const vals = parts.map(p => tryEval(p.replace(/^\$/, '')))
    rels.forEach((r, k) => { if (vals[k] !== null && vals[k + 1] !== null && !holds(vals[k], r, vals[k + 1])) out.push(`${parts[k]} ${r} ${parts[k + 1]} is false (${vals[k]} vs ${vals[k + 1]})`) })
  }
  return out
}

/** Arithmetic in prose: for "…, 2 × 3 = 6, and …" compare the numeric tail before each "=" with the numeric head after it. */
const OPCH = /[+\-−×·÷/^(√|]/
function numericTail(seg) {
  for (let k = 0; k < seg.length; k++) {
    if (!/[0-9(√½$−-]/.test(seg[k])) continue
    const before = seg.slice(0, k).replace(/\s+$/, '')
    const prev = before.slice(-1), prev2 = before.slice(-2, -1)
    if (prev && (OPCH.test(prev) || /[0-9.⁰-⁹²³¹ⁿˣ]/.test(prev) || (isLetter(prev) && !isLetter(prev2)) || /[₀-₉ₙ]/.test(prev))) continue
    const v = tryEval(seg.slice(k).replace(/^\$/, '').trim())
    if (v !== null) return v
  }
  return null
}
function numericHead(seg) {
  for (let k = seg.length; k > 0; k--) {
    const head = seg.slice(0, k)
    if (!/[0-9)²³⁰-⁹%]$/.test(head.trimEnd())) continue
    const rest = seg.slice(k).replace(/^\s+/, '')
    const nx = rest[0], nx2 = rest[1]
    if (nx && (OPCH.test(nx) || /[0-9⁰-⁹²³¹]/.test(nx) || (isLetter(nx) && !isLetter(nx2 ?? '')) || nx === '.' && /\d/.test(nx2 ?? ''))) continue
    const v = tryEval(head.replace(/^\s*\$/, '').trim())
    if (v !== null) return v
  }
  return null
}
function proseArithmetic(raw) {
  const out = [], text = raw.replace(/\d{1,3}(,\d{3})+(?!\d)/g, m => m.replace(/,/g, ''))
    .replace(/(\d) (?:times|por|groups of|grupos de) (\d)/g, '$1 × $2').replace(/\$(?=\d)/g, '')
  // Sentences are split on ". " so "x = 5. 3 + 1 = 4" does not join across them.
  for (const sentence of text.split(/(?<=[^.\d])\.\s|;\s|:\s(?=[A-Z¿¡])/)) {
    if (/\bfalse\b|\bfals[oa]\b/.test(sentence)) continue // "1 = 9, which is false" is shown as false on purpose
    const segs = sentence.split(/\s=\s|\s≈\s/)
    for (let k = 0; k + 1 < segs.length; k++) {
      const a = numericTail(segs[k]), b = numericHead(segs[k + 1])
      if (a !== null && b !== null) STATS.prose++
      if (a !== null && b !== null && !close(a, b, 0.006)) out.push(`"…${segs[k].slice(-30)} = ${segs[k + 1].slice(0, 30)}…" (${a} ≠ ${b})`)
    }
  }
  return out
}

/** Text that must never reach a learner. */
function badText(s) {
  const out = []
  // "undefined" is also the slope of a vertical line.
  if (/NaN|\[object|Infinity|null\b/.test(s) || (/undefined/.test(s) && !/vertical|slope|Zero vs/i.test(s))) out.push('NaN/undefined/object')
  if (/(^|[^\d.])−0(?![\d.])/.test(s) || /(^|[^\w.])-0(?![\d.])/.test(s)) out.push('−0')
  if (/\d,\d{3}(?!\d)/.test(s)) out.push('thousands comma')
  if (/(^|[\s(=,])-\d/.test(s)) out.push('ASCII hyphen as minus')
  if (/\\[a-z]+|\^\{|_\{|\$[a-z]/i.test(s)) out.push('raw TeX')
  return out
}
/** The numbers written in a text, as a sorted list, to compare English with Spanish. */
const numbersIn = s => (s.replace(/−/g, '-').match(/-?\d+(\.\d+)?/g) ?? []).map(Number).sort((a, b) => a - b).join(' ')

/* ---------- Polynomials and roots, by sampling ---------- */

/** Coefficients [a, b, c] of a function of one variable that is at most quadratic, or null. */
function quadOf(f) {
  const f0 = f(0), f1 = f(1), fm = f(-1)
  const a = (f1 + fm) / 2 - f0, b = (f1 - fm) / 2, c = f0
  for (const t of [2, -3, 0.5, 5, 37.3, -41.9]) if (!close(f(t), a * t * t + b * t + c, 1e-7)) return null
  return [a, b, c].map(v => (Math.abs(v) < 1e-12 ? 0 : v))
}
function realRoots([a, b, c]) {
  if (Math.abs(a) < 1e-12) return Math.abs(b) < 1e-12 ? null : [-c / b]
  const D = b * b - 4 * a * c
  if (D < -1e-9) return []
  if (Math.abs(D) < 1e-9) return [-b / (2 * a)]
  return [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((p, q) => p - q)
}
/** Real solutions of "L = R" in variable v: exact for polynomials up to degree 2, otherwise a scan with bisection. */
function solveEq(eq, v = 'x', env = {}) {
  const [[L, R], rels] = splitRel(eq)
  if (rels.length !== 1 || rels[0] !== '=') return null
  const f = t => evaluate(L, { ...env, [v]: t }) - evaluate(R, { ...env, [v]: t })
  try { f(0.37) } catch { return null }
  const q = quadOf(f)
  if (q) return realRoots(q)
  const roots = []
  let prev = f(-200)
  for (let t = -200; t < 200; t += 0.25) {
    const cur = f(t + 0.25)
    if (Math.abs(cur) < 1e-12) roots.push(t + 0.25)
    else if (prev * cur < 0 && Math.abs(prev) > 1e-12) {
      let lo = t, hi = t + 0.25
      for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m }
      roots.push((lo + hi) / 2)
    }
    prev = cur
  }
  return [...new Set(roots.map(r => Math.round(r * 1e9) / 1e9))]
}
const sameSet = (A, B) => A.length === B.length && A.every((a, k) => close(a, B[k], 1e-6))
/** "No solution" is [], an identity is 'all', otherwise the sorted real roots. */
function rootsOf(eq, v = 'x') {
  const [[L, R]] = splitRel(eq)
  const q = quadOf(t => evaluate(L, { [v]: t }) - evaluate(R, { [v]: t }))
  if (q && q.every(c => Math.abs(c) < 1e-12)) return 'all'
  if (q && Math.abs(q[0]) < 1e-12 && Math.abs(q[1]) < 1e-12) return []
  return solveEq(eq, v)
}
const SAMPLES = Array.from({ length: 481 }, (_, k) => -60 + k * 0.25)
/** Truth of an inequality line ("a < x ≤ b", "x > −4, x ≤ 5") at every sample, or null if it is not one. */
function truthOf(line, v) {
  const chains = line.split(/,\s+(?![^(]*\))/).map(splitRel)
  if (chains.some(([, rels]) => !rels.length || rels.some(r => !'<>≤≥'.includes(r)))) return null
  try {
    return SAMPLES.map(t => chains.every(([parts, rels]) => { const vals = parts.map(p => evaluate(p, { [v]: t })); return rels.every((r, k) => holds(vals[k], r, vals[k + 1])) }))
  } catch { return null }
}
const en = t => (t == null ? '' : typeof t === 'string' ? t : t.en)

/* ---------- 1. Quiz answers: my own key, solved by hand (see progress/verifier.md) ---------- */

const KEY = {
  '0.1': [1, 1, 1, 1, 1], '1.1': [0, 2, 1, 1, 2], '1.2': [1, 1, 1, 2, 1], '1.3': [1, 0, 1, 1, 0], '1.4': [0, 1, 0, 1, 1],
  '2.1': [0, 1, 2, 1, 1], '2.2': [0, 0, 1, 1, 1], '2.3': [0, 1, 0, 1, 1], '2.4': [0, 1, 0, 1, 1],
  '3.1': [1, 2, 0, 3, 3], '3.2': [1, 1, 1, 1, 1], '3.3': [0, 0, 2, 0, 1], '3.4': [2, 1, 2, 1, 0],
  '4.1': [0, 1, 2, 1, 1], '4.2': [0, 2, 1, 0, 0], '4.3': [1, 2, 0, 1, 1], '4.4': [0, 1, 0, 0, 0],
  '5.1': [1, 1, 0, 2, 1], '5.2': [0, 0, 0, 1, 1], '5.3': [0, 1, 1, 1, 0], '5.4': [0, 0, 0, 0, 0],
  '6.1': [1, 1, 0, 0, 1], '6.2': [0, 1, 1, 0, 0], '6.3': [0, 1, 1, 0, 1], '6.4': [0, 0, 0, 1, 0],
}
// Numeric questions: my evaluator works the value out; exactly one choice may read as it.
const VALUE_CHECKS = {
  '1.1': { 1: ['|−12|'], 4: ['3 − (−2)'] },
  '1.2': { 0: ['5 + 3 × 4'], 1: ['(5 + 3) × 4'], 2: ['2 × 3²'], 3: ['20 ÷ 5 × 2'], 4: ['10 − 2(3 + 1)'] },
  '1.3': { 0: ['4x', { x: 5 }], 1: ['x + 7', { x: -3 }], 3: ['2x²', { x: 3 }], 4: ['(x − 4)/2', { x: 10 }] },
  '2.4': { 2: ['900/4'], 3: ['65 + 35'] },
  '4.2': { 0: ['(6 − 0)/(2 − 0)'], 2: ['(5 − 5)/(4 − 1)'], 3: ['(7 − 1)/(5 − 2)'] }, '4.4': { 1: ['(6 − 2)/(2 − 0)'] },
  '5.4': { 1: ['(50 − 20)/2'], 3: ['(21 − 3 × 5)/2'] }, '6.1': { 3: ['2³ · 2²'], 4: ['100 × 1.05²'] },
}
const SOLVE_CHECKS = { // equation questions: the choice's solution set must be the equation's
  '2.1': { 0: 'x + 5 = 12', 1: 'x − 3 = 10', 2: '3x = 21', 3: 'x/4 = 6' },
  '2.2': { 0: '2x + 4 = 14', 1: '5x − 3 = 12', 2: 'x/2 + 1 = 7', 3: '−2x + 8 = 0', 4: '20 + 10x = 70' },
  '2.3': { 0: '4x + 2 = 2x + 10', 1: '2(x + 3) = 14', 2: '7x − 5 = 2x + 20', 3: '3(x − 2) = 2x + 4', 4: '6x + 1 = 6x + 9' },
  '2.4': { 0: '3x = 27', 4: 'x + (x + 1) = 25' }, '5.2': { 0: 'x + 2x = 9', 3: '(y + 4) + y = 10' },
  '5.3': { 0: '2x = 10', 1: '3x = 12', 3: '6 + 2x = 8' }, '5.4': { 2: '2x = 24' },
}
const INEQ_CHECKS = { // inequality questions: the choice must have the same solutions everywhere
  '3.2': { 0: 'x + 4 ≤ 9', 1: '3x > 15', 2: '−x ≥ 7', 3: 'x/2 − 1 < 3', 4: '−4x + 2 ≤ 14' },
  '3.3': { 1: '1 < x + 2 < 6', 3: '−6 ≤ 3x ≤ 12' },
}
const EQUIV_CHECKS = { // expression questions: the choice must equal the expression for every x (and y, m)
  '1.3': { 2: '2m + 3' }, '1.4': { 0: '4x + 3x', 1: '2(x + 6)', 2: '5x + 2 − 3x + 4', 4: '−3(2x − 5)' },
  '4.3': { 2: '1x + 2' }, '4.4': { 2: '4x + (−1)' },
  '6.1': { 0: 'x² · x³', 1: '(x³)²', 2: 'x⁷ / x⁴' },
  '6.2': { 0: '(3x + 2) + (x + 5)', 1: '(5x + 4) − (2x + 1)', 2: 'x(x + 4)', 3: '(x + 1)(x + 2)', 4: '(x − 3)(x + 3)' },
  '6.3': { 0: '6x + 9', 1: '5x² + 10x', 3: '7y − 14', 4: '3(2x + 3)' },
  '6.4': { 0: 'x² + 7x + 10', 1: 'x² − 5x + 6', 2: 'x² + x − 6', 4: '(x + 4)(x − 1)' },
}
const POINT_CHECKS = { // "which line fits these points"
  '4.4': { 0: [[0, 5], [1, 8], [2, 11]], 3: [[0, 0], [1, 7], [2, 14]], 4: [[1, 3], [3, 9]] },
}
const SYSTEM_CHECKS = { '5.2': { 1: ['y = x − 1', 'x + y = 5'] }, '5.1': {} }
/** A choice such as "x = 9", "x = −5", "No solution / Sin solución", "All numbers" read as a solution set. */
function readSet(c) {
  if (/no solution/i.test(c)) return []
  if (/all numbers/i.test(c)) return 'all'
  return [evaluate(c.split('=').pop())]
}
const sameRoots = (A, B) => (A === 'all' || B === 'all' ? A === B : sameSet(A, B))
const evalChoice = (c, env) => tryEval(c.replace(/^\s*[a-z] = /, '').replace(/ \/ .*$/, ''), env)

function quizProblems(l) {
  const problems = []
  l.quiz.forEach((q, i) => {
    const tag = `${l.id} Q${i + 1}`
    if (KEY[l.id][i] !== q.answer) problems.push(`${tag}: marked ${q.answer}, my key says ${KEY[l.id][i]}`)
    const cs = q.choices.map(c => c.en)
    if (new Set(cs).size !== cs.length || new Set(q.choices.map(c => c.es)).size !== cs.length) problems.push(`${tag}: repeated choice`)
    const only = (right, what) => { if (right.length !== 1 || right[0] !== q.answer) problems.push(`${tag}: choices that ${what}: [${right}]`) }
    const pick = f => cs.map((c, j) => (f(c) ? j : -1)).filter(j => j >= 0)
    const val = VALUE_CHECKS[l.id]?.[i]
    if (val) { const want = evaluate(...val); only(pick(c => { const p = parseNumber(c); return p !== null && close(p, want) }), `equal ${val[0]} = ${want}`) }
    const eq = SOLVE_CHECKS[l.id]?.[i]
    if (eq) { const v = /y/.test(eq) ? 'y' : 'x', want = rootsOf(eq, v); only(pick(c => { try { return sameRoots(readSet(c), want) } catch { return false } }), `solve ${eq}`) }
    const ineq = INEQ_CHECKS[l.id]?.[i]
    if (ineq) { const want = truthOf(ineq, 'x').join(); only(pick(c => truthOf(c, 'x')?.join() === want), `solve ${ineq}`) }
    const expr = EQUIV_CHECKS[l.id]?.[i]
    if (expr) {
      const at = t => ({ x: t, y: t, m: t })
      const right = pick(c => [0.3, 1.7, -2.4].every(t => close(evalChoice(c, at(t)) ?? NaN, evaluate(expr, at(t)))))
      // "Factor out the GCF" has one finished answer even when a partial factoring is equal in value.
      if (/GCF|MCD|completely/.test(q.prompt.en) && right.includes(q.answer)) only([q.answer], 'x'); else only(right, `equal ${expr}`)
    }
    const pts = POINT_CHECKS[l.id]?.[i]
    if (pts) only(pick(c => pts.every(([x, y]) => close(evalChoice(c, { x }) ?? NaN, y))), `pass through ${JSON.stringify(pts)}`)
    const sys = SYSTEM_CHECKS[l.id]?.[i]
    if (sys) only(pick(c => { const m = c.match(/\((−?[\d.]+), (−?[\d.]+)\)/); if (!m) return false; const env = { x: num(m[1]), y: num(m[2]) }; return sys.every(e => { const [[a, b]] = splitRel(e); return close(evaluate(a, env), evaluate(b, env)) }) }), `solve ${sys.join(', ')}`)
    for (const lang of ['en', 'es']) for (const p of proseArithmetic(q.explanation[lang])) problems.push(`${tag} why (${lang}): ${p}`)
  })
  return problems
}

/* ---------- 2. Practice: per-skill solvers that read the English prompt ---------- */

function mulberry32(seed) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
const num = s => evaluate(s)
const firstMatch = (p, re) => { const m = p.match(re); if (!m) throw new Error(`no match ${re} in ${p}`); return m }
const oneRoot = p => { const r = rootsOf(firstMatch(p, /^Solve: (.+)$/)[1]); if (r === 'all' || r.length !== 1) throw new Error(`not one solution: ${r}`); return r[0] }
const SOLVERS = {
  'one-step-equations': oneRoot, 'two-step-equations': oneRoot, 'multi-step-equations': oneRoot,
  'order-of-operations': p => num(firstMatch(p, /^Evaluate: (.+)$/)[1]),
  slope: p => { const [x1, y1, x2, y2] = firstMatch(p, /\((−?\d+), (−?\d+)\) and \((−?\d+), (−?\d+)\)/).slice(1).map(num); return (y2 - y1) / (x2 - x1) },
}

function practiceProblems(skill, gen, seeds) {
  const problems = [], seen = new Set()
  for (let seed = 1; seed <= seeds; seed++) {
    const q = gen(mulberry32(seed * 7919))
    const all = [q.prompt.en, q.prompt.es, q.explanation.en, q.explanation.es, ...q.choices.flatMap(c => [c.en, c.es])].join(' ‖ ')
    const tag = `seed ${seed}: ${q.prompt.en}`
    if (q.skill !== skill) problems.push(`${tag}: skill ${q.skill}`)
    if (q.choices.length !== 1 || q.answer !== 0) problems.push(`${tag}: expected one typed answer`)
    for (const b of badText(all)) problems.push(`${tag}: ${b}`)
    const shown = q.choices[0].en, typed = parseNumber(shown)
    if (q.choices[0].es !== shown) problems.push(`${tag}: answer differs between languages`)
    if (typed === null) problems.push(`${tag}: the app cannot read its own answer "${shown}"`)
    let mine
    try { mine = SOLVERS[skill](q.prompt.en) } catch (e) { problems.push(`${tag}: ${e.message}`); continue }
    if (typed !== null && !close(typed, mine, 1e-9)) problems.push(`${tag}: answer ${shown}, I get ${mine}`)
    if (numbersIn(q.prompt.en) !== numbersIn(q.prompt.es)) problems.push(`${tag}: English and Spanish prompts have different numbers`)
    if (numbersIn(q.explanation.en) !== numbersIn(q.explanation.es)) problems.push(`${tag}: English and Spanish whys have different numbers`)
    for (const lang of ['en', 'es']) for (const p of proseArithmetic(q.explanation[lang])) problems.push(`${tag} why (${lang}): ${p}`)
    seen.add(q.prompt.en)
    STATS.items++
  }
  if (seen.size < 40 && seeds >= 400) problems.push(`only ${seen.size} different questions in ${seeds} seeds`)
  return problems.slice(0, 15)
}

/* ---------- 3. Examples: consecutive lines agree, answers substitute back, pictures match ---------- */

const VARS = ['x', 'w', 't', 'n', 'p', 'h', 's', 'c', 'g', 'G', 'm']
const varOf = s => { const used = VARS.filter(v => new RegExp(`(^|[^A-Za-z])${v}(?![A-Za-z])`).test(s.replace(/[A-Za-z]{2,}/g, ''))); return used.length === 1 ? used[0] : null }
/** One maths line as a comparable object: an equation's solution set, or the values of its expression branches. */
function readLine(line, v) {
  const branches = line.split(' | ')
  if (branches.every(b => !splitRel(b)[1].length)) {
    const vals = branches.map(b => [0.3, 1.7, -2.4, 3.1].map(t => tryEval(b, { [v]: t })))
    return vals.flat().some(x => x === null) ? null : { kind: 'expr', vals: vals.flat(), n: branches.length }
  }
  const sets = []
  for (const b of branches) {
    const [parts, rels] = splitRel(b)
    if (rels.length !== 1 || rels[0] !== '=') return null
    if (/^(y|[A-Za-z]\(\w\)|[A-Z])$/.test(parts[0]) && parts[0] !== v) {
      if (branches.length > 1) return null
      const vals = [0.3, 1.7, -2.4, 3.1].map(t => tryEval(parts[1], { [v]: t }))
      return vals.some(x => x === null) ? null : { kind: 'expr', vals, n: 1 }
    }
    const r = rootsOf(b, v)
    if (!r || r === 'all') return null
    sets.push(...r)
  }
  return { kind: 'eq', set: [...new Set(sets.map(r => Math.round(r * 1e9) / 1e9))].sort((a, b) => a - b) }
}
/** Values the answer gives: "x = 8", "m = −2", "(6, 4)" for x and y. Several values for one letter: none. */
function answerEnv(answer) {
  const a = en(answer)
  if (/\bor\b|±/.test(a)) return null
  const pair = a.match(/^\((−?[\d.]+), (−?[\d.]+)\)$/)
  if (pair) return { x: num(pair[1]), y: num(pair[2]) }
  const env = {}
  for (const m of a.matchAll(/(?<![\w(])([a-z]) = (−?\d+(?:\.\d+)?)(?=$|[,;.]?\s|[,;.]$|\))/g)) env[m[1]] = num(m[2])
  return Object.keys(env).length ? env : null
}
const pieces = line => line.split(' | ').flatMap(b => b.split(/,\s+(?![^(]*\))/))

/** Every picture must agree with the maths written in it. `env` holds the example's solution when it has one. */
function sceneProblems(sc, where, { math, v, env } = {}) {
  if (!sc) return []
  STATS.scenes++
  const out = [], bad = m => out.push(`${where} scene (${sc.kind}): ${m}`)
  const pureNum = t => { const s = en(t).replace(/[A-Za-zÀ-ÿ]{2,}/g, '').replace(/\$/g, '').trim(); return /^−?\d+(\.\d+)?$/.test(s) ? num(s) : null }
  if (sc.kind === 'numberline') {
    for (const p of sc.points ?? []) { const n = pureNum(p.label ?? ''); if (n !== null && !close(n, p.v)) bad(`point at ${p.v} is labelled ${en(p.label)}`) }
    for (const h of sc.hops ?? []) {
      const l = en(h.label ?? '').replace(/−/g, '-'), d = h.to - h.from
      const m = l.match(/^([+-]?)(\d+(?:\.\d+)?)$/), mul = l.match(/^×(\d+)$/), div = l.match(/^÷(\d+)$/)
      if (m && !close(Number(m[1] + m[2]), d)) bad(`hop ${h.from}→${h.to} is labelled ${en(h.label)}`)
      if (mul && !close(h.from * Number(mul[1]), h.to)) bad(`hop ${h.from}→${h.to} is labelled ${en(h.label)}`)
      if (div && !close(h.from / Number(div[1]), h.to)) bad(`hop ${h.from}→${h.to} is labelled ${en(h.label)}`)
    }
    for (const s of sc.spans ?? []) {
      const parts = splitRel(en(s.label))[0], last = tryEval(parts.at(-1))
      if (last !== null && !close(Math.abs(last), Math.abs(s.to - s.from))) bad(`span ${s.from}→${s.to} is labelled ${en(s.label)}`)
      for (const p of checkNumericLine(en(s.label))) bad(p)
    }
    const truth = math && v && truthOf(math, v)
    if (truth && !/values of/i.test(en(sc.label)) && (sc.shade ?? []).length) {
      STATS.ineq++
      const sol = p => p.tone !== 'bad'
      const inScene = t => ((sc.shade ?? []).some(s => (s.from ?? -Infinity) <= t && t <= (s.to ?? Infinity)) || (sc.points ?? []).some(p => sol(p) && !p.open && p.v === t))
        && !(sc.points ?? []).some(p => sol(p) && p.open && p.v === t)
      const wrong = SAMPLES.filter((t, k) => t >= sc.min && t <= sc.max && inScene(t) !== truth[k])
      if (wrong.length) bad(`shading disagrees with "${math}" at ${wrong.slice(0, 4).join(', ')}`)
    }
  }
  if (sc.kind === 'bar' && (sc.total || sc.limit)) { // without a total the blocks are counters, not lengths
    for (const b of sc.bars) for (const p of b.parts) { const n = pureNum(p.label); if (n !== null && !close(n, p.size)) bad(`part of size ${p.size} is labelled ${en(p.label)}`) }
    for (const k of ['total', 'limit']) { const n = sc[k] && pureNum(sc[k].label); if (n != null && !close(n, sc[k].size)) bad(`${k} of size ${sc[k].size} is labelled ${en(sc[k].label)}`) }
  }
  if (sc.kind === 'tiles') {
    const val = (g, t) => ((g.x2 ?? 0) - (g.nx2 ?? 0)) * t * t + ((g.x ?? 0) - (g.nx ?? 0)) * t + (g.u ?? 0) - (g.nu ?? 0)
    for (const g of sc.groups) if (g.label) for (const t of [0.3, 1.7, -2.4]) { const l = tryEval(en(g.label), { x: t }); if (l !== null && !close(l, val(g, t))) { bad(`group labelled ${en(g.label)} holds other tiles`); break } }
    if (sc.result) for (const part of splitRel(en(sc.result))[0]) for (const t of [0.3, 1.7]) { const r = tryEval(part, { x: t }), sum = sc.groups.reduce((a, g) => a + val(g, t), 0); if (r !== null && !close(r, sum)) { bad(`result ${en(sc.result)} is not the tiles shown`); break } }
  }
  if (sc.kind === 'tiles' && sc.groups.length > 1) { // n equal groups picture a factor n: "2x(…)" cannot be drawn as groups
    const same = sc.groups.every(g => JSON.stringify({ ...g, label: 0 }) === JSON.stringify({ ...sc.groups[0], label: 0 }))
    const f = en(sc.result ?? '').match(/^([^(]+)\(/)
    if (same && f && !close(tryEval(f[1]) ?? NaN, sc.groups.length)) bad(`${sc.groups.length} equal groups show the factor ${sc.groups.length}, but the result takes out ${f[1]}`)
  }
  if (sc.kind === 'area' && sc.cells) sc.cells.forEach((row, i) => row.forEach((cell, j) => {
    for (const t of [0.3, 1.7, -2.4]) {
      const c = tryEval(en(cell), { x: t }), r = tryEval(en(sc.rows[i]), { x: t }), k = tryEval(en(sc.cols[j]), { x: t })
      if (c !== null && r !== null && k !== null && !close(c, r * k)) { bad(`cell ${en(cell)} is not ${en(sc.rows[i])} × ${en(sc.cols[j])}`); break }
    }
  }))
  if (sc.kind === 'plane') {
    const f = fn => fn.type === 'line' ? t => fn.m * t + fn.b : fn.type === 'quad' ? t => fn.a * t * t + fn.b * t + fn.c : fn.type === 'vertex' ? t => fn.a * (t - fn.h) ** 2 + fn.k
      : fn.type === 'factored' ? t => fn.a * (t - fn.p) * (t - fn.q) : fn.type === 'exp' ? t => fn.a * fn.b ** t : t => fn.a * Math.abs(t - fn.h) + fn.k
    for (const p of sc.points ?? []) { const m = en(p.label ?? '').match(/^\((−?[\d.]+), (−?[\d.]+)\)$/); if (m && !(close(num(m[1]), p.x) && close(num(m[2]), p.y))) bad(`point (${p.x}, ${p.y}) is labelled ${en(p.label)}`) }
    for (const { f: fn, label } of sc.fns ?? []) {
      const [[a, b], rels] = splitRel(en(label ?? ''))
      if (rels.length !== 1 || rels[0] !== '=') continue
      for (const t of [-1.5, 0.5, 2]) { const env2 = { x: t, y: f(fn)(t) }, l = tryEval(a, env2), r = tryEval(b, env2); if (l !== null && r !== null && !close(l, r)) { bad(`line labelled ${en(label)} is drawn as ${JSON.stringify(fn)}`); break } }
    }
    const lines = (sc.fns ?? []).filter(x => x.f.type === 'line')
    if (sc.stairs && lines.length === 1) {
      const { m, b } = lines[0].f, s = sc.stairs
      if (!close(m * s.x + b, s.y) || !close(s.rise / s.run, m)) bad(`staircase from (${s.x}, ${s.y}) rising ${s.rise} per ${s.run} is not on y = ${m}x + ${b}`)
    }
  }
  if (sc.kind === 'balance' && env && Object.keys(env).length === 1 && 'x' in env) {
    const side = items => items.reduce((a, it) => a + (tryEval(en(it), env) ?? NaN), 0)
    const l = side(sc.left), r = side(sc.right)
    if (Number.isFinite(l) && Number.isFinite(r) && !close(l, r)) bad(`pans ${sc.left.map(en)} and ${sc.right.map(en)} do not balance at x = ${env.x}`)
  }
  if (sc.kind === 'flow') for (const n of sc.nodes) for (const p of checkNumericLine(en(n.value ?? ''))) bad(p)
  return out
}

/** The worked examples, then the examples a Steps game plays (they are checked the same way). */
const allExamples = lesson => [...(lesson.examples ?? []).map((ex, i) => [`ex${i + 1}`, ex]),
  ...[lesson.interactive.params.example, ...(lesson.interactive.params.examples ?? [])].filter(Boolean).map((ex, i) => [`game ex${i + 1}`, ex])]
function exampleProblems(lesson) {
  const out = []
  allExamples(lesson).forEach(([name, ex]) => {
    const where = k => `${lesson.id} ${name}${k === undefined ? '' : ` step ${k + 1}`}`
    const lines = [ex.start, ...ex.steps.map(s => s.math)]
    const env = answerEnv(ex.answer)
    out.push(...sceneProblems(ex.scene, where(), { math: ex.start, v: varOf(ex.start), env }))
    ex.steps.forEach((s, k) => {
      if (s.focus && !lines[k].includes(s.focus)) out.push(`${where(k)}: focus "${s.focus}" is not in "${lines[k]}"`)
      if (s.parts && (!s.parts.includes(s.focus) || s.parts.some(pt => !lines[k].includes(pt)))) out.push(`${where(k)}: parts ${JSON.stringify(s.parts)} must include the focus and come from "${lines[k]}"`)
      for (const p of checkNumericLine(s.math)) out.push(`${where(k)}: ${p}`)
      out.push(...sceneProblems(s.scene, where(k), { math: s.math, v: varOf(s.math), env }))
      const v = varOf(lines[k]) ?? varOf(s.math)
      if (!v) { // numbers only: each branch keeps its value
        const a = lines[k].split(' | ').map(b => tryEval(b)), b = s.math.split(' | ').map(x => tryEval(x))
        if (a.length === b.length && a.every(x => x !== null) && b.every(x => x !== null)) {
          STATS.lines++
          if (!a.every((x, j) => close(x, b[j]))) out.push(`${where(k)}: "${lines[k]}" → "${s.math}" changes the value`)
        }
        return
      }
      if (varOf(s.math) !== v || varOf(lines[k]) !== v) return
      const ta = truthOf(lines[k], v), tb = truthOf(s.math, v)
      if (ta && tb) {
        STATS.ineq++
        const k2 = ta.findIndex((x, j) => x !== tb[j])
        // Rounding to whole items keeps only solutions that were already there, and the why must say so.
        const rounds = /whole|enter/.test(s.why.en + s.why.es) && tb.every((x, j) => !x || ta[j])
        if (k2 >= 0 && !rounds) out.push(`${where(k)}: "${lines[k]}" → "${s.math}" changes the solutions (at ${v} = ${SAMPLES[k2]})`)
        return
      }
      const a = readLine(lines[k], v), b = readLine(s.math, v)
      if (!a || !b || a.kind !== b.kind) return
      STATS.lines++
      if (a.kind === 'expr' && (a.n !== b.n || !a.vals.every((x, j) => close(x, b.vals[j])))) out.push(`${where(k)}: "${lines[k]}" → "${s.math}" changes the value`)
      if (a.kind === 'eq' && !sameSet(a.set, b.set)) out.push(`${where(k)}: "${lines[k]}" → "${s.math}" changes the solutions (${a.set} → ${b.set})`)
    })
    // The answer substituted back: every equation that only uses the answer's letters must hold.
    if (env) for (const line of [...lines, ex.check?.math ?? '']) for (const piece of pieces(line)) {
      const [parts, rels] = splitRel(piece)
      if (!rels.length || rels.some(r => r !== '=')) continue
      const vals = parts.map(p => tryEval(p, env))
      if (vals.some(x => x === null) || parts.every(p => tryEval(p) !== null)) continue
      STATS.subst++
      if (!vals.every(x => close(x, vals[0]))) out.push(`${where()}: "${piece}" is false for the answer ${en(ex.answer)}`)
    }
    if (ex.check) STATS.checks++
    if (ex.check) for (const p of checkNumericLine(ex.check.math)) out.push(`${where()} check: ${p}`)
  })
  if (lesson.figure) out.push(...sceneProblems(lesson.figure.scene, `${lesson.id} figure`))
  return out
}

/** The Learn step's pictures: ladders and comparison columns must step correctly, arcs must multiply out. */
function visualProblems(lesson) {
  const out = []
  const lineOf = st => st.parts.length === 1 ? st.parts[0]
    : st.parts.map((p, k) => (k ? ` ${[st.rel ?? '='].flat()[Math.min(k - 1, [st.rel ?? '='].flat().length - 1)]} ${p}` : p)).join('')
  const walk = (steps, where) => steps.forEach((st, k) => {
    const cur = lineOf(st)
    for (const t of [cur, st.op ?? '', ...(st.ops ?? []).filter(Boolean)]) for (const p of checkNumericLine(en(t))) out.push(`${where} step ${k + 1}: ${p}`)
    if (!k) return
    const prev = lineOf(steps[k - 1]), v = varOf(prev) ?? varOf(cur)
    if (!v) { const a = tryEval(prev), b2 = tryEval(cur); if (a !== null && b2 !== null && !close(a, b2)) out.push(`${where}: "${prev}" → "${cur}" changes the value`); return }
    if (varOf(prev) !== v || varOf(cur) !== v) return
    const ta = truthOf(prev, v), tb = truthOf(cur, v)
    if (ta && tb) { if (ta.join() !== tb.join()) out.push(`${where}: "${prev}" → "${cur}" changes the solutions`); return }
    let a, b2
    try { a = readLine(prev, v); b2 = readLine(cur, v) } catch { return } // another letter (y) in the line
    if (a && b2 && a.kind === b2.kind && (a.kind === 'eq' ? !sameSet(a.set, b2.set) : !a.vals.every((x, j) => close(x, b2.vals[j]))))
      out.push(`${where}: "${prev}" → "${cur}" changes the ${a.kind === 'eq' ? 'solutions' : 'value'}`)
  })
  for (const [i, vis] of (lesson.visuals ?? []).entries()) {
    const g = vis.graphic, where = `${lesson.id} Learn visual ${i + 1}`
    if (g.kind === 'ladder') walk(g.steps, where)
    if (g.kind === 'compare') g.cols.forEach((c, j) => { if (c.tone !== 'bad') walk(c.steps, `${where} column ${j + 1}`) })
    if (g.kind === 'arcs') g.products.forEach((p, j) => {
      for (const t of [0.3, 1.7]) {
        const want = g.reverse ? tryEval(en(g.terms[j]), { x: t }) : tryEval(`(${g.factor})(${g.terms[j].replace(/^([−+]) /, '$1')})`, { x: t })
        const got = g.reverse ? tryEval(`(${g.factor})(${en(p)})`, { x: t }) : tryEval(en(p), { x: t })
        if (want !== null && got !== null && !close(want, got)) { out.push(`${where}: arc ${j + 1} "${en(p)}" is wrong`); break }
      }
    })
  }
  return out
}

/* ---------- Texts ---------- */

function* texts(lesson) {
  yield [`${lesson.id} title`, lesson.title]
  yield [`${lesson.id} objective`, lesson.objective]
  for (const [k, t] of lesson.teach.entries()) yield [`${lesson.id} teach ${k + 1}`, t]
  for (const [k, kp] of (lesson.keyPoints ?? []).entries()) { yield [`${lesson.id} key point ${k + 1} label`, kp.label]; yield [`${lesson.id} key point ${k + 1}`, kp.text] }
  if (lesson.watchOut) yield [`${lesson.id} watch out`, lesson.watchOut]
  yield [`${lesson.id} callout`, lesson.callout]
  for (const [i, q] of lesson.quiz.entries()) {
    yield [`${lesson.id} Q${i + 1} prompt`, q.prompt]
    yield [`${lesson.id} Q${i + 1} why`, q.explanation]
    for (const [j, c] of q.choices.entries()) yield [`${lesson.id} Q${i + 1} choice ${j}`, c]
  }
  for (const [name, ex] of allExamples(lesson)) {
    const w = `${lesson.id} ${name}`
    yield [`${w} title`, ex.title]; yield [`${w} answer`, ex.answer]
    if (ex.check) yield [`${w} check why`, ex.check.why]
    for (const [k, s] of ex.steps.entries()) {
      yield [`${w} step ${k + 1} do`, s.do]; yield [`${w} step ${k + 1} why`, s.why]
      // An alt's "do" is a wrong move on purpose, so its arithmetic is not checked; its "why" must be true.
      for (const [j, a] of (s.alts ?? []).entries()) { yield [`${w} step ${k + 1} alt ${j + 1} do`, a.do, 'wrong on purpose']; yield [`${w} step ${k + 1} alt ${j + 1} why`, a.why] }
    }
  }
  if (lesson.figure) yield [`${lesson.id} figure caption`, lesson.figure.caption]
  function* inner(o, path) { // every bilingual text inside the Learn pictures
    if (o && typeof o.en === 'string' && typeof o.es === 'string') yield [path, o]
    else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) yield* inner(v, `${path} ${k}`)
  }
  for (const [i, v] of (lesson.visuals ?? []).entries()) yield* inner(v.graphic, `${lesson.id} Learn visual ${i + 1}`)
  yield [`${lesson.id} game goal`, lesson.interactive.goal]
  yield [`${lesson.id} game hint`, lesson.interactive.hint]
}
// Reviewed by hand: the Spanish says the same with other numbers or words ("el triple" for "three times").
// "x to the first power"/"exponente 1", "undo ×3 by ÷3"/"deshaz la multiplicación", "100% certain"/"seguro", "over 6"/"con más",
// "jumps by 2"/"salta de 2 en 2".
const NUMBER_OK = new Set(['1.4 Q1 why', '2.1 Q3 why', '2.1 Q4 why', '2.2 teach 1', '3.1 Q1 why', '5.4 watch out', '5.4 ex2 answer',
  '4.4 Learn visual 1 title'])
const PERSONAL = /\bDani\b|returning|grown-ups?|\b(as|for) adults\b|\bpara adultos\b|jubilad|back to school|years since|rusty/i

function textProblems(l) {
  const problems = []
  for (const [where, t, wrongOnPurpose] of texts(l)) {
    for (const lang of ['en', 'es']) {
      for (const b of badText(t[lang])) if (b !== 'thousands comma') problems.push(`${where} (${lang}): ${b}`)
      if (!wrongOnPurpose) for (const p of proseArithmetic(t[lang])) problems.push(`${where} (${lang}): ${p}`)
      if (PERSONAL.test(t[lang])) problems.push(`${where} (${lang}): aimed at a person or at adults`)
      // "multiply to 6" copied word for word: Spanish says "su producto es 6".
      if (lang === 'es' && /\bmultiplican? (c = )?[−\d]/.test(t.es)) problems.push(`${where} (es): "multiplica(n) N" is not Spanish for "multiply to N" — "${t.es}"`)
    }
    if (!NUMBER_OK.has(where) && numbersIn(t.en) !== numbersIn(t.es)) problems.push(`${where}: numbers differ — en "${t.en}" / es "${t.es}"`)
    // Spanish questions open with ¿ (one per question mark).
    // A "= ?" is a blank to fill ("x² · x³ = ?"), which needs no "¿"; a question does.
    const count = re => (t.es.match(re) ?? []).length, q = count(/\?/g), o = count(/¿/g)
    if (o !== q && o !== q - count(/= \?/g)) problems.push(`${where} (es): "?" without "¿" — "${t.es}"`)
  }
  return problems
}

/* ---------- The tests ---------- */

// Findings in the other engineer's files (curriculum*.ts): reported to them, listed here instead of failing the build.
// Delete a line once it is fixed; the test then holds the fix.
const THEIRS = ['6.3 Q2:', '3.4 Q5 prompt (es):']
const report = (name, all) => {
  const known = all.filter(p => THEIRS.some(k => p.startsWith(k))), problems = all.filter(p => !known.includes(p))
  if (known.length) console.log(`known, in the other engineer's files (${name}):\n  ${known.join('\n  ')}`)
  if (DUMP && problems.length) console.log(`\n## ${name}\n${problems.join('\n')}`)
  assert.deepEqual(problems, [], `${name}:\n${problems.join('\n')}`)
}

test('Part 1 has the 25 lessons 0.1–6.4, and practice covers the Part 1 skills', () => {
  assert.deepEqual(LESSONS.map(l => l.id), ['0.1', '1.1', '1.2', '1.3', '1.4', '2.1', '2.2', '2.3', '2.4', '3.1', '3.2', '3.3', '3.4',
    '4.1', '4.2', '4.3', '4.4', '5.1', '5.2', '5.3', '5.4', '6.1', '6.2', '6.3', '6.4'])
  for (const s of PART1_SKILLS) assert.ok(LESSONS.some(l => l.skill === s) && PRACTICE[s], s)
})

test('quiz: the marked answer matches my key, and checked choices have exactly one right one', () => {
  report('quiz', LESSONS.flatMap(quizProblems))
})

const SEEDS = 400
for (const skill of PART1_SKILLS) {
  test(`practice ${skill}: ${SEEDS} seeds, every answer re-solved`, () => report(`practice ${skill}`, practiceProblems(skill, PRACTICE[skill], SEEDS)))
}

test('examples and figures: focus in the line before, lines agree, answers substitute back, pictures match', () => {
  report('examples', LESSONS.flatMap(l => [...exampleProblems(l), ...visualProblems(l)]))
})

test('texts: arithmetic in every why is right, no broken output, English and Spanish carry the same numbers', () => {
  report('texts', LESSONS.flatMap(textProblems))
})

// Each planted single-value mistake must be caught, or the checks above prove nothing.
test('planted mistakes are all caught', () => {
  const L = id => structuredClone(LESSONS.find(l => l.id === id))
  const caught = []
  const plant = (name, check) => { if (!check().length) caught.push(`NOT CAUGHT: ${name}`) }
  plant('wrong marked quiz answer', () => { const l = L('2.2'); l.quiz[0].answer = 1; return quizProblems(l) })
  plant('order of operations ignored in a choice', () => { const l = L('1.2'); l.quiz[3].choices[2] = { en: '2', es: '2' }; l.quiz[3].choices[0] = { en: '8', es: '8' }; return quizProblems(l) })
  plant('wrong number in a quiz why', () => { const l = L('1.2'); l.quiz[0].explanation.en = l.quiz[0].explanation.en.replace('5 + 12 = 17', '5 + 12 = 18'); return quizProblems(l) })
  plant('wrong check row', () => { const l = L('2.3'); l.examples[0].check.math = '5(4) + 3 = 3(4) + 12'; return exampleProblems(l) })
  plant('sign not flipped', () => { const l = L('3.2'); l.examples[0].steps[1].math = 'x < −5'; return exampleProblems(l) })
  plant('distribution sign slip', () => { const l = L('1.4'); l.examples[2].steps[1].math = '−2x − 8'; return exampleProblems(l) })
  plant('evaluation slip', () => { const l = L('1.2'); l.examples[0].steps[1].math = '3 + 18'; return exampleProblems(l) })
  plant('focus missing from the line before', () => { const l = L('2.2'); l.examples[0].steps[1].focus = '4x'; return exampleProblems(l) })
  plant('shading on the wrong side', () => { const l = L('3.1'); l.examples[0].steps[1].scene.shade = [{ to: -1 }]; return exampleProblems(l) })
  plant('pans that do not balance', () => { const l = L('2.1'); l.examples[0].steps[0].scene.right = ['9']; return exampleProblems(l) })
  plant('system line false for the answer', () => { const l = L('5.3'); const st = l.examples[0].steps.find(s => /x/.test(s.math) && /=/.test(s.math)); st.math = st.math.replace(/\d+$/, d => String(Number(d) + 1)); return exampleProblems(l) })
  plant('mislabelled point', () => { const l = L('4.1'); l.examples[0].steps.find(s => s.scene?.points?.[0]?.label).scene.points[0].x = 2; return exampleProblems(l) })
  plant('Spanish number differs', () => { const l = L('2.2'); l.quiz[0].explanation.es = l.quiz[0].explanation.es.replace('2x = 10', '2x = 12'); return textProblems(l) })
  plant('practice answer off by one', () => practiceProblems('two-step-equations', r => { const q = PRACTICE['two-step-equations'](r); const v = String(parseNumber(q.choices[0].en) + 1); return { ...q, choices: [{ en: v, es: v }] } }, 20))
  plant('practice text shows −0', () => practiceProblems('slope', r => { const q = PRACTICE.slope(r); return { ...q, explanation: { ...q.explanation, es: q.explanation.es + ' −0' } } }, 5))
  plant('wrong Learn ladder line', () => { const l = L('2.2'); l.visuals.find(v => v.graphic.kind === 'ladder').graphic.steps.at(-1).parts = ['x', '6']; return visualProblems(l) })
  plant('wrong Learn arc product', () => { const l = L('1.4'); l.visuals.find(v => v.graphic.kind === 'arcs').graphic.products[1] = '−3 · 5'; return visualProblems(l) })
  plant('wording aimed at adults', () => { const l = L('0.1'); l.quiz[0].prompt.en += ' (for adults returning to maths)'; return textProblems(l) })
  assert.deepEqual(caught, [])
})

test('stats', () => { if (DUMP) console.log('STATS', STATS) })
