// node --test tests/verify-part2.test.mjs — the verifier's independent checks of Algebra I Part 2 (lessons 7.1–12.5).
// Own solvers only: a small expression evaluator, a hand-solved quiz key and per-skill practice solvers. Nothing here
// imports the authors' tests. VERIFY_DUMP=1 prints every finding instead of only failing.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { allLessons } = await import('../src/data/topics.ts')
const { PRACTICE_7_12 } = await import('../src/data/sat/part2/index.ts')
const { parseNumber } = await import('../src/assessmentLogic.ts')

const LESSONS = allLessons().map(x => x.lesson).filter(l => /^(7|8|9|10|11|12)\./.test(l.id))
const DUMP = process.env.VERIFY_DUMP === '1'
const STATS = { lines: 0, checks: 0, prose: 0, items: 0 }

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
  // Sentences are split on ". " so "x = 5. 3 + 1 = 4" does not join across them.
  for (const sentence of text.split(/(?<=[^.\d])\.\s|;\s|:\s(?=[A-Z¿¡])/)) {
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
  if (/NaN|undefined|\[object|Infinity|null\b/.test(s)) out.push('NaN/undefined/object')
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

/* ---------- 1. Quiz answers: my own key, solved by hand (see progress/verifier.md) ---------- */

const KEY = {
  '7.1': [1, 0, 2, 3, 1], '7.2': [1, 2, 0, 2, 1], '7.3': [0, 1, 3, 2, 3], '7.4': [2, 1, 3, 0, 1],
  '8.1': [1, 2, 0, 3, 1], '8.2': [2, 1, 0, 2, 3], '8.3': [1, 3, 0, 1, 2], '8.4': [1, 2, 1, 3, 1], '8.5': [1, 2, 1, 2, 3],
  '9.1': [0, 1, 2, 3, 0], '9.2': [1, 1, 2, 3, 0], '9.3': [1, 2, 3, 1, 1], '9.4': [1, 2, 2, 1, 2],
  '10.1': [1, 0, 2, 3, 1], '10.2': [1, 0, 1, 3, 2], '10.3': [1, 0, 2, 2, 3], '10.4': [1, 2, 0, 1, 3],
  '11.1': [0, 0, 0, 0, 0], '11.2': [0, 0, 0, 0, 0], '11.3': [0, 0, 0, 0, 0], '11.4': [0, 0, 0, 0, 0],
  '12.1': [0, 0, 0, 0, 0], '12.2': [0, 0, 0, 0, 0], '12.3': [0, 0, 0, 0, 0], '12.4': [0, 0, 0, 0, 0], '12.5': [0, 0, 0, 0, 0],
}
// Questions whose choices are equations or expressions: every choice is tested, so exactly one may be right.
const SOLVE_CHECKS = {
  '7.2': { 2: c => solveEq('4x + 1 = 21')[0] === parseNumber(c) },
  '8.3': { 1: c => setText(c, solveEq('|x − 2| = 7')), 2: c => setText(c, solveEq('|x| + 4 = 1')), 3: c => setText(c, solveEq('3|x − 1| = 12')) },
  '11.3': { 0: c => setText(c, solveEq('(x − 3)(x + 8) = 0')), 1: c => setText(c, solveEq('x² + 5x + 6 = 0')), 2: c => setText(c, solveEq('x² = 9x')), 3: c => setText(c, solveEq('x² − 2x = 15')) },
  '12.1': { 0: c => setText(c, solveEq('x² = 49')), 1: c => setText(c, solveEq('x² − 16 = 0')), 2: c => setText(c, solveEq('(x − 3)² = 25')), 3: c => setText(c, solveEq('4x² = 100')), 4: c => setText(c, solveEq('x² + 9 = 0')) },
  '12.2': { 2: c => setText(c, solveEq('x² + 4x = 5')), 4: c => setText(c, solveEq('x² − 6x = 2')) },
  '12.3': { 3: c => setText(c, solveEq('x² + 2x − 8 = 0')), 4: c => setText(c, solveEq('x² − 2x − 1 = 0')) },
  '12.4': { 3: c => setText(c, solveEq('5x² = 80')), 4: c => setText(c, solveEq('3x² − 7x + 1 = 0')) },
}
const EQUIV_CHECKS = { // expression questions: the choice must equal the expression for every x
  '10.1': { 0: '(x + 4)²', 1: '(x − 6)²', 2: '(x + 9)(x − 9)', 3: '(3x + 1)²' },
  '10.2': { 1: '2x² + 5x + 2', 2: '3x² + 7x + 2', 3: '2x² − x − 6', 4: '6x² + 12x + 6' },
  '10.3': { 0: 'x² − 25', 1: 'x² + 6x + 9', 2: '4x² − 1', 4: '25x² − 20x + 4' },
  '10.4': { 1: '2x² − 8', 2: '3x² + 15x + 18', 3: 'x³ − 9x', 4: '4x² − 4x − 24' },
  '11.2': { 2: '(x + 5)² − 3' }, '12.2': { 1: 'x² − 8x + 16', 3: 'x² + 2x − 3' },
}
/** A choice such as "x = 9 or x = −5", "x = ±4", "x = 3 ± √11", "no solution" read as a sorted set of numbers. */
function readSet(c) {
  if (/no (real )?solution/i.test(c)) return []
  const out = []
  for (const part of c.replace(/\bonly\b/g, '').split(/\bor\b/)) {
    const rhs = part.split('=').pop().trim()
    const pm = rhs.match(/^(.*?)±(.*)$/)
    if (pm) {
      const frac = rhs.match(/^\((.*)±(.*)\)\/(.+)$/)
      if (frac) { const [a, b, d] = [frac[1] || '0', frac[2], frac[3]].map(t => evaluate(t)); out.push((a - b) / d, (a + b) / d) }
      else { const a = pm[1].trim() ? evaluate(pm[1]) : 0, b = evaluate(pm[2]); out.push(a - b, a + b) }
    } else out.push(evaluate(rhs))
  }
  return out.sort((a, b) => a - b)
}
const setText = (c, roots) => { try { return sameSet(readSet(c), roots) } catch { return false } }

/* ---------- 2. Practice: per-skill solvers that read the English prompt ---------- */

function mulberry32(seed) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
const num = s => evaluate(s)
const firstMatch = (p, re) => { const m = p.match(re); if (!m) throw new Error(`no match ${re} in ${p}`); return m }
const pickRoot = (roots, p) => {
  if (!roots || !roots.length) throw new Error('no real roots')
  if (/positive/.test(p)) { const pos = roots.filter(r => r > 0); if (pos.length !== 1) throw new Error('positive root not unique'); return pos[0] }
  if (/larger/.test(p)) return Math.max(...roots)
  if (/smaller/.test(p)) return Math.min(...roots)
  if (roots.length !== 1) throw new Error('several roots, none asked for')
  return roots[0]
}
/** "Find k: LHS = RHS" — the one value of the unknown that makes the two sides equal for every x. */
function findUnknown(name, eq, positive = false) {
  const [[L, R]] = splitRel(eq)
  const hits = []
  const range = name === 'n' ? 40 : 2000
  for (let k = -range; k <= range; k++) {
    if (positive && k <= 0) continue
    let ok = true
    for (const x of [0.7, 1.3, -2.1]) {
      const l = tryEval(L, { x, [name]: k }), r = tryEval(R, { x, [name]: k })
      if (l === null || r === null || !close(l, r, 1e-9)) { ok = false; break }
    }
    if (ok) hits.push(k)
  }
  if (hits.length !== 1) throw new Error(`${hits.length} values of ${name} fit ${eq}`)
  return hits[0]
}
const vertexOf = (expr, v = 'x') => { const q = quadOf(t => evaluate(expr, { [v]: t })); const h = -q[1] / (2 * q[0]); return [h, evaluate(expr, { [v]: h }), q] }
const PAIR = /\((−?\d+), (−?\d+)\)/g

const SOLVERS = {
  'functions-intro': p => {
    const outs = new Map()
    for (const [, x, y] of p.matchAll(PAIR)) outs.set(x, new Set([...(outs.get(x) ?? []), y]))
    return [...outs.values()].filter(s => s.size > 1).length
  },
  'function-notation': p => {
    const [, rule] = firstMatch(p, /^\w\(x\) = (.+?)\. /)
    const f = t => evaluate(rule, { x: t })
    const find = p.match(/Find \w\((−?\d+)\)/)
    if (find) return f(num(find[1]))
    const [, k] = firstMatch(p, /Solve \w\(x\) = (−?\d+)/)
    return pickRoot(solveEq(`${rule} = ${k}`), p)
  },
  'domain-range': p => {
    const m = p.match(/f\((−?\d+)\) = (−?\d+) and f\((−?\d+)\) = (−?\d+)/)
    if (m) return (num(m[4]) - num(m[2])) / (num(m[3]) - num(m[1]))
    const [, v1, t1, v2, t2] = firstMatch(p, /holds (\d+) litres .* after (\d+) minutes and (\d+) litres after (\d+) minutes/)
    return (v2 - v1) / (t2 - t1)
  },
  'arithmetic-sequences': p => {
    const [, a, b, c] = firstMatch(p, /(−?\d+), (−?\d+), (−?\d+), …/).map((s, i) => (i ? num(s) : s))
    if (!close(c - b, b - a)) throw new Error('not arithmetic')
    const d = b - a, term = p.match(/Find term (\d+)/)
    if (term) return a + (Number(term[1]) - 1) * d
    const [, v] = firstMatch(p, /aₙ = (−?\d+)\?/)
    const n = (num(v) - a) / d + 1
    if (!Number.isInteger(n) || n < 1) throw new Error('no such term')
    return n
  },
  'forms-of-lines': p => {
    const [, eq] = firstMatch(p, /Write (.+) in slope-intercept/)
    const [[L, R]] = splitRel(eq), g = y => evaluate(L, { x: 0, y }) - evaluate(R, { x: 0, y })
    return -g(0) / (g(1) - g(0))
  },
  'absolute-value': p => pickRoot(solveEq(firstMatch(p, /Solve (.+), then type/)[1]), p),
  'systems-inequalities': p => {
    const [, r1, e1, r2, e2] = firstMatch(p, /System: y ([<>≤≥]) (.+) and y ([<>≤≥]) (.+)\. How many/)
    const pts = [...p.split('How many')[1].matchAll(PAIR)].map(([, x, y]) => [num(x), num(y)])
    if (pts.length !== 3) throw new Error('expected 3 points')
    return pts.filter(([x, y]) => holds(y, r1, evaluate(e1, { x })) && holds(y, r2, evaluate(e2, { x }))).length
  },
  'line-of-best-fit': p => {
    const [, line] = firstMatch(p, /y = (.+?)\.(?: |$)/)
    const pr = p.match(/Predict y when x = (\d+)/)
    if (pr) return evaluate(line, { x: num(pr[1]) })
    const [, x, y] = firstMatch(p, /point is \((\d+), (−?\d+)\)/)
    if (/kiosk/.test(p) && num(y) < 0) throw new Error('a negative number of drinks sold')
    return num(y) - evaluate(line, { x: num(x) })
  },
  'zero-negative-exponents': p => {
    const w = p.match(/^What is (.+)\?$/)
    if (w) return num(w[1])
    const o = p.match(/^Write (.+) as an ordinary number\.$/)
    if (o) return num(o[1])
    const [, name, eq] = firstMatch(p, /^Find (\w): (.+)$/)
    return findUnknown(name, eq)
  },
  radicals: p => {
    const b = p.match(/Find n: n < √(\d+) < n \+ 1/)
    if (b) { let n = 0; while ((n + 1) ** 2 < Number(b[1])) n++; return n }
    const w = p.match(/^What is (.+)\?$/)
    if (w) return num(w[1])
    const [, name, eq] = firstMatch(p, /^Find (\w): (.+)$/)
    return findUnknown(name, eq)
  },
  'exponential-functions': p => {
    const f = p.match(/^If y = (.+), what is y when x = (\d+)\?$/)
    if (f) return evaluate(f[1], { x: num(f[2]) })
    const h = p.match(/A (\d+) g sample .* halves every (\d+) days\. How many grams are left after (\d+) days\?/)
    if (h) return h[1] * 0.5 ** (h[3] / h[2])
    const [, a] = firstMatch(p, /(?:of|has|covers) (\d+) /), [, w] = firstMatch(p, /(doubles|triples)/), [, t] = firstMatch(p, /(?:after|has it) (\d+) (?:hours|days|weeks)|(\d+) days later/).filter(Boolean)
    return a * (w === 'doubles' ? 2 : 3) ** t
  },
  'linear-vs-exponential': p => {
    const list = firstMatch(p, /((?:\d+, )+\d+), …/)[1].split(', ').map(Number)
    const r = list[1] / list[0]
    list.forEach((v, k) => { if (k && !close(v / list[k - 1], r)) throw new Error('not geometric') })
    const a = p.match(/Find a(\S+) in/)
    if (a) return list[0] * r ** ([...a[1]].map(c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('') - 1)
    if (/next term/.test(p)) return list.at(-1) * r
    if (/common ratio/.test(p)) return r
    throw new Error('unknown geometric prompt')
  },
}
SOLVERS['special-products'] = p => {
  const d = p.match(/work out (\d+) × (\d+)\./)
  if (d) return d[1] * d[2]
  const [, name, eq] = firstMatch(p, /^Find (?:the positive number )?(\w): (.+)$/)
  return findUnknown(name, eq, /positive/.test(p))
}
SOLVERS['factor-ax2'] = SOLVERS['factor-special'] = SOLVERS['factor-strategy'] = SOLVERS['special-products']
SOLVERS['quadratic-graphs'] = SOLVERS['vertex-form'] = p => {
  const [, f] = firstMatch(p, /y = (.+?)[.?]$/)
  const [h, k] = vertexOf(f)
  if (/axis of symmetry|x-coordinate/.test(p)) return h
  if (/y-coordinate/.test(p)) return k
  throw new Error('unknown parabola prompt')
}
SOLVERS['solve-by-factoring'] = p => pickRoot(solveEq(firstMatch(p, /^Solve (.+?)\. Give/)[1]), p)
SOLVERS['quadratic-optimization'] = p => {
  const ball = p.match(/h = (.+?) metres high/)
  if (ball) { const [t, h] = vertexOf(ball[1], 't'); return /how many seconds/.test(p) ? t : h }
  const fence = p.match(/You have (\d+) m of fence/)
  if (fence) { let best = 0; for (let w = 0; w <= fence[1] / 2; w += 0.5) best = Math.max(best, w * (fence[1] / 2 - w)); return best }
  const [, R] = firstMatch(p, /R = (.+?)\. What price/)
  return vertexOf(R, 'p')[0]
}
SOLVERS['solve-square-roots'] = p => {
  const drop = p.match(/fall (\d+) m\?/)
  if (drop) return pickRoot(solveEq(`5t² = ${drop[1]}`, 't'), 'positive')
  return pickRoot(solveEq(firstMatch(p, /^Solve (.+?)\. Give/)[1]), p)
}
SOLVERS['completing-square'] = p => {
  const add = p.match(/add to (.+) to make a perfect square/)
  if (add) { const [, b] = quadOf(t => evaluate(add[1], { x: t })); return (b / 2) ** 2 }
  const q = p.match(/write (.+) as \(x \+ p\)² \+ q/)
  if (q) { const [, b, c] = quadOf(t => evaluate(q[1], { x: t })); return c - (b / 2) ** 2 }
  return pickRoot(solveEq(firstMatch(p, /^Solve (.+?) by completing/)[1]), p)
}
SOLVERS['quadratic-formula'] = p => {
  const d = p.match(/discriminant of (.+) = 0\./)
  if (d) { const [a, b, c] = quadOf(t => evaluate(d[1], { x: t })); return b * b - 4 * a * c }
  const h = p.match(/How many real solutions does (.+) have\?/)
  if (h) return solveEq(h[1]).length
  return pickRoot(solveEq(firstMatch(p, /^Solve (.+?) with the formula/)[1]), p)
}
SOLVERS['quadratic-methods'] = p => {
  for (const s of ['solve-by-factoring', 'solve-square-roots', 'completing-square', 'quadratic-formula']) { try { return SOLVERS[s](p) } catch { /* next */ } }
  throw new Error('no solver')
}
SOLVERS['choose-model'] = p => {
  const ys = firstMatch(p, /values of y are (.+?)\. Is/)[1].split(', ').map(num)
  const d1 = ys.slice(1).map((v, k) => v - ys[k]), d2 = d1.slice(1).map((v, k) => v - d1[k]), r = ys.slice(1).map((v, k) => v / ys[k])
  const lin = d1.every(v => close(v, d1[0])), quad = !lin && d2.every(v => close(v, d2[0])), expo = ys.every(v => v !== 0) && r.every(v => close(v, r[0]))
  if (lin + quad + expo !== 1) throw new Error(`ambiguous family: ${ys}`)
  return lin ? ys[3] + d1[0] : quad ? ys[3] + d1[2] + d2[0] : ys[3] * r[0]
}

/* ---------- 3. Examples: consecutive lines must agree ---------- */

const VARS = ['x', 'w', 't', 'n', 'p', 'h']
const varOf = s => { const used = VARS.filter(v => new RegExp(`(^|[^A-Za-z])${v}(?![A-Za-z])`).test(s.replace(/[A-Za-z]{2,}/g, ''))); return used.length === 1 ? used[0] : null }
/** One maths line as a comparable object: an equation's solution set (branches joined) or an expression's values. */
function readLine(line, v) {
  const branches = line.split(' | ')
  const sets = []
  for (const b of branches) {
    const [parts, rels] = splitRel(b)
    if (rels.length === 1 && rels[0] === '=') {
      // "y = …" or "f(x) = …" defines an expression; anything else is an equation in v.
      if (/^(y|[A-Za-z]\(\w\)|[A-Z])$/.test(parts[0]) && !new RegExp(v).test(parts[0].replace(/\(\w\)/, ''))) {
        const vals = [0.3, 1.7, -2.4, 3.1].map(t => tryEval(parts[1], { [v]: t }))
        if (vals.some(x => x === null)) return null
        return { kind: 'expr', vals }
      }
      const r = solveEq(b, v)
      if (!r) return null
      sets.push(...r)
    } else if (rels.length === 0) {
      if (branches.length > 1) return null
      const vals = [0.3, 1.7, -2.4, 3.1].map(t => tryEval(b, { [v]: t }))
      if (vals.some(x => x === null)) return null
      return { kind: 'expr', vals }
    } else return null
  }
  return { kind: 'eq', set: [...new Set(sets.map(r => Math.round(r * 1e9) / 1e9))].sort((a, b) => a - b) }
}
/** The worked examples, then the examples a Steps game plays (they are checked the same way). */
const allExamples = lesson => [...(lesson.examples ?? []).map((ex, i) => [`ex${i + 1}`, ex]),
  ...[lesson.interactive.params.example, ...(lesson.interactive.params.examples ?? [])].filter(Boolean).map((ex, i) => [`game ex${i + 1}`, ex])]
function exampleProblems(lesson) {
  const out = []
  allExamples(lesson).forEach(([name, ex]) => {
    const where = k => `${lesson.id} ${name}${k === undefined ? '' : ` step ${k + 1}`}`
    const lines = [ex.start, ...ex.steps.map(s => s.math)]
    ex.steps.forEach((s, k) => {
      if (s.focus && !lines[k].includes(s.focus)) out.push(`${where(k)}: focus "${s.focus}" is not in "${lines[k]}"`)
      if (s.parts && (!s.parts.includes(s.focus) || s.parts.some(pt => !lines[k].includes(pt)))) out.push(`${where(k)}: parts ${JSON.stringify(s.parts)} must include the focus and come from "${lines[k]}"`)
      for (const p of checkNumericLine(s.math)) out.push(`${where(k)}: ${p}`)
      const v = varOf(lines[k]) ?? varOf(s.math)
      if (!v || varOf(s.math) !== v || varOf(lines[k]) !== v) return
      const a = readLine(lines[k], v), b = readLine(s.math, v)
      if (!a || !b || a.kind !== b.kind) return
      STATS.lines++
      if (a.kind === 'expr' && !a.vals.every((x, j) => close(x, b.vals[j]))) out.push(`${where(k)}: "${lines[k]}" → "${s.math}" changes the value`)
      // Dropping a root that the context rules out (a negative width or time) is allowed when the why says so.
      const rejects = /cannot be negative|no puede ser negativ/.test(s.why.en + s.why.es) && b.set.every(r => a.set.some(q => close(q, r)))
      if (a.kind === 'eq' && !rejects && !sameSet(a.set, b.set)) out.push(`${where(k)}: "${lines[k]}" → "${s.math}" changes the solutions (${a.set} → ${b.set})`)
    })
    if (ex.check) STATS.checks++
    if (ex.check) for (const p of checkNumericLine(ex.check.math)) out.push(`${where()} check: ${p}`)
  })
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
  yield [`${lesson.id} game goal`, lesson.interactive.goal]
  yield [`${lesson.id} game hint`, lesson.interactive.hint]
}
// Reviewed by hand: the Spanish says the same with other numbers (12:00/18:00 for noon/6 pm, "el doble" for "2 times",
// "uno más" for "an 11th", "divide entre 2" for "halve").
const NUMBER_OK = new Set(['7.3 ex3 title', '7.3 ex3 step 1 do', '7.3 ex3 answer', '7.3 ex3 step 1 why', '7.3 ex3 step 1 alt 1 why',
  '7.3 ex3 step 2 why', '7.3 ex2 check why', '7.2 ex2 check why', '9.2 ex1 step 3 alt 2 do', '9.2 ex2 step 1 alt 1 do', '9.4 Q4 why',
  '9.4 ex1 step 1 why', '12.1 ex2 step 2 alt 1 why', '12.2 teach 1'])
const PERSONAL = /\bDani\b|returning|grown-ups?|\b(as|for) adults\b|\bpara adultos\b|jubilad/i

/* ---------- The tests ---------- */

const report = (name, problems) => {
  if (DUMP && problems.length) console.log(`\n## ${name}\n${problems.join('\n')}`)
  assert.deepEqual(problems, [], `${name}:\n${problems.join('\n')}`)
}

test('Part 2 has the 26 lessons 7.1–12.5', () => {
  assert.deepEqual(LESSONS.map(l => l.id), ['7.1', '7.2', '7.3', '7.4', '8.1', '8.2', '8.3', '8.4', '8.5', '9.1', '9.2', '9.3', '9.4',
    '10.1', '10.2', '10.3', '10.4', '11.1', '11.2', '11.3', '11.4', '12.1', '12.2', '12.3', '12.4', '12.5'])
})

function quizProblems(l) {
  const problems = []
  l.quiz.forEach((q, i) => {
    if (KEY[l.id][i] !== q.answer) problems.push(`${l.id} Q${i + 1}: marked ${q.answer}, my key says ${KEY[l.id][i]}`)
    const en = q.choices.map(c => c.en)
    if (new Set(en).size !== en.length || new Set(q.choices.map(c => c.es)).size !== en.length) problems.push(`${l.id} Q${i + 1}: repeated choice`)
    const solve = SOLVE_CHECKS[l.id]?.[i]
    if (solve) {
      const right = en.map((c, j) => (solve(c) ? j : -1)).filter(j => j >= 0)
      if (right.length !== 1 || right[0] !== q.answer) problems.push(`${l.id} Q${i + 1}: choices that solve it: ${right}`)
    }
    const expr = EQUIV_CHECKS[l.id]?.[i]
    if (expr) {
      const right = en.map((c, j) => ([0.3, 1.7, -2.4].every(x => close(tryEval(c.replace(/^y = /, ''), { x }) ?? NaN, evaluate(expr, { x }))) ? j : -1)).filter(j => j >= 0)
      // "Factor completely" still has one finished answer even when unfinished forms are equal in value.
      if (!right.includes(q.answer)) problems.push(`${l.id} Q${i + 1}: marked answer is not equal to ${expr}`)
      if (!/completely|Factor/.test(q.prompt.en) && right.length !== 1) problems.push(`${l.id} Q${i + 1}: ${right.length} choices equal ${expr}`)
    }
    for (const lang of ['en', 'es']) for (const p of proseArithmetic(q.explanation[lang])) problems.push(`${l.id} Q${i + 1} why (${lang}): ${p}`)
  })
  return problems
}

test('quiz: the marked answer matches my key, and equation/expression choices have exactly one right one', () => {
  report('quiz', LESSONS.flatMap(quizProblems))
})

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
    for (const lang of ['en', 'es']) for (const p of proseArithmetic(q.explanation[lang])) problems.push(`${tag} why (${lang}): ${p}`)
    seen.add(q.prompt.en)
    STATS.items++
  }
  // factor-special repeats itself: its k never leaves 1 when the x-coefficient is 2 or 3 (reported, kept visible here).
  if (seen.size < 40 && seeds >= 400) problems.push(`only ${seen.size} different questions in ${seeds} seeds`)
  return problems.slice(0, 15)
}

const SEEDS = 400
for (const [skill, gen] of Object.entries(PRACTICE_7_12)) {
  test(`practice ${skill}: ${SEEDS} seeds, every answer re-solved`, () => report(`practice ${skill}`, practiceProblems(skill, gen, SEEDS)))
}

test('examples: focus in the line before, check rows true, consecutive lines agree', () => {
  report('examples', LESSONS.flatMap(exampleProblems))
})

function textProblems(l) {
  const problems = []
  for (const [where, t, wrongOnPurpose] of texts(l)) {
    for (const lang of ['en', 'es']) {
      for (const b of badText(t[lang])) if (b !== 'thousands comma') problems.push(`${where} (${lang}): ${b}`)
      if (!wrongOnPurpose) for (const p of proseArithmetic(t[lang])) problems.push(`${where} (${lang}): ${p}`)
      if (PERSONAL.test(t[lang])) problems.push(`${where} (${lang}): aimed at a person or at adults`)
    }
    if (!NUMBER_OK.has(where) && numbersIn(t.en) !== numbersIn(t.es)) problems.push(`${where}: numbers differ — en "${t.en}" / es "${t.es}"`)
  }
  return problems
}

test('texts: arithmetic in every why is right, no broken output, English and Spanish carry the same numbers', () => {
  report('texts', LESSONS.flatMap(textProblems))
})

// Each planted single-value mistake must be caught, or the checks above prove nothing.
test('planted mistakes are all caught', () => {
  const L = id => structuredClone(LESSONS.find(l => l.id === id))
  const caught = []
  const plant = (name, check) => { const n = check().length; if (!n) caught.push(`NOT CAUGHT: ${name}`) }
  plant('wrong marked quiz answer', () => { const l = L('9.3'); l.quiz[3].answer = 0; return quizProblems(l) })
  plant('wrong number in a quiz why', () => { const l = L('9.3'); l.quiz[3].explanation.en = l.quiz[3].explanation.en.replace('1000·8 = 8000', '1000·8 = 6000'); return quizProblems(l) })
  plant('wrong check row', () => { const l = L('7.2'); l.examples[0].check.math = '2(8) − 5 = 12'; return exampleProblems(l) })
  plant('wrong factoring line', () => { const l = L('10.2'); const st = l.examples[0].steps.find(s => /x/.test(s.math)); st.math = st.math.replace(/8$/, '9'); return exampleProblems(l) })
  plant('wrong root after a split', () => { const l = L('12.1'); const st = l.examples[0].steps.at(-1); st.math = st.math.replace(/2/, '3'); return exampleProblems(l) })
  plant('focus missing from the line before', () => { const l = L('8.2'); l.examples[0].steps[1].focus = '4(x − 3)'; return exampleProblems(l) })
  plant('wrong arithmetic in an example why', () => { const l = L('9.4'); l.examples[0].steps[2].why.en = l.examples[0].steps[2].why.en.replace('= 640', '= 650'); return textProblems(l) })
  plant('Spanish number differs', () => { const l = L('8.5'); l.quiz[2].explanation.es = l.quiz[2].explanation.es.replace('40 − 34', '40 − 35'); return textProblems(l) })
  plant('practice answer off by one', () => practiceProblems('function-notation', r => { const q = PRACTICE_7_12['function-notation'](r); return { ...q, choices: [{ en: String(parseNumber(q.choices[0].en) + 1), es: String(parseNumber(q.choices[0].en) + 1) }] } }, 20))
  plant('practice text shows −0', () => practiceProblems('radicals', r => { const q = PRACTICE_7_12.radicals(r); return { ...q, explanation: { ...q.explanation, es: q.explanation.es + ' −0' } } }, 5))
  plant('wording aimed at adults', () => { const l = L('7.1'); l.quiz[0].prompt.en += ' (for adults returning to maths)'; return textProblems(l) })
  assert.deepEqual(caught, [])
})

test('stats', () => { if (DUMP) console.log('STATS', STATS) })
