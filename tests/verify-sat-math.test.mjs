// node --test tests/verify-sat-math.test.mjs — independent automated verification suite for SAT Math Units 13–21
// (lessons 13.1–21.4, 36 lessons, 108 worked examples, 36 practice generators, 36 history notes).
// Modeled directly after tests/verify-part2.test.mjs: zero external dependencies, own expression evaluator, strict
// typography/bilingual/arithmetic checks, 400-seed generator verification, and planted-mistake self-tests.
// VERIFY_DUMP=1 prints every finding and summary stats.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { UNITS_ADV_MATH_2, UNITS_PSDA, UNITS_GEO_TRIG, PRACTICE_SAT_MATH, HISTORY_SAT_MATH } = await import('../src/data/sat/sat-math/index.ts')
const { allLessons } = await import('../src/data/topics.ts')
const { canType, parseNumber } = await import('../src/assessmentLogic.ts')
const { partRanges } = await import('../src/components/ops/logic.ts')

const UNITS = [...UNITS_ADV_MATH_2, ...UNITS_PSDA, ...UNITS_GEO_TRIG]
const LESSONS = UNITS.flatMap(u => u.lessons)
const DUMP = process.env.VERIFY_DUMP === '1'
const STATS = { examples: 0, gameExamples: 0, lines: 0, checks: 0, prose: 0, texts: 0, items: 0 }
let countStats = true

const VALID_OPS = new Set(['both', 'evaluate', 'substitute', 'distribute', 'combine', 'factor', 'rewrite', 'split', 'eliminate', 'graph'])
const VALID_SCENES = new Set(['balance', 'numberline', 'tiles', 'area', 'plane', 'table', 'flow', 'bar', 'mapping'])
const PERSONAL = /\bDani\b|returning|grown-ups?|\b(as|for) adults\b|\bpara adultos\b|jubilad|\brusty\b|back to school/i

const isLText = v => v !== null && typeof v === 'object' && !Array.isArray(v)
  && typeof v.en === 'string' && typeof v.es === 'string' && v.en.trim() !== '' && v.es.trim() !== ''
const isLTextShape = v => v !== null && typeof v === 'object' && !Array.isArray(v)
  && typeof v.en === 'string' && typeof v.es === 'string' && Object.keys(v).length === 2
const isTxt = v => (typeof v === 'string' && v.trim() !== '') || isLText(v)
const wordCount = s => s.trim().split(/\s+/).filter(Boolean).length

/* ---------- 1. Expression evaluator (supports −, ·, ×, ÷, √, π, sin/cos/tan, °, superscripts, fractions, |...|) ---------- */

const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+', 'ⁿ': 'n', 'ˣ': 'x', 'ᵗ': 't' }
const isSup = c => c in SUP
const isLetter = c => /[A-Za-z]/.test(c)
const isWordCh = c => c !== undefined && /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(c)

