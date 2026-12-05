// node --test tests/part1-u0-2.test.mjs — Part 1 lessons 0.1–2.4 in the new format: every example line, check row,
// picture and game config re-derived by an evaluator that shares no code with the lessons, then twelve planted
// mistakes that the same checks must catch.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { U0_2 } = await import('../src/data/sat/part1/u0-2.ts')
const { allLessons } = await import('../src/data/topics.ts')
const { mathify } = await import('../src/mathify.ts')
const { lineConfig, machineConfig, ruleText, sameRule } = await import('../src/components/scene/lineLogic.ts')
const { phraseSlots, linear, buildText } = await import('../src/components/scene/tileLogic.ts')
const { parseTerm, addTo, splitPan, isolated, solve, sideText } = await import('../src/components/scene/logic.ts')
const { partRanges } = await import('../src/components/ops/logic.ts')

const IDS = ['0.1', '1.1', '1.2', '1.3', '1.4', '2.1', '2.2', '2.3', '2.4']
const BASE = Object.fromEntries(allLessons().filter(x => IDS.includes(x.lesson.id)).map(x => [x.lesson.id, x.lesson]))

/* ---------- maths as written (−, ×, ·, ÷, ², |…|, 2x, 3(…)) to a number ---------- */
function js(s) {
  let t = s.replace(/\$/g, '').replace(/−/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/²/g, '**2')
  t = t.replace(/\|([^|]+)\|/g, '§($1)')
  t = t.replace(/([\d.a-zA-Z)])\s*(?=[a-zA-Z(§])/g, '$1*') // implicit products: 2x, 3(, 0.10g, )(
  return t.replace(/§/g, 'Math.abs')
}
const ev = (s, vars = {}) => new Function(...Object.keys(vars), `return (${js(s)})`)(...Object.values(vars))
const close = (a, b) => Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b))
const num = s => Number(String(s).replace(/−/g, '-'))
const XS = [-2.5, -1, 0.5, 2, 3.7]
const REL = / (=|<|>|≤|≥) /
const tryEv = (s, vars) => { try { return ev(s, vars) } catch { return NaN } }
/** Two expressions agree at every sample of the free letter (other letters fixed by `vars`). */
const same = (a, b, vars = {}, free = 'x') => XS.every(s => close(tryEv(a, { [free]: s, ...vars }), tryEv(b, { [free]: s, ...vars })))
/** A chain a = b, a < b, … holds. */
function holds(piece, vars = {}) {
  const bits = piece.split(REL)
  if (bits.length < 3) return false
  for (let i = 1; i < bits.length; i += 2) {
    const l = tryEv(bits[i - 1], vars), r = tryEv(bits[i + 1], vars)
    if (!({ '=': close(l, r), '<': l < r, '>': l > r, '≤': l <= r, '≥': l >= r })[bits[i]]) return false
  }
  return true
}
const sides = line => { const b = line.split(REL); return b.length === 3 ? [b[0], b[2]] : null }

/* ---------- worked examples ---------- */
// Letters standing for a number or for maths, per "lesson/example". 1.4's check rows test x = 2.
const BIND = { '1.3/1': { g: 30 }, '1.3/2': { m: 7 }, '1.3/3': { x: 10 }, '2.4/3': { B: 'x', A: '2x' } }

/** What an example solves for: the letter and value of its last line, when that line is "x = 8". */
function unknownOf(ex) {
  const m = /^([a-z]) = (−?[\d.]+)$/.exec(ex.steps.at(-1).math)
  return m ? { v: m[1], val: num(m[2]) } : null
}
function filler(ex, key) {
  const u = unknownOf(ex), bind = BIND[key] ?? {}
  const nums = Object.fromEntries(Object.entries(bind).filter(([, r]) => typeof r === 'number'))
  const fill = s => {
    let t = u ? s.replace(/\?/g, u.v) : s
    for (const [k, r] of Object.entries(bind)) if (typeof r === 'string') t = t.replace(new RegExp(`(?<![A-Za-z])${k}(?![A-Za-z])`, 'g'), `(${r})`)
    return t
  }
  return { u, nums, vars: { ...nums, ...(u && { [u.v]: u.val }) }, fill }
}
/** A both-sides move applied to one side: "−3x", "÷3", "×3", "+9". */
const moved = (side, sym) => `(${side}) ${{ '−': '−', '+': '+', '×': '×', '÷': '÷' }[sym[0]]} (${sym.slice(1)})`

