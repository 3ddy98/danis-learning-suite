// node --test tests/part2-u7-u8.test.mjs: units 7 and 8 against their spec, with every computable answer re-derived here
// from the question text (not from the authoring code), and each practice generator run 200 times with a fixed seed.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { U7, P7 } = await import('../src/data/part2/u7.ts')
const { U8, P8 } = await import('../src/data/part2/u8.ts')
const { canType, parseNumber } = await import('../src/assessmentLogic.ts')

const lessons = Object.fromEntries([...U7.lessons, ...U8.lessons].map(l => [l.id, l]))
const close = (a, b) => Math.abs(a - b) < 1e-9

/* ---------- a tiny evaluator for the maths as the lessons write it ---------- */
function js(expr) {
  let s = expr.replace(/−/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/\|([^|]+)\|/g, '@($1)')
  s = s.replace(/(\d|\))(?=[A-Za-z(@])/g, '$1*').replace(/([A-Za-z])(?=[A-Za-z(@\d])/g, '$1*')
  return s.replace(/(\w+|\([^()]*\))²/g, '($1**2)').replace(/@/g, 'Math.abs')
}
const ev = (expr, vars = {}) => new Function(...Object.keys(vars), `return ${js(expr)}`)(...Object.values(vars))
const sides = eq => eq.split(' = ')
/** y on the line given by a linear equation in x and y, at this x. */
function yAt(eq, x) {
  const [l, r] = sides(eq), g = y => ev(l, { x, y }) - ev(r, { x, y })
  return -g(0) / (g(1) - g(0))
}
const REL = { '>': (a, b) => a > b, '≥': (a, b) => a >= b, '<': (a, b) => a < b, '≤': (a, b) => a <= b }
/** "y > 2x + 1", "a + c ≤ 30" or "11.5 ≤ L ≤ 12.5" as a test on the variables. */
function ineq(text) {
  const t = text.split(/ ([><≥≤]) /)
  return vars => { for (let i = 1; i < t.length; i += 2) if (!REL[t[i]](ev(t[i - 1], vars), ev(t[i + 1], vars))) return false; return true }
}
const pairs = s => [...s.matchAll(/\((−?\d+), (−?\d+)\)/g)].map(m => [parseNumber(m[1]), parseNumber(m[2])])
const isFunction = ps => ps.every(([x, y]) => ps.every(([x2, y2]) => x !== x2 || y === y2))
/** Integer solutions of an equation in x, by brute force. */
const solveX = (eq, lo = -200, hi = 200) => { const [l, r] = sides(eq), out = []; for (let x = lo; x <= hi; x++) if (close(ev(l, { x }), ev(r, { x }))) out.push(x); return out }
const xs = s => [...s.matchAll(/x = (−?[\d.]+)/g)].map(m => parseNumber(m[1]))

const Q = (id, i) => lessons[id].quiz[i]
const ans = (id, i) => { const q = Q(id, i); return q.choices[q.answer].en }
/** The answer is the only choice that passes the check. */
function onlyAnswer(id, i, ok) {
  const q = Q(id, i)
  assert.deepEqual(q.choices.map(c => !!ok(c.en)), q.choices.map((_, k) => k === q.answer), `${q.id}: ${q.prompt.en}`)
}

/* ---------- the spec ---------- */
const SPEC = [
  ['7.1', 'u7', 'functions-intro', 12, 'What Is a Function?', '¿Qué es una función?', 'machine', 'relation'],
  ['7.2', 'u7', 'function-notation', 12, 'Function Notation', 'Notación de funciones', 'machine', 'notation'],
  ['7.3', 'u7', 'domain-range', 14, 'Domain, Range & Reading Graphs', 'Dominio, rango y lectura de gráficas', 'graph', 'segments'],
  ['7.4', 'u7', 'arithmetic-sequences', 14, 'Arithmetic Sequences', 'Sucesiones aritméticas', 'machine', 'sequence'],
  ['8.1', 'u8', 'literal-equations', 14, 'Rearranging Formulas', 'Despejar fórmulas', 'balance', undefined],
  ['8.2', 'u8', 'forms-of-lines', 14, 'Point-Slope & Standard Form', 'Formas punto-pendiente y estándar', 'graph', 'line'],
  ['8.3', 'u8', 'absolute-value', 14, 'Absolute Value: Equations & Graphs', 'Valor absoluto: ecuaciones y gráficas', 'numberline', 'abs'],
  ['8.4', 'u8', 'systems-inequalities', 14, 'Systems of Linear Inequalities', 'Sistemas de desigualdades lineales', 'graph', 'shade'],
  ['8.5', 'u8', 'line-of-best-fit', 15, 'Lines of Best Fit', 'Rectas de mejor ajuste', 'graph', 'fit'],
]
const GENERATED = { 'functions-intro': P7, 'function-notation': P7, 'domain-range': P7, 'arithmetic-sequences': P7, 'forms-of-lines': P8, 'absolute-value': P8, 'systems-inequalities': P8, 'line-of-best-fit': P8 }

test('lesson ids, units, skills, minutes, titles and game modes match the spec', () => {
  assert.deepEqual([...U7.lessons, ...U8.lessons].map(l => l.id), SPEC.map(s => s[0]))
  for (const [id, unitId, skill, minutes, en, es, kind, mode] of SPEC) {
    const l = lessons[id]
    assert.deepEqual([l.unitId, l.skill, l.minutes, l.title.en, l.title.es, l.interactive.kind, l.interactive.params.mode], [unitId, skill, minutes, en, es, kind, mode], id)
    assert.deepEqual(l.quiz.map(q => q.difficulty), [1, 2, 3, 3, 3], id)
    assert.ok(l.quiz.every(q => q.skill === skill), id)
    assert.equal(l.teach.length, 2, `${id}: core idea, then going deeper`)
  }
  assert.deepEqual(Object.keys({ ...P7, ...P8 }).sort(), Object.keys(GENERATED).sort())
})

test('no statistics vocabulary in 8.5 beyond trend, line of best fit and residual', () => {
  const text = JSON.stringify(lessons['8.5'])
  assert.doesNotMatch(text, /correlat|scatter|extrapolat|outlier|regression|dispersi|correlaci|causa/i)
})

/* ---------- quiz answers, re-derived ---------- */
test('7.1 quiz', () => {
  onlyAnswer('7.1', 0, c => isFunction(pairs(c)))
  assert.ok(isFunction(pairs(Q('7.1', 4).prompt.en)) && ans('7.1', 4).startsWith('Yes'))
  // y = x²: one output per input, and 2 and −2 share 4.
  assert.ok(ev('x²', { x: 2 }) === ev('x²', { x: -2 }) && ans('7.1', 3).startsWith('Yes'))
  assert.match(ans('7.1', 2), /every vertical line meets it at most once/)
})

test('7.2 quiz', () => {
  const fx = i => Q('7.2', i).prompt.en.match(/^[fg]\(x\) = (.+?)\. /)[1]
  assert.equal(parseNumber(ans('7.2', 0)), ev(fx(0), { x: 1 }))
  assert.equal(parseNumber(ans('7.2', 1)), ev(fx(1), { x: -1 }))
  assert.deepEqual(solveX(`${fx(2)} = 21`), [parseNumber(ans('7.2', 2))])
  assert.ok(Q('7.2', 2).choices.some(c => parseNumber(c.en) === ev(fx(2), { x: 21 })), 'the f(21) trap is offered')
  assert.equal(ev('2n + 30', { n: 10 }), 50)
  assert.equal(ans('7.2', 3), '10 photos cost $50')
  assert.equal(parseNumber(ans('7.2', 4)), ev(fx(4), { x: -2 }))
})

test('7.3 quiz', () => {
  const [[, y1], [, y2]] = pairs(Q('7.3', 1).prompt.en)
  assert.equal(ans('7.3', 1), `${Math.min(y1, y2)} ≤ y ≤ ${Math.max(y1, y2)}`)
  const tickets = []; for (let t = 0; 6 * t <= 30; t++) tickets.push(t)
  assert.equal(ans('7.3', 2), `{${tickets.join(', ')}}`)
  assert.equal(parseNumber(ans('7.3', 4)), (10 - 4) / (3 - 1))
})

test('7.4 quiz', () => {
  assert.equal(parseNumber(ans('7.4', 0)), 14 + (14 - 10))
  assert.equal(parseNumber(ans('7.4', 1)), 24 - 30)
  assert.equal(parseNumber(ans('7.4', 2)), 3 + (12 - 1) * 5)
  onlyAnswer('7.4', 3, c => [9, 13, 17].every((v, i) => ev(c.split(' = ')[1], { n: i + 1 }) === v))
  let n = 1; while (4 + 5 * (n - 1) !== 99) n++
  assert.equal(ans('7.4', 4), `the ${n}th`)
})

test('8.1 quiz: only the right rearrangement keeps the formula true', () => {
  /** Solve `formula` for `target` with `choice`, on random values, and check the formula still holds. */
  const keeps = (formula, target, choice) => {
    const [l, r] = sides(formula), expr = choice.split(' = ')[1], names = [...new Set(formula.match(/[A-Za-z]/g))].filter(v => v !== target)
    for (let k = 0; k < 5; k++) {
      const vars = Object.fromEntries(names.map(v => [v, 1 + ((k * 7 + v.charCodeAt(0)) % 9) / 3]))
      vars[target] = ev(expr, vars)
      if (!close(ev(l, vars), ev(r, vars))) return false
    }
    return true
  }
  onlyAnswer('8.1', 0, c => keeps('d = rt', 'r', c))
  onlyAnswer('8.1', 1, c => keeps('y = x + k', 'x', c))
  onlyAnswer('8.1', 2, c => keeps('P = 2l + 2w', 'l', c))
  onlyAnswer('8.1', 3, c => keeps('F = 1.8C + 32', 'C', c))
  assert.ok(close(parseNumber(ans('8.1', 4)), ev('(F − 32)/1.8', { F: 50 })))
})

test('8.2 quiz', () => {
  assert.equal(parseNumber(ans('8.2', 0)), yAt('y − 4 = 3(x − 1)', 1) - yAt('y − 4 = 3(x − 1)', 0))
  const slope = eq => yAt(eq, 1) - yAt(eq, 0)
  onlyAnswer('8.2', 1, c => close(yAt(c.replace(/\(1\/2\)/g, '0.5'), 5), -2) && close(slope(c.replace(/\(1\/2\)/g, '0.5')), 0.5))
  const [l, r] = sides('2x + 5y = 20'), x0 = -(ev(l, { x: 0, y: 0 }) - ev(r, { x: 0, y: 0 })) / (ev(l, { x: 1, y: 0 }) - ev(l, { x: 0, y: 0 }))
  assert.equal(ans('8.2', 2), `(${x0}, 0)`)
  onlyAnswer('8.2', 3, c => [-2, 0, 3].every(x => close(yAt(c, x), yAt('y − 1 = 2(x + 3)', x))))
  onlyAnswer('8.2', 4, c => close(yAt(c, 1), 2) && close(yAt(c, 3), 8))
})

test('8.3 quiz: each choice is compared with the brute-force solution set', () => {
  const same = (c, eq) => JSON.stringify(xs(c).sort((a, b) => a - b)) === JSON.stringify(solveX(eq))
  onlyAnswer('8.3', 0, c => same(c, '|x| = 6'))
  onlyAnswer('8.3', 1, c => same(c, '|x − 2| = 7'))
  onlyAnswer('8.3', 2, c => same(c, '|x| + 4 = 1'))
  assert.deepEqual(solveX('|x| + 4 = 1'), [])
  onlyAnswer('8.3', 3, c => same(c, '3|x − 1| = 12'))
  const allowed = L => Math.abs(L - 12) <= 0.5
  onlyAnswer('8.3', 4, c => [11.4, 11.5, 11.8, 12, 12.2, 12.5, 12.6, 5, 20].every(L => {
    const tests = c.split(' or ').map(ineq)
    return tests.some(t => t({ L })) === allowed(L)
  }))
})

test('8.4 quiz', () => {
  assert.ok(ineq('y ≥ 2x − 5')({ x: 0, y: 0 }) && ans('8.4', 1).startsWith('Yes'))
  onlyAnswer('8.4', 2, c => { const [[x, y]] = pairs(c); return ineq('y > x')({ x, y }) && ineq('y < 4')({ x, y }) })
  // (0, 0) passes and sits below y = −2x + 4; ≤ keeps the line.
  assert.ok(ineq('y ≤ −2x + 4')({ x: 0, y: 0 }) && 0 < ev('−2x + 4', { x: 0 }))
  assert.equal(ans('8.4', 3), 'below the line, with the line solid')
  const truth = (a, c) => a + c <= 30 && 10 * a + 5 * c >= 200
  onlyAnswer('8.4', 4, ch => { const parts = ch.split(' and ').map(ineq); for (let a = 0; a <= 45; a++) for (let c = 0; c <= 45; c++) if (parts.every(t => t({ a, c })) !== truth(a, c)) return false; return true })
})

test('8.5 quiz', () => {
  assert.equal(parseNumber(ans('8.5', 1)), ev('3x + 10', { x: 8 }))
  assert.equal(parseNumber(ans('8.5', 2)), 40 - 34)
  // The least trustworthy prediction is the one farthest outside 0 ≤ x ≤ 10.
  const far = Q('8.5', 4).choices.map(c => parseNumber(c.en.replace(/^at /, ''))), dist = v => Math.max(0, v - 10, -v)
  assert.equal(Q('8.5', 4).answer, far.indexOf(far.reduce((a, b) => (dist(b) > dist(a) ? b : a))))
  assert.equal(ans('8.5', 0), 'a negative slope')
})

/* ---------- game configs ---------- */
test('game configs are consistent with their goals', () => {
  const p = id => lessons[id].interactive.params
  // 7.2: the ops make f(x) = 4x − 3, so f(2) = 5 as the hint says.
  assert.equal(p('7.2').ops.reduce((v, [op, k]) => (op === '×' ? v * k : op === '−' ? v - k : v + k), 2), 5)
  assert.ok(p('7.2').ops.every(o => p('7.2').cards.some(c => c[0] === o[0] && c[1] === o[1])))
  // 7.3: domain −4..5 and range −2..4, inside the default ±6 plane.
  const path = p('7.3').path
  assert.deepEqual([Math.min(...path.map(q => q[0])), Math.max(...path.map(q => q[0])), Math.min(...path.map(q => q[1])), Math.max(...path.map(q => q[1]))], [-4, 5, -2, 4])
  // 8.2: target through (2, 3) with slope 4; the anchor starts on the start line.
  const { target, start, anchor } = p('8.2')
  assert.ok(target.m === 4 && target.m * 2 + target.b === 3 && start.m * anchor[0] + start.b === anchor[1])
  // 8.3: −2 and 8 are inside the line.
  const nl = p('8.3'); assert.ok(nl.min <= nl.center - nl.dist && nl.center + nl.dist <= nl.max)
  // 8.4: the boundaries cross at (2, 3) and (0, 2) is in the overlap.
  const [a, b] = p('8.4').ineqs
  assert.equal((b.f.b - a.f.b) / (a.f.m - b.f.m), 2)
  const at = (f, x) => f.m * x + f.b
  assert.ok(REL[a.rel](2, at(a.f, 0)) && REL[b.rel](2, at(b.f, 0)))
  // 8.5: the least-squares line is y = x + 1, inside the tolerance, while y = x and y = x + 2 are outside it.
  const pts = p('8.5').points, N = pts.length, mx = pts.reduce((s, q) => s + q[0], 0) / N, my = pts.reduce((s, q) => s + q[1], 0) / N
  const m = pts.reduce((s, q) => s + (q[0] - mx) * (q[1] - my), 0) / pts.reduce((s, q) => s + (q[0] - mx) ** 2, 0)
  assert.ok(close(m, 1) && close(my - m * mx, 1))
  const err = bb => { const r = pts.map(([x, y]) => y - (x + bb)); return [r.reduce((s, v) => s + Math.abs(v), 0) / N, Math.sqrt(r.reduce((s, v) => s + v * v, 0) / N)] }
  assert.ok(err(1).every(e => e < p('8.5').tolerance) && [0, 2].every(bb => err(bb).every(e => e >= p('8.5').tolerance)))
  assert.ok(pts.every(([x, y]) => Math.abs(x) <= 6 && Math.abs(y) <= 6))
})

/* ---------- practice generators ---------- */
/** The answer each generated question should have, worked out from its English prompt alone. */
function expected(skill, prompt) {
  switch (skill) {
    case 'functions-intro': {
      const ps = pairs(prompt.match(/\{.*\}/)[0])
      return new Set(ps.filter(([x, y]) => ps.some(([x2, y2]) => x === x2 && y !== y2)).map(([x]) => x)).size
    }
    case 'function-notation': {
      const m = prompt.match(/^([fgh])\(x\) = (.+?)\. (Find|Solve) \1\((.+?)\)(?: = (.+?))?\.$/)
      return m[3] === 'Find' ? ev(m[2], { x: parseNumber(m[4]) }) : solveX(`${m[2]} = ${m[5]}`).at(0)
    }
    case 'domain-range': {
      let m = prompt.match(/^f\((−?\d+)\) = (−?\d+) and f\((−?\d+)\) = (−?\d+)\./)
      if (m) { const [x1, y1, x2, y2] = m.slice(1).map(parseNumber); return (y2 - y1) / (x2 - x1) }
      m = prompt.match(/holds (\d+) litres of water after (\d+) minutes and (\d+) litres after (\d+) minutes/)
      const [v1, t1, v2, t2] = m.slice(1).map(Number); return (v2 - v1) / (t2 - t1)
    }
    case 'arithmetic-sequences': {
      const [a, b, c] = prompt.match(/sequence (−?\d+), (−?\d+), (−?\d+), …/).slice(1).map(parseNumber)
      assert.equal(c - b, b - a, prompt)
      const k = prompt.match(/Find term (\d+)/)
      if (k) return a + (Number(k[1]) - 1) * (b - a)
      const t = parseNumber(prompt.match(/aₙ = (−?\d+)\?/)[1])
      for (let n = 1; n < 1000; n++) if (a + (n - 1) * (b - a) === t) return n
      return null
    }
    case 'forms-of-lines': return yAt(prompt.match(/^Write (.+?) in slope-intercept form/)[1], 0)
    case 'absolute-value': {
      const m = prompt.match(/^Solve (.+?), then type the (larger|smaller) solution\.$/), sol = solveX(m[1], -60, 60)
      assert.equal(sol.length, 2, prompt)
      return m[2] === 'larger' ? Math.max(...sol) : Math.min(...sol)
    }
    case 'systems-inequalities': {
      const m = prompt.match(/^System: (.+?) and (.+?)\. How many of the points (.+?) satisfy both inequalities\?$/), [t1, t2] = [ineq(m[1]), ineq(m[2])]
      return pairs(m[3]).filter(([x, y]) => t1({ x, y }) && t2({ x, y })).length
    }
    case 'line-of-best-fit': {
      const rhs = prompt.match(/y = (.+?)\.(?: |$)/)[1], x = prompt.match(/when x = (\d+)\./)
      if (x) return ev(rhs, { x: Number(x[1]) })
      const [[px, py]] = pairs(prompt.match(/One data point is (\(.+?\))/)[1]); return py - ev(rhs, { x: px })
    }
  }
}

function mulberry32(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }

for (const [skill, P] of Object.entries(GENERATED)) {
  test(`practice ${skill}: 200 seeded questions are right, typeable and explained`, () => {
    const rand = mulberry32(skill.length * 7919), seen = new Set()
    for (let i = 0; i < 200; i++) {
      const q = P[skill](rand), want = expected(skill, q.prompt.en), got = parseNumber(q.choices[0].en)
      seen.add(got)
      assert.equal(q.skill, skill)
      assert.ok(canType(q), `not typeable: ${q.prompt.en} → ${q.choices[0].en}`)
      assert.ok(want !== null && want !== undefined && close(got, want), `${q.prompt.en}: generator says ${q.choices[0].en}, re-derived ${want}`)
      assert.equal(q.choices[0].es, q.choices[0].en)
      for (const lang of ['en', 'es']) {
        assert.ok(q.prompt[lang].trim() && q.explanation[lang].trim(), `${skill} ${lang} text`)
        assert.ok(q.explanation[lang].includes(q.choices[0].en.replace(/^x = /, '')), `${lang} explanation lacks the answer: ${q.explanation[lang]}`)
        assert.doesNotMatch(q.prompt[lang] + q.explanation[lang], /NaN|undefined|\+ −|− −|--|\b1x\b/, `${lang}: ${q.prompt[lang]} | ${q.explanation[lang]}`)
      }
    }
    assert.ok(seen.size > 2, `${skill} varies its answers`)
  })
}