/** Evaluate a maths string with optional variable bindings. Throws on prose words or unknown letters. */
function evaluate(src, env = {}, degToRad = false) {
  const s = src.replace(/−/g, '-').replace(/\s+/g, ' ').trim()
  let i = 0, absDepth = 0
  const peek = () => { while (s[i] === ' ') i++; return s[i] }
  const fail = m => { throw new Error(`${m} at ${i} in "${src}"`) }
  const startsAtom = c => c !== undefined && (/[0-9.(√½π]/.test(c) || isLetter(c) || (c === '|' && absDepth === 0))

  function sum(inTrig) {
    let v = term(inTrig)
    for (;;) {
      const c = peek()
      if (c === '+') { i++; v += term(inTrig) }
      else if (c === '-') { i++; v -= term(inTrig) }
      else return v
    }
  }
  function term(inTrig) {
    let v = unary(inTrig)
    for (;;) {
      const c = peek()
      if (c === '×' || c === '·' || c === '*') { i++; v *= unary(inTrig) }
      else if (c === '÷' || c === '/') { i++; v /= unary(inTrig) }
      else if (startsAtom(c)) v *= power(inTrig)
      else return v
    }
  }
  function unary(inTrig) {
    const c = peek()
    if (c === '-') { i++; return -unary(inTrig) }
    if (c === '+') { i++; return unary(inTrig) }
    return power(inTrig)
  }
  function power(inTrig) {
    let v = atom(inTrig)
    for (;;) {
      if (isSup(s[i])) {
        let e = ''
        while (isSup(s[i])) e += SUP[s[i++]]
        v = v ** evaluate(e.replace(/^-$/, '-1'), env, degToRad)
      } else if (s[i] === '%') { i++; v /= 100 }
      else if (s[i] === '°') { i++; if (inTrig || degToRad) v = (v * Math.PI) / 180 }
      else return v
    }
  }
  function atom(inTrig) {
    const c = peek()
    if (c === '(') { i++; const v = sum(inTrig); if (peek() !== ')') fail('missing )'); i++; return v }
    if (c === '|') { i++; absDepth++; const v = sum(inTrig); if (peek() !== '|') fail('missing |'); i++; absDepth--; return Math.abs(v) }
    if (c === '√') { i++; return Math.sqrt(peek() === '(' ? atom(inTrig) : number()) }
    if (c === '½') { i++; return 0.5 }
    if (c === 'π') { i++; return Math.PI }
    if (c !== undefined && /[0-9.]/.test(c)) return number()
    if (c !== undefined && isLetter(c)) {
      const trig = s.slice(i).match(/^(sin|cos|tan)(?![A-Za-zÀ-ÖØ-öø-ÿ])/)
      if (trig) {
        i += 3
        const fn = trig[1]
        let arg
        if (peek() === '(') { i++; arg = sum(true); if (peek() !== ')') fail('missing )'); i++ }
        else arg = power(true)
        return fn === 'sin' ? Math.sin(arg) : fn === 'cos' ? Math.cos(arg) : Math.tan(arg)
      }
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
  const v = sum(false)
  if (peek() !== undefined) fail('trailing')
  return v
}

const tryEval = (s, env, degToRad = false) => { try { const v = evaluate(s, env, degToRad); return Number.isFinite(v) ? v : null } catch { return null } }
const close = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b))

const RELS = ['≤', '≥', '≠', '≈', '=', '<', '>']
/** "a = b < c" -> [["a","b","c"], ["=","<"]] at top level (outside brackets). */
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

/** Every purely numeric relation chain in a check row or maths line must hold. Supports " | " branches and comma lists. */
function checkNumericLine(line) {
  const out = []
  let evaluated = 0
  for (const branch of line.split(' | ')) {
    for (const piece of branch.split(/,\s+(?![^(]*\))/)) {
      const [parts, rels] = splitRel(piece)
      if (!rels.length) continue
      const degToRad = piece.includes('°') && piece.includes('π')
      const vals = parts.map(p => tryEval(p.replace(/^\$/, ''), {}, degToRad))
      rels.forEach((r, k) => {
        if (vals[k] !== null && vals[k + 1] !== null) {
          evaluated++
          if (!holds(vals[k], r, vals[k + 1])) out.push(`${parts[k]} ${r} ${parts[k + 1]} is false (${vals[k]} vs ${vals[k + 1]})`)
        }
      })
    }
  }
  return { problems: out, evaluated }
}

/* ---------- 2. Prose arithmetic, typography & Spanish punctuation ---------- */

const OPCH = /[+\-−×·÷/^(√|]/
function numericTail(seg, degToRad = false) {
  for (let k = 0; k < seg.length; k++) {
    const isTrig = /^(sin|cos|tan)(?![A-Za-zÀ-ÖØ-öø-ÿ])/.test(seg.slice(k)) && (k === 0 || !isWordCh(seg[k - 1]))
    if (!/[0-9(√½π$−-]/.test(seg[k]) && !isTrig) continue
    if (seg[k] === '(' && k > 0 && isWordCh(seg[k - 1])) continue
    const before = seg.slice(0, k).replace(/\s+$/, '')
    const prev = before.slice(-1), prev2 = before.slice(-2, -1)
    const beforeWord = before.slice(0, -1).trimEnd()
    // Spanish one-letter words ("y", "a", "o", "e", "u") may precede a numeric/trig expression, unlike algebraic variables ("6y − 12").
    const isEsWord = (prev === 'y' || prev === 'a' || prev === 'o' || prev === 'e' || prev === 'u')
      && (!prev2 || /[\s,;:(—–]/.test(prev2))
      && !/[+\-−×·÷/(]$/.test(beforeWord)
      && !/^[−-]\s/.test(seg.slice(k))
      && before.length < k
    if (prev && (OPCH.test(prev) || prev === ')' || /[0-9.⁰-⁹²³¹ⁿˣπ°]/.test(prev) || (isLetter(prev) && !isLetter(prev2) && !isEsWord) || /[₀-₉ₙ]/.test(prev))) continue
    const v = tryEval(seg.slice(k).replace(/^\$/, '').trim(), {}, degToRad)
    if (v !== null) return v
  }
  return null
}
function numericHead(seg, degToRad = false) {
  for (let k = seg.length; k > 0; k--) {
    const head = seg.slice(0, k)
    if (!/[0-9)²³⁰-⁹%π°]$/.test(head.trimEnd())) continue
    const rest = seg.slice(k).replace(/^\s+/, '')
    const nx = rest[0], nx2 = rest[1]
    if (nx && (OPCH.test(nx) || nx === '%' || /[0-9⁰-⁹²³¹π°]/.test(nx) || (isLetter(nx) && !isLetter(nx2 ?? '')) || (nx === '.' && /\d/.test(nx2 ?? '')))) continue
    const v = tryEval(head.replace(/^\s*\$/, '').trim(), {}, degToRad)
    if (v !== null) return v
  }
  return null
}
function proseArithmetic(raw) {
  const out = []
  const text = raw.replace(/\d{1,3}(,\d{3})+(?!\d)/g, m => m.replace(/,/g, '')).replace(/\$(?=\d)/g, '')
  for (const sentence of text.split(/(?<=[^.\d])\.\s|;\s|:\s(?=[A-Z¿¡])/)) {
    if (/\bfalse\b|\bfals[oa]\b/.test(sentence)) continue
    const segs = sentence.split(/\s=\s|\s≈\s/)
    for (let k = 0; k + 1 < segs.length; k++) {
      const degToRad = (segs[k].includes('°') && segs[k + 1].includes('π')) || (segs[k].includes('π') && segs[k + 1].includes('°'))
      const a = numericTail(segs[k], degToRad), b = numericHead(segs[k + 1], degToRad)
      if (a !== null && b !== null && countStats) STATS.prose++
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
  if (/\\[a-z]+|\^|_\{|\$[a-z]/i.test(s)) out.push('raw TeX')
  return out
}

/** Sorted list of numbers in a text, for exact EN/ES numeral parity. */
const numbersIn = s => (s.replace(/−/g, '-').match(/-?\d+(\.\d+)?/g) ?? []).map(Number).sort((a, b) => a - b).join(' ')

/** Every Spanish "?" (except "= ?") must have a matching opening "¿" in balanced order. */
function spanishQuestionMarksOk(s) {
  const cleaned = s.replace(/=\s*\?/g, '')
  let depth = 0
  for (const ch of cleaned) {
    if (ch === '¿') depth++
    else if (ch === '?') { depth--; if (depth < 0) return false }
  }
  return depth === 0
}

/* ---------- 3. Equation & expression equivalence for consecutive worked-example lines ---------- */

function quadOf(f) {
  const f0 = f(0), f1 = f(1), fm = f(-1)
  if (!Number.isFinite(f0) || !Number.isFinite(f1) || !Number.isFinite(fm)) return null
  const a = (f1 + fm) / 2 - f0, b = (f1 - fm) / 2, c = f0
  for (const t of [2, -3, 0.5, 5, 37.3, -41.9]) {
    const ft = f(t)
    if (!Number.isFinite(ft) || !close(ft, a * t * t + b * t + c, 1e-7)) return null
  }
  return [a, b, c].map(v => (Math.abs(v) < 1e-12 ? 0 : v))
}
function realRoots([a, b, c]) {
  if (Math.abs(a) < 1e-12) return Math.abs(b) < 1e-12 ? null : [-c / b]
  const D = b * b - 4 * a * c
  if (D < -1e-9) return []
  if (Math.abs(D) < 1e-9) return [-b / (2 * a)]
  return [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((p, q) => p - q)
}
function solveEq(eq, v = 'x', env = {}) {
  if (/\b(sin|cos|tan)\b/.test(eq)) return null // periodic trig equations have infinitely many roots
  const [[L, R], rels] = splitRel(eq)
  if (rels.length !== 1 || rels[0] !== '=') return null
  const f = t => {
    const lv = tryEval(L, { ...env, [v]: t }), rv = tryEval(R, { ...env, [v]: t })
    return lv !== null && rv !== null ? lv - rv : NaN
  }
  if (Number.isNaN(f(0.37)) && Number.isNaN(f(5.37))) return null
  const q = quadOf(f)
  if (q) return realRoots(q)
  const roots = []
  let prev = f(-100)
  for (let t = -100; t < 100; t += 0.25) {
    const cur = f(t + 0.25)
    if (Number.isFinite(cur) && Math.abs(cur) < 1e-12) roots.push(t + 0.25)
    else if (Number.isFinite(prev) && Number.isFinite(cur) && prev * cur < 0 && Math.abs(prev) > 1e-12) {
      let lo = t, hi = t + 0.25
      for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2; if (f(lo) * f(mid) <= 0) hi = mid; else lo = mid }
      const r = (lo + hi) / 2
      if (Math.abs(f(r)) < 1e-5) roots.push(r)
    }
    prev = cur
  }
  return [...new Set(roots.map(r => Math.round(r * 1e9) / 1e9))]
}
const sameSet = (A, B) => A.length === B.length && A.every((a, k) => close(a, B[k], 1e-6))
const isSubset = (sub, sup) => sub.every(r => sup.some(q => close(q, r, 1e-6)))
const VARS = ['x', 'w', 't', 'n', 'p', 'h', 'k', 'r', 's', 'd']
const varOf = s => {
  const used = VARS.filter(v => new RegExp(`(^|[^A-Za-z])${v}(?![A-Za-z])`).test(s.replace(/[A-Za-z]{2,}/g, '')))
  return used.length === 1 ? used[0] : null
}
function readLine(line, v) {
  const branches = line.split(' | ')
  const sets = []
  for (const b of branches) {
    const [parts, rels] = splitRel(b)
    if (rels.length === 1 && rels[0] === '=') {
      if (/^(y|[A-Za-z]\(\w\)|[A-Z])$/.test(parts[0]) && !new RegExp(v).test(parts[0].replace(/\(\w\)/, ''))) {
        if (branches.length > 1) return null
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

/* ---------- 4. Scene, Worked Example, Steps Game, Text & Practice Verifiers ---------- */

function sceneProblems(s, where) {
  const out = []
  const bad = msg => out.push(`${where}: ${msg}`)
  if (!s || !VALID_SCENES.has(s.kind)) return [`${where}: unknown scene kind ${s?.kind}`]
  if (s.label !== undefined && !isLText(s.label)) bad('label must be bilingual')
  const txts = (arr, what) => (arr ?? []).forEach((t, i) => { if (!isTxt(t)) bad(`${what}[${i}] is empty`) })
  const inRange = (v, lo, hi, what) => { if (typeof v !== 'number' || v < lo || v > hi) bad(`${what} ${v} is outside ${lo}…${hi}`) }
  switch (s.kind) {
    case 'balance':
      if (!Array.isArray(s.left) || !Array.isArray(s.right)) bad('balance needs left and right')
      txts(s.left, 'left'); txts(s.right, 'right'); break
    case 'numberline':
      if (!(s.min < s.max)) bad('min must be below max')
      for (const p of s.points ?? []) inRange(p.v, s.min, s.max, 'point')
      for (const h of s.hops ?? []) { inRange(h.from, s.min, s.max, 'hop start'); inRange(h.to, s.min, s.max, 'hop end') }
      break
    case 'tiles':
      if (!s.groups?.length) bad('tiles need at least one group')
      for (const g of s.groups ?? []) {
        for (const k of ['x2', 'x', 'u', 'nx2', 'nx', 'nu']) {
          if (g[k] !== undefined && !(Number.isInteger(g[k]) && g[k] >= 0 && g[k] <= 30)) bad(`tile count ${k}=${g[k]}`)
        }
      }
      break
    case 'area':
      txts(s.rows, 'rows'); txts(s.cols, 'cols')
      if (s.cells && (s.cells.length !== s.rows.length || s.cells.some(r => r.length !== s.cols.length))) bad('cells must be rows × cols')
      for (const [r, c] of [...(s.focus ?? []), ...(s.missing ?? [])]) if (!(r < s.rows.length && c < s.cols.length)) bad(`cell ${r},${c} out of bounds`)
      break
    case 'plane': {
      const [x0, x1] = s.x ?? [-6, 6], [y0, y1] = s.y ?? [-6, 6]
      if (!(x0 < x1 && y0 < y1)) bad('plane ranges must be increasing')
      for (const p of s.points ?? []) { inRange(p.x, x0, x1, 'point x'); inRange(p.y, y0, y1, 'point y') }
      break
    }
    case 'table':
      txts(s.head, 'head')
      for (const r of s.rows ?? []) if (r.length !== s.head.length) bad('table row width mismatch')
      break
    case 'flow':
      if (!s.nodes?.length) bad('flow needs nodes')
      txts(s.nodes?.map(n => n.label), 'node')
      if (s.focus !== undefined && !(s.focus >= 0 && s.focus < s.nodes.length)) bad('flow focus out of range')
      break
    case 'bar':
      if (!s.bars?.length) bad('bar needs bars')
      for (const b of s.bars ?? []) {
        for (const p of b.parts) {
          if (!(p.size > 0)) bad('bar part size must be positive')
          if (!isTxt(p.label)) bad('bar part needs a label')
        }
      }
      break
    case 'mapping':
      txts(s.inputs, 'inputs'); txts(s.outputs, 'outputs')
      for (const [a, b] of s.arrows ?? []) if (!(a < s.inputs.length && b < s.outputs.length)) bad(`arrow ${a}→${b} out of bounds`)
      break
  }
  return out
}

const gameExamples = lesson => [lesson.interactive.params.example, ...(lesson.interactive.params.examples ?? [])].filter(Boolean)

function verifyOneExample(lessonId, name, ex, isStepsGame) {
  const out = []
  const where = k => `${lessonId} ${name}${k === undefined ? '' : ` step ${k + 1}`}`
  if (!(ex.steps?.length >= 2 && ex.steps.length <= 5)) out.push(`${where()}: expected 2–5 steps, got ${ex.steps?.length ?? 0}`)
  if (ex.scene) out.push(...sceneProblems(ex.scene, `${where()} scene`))
  for (const b of badText(ex.start ?? '')) out.push(`${where()} start: ${b}`)

  const lines = [ex.start, ...(ex.steps ?? []).map(s => s.math)]
  ;(ex.steps ?? []).forEach((s, k) => {
    const prev = lines[k]
    if (!VALID_OPS.has(s.op)) out.push(`${where(k)}: invalid op "${s.op}"`)
    if ((s.alts?.length ?? 0) !== 2) out.push(`${where(k)}: expected exactly 2 authored alts, got ${s.alts?.length ?? 0}`)
    else {
      for (const [j, a] of s.alts.entries()) {
        if (!isLText(a.do) || !isLText(a.why)) out.push(`${where(k)} alt ${j + 1}: missing bilingual do/why`)
        if (a.do.en.trim() === s.do.en.trim()) out.push(`${where(k)} alt ${j + 1}: duplicates step.do`)
      }
      if (s.alts[0].do.en.trim() === s.alts[1].do.en.trim()) out.push(`${where(k)}: duplicate alts`)
    }
    if (s.op === 'both' && (!s.focus || !s.focus.trim())) out.push(`${where(k)}: "both" step is missing focus`)
    if (s.focus !== undefined && !prev.includes(s.focus)) out.push(`${where(k)}: focus "${s.focus}" is not in "${prev}"`)
    for (const b of badText(s.math ?? '')) out.push(`${where(k)} math: ${b}`)
    if (s.scene) out.push(...sceneProblems(s.scene, `${where(k)} scene`))

    if (isStepsGame) {
      if (!Array.isArray(s.parts) || s.parts.length < 3) {
        out.push(`${where(k)}: steps game needs parts array with focus + 2 wrong parts`)
      } else {
        if (!s.focus || !s.parts.includes(s.focus)) out.push(`${where(k)}: parts ${JSON.stringify(s.parts)} must contain focus "${s.focus}"`)
        const ranges = partRanges(prev, s.parts)
        if (ranges.some(r => r === null)) out.push(`${where(k)}: partRanges could not place ${JSON.stringify(s.parts)} without overlap in "${prev}"`)
        else {
          const sorted = [...ranges].sort((a, b) => a[0] - b[0])
          for (let r = 0; r < sorted.length; r++) {
            const [a, b] = sorted[r]
            if (!(a >= 0 && a < b && b <= prev.length)) out.push(`${where(k)}: invalid partRange [${a}, ${b}] in "${prev}"`)
            if (r > 0 && sorted[r - 1][1] > a) out.push(`${where(k)}: overlapping partRanges ${JSON.stringify(sorted[r - 1])} and ${JSON.stringify(sorted[r])}`)
          }
          ranges.forEach((rg, idx) => {
            if (prev.slice(rg[0], rg[1]) !== s.parts[idx]) out.push(`${where(k)}: partRange mismatch for "${s.parts[idx]}"`)
          })
        }
        const wrongParts = s.parts.filter(p => p !== s.focus)
        if (wrongParts.length !== 2 || (s.alts?.length ?? 0) !== 2) {
          out.push(`${where(k)}: steps game requires 2 wrong parts aligned with 2 alts (got ${wrongParts.length} wrong parts, ${s.alts?.length ?? 0} alts)`)
        }
      }
    }

    const numStep = checkNumericLine(s.math)
    for (const p of numStep.problems) out.push(`${where(k)}: ${p}`)

    // Consecutive line mathematical agreement for single-variable equations and expressions.
    const v = varOf(prev) ?? varOf(s.math)
    if (v && varOf(prev) === v && varOf(s.math) === v) {
      const a = readLine(prev, v), b = readLine(s.math, v)
      if (a && b && a.kind === b.kind) {
        if (countStats) STATS.lines++
        // Lesson 15.3 deliberately applies sequential graph transformations (shifting/reflecting a function).
        if (a.kind === 'expr' && lessonId !== '15.3' && !a.vals.every((x, j) => close(x, b.vals[j]))) {
          out.push(`${where(k)}: "${prev}" → "${s.math}" changes the expression value`)
        }
        if (a.kind === 'eq' && !sameSet(a.set, b.set)) {
          const textWhy = `${s.do.en} ${s.why.en} ${s.why.es}`
          const mayAddExtraneous = (/squar|eleva|denominat|LCD|MCD|area|área/i.test(textWhy)) && isSubset(a.set, b.set)
          const mayRejectRoot = (/extraneous|extrañ|cannot be negative|no puede ser negativ|distance|distancia|positive|positiv/i.test(textWhy)) && isSubset(b.set, a.set)
          if (!mayAddExtraneous && !mayRejectRoot) {
            out.push(`${where(k)}: "${prev}" → "${s.math}" changes solutions (${a.set} → ${b.set})`)
          }
        }
      }
    }
  })

  if (!ex.check) out.push(`${where()}: missing check row`)
  else {
    for (const b of badText(ex.check.math ?? '')) out.push(`${where()} check.math: ${b}`)
    const res = checkNumericLine(ex.check.math)
    if (countStats) STATS.checks += res.evaluated
    for (const p of res.problems) out.push(`${where()} check: ${p}`)
    if (res.evaluated === 0) out.push(`${where()} check: no numeric equality evaluated in "${ex.check.math}"`)
  }
  return out
}

function exampleAndGameProblems(lesson) {
  const out = []
  if ((lesson.examples?.length ?? 0) !== 3) out.push(`${lesson.id}: expected 3 worked examples, got ${lesson.examples?.length ?? 0}`)
  ;(lesson.examples ?? []).forEach((ex, i) => {
    if (countStats) STATS.examples++
    out.push(...verifyOneExample(lesson.id, `ex${i + 1}`, ex, false))
  })
  if (lesson.interactive.kind === 'steps') {
    const gExs = gameExamples(lesson)
    if (!gExs.length) out.push(`${lesson.id}: steps interactive game has no example`)
    gExs.forEach((ex, i) => {
      if (countStats) STATS.gameExamples++
      out.push(...verifyOneExample(lesson.id, `game ex${i + 1}`, ex, true))
    })
  }
  if (!lesson.figure) out.push(`${lesson.id}: missing figure`)
  else {
    out.push(...sceneProblems(lesson.figure.scene, `${lesson.id} figure`))
    if (!isLText(lesson.figure.caption)) out.push(`${lesson.id}: figure caption must be bilingual`)
  }
  for (const [vi, v] of (lesson.visuals ?? []).entries()) {
    const g = v.graphic
    if (g.kind === 'scene') {
      g.frames.forEach((fr, fi) => out.push(...sceneProblems(fr.scene, `${lesson.id} visual ${vi + 1} frame ${fi + 1}`)))
    }
    const vSteps = g.kind === 'ladder' ? g.steps : g.kind === 'compare' ? g.cols.flatMap(c => c.steps) : []
    for (const [si, st] of vSteps.entries()) {
      if (st.badge?.tone === 'good' && (st.badge.text.en.includes('✓') || st.badge.text.es.includes('✓'))) {
        out.push(`${lesson.id} visual ${vi + 1} step ${si + 1}: good badge must not include ✓`)
      }
      for (const p of st.parts ?? []) for (const b of badText(p)) out.push(`${lesson.id} visual ${vi + 1} step ${si + 1} part: ${b}`)
      if (st.op) for (const b of badText(st.op)) out.push(`${lesson.id} visual ${vi + 1} step ${si + 1} op: ${b}`)
      for (const op of st.ops ?? []) if (op) for (const b of badText(op)) out.push(`${lesson.id} visual ${vi + 1} step ${si + 1} ops: ${b}`)
    }
  }
  return out
}

/** Recursively walk every bilingual L(en, es) object anywhere inside a lesson or history note. */
function* walkLTexts(val, path) {
  if (val === null || val === undefined || typeof val !== 'object') return
  if (isLTextShape(val)) { yield [path, val]; return }
  if (Array.isArray(val)) {
    for (let i = 0; i < val.length; i++) yield* walkLTexts(val[i], `${path}[${i}]`)
  } else {
    for (const [k, v] of Object.entries(val)) yield* walkLTexts(v, `${path}.${k}`)
  }
}

function checkLTextEntry(where, t, wrongOnPurpose = false) {
  const out = []
  if (countStats) STATS.texts++
  if (!isLText(t)) { out.push(`${where}: blank EN or ES text`); return out }
  for (const lang of ['en', 'es']) {
    for (const b of badText(t[lang])) out.push(`${where} (${lang}): ${b} in "${t[lang]}"`)
    if (!wrongOnPurpose) {
      for (const p of proseArithmetic(t[lang])) out.push(`${where} (${lang}): ${p}`)
    }
    if (PERSONAL.test(t[lang])) out.push(`${where} (${lang}): personal/age-targeted wording`)
  }
  if (numbersIn(t.en) !== numbersIn(t.es)) {
    out.push(`${where}: EN/ES numeral mismatch ([${numbersIn(t.en)}] vs [${numbersIn(t.es)}]) — en "${t.en}" / es "${t.es}"`)
  }
  if (!spanishQuestionMarksOk(t.es)) out.push(`${where} (es): unmatched "?" without "¿" in "${t.es}"`)
  return out
}

function lessonTextProblems(lesson) {
  const out = []
  for (const [where, t] of walkLTexts(lesson, lesson.id)) {
    // An alt's "do" intentionally describes a wrong mathematical move; its "why" must still be arithmetically true.
    const wrongOnPurpose = /\.alts\[\d+\]\.do$/.test(where)
    out.push(...checkLTextEntry(where, t, wrongOnPurpose))
  }
  return out
}

function historyTextProblems(id, note) {
  const out = []
  for (const [where, t] of walkLTexts(note, `history.${id}`)) {
    out.push(...checkLTextEntry(where, t, false))
  }
  return out
}

function mulberry32(seed) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const THREE_DECIMAL = /^-?\d+[.,]\d{3}$/

function practiceProblems(skill, gen, seeds) {
  const problems = [], ids = new Set(), seenPrompts = new Set()
  for (let seed = 1; seed <= seeds; seed++) {
    const q = gen(mulberry32(seed * 7919))
    const tag = `${skill} seed ${seed}: ${q.prompt?.en}`
    if (q.skill !== skill) problems.push(`${tag}: wrong skill "${q.skill}"`)
    if (!q.id || ids.has(q.id)) problems.push(`${tag}: missing or duplicate id "${q.id}"`)
    ids.add(q.id)
    if (q.choices?.length !== 1 || q.answer !== 0) problems.push(`${tag}: expected single typed choice with answer 0`)
    if (!canType(q)) problems.push(`${tag}: canType(q) is false (answer "${q.choices?.[q.answer]?.en}")`)

    const ansChoice = q.choices?.[q.answer]
    if (ansChoice) {
      if (ansChoice.en !== ansChoice.es) problems.push(`${tag}: choice differs EN "${ansChoice.en}" vs ES "${ansChoice.es}"`)
      const rawEn = ansChoice.en.replace(/^x\s*=\s*/i, '').replace(/−/g, '-').trim()
      const rawEs = ansChoice.es.replace(/^x\s*=\s*/i, '').replace(/−/g, '-').trim()
      if (THREE_DECIMAL.test(rawEn) || THREE_DECIMAL.test(rawEs)) problems.push(`${tag}: 3-decimal answer "${ansChoice.en}"`)
      const parsed = parseNumber(ansChoice.en)
      if (parsed === null) problems.push(`${tag}: parseNumber returned null for "${ansChoice.en}"`)
      const bareAns = ansChoice.en.replace('x = ', '')
      if (!q.explanation.en.includes(bareAns)) problems.push(`${tag}: explanation.en missing "${bareAns}"`)
      if (!q.explanation.es.includes(ansChoice.es.replace('x = ', ''))) problems.push(`${tag}: explanation.es missing "${ansChoice.es.replace('x = ', '')}"`)
      for (const b of badText(ansChoice.en)) problems.push(`${tag} answer (en): ${b}`)
      for (const b of badText(ansChoice.es)) problems.push(`${tag} answer (es): ${b}`)
    }

    for (const [label, txt] of [['prompt', q.prompt], ['explanation', q.explanation]]) {
      for (const lang of ['en', 'es']) {
        for (const b of badText(txt[lang])) problems.push(`${tag} ${label} (${lang}): ${b}`)
        for (const p of proseArithmetic(txt[lang])) problems.push(`${tag} ${label} (${lang}): ${p}`)
        if (PERSONAL.test(txt[lang])) problems.push(`${tag} ${label} (${lang}): personal wording`)
      }
      if (numbersIn(txt.en) !== numbersIn(txt.es)) problems.push(`${tag} ${label}: EN/ES numeral mismatch`)
      if (!spanishQuestionMarksOk(txt.es)) problems.push(`${tag} ${label} (es): unmatched "?" without "¿"`)
    }

    seenPrompts.add(q.prompt.en)
    if (countStats) STATS.items++
  }
  if (seeds >= 400 && seenPrompts.size < 40) problems.push(`${skill}: only ${seenPrompts.size} unique prompts in ${seeds} seeds`)
  return problems.slice(0, 15)
}

/* ---------- 5. Tests ---------- */

const report = (name, problems) => {
  if (DUMP && problems.length) console.log(`\n## ${name}\n${problems.join('\n')}`)
  assert.deepEqual(problems, [], `${name}:\n${problems.join('\n')}`)
}

test('1. Unit & Lesson Registry: u13–u21 have 36 lessons (13.1–21.4), 36 practice generators, and 36 unique history notes', () => {
  assert.deepEqual(UNITS_ADV_MATH_2.map(u => u.id), ['u13', 'u14', 'u15'])
  assert.deepEqual(UNITS_PSDA.map(u => u.id), ['u16', 'u17', 'u18'])
  assert.deepEqual(UNITS_GEO_TRIG.map(u => u.id), ['u19', 'u20', 'u21'])
  assert.equal(UNITS_ADV_MATH_2.flatMap(u => u.lessons).length, 12)
  assert.equal(UNITS_PSDA.flatMap(u => u.lessons).length, 12)
  assert.equal(UNITS_GEO_TRIG.flatMap(u => u.lessons).length, 12)

  const expectedIds = [
    '13.1', '13.2', '13.3', '13.4', '14.1', '14.2', '14.3', '14.4', '15.1', '15.2', '15.3', '15.4',
    '16.1', '16.2', '16.3', '16.4', '17.1', '17.2', '17.3', '17.4', '18.1', '18.2', '18.3', '18.4',
    '19.1', '19.2', '19.3', '19.4', '20.1', '20.2', '20.3', '20.4', '21.1', '21.2', '21.3', '21.4',
  ]
  assert.deepEqual(LESSONS.map(l => l.id), expectedIds)
  assert.deepEqual(allLessons().map(x => x.lesson.id).filter(id => /^(1[3-9]|2[01])\./.test(id)), expectedIds)

  const skills = LESSONS.map(l => l.skill)
  assert.equal(new Set(skills).size, 36, 'every lesson must have a unique skill')
  assert.deepEqual(Object.keys(PRACTICE_SAT_MATH).sort(), [...skills].sort(), 'PRACTICE_SAT_MATH keys must match all 36 skills')
  assert.deepEqual(Object.keys(HISTORY_SAT_MATH).sort(), [...expectedIds].sort(), 'HISTORY_SAT_MATH keys must match all 36 lesson ids')

  const seenEn = new Set(), seenEs = new Set()
  for (const id of expectedIds) {
    const h = HISTORY_SAT_MATH[id]
    assert.ok(h, `missing history note for ${id}`)
    for (const lang of ['en', 'es']) {
      for (const field of [h.era[lang], h.title[lang], h.figure[lang], h.story[lang], h.wordOrigin.term[lang], h.wordOrigin.roots[lang], h.funFact[lang]]) {
        assert.ok(field && field.trim().length >= 2, `history ${id} (${lang}): empty field`)
      }
      assert.ok(wordCount(h.story[lang]) >= 35, `history ${id} (${lang}): story too short (${wordCount(h.story[lang])} words)`)
    }
    assert.ok(!seenEn.has(h.title.en), `duplicate EN history title "${h.title.en}"`)
    assert.ok(!seenEs.has(h.title.es), `duplicate ES history title "${h.title.es}"`)
    seenEn.add(h.title.en)
    seenEs.add(h.title.es)
  }
})

test('2. Worked Examples, Games & Figures: 108 examples, 2 alts/step, focus on every both step, true checks, valid steps partRanges', () => {
  const problems = LESSONS.flatMap(exampleAndGameProblems)
  assert.equal(STATS.examples, 108, 'expected 108 worked examples across 36 lessons')
  assert.ok(STATS.checks >= 130, `expected >= 130 evaluated check.math relations, got ${STATS.checks}`)
  report('examples & games', problems)
})

test('3. Prose Arithmetic, Typography & Bilingual Parity across all 36 lessons and HISTORY_SAT_MATH', () => {
  const lessonProblems = LESSONS.flatMap(lessonTextProblems)
  const historyProblems = Object.entries(HISTORY_SAT_MATH).flatMap(([id, note]) => historyTextProblems(id, note))
  assert.ok(STATS.prose >= 100, `expected >= 100 prose arithmetic equalities checked, got ${STATS.prose}`)
  report('texts & history', [...lessonProblems, ...historyProblems])
})

const SEEDS = 400
for (const [skill, gen] of Object.entries(PRACTICE_SAT_MATH)) {
  test(`4. Practice ${skill}: ${SEEDS} seeds pass typing, typography, bilingual parity & prose arithmetic`, () => {
    report(`practice ${skill}`, practiceProblems(skill, gen, SEEDS))
  })
}

test('5. Planted-mistake self-test: verifier catches every class of planted bug', () => {
  countStats = false
  try {
  const cloneLesson = id => structuredClone(LESSONS.find(l => l.id === id))
  const uncaught = []
  const plant = (name, run) => { if (!run().length) uncaught.push(`NOT CAUGHT: ${name}`) }

  // Prose arithmetic, typography, EN/ES parity, Spanish ¿?
  plant('bad prose arithmetic in lesson', () => {
    const l = cloneLesson('16.1')
    l.quiz[0].explanation.en += ' Check: 15 + 25 = 42.'
    return lessonTextProblems(l)
  })
  plant('bad trig/pi prose arithmetic', () => {
    const l = cloneLesson('20.4')
    l.teach[0].en += ' Notice sin(30°) = 1/3.'
    return lessonTextProblems(l)
  })
  plant('−0 in lesson text', () => {
    const l = cloneLesson('13.1')
    l.callout.en += ' Avoid −0 here.'
    return lessonTextProblems(l)
  })
  plant('NaN, undefined, thousands comma, ASCII minus, raw TeX in badText', () => {
    const checks = [badText('Result is NaN'), badText('Value is undefined'), badText('Total is 1,200'), badText('Slope is -5'), badText('Use \\frac{1}{2}')]
    return checks.every(c => c.length > 0) ? ['caught'] : []
  })
  plant('EN/ES numeral mismatch in lesson', () => {
    const l = cloneLesson('17.1')
    l.keyPoints[0].text.es += ' (99)'
    return lessonTextProblems(l)
  })
  plant('EN/ES numeral mismatch in history note', () => {
    const h = structuredClone(HISTORY_SAT_MATH['13.1'])
    h.funFact.es += ' 777'
    return historyTextProblems('13.1', h)
  })
  plant('Spanish ? without opening ¿', () => {
    const l = cloneLesson('18.1')
    l.quiz[0].prompt.es = l.quiz[0].prompt.es.replace('¿', '')
    return lessonTextProblems(l)
  })

  // Worked examples, alts, focus, check.math, consecutive lines, steps game partRanges
  plant('missing alt on worked example step', () => {
    const l = cloneLesson('14.2')
    l.examples[0].steps[0].alts = [l.examples[0].steps[0].alts[0]]
    return exampleAndGameProblems(l)
  })
  plant('missing focus on a both step', () => {
    const l = cloneLesson('14.2')
    const st = l.examples[0].steps.find(s => s.op === 'both')
    delete st.focus
    return exampleAndGameProblems(l)
  })
  plant('focus missing from previous line', () => {
    const l = cloneLesson('13.3')
    l.examples[0].steps[0].focus = '999x'
    return exampleAndGameProblems(l)
  })
  plant('bad check.math arithmetic', () => {
    const l = cloneLesson('16.3')
    l.examples[0].check.math = '0.75(80) = 61'
    return exampleAndGameProblems(l)
  })
  plant('bad check.math with trig and pi', () => {
    const a = checkNumericLine('sin(30°) = 1/3').problems
    const b = checkNumericLine('2π · 5 = 12π').problems
    const c = checkNumericLine('√16 + 6 = 11').problems
    const d = checkNumericLine('180° = 2π').problems
    return a.length && b.length && c.length && d.length ? ['caught'] : []
  })
  plant('consecutive example step changes equation solution', () => {
    const l = cloneLesson('19.1')
    const st = l.examples[0].steps.at(-1)
    st.math = 'x = 19'
    return exampleAndGameProblems(l)
  })
  plant('missing partRange in steps interactive game', () => {
    const l = cloneLesson('13.1')
    l.interactive.params.example.steps[0].parts[1] = 'NOT_THERE'
    return exampleAndGameProblems(l)
  })
  plant('overlapping partRanges in steps interactive game', () => {
    const l = cloneLesson('13.1')
    const st = l.interactive.params.example.steps[0]
    st.parts[1] = st.focus
    return exampleAndGameProblems(l)
  })
  plant('misaligned alts count in steps interactive game', () => {
    const l = cloneLesson('13.1')
    l.interactive.params.example.steps[0].parts.pop()
    return exampleAndGameProblems(l)
  })

  // Practice generator planted bugs
  plant('practice generator emits −0', () => practiceProblems('poly-equivalent-forms', r => {
    const q = PRACTICE_SAT_MATH['poly-equivalent-forms'](r)
    return { ...q, explanation: { ...q.explanation, es: `${q.explanation.es} −0` } }
  }, 5))
  plant('practice generator emits 3-decimal answer', () => practiceProblems('percent-change', r => {
    const q = PRACTICE_SAT_MATH['percent-change'](r)
    return { ...q, choices: [{ en: '1.125', es: '1.125' }], explanation: { en: `${q.explanation.en} 1.125`, es: `${q.explanation.es} 1.125` } }
  }, 5))
  plant('practice generator emits non-typeable answer', () => practiceProblems('unit-conversions', r => {
    const q = PRACTICE_SAT_MATH['unit-conversions'](r)
    return { ...q, choices: [{ en: 'five', es: 'cinco' }] }
  }, 5))
  plant('practice generator has bad prose arithmetic', () => practiceProblems('ratios-proportions', r => {
    const q = PRACTICE_SAT_MATH['ratios-proportions'](r)
    return { ...q, explanation: { en: `${q.explanation.en} Also 4 × 5 = 25.`, es: `${q.explanation.es} También 4 × 5 = 25.` } }
  }, 5))
  plant('practice generator omits answer from explanation.en', () => practiceProblems('circle-equations', r => {
    const q = PRACTICE_SAT_MATH['circle-equations'](r)
    return { ...q, explanation: { en: 'Use the standard circle equation.', es: 'Usa la ecuación estándar del círculo.' } }
  }, 5))
  plant('practice generator has EN/ES numeral mismatch', () => practiceProblems('soh-cah-toa', r => {
    const q = PRACTICE_SAT_MATH['soh-cah-toa'](r)
    return { ...q, prompt: { ...q.prompt, es: `${q.prompt.es} 999` } }
  }, 5))

  assert.deepEqual(uncaught, [])
  } finally {
    countStats = true
  }
})

test('stats', () => {
  if (DUMP) console.log('STATS', STATS)
})
