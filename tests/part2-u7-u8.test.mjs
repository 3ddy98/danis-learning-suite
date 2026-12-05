// node --test tests/part2-u7-u8.test.mjs: units 7 and 8 against their spec, with every computable answer re-derived here
// from the question text (not from the authoring code), and each practice generator run 200 times with a fixed seed.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { U7, P7 } = await import('../src/data/sat/part2/u7.ts')
const { U8, P8 } = await import('../src/data/sat/part2/u8.ts')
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
    assert.ok(l.teach.length >= 3, `${id}: core idea, then going deeper`)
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
  // 7.1: beside y = 2x + 1, the ± square-root machine and the constant machine that always gives 5.
  assert.deepEqual(p('7.1').machines.slice(1), [{ multi: true }, { const: 5 }])
  assert.equal(p('7.3').increasing, true)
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

/* ---------- worked examples: every maths line, check row and picture re-checked ---------- */
const SUBS = '₀₁₂₃₄₅₆₇₈₉'
/** Like js(), plus subscripts (aₙ → a_n, a₁₀ → a_10), ½, and calls to the named functions (f(6) stays a call). */
function exJs(expr, fns = []) {
  let s = expr.replace(/([a-z])([₀-₉ₙ]+)/g, (_, v, k) => `${v}_${[...k].map(c => (c === 'ₙ' ? 'n' : SUBS.indexOf(c))).join('')}`).replace(/½/g, '(1/2)')
  s = s.replace(/−/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/\|([^|]+)\|/g, '@($1)')
  s = s.replace(/(\d|\))(?=[A-Za-z(@])/g, '$1*').replace(/([A-Za-z])(?=[A-Za-z(@\d])/g, (m, c, at, all) => (fns.includes(c) && all[at + 1] === '(' ? c : c + '*'))
  return s.replace(/(\w+|\([^()]*\))²/g, '($1**2)').replace(/@/g, 'Math.abs')
}
const exEv = (expr, env) => {
  const fns = Object.keys(env).filter(k => typeof env[k] === 'function')
  return new Function(...Object.keys(env), `return ${exJs(expr, fns)}`)(...Object.values(env))
}
const RELS = { '=': close, '≠': (a, b) => (typeof a === 'number' ? !close(a, b) : a !== b), ...REL }
/** Split at top-level ", " (outside brackets and braces). */
function topSplit(line) {
  const out = []; let depth = 0, at = 0
  for (let i = 0; i < line.length; i++) {
    if ('({'.includes(line[i])) depth++
    else if (')}'.includes(line[i])) depth--
    else if (line[i] === ',' && line[i + 1] === ' ' && depth === 0) { out.push(line.slice(at, i)); at = i + 2 }
  }
  return [...out, line.slice(at)]
}
/** The relations in one line: per branch, a list of chains like ['2x', '=', '16']. */
// Sets ({…}) are not numbers, so a chain holding one is left to the picture tests.
const relations = line => line.split(' | ').map(b => topSplit(b).flatMap(p => p.split(' → ')).map(p => p.split(/ (=|≠|<|>|≤|≥) /)).filter(t => t.length > 1 && !t.some(x => x.includes('{'))))
const holds = (chain, env) => { for (let i = 1; i < chain.length; i += 2) if (!RELS[chain[i]](exEv(chain[i - 1], env), exEv(chain[i + 1], env))) return false; return true }

// The values each example's lines must hold for. 'all': every line holds for every env (branch i of a split line for env i);
// 'some': each relation holds for at least one env. `out` envs must make the start and the last line false.
const sq = x => x * x
const ENVS = {
  '7.1': [{ envs: [{}] }, { envs: [{ A: 'Ana', B: 'Ben', C: 'Cai' }] }, { mode: 'some', envs: [{ x: 3, y: 4 }, { x: 3, y: -4 }, { x: 2, y: 4 }] }],
  '7.2': [{ envs: [{ f: x => 2 * x - 5, x: 8 }] }, { envs: [{ g: x => sq(x) + 1, x: -3 }] }, { envs: [{ T: m => 20 + 4 * m, m: 5 }] }],
  '7.3': [{ mode: 'some', envs: [{ x: 0, y: 1 }, { x: 4, y: 5 }, { x: 6, y: 2 }, { x: 2, y: 3 }, { x: 5, y: 3.5 }] }, { envs: [{ n: 10, C: 80 }, { n: 0, C: 0 }] }, { envs: [{ T: t => ({ 0: 20, 2: 27, 6: 14 })[t] }] }],
  '7.4': [{ envs: [{ d: 4, a_10: 43 }] }, { envs: [{ d: -3, n: 1, a_n: 20 }, { d: -3, n: 4, a_n: 11 }] }, { envs: [{ n: 20 }] }],
  '8.1': [{ envs: [{ A: 12, b: 4, h: 6 }, { A: 15, b: 5, h: 6 }] }, { envs: [{ y: 11, m: 2, b: 3, x: 4 }, { y: -1, m: -2, b: 5, x: 3 }] }, { envs: [{ I: 30, P: 200, r: 0.05, t: 3 }, { I: 90, P: 500, r: 0.06, t: 3 }] }],
  '8.2': [{ envs: [{ x: 2, y: 3, m: 4 }, { x: 0, y: -5, m: 4 }] }, { mode: 'some', envs: [{ x: 0, y: 6 }, { x: 4, y: 0 }] }, { envs: [{ x: 1, y: 2, m: 3 }, { x: 3, y: 8, m: 3 }] }],
  '8.3': [{ envs: [{ x: 8 }, { x: -2 }] }, { envs: [{ w: 495 }, { w: 500 }, { w: 505 }], out: [{ w: 494 }, { w: 506 }] }, { envs: [{ x: 4 }, { x: -6 }] }],
  '8.4': [{ envs: [{ x: 1, y: 4 }], out: [{ x: 4, y: 1 }, { x: 3, y: 5 }] }, { mode: 'some', envs: [{ x: 0, y: 0 }, { x: 2, y: 1 }, { x: 4, y: 0 }], out: [{ x: 4, y: 3 }] }, { envs: [{ x: 10, y: 8 }], out: [{ x: 5, y: 5 }, { x: 15, y: 8 }] }],
  '8.5': [{ envs: [{ x: 5, y: 82 }] }, { envs: [{ x: 10, y: 60, m: -3 }] }, { envs: [{ x: 22, y: 24 }] }],
}
const ALL = Object.values(lessons)
const scenesOf = l => [l.figure.scene, ...l.examples.flatMap(ex => [ex.scene, ...ex.steps.map(s => s.scene)])].filter(Boolean)
const en = t => (typeof t === 'string' ? t : t.en)
const num = t => parseNumber(en(t))

test('every lesson has 3 examples, a figure, and an alt on every step', () => {
  for (const l of ALL) {
    assert.equal(l.examples.length, 3, l.id)
    assert.ok(l.figure?.scene && l.figure.caption.en && l.figure.caption.es, l.id)
    for (const ex of l.examples) for (const s of ex.steps) assert.ok(s.alts?.length >= 1 && s.alts.length <= 2, `${l.id} ${ex.title.en}: ${s.do.en}`)
  }
})

test('every maths line and check row of every example holds', () => {
  for (const l of ALL) l.examples.forEach((ex, i) => {
    const { mode = 'all', envs, out = [] } = ENVS[l.id][i], where = `${l.id} example ${i + 1}`
    const lines = [ex.start, ...ex.steps.map(s => s.math), ex.check.math]
    let checked = 0
    lines.forEach((line, k) => relations(line).forEach((chains, bi, all) => chains.forEach(chain => {
      checked++
      const ok = mode === 'some' || (all.length > 1 && all.length !== envs.length)
        ? envs.some(e => holds(chain, e))
        : all.length > 1 ? holds(chain, envs[bi]) : (k === 0 || mode === 'all') && envs.every(e => holds(chain, e))
      assert.ok(ok, `${where}: "${chain.join(' ')}" in line "${line}"`)
    })))
    // A line fails when no branch has all its relations true (a system fails when any one of its inequalities does).
    for (const e of out) for (const line of [ex.start, ex.steps.at(-1).math]) {
      const branches = relations(line).filter(cs => cs.length)
      if (branches.length) assert.ok(branches.every(cs => cs.some(c => !holds(c, e))), `${where}: "${line}" should fail for ${JSON.stringify(e)}`)
    }
    // Every check row is a relation that was evaluated, except 7.1's pair lists, which the mapping test checks.
    if (!(l.id === '7.1' && i < 2)) assert.ok(relations(ex.check.math).flat().length > 0, `${where}: check row "${ex.check.math}" has no relation`)
    assert.ok(checked > 0, where)
  })
})

test('plane pictures: labels match positions, stairs stay on their line, residual segments are vertical gaps', () => {
  const onLine = (f, x, y) => f.type === 'line' && close(f.m * x + f.b, y)
  for (const l of ALL) for (const s of scenesOf(l).filter(s => s.kind === 'plane')) {
    for (const p of s.points ?? []) {
      const m = /^\((−?[\d.]+), (−?[\d.]+)\)$/.exec(en(p.label ?? ''))
      if (m) assert.deepEqual([p.x, p.y], [parseNumber(m[1]), parseNumber(m[2])], `${l.id}: point label ${en(p.label)}`)
    }
    const lines = (s.fns ?? []).map(g => g.f).filter(f => f.type === 'line')
    if (s.stairs && lines.length) {
      const { x, y, run, rise, count = 1 } = s.stairs
      assert.ok(lines.some(f => Array.from({ length: count + 1 }, (_, k) => onLine(f, x + k * run, y + k * rise)).every(Boolean)), `${l.id}: stairs off the line`)
    }
    if (['8.5'].includes(l.id)) for (const g of s.segments ?? []) {
      assert.equal(g.from[0], g.to[0], `${l.id}: a residual is vertical`)
      assert.ok(onLine(lines[0], ...g.from) && s.points.some(p => p.x === g.to[0] && p.y === g.to[1]), `${l.id}: residual runs from the line to a data point`)
    }
    if (l.id === '8.2') for (const p of s.points ?? []) assert.ok(lines.every(f => onLine(f, p.x, p.y)), `8.2: (${p.x}, ${p.y}) is on the line`)
  }
})

test('7.1 pictures: arrows match the pairs, and only inputs with two outputs are flagged', () => {
  const l = lessons['7.1'], [pairsEx, daysEx, vlt] = l.examples
  const arrowsOf = s => s.arrows.map(([a, b]) => `${en(s.inputs[a])[0]} → ${parseInt(en(s.outputs[b]))}`).sort()
  for (const s of scenesOf(l).filter(s => s.kind === 'mapping' && s.flag)) {
    const many = s.inputs.map((_, i) => new Set(s.arrows.filter(a => a[0] === i).map(a => a[1])).size > 1)
    assert.deepEqual(s.flag, many.flatMap((m, i) => (m ? [i] : [])))
  }
  const fromStart = pairs(pairsEx.start).map(([x, y]) => `${x} → ${y}`).sort()
  assert.deepEqual(arrowsOf(pairsEx.steps[0].scene), fromStart)
  assert.deepEqual(pairsEx.steps[0].math.split(', ').sort(), fromStart)
  assert.ok(!isFunction(pairs(pairsEx.start)) && pairs(pairsEx.check.math).every(p => pairsEx.start.includes(`(${p[0]}, ${p[1]})`)))
  // Ana, Ben, Cai → 3, 9, 3 May, then the arrows turned round.
  const people = daysEx.scene, byDay = daysEx.steps[1].scene, letterPairs = t => [...t.matchAll(/\((\w), (\w)\)/g)].map(m => `${m[1]} → ${m[2]}`).sort()
  assert.deepEqual(arrowsOf(people), letterPairs(daysEx.start))
  assert.deepEqual(byDay.arrows.map(([a, b]) => `${parseInt(en(byDay.inputs[a]))} → ${en(byDay.outputs[b])[0]}`).sort(), letterPairs(daysEx.steps[1].math))
  assert.ok(letterPairs(daysEx.check.math).every(p => letterPairs(daysEx.steps[1].math).includes(p)))
  // The vertical line x = 3 meets the circle at both points; the U-shape's points are on y = x².
  for (const p of vlt.steps[1].scene.points) assert.ok(close(p.x ** 2 + p.y ** 2, 25) && p.x === 3)
  for (const g of vlt.scene.segments) assert.ok(Math.abs(Math.hypot(...g.from) - 5) < 1e-3)
  for (const p of vlt.steps[2].scene.points) assert.equal(p.y, p.x ** 2)
})

test('7.2 machines: each node value follows from the one before', () => {
  const apply = (label, v) => {
    if (en(label) === 'Square it') return v * v
    const m = /^([×÷+−])(\d+)$/.exec(typeof label === 'string' ? label : '')
    return m ? { '×': v * +m[2], '÷': v / +m[2], '+': v + +m[2], '−': v - +m[2] }[m[1]] : v
  }
  for (const s of scenesOf(lessons['7.2']).filter(s => s.kind === 'flow')) s.nodes.forEach((n, i) => {
    if (!i || n.value === undefined) return
    const prev = num(s.nodes[i - 1].value ?? '?'), here = /= (−?\d+)$/.test(en(n.value)) ? parseNumber(en(n.value).split('= ')[1]) : num(n.value)
    if (!Number.isNaN(prev) && prev !== null) assert.equal(here, apply(n.label, prev), `${en(n.label)}: ${en(s.nodes[i - 1].value)} → ${en(n.value)}`)
  })
})

test('7.3 pictures and lines agree with the paths', () => {
  const [ex1, ex2, ex3] = lessons['7.3'].examples
  const path = pairs(ex1.start), X = path.map(p => p[0]), Y = path.map(p => p[1])
  const lo = v => String(v).replace('-', '−')
  assert.equal(ex1.steps[0].math, `${lo(Math.min(...X))} ≤ x ≤ ${lo(Math.max(...X))}`)
  assert.equal(ex1.steps[1].math, `${lo(Math.min(...Y))} ≤ y ≤ ${lo(Math.max(...Y))}`)
  for (const s of [ex1.steps[1].scene, lessons['7.3'].figure.scene]) assert.deepEqual(s.brackets.map(b => [b.axis, b.from, b.to]), [['x', Math.min(...X), Math.max(...X)], ['y', Math.min(...Y), Math.max(...Y)]])
  assert.deepEqual(ex1.scene.segments.map(g => [g.from, g.to]), [[path[0], path[1]], [path[1], path[2]]])
  const [[x0, y0], [x1, y1]] = path
  assert.equal(ex1.steps[3].math, `${y1 - y0} ÷ ${x1 - x0} = ${(y1 - y0) / (x1 - x0)}`)
  // Tickets: 11 dots on C = 8n, and the last affordable one is n = 10.
  const dots = ex2.steps[2].scene.points
  assert.ok(dots.length === 11 && dots.every(p => p.y === 8 * p.x) && Math.floor(80 / 8) === 10 && ex2.steps[2].math.endsWith('10}'))
  // Temperatures: the rate uses the two ends of the afternoon.
  const t = pairs(ex3.start)
  assert.deepEqual(ex3.scene.segments.map(g => [g.from, g.to]), [[t[0], t[1]], [t[1], t[2]]])
  assert.equal(ex3.steps[0].math, `T(${t[0][0]}) = ${t[0][1]}, T(${t[2][0]}) = ${t[2][1]}`)
  assert.equal(ex3.steps[1].math, `${t[2][1]} − ${t[0][1]} = −6`)
  assert.equal(ex3.steps[2].math, `−6 ÷ ${t[2][0] - t[0][0]} = −1`)
})

test('7.4 tables: every term and difference fits the sequence', () => {
  const l = lessons['7.4'], seqs = [[7, 4], [20, -3], [4, 5]]
  const check = (s, [a1, d]) => {
    if (s.kind === 'plane') { for (const p of s.points) assert.equal(p.y, a1 + (p.x - 1) * d); return }
    for (const [n, a] of s.rows) if (en(n) !== '…') assert.ok(close(exEv(en(a), {}), a1 + (num(n) - 1) * d), `row ${en(n)}: ${en(a)}`)
    for (const df of s.diffs ?? []) assert.ok(df.values.every(v => num(v.replace('+', '')) === d))
  }
  l.examples.forEach((ex, i) => [ex.scene, ...ex.steps.map(s => s.scene)].filter(Boolean).forEach(s => check(s, seqs[i])))
  check(l.figure.scene, seqs[0])
})

test('8.1 balances: both pans weigh the same', () => {
  const l = lessons['8.1']
  const weigh = (items, env) => items.reduce((sum, t) => sum + exEv(en(t), env), 0)
  l.examples.forEach((ex, i) => [ex.scene, ...ex.steps.map(s => s.scene)].filter(Boolean).forEach(s => {
    for (const env of ENVS['8.1'][i].envs) assert.ok(close(weigh(s.left, env), weigh(s.right, env)), `${ex.title.en}: ${s.left.join(' + ')} | ${s.right.join(' + ')}`)
  }))
  const fig = l.figure.scene; assert.ok(close(weigh(fig.left, ENVS['8.1'][0].envs[0]), weigh(fig.right, ENVS['8.1'][0].envs[0])))
})

test('8.3 number lines: hops reach the solutions, and the shading is the solution set', () => {
  const l = lessons['8.3']
  for (const ex of l.examples) {
    const last = ex.steps.at(-1)
    const sols = xs(last.math), s = last.scene
    if (sols.length) {
      assert.deepEqual(s.points.filter(p => p.tone === 'good').map(p => p.v).sort((a, b) => a - b), [...sols].sort((a, b) => a - b))
      assert.deepEqual(s.hops.map(h => h.to).sort((a, b) => a - b), [...sols].sort((a, b) => a - b))
      assert.ok(s.hops.every(h => Math.abs(h.to - h.from) === Math.abs(s.hops[0].to - s.hops[0].from)))
    } else {
      const [{ from, to }] = s.shade
      assert.equal(last.math, `${from} ≤ w ≤ ${to}`)
      assert.deepEqual(s.points.filter(p => p.tone === 'good').map(p => p.v), [from, to])
    }
  }
  // Every pair of arrows starts at the centre and runs the same distance both ways.
  for (const s of scenesOf(l).filter(s => s.hops)) {
    const [h, k] = s.hops
    assert.ok(h.from === k.from && h.to - h.from === k.from - k.to && s.points.some(p => p.v === h.from), `hops ${JSON.stringify(s.hops)}`)
  }
  const fig = l.figure.scene
  assert.deepEqual(fig.hops.map(h => h.to).sort((a, b) => a - b), xs(l.examples[0].steps.at(-1).math).sort((a, b) => a - b))
})

test('8.4 pictures: each shading is the side its inequality allows, dashed exactly for < and >', () => {
  const l = lessons['8.4']
  for (const ex of [...l.examples, { start: l.examples[0].start, scene: l.figure.scene, steps: [] }]) {
    const chains = relations(ex.start).flat()
    const boundary = f => chains.find(([a, , b]) => [1, 3].every(x => close(exEv(a, { x, y: f.m * x + f.b }), exEv(b, { x, y: f.m * x + f.b }))))
    for (const s of [ex.scene, ...ex.steps.map(st => st.scene)].filter(s => s?.kind === 'plane')) {
      for (const sh of s.shade ?? []) {
        const c = boundary(sh.f); assert.ok(c, `${ex.start}: a shading without its inequality`)
        assert.ok(holds(c, { x: 1, y: sh.f.m + sh.f.b + (sh.side === 'above' ? 0.5 : -0.5) }), `${ex.start}: ${c.join(' ')} shaded ${sh.side}`)
      }
      for (const g of s.fns ?? []) { const c = boundary(g.f); if (c) assert.equal(!!g.dashed, ['<', '>'].includes(c[1]), `${c.join(' ')} dashed`) }
      for (const p of (s.points ?? []).filter(p => p.tone === 'good')) assert.ok(chains.every(c => holds(c, p)), `(${p.x}, ${p.y}) is in the overlap`)
    }
  }
})
