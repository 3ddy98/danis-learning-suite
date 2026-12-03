// node --test tests/tiles-bar.test.mjs — Tile Lab, Bar Model and Phrase Builder: the maths in scene/tileLogic.ts,
// and every lesson config these games play, checked against the maths it should produce.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const T = await import('../src/components/scene/tileLogic.ts')
const { DEFAULT_SCENES } = await import('../src/components/interactive/phrases/scenes.ts')
const { allLessons } = await import('../src/data/topics.ts')

const terms = list => list.map(s => T.parseTile(s))

test('tiles read and write terms', () => {
  assert.deepEqual(terms(['3x', '−x', 'x²', '-5', '2']), [{ k: 'x', c: 3 }, { k: 'x', c: -1 }, { k: 'x2', c: 1 }, { k: 'u', c: -5 }, { k: 'u', c: 2 }])
  assert.equal(T.parseTile('3y'), null)
  assert.equal(T.termsText(terms(['3x', '2', '−x', '−5'])), '3x + 2 − x − 5')
  assert.equal(T.poly(1, 5, 6), 'x² + 5x + 6')
  assert.equal(T.poly(2, -1, 0), '2x² − x')
  assert.equal(T.linear(0, 4), '4')
  assert.equal(T.buildText(3, 1, 4, terms(['2x'])), '3(x + 4) + 2x')
  assert.equal(T.buildText(3, 1, -2, terms(['2x', '−3'])), '3(x − 2) + 2x − 3')
  assert.equal(T.termsText([]), '0')
})

test('checks substitute x', () => {
  assert.equal(T.valueAt(terms(['3x', '2', '−x', '−5']), 2), 1)
  assert.equal(T.valueAt(terms(['x²', '5x', '6']), 2), 20)
})

test('combining like terms counts zero pairs', () => {
  const ts = terms(['3x', '2', '−x', '−5'])
  assert.equal(T.combine(ts, 0, 1), null)
  const a = T.combine(ts, 0, 2)
  assert.deepEqual(a.terms, terms(['2x', '2', '−5']))
  assert.equal(a.pairs, 1)
  const b = T.combine(a.terms, 1, 2)
  assert.equal(T.termsText(b.terms), '2x − 3')
  assert.equal(b.pairs, 2)
  assert.ok(T.combined(b.terms))
  assert.equal(T.valueAt(b.terms, 7), T.valueAt(ts, 7))
  assert.deepEqual(T.combine(terms(['x', '−x']), 0, 1).terms, [])
})

test('area model regions and the product', () => {
  const rs = T.regions(1, 2, 1, 3)
  assert.deepEqual(rs.map(r => [r.id, r.tile, r.count]), [['xx', 'x2', 1], ['xd', 'x', 3], ['cx', 'x', 2], ['cd', 'u', 6]])
  assert.equal(T.productText(1, 2, 1, 3), '(x + 2)(x + 3)')
  assert.equal(T.productText(1, 3, 1, 3), '(x + 3)²')
  assert.equal(T.fillLine(rs, ['xx', 'xd', 'cx', 'cd']), 'x² + 3x + 2x + 6')
})

// Every factoring of ax² + bx + c into tiles: the x² tiles laid p × q and the units r × s fill a rectangle exactly
// when the gaps take b x-tiles.
const arrangements = (A, B, C) => T.factorPairs(A).flatMap(([p, q]) => T.factorPairs(C).filter(([r, s]) => T.gapTiles(p, q, r, s).total === B).map(([r, s]) => [p, q, r, s]))
test('factoring by filling gaps', () => {
  assert.deepEqual(T.gapTiles(2, 1, 1, 3), { right: 6, below: 1, total: 7 })
  assert.deepEqual(T.gapTiles(1, 2, 1, 3), { right: 3, below: 2, total: 5 })
  // The same rectangle either way round: (2x + 1)(x + 3) and (x + 3)(2x + 1).
  assert.deepEqual(arrangements(2, 7, 3), [[1, 2, 3, 1], [2, 1, 1, 3]])
  assert.deepEqual(arrangements(1, 5, 6), [[1, 1, 2, 3], [1, 1, 3, 2]])
  assert.equal(`${T.factorText(2, 1)}${T.factorText(1, 3)}`, '(2x + 1)(x + 3)')
})

test('squares, the crossing and the usage step', () => {
  assert.deepEqual([36, 20, 35, 1].map(T.largestSquare), [6, 4, 5, 1])
  assert.deepEqual(T.crossing({ fixed: 30, per: 0.1 }, { fixed: 50, per: 0.05 }), { x: 400, cost: 70 })
  assert.equal(T.crossing({ fixed: 1, per: 2 }, { fixed: 3, per: 2 }), null)
  assert.equal(T.usageStep(400), 50)
  assert.equal(400 % T.usageStep(400), 0)
})

test('phrase slots fill the equation', () => {
  const sc = DEFAULT_SCENES[0]
  const slots = T.phraseSlots(sc.build, sc.parts.map(p => p.sym))
  const none = sc.parts.map(() => false)
  assert.equal(T.slotLine(sc.build, slots, none), '? = ?')
  assert.equal(T.slotLine(sc.build, slots, [true, false, false, false]), '4? = ?')
  assert.equal(T.slotLine(sc.build, slots, sc.parts.map(() => true)), '4x = 86')
})

