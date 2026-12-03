// node --test tests/part2-u9-u10.test.mjs — Units 9 and 10: every quiz answer and practice answer re-derived from the
// text the learner sees, by an evaluator that shares no code with the lessons.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { U9, P9 } = await import('../src/data/part2/u9.ts')
const { U10, P10 } = await import('../src/data/part2/u10.ts')
const { canType, parseNumber } = await import('../src/assessmentLogic.ts')
const { mathify } = await import('../src/mathify.ts')

const seeded = seed => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296 }
const lessons = [...U9.lessons, ...U10.lessons]
const lesson = id => lessons.find(l => l.id === id)

/* ---------- Maths as written (−, ×, ·, ÷, ², ⁻³, ˣ, ⁿ, √50, √(…), 2x, (x + 1)(x − 2)) to a number ---------- */
const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', 'ˣ': 'x', 'ⁿ': 'n', 'ᵗ': 't' }
function js(s) {
  let t = s.replace(/\$/g, '').replace(/(\d),(?=\d{3})/g, '$1').replace(/−/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/')
  t = t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻ˣⁿᵗ]+/g, m => `^(${[...m].map(c => SUP[c]).join('')})`)
  t = t.replace(/√\(/g, '§(').replace(/√(\d+(?:\.\d+)?)/g, '§($1)')
  t = t.replace(/([\d.a-z)])\s*(?=[a-z(§])/g, '$1*') // implicit products: 2x, 3(, x(, )(, k√2
  return t.replace(/\^/g, '**').replace(/§/g, 'Math.sqrt')
}
const ev = (s, vars = {}) => new Function(...Object.keys(vars), `return (${js(s)})`)(...Object.values(vars))
const close = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b))
const XS = [-2.5, -1, 0.5, 1.5, 2, 3.7, 5]
/** Two sides agree: for every sample x when x appears, else as numbers. */
const same = (l, r, vars = {}) => (/x/.test(l + r) ? XS : [0]).every(x => close(ev(l, { ...vars, x }), ev(r, { ...vars, x })))
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a))
const squarefree = m => { for (let d = 2; d * d <= m; d++) if (m % (d * d) === 0) return false; return true }
/** Coefficients [c2, c1, c0] of a polynomial of degree ≤ 2 in x. */
const coeffs = s => { const f = x => ev(s, { x }), c0 = f(0), c1 = (f(1) - f(-1)) / 2; return [(f(1) + f(-1)) / 2 - c0, c1, c0].map(v => Math.round(v * 1e9) / 1e9) }
const reducible = s => { const [a, b, c] = coeffs(s), d = b * b - 4 * a * c; return a !== 0 && d >= 0 && Number.isInteger(Math.sqrt(d)) }
/** Completely factored: no bracket keeps a common factor or a quadratic that splits. */
const complete = s => [...s.matchAll(/\(([^()]+)\)/g)].every(([, g]) => coeffs(g).filter(Boolean).reduce(gcd) === 1 && !reducible(g))
const list = s => s.split(', ').map(Number)
const ratios = v => v.slice(1).map((y, i) => y / v[i])

/** Exactly the marked choice passes `ok`. */
function only(q, ok) {
  const hits = q.choices.map((c, i) => (ok(c.en) ? i : -1)).filter(i => i >= 0)
  assert.deepEqual(hits, [q.answer], `${q.id} "${q.prompt.en}": passing choices ${hits.map(i => q.choices[i].en)}`)
}
const value = target => c => close(ev(c), target)
const poly = expr => c => same(c, expr)
const asked = q => q.prompt.en.replace(/^(Expand|Factor|Simplify|Multiply:)( completely:)? |\.$/g, '')

