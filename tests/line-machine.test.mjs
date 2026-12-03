// node --test tests/line-machine.test.mjs — Number Line and Function Machine logic (src/components/scene/lineLogic.ts),
// and every lesson config of both games checked against the maths.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { readSet, moveOf, inSet, sample, endsOf, absText, absLine, lineConfig, exampleFor, readOps, run, ruleText, ruleAt, sameRule, opText,
  machineConfig, stepOp, stepCards, cardMiss, term, nthRules, ruleMiss, matches, frac, sup, sub } from '../src/components/scene/lineLogic.ts'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { allLessons } = await import('../src/data/topics.ts')

test('inequality lines read as sets of the lettered side', () => {
  assert.deepEqual(readSet('x > −5'), { what: 'x', set: [{ from: -5, closedFrom: false }] })
  assert.deepEqual(readSet('−2x < 10'), { what: '−2x', set: [{ to: 10, closedTo: false }] })
  assert.deepEqual(readSet('3 ≥ x'), { what: 'x', set: [{ to: 3, closedTo: true }] })
  assert.deepEqual(readSet('−4 ≤ 2x < 4'), { what: '2x', set: [{ from: -4, to: 4, closedFrom: true, closedTo: false }] })
  assert.deepEqual(readSet('5 > x ≥ −1'), { what: 'x', set: [{ from: -1, to: 5, closedFrom: true, closedTo: false }] })
  assert.deepEqual(readSet('x ≤ −2 | x ≥ 8').set, [{ to: -2, closedTo: true }, { from: 8, closedFrom: true }])
  assert.equal(readSet('|x − 3| ≥ 5').what, '|x − 3|')
  assert.equal(readSet('x ≥ 5/2').set[0].from, 2.5)
  assert.equal(readSet('3x + 5 = 20').set[0].from, 20)
  assert.equal(readSet('2x + 1'), null)
  assert.equal(readSet('x < y'), null)
})

test('a both-sides move as a map of the line', () => {
  assert.deepEqual(moveOf('−3'), { k: 1, d: 3 })
  assert.deepEqual(moveOf('+3'), { k: 1, d: -3 })
  assert.deepEqual(moveOf('÷(−2)'), { k: -2, d: 0 })
  assert.deepEqual(moveOf('×2'), { k: 0.5, d: 0 })
  assert.equal(moveOf('÷0'), null)
  assert.equal(moveOf(undefined), null)
})

test('test values, ends and membership', () => {
  const s = readSet('x > −5').set
  assert.ok(inSet(s, 0) && !inSet(s, -5) && inSet(s, -4.9))
  assert.equal(sample(s), 0)
  assert.equal(sample(readSet('x ≥ 3').set), 3)
  assert.equal(sample(readSet('x < −2').set), -3)
  assert.deepEqual(endsOf(readSet('x ≤ −2 | x ≥ 8').set), [{ v: -2, closed: true }, { v: 8, closed: true }])
  assert.equal(absText(3), '|x − 3|')
  assert.equal(absText(-2), '|x + 2|')
  assert.equal(absText(0), '|x|')
  assert.equal(absLine({ center: 3, dist: 5, region: 'outside', strict: false }), '|x − 3| ≥ 5')
  assert.equal(absLine({ center: 0, dist: 4, region: 'inside', strict: true }), '|x| < 4')
  assert.equal(absLine({ center: 1, dist: 2, region: 'eq', strict: false }), '|x − 1| = 2')
})

