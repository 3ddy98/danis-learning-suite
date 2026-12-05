// node --test tests/part1-u3-4.test.mjs — Part 1 units 3–4 (3.1–4.4) in the new format. Every example line, check row
// and picture is re-derived from the maths by an evaluator that shares no code with the lessons; every game is shown
// winnable with the engines' own pure modules. The last test plants single-value mistakes and shows each one is caught.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { U3_4 } = await import('../src/data/sat/part1/u3-4.ts')
const { allLessons } = await import('../src/data/topics.ts')
const { lineConfig, readSet, moveOf, endsOf, inSet } = await import('../src/components/scene/lineLogic.ts')
const { graphCfg } = await import('../src/components/scene/planeLogic.ts')
const { fnText, num } = await import('../src/components/scene/logic.ts')

const IDS = ['3.1', '3.2', '3.3', '3.4', '4.1', '4.2', '4.3', '4.4']

/* ---------- maths as written (−, ×, ÷, 2x, 3(1), (1/2)(4)) to a number ---------- */
function js(s) {
  let t = s.replace(/\$/g, '').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/')
  t = t.replace(/(^|[(\s])-(?=[\da-zA-Z(])/g, '$1-1*') // a leading minus: −2x is −1·2x
  return t.replace(/([\d.a-zA-Z)])\s*(?=[a-zA-Z(])/g, '$1*') // implicit products: 2x, 3(1), )(
}
const ev = (s, vars = {}) => new Function(...Object.keys(vars), `return (${js(s)})`)(...Object.values(vars))
const close = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b))
const numeric = s => { try { return Number.isFinite(ev(s)) } catch { return false } }
const REL = / (=|<|>|≤|≥) /
const CMP = { '=': close, '<': (a, b) => a < b && !close(a, b), '>': (a, b) => a > b && !close(a, b), '≤': (a, b) => a < b || close(a, b), '≥': (a, b) => a > b || close(a, b) }
const hasRel = s => REL.test(s)
/** A chain such as 70 ≤ G ≤ 99 holds. */
function chain(piece, vars) {
  const bits = piece.split(REL)
  assert.ok(bits.length >= 3, `"${piece}" has no relation`)
  for (let i = 1; i < bits.length; i += 2) if (!CMP[bits[i]](ev(bits[i - 1], vars), ev(bits[i + 1], vars))) return false
  return true
}
/** A whole line: " | " is or, ", " is and. */
const truth = (line, vars = {}) => line.split(' | ').some(br => br.split(', ').every(p => chain(p, vars)))
const grid = (lo, hi, s = 0.25) => Array.from({ length: Math.round((hi - lo) / s) + 1 }, (_, i) => lo + i * s)
const letter = s => s.match(/[a-zA-Z]/)?.[0]
const pairs = s => [...s.matchAll(/\((−?[\d.]+), (−?[\d.]+)\)/g)].map(m => [ev(m[1]), ev(m[2])])

/* ---------- number lines ---------- */

/** The values of a line's letter side that make it true (−2x < 10 is about the values of −2x); null for a line with
 *  no letter side or no relation. */