test('lessons match the spec: ids, units, skills, minutes, titles and games', () => {
  const spec = [
    ['9.1', 'u9', 'zero-negative-exponents', 14, 'Zero & Negative Exponents, Scientific Notation', 'Exponentes cero y negativos; notación científica', 'machine', 'power'],
    ['9.2', 'u9', 'radicals', 14, 'Square Roots & Radicals', 'Raíces cuadradas y radicales', 'tiles', 'square'],
    ['9.3', 'u9', 'exponential-functions', 15, 'Exponential Growth & Decay', 'Crecimiento y decaimiento exponencial', 'graph', 'curve'],
    ['9.4', 'u9', 'linear-vs-exponential', 14, 'Geometric Sequences: Linear vs Exponential', 'Sucesiones geométricas: lineal frente a exponencial', 'machine', 'sequence'],
    ['10.1', 'u10', 'special-products', 12, 'Special Products', 'Productos notables', 'tiles', 'area'],
    ['10.2', 'u10', 'factor-ax2', 16, 'Factoring ax² + bx + c', 'Factorizar ax² + bx + c', 'tiles', 'area'],
    ['10.3', 'u10', 'factor-special', 14, 'Difference of Squares & Perfect-Square Trinomials', 'Diferencia de cuadrados y trinomios cuadrados perfectos', 'tiles', 'difference'],
    ['10.4', 'u10', 'factor-strategy', 15, 'Factoring Completely: a Strategy', 'Factorizar por completo: una estrategia', 'steps', undefined],
  ]
  assert.deepEqual(lessons.map(l => [l.id, l.unitId, l.skill, l.minutes, l.title.en, l.title.es, l.interactive.kind, l.interactive.params.mode]), spec)
  for (const l of lessons) {
    assert.equal(l.teach.length, 2, `${l.id} teach is two paragraphs`)
    assert.deepEqual(l.quiz.map(q => q.difficulty), [1, 2, 3, 3, 3], l.id)
    assert.ok(!l.examples && !l.figure, `${l.id}: examples and figure are phase 2`)
  }
})