test('old Part 1 number line configs map onto the new modes', () => {
  assert.deepEqual(lineConfig({ mode: 'place2', target: -4, target2: -6, min: -10, max: 10 }), { mode: 'place', min: -10, max: 10, targets: [-4, -6], distance: true })
  assert.deepEqual(lineConfig({ mode: 'inequality', target: 2, min: -5, max: 10 }, 'Place the boundary for x > 2 and shade the solution side.'),
    { mode: 'inequality', min: -5, max: 10, rel: '>', value: 2 })
  const solve = lineConfig({ mode: 'inequality', target: -5, min: -10, max: 10 }, 'Solve −2x < 10 and place the new boundary on the line.')
  assert.equal(solve.mode, 'solve')
  assert.deepEqual(solve.example.steps.map(s => [s.sym, s.math]), [['÷(−2)', 'x > −5']])
  assert.deepEqual(lineConfig({ mode: 'interval', target: -2, target2: 2, min: -6, max: 6 }), { mode: 'interval', min: -6, max: 6, from: -2, to: 2, closedFrom: true, closedTo: false })
  assert.deepEqual(lineConfig({ mode: 'abs', min: -5, max: 11, center: 3, dist: 5, region: 'outside' }), { mode: 'abs', min: -5, max: 11, center: 3, dist: 5, region: 'outside', strict: false })
  assert.equal(lineConfig({ mode: 'inequality', rel: '≤', value: 4 }).rel, '≤')
})

test('generated inequality examples', () => {
  const e = exampleFor('2x + 3 < 7')
  assert.deepEqual(e.steps.map(s => [s.sym, s.focus, s.math]), [['−3', '+ 3', '2x < 4'], ['÷2', '2x', 'x < 2']])
  assert.equal(e.check.math, '2(0) + 3 < 7')
  const f = exampleFor('−4x − 2 ≥ 10')
  assert.deepEqual(f.steps.map(s => s.math), ['−4x ≥ 12', 'x ≤ −3'])
  assert.equal(f.check.math, '−4(−3) − 2 ≥ 10')
  assert.equal(exampleFor('x + 4 ≤ 9').steps.length, 1)
  assert.equal(exampleFor('x² < 4'), null)
})

test('machine pipelines', () => {
  assert.deepEqual(readOps([['×', 4], ['-', 3], ['?', 1], ['+']]), [['×', 4], ['−', 3]])
  assert.deepEqual(run([['×', 3], ['+', 2]], 1), [1, 3, 5])
  assert.equal(ruleText([['×', 4], ['−', 3]]), '4x − 3')
  assert.equal(ruleText([['+', 2], ['×', 3]]), '3(x + 2)')
  assert.equal(ruleText([['×', 0], ['+', 5]]), '5')
  assert.equal(ruleText([['÷', 2]]), 'x/2')
  assert.equal(ruleText([['×', 4], ['÷', 2]]), '2x')
  assert.equal(ruleText([['+', 1], ['^', 2]]), '(x + 1)²')
  assert.equal(ruleAt('4x − 3', 2), '4(2) − 3')
  assert.equal(ruleAt('x²', -2), '(−2)²')
  assert.equal(ruleAt('3(x + 2)', 1), '3(1 + 2)')
  assert.ok(sameRule([['×', 2], ['+', 2]], [['+', 1], ['×', 2]], [0, 1, 5]))
  assert.equal(opText(['÷', 2]), '÷2')
  assert.equal(opText(['^', 2]), '²')
})

test('old Part 1 machine configs map onto the new modes', () => {
  const d = machineConfig({ rule: '3x+2', a: 3, b: 2 })
  assert.equal(d.mode, 'discover')
  assert.deepEqual(d.ops, [['×', 3], ['+', 2]])
  assert.deepEqual(d.cards, [['×', 3], ['+', 2], ['×', 2], ['+', 3], ['−', 2]])
  assert.deepEqual(machineConfig({ rule: 'growth', a: 2, b: 3 }), { mode: 'growth', start: 100, rate: 0.05, years: 5 })
  assert.deepEqual(machineConfig({ mode: 'relation', machines: [{ const: 5 }, { multi: true }, { ops: [['×', 2]] }] }).machines,
    [{ const: 5 }, { multi: true }, { ops: [['×', 2]] }])
  assert.deepEqual(machineConfig({ mode: 'sequence', kind: 'geom', a1: 3, r: 2 }), { mode: 'sequence', kind: 'geom', a1: 3, step: 2, classify: false })
})