function sideSet(line) {
  let what = null
  const pieces = line.split(' | ').map(br => br.split(', '))
  if (pieces.flat().some(p => !hasRel(p))) return null
  const tpl = pieces.map(br => br.map(p => p.split(REL).map((bit, i) => {
    if (i % 2 || numeric(bit)) return bit
    assert.ok(what === null || what === bit, `"${line}" has two letter sides`)
    what = bit
    return 'u'
  }).join(' ')).join(', ')).join(' | ')
  return what === null ? null : { what, has: t => truth(tpl, { u: t }) }
}
/** The set a number line picture draws: inside the shading or on a closed circle. Test points (good, bad) don't count. */
function drawn(sc) {
  const pts = (sc.points ?? []).filter(p => p.tone !== 'good' && p.tone !== 'bad')
  return t => {
    const p = pts.find(q => close(q.v, t))
    if (p) return !p.open
    return (sc.shade ?? []).some(r => (r.from === undefined || t > r.from) && (r.to === undefined || t < r.to))
  }
}
function pictureIs(sc, line, where) {
  const s = sideSet(line)
  if (!s || !(sc.points?.length || sc.shade?.length)) return // a blank line: nothing drawn yet
  for (const r of sc.shade ?? []) for (const e of [r.from, r.to]) if (e !== undefined) assert.ok(sc.points?.some(p => p.v === e), `${where}: the shading ends at ${e} with no circle`)
  const d = drawn(sc)
  for (const t of grid(sc.min, sc.max)) assert.equal(d(t), s.has(t), `${where}: at ${t} the picture and "${line}" disagree`)
}
function applySym(sym, v) {
  const m = /^([+−×÷])\(?(−?[\d.]+)\)?$/.exec(sym ?? '')
  assert.ok(m, `"${sym}" is not a both-sides move`)
  const k = ev(m[2])
  return { '+': v + k, '−': v - k, '×': v * k, '÷': v / k }[m[1]]
}
const negative = sym => /^[×÷]\(?−/.test(sym ?? '')
/** v replaced by t in `line`, as 3(t), −(t), t/4 or t. */
const put = (line, v, t) => [`(${num(t)})`, num(t)].map(r => line.replace(new RegExp(`(?<=\\d)${v}`, 'g'), `(${num(t)})`).replaceAll(v, r))
/** The value the check row puts into `line`, if it is that line with a number put in. */
function checkValue(check, ...lines) {
  for (const m of check.matchAll(/−?\d+(?:\.\d+)?/g)) {
    const t = ev(m[0])
    if (lines.some(l => put(l, letter(l), t).includes(check))) return t
  }
  return null
}

function checkNumberLineExamples(id, D, { from = -40, to = 140 } = {}) {
  D[id].examples.forEach((ex, n) => {
    const key = `${id}/${n + 1}`
    const lines = [ex.start, ...ex.steps.map(s => s.math)]
    const vlines = lines.filter(l => hasRel(l) && letter(l))
    const v = letter(vlines[0]), final = vlines.at(-1)
    // Every letter line has the answer's solutions; a lone "x = −1" marks where the answer's truth changes.
    for (const l of vlines) {
      if (/^[a-zA-Z] = [^,|]+$/.test(l) && !/^[a-zA-Z] = /.test(final)) {
        const b = ev(l.split(' = ')[1])
        assert.notEqual(truth(final, { [v]: b - 0.25 }), truth(final, { [v]: b + 0.25 }), `${key}: ${l} is not the boundary of ${final}`)
      } else for (const t of grid(from, to)) assert.equal(truth(l, { [v]: t }), truth(final, { [v]: t }), `${key}: "${l}" and "${final}" differ at ${v} = ${t}`)
    }
    for (const l of lines.filter(l => hasRel(l) && !letter(l))) assert.ok(truth(l), `${key}: "${l}" is false`)
    if (!/[A-Za-z]{3}/.test(ex.answer.en)) for (const t of grid(from, to)) assert.equal(truth(ex.answer.en, { [v]: t }), truth(final, { [v]: t }), `${key}: the answer`)
    // The check row is true, and it puts a solution into the start (or the answer).
    assert.ok(truth(ex.check.math), `${key}: check ${ex.check.math} is false`)
    const t = checkValue(ex.check.math, ...vlines)
    if (t !== null) assert.ok(truth(final, { [v]: t }), `${key}: the check tests ${t}, which is not a solution`)
    else assert.ok(CHECK_FREE.includes(key), `${key}: the check row does not put a value into the line`)
    // Pictures: each one draws the line it stands beside; hops carry the move; only a negative × or ÷ mirrors.
    let sc = ex.scene
    lines.forEach((line, i) => {
      const step = ex.steps[i - 1]
      if (step?.scene) {
        for (const h of step.scene.hops ?? []) {
          assert.equal(h.label, step.sym, `${key} step ${i}: hop label`)
          assert.ok(sc.points?.some(p => p.v === h.from) && close(applySym(step.sym, h.from), h.to), `${key} step ${i}: hop ${h.from} → ${h.to}`)
        }
        assert.equal(!!step.scene.mirror, negative(step.sym), `${key} step ${i}: mirror only for a negative × or ÷`)
        sc = step.scene
      }
      pictureIs(sc, line, `${key} line ${i}`)
      for (const p of sc.points ?? []) if (p.tone === 'bad' || p.tone === 'good') assert.equal(truth(final, { [v]: p.v }), p.tone === 'good', `${key}: test point ${p.v}`)
    })
  })
}
const CHECK_FREE = ['3.3/3'] // the check measures how far 105 is outside the range

/* ---------- bar models (3.4) ---------- */

function checkWordProblems(D) {
  D['3.4'].examples.forEach((ex, n) => {
    const key = `3.4/${n + 1}`
    const lines = [ex.start, ...ex.steps.map(s => s.math)]
    assert.match(ex.start, /^\d+[a-z] \? \d+$/, `${key}: start`)
    const model = lines[1], v = letter(model), [side, rel, cap] = model.split(REL)
    assert.equal(side, ex.start.split(' ? ')[0], `${key}: the model keeps the start's sides`)
    assert.equal(cap, ex.start.split(' ? ')[1])
    const per = ev(side, { [v]: 1 }), limit = ev(cap), maximum = rel === '≤' || rel === '<'
    // Whole items or weeks: every line has the same whole-number solutions.
    for (const l of lines.slice(1)) for (let t = 0; t <= 60; t++) assert.equal(truth(l, { [v]: t }), truth(model, { [v]: t }), `${key}: "${l}" at ${t}`)
    // The check puts in the extreme whole answer: the largest that fits a cap, the smallest that reaches a goal.
    const bits = ex.check.math.split(REL)
    const t = ev(bits[0].replace(/^\d+\(([\d.]+)\)$/, '$1'))
    assert.ok(truth(ex.check.math) && bits[0] === `${num(per)}(${t})` && bits.at(-1) === cap && bits.at(-2) === rel, `${key}: check ${ex.check.math}`)
    assert.ok(truth(model, { [v]: t }) && !truth(model, { [v]: t + (maximum ? 1 : -1) }), `${key}: ${t} is the extreme whole answer`)
    assert.ok(ex.answer.en.includes(String(t)) && ex.answer.es.includes(String(t)), `${key}: answer names ${t}`)
    // Pictures: the unknown bar, then blocks of `per` against the line, or the two nearest totals against the goal.
    for (const sc of [ex.scene, ...ex.steps.map(s => s.scene)].filter(Boolean)) {
      const line = sc.limit ?? sc.total
      assert.equal(line.size, limit, `${key}: the line is at ${limit}`)
      assert.equal(!!sc.limit, maximum, `${key}: a cap is a limit line, a goal is a total`)
      for (const bar of sc.bars) {
        const parts = bar.parts
        if (parts.length === 1 && parts[0].unknown) { assert.equal(parts[0].label, side, key); continue }
        if (parts.length === 1) { assert.equal(parts[0].size, per * Number(bar.label.en.match(/\d+/)[0]), `${key}: ${bar.label.en}`); continue }
        assert.ok(parts.every(p => p.size === per && p.label === String(per)), `${key}: blocks of ${per}`)
        assert.equal(parts.length, t + 1, `${key}: ${t} blocks fit and one more crosses`)
      }
      if (sc.total && sc.bars.length === 2) assert.deepEqual(sc.bars.map(b => b.parts[0].size), [per * (t - 1), per * t], `${key}: one week short, then enough`)
    }
  })
  const fig = D['3.4'].figure.scene, [side, , cap] = fig.bars[0].label.split(REL)
  const per = ev(side, { x: 1 }), fit = Math.floor(ev(cap) / per)
  assert.ok(fig.limit.size === ev(cap) && fig.bars[0].parts.length === fit + 1 && fig.bars[0].parts.every(p => p.size === per), '3.4 figure')
  assert.ok(D['3.4'].figure.caption.en.includes(`x ≤ ${fit}`), '3.4 figure caption')
}

/* ---------- the plane ---------- */

const lineOf = eq => { const r = eq.split(' = ')[1]; const b = ev(r, { x: 0 }); return { m: ev(r, { x: 1 }) - b, b } }
const at = (f, x) => f.m * x + f.b
const sameLine = (f, g) => close(f.m, g.m) && close(f.b, g.b)
function planeOk(sc, f, where) {
  for (const g of sc.fns ?? []) assert.ok(sameLine(g.f, f), `${where}: the drawn line is y = ${g.f.m}x + ${g.f.b}`)
  for (const p of sc.points ?? []) assert.ok(close(at(f, p.x), p.y), `${where}: (${p.x}, ${p.y}) is off the line`)
  if (sc.stairs) assert.ok(close(sc.stairs.rise / sc.stairs.run, f.m) && close(at(f, sc.stairs.x), sc.stairs.y), `${where}: the staircase`)
}

function checkCoordinates(D) {
  const answers = D['4.1'].examples.map((ex, n) => {
    const key = `4.1/${n + 1}`, [[px, py]] = pairs(ex.answer.en)
    const lines = [ex.start, ...ex.steps.map(s => s.math)]
    // With no relation anywhere the ladder reads the lines as one chain, (0, 0) = (−2, 0): false for points.
    assert.ok(lines.some(hasRel), `${key}: no line has a relation, so the ladder would join the pairs with =`)
    for (const [i, l] of lines.entries()) {
      if (/^\(/.test(l) && !/[xy]/.test(l)) {
        const [[a, b]] = pairs(l)
        assert.ok((a === 0 && b === 0 && i === 0) || (a === px && (b === 0 || b === py)), `${key}: ${l} is not on the walk to (${px}, ${py})`)
        // The words name the move: left/right by |x|, then up/down by |y|.
        const word = b === 0 ? `${a < 0 ? 'left' : 'right'} ${Math.abs(a)}` : `${b < 0 ? 'down' : 'up'} ${Math.abs(b)}`
        if (i && ex.steps[i - 1].op === 'graph') assert.ok(ex.steps[i - 1].do.en.includes(word), `${key}: "${ex.steps[i - 1].do.en}" should say ${word}`)
      } else if (hasRel(l)) assert.ok(truth(l, { x: px, y: py }), `${key}: ${l}`)
    }
    assert.ok(pairs(lines.at(-1))[0]?.join() === [px, py].join(), `${key}: last line`)
    for (const sc of [ex.scene, ...ex.steps.map(s => s.scene)].filter(Boolean)) {
      if (sc.walk) assert.ok(sc.walk.x === px && (sc.walk.y === 0 || sc.walk.y === py), `${key}: walk`)
      for (const p of sc.points ?? []) assert.ok(p.x === px && p.y === py, `${key}: point`)
    }
    // The check reads the quadrant from the signs of x and y.
    assert.ok(truth(ex.check.math), `${key}: check`)
    assert.deepEqual(ex.check.math.split(', ').map(p => [ev(p.split(REL)[0]), ev(p.split(REL)[2])]), [[px, 0], [py, 0]], `${key}: check reads x, then y`)
    return [px, py]
  })
  const fig = D['4.1'].figure.scene
  assert.deepEqual([fig.walk.x, fig.walk.y, fig.points[0].x, fig.points[0].y], [...answers[0], ...answers[0]], '4.1 figure')
}

function checkSlopes(D) {
  const slopes = D['4.2'].examples.map((ex, n) => {
    const key = `4.2/${n + 1}`, [[x1, y1], [x2, y2]] = pairs(ex.start), m = (y2 - y1) / (x2 - x1)
    for (const l of ex.steps.map(s => s.math).filter(l => !/[₁₂]/.test(l))) {
      const [name, ...vals] = l.split(' = ')
      assert.equal(name, 'm', key)
      for (const val of vals) assert.ok(close(ev(val), m), `${key}: ${l} should be ${m}`)
      // A substituted fraction takes both coordinates of the same point in the same place.
      const f = /\((−?\d+) − (−?\d+)\)\/\((−?\d+) − (−?\d+)\)/.exec(l)
      if (f) assert.deepEqual([[ev(f[3]), ev(f[1])], [ev(f[4]), ev(f[2])]], [[x2, y2], [x1, y1]], `${key}: ${l}`)
    }
    assert.equal(ex.answer.en, `m = ${num(m)}`, key)
    assert.ok(truth(ex.check.math) && close(ev(ex.check.math.split(REL)[2]), y2) && ex.check.math.startsWith(`${num(y1)} `), `${key}: the check climbs from (${x1}, ${y1}) to y = ${y2}`)
    const f = { m, b: y1 - m * x1 }
    for (const sc of [ex.scene, ...ex.steps.map(s => s.scene)].filter(Boolean)) {
      planeOk(sc, f, key)
      if (sc.stairs) assert.ok(sc.stairs.x === x1 && close(sc.stairs.x + (sc.stairs.count ?? 1) * sc.stairs.run, x2), `${key}: the staircase runs from point 1 to point 2`)
    }
    return f
  })
  const fig = D['4.2'].figure.scene
  planeOk(fig, slopes[0], '4.2 figure')
  return slopes
}

function checkLines(id, D) {
  return D[id].examples.map((ex, n) => {
    const key = `${id}/${n + 1}`
    const f = lineOf([...ex.steps].reverse().find(s => /^y = /.test(s.math)).math)
    for (const [x, y] of pairs(ex.start)) assert.ok(close(at(f, x), y), `${key}: (${x}, ${y}) is on the line`)
    for (const l of ex.steps.map(s => s.math)) {
      if (/^y = /.test(l)) assert.ok(sameLine(lineOf(l), f), `${key}: ${l}`)
      else if (/^\(/.test(l)) for (const [x, y] of pairs(l)) assert.ok(close(at(f, x), y), `${key}: ${l}`)
      else assert.ok(truth(l, { m: f.m, b: f.b }), `${key}: ${l} with m = ${f.m}, b = ${f.b}`)
    }
    assert.ok(truth(ex.check.math), `${key}: check ${ex.check.math}`)
    const [l, , r] = ex.check.math.split(REL), y = numeric(r) && !numeric(l) ? ev(r) : ev(l)
    assert.ok([...pairs(ex.start), ...ex.steps.flatMap(s => pairs(s.math)), ...(ex.steps.flatMap(s => s.scene?.points ?? []).map(p => [p.x, p.y]))].some(p => close(p[1], y) && close(at(f, p[0]), y)), `${key}: the check lands on a point of the example`)
    for (const sc of [ex.scene, ...ex.steps.map(s => s.scene)].filter(Boolean)) {
      if (sc.kind === 'plane') planeOk(sc, f, key)
      if (sc.kind === 'table') tableOk(sc, f, key)
    }
    return f
  })
}
function tableOk(sc, f, where) {
  const rows = sc.rows.map(r => r.map(Number))
  for (const [x, y] of rows) assert.ok(close(at(f, x), y), `${where}: row (${x}, ${y})`)
  for (const d of sc.diffs ?? []) {
    assert.equal(d.values.length, rows.length - 1, where)
    d.values.forEach((s, i) => assert.ok(close(rows[i][1] + ev(s.replace(/^\+/, '')), rows[i + 1][1]), `${where}: ${s}`))
  }
}

/* ---------- the games ---------- */

function checkGames(D) {
  const g = id => D[id].interactive
  // 3.1: an inequality on the line, named in the goal.
  const c31 = lineConfig(g('3.1').params, g('3.1').goal.en)
  assert.equal(c31.mode, 'inequality')
  assert.ok(c31.value > c31.min && c31.value < c31.max && g('3.1').goal.en.includes(`x ${c31.rel} ${num(c31.value)}`), '3.1 game')
  // 3.2: every line reads as a set on the line, each move maps the ends, a negative divisor flips, the check holds.
  const c32 = lineConfig(g('3.2').params, g('3.2').goal.en), ex = c32.example
  assert.equal(c32.mode, 'solve')
  const lines = [ex.start, ...ex.steps.map(s => s.math)], sets = lines.map(l => readSet(l))
  assert.ok(g('3.2').goal.en.includes(ex.start) && g('3.2').goal.es.includes(ex.start), '3.2 goal names the inequality')
  sets.forEach((s, i) => { assert.ok(s, `3.2 game: ${lines[i]}`); endsOf(s.set).forEach(e => assert.ok(e.v >= c32.min && e.v <= c32.max, `3.2 game: ${e.v} is on the line`)) })
  ex.steps.forEach((st, i) => {
    const mv = moveOf(st.sym)
    assert.ok(mv && st.op === 'both' && st.alts?.length, `3.2 game step ${i + 1}`)
    assert.deepEqual(endsOf(sets[i].set).map(e => (e.v - mv.d) / mv.k), endsOf(sets[i + 1].set).map(e => e.v), `3.2 game: ${lines[i]} ${st.sym}`)
    const rel = l => l.split(' ').find(t => /^[<>≤≥]$/.test(t))
    const flip = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }
    assert.equal(rel(lines[i + 1]), mv.k < 0 ? flip[rel(lines[i])] : rel(lines[i]), `3.2 game: the sign after ${st.sym}`)
  })
  for (const t of grid(-20, 20)) assert.equal(truth(ex.start, { x: t }), inSet(sets.at(-1).set, t), `3.2 game: the answer at ${t}`)
  const t32 = checkValue(ex.check.math, ex.start)
  assert.ok(truth(ex.check.math) && t32 !== null && inSet(sets.at(-1).set, t32), '3.2 game check')
  // 3.3: the interval in the goal.
  const c33 = lineConfig(g('3.3').params, g('3.3').goal.en)
  assert.ok(c33.mode === 'interval' && c33.min <= c33.from && c33.from < c33.to && c33.to <= c33.max, '3.3 game')
  assert.ok(g('3.3').goal.en.includes(`${num(c33.from)} ${c33.closedFrom ? '≤' : '<'} x ${c33.closedTo ? '≤' : '<'} ${num(c33.to)}`), '3.3 goal')
  // 3.4: a whole number of items fits, and the goal and hint name the fee, the price and the limit.
  const p34 = g('3.4').params, fits = Math.floor((p34.limit - p34.fixed) / p34.per)
  assert.ok(p34.mode === 'ceiling' && fits >= 1 && p34.fixed + p34.per * (fits + 1) > p34.limit, '3.4 game')
  for (const s of [`$${p34.limit}`, `$${p34.fixed}`, `$${p34.per}`]) assert.ok(g('3.4').goal.en.includes(s) && g('3.4').goal.es.includes(s), `3.4 goal names ${s}`)
  assert.ok(g('3.4').hint.en.includes(`${p34.fixed} + ${p34.per}x ≤ ${p34.limit}`), '3.4 hint')
  // 4.1: the point is on the grid and in the goal.
  const c41 = graphCfg(g('4.1').params)
  assert.ok(c41.mode === 'point' && c41.x >= c41.win.x[0] && c41.x <= c41.win.x[1] && c41.y >= c41.win.y[0] && c41.y <= c41.win.y[1], '4.1 game')
  assert.ok(g('4.1').goal.en.includes(`(${num(c41.x)}, ${num(c41.y)})`), '4.1 goal')
  // 4.2 and 4.3: whole steps of m and b reach the target, with the staircase on, inside the slope limit and the window.
  for (const id of ['4.2', '4.3']) {
    const c = graphCfg(g(id).params)
    assert.ok(c.mode === 'line' && c.handles === 'intercept' && c.stairs === true, `${id} game`)
    assert.ok(Number.isInteger(c.target.m - c.start.m) && Number.isInteger(c.target.b - c.start.b) && Math.abs(c.target.m) <= 5, `${id}: reachable`)
    assert.ok(c.target.b >= c.win.y[0] && c.target.b <= c.win.y[1], `${id}: b on screen`)
    assert.ok(!sameLine(c.start, c.target), `${id}: something to do`)
  }
  return { line42: graphCfg(g('4.2').params).target, line43: graphCfg(g('4.3').params).target, tracer: graphCfg(g('4.4').params) }
}

/** Every check over a data set shaped like U3_4. */
function checkAll(D) {
  for (const id of IDS) D[id].examples.forEach((ex, n) => assert.ok([ex.start, ...ex.steps.map(s => s.math)].some(hasRel), `${id}/${n + 1}: no relation, so the ladder would chain the lines with =`))
  checkNumberLineExamples('3.1', D)
  checkNumberLineExamples('3.2', D)
  checkNumberLineExamples('3.3', D)
  checkWordProblems(D)
  // The figures draw their own inequality: x > 3, x > −5 (mirrored), −2 ≤ x < 2.
  for (const id of ['3.1', '3.2', '3.3']) {
    const sc = D[id].figure.scene, labels = sc.points.map(p => p.label)
    pictureIs(sc, labels.length === 2 ? `${labels[0]} x ${labels[1]}` : labels[0], `${id} figure`)
  }
  assert.ok(D['3.2'].figure.scene.mirror, '3.2 figure mirrors')
  checkCoordinates(D)
  const slopes = checkSlopes(D)
  const lines43 = checkLines('4.3', D), lines44 = checkLines('4.4', D)
  planeOk(D['4.3'].figure.scene, lines43[0], '4.3 figure')
  tableOk(D['4.4'].figure.scene, lines44[0], '4.4 figure')
  const games = checkGames(D)
  assert.ok(sameLine(games.line42, slopes[0]), '4.2 game: the target is the line through example 1\'s points')
  for (const [x, y] of pairs(D['4.2'].interactive.goal.en)) assert.ok(close(at(games.line42, x), y), `4.2 goal: (${x}, ${y}) is on the target`)
  assert.ok(sameLine(games.line43, lines43[0]) && D['4.3'].interactive.goal.en.includes(fnText(games.line43)), '4.3 game: y = 2x + 1')
  const tr = games.tracer
  assert.ok(tr.mode === 'tracer' && sameLine(tr.f, lines44[0]) && D['4.4'].interactive.goal.en.includes(fnText(tr.f)), '4.4 game: the table\'s line')
  for (const x of tr.xs) assert.ok(x >= tr.win.x[0] && x <= tr.win.x[1] && at(tr.f, x) >= tr.win.y[0] && at(tr.f, x) <= tr.win.y[1], `4.4 game: x = ${x} on screen`)
}

test('units 3–4 are laid over the curriculum, with the section 7 engines', () => {
  const byId = Object.fromEntries(allLessons().map(x => [x.lesson.id, x.lesson]))
  const want = { '3.1': 'numberline:inequality', '3.2': 'numberline:solve', '3.3': 'numberline:interval', '3.4': 'budget:ceiling',
    '4.1': 'graph:point', '4.2': 'graph:line', '4.3': 'graph:line', '4.4': 'graph:tracer' }
  assert.deepEqual(Object.keys(U3_4).sort(), IDS)
  for (const id of IDS) {
    const l = byId[id]
    assert.equal(l.examples, U3_4[id].examples, `${id} examples come from the overlay`)
    assert.equal(l.figure, U3_4[id].figure, id)
    assert.equal(`${l.interactive.kind}:${l.interactive.params.mode}`, want[id], id)
    assert.equal(l.examples.length, 3, id)
    assert.equal(l.interactive, U3_4[id].interactive, `${id}: the game comes from the overlay`)
    assert.ok(!('targetM' in l.interactive.params) && !('target2' in l.interactive.params), `${id}: no legacy params`)
  }
})

/** Every string in the data, to check the writing. */
const strings = v => typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []
test('writing: real minus signs, and Spanish everywhere English is', () => {
  for (const s of strings(U3_4)) assert.doesNotMatch(s, /(^|[\s(=/])-\s?[\dx(]|\*|\^/, s)
  const pairsOf = v => (v && typeof v === 'object' ? ('en' in v && 'es' in v ? [v] : Object.values(v).flatMap(pairsOf)) : [])
  for (const p of pairsOf(U3_4)) assert.ok(p.en.trim() && p.es.trim() && (p.en === p.es || p.en.length > 12 || p.es !== p.en), JSON.stringify(p))
})

test('3.1–3.3: every line, check row and number line picture', () => {
  for (const id of ['3.1', '3.2', '3.3']) checkNumberLineExamples(id, U3_4)
})

test('3.4: whole-item answers and the bar against the line', () => checkWordProblems(U3_4))

test('4.1–4.4: points, slopes, lines and tables', () => {
  checkCoordinates(U3_4)
  checkSlopes(U3_4)
  checkLines('4.3', U3_4)
  checkLines('4.4', U3_4)
})

test('everything together, games included', () => checkAll(U3_4))

const MISTAKES = [
  ['3.1: shading starts at 0, not −1', d => { d['3.1'].examples[0].steps[1].scene.shade[0].from = 0 }],
  ['3.1: open circle for ≤', d => { d['3.1'].examples[1].steps[1].scene.points[0].open = true }],
  ['3.2: the flip forgotten', d => { d['3.2'].examples[0].steps[1].math = 'x < −5' }],
  ['3.2: a check that is false', d => { d['3.2'].examples[2].check.math = '8/4 − 1 > 2' }],
  ['3.2 game: dividing by 3, not −3', d => { d['3.2'].interactive.params.example.steps[1].sym = '÷3' }],
  ['3.3: a hop that lands wrong', d => { d['3.3'].examples[0].steps[0].scene.hops[0].to = -3 }],
  ['3.3: the closed end made open', d => { d['3.3'].examples[1].steps[0].math = '−4 < x < 5' }],
  ['3.4: rounding a minimum down', d => { d['3.4'].examples[2].steps[2].math = 'w ≥ 12' }],
  ['3.4 game: a limit the goal does not name', d => { d['3.4'].interactive.params.limit = 66 }],
  ['4.1: a walk with no relation line, read as (0, 0) = (−2, 0)', d => { d['4.1'].examples[0].start = '(0, 0)' }],
  ['4.1: walking up instead of down', d => { d['4.1'].examples[1].steps[1].scene.walk.y = 3 }],
  ['4.2: a staircase too steep', d => { d['4.2'].examples[2].steps[1].scene.stairs.rise = -3 }],
  ['4.3: a stepped point off the line', d => { d['4.3'].examples[1].steps[2].math = '(0, 4) → (1, 3) → (2, 1)' }],
  ['4.4: b solved wrong', d => { d['4.4'].examples[2].steps[2].math = '5 = b' }],
  ['4.4: a wrong difference in the figure', d => { d['4.4'].figure.scene.diffs[0].values[1] = '+10' }],
  ['4.2 game: a slope the stepper cannot reach', d => { d['4.2'].interactive.params.target.m = 2.5 }],
  ['4.4 game: a table row off the screen', d => { d['4.4'].interactive.params.xs[3] = 5 }],
]

test(`${MISTAKES.length} planted single-value mistakes are each caught`, () => {
  for (const [name, plant] of MISTAKES) {
    const d = structuredClone(U3_4)
    plant(d)
    assert.throws(() => checkAll(d), `not caught: ${name}`)
  }
})