test('writing: real maths symbols, and typed answers without thousands separators', () => {
  const texts = lessons.flatMap(l => [l.title, l.objective, ...l.teach, l.callout, l.interactive.goal, l.interactive.hint,
    ...l.quiz.flatMap(q => [q.prompt, q.explanation, ...q.choices])]).flatMap(t => [t.en, t.es])
  for (const s of texts) {
    assert.doesNotMatch(s, /(^|[\s(=])-\s?[\dx(]|\^|\*|sqrt|\bu\d/, s)
    // No word typeset as maths ("10th" would read as 10·t·h); 2ab, ax, bx and √(xy) are products.
    for (const [, tex] of mathify(s).matchAll(/\\\((.*?)\\\)/g)) assert.doesNotMatch(tex.replace(/\\[a-z]+|2ab|ax|bx|xy/g, ' '), /[a-zA-Z]{2,}/, s)
  }
  for (const q of lessons.flatMap(l => l.quiz)) {
    if (parseNumber(q.choices[q.answer].en) !== null) assert.doesNotMatch(q.choices[q.answer].en, /\d,\d/, `${q.id} typed answer`)
    if (canType(q)) assert.ok(q.explanation.en.includes(q.choices[q.answer].en) && q.explanation.es.includes(q.choices[q.answer].es), `${q.id} explanation reaches the answer`)
  }
})

test('9.1 zero and negative exponents, scientific notation', () => {
  const [q1, q2, q3, q4, q5] = lesson('9.1').quiz
  for (const q of [q1, q2]) only(q, value(ev(q.prompt.en.match(/^What is (.+)\?$/)[1])))
  assert.equal(ev('7⁰'), 1); assert.ok(close(ev('3⁻²'), 1 / 9))
  only(q3, poly(asked(q3)))
  // 35 × 10⁻⁴ has the right value but is not scientific notation
  only(q4, c => close(ev(c), 0.0035) && Number(c.split(' × ')[0]) >= 1 && Number(c.split(' × ')[0]) < 10)
  only(q5, value(ev(asked(q5))))
  assert.ok(close(ev(asked(q5)), 6e7))
  assert.deepEqual(lesson('9.1').interactive.params, { mode: 'power', base: 2, from: 3, to: -2 })
})

test('9.2 square roots and radicals', () => {
  const [q1, q2, q3, q4, q5] = lesson('9.2').quiz
  only(q1, value(9)); assert.equal(ev('√81'), 9)
  only(q2, c => { const [a, b] = c.match(/\d+/g).map(Number); return b === a + 1 && a * a < 40 && 40 < b * b })
  // 2√12 equals √48 but is not simplified
  only(q3, c => close(ev(c), Math.sqrt(48)) && squarefree(Number(c.split('√')[1])))
  only(q4, value(ev(asked(q4))))
  only(q5, value(ev(q5.prompt.en.match(/^What is (.+)\?$/)[1])))
  assert.equal(ev('√(36 + 64)'), 10)
  assert.ok(Math.sqrt(20) > 4 && Math.sqrt(20) < 5 && lesson('9.2').interactive.params.n === 20)
})

test('9.3 exponential growth and decay', () => {
  const [q1, q2, q3, q4, q5] = lesson('9.3').quiz
  only(q1, value(ev(q1.prompt.en.match(/y = (.+?),/)[1], { x: 0 })))
  only(q2, value(1 + Number(q2.prompt.en.match(/(\d+)%/)[1]) / 100))
  const xs = list(q3.prompt.en.match(/x = ([\d, ]+)\./)[1]), ys = list(q3.prompt.en.match(/y = ([\d, ]+) for/)[1])
  only(q3, c => xs.every((x, i) => close(ev(c.split('=')[1], { x }), ys[i])))
  const [a4, t4] = q4.prompt.en.match(/\d+/g).map(Number)
  only(q4, value(a4 * 2 ** t4))
  const [a5, p5, t5] = q5.prompt.en.match(/\d+/g).map(Number)
  only(q5, value(a5 * (1 - p5 / 100) ** t5))
  assert.equal(a5 * (1 - p5 / 100) ** t5, 225)
  const { target } = lesson('9.3').interactive.params
  assert.deepEqual([0, 1, 2, 3].map(x => target.a * target.b ** x), [2, 3, 4.5, 6.75])
})

test('9.4 geometric sequences, linear vs exponential', () => {
  const [q1, q2, q3, q4, q5] = lesson('9.4').quiz
  const s1 = list(q1.prompt.en.match(/of (.+), …/)[1]), s2 = list(q2.prompt.en.match(/of (.+), …/)[1])
  assert.ok(new Set(ratios(s1)).size === 1 && new Set(ratios(s2)).size === 1)
  only(q1, value(s1[1] / s1[0]))
  only(q2, value(s2.at(-1) * (s2[1] / s2[0])))
  const [a1, r] = q3.prompt.en.match(/\d+/g).map(Number), k = 5
  only(q3, value(a1 * r ** (k - 1)))
  only(q4, c => new Set(ratios(list(c))).size === 1)
  const A = 1000 + 100 * 10, B = 10 * 2 ** 10, $ = v => `$${v.toLocaleString('en-US')}`
  only(q5, c => c.startsWith(B > A ? 'Plan B' : 'Plan A') && c.includes($(A)) && c.includes($(B)))
})

test('10.1 special products', () => {
  const [q1, q2, q3, q4, q5] = lesson('10.1').quiz
  for (const q of [q1, q2, q3, q4]) only(q, poly(asked(q)))
  const [m, d] = q5.prompt.en.match(/\d+/g).map(Number)
  only(q5, value(m * d))
  assert.equal(((m + d) / 2) ** 2 - ((m - d) / 2) ** 2, 2496)
  const { f1, f2 } = lesson('10.1').interactive.params
  assert.ok(same(`(${f1[0]}x + ${f1[1]})(${f2[0]}x + ${f2[1]})`, 'x² + 6x + 9') && lesson('10.1').interactive.hint.en.includes('x² + 6x + 9'))
})

test('10.2 factoring ax² + bx + c', () => {
  const [q1, q2, q3, q4, q5] = lesson('10.2').quiz
  const [a, , c] = coeffs(q1.prompt.en.match(/For (.+), what/)[1])
  only(q1, value(a * c))
  for (const q of [q2, q3, q4]) only(q, poly(asked(q)))
  only(q5, c => same(c, asked(q5)) && complete(c))
  const { f1, f2 } = lesson('10.2').interactive.params
  assert.deepEqual(coeffs(`(${f1[0]}x + ${f1[1]})(${f2[0]}x + ${f2[1]})`), [2, 7, 3])
})

test('10.3 difference of squares and perfect-square trinomials', () => {
  const [q1, q2, q3, q4, q5] = lesson('10.3').quiz
  for (const q of [q1, q2, q3, q5]) only(q, poly(asked(q)))
  only(q4, c => !reducible(c))
  assert.ok(lesson('10.3').interactive.hint.en.includes(`x² − ${lesson('10.3').interactive.params.n ** 2}`))
})

test('10.4 factoring completely, and its game', () => {
  const [q1, ...rest] = lesson('10.4').quiz
  only(q1, c => /GCF/.test(c))
  for (const q of rest) only(q, c => same(c, asked(q)) && complete(c))
  const ex = lesson('10.4').interactive.params.example
  let prev = ex.start
  for (const st of ex.steps) {
    assert.ok(same(st.math, ex.start), `${st.math} equals ${ex.start}`)
    if (st.focus) assert.ok(prev.includes(st.focus), st.focus)
    if (st.parts) assert.ok(st.parts.includes(st.focus))
    prev = st.math
  }
  for (const side of ex.check.math.split(' = ')) assert.ok(same(side, ex.start))
  assert.ok(complete(ex.answer.en) && same(ex.answer.en, ex.start))
})

/** Re-derive a generated question's answer from its prompt, independently of the generator. */
function derive(p) {
  let m
  if ((m = p.match(/Find (?:the positive number )?([a-z]): (.+)$/))) {
    const [, v, eq] = m
    const holds = val => eq.includes('<')
      ? eq.split(' < ').map(side => ev(side, { [v]: val })).every((y, i, a) => !i || a[i - 1] < y)
      : same(...eq.split(' = '), { [v]: val })
    return { holds, eq }
  }
  if ((m = p.match(/^Find a([₀-₉]+) in the geometric sequence (.+), …$/))) {
    const k = Number([...m[1]].map(c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('')), s = list(m[2])
    assert.equal(new Set(ratios(s)).size, 1, p)
    return { want: s[0] * (s[1] / s[0]) ** (k - 1) }
  }
  if ((m = p.match(/^What is the (next term|common ratio) of (.+), …\?$/))) {
    const s = list(m[2]), r = ratios(s)
    assert.equal(new Set(r).size, 1, p)
    return { want: m[1] === 'common ratio' ? r[0] : s.at(-1) * r[0] }
  }
  if ((m = p.match(/^If y = (.+), what is y when x = (\d+)\?$/))) return { want: ev(m[1], { x: Number(m[2]) }) }
  if ((m = p.match(/^Use a difference of squares to work out (\d+) × (\d+)\.$/))) return { want: m[1] * m[2] }
  if ((m = p.match(/(doubles|triples) every/))) { const v = p.match(/\d+/g).map(Number); return { want: v[0] * (m[1] === 'doubles' ? 2 : 3) ** v.at(-1) } }
  if (/halves every/.test(p)) { const [a, per, t] = p.match(/\d+/g).map(Number); return { want: a / 2 ** (t / per) } }
  if ((m = p.match(/^What is (.+)\?$/) ?? p.match(/^Write (.+) as an ordinary number\.$/))) return { want: ev(m[1]) }
  assert.fail(`no independent check for "${p}"`)
}

test('practice generators: 200 seeded questions each, typed, right, and the same maths in both languages', () => {
  const gens = { ...P9, ...P10 }
  assert.deepEqual(Object.keys(gens).sort(), lessons.map(l => l.skill).sort())
  const r = seeded(11)
  for (const [skill, gen] of Object.entries(gens)) {
    for (let i = 0; i < 200; i++) {
      const q = gen(r), ans = q.choices[q.answer], p = q.prompt.en
      assert.equal(q.skill, skill)
      assert.ok(canType(q), `${skill}: "${ans.en}" must be typeable`)
      assert.ok(q.prompt.es && q.explanation.en.includes(ans.en) && q.explanation.es.includes(ans.es), `${p}: explanation reaches ${ans.en}`)
      assert.doesNotMatch(p, /^(Solve|Evaluate): /, 'those prefixes belong to the Part 1 checks in assessment.test.mjs')
      for (const s of [q.prompt.en, q.prompt.es, q.explanation.en, q.explanation.es])
        for (const [, tex] of mathify(s).matchAll(/\\\((.*?)\\\)/g)) assert.doesNotMatch(tex.replace(/\\[a-z]+|bx/g, ' '), /[a-zA-Z]{2,}/, s)
      const v = parseNumber(ans.en), d = derive(p)
      if (d.holds) {
        assert.ok(d.holds(v), `${p}: ${v} should work`)
        assert.ok(!d.holds(v + 1) && !d.holds(v - 1), `${p}: ${v} should be the only nearby answer`)
        assert.ok(q.prompt.es.endsWith(d.eq), `${p}: Spanish shows the same identity`)
      } else assert.ok(close(d.want, v), `${p}: expected ${d.want}, stated ${v}`)
    }
  }
})