test('step machines and nth-term rules', () => {
  assert.deepEqual(stepOp('geom', 0.5), ['÷', 2])
  assert.deepEqual(stepOp('arith', -6), ['−', 6])
  const g = stepCards('geom', 3, 2)
  assert.ok(g.some(c => c[0] === '+' && c[1] === 3), 'a card that fits only the first step')
  assert.equal(cardMiss(['+', 3], [3, 6, 12]).join(), '6,9,12')
  assert.equal(cardMiss(['×', 2], [3, 6, 12]), null)
  assert.deepEqual([1, 2, 3, 4].map(i => term('arith', 5, 3, i)), [5, 8, 11, 14])
  assert.deepEqual([1, 2, 3, 4].map(i => term('geom', 3, 2, i)), [3, 6, 12, 24])
  for (const [kind, a1, k] of [['arith', 5, 3], ['geom', 3, 2], ['arith', 30, -6], ['geom', 80, 0.5], ['arith', 3, 3]]) {
    const rules = nthRules(kind, a1, k)
    assert.equal(rules.filter(r => r.right).length, 1)
    assert.ok(rules.length >= 2)
    for (const r of rules) assert.equal(ruleMiss(r, kind, a1, k) === null, r.right, r.text)
  }
  assert.ok(nthRules('arith', 5, 3).some(r => r.right && r.text === 'aₙ = 5 + 3(n − 1)'))
  assert.ok(nthRules('geom', 3, 2).some(r => r.right && r.text === 'aₙ = 3·2ⁿ⁻¹'))
})

test('typed predictions and number text', () => {
  assert.ok(matches('1/4', 0.25) && matches('0.25', 0.25) && matches('−3', -3) && matches('-3', -3))
  assert.ok(!matches('0.3', 0.25) && !matches('', 1))
  assert.ok(matches('115.76', 115.7625, true) && !matches('115.77', 115.7625, true) && !matches('115.76', 115.7625))
  assert.equal(frac(0.25), '1/4')
  assert.equal(frac(-0.5), '−1/2')
  assert.equal(frac(110.25), '110.25')
  assert.equal(sup(-2), '⁻²')
  assert.equal(sub(12), 'a₁₂')
})

/* ---------- every lesson config, against the maths ---------- */

const games = kind => allLessons().map(x => x.lesson).filter(l => l.interactive.kind === kind)
// Apply a both-sides symbol to a number: −3, +3, ÷2, ÷(−2), ×(−1), ×2.
function applySym(sym, v) {
  const m = /^([+−×÷])\(?([−-]?\d+(?:\.\d+)?)\)?$/.exec(sym)
  if (!m) return null
  const k = Number(m[2].replace('−', '-'))
  return m[1] === '+' ? v + k : m[1] === '−' ? v - k : m[1] === '×' ? v * k : v / k
}

// The move that undoes a symbol: −3 ↔ +3, ÷2 ↔ ×2.
const undo = sym => ({ '+': '−', '−': '+', '×': '÷', '÷': '×' })[sym[0]] + sym.slice(1)

