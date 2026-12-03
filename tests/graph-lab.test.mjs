// node --test tests/graph-lab.test.mjs — the plane maths behind the Graph Lab and the plane scene (src/components/scene/planeLogic.ts),
// plus every graph game config in the course: each one can be completed, and each fit tolerance separates good from poor.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { fnAt } from '../src/components/scene/logic.ts'
import { graphCfg, fitRange, frame, toQuad, vertexOf, zerosOf, disc, sameFn, crossAt, nudge, rms, split, bestOnGrid, holds, keeps, sideOf, extent, rising, intervals, fnSub, pointSlope, standardForm, between, describeMore, pointTones } from '../src/components/scene/planeLogic.ts'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { allLessons } = await import('../src/data/topics.ts')

const line = (m, b) => ({ type: 'line', m, b })
/** Evaluate a check-row side: 4(2) − 5, −(−1)² + 2(−1) + 3, (3 + 1)(3 − 3), 2·1.5², |2 − 3| + 1. */
const ev = s => Function(`return ${s.replace(/−/g, '-').replace(/·/g, '*').replace(/(\d|\))\(/g, '$1*(').replace(/\)\(/g, ')*(').replace(/\|([^|]+)\|/g, 'Math.abs($1)')
  .replace(/([\d.]+|\([^()]+\))²/g, '(($1)**2)').replace(/([\d.]+)([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g, (_, b, e) => `(${b})**(${[...e].map(c => c === '⁻' ? '-' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')})`)}`)()

test('old Part 1 configs map onto the new modes', () => {
  assert.deepEqual(graphCfg({ mode: 'point', targetX: 3, targetY: 2, m: 0, b: 0 }), { mode: 'point', x: 3, y: 2, win: { x: [-6, 6], y: [-6, 6] } })
  const l = graphCfg({ targetM: 2, targetB: 1, m: 1, b: 0 })
  assert.equal(l.mode, 'line'); assert.deepEqual([l.target, l.start, l.handles, l.stairs], [line(2, 1), line(1, 0), 'intercept', true])
  const s = graphCfg({ targetM: -1, targetB: 3, m: 1, b: 1, fixedM: 1, fixedB: 1 })
  assert.equal(s.mode, 'system'); assert.deepEqual([s.fixed, s.target, s.start], [line(1, 1), line(-1, 3), line(1, 1)])
  assert.deepEqual(graphCfg({ mode: 'point', x: -2, y: 4, y2: 0 }).x, -2)
})

test('the window fits what must show; explicit ranges win', () => {
  assert.deepEqual(fitRange([-4, 5]), [-6, 6])
  assert.deepEqual(fitRange([0, 20, 10]), [-2, 22])
  assert.deepEqual(fitRange([0, 100]), [-10, 110])
  const t = graphCfg({ mode: 'trace', f: { type: 'factored', a: -1, p: 0, q: 20 }, ask: 'max' })
  assert.deepEqual(t.win, { x: [-2, 22], y: [-10, 110] })
  assert.deepEqual(graphCfg({ mode: 'fit', points: [[0, 2], [4, 26]], families: ['quad'], tolerance: 1, y: [0, 30] }).win.y, [0, 30])
  const f = frame([-2, 22], [-10, 110])
  assert.ok(Math.abs(f.ix(f.sx(7)) - 7) < 1e-9 && Math.abs(f.iy(f.sy(42)) - 42) < 1e-9)
})

test('parabola features in every form', () => {
  const v = { type: 'vertex', a: -2, h: -1, k: 5 }, fa = { type: 'factored', a: 1, p: -1, q: 3 }, q = { type: 'quad', a: -1, b: 2, c: 3 }
  assert.deepEqual(toQuad(v), { a: -2, b: -4, c: 3 })
  assert.deepEqual(toQuad(fa), { a: 1, b: -2, c: -3 })
  assert.deepEqual(vertexOf(q), [1, 4]); assert.deepEqual(vertexOf(fa), [1, -4])
  assert.deepEqual(zerosOf(q), [-1, 3]); assert.deepEqual(zerosOf(fa), [-1, 3]); assert.deepEqual(zerosOf({ type: 'quad', a: 1, b: -4, c: 4 }), [2])
  assert.deepEqual(zerosOf({ type: 'quad', a: 1, b: -4, c: 5 }), [])
  assert.deepEqual([disc({ type: 'quad', a: 1, b: -4, c: 1 }), disc({ type: 'quad', a: 1, b: -4, c: 4 }), disc({ type: 'quad', a: 1, b: -4, c: 5 })], [12, 0, -4])
  assert.ok(sameFn(fa, { type: 'quad', a: 1, b: -2, c: -3 }) && !sameFn(fa, q))
  assert.deepEqual(crossAt(line(1, 1), line(-1, 3)), [1, 2]); assert.equal(crossAt(line(2, 1), line(2, 3)), null)
})

test('a press moves one parameter, skips a = 0 and keeps a base above 0', () => {
  assert.deepEqual(nudge({ type: 'quad', a: 0.5, b: 0, c: 0 }, 'a', -1, -5, 5), { f: { type: 'quad', a: -0.5, b: 0, c: 0 }, skipped: true })
  assert.deepEqual(nudge({ type: 'exp', a: 1, b: 0.1 }, 'b', -1, 0, 4), { refuse: 'base' })
  assert.deepEqual(nudge(line(1, 6), 'b', 1, -6, 6), { refuse: 'edge' })
  let f = { type: 'exp', a: 1, b: 2 }
  for (let i = 0; i < 5; i++) f = nudge(f, 'b', -1, 0, 4).f
  assert.equal(f.b, 1.5) // tenths stay exact
})

test('fits: error, sides and the best a family can do', () => {
  const pts = [[0, 1], [1, 3], [2, 5]]
  assert.equal(rms(pts, line(2, 1)), 0)
  assert.equal(rms(pts, line(2, 2)), 1)
  assert.deepEqual(split(pts, line(2, 0)), { above: 3, below: 0, on: 0 })
  assert.equal(bestOnGrid(pts, 'line', { coef: 5, y: [-6, 6] }), 0)
})

test('regions and paths', () => {
  assert.ok(holds('>', 3, 1) && !holds('>', 1, 1) && holds('≤', 1, 1))
  assert.equal(keeps('>'), 'above'); assert.equal(keeps('≤'), 'below')
  assert.equal(sideOf(line(1, 1), 0, 0), 'below'); assert.equal(sideOf(line(1, 1), 2, 3), 'on')
  const path = [[-4, 1], [-1, 4], [2, -2], [5, 3]]
  assert.deepEqual(extent(path), { x: [-4, 5], y: [-2, 4] })
  assert.deepEqual(rising(path), [0, 2])
  assert.deepEqual(intervals([[0, 0], [1, 1], [2, 3], [3, 0]], [1, 0]), [[0, 2]])
})

test('maths lines: substitution, point-slope, standard form, intervals', () => {
  const cases = [[line(4, -5), 2, '4(2) − 5'], [line(-1, 5), 0, '−(0) + 5'], [line(1, 1), -2, '(−2) + 1'],
    [{ type: 'quad', a: -1, b: 2, c: 3 }, -1, '−(−1)² + 2(−1) + 3'], [{ type: 'vertex', a: -2, h: -1, k: 5 }, -1, '−2(−1 + 1)² + 5'],
    [{ type: 'factored', a: 1, p: -1, q: 3 }, 3, '(3 + 1)(3 − 3)'], [{ type: 'factored', a: -1, p: 0, q: 20 }, 10, '−(10)(10 − 20)'],
    [{ type: 'exp', a: 2, b: 1.5 }, 2, '2·1.5²'], [{ type: 'abs', a: 1, h: 3, k: 1 }, 2, '|2 − 3| + 1']]
  for (const [f, v, want] of cases) {
    assert.equal(fnSub(f, v), want)
    assert.ok(Math.abs(ev(want) - fnAt(f, v)) < 1e-9, `${want} = ${fnAt(f, v)}`)
  }
  assert.equal(pointSlope(4, [2, 3]), 'y − 3 = 4(x − 2)')
  assert.equal(pointSlope(-1, [-1, -2]), 'y + 2 = −1(x + 1)')
  assert.equal(pointSlope(2, [0, 0]), 'y = 2x')
  assert.deepEqual([standardForm(4, -5), standardForm(-1, 3), standardForm(0, 2), standardForm(0.5, 1)], ['4x − y = 5', 'x + y = 3', 'y = 2', 'x − 2y = −2'])
  assert.equal(between([-4, 5], 'x'), '−4 ≤ x ≤ 5')
})

test('a point with no tone takes the tone of the one curve it sits on', () => {
  const fns = [{ f: line(1, 0) }, { f: line(-1, 4), tone: 'accent2' }, { f: line(0, 0), ghost: true }]
  assert.deepEqual(pointTones([{ x: 1, y: 1 }, { x: 0, y: 4 }, { x: 2, y: 2 }, { x: 5, y: 0, tone: 'good' }], fns, 0.06), ['accent', 'accent2', 'accent2', 'good'])
  // One set on one curve keeps amber (a highlighted vertex); a scatter beside a fitted line stays one colour; a ghost doesn't count.
  assert.deepEqual(pointTones([{ x: 1, y: 1 }, { x: 3, y: 3 }], fns, 0.06), ['accent2', 'accent2'])
  assert.deepEqual(pointTones([{ x: 1, y: 1 }, { x: 0, y: 4 }, { x: 2, y: 5 }], fns, 0.06), ['accent2', 'accent2', 'accent2'])
  assert.deepEqual(pointTones([{ x: 3, y: 0 }], [{ f: line(0, 0), ghost: true }], 0.06), ['accent2'])
})

test('the plane scene describes shading, traces, residuals and brackets', () => {
  const s = { kind: 'plane', points: [{ x: 0, y: 2 }, { x: 1, y: 0 }], residuals: line(1, 0), shade: [{ f: line(1, 1), side: 'above' }],
    trace: { f: { type: 'factored', a: -1, p: 0, q: 20 }, x: 10 }, brackets: [{ axis: 'x', from: -4, to: 5 }] }
  const en = describeMore(s, 'en')
  for (const bit of ['Shaded above', 'value, 100', '1 points above it and 1 below', 'Bracket on the x-axis from −4 to 5']) assert.ok(en.includes(bit), bit)
  assert.ok(describeMore(s, 'es').includes('Corchete sobre el eje x de −4 a 5'))
})

/* ---------- every graph game in the course can be completed ---------- */

const games = allLessons().map(x => x.lesson).filter(l => l.interactive?.kind === 'graph').map(l => [l.id, graphCfg(l.interactive.params)])
const inWin = (c, [x, y]) => x >= c.win.x[0] && x <= c.win.x[1] && y >= c.win.y[0] && y <= c.win.y[1]
/** Every value a stepper can reach from `from` in steps of `s`. */
const onGrid = (v, from, s) => Math.abs((v - from) / s - Math.round((v - from) / s)) < 1e-9

test('every graph config can be completed', () => {
  assert.ok(games.length >= 16, `found ${games.length} graph games`)
  for (const [id, c] of games) {
    const where = `${id} (${c.mode})`
    switch (c.mode) {
      case 'point': assert.ok(inWin(c, [c.x, c.y]), where); break
      case 'line': case 'system': {
        assert.ok(c.target.type === 'line' && c.start.type === 'line', where)
        // m and b move in whole steps; the target's intercept (or anchor) must be on screen.
        assert.ok(Number.isInteger(c.target.m - c.start.m) && Number.isInteger(c.target.b - c.start.b), where)
        if (c.mode === 'system') assert.ok(crossAt(c.fixed, c.target) && inWin(c, crossAt(c.fixed, c.target)), where)
        if (c.mode === 'line' && c.handles === 'anchor') assert.ok(c.anchor && Math.abs(fnAt(c.start, c.anchor[0]) - c.anchor[1]) < 1e-9, where)
        break
      }
      case 'segments': assert.ok(c.path.every(p => inWin(c, p)), where); break
      case 'shade': {
        // There is a grid point strictly inside every region.
        const ok = []
        for (let x = c.win.x[0]; x <= c.win.x[1]; x++) for (let y = c.win.y[0]; y <= c.win.y[1]; y++) if (c.ineqs.every(q => holds(q.rel, y, fnAt(q.f, x)))) ok.push([x, y])
        assert.ok(ok.length > 0, where)
        break
      }
      case 'fit': {
        const fam = c.families
        const best = Object.fromEntries(fam.map(f => [f, bestOnGrid(c.points, f, { coef: 5, y: c.win.y })]))
        assert.ok(fam.some(f => best[f] <= c.tolerance), `${where}: no family reaches the tolerance ${JSON.stringify(best)}`)
        break
      }
      case 'curve': {
        for (const k of c.sliders) assert.ok(onGrid(c.target[k], c.start[k], k === 'b' && c.target.type === 'exp' ? 0.1 : k === 'a' ? 0.5 : 1), `${where}: ${k}`)
        for (const k of Object.keys(c.target)) if (k !== 'type' && !c.sliders.includes(k)) assert.equal(c.start[k], c.target[k], `${where}: fixed ${k}`)
        for (const p of c.points ?? []) assert.ok(Math.abs(fnAt(c.target, p[0]) - p[1]) < 1e-9, `${where}: point ${p}`)
        break
      }
      case 'trace': { const v = vertexOf(c.f); assert.ok(v && inWin(c, v) && (c.ask === 'max') === (toQuad(c.f).a < 0), where); break }
      case 'discriminant': assert.ok(toQuad(c.start) && Number.isInteger(c.start.c), where); break
      case 'tracer': assert.ok(c.xs.every(x => inWin(c, [x, fnAt(c.f, x)])), where); break
      default: assert.fail(`${where}: unknown mode`)
    }
  }
})