function exampleProblems(ex, key) {
  const out = [], bad = m => out.push(`${key}: ${m}`)
  const { u, nums, vars, fill } = filler(ex, key)
  const free = u?.v ?? 'x'
  const lines = [ex.start, ...ex.steps.map(s => s.math)]
  lines.forEach((raw, i) => {
    if (raw.includes('?') && !u) return // a comparison still to be made (1.1)
    const line = fill(raw), step = ex.steps[i - 1]
    const prevRaw = lines[i - 1], prev = i && !(prevRaw.includes('?') && !u) ? fill(prevRaw) : null
    if (REL.test(line)) {
      for (const piece of line.split(', ')) {
        if (!holds(piece, vars)) bad(`"${raw}" does not hold`)
        // An equation in the unknown pins it down: one more than the answer must break it.
        if (u && piece.includes(u.v) && holds(piece, { ...vars, [u.v]: u.val + 1 })) bad(`"${raw}" also holds for ${u.v} = ${u.val + 1}`)
      }
      if (prev === null || line.includes(', ') || prev.includes(', ')) return
      if (!REL.test(prev)) { if (!same(sides(line)?.[0] ?? '', prev, nums, free)) bad(`"${raw}" does not start from "${prevRaw}"`); return }
      const [pl, pr] = sides(prev), [cl, cr] = sides(line)
      if (step.op === 'both') {
        if (!same(moved(pl, step.sym), cl, nums, free) || !same(moved(pr, step.sym), cr, nums, free)) bad(`${step.sym} on "${prevRaw}" does not give "${raw}"`)
      } else if (step.op === 'evaluate' || (u && step.op !== 'graph')) {
        // Rewrites keep each side as it was: by value after arithmetic, as a whole expression in the unknown otherwise.
        if (!same(pl, cl, vars, free) || !same(pr, cr, vars, free)) bad(`"${raw}" changes a side of "${prevRaw}"`)
        if (u && step.op !== 'evaluate' && !(same(pl, cl, nums, free) && same(pr, cr, nums, free))) bad(`"${raw}" is not the same equation as "${prevRaw}"`)
      }
    } else if (prev !== null && !REL.test(prev) && !same(prev, line, nums, free)) bad(`"${raw}" is not equal to "${prevRaw}"`)
  })
  // A comparison (1.1): some line compares the two numbers of the start, and it holds.
  if (ex.start.includes(' ? ') && !u) {
    const pair = ex.start.split(' ? ').map(num).sort((a, b) => a - b)
    const found = lines.slice(1).some(l => { const s = sides(l); return s && !l.includes(', ') && holds(l) && s.map(num).sort((a, b) => a - b).join() === pair.join() })
    if (!found) bad('no line compares the two numbers it starts with')
  }
  const chk = fill(ex.check.math)
  if (!holds(chk, nums)) bad(`check "${ex.check.math}" does not hold`)
  const last = lines.at(-1)
  if (u) {
    // The check row puts the answer back into the start line.
    const [sl, sr] = sides(fill(ex.start)), [cl, cr] = sides(chk)
    if (!close(ev(cl, nums), ev(sl, vars)) || !close(ev(cr, nums), ev(sr, vars))) bad(`check "${ex.check.math}" is not the start at ${u.v} = ${u.val}`)
    for (const lang of ['en', 'es']) if (!ex.answer[lang].includes(String(u.val))) bad(`answer (${lang}) does not give ${u.val}`)
  } else if (!REL.test(ex.start) && !REL.test(last) && !ex.start.includes('?')) {
    // Expressions: the check is start = result, at the bound letter or at x = 2.
    const at = { x: 2, ...nums }, [cl, cr] = sides(chk) ?? ['', '']
    if (!close(ev(cl), ev(ex.start, at)) || !close(ev(cr), ev(last, at))) bad(`check "${ex.check.math}" is not start = result`)
    if (!(ex.answer.en.includes(last) && ex.answer.es.includes(last))) bad(`answer does not give ${last}`)
  }
  return out
}

