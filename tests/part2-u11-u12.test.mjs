// node --test tests/part2-u11-u12.test.mjs — units 11 and 12: ids and skills against the spec, every quiz answer
// re-derived from the question's own text, the games' numbers, and 200 seeded runs of every practice generator.
// The maths is recomputed here by evaluating the printed equations, never by reusing the content's own helpers.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { U11, P11 } = await import('../src/data/sat/part2/u11.ts')
const { U12, P12 } = await import('../src/data/sat/part2/u12.ts')
const { canType, parseNumber } = await import('../src/assessmentLogic.ts')

const lessons = Object.fromEntries([...U11.lessons, ...U12.lessons].map(l => [l.id, l]))
const close = (a, b) => Math.abs(a - b) < 1e-9

/* ---------- A tiny evaluator for the maths as printed: "2(x + 1)² − 3", "(7 ± √37)/6", "−5t² + 30t" ---------- */
function fn(expr) {
  let s = expr.replace(/−/g, '-').replace(/[·×]/g, '*').replace(/÷/g, '/').replace(/²/g, '^2')
  s = s.replace(/([0-9a-z)])\s*(?=[(a-z√])/gi, '$1*') // implicit products: 3x, x(, )(, 3√2
  s = s.replace(/[a-z]/gi, 'v').replace(/√\(/g, 'Math.sqrt(').replace(/√(\d+(?:\.\d+)?)/g, 'Math.sqrt($1)').replace(/\^/g, '**')
  s = s.replace(/(^|[(*/+-])(\s*)-/g, '$1$2(-1)*') // a unary minus: JS refuses -v**2
  return new Function('v', `return (${s})`)
}
const val = expr => fn(expr)(0)
/** ax² + bx + c read off any printed quadratic by sampling it (and checked to be one). */
function coeffs(f) {
  const c = f(0), b = (f(1) - f(-1)) / 2, a = (f(1) + f(-1)) / 2 - c
  for (const x of [2, -3, 5]) assert.ok(close(f(x), a * x * x + b * x + c), 'not a quadratic')
  return { a, b, c }
}
const side = eq => { const [l, r] = eq.split('='); const L = fn(l), R = fn(r); return v => L(v) - R(v) }
function realRoots({ a, b, c }) {
  if (a === 0) return [-c / b]
  const D = b * b - 4 * a * c
  if (D < -1e-12) return []
  if (Math.abs(D) < 1e-12) return [-b / (2 * a)]
  return [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((x, y) => x - y)
}
const solveEq = eq => realRoots(coeffs(side(eq)))
/** The numbers a choice claims: "x = 3 or x = −8", "x = ±7", "x = (7 ± √37)/6", "No real solution". */
function claimed(choice) {
  if (/no real/i.test(choice)) return []
  return choice.split(' or ').flatMap(p => {
    const rhs = p.replace(/^x = /, '')
    return rhs.includes('±') ? [val(rhs.replace('±', '+')), val(rhs.replace('±', '-'))] : [val(rhs)]
  }).sort((x, y) => x - y)
}
const sameSet = (xs, ys) => xs.length === ys.length && xs.every((x, i) => close(x, ys[i]))
const vertex = f => { const { a, b } = coeffs(f), h = -b / (2 * a); return [h, f(h)] }
const fmt = v => (v < 0 ? `−${-v}` : `${v}`)
const diffs = ys => ys.slice(1).map((y, i) => y - ys[i])
const constant = xs => xs.every(x => close(x, xs[0]))
function family(ys) {
  const found = []
  if (constant(diffs(ys))) found.push('Linear')
  if (!constant(diffs(ys)) && constant(diffs(diffs(ys)))) found.push('Quadratic')
  if (ys.every(y => y !== 0) && constant(ys.slice(1).map((y, i) => y / ys[i])) && !constant(diffs(ys))) found.push('Exponential')
  assert.equal(found.length, 1, `${ys} fits ${found.length} families`)
  return found[0]
}

test('lesson ids, skills, minutes and order match the spec', () => {
  const spec = [['11.1', 'quadratic-graphs', 14], ['11.2', 'vertex-form', 14], ['11.3', 'solve-by-factoring', 14], ['11.4', 'quadratic-optimization', 15],
    ['12.1', 'solve-square-roots', 12], ['12.2', 'completing-square', 16], ['12.3', 'quadratic-formula', 16], ['12.4', 'quadratic-methods', 14], ['12.5', 'choose-model', 15]]
  assert.deepEqual([...U11.lessons, ...U12.lessons].map(l => [l.id, l.skill, l.minutes]), spec)
  for (const l of U11.lessons) assert.equal(l.unitId, 'u11')
  for (const l of U12.lessons) assert.equal(l.unitId, 'u12')
  for (const l of Object.values(lessons)) {
    assert.ok(l.teach.length >= 3, `${l.id} teach`)
    assert.deepEqual(l.quiz.map(q => q.difficulty), [1, 2, 3, 3, 3], `${l.id} difficulties`)
    assert.ok(l.quiz.every(q => q.answer === 0 || q.answer < q.choices.length))
  }
  // Every lesson's spec says "Practice generator: Yes".
  assert.deepEqual(Object.keys(P11).sort(), spec.slice(0, 4).map(s => s[1]).sort())
  assert.deepEqual(Object.keys(P12).sort(), spec.slice(4).map(s => s[1]).sort())
  // The games use the modes BUILD-PLAN section 7 maps to each lesson.
  const modes = Object.fromEntries(Object.values(lessons).map(l => [l.id, `${l.interactive.kind}:${l.interactive.params.mode ?? ''}`]))
  assert.deepEqual(modes, { '11.1': 'graph:curve', '11.2': 'graph:curve', '11.3': 'graph:curve', '11.4': 'graph:trace', '12.1': 'steps:', '12.2': 'tiles:complete', '12.3': 'graph:discriminant', '12.4': 'steps:', '12.5': 'graph:fit' })
})

test('lesson text: no English words in the Spanish, and no Spanish words in the English', () => {
  for (const l of Object.values(lessons)) {
    const texts = [l.title, l.objective, ...l.teach, l.callout, l.interactive.goal, l.interactive.hint, ...l.quiz.flatMap(q => [q.prompt, ...q.choices, q.explanation])]
    // Quizzes are shuffled and unit tests sample single questions, so no prompt may lean on another one.
    for (const q of l.quiz) assert.ok(!/\b(same|previous|above|that ball)\b/i.test(q.prompt.en), `${q.id} depends on another question`)
    for (const t of texts) {
      assert.ok(!/\b(so|gives|the|and|or|is|then|of|to|with)\b/.test(t.es), `${l.id} English in: ${t.es}`)
      assert.ok(!/(^|\s)(así|que|entonces|entre|mayor|menor|da|es|o|con|el|la)(?=\s|$)/.test(t.en), `${l.id} Spanish in: ${t.en}`)
    }
  }
})

test('every "Solve …" question: the right choice is exactly the real roots, and no wrong choice is', () => {
  let count = 0
  for (const l of Object.values(lessons)) for (const q of l.quiz) {
    const m = q.prompt.en.match(/^Solve (.+?)(?: by completing the square| with the formula)?\.$/)
    if (!m) continue
    count++
    const roots = solveEq(m[1])
    q.choices.forEach((c, i) => assert.equal(sameSet(claimed(c.en), roots), i === q.answer, `${q.id} choice "${c.en}" against roots ${roots}`))
  }
  assert.equal(count, 15)
})

test('the other quiz answers, re-derived', () => {
  const right = id => { const q = Object.values(lessons).flatMap(l => l.quiz).find(x => x.id === id); return q.choices[q.answer].en }
  const all = id => Object.values(lessons).flatMap(l => l.quiz).find(x => x.id === id).choices.map(c => c.en)
  // 11.1
  assert.ok(coeffs(fn('−2x² + 3')).a < 0); assert.equal(right('q11.1-1'), 'Down, with a maximum')
  assert.equal(right('q11.1-2'), fmt(fn('x² + 5x − 7')(0)))
  assert.equal(right('q11.1-3'), `x = ${fmt(vertex(fn('x² + 8x + 1'))[0])}`)
  assert.equal(right('q11.1-4'), `x = ${(-1 + 5) / 2}`)
  const v5 = vertex(fn('x² − 2x − 3')); assert.equal(right('q11.1-5'), `(${fmt(v5[0])}, ${fmt(v5[1])})`)
  // 11.2: vertices from the expanded curve, not from reading h and k
  for (const [id, f] of [['q11.2-1', '(x − 4)² + 1'], ['q11.2-2', '(x + 2)² − 7']]) { const v = vertex(fn(f)); assert.equal(right(id), `(${fmt(v[0])}, ${fmt(v[1])})`) }
  for (const c of all('q11.2-3')) { const f = fn(c.replace('y = ', '')), v = vertex(f), ok = close(v[0], -5) && close(v[1], -3) && close(coeffs(f).a, 1); assert.equal(ok, c === right('q11.2-3'), c) }
  for (const c of all('q11.2-4')) assert.equal(Math.abs(coeffs(fn(c.replace('y = ', ''))).a) > 1, c === right('q11.2-4'), c)
  assert.equal(right('q11.2-5'), `${(-1 - -3) / (3 - 2) ** 2}`)
  // 11.3 rug: w(w + 4) = 45, the positive root
  assert.equal(right('q11.3-5'), `${Math.max(...solveEq('x(x + 4) = 45'))}`)
  // 11.4
  const ball = fn('−5t² + 30t'), top = vertex(ball)
  assert.equal(right('q11.4-2'), `${top[0]}`); assert.equal(right('q11.4-3'), `${top[1]}`)
  let best = 0; for (let w = 0; w <= 30; w += 0.25) best = Math.max(best, w * (30 - w)); assert.equal(right('q11.4-4'), `${best}`)
  assert.equal(right('q11.4-5'), `${vertex(fn('p(100 − 5p)'))[0]}`)
  // 12.2
  assert.equal(right('q12.2-1'), `${(10 / 2) ** 2}`)
  for (const [id, target] of [['q12.2-2', 'x² − 8x + 16'], ['q12.2-4', 'x² + 2x − 3']]) for (const c of all(id)) {
    const f = fn(c.replace('y = ', '')), g = fn(target)
    assert.equal([-2, 0, 1, 3, 7].every(x => close(f(x), g(x))), c === right(id), `${id} ${c}`)
  }
  // 12.3
  assert.equal(right('q12.3-1'), fmt(coeffs(fn('3x² − 5x + 2')).b))
  const D = e => { const { a, b, c } = coeffs(fn(e)); return b * b - 4 * a * c }
  assert.equal(right('q12.3-2'), `${D('x² + 6x + 9')}`)
  assert.equal(right('q12.3-3'), `${realRoots(coeffs(fn('2x² + x + 3'))).length}`)
  // 12.4: no x term → square roots; perfect-square D → factoring; 49 is a perfect square
  assert.equal(coeffs(fn('3x² − 27')).b, 0); assert.equal(right('q12.4-1'), 'Square roots')
  assert.ok(Number.isInteger(Math.sqrt(D('x² + 7x + 12')))); assert.equal(right('q12.4-2'), 'Factoring')
  assert.ok(Number.isInteger(Math.sqrt(49))); assert.equal(right('q12.4-3'), 'It factors')
  // 12.5: classify the printed values themselves
  for (const id of ['q12.5-1', 'q12.5-2', 'q12.5-3', 'q12.5-5']) {
    const q = lessons['12.5'].quiz.find(x => x.id === id), ys = q.prompt.en.match(/values (.+?) come/)[1].split(', ').map(Number)
    assert.equal(right(id), family(ys), id)
  }
  const car = [0, 1, 2, 3, 4].map(t => 10000 * 0.8 ** t)
  assert.equal(family(car), 'Exponential'); assert.ok(car[1] < car[0]); assert.equal(right('q12.5-4'), 'Exponential decay')
})

test('numbers claimed in the Learn text and the games', () => {
  // 11.1 teach: y = x² − 4x + 3 has axis 2, vertex (2, −1), zeros 1 and 3
  assert.deepEqual(vertex(fn('x² − 4x + 3')), [2, -1]); assert.deepEqual(solveEq('x² − 4x + 3 = 0'), [1, 3])
  // 11.2 teach: (x − 3)² + 2 = x² − 6x + 11
  assert.deepEqual(coeffs(fn('(x − 3)² + 2')), { a: 1, b: -6, c: 11 })
  // 11.3 teach
  assert.deepEqual(solveEq('x² + 3x = 10'), [-5, 2]); assert.deepEqual(solveEq('x² = 4x'), [0, 4])
  // 11.4 teach: ball top 21 m at t = 2; 40 m fence → 100 m² at w = 10; revenue 1000 at p = 10
  assert.deepEqual(vertex(fn('−5t² + 20t + 1')), [2, 21]); assert.deepEqual(vertex(fn('w(20 − w)')), [10, 100]); assert.deepEqual(vertex(fn('p(200 − 10p)')), [10, 1000])
  // 12.1 teach
  assert.deepEqual(solveEq('3x² − 12 = 0'), [-2, 2]); assert.deepEqual(solveEq('(x − 4)² = 9'), [1, 7]); assert.deepEqual(solveEq('x² = −4'), [])
  assert.ok(close(val('5√2'), Math.sqrt(50))); assert.equal(Math.round(Math.sqrt(50) * 100) / 100, 7.07); assert.equal(Math.round(Math.sqrt(10) * 100) / 100, 3.16)
  // 12.2 teach
  assert.deepEqual(solveEq('x² + 6x − 7 = 0'), [-7, 1]); assert.deepEqual(vertex(fn('x² + 6x + 5')), [-3, -4])
  // 12.3 teach: 2x² + 3x − 2 = 0 has D = 25 and roots −2, 1/2
  assert.deepEqual(solveEq('2x² + 3x − 2 = 0'), [-2, 0.5])
  // 12.4 teach: the mixed set
  assert.deepEqual(solveEq('5x² = 80'), [-4, 4]); assert.deepEqual(solveEq('x² + x − 20 = 0'), [-5, 4])
  assert.ok(sameSet(solveEq('x² + 10x + 7 = 0'), claimed('x = −5 ± 3√2'))); assert.ok(sameSet(solveEq('3x² − 7x + 1 = 0'), claimed('x = (7 ± √37)/6')))
  // 12.5 teach and quiz-free claims
  assert.equal(family([1, 4, 9, 16]), 'Quadratic'); assert.equal(family([3, 6, 12, 24]), 'Exponential')

  const p = id => lessons[id].interactive.params
  const curve = f => ({ quad: x => f.a * x * x + f.b * x + f.c, vertex: x => f.a * (x - f.h) ** 2 + f.k, factored: x => f.a * (x - f.p) * (x - f.q) })[f.type]
  // 11.1 goal: opens down, vertex (1, 4), zeros −1 and 3, y-intercept 3
  const t1 = curve(p('11.1').target); assert.deepEqual(vertex(t1), [1, 4]); assert.deepEqual(realRoots(coeffs(t1)), [-1, 3]); assert.equal(t1(0), 3)
  // 11.2 goal: the target is y = −2(x + 1)² + 5
  const t2 = curve(p('11.2').target), g2 = fn('−2(x + 1)² + 5'); assert.ok([-3, 0, 2].every(x => close(t2(x), g2(x))))
  // 11.3 goal: the target's zeros solve x² − 2x = 3, and the curve is y = x² − 2x − 3
  const t3 = curve(p('11.3').target); assert.deepEqual(realRoots(coeffs(t3)), solveEq('x² − 2x = 3')); assert.deepEqual(coeffs(t3), { a: 1, b: -2, c: -3 })
  assert.notDeepEqual(realRoots(coeffs(curve(p('11.3').start))), [-1, 3])
  // 11.4: the curve is A = w(20 − w), largest at w = 10
  const t4 = curve(p('11.4').f); assert.deepEqual(vertex(t4), [10, 100]); assert.equal(p('11.4').ask, 'max')
  // 12.3 hint: start D = 12; c = 4 makes D = 0
  const s3 = p('12.3').start; assert.equal(s3.b ** 2 - 4 * s3.a * s3.c, 12); assert.equal(s3.b ** 2 - 4 * s3.a * 4, 0)
  // 12.5: the points lie on y = x² + 2x + 2, whose second differences are 2
  for (const [x, y] of p('12.5').points) assert.equal(y, x * x + 2 * x + 2)
  assert.equal(family(p('12.5').points.map(([, y]) => y)), 'Quadratic')
})

/* ---------- Worked examples: every line re-checked by putting the answers back in ---------- */
/** Evaluates printed maths with named values: "a(3 − 2)² − 3", "f(−1)", "500(1.04)ˣ", "−(−6)/2". */
function ev(expr, env) {
  let s = expr.replace(/−/g, '-').replace(/[·×]/g, '*').replace(/÷/g, '/').replace(/²/g, '^2').replace(/ˣ/g, '^x')
  s = s.replace(/([0-9a-zA-Z)])\s*(?=[(a-zA-Z√])/g, (m, c, at) => (typeof env[c] === 'function' && s[at + m.length] === '(' ? c : c + '*'))
  s = s.replace(/[a-zA-Z]/g, c => `E.${c}`).replace(/√\(/g, 'Math.sqrt(').replace(/√(\d+(?:\.\d+)?|E\.\w)/g, 'Math.sqrt($1)').replace(/\^/g, '**')
  s = s.replace(/(^|[(*/+-])(\s*)-/g, '$1$2(-1)*')
  return new Function('E', `return (${s})`)(env)
}
const REL = /\s(=|≈|<|>|≤|≥)\s/
const cmp = (a, r, b) => Number.isFinite(a) && Number.isFinite(b) && ({ '=': Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)), '≈': Math.abs(a - b) <= 0.01 * Math.max(1, Math.abs(a), Math.abs(b)), '<': a < b, '>': a > b, '≤': a <= b + 1e-12, '≥': a >= b - 1e-12 })[r]
/** One equation, chain or inequality: true/false in env, or null for a piece with no relation (a list of numbers). */
function rel(piece, env) {
  const parts = piece.split(REL)
  if (parts.length < 3) return null
  const vals = parts.filter((_, i) => i % 2 === 0).map(p => ev(p, env))
  return parts.filter((_, i) => i % 2).every((r, i) => cmp(vals[i], r, vals[i + 1]))
}
/** Top-level ", " pieces: "a = 1, b = −4, c = 1" is three, "(3, −4)" is one. */
function pieces(s) {
  const out = []; let depth = 0, at = 0
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') depth++; else if (s[i] === ')') depth--
    else if (s[i] === ',' && s[i + 1] === ' ' && depth === 0) { out.push(s.slice(at, i)); at = i + 2 }
  }
  return [...out, s.slice(at)]
}
/** The ways a line can be read: each branch of a split, each sign of a ±. */
const options = line => line.split(' | ').flatMap(b => (b.includes('±') ? [b.replace(/±/g, '+'), b.replace(/±/g, '−')] : [b]))
const holds = (opt, env) => pieces(opt).every(p => rel(p, env) !== false) && pieces(opt).some(p => rel(p, env) !== null)
// 12.5's lists: "y = 2, 5, 10", then its differences "Δy = 3, 5" and "Δ²y = 2".
const LIST = /^(?:y|Δy|Δ²y) = /
const isList = line => LIST.test(line) && pieces(line.replace(LIST, '')).every(p => /^−?\d+(\.\d+)?$/.test(p))
const nums = line => pieces(line.replace(LIST, '')).map(p => Number(p.replace('−', '-')))

const sqrt = Math.sqrt
const xs = (...v) => v.map(x => ({ x }))
const on = (f, vals, extra = {}) => vals.map(x => ({ x, y: f(x), ...extra }))
const abc = (a, b, c, more = {}) => ({ a, b, c, D: b * b - 4 * a * c, ...more })
const both = (vals, extra) => vals.map(x => ({ x, ...extra }))
/**
 * What each example is about. mode 'roots': every line holds for every answer (a split line: each answer fits a branch and
 * each branch an answer). mode 'some': each reading of a line holds for one of the listed points. `solve` names the
 * unknown whose values must be exactly the real roots of the start line. `from: [k, envs]` narrows the answers from step k on
 * (a root rejected by the situation). `all` lists steps that hold at every point even in mode 'some' (a curve's other form).
 * `skipStart` for a start that is a list or has no real solution.
 */
const SPECS = {
  '11.1#1': { mode: 'some', all: [2], envs: [{ x: 3, y: -4 }, { x: 1, y: 0 }, { x: 5, y: 0 }] },
  '11.1#2': { mode: 'some', envs: [{ f: x => x * x + 2 * x - 3, x: -1 }] },
  '11.1#3': { mode: 'some', envs: [{ x: 0, y: 4 }, { x: 2, y: 0 }, { x: -2, y: 0 }].map(e => abc(-1, 0, 4, e)) },
  '11.2#1': { mode: 'roots', envs: [{ x: -1, y: 5, a: -2, h: -1, k: 5 }] },
  '11.2#2': { mode: 'roots', envs: [{ x: 3, y: -1, a: 2 }] },
  '11.2#3': { mode: 'roots', envs: on(x => (x + 2) ** 2 - 1, [-3, 0, 1, 2]) },
  '11.3#1': { mode: 'roots', solve: 'x', envs: xs(4, -3) },
  '11.3#2': { mode: 'roots', solve: 'x', envs: xs(-0.5, -3) },
  '11.3#3': { mode: 'roots', solve: 'w', envs: [{ w: 5 }, { w: -8 }], from: [4, [{ w: 5 }]] },
  '11.4#1': { mode: 'roots', envs: [{ t: 2, h: 21 }] },
  '11.4#2': { mode: 'roots', envs: [{ w: 10, l: 10, A: 100 }] },
  '11.4#3': { mode: 'some', envs: [{ p: 10, R: 1000 }, { p: 0, R: 0 }, { p: 20, R: 0 }] },
  '12.1#1': { mode: 'roots', solve: 'x', envs: xs(2, -4) },
  '12.1#2': { mode: 'roots', solve: 'x', envs: xs(sqrt(7), -sqrt(7)) },
  '12.1#3': { mode: 'roots', envs: [{ t: 4, d: 80 }, { t: -4, d: 80 }], from: [3, [{ t: 4, d: 80 }]] },
  '12.2#1': { mode: 'roots', solve: 'x', envs: xs(1, -7) },
  '12.2#2': { mode: 'roots', envs: on(x => x * x - 8 * x + 10, [0, 1, 4, 6]) },
  '12.2#3': { mode: 'roots', solve: 'x', envs: xs(2 + sqrt(5), 2 - sqrt(5)) },
  '12.3#1': { mode: 'roots', solve: 'x', envs: both([2 + sqrt(3), 2 - sqrt(3)], abc(1, -4, 1)) },
  '12.3#2': { mode: 'roots', solve: 'x', envs: both([0.5, -2], abc(2, 3, -2)) },
  '12.3#3': { mode: 'roots', skipStart: true, envs: both([-3, -1, 0, 2], abc(1, 2, 5)) },
  '12.4#1': { mode: 'roots', solve: 'x', envs: both([-5 + 3 * sqrt(2), -5 - 3 * sqrt(2)], abc(1, 10, 7)) },
  '12.4#2': { mode: 'roots', solve: 'x', envs: both([(7 + sqrt(37)) / 6, (7 - sqrt(37)) / 6], abc(3, -7, 1)) },
  '12.4#3': { mode: 'roots', solve: 'x', envs: both([-5, 4], abc(1, 1, -20)) },
  '12.4 game#1': { mode: 'roots', solve: 'x', envs: xs(5, -5) },
  '12.4 game#2': { mode: 'roots', solve: 'x', envs: both([5, -2], abc(1, -3, -10)) },
  '12.4 game#3': { mode: 'roots', solve: 'x', envs: both([3 + sqrt(5), 3 - sqrt(5)], abc(1, -6, 4)) },
  '12.4 game#4': { mode: 'roots', solve: 'x', envs: both([(-5 + sqrt(33)) / 4, (-5 - sqrt(33)) / 4], abc(2, 5, -1)) },
  '12.5#1': { mode: 'roots', skipStart: true, envs: on(x => x * x + 2 * x + 2, [0, 1, 2, 3, 4]) },
  '12.5#2': { mode: 'roots', skipStart: true, envs: [{ x: 0, y: 500 }, { x: 1, y: 520 }, { x: 2, y: 540.8 }] },
  '12.5#3': { mode: 'roots', skipStart: true, envs: on(x => 2 * x + 3, [0, 1, 2, 3]) },
}
const examplesById = () => [
  ...[...U11.lessons, ...U12.lessons].flatMap(l => l.examples.map((ex, i) => [`${l.id}#${i + 1}`, ex])),
  ...lessons['12.4'].interactive.params.examples.map((ex, i) => [`12.4 game#${i + 1}`, ex]),
]
/** Problems with one example's maths, as strings. */
function exampleMaths(key, ex) {
  const spec = SPECS[key], out = []
  if (!spec) return [`${key}: no spec`]
  const check = (line, envs, mode, what) => {
    if (isList(line)) return
    const opts = options(line)
    const bad = opts.length === 1 && mode === 'roots'
      ? envs.filter(e => !holds(opts[0], e)).map(e => JSON.stringify(e, (k, v) => (typeof v === 'function' ? 'f' : v)))
      : [...opts.filter(o => !envs.some(e => holds(o, e))), ...(mode === 'roots' ? envs.filter(e => !opts.some(o => holds(o, e))).map(e => JSON.stringify(e)) : [])]
    if (bad.length) out.push(`${key} ${what} "${line}" fails: ${bad.join('; ')}`)
  }
  if (spec.solve) {
    const roots = solveEq(ex.start), got = spec.envs.map(e => e[spec.solve]).sort((a, b) => a - b)
    if (!sameSet(got, roots)) out.push(`${key}: the answers ${got} are not the roots ${roots} of ${ex.start}`)
  }
  if (!spec.skipStart) check(ex.start, spec.envs, spec.mode === 'some' ? 'roots' : spec.mode, 'start') // a start line holds at every listed point
  let prevList = isList(ex.start) ? nums(ex.start) : null
  ex.steps.forEach((st, i) => {
    const envs = spec.from && i >= spec.from[0] ? spec.from[1] : spec.envs
    if (isList(st.math)) {
      if (!prevList || !sameSet(nums(st.math).map(v => Math.round(v * 1e6)), diffs(prevList).map(v => Math.round(v * 1e6)))) out.push(`${key} step ${i + 1}: "${st.math}" are not the differences of ${prevList}`)
      prevList = nums(st.math)
    } else check(st.math, envs, spec.all?.includes(i) ? 'roots' : spec.mode, `step ${i + 1}`)
  })
  check(ex.check.math, spec.from ? spec.from[1] : spec.envs, spec.mode, 'check')
  return out
}

test('worked examples: every line and check row holds when the answers are put back', () => {
  const all = examplesById()
  assert.equal(all.length, 31, '27 lesson examples and the 4 rounds of the 12.4 game')
  assert.deepEqual(all.flatMap(([k, ex]) => exampleMaths(k, ex)), [])
  assert.equal(lessons['12.1'].interactive.params.example, lessons['12.1'].examples[0], '12.1 plays its main example')
})

test('the checker catches a wrong line', () => {
  const ex = structuredClone(lessons['12.1'].examples[0])
  ex.steps[3].math = 'x = 2 | x = −2'
  assert.match(exampleMaths('12.1#1', ex).join(), /fails/)
  ex.steps[3].math = 'x = 2'
  assert.match(exampleMaths('12.1#1', ex).join(), /fails/)
  assert.match(exampleMaths('12.5#1', { ...lessons['12.5'].examples[0], steps: [{ math: 'Δy = 3, 5, 7, 8' }], check: { math: '1 = 1' } }).join(), /not the differences/)
})

test('12.4: each example and game round opens with the method the decision chart picks', () => {
  const METHOD = ['square roots', 'factoring', 'completing the square', 'the formula']
  const chart = ({ a, b, c }) => (b === 0 ? 0 : Number.isInteger(sqrt(b * b - 4 * a * c)) ? 1 : a === 1 && b % 2 === 0 ? 2 : 3)
  const rounds = [...lessons['12.4'].examples, ...lessons['12.4'].interactive.params.examples]
  for (const ex of rounds) {
    const first = ex.steps[0], k = chart(coeffs(side(ex.start)))
    assert.ok(first.do.en.toLowerCase().includes(`choose ${METHOD[k]}`), `${ex.start}: "${first.do.en}" should choose ${METHOD[k]}`)
    assert.equal(first.scene.focus, k, `${ex.start}: the chart lights its method`)
    assert.equal(first.alts.length, 2)
    for (const a of first.alts) assert.match(a.do.en, /^Choose /)
  }
  assert.deepEqual(lessons['12.4'].interactive.params.examples.map(ex => chart(coeffs(side(ex.start)))), [0, 1, 2, 3], 'the game has one round per method')
})

test('pictures: plotted points sit on a drawn curve, labels match, and traces are on the graph', () => {
  const at = (f, x) => ({ line: f.m * x + f.b, quad: f.a * x * x + f.b * x + f.c, vertex: f.a * (x - f.h) ** 2 + f.k, factored: f.a * (x - f.p) * (x - f.q), exp: f.a * f.b ** x })[f.type]
  const scenes = [...U11.lessons, ...U12.lessons].flatMap(l => [
    [`${l.id} figure`, l.figure.scene],
    ...l.examples.flatMap((ex, i) => [[`${l.id}#${i + 1}`, ex.scene], ...ex.steps.map((st, j) => [`${l.id}#${i + 1} step ${j + 1}`, st.scene])]),
  ]).filter(([, s]) => s?.kind === 'plane')
  const problems = []
  for (const [where, s] of scenes) {
    const [y0, y1] = s.y ?? [-6, 6], [x0, x1] = s.x ?? [-6, 6], tol = (y1 - y0) * 0.02
    for (const p of s.points ?? []) {
      if (s.fns?.some(g => !g.ghost) && !s.fns.some(g => Math.abs(at(g.f, p.x) - p.y) <= tol)) problems.push(`${where}: (${p.x}, ${p.y}) is on no curve`)
      const m = typeof p.label === 'string' && /^\((−?[\d.]+), (−?[\d.]+)\)$/.exec(p.label)
      if (m && (Number(m[1].replace('−', '-')) !== p.x || Number(m[2].replace('−', '-')) !== p.y)) problems.push(`${where}: label ${p.label} at (${p.x}, ${p.y})`)
    }
    if (s.trace && !(s.trace.x >= x0 && s.trace.x <= x1 && at(s.trace.f, s.trace.x) >= y0 && at(s.trace.f, s.trace.x) <= y1)) problems.push(`${where}: trace off the window`)
  }
  assert.deepEqual(problems, [])
  assert.ok(scenes.length > 40, `${scenes.length} plane pictures checked`)
})

test('12.5 fit: the RMS tolerance accepts the quadratic and rejects the best line and the best exponential', t => {
  const { points, tolerance } = lessons['12.5'].interactive.params
  const rms = f => sqrt(points.reduce((s, [x, y]) => s + (f(x) - y) ** 2, 0) / points.length)
  // best line: least squares
  const n = points.length, mx = points.reduce((s, [x]) => s + x, 0) / n, my = points.reduce((s, [, y]) => s + y, 0) / n
  const m = points.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0) / points.reduce((s, [x]) => s + (x - mx) ** 2, 0)
  const line = rms(x => m * x + my - m * mx)
  // best exponential a·bˣ: a fine grid search (no closed form for least squares on the raw values)
  let exp = Infinity
  for (let a = 0.5; a <= 8; a += 0.01) for (let b = 1.01; b <= 3; b += 0.002) exp = Math.min(exp, rms(x => a * b ** x))
  const quad = rms(x => x * x + 2 * x + 2)
  t.diagnostic(`RMS of the best fits: line ${line.toFixed(3)}, exponential ${exp.toFixed(3)}, quadratic ${quad.toFixed(3)}; tolerance ${tolerance}`)
  assert.ok(Math.abs(line - 1.673) < 0.001 && Math.abs(exp - 0.918) < 0.002, `line ${line}, exp ${exp}`)
  assert.ok(quad <= tolerance && line > tolerance && exp > tolerance)
  assert.ok(exp - tolerance > 0.3, 'room between the closest wrong family and the tolerance')
  assert.deepEqual([lessons['12.5'].interactive.params.x, lessons['12.5'].interactive.params.y], [[-1, 5], [0, 30]])
  assert.deepEqual([lessons['11.4'].interactive.params.x, lessons['11.4'].interactive.params.y], [[0, 20], [0, 110]])
})