test('every number line game is winnable and right', () => {
  const ids = []
  for (const l of games('numberline')) {
    const c = lineConfig(l.interactive.params, l.interactive.goal.en)
    ids.push(`${l.id}:${c.mode}`)
    const inRange = (v, what) => assert.ok(v >= c.min && v <= c.max, `${l.id}: ${what} ${v} is off the line ${c.min}…${c.max}`)
    assert.ok(c.min < c.max, l.id)
    if (c.mode === 'place') c.targets.forEach(t => inRange(t, 'target'))
    if (c.mode === 'inequality') inRange(c.value, 'boundary')
    if (c.mode === 'interval') { inRange(c.from, 'left end'); inRange(c.to, 'right end'); assert.ok(c.from < c.to, l.id) }
    if (c.mode === 'abs') { inRange(c.center - c.dist, 'left point'); inRange(c.center + c.dist, 'right point'); assert.ok(c.dist > 0, l.id) }
    if (c.mode === 'solve') {
      const lines = [c.example.start, ...c.example.steps.map(s => s.math)]
      const sets = lines.map(x => readSet(x))
      sets.forEach((s, i) => { assert.ok(s, `${l.id}: line ${lines[i]} reads as a set`); endsOf(s.set).forEach(e => inRange(e.v, `end of ${lines[i]}`)) })
      c.example.steps.forEach((s, i) => {
        const before = endsOf(sets[i].set).map(e => applySym(s.sym, e.v)).sort((a, b) => a - b), after = endsOf(sets[i + 1].set).map(e => e.v)
        assert.deepEqual(before.map(v => Math.round(v * 1e6) / 1e6), after, `${l.id}: ${lines[i]} ${s.sym} gives ${lines[i + 1]}`)
        // The same test value is in both sets, transformed: the step keeps the solution set.
        const t = sample(sets[i + 1].set)
        assert.ok(inSet(sets[i].set, Math.round(applySym(undo(s.sym), t) * 1e6) / 1e6), `${l.id}: ${t} stays a solution through ${s.sym}`)
      })
    }
  }
  // Part 1 1.1, 3.1, 3.2, 3.3 and Part 2 8.3 at least.
  for (const want of ['1.1:place', '3.1:inequality', '3.2:solve', '3.3:interval', '8.3:abs']) assert.ok(ids.includes(want), `${want} in ${ids}`)
})

test('every machine game is winnable and right', () => {
  const ids = []
  for (const l of games('machine')) {
    const c = machineConfig(l.interactive.params)
    ids.push(`${l.id}:${c.mode}`)
    if (c.mode === 'discover' || c.mode === 'notation') {
      assert.ok(c.ops.length >= 1 && c.ops.length <= 3, l.id)
      for (const o of c.ops) assert.ok(c.cards.some(k => k[0] === o[0] && k[1] === o[1]), `${l.id}: card for ${opText(o)}`)
      // The rule in the hint or goal, if one is written there, is the machine's.
      const said = /f\(x\) = ([^.,;]+)/.exec(l.interactive.hint.en + ' ' + l.interactive.goal.en)
      if (said && !said[1].includes('…')) assert.equal(said[1].trim(), ruleText(c.ops), l.id)
    }
    if (c.mode === 'relation') {
      assert.ok(c.machines.length >= 2, l.id)
      assert.ok(c.machines.some(m => m.multi) && c.machines.some(m => !m.multi), `${l.id}: at least one of each answer`)
    }
    if (c.mode === 'sequence') {
      assert.ok(c.step !== 0 && (c.kind === 'arith' || c.step !== 1), l.id)
      const shown = [1, 2, 3].map(i => term(c.kind, c.a1, c.step, i))
      const cards = stepCards(c.kind, c.a1, c.step)
      assert.equal(cards.filter(k => cardMiss(k, shown) === null).length, 1, `${l.id}: exactly one card fits ${shown}`)
      const m = /starts at (\S+)/.exec(l.interactive.goal.en)
      if (m) assert.equal(Number(m[1]), c.a1, `${l.id}: the goal's first term`)
    }
    if (c.mode === 'power') {
      assert.ok(c.from > c.to && c.base > 1, l.id)
      const shown = [c.from, c.from - 1].map(e => c.base ** e)
      assert.equal(stepCards('power', shown[0], c.base).filter(k => cardMiss(k, shown) === null).length, 1, l.id)
    }
    if (c.mode === 'growth') assert.ok(c.start > 0 && c.rate !== 0 && c.rate > -1 && c.years >= 2, l.id)
  }
  for (const want of ['1.3:discover', '6.1:growth', '7.1:relation', '7.2:notation', '7.4:sequence', '9.1:power', '9.4:sequence']) assert.ok(ids.includes(want), `${want} in ${ids}`)
})