/* ---------- pictures ---------- */
const sum = items => items.length ? items.map(t => `(${t})`).join(' + ') : '0'
const toneOf = p => p.tone ?? ''

function sceneProblems(sc, line, prevSc, where, ctx) {
  const out = [], bad = m => out.push(`${where}: ${m}`)
  const { vars, nums, fill, free } = ctx
  const s = line ? sides(line) : null
  if (sc.kind === 'balance') {
    const [l, r] = [sum(sc.left.map(fill)), sum(sc.right.map(fill))]
    if (s && !(same(l, s[0], nums, free) && same(r, s[1], nums, free))) bad(`pans ${sc.left} | ${sc.right} are not "${line}"`)
    if (prevSc?.kind === 'balance') {
      const pans = [prevSc.left, prevSc.right].map(p => sum(p.map(fill))), now = [l, r]
      const expect = [0, 1].map(i => sc.groups ? `(${now[i]}) × ${sc.groups}` : sc.arrive ? `${now[i]} − (${sum(sc.arrive[i])})` : sc.leave ? `${now[i]} + (${sum(sc.leave[i])})` : now[i])
      if (![0, 1].every(i => same(pans[i], expect[i], nums, free))) bad('the move does not turn the last picture into this one')
    }
  }
  if (sc.kind === 'bar') {
    const parts = sc.bars.flatMap(b => b.parts).filter(p => toneOf(p) !== 'muted')
    for (const p of parts) if (typeof p.label === 'string' && !close(ev(fill(p.label), vars), p.size)) bad(`part "${p.label}" is not ${p.size} long`)
    const len = parts.reduce((a, p) => a + p.size, 0)
    if (sc.total && !close(sc.total.size, len)) bad(`the brace (${sc.total.size}) is not the bar (${len})`)
    if (sc.total && typeof sc.total.label === 'string' && !close(ev(sc.total.label), sc.total.size)) bad(`brace label ${sc.total.label}`)
    // After "÷k" the bar is the whole cut into equal parts: k parts (sharing) or parts k long (blocks of k).
    const k = ctx.cut ?? 1
    if (line && !close(len, k * ev(s ? s[0] : line, vars))) bad(`the bar (${len}) is not ${k} × the left of "${line}"`)
    if (k > 1 && (!(parts.length === k || parts[0].size === k) || parts.some(p => p.size !== parts[0].size))) bad(`the bar is not cut into equal parts by ${k}`)
    if (sc.limit && s && !close(sc.limit.size, ev(s[1], vars))) bad(`the limit is not the right of "${line}"`)
  }
  if (sc.kind === 'numberline') {
    for (const h of sc.hops ?? []) if (typeof h.label === 'string' && !close(ev(h.label), h.to - h.from)) bad(`hop ${h.from} → ${h.to} labelled ${h.label}`)
    for (const p of sc.points ?? []) if (typeof p.label === 'string' && !close(num(p.label), p.v)) bad(`point ${p.v} labelled ${p.label}`)
    for (const sp of sc.spans ?? []) {
      const [, inner, n] = /^(?:\|(.+)\| = )?(.+)$/.exec(sp.label)
      if (!close(num(n), Math.abs(sp.to - sp.from)) || (inner && !(close(Math.abs(num(inner)), num(n)) && [sp.from, sp.to].includes(num(inner))))) bad(`span ${sp.from}…${sp.to} labelled ${sp.label}`)
    }
  }
  if (sc.kind === 'tiles') {
    const g = k => sc.groups.reduce((a, t) => a + (t[k] ?? 0), 0)
    const value = `${g('x2') - g('nx2')}x² + ${g('x') - g('nx')}x + ${g('u') - g('nu')}`.replace(/\+ -/g, '− ')
    if (line && !same(value, line)) bad(`tiles make ${value}, not ${line}`)
    if (typeof sc.result === 'string' && !(REL.test(sc.result) ? same(...sides(sc.result)) : same(sc.result, value))) bad(`result ${sc.result}`)
    for (const t of sc.groups) if (typeof t.label === 'string' && !same(t.label, `${(t.x2 ?? 0) - (t.nx2 ?? 0)}x² + ${(t.x ?? 0) - (t.nx ?? 0)}x + ${(t.u ?? 0) - (t.nu ?? 0)}`.replace(/\+ -/g, '− '))) bad(`group labelled ${t.label}`)
  }
  if (sc.kind === 'flow') {
    const ops = sc.nodes.slice(1, -1)
    if (ops.length && ops.every(n => typeof n.label === 'string' && /^[×÷+−]/.test(n.label))) {
      // A machine: each box applies its operation to the value above it; the output repeats the last value.
      const vals = sc.nodes.map(n => n.value)
      for (let i = 1; i < vals.length && vals[i] !== undefined; i++) {
        const want = i < vals.length - 1 ? ev(moved(vals[i - 1], sc.nodes[i].label)) : num(vals[i - 1])
        if (!close(num(vals[i]), want)) bad(`machine box ${i} holds ${vals[i]}, not ${want}`)
      }
      const input = Object.values(nums)[0]
      if (input !== undefined && vals[0] !== undefined && num(vals[0]) !== input) bad(`machine input ${vals[0]} is not ${input}`)
    } else for (const n of sc.nodes) if (typeof n.value === 'string' && !holds(n.value, vars)) bad(`"${n.value}" does not hold`)
  }
  return out
}