/* ---------- Practice generators: 200 seeded runs each, every answer re-derived from the printed question ---------- */
function mulberry(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
const pickRoot = (roots, which) => { assert.equal(roots.length, 2, 'two distinct roots'); return which === 'larger' || which === 'positive' ? roots[1] : roots[0] }

/** What the answer must be, worked out from the question as printed. */
function expected(p) {
  let m
  if ((m = p.match(/^Find the axis of symmetry of y = (.+)\.$/))) return vertex(fn(m[1]))[0]
  if ((m = p.match(/^Find the y-coordinate of the vertex of y = (.+)\.$/))) return vertex(fn(m[1]))[1]
  if ((m = p.match(/^What is the ([xy])-coordinate of the vertex of y = (.+)\?$/))) return vertex(fn(m[2]))[m[1] === 'x' ? 0 : 1]
  if ((m = p.match(/^Solve (.+?)(?: by completing the square| with the formula)?\. Give the (larger|smaller|positive) solution\.$/))) return pickRoot(solveEq(m[1]), m[2])
  if ((m = p.match(/is h = (.+) metres high after t seconds\. After how many/))) return vertex(fn(m[1]))[0]
  if ((m = p.match(/is h = (.+) metres high after t seconds\. What is its greatest height/))) return vertex(fn(m[1]))[1]
  if ((m = p.match(/^You have (\d+) m of fence/))) { const P = +m[1]; let best = 0; for (let w = 0; w <= P / 2; w += 0.5) best = Math.max(best, w * (P / 2 - w)); return best }
  if ((m = p.match(/revenue is R = (.+)\. What price/))) return vertex(fn(m[1]))[0]
  if ((m = p.match(/falls d = 5t² metres in t seconds\. How many seconds does it take to fall (\d+) m\?$/))) return pickRoot(solveEq(`5t² = ${m[1]}`), 'positive')
  if ((m = p.match(/^What number must you add to (.+) to make a perfect square\?$/))) { const { b } = coeffs(fn(m[1])); return b * b / 4 }
  if ((m = p.match(/^Complete the square to write (.+) as \(x \+ p\)² \+ q\. What is q\?$/))) return vertex(fn(m[1]))[1]
  if ((m = p.match(/^Find the discriminant of (.+) = 0\.$/))) { const { a, b, c } = coeffs(fn(m[1])); return b * b - 4 * a * c }
  if ((m = p.match(/^How many real solutions does (.+) have\?$/))) return solveEq(m[1]).length
  if ((m = p.match(/the values of y are (.+)\. Is the pattern/))) {
    const ys = m[1].split(', ').map(s => Number(s.replace('−', '-'))), fam = family(ys)
    if (fam === 'Linear') return ys[3] + diffs(ys)[2]
    if (fam === 'Quadratic') return ys[3] + diffs(ys)[2] + diffs(diffs(ys))[1]
    return ys[3] * (ys[3] / ys[2])
  }
  throw new Error(`no checker for: ${p}`)
}

for (const [skill, gen] of Object.entries({ ...P11, ...P12 })) {
  test(`practice ${skill}: 200 seeded questions, all typeable and right`, () => {
    const rand = mulberry(skill.length * 7919)
    for (let i = 0; i < 200; i++) {
      const q = gen(rand), ans = q.choices[q.answer]
      const text = [q.prompt.en, q.prompt.es, q.explanation.en, q.explanation.es, ans.en, ans.es].join(' ')
      assert.equal(q.skill, skill)
      assert.ok(!/NaN|undefined|Infinity|\+ −|− −|\+ \+|(?<![\d.])1x|\(\)/.test(text), `odd text: ${text}`)
      assert.ok(canType(q), `not typeable: ${q.prompt.en} → ${ans.en}`)
      assert.notEqual(q.prompt.en, q.prompt.es)
      // No English words in the Spanish, and no Spanish words in the English.
      const es = `${q.prompt.es} ${q.explanation.es}`, en = `${q.prompt.en} ${q.explanation.en}`
      assert.ok(!/\b(so|gives|the|and|or|is|then|of|to)\b/.test(es), `English in: ${es}`)
      assert.ok(!/(^|\s)(así|que|entonces|entre|mayor|menor|da|es|o)(?=\s|$)/.test(en), `Spanish in: ${en}`)
      const want = expected(q.prompt.en)
      assert.ok(close(parseNumber(ans.en), want), `${q.prompt.en} → ${ans.en}, but it is ${want}`)
      assert.ok(q.explanation.en.includes(ans.en.replace(/^x = /, '')) && q.explanation.es.includes(ans.es.replace(/^x = /, '')), `explanation lacks the answer: ${q.explanation.en}`)
    }
  })
}
