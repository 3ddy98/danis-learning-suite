// node --test tests/part2-u11-u12.test.mjs — units 11 and 12: ids and skills against the spec, every quiz answer
// re-derived from the question's own text, the games' numbers, and 200 seeded runs of every practice generator.
// The maths is recomputed here by evaluating the printed equations, never by reusing the content's own helpers.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { U11, P11 } = await import('../src/data/part2/u11.ts')
const { U12, P12 } = await import('../src/data/part2/u12.ts')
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
    assert.equal(l.teach.length, 2, `${l.id} teach`)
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

test('the Expression Lab placeholders: every line holds for the answers, and the last line is the answer', () => {
  /** A line holds at x if some branch holds for some choice of ±. */
  const holds = (line, x) => line.split(' | ').some(br => ['+', '-'].some(sg => { const [l, r] = br.replace(/±/g, sg).split('='); return close(fn(l)(x), fn(r)(x)) }))
  for (const id of ['12.1', '12.4']) {
    const ex = lessons[id].interactive.params.example, roots = solveEq(ex.start)
    assert.equal(roots.length, 2)
    for (const st of ex.steps) for (const x of roots) assert.ok(holds(st.math, x), `${id}: "${st.math}" fails at ${x}`)
    for (const x of roots) assert.ok(holds(ex.check.math, x), `${id} check`)
    const last = ex.steps.at(-1).math.split(' | ').flatMap(claimed).sort((a, b) => a - b)
    assert.ok(sameSet(last, roots), `${id} answer`)
    for (const st of ex.steps) if (st.focus) assert.ok(st.parts === undefined || st.parts.includes(st.focus))
  }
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