function picturesProblems(ex, key) {
  const ctx = filler(ex, key), out = []
  ctx.free = ctx.u?.v ?? 'x'
  const lines = [ex.start, ...ex.steps.map(s => s.math)].map(l => (l.includes('?') && !ctx.u ? null : ctx.fill(l)))
  let cur = ex.scene, prev = null
  if (cur) out.push(...sceneProblems(cur, lines[0], null, `${key} start`, ctx))
  ex.steps.forEach((st, i) => {
    if (st.scene) { prev = cur; cur = st.scene }
    const cut = st.op === 'both' && st.sym?.startsWith('÷') && st.scene?.kind === 'bar' ? num(st.sym.slice(1)) : undefined
    if (cur) out.push(...sceneProblems(cur, lines[i + 1], st.scene ? prev : null, `${key} step ${i + 1}`, { ...ctx, cut }))
  })
  return out
}
// Figures: the letters they show stand for these values.
const FIG = { '0.1': { x: 21.5 }, '1.3': { g: 20 }, '2.4': { x: 8 } }
const figureProblems = (l, id) => sceneProblems(l.figure.scene, null, null, `${id} figure`,
  { vars: FIG[id] ?? {}, nums: FIG[id] ?? {}, fill: s => s, free: 'x' })

/* ---------- games ---------- */
const linSolve = eq => { const [l, r] = sides(eq), f = x => ev(l, { x }) - ev(r, { x }); return -f(0) / (f(1) - f(0)) }
function gameProblems(l) {
  const out = [], bad = m => out.push(`${l.id} game: ${m}`)
  const ia = l.interactive, p = ia.params, goal = ia.goal.en
  switch (l.id) {
    case '0.1': {
      for (const sc of p.scenes) {
        const slots = phraseSlots(sc.build, sc.parts.map(q => q.sym))
        if (sc.parts.some((q, i) => q.sym && !slots[i])) bad(`a phrase symbol is not in ${sc.build}`)
        const left = [...sc.build].filter((ch, i) => !/[\s=]/.test(ch) && !slots.some(r => r && i >= r[0] && i < r[1]))
        if (left.length) bad(`${sc.build}: no phrase gives ${left.join('')}`)
        if (!sc.parts.some(q => q.sym === 'x')) bad(`${sc.build}: no phrase is x`)
        if (!(linSolve(sc.build) > 0)) bad(`${sc.build} has no positive answer`)
      }
      if (!goal.includes(['', 'one', 'two', 'three', 'four', 'five'][p.scenes.length])) bad('the goal counts the situations')
      break
    }
    case '1.1': {
      const c = lineConfig(p, goal)
      if (c.mode !== 'place' || !c.distance) bad('not place + distance')
      if (c.targets.some(t => t < c.min || t > c.max) || c.targets.some((t, i) => t === (i ? c.targets[i - 1] : 0))) bad(`targets ${c.targets}`)
      const [a, b, d] = c.targets
      if (!(a < 0 && goal.includes(`point ${-a} from zero on the negative side`) && b > 0 && goal.includes(`point ${b} from zero on the positive side`) && d === -b)) bad('the goal does not describe the targets')
      break
    }
    case '1.2': {
      let prev = p.example.start
      for (const st of p.example.steps) {
        if (!st.parts?.includes(st.focus) || partRanges(prev, st.parts).some(r => !r)) bad(`parts ${st.parts} in "${prev}"`)
        if (st.parts.filter(q => q !== st.focus).length > (st.alts?.length ?? 0)) bad(`a wrong part in "${prev}" has no reason`)
        prev = st.math
      }
      if (p.example !== l.examples[0]) bad('the game is not the main example')
      break
    }
    case '1.3': {
      const c = machineConfig(p), xs = Array.from({ length: 14 }, (_, i) => i - 3)
      if (c.mode !== 'discover' || ruleText(c.ops) !== '3x + 2') bad(`machine is ${ruleText(c.ops)}`)
      const pairs = c.cards.flatMap((a, i) => c.cards.filter((_, j) => j !== i).map(b => [a, b]))
      if (pairs.filter(pr => sameRule(pr, c.ops, xs)).length !== 1) bad('exactly one order of two cards must build the machine')
      break
    }
    case '1.4': {
      const ex = p.extra?.x ?? 0, eu = p.extra?.u ?? 0
      if (p.mode !== 'build' || ![p.k, p.x, p.u, ex, eu].every(Number.isInteger) || p.k < 2) bad('build needs whole k, x, u and extra')
      const start = buildText(p.k, p.x, p.u, [{ k: 'x', c: ex }, { k: 'u', c: eu }].filter(t => t.c))
      if (!goal.includes(start)) bad(`goal does not name ${start}`)
      // Sorting the tiles ends at the answer of the example the game plays.
      const ex1 = l.examples.find(e => e.start === start), end = linear(p.k * p.x + ex, p.k * p.u + eu)
      if (ex1 && ex1.answer.en !== end) bad(`the tiles sort to ${end}, the example says ${ex1.answer.en}`)
      break
    }
    case '2.1': case '2.2': case '2.3': {
      const pans = [p.left, p.right].map(sd => sd.map(t => parseTerm(t)))
      const value = solve(pans, 'x')
      if (!Number.isInteger(value)) bad(`x = ${value} is not whole`)
      if (!goal.includes(`${sideText(pans[0])} = ${sideText(pans[1])}`)) bad('goal does not name the equation')
      // The moves the hint describes reach x on its own, equal to the solution.
      const plan = { '2.1': [{ c: 3, v: '' }], '2.2': [{ c: -5, v: '' }, 3], '2.3': [{ c: -3, v: 'x' }, { c: -3, v: '' }, 2] }[l.id]
      const end = plan.reduce((ps, mv) => (typeof mv === 'number' ? ps.map(sd => splitPan(sd, mv, 'x').each) : ps.map(sd => addTo(sd, mv))), pans)
      if (isolated(end, 'x') === null || solve(end, 'x') !== value) bad(`the moves end at ${sideText(end[0])} = ${sideText(end[1])}`)
      break
    }
    case '2.4': {
      const x = (p.total - p.fixed) / p.per
      if (p.mode !== 'equation' || !(x > 0 && Number.isInteger(x))) bad(`x = ${x}`)
      if (!goal.includes(`$${p.total}`) || !goal.includes(`${p.fixed} + ${p.per}x = ${p.total}`)) bad('goal does not name the equation and total')
      break
    }
  }
  return out
}