// Every lesson's config: the numbers make the maths the lesson promises.
const close = (a, b) => Math.abs(a - b) < 1e-9
const en = v => (Array.isArray(v) ? v[0] : v?.en ?? v ?? '')
const sceneOk = sc => {
  const slots = T.phraseSlots(sc.build, sc.parts.map(p => p.sym))
  sc.parts.forEach((p, i) => assert.ok(!p.sym || slots[i], `“${p.sym}” is not in ${sc.build}`))
  // Everything in the equation but = and spaces comes from a phrase.
  const left = [...sc.build].filter((ch, i) => !/[\s=]/.test(ch) && !slots.some(r => r && i >= r[0] && i < r[1]))
  assert.deepEqual(left, [], `${sc.build}: no phrase gives ${left.join('')}`)
  assert.ok(sc.parts.some(p => p.sym === 'x'), `${sc.build}: no phrase is x`)
  assert.ok(en(sc.unknown).trim(), 'the unknown is named')
}
const CHECKS = {
  tiles: (p, goal) => {
    const mode = p.mode ?? 'build'
    if (mode === 'build') {
      const k = p.k ?? p.groups, x = p.x ?? p.xt / p.groups, u = p.u ?? p.ut / p.groups
      const extra = [{ k: 'x', c: p.extra?.x ?? 0 }, { k: 'u', c: p.extra?.u ?? 0 }].filter(t => t.c)
      assert.ok(Number.isInteger(k) && k >= 2 && [x, u, ...extra.map(t => t.c)].every(Number.isInteger), 'whole groups and extra tiles')
      assert.ok(goal.includes(T.buildText(k, x, u, extra)), `goal names ${T.buildText(k, x, u, extra)}`)
    } else if (mode === 'combine') {
      assert.ok((p.terms ?? []).every(s => T.parseTile(String(s))), 'terms are tiles')
    } else if (mode === 'area') {
      const [a, c] = p.f1 ?? [1, p.a], [b, d] = p.f2 ?? [1, p.b]
      const A = a * b, B = a * d + b * c, C = c * d
      if (p.ask === 'factors') {
        assert.ok(c > 0 && d > 0, 'factors needs positive whole numbers')
        assert.ok(arrangements(A, B, C).length > 0, `${T.poly(A, B, C)} makes a rectangle`)
      }
      const named = [T.productText(a, c, b, d), T.poly(A, B, C), `${A} x²-tiles, ${B} x-tiles and ${C} unit tiles`]
      assert.ok(named.some(t => goal.includes(t)), `goal names one of ${named.join(' / ')}`)
    } else if (mode === 'gcf') {
      const g = T.gcd(p.a, p.b)
      assert.ok(g > 1, `${p.a}x + ${p.b} has a common factor`)
      if (p.k !== undefined) assert.equal(p.k, g)
      if (/into (\d+)/.test(goal)) assert.equal(Number(/into (\d+)/.exec(goal)[1]), g)
    } else if (mode === 'difference') {
      assert.ok(Number.isInteger(p.n) && p.n >= 1)
      assert.ok(goal.includes(`${p.n} × ${p.n}`), `goal names the ${p.n} × ${p.n} corner`)
    } else if (mode === 'complete') {
      assert.ok(Number.isInteger(p.b) && p.b > 0 && p.b % 2 === 0, 'b is even, so the corner is a whole square')
      assert.ok(goal.includes(`x² + ${p.b}x`), `goal names x² + ${p.b}x`)
    } else if (mode === 'square') {
      for (const n of [p.n].flat()) assert.ok(Number.isInteger(n) && n >= 1 && n <= 100 && goal.includes(String(n)), `square of ${n}`)
    } else assert.fail(`unknown tiles mode ${mode}`)
  },
  budget: (p, goal) => {
    const fixed = p.fixed ?? 0
    if (p.mode === 'equation') {
      const x = ((p.total ?? p.target) - fixed) / p.per
      assert.ok(x > 0 && Number.isInteger(x), `whole answer, got ${x}`)
      assert.ok(goal.includes(`$${p.total ?? p.target}`), 'goal names the total')
    } else if (p.mode === 'ceiling') {
      assert.ok(Math.floor(((p.limit ?? p.target) - fixed) / p.per) >= 1, 'at least one fits')
      assert.ok(goal.includes(`$${p.limit ?? p.target}`), 'goal names the limit')
    } else if (p.mode === 'compare') {
      const a = p.a ?? { fixed: 30, per: 0.1 }, b = p.b ?? { fixed: 50, per: 0.05 }
      const cross = T.crossing(a, b)
      assert.ok(cross && cross.x > 0, 'the plans cross')
      assert.ok(close(cross.x % T.usageStep(cross.x), 0), 'the stepper lands on the crossing')
      if (!p.a && p.target !== undefined) assert.equal(cross.x, p.target)
    } else assert.fail(`unknown budget mode ${p.mode}`)
  },
  translate: p => (p.scenes ?? DEFAULT_SCENES).forEach(sceneOk),
}

test('every Tile Lab, Bar Model and Phrase Builder config adds up', () => {
  let n = 0
  for (const { lesson } of allLessons()) {
    const ia = lesson.interactive
    if (!ia || !CHECKS[ia.kind]) continue
    n++
    try { CHECKS[ia.kind](ia.params ?? {}, en(ia.goal).replace(/\\[a-z]+/g, '')) } catch (e) { e.message = `${lesson.id}: ${e.message}`; throw e }
  }
  assert.ok(n >= 13, `found ${n} lessons`)
})

test('the default phrase scenes solve to sensible numbers', () => {
  DEFAULT_SCENES.forEach(sceneOk)
  const solve = b => { const [l, r] = b.split(' = '); return /x$/.test(l) && l !== 'x' ? Number(r) / Number(l.slice(0, -1)) : Function(`return ${r.replace('×', '*')}`)() }
  assert.deepEqual(DEFAULT_SCENES.map(s => solve(s.build)), [21.5, 1.4, 450, 3, 20])
})