/** Everything wrong with the lessons when `overlay` is laid over the curriculum. */
function problems(overlay) {
  const out = []
  for (const id of IDS) {
    const l = { ...BASE[id], ...overlay[id] }
    if (l.examples?.length !== 3 || !l.figure) { out.push(`${id}: needs 3 examples and a figure`); continue }
    l.examples.forEach((ex, i) => out.push(...exampleProblems(ex, `${id}/${i + 1}`), ...picturesProblems(ex, `${id}/${i + 1}`)))
    out.push(...figureProblems(l, id), ...gameProblems(l))
  }
  return out
}

test('every example line, check row, answer, picture and game re-derived', () => {
  assert.deepEqual(problems(U0_2), [])
  assert.deepEqual(Object.keys(U0_2).sort(), IDS)
  const kinds = Object.fromEntries(IDS.map(id => [id, `${U0_2[id].interactive.kind}${U0_2[id].interactive.params.mode ? ':' + U0_2[id].interactive.params.mode : ''}`]))
  assert.deepEqual(kinds, { '0.1': 'translate', '1.1': 'numberline:place', '1.2': 'steps', '1.3': 'machine:discover', '1.4': 'tiles:build', '2.1': 'balance', '2.2': 'balance', '2.3': 'balance', '2.4': 'budget:equation' })
})

test('examples convert the lessons\' own problems', () => {
  const starts = IDS.map(id => U0_2[id].examples.map(e => e.start).join(' | '))
  assert.deepEqual(starts, [
    '? + ? + ? + ? = 86 | 3 × ? = 900 | 45 + 8', '−9 ? −4 | −12 ? −7 | −30 ? 10', '3 + 4 × 2² | 2 + 3 × 4² | 6 + 2 × 5',
    '50 + 0.10g | 2m + 3 | 2x − 5', '3(x + 4) + 2x | 4(x + 3) + x | −2(x − 4)', 'x + 7 = 15 | x − 9 = 4 | 6x = 42',
    '3x + 5 = 20 | 4x − 3 = 17 | x/3 + 2 = 8', '5x + 3 = 3x + 11 | 7x + 2 = 4x + 14 | 3(x + 2) = 21', '2 × ? + 5 = 21 | 45 + 15 × ? = 180 | B + A = 36',
  ])
  // The old worked examples' answers (curriculum `example` / `exAnswer`) are kept.
  for (const id of IDS) if (BASE[id].example) {
    const old = BASE[id].example.answer.en.match(/−?\d+(?:\.\d+)?/)[0], now = U0_2[id].examples[0].answer.en
    assert.ok(now.includes(old), `${id}: ${old} → ${now}`)
  }
})

/** Every string under `v`; prose ({en, es} under title/do/why/answer/caption/goal/hint) separately. */
function strings(v, out = [], prose = [], key = '') {
  if (typeof v === 'string') out.push(v)
  else if (Array.isArray(v)) v.forEach(x => strings(x, out, prose))
  else if (v && typeof v === 'object') {
    if (typeof v.en === 'string' && /^(title|do|why|answer|caption|goal|hint)$/.test(key)) prose.push(v.en, v.es)
    for (const [k, x] of Object.entries(v)) if (typeof x !== 'number') strings(x, out, prose, k)
  }
  return { out, prose }
}

test('writing: real maths symbols, and no word typeset as maths', () => {
  const { out, prose } = strings(U0_2)
  for (const s of out) assert.doesNotMatch(s, /(^|[\s(=])-\s?[\dx(]|\^|\*|sqrt/, s)
  for (const s of prose) for (const [, tex] of mathify(s).matchAll(/\\\((.*?)\\\)/g)) assert.doesNotMatch(tex.replace(/\\[a-z]+/g, ' '), /[a-zA-Z]{2,}/, s)
})

test('the checks catch planted mistakes', () => {
  const plant = {
    'one share': m => { m['0.1'].examples[0].steps[2].math = 'x = 22.5' },
    'distance across zero': m => { m['1.1'].examples[2].check.math = '−30 + 30 = 10' },
    'a product': m => { m['1.2'].examples[1].steps[1].math = '2 + 46' },
    'a substitution': m => { m['1.3'].examples[0].steps[1].math = '50 + 30' },
    'a double negative': m => { m['1.4'].examples[2].steps[1].math = '−2x − 8' },
    'a balance pan': m => { m['2.1'].examples[2].steps[0].scene.right = ['8'] },
    'a gathered side': m => { m['2.3'].examples[0].steps[0].math = '2x + 3 = 14' },
    'a bar block': m => { m['2.4'].examples[1].steps[2].scene.bars[0].parts[0].size = 16 },
    'the bar game total': m => { m['2.4'].interactive.params.total = 131 },
    'the balance game': m => { m['2.2'].interactive.params.left = ['3x', '6'] },
    'a machine box': m => { m['1.3'].figure.scene.nodes[1].value = '3' },
    'a hop label': m => { m['1.1'].examples[0].steps[1].scene.hops[0].label = '+4' },
  }
  for (const [what, f] of Object.entries(plant)) {
    const m = structuredClone(U0_2)
    f(m)
    assert.ok(problems(m).length > 0, `missed: ${what}`)
  }
})
