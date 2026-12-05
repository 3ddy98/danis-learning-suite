// node --test tests/part1-u5-6.test.mjs — Part 1 units 5–6 (src/data/part1/u5-6.ts): every worked-example line, check
// row, picture and game config re-derived by an evaluator that shares no code with the lessons. All checks collect into
// one problem list, so the last test can plant mistakes and show that each one is caught.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { U5_6 } = await import('../src/data/sat/part1/u5-6.ts')
const { UNITS_4_6 } = await import('../src/data/sat/curriculum3.ts')
const { strikes } = await import('../src/components/ops/logic.ts')
const { graphCfg, crossAt } = await import('../src/components/scene/planeLogic.ts')
const { fnAt, fnText } = await import('../src/components/scene/logic.ts')
const { machineConfig } = await import('../src/components/scene/lineLogic.ts')
const T = await import('../src/components/scene/tileLogic.ts')

const IDS = ['5.1', '5.2', '5.3', '5.4', '6.1', '6.2', '6.3', '6.4']
const OLD = Object.fromEntries(UNITS_4_6.flatMap(u => u.lessons).map(l => [l.id, l]))

/* ---------- maths as written (−, ×, ·, ÷, ², 2x, 0.10m, 3(3), (x + 2)(x + 3)) to a number ---------- */
const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' }
const LET = ['x', 'y', 'm', 'c', 't']
function js(s) {
  let t = s.replace(/\$/g, '').replace(/−/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/')
  t = t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => `^(${[...m].map(c => SUP[c]).join('')})`)
  t = t.replace(/(^|[(\s])-(?=[\d.a-z(])/g, '$1-1*') // a leading minus: −x² is −1·x²
  t = t.replace(/([\d.a-z)])\s*(?=[a-z(])/g, '$1*') // implicit products: 2x, 3(3), )(
  return t.replace(/\^/g, '**')
}
const ev = (s, v = {}) => new Function(...LET, `return (${js(s)})`)(...LET.map(k => v[k]))
const close = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b))
const XS = [-2.5, -1, 0.5, 1.5, 2, 3.7, 5]
/** Sample values for every letter (each letter its own), with `fixed` ones held. */
const samples = (fixed = {}) => XS.map((v, k) => ({ x: v, y: XS[(k + 2) % 7] + 0.3, m: v * 7 + 1, c: XS[(k + 4) % 7] - 0.2, t: XS[(k + 5) % 7] + 0.1, ...fixed }))
/** Two expressions agree for every sample (an identity in the free letters). */
const same = (a, b, fixed = {}) => samples(fixed).every(v => close(ev(a, v), ev(b, v)))
const RELS = / (=|≠|≈|<|>|≤|≥) /
const isRel = p => RELS.test(p)
/** A chain such as y = 3 + 2 = 5 or 100 × 1.05³ ≈ 115.76 holds for these values. */
function holds(p, v) {
  const bits = p.split(RELS)
  for (let i = 1; i < bits.length; i += 2) {
    const l = ev(bits[i - 1], v), r = ev(bits[i + 1], v)
    const ok = { '=': close(l, r), '≠': !close(l, r), '≈': Math.abs(l - r) < 0.005, '<': l < r, '>': l > r, '≤': l <= r, '≥': l >= r }[bits[i]]
    if (!ok) return false
  }
  return true
}
const holdsAll = (p, bind) => samples(bind).every(v => holds(p, v))
const sidesOf = p => { const [l, , r] = p.split(RELS); return [l, r] }
const lettersIn = s => new Set([...s.replace(/GCF|MCD/g, '')].filter(ch => LET.includes(ch)))

/** Split a line into branches (" | "), then into the pieces of a system (top-level ", "). */
function pieces(line) {
  return line.split(' | ').map(b => {
    const out = []
    let depth = 0, at = 0
    for (let i = 0; i < b.length; i++) {
      if (b[i] === '(') depth++
      else if (b[i] === ')') depth--
      else if (b[i] === ',' && b[i + 1] === ' ' && !depth) { out.push(b.slice(at, i)); at = i + 2 }
    }
    return [...out, b.slice(at)]
  })
}
const POINTS = /^\(\S+, \S+\)( → \(\S+, \S+\))*$/
const pointsOf = p => [...p.matchAll(/\((\S+), (\S+)\)/g)].map(m => [ev(m[1]), ev(m[2])])
const sum = ts => ts.map(t => `(${typeof t === 'string' ? t : t.en})`).join(' + ') || '0'
const en = t => (typeof t === 'string' ? t : t?.en ?? '')

/* ---------- what each example solves to ---------- */
// The answer of every system or equation (lesson/example, 1-based), used to check every relation in its lines.
const BIND = {
  '5.1/1': { x: 1, y: 2 }, '5.1/2': { x: 3, y: 6 }, '5.1/3': {},
  '5.2/1': { x: 3, y: 5 }, '5.2/2': { x: 3, y: 8 }, '5.2/3': { x: 5, y: 3 }, '5.2/game': { x: 3, y: 4 },
  '5.3/1': { x: 6, y: 4 }, '5.3/2': { x: 5, y: 1 }, '5.3/3': { x: 4, y: 2 }, '5.3/game': { x: 5, y: 2 },
  '5.4/1': { m: 400 }, '5.4/2': { m: 6 }, '5.4/3': { c: 4, t: 5 },
}
// Bars whose part sizes count factors (x³ is 3 long) rather than amounts.
const FACTOR_BARS = ['6.1/1', '6.1/2']
// Eliminations whose cancelling terms ops/logic.ts cannot strike yet: a term written with its sign, −2x, is not read
// as a letter term (Request filed in the retro-u5-6 progress note). Remove an entry once that lands.
const STRIKE_GAP = []

/** All problems with one worked example, as short strings. */
function checkExample(ex, key, out) {
  const bad = msg => out.push(`${key}: ${msg}`)
  const bind = BIND[key] ?? {}
  const vars = Object.keys(bind)
  const sys = pieces(ex.start)[0].filter(isRel)
  const lineFns = sys.filter(p => /^y = /.test(p)).map(p => x => ev(p.slice(4), { x }))

  // The system (or equation) has exactly the stated solution; parallel lines have none.
  if (sys.length === 2) {
    const f = (p, a, b) => { const [l, r] = sidesOf(p); return ev(`(${l}) − (${r})`, { [L1]: a, [L2]: b }) }
    const used = [...lettersIn(ex.start)], [L1, L2] = used
    const co = sys.map(p => { const k = f(p, 0, 0); return [f(p, 1, 0) - k, f(p, 0, 1) - k, -k] })
    const det = co[0][0] * co[1][1] - co[0][1] * co[1][0]
    if (!vars.length) { if (Math.abs(det) > 1e-9) bad('the lines cross, but the example says no solution') }
    else {
      const a = (co[0][2] * co[1][1] - co[0][1] * co[1][2]) / det, b = (co[0][0] * co[1][2] - co[0][2] * co[1][0]) / det
      if (!close(a, bind[L1]) || !close(b, bind[L2])) bad(`the system solves to (${a}, ${b})`)
    }
  } else if (sys.length === 1 && vars.length === 1) {
    const [l, r] = sidesOf(sys[0]), g = v => ev(`(${l}) − (${r})`, { [vars[0]]: v })
    if (!close(-g(0) / (g(1) - g(0)), bind[vars[0]])) bad(`${ex.start} does not solve to ${vars[0]} = ${bind[vars[0]]}`)
  }

  // Every line: relations hold at the answer (a one-letter equation only there), expressions equal the line before,
  // readings and points match the start's lines.
  const lines = [ex.start, ...ex.steps.map(s => s.math), ex.check.math]
  const exprs = []
  for (const line of lines) {
    const bs = pieces(line)
    bs.forEach((ps, b) => ps.forEach(p => {
      if (POINTS.test(p)) {
        const pts = pointsOf(p), on = (f, [x, y]) => close(f(x), y)
        if (bs.length > 1) { if (!pts.every(q => on(lineFns[b], q))) bad(`${p} is not on ${sys[b]}`) }
        else if (pts.length > 1) { if (!lineFns.some(f => pts.every(q => on(f, q)))) bad(`${p} is not on one line`) }
        else if (!(lineFns.every(f => on(f, pts[0])) && close(pts[0][0], bind.x) && close(pts[0][1], bind.y))) bad(`${p} is not the crossing`)
      } else if (/^[mb] = /.test(p) && !('m' in bind)) {
        const f = lineFns[b], want = p[0] === 'm' ? f(1) - f(0) : f(0)
        if (!close(ev(p.slice(4)), want)) bad(`${p} misreads ${sys[b]}`)
      } else if (isRel(p)) {
        // Parallel lines share no point: their own equations hold nowhere in common (the solve check above covers them).
        if (!vars.length && sys.includes(p)) return
        if (!holdsAll(p, bind)) bad(`"${p}" in "${line}" does not hold`)
        const ls = [...lettersIn(p)].filter(k => k in bind)
        if (ls.length === 1 && / = /.test(p) && [1, -1].some(d => holdsAll(p, { ...bind, [ls[0]]: bind[ls[0]] + d }))) bad(`"${p}" has more than one solution`)
      } else {
        if (exprs[b] !== undefined && !same(exprs[b], p)) bad(`"${p}" is not equal to "${exprs[b]}"`)
        exprs[b] = p
      }
    }))
  }

  // Each move does what its symbol says: the same operation on both sides, or the two equations added or subtracted.
  ex.steps.forEach((st, i) => {
    const prev = i ? ex.steps[i - 1].math : ex.start, w = `step ${i + 1}`
    if (!(st.alts?.length >= 1 && st.alts.length <= 2)) bad(`${w} needs 1 or 2 alts`)
    if (st.op === 'both' && st.sym) {
      const op = st.sym[0], k = st.sym.slice(1), ps = pieces(prev)[0], ns = pieces(st.math)[0]
      const at = ps.length > 1 ? ps.findIndex(p => p === st.focus) : 0
      if (at < 0 || ps.length !== ns.length) return bad(`${w}: cannot find the equation ${st.sym} acts on`)
      const [pl, pr] = sidesOf(ps[at]), [nl, nr] = sidesOf(ns[at])
      if (!same(`(${pl}) ${op} (${k})`, nl) || !same(`(${pr}) ${op} (${k})`, nr)) bad(`${w}: ${ps[at]} ${st.sym} is not ${ns[at]}`)
      ps.forEach((p, j) => { if (j !== at && p !== ns[j]) bad(`${w}: the other equation changed`) })
    }
    if (st.op === 'eliminate') {
      const ps = pieces(prev)[0], [nl, nr] = sidesOf(st.math), [a, b] = ps.map(sidesOf)
      if (ps.length !== 2 || !same(`(${a[0]}) ${st.sym} (${b[0]})`, nl) || !same(`(${a[1]}) ${st.sym} (${b[1]})`, nr)) bad(`${w}: ${prev} with ${st.sym} is not ${st.math}`)
      const gone = [...lettersIn(prev)].filter(k => !lettersIn(st.math).has(k))
      if (gone.length && !STRIKE_GAP.includes(`${key} ${w}`) && !strikes(st, prev).length) bad(`${w}: the cancelling ${gone} terms are not struck`)
    }
  })

  // Trinomials: the pairs multiply to c, the sums are those pairs' sums, and the chosen sum is b.
  if (key.startsWith('6.4')) {
    const c = ev(ex.start, { x: 0 }), b = (ev(ex.start, { x: 1 }) - ev(ex.start, { x: -1 })) / 2
    const [prods, sums] = [0, 1].map(i => pieces(ex.steps[i].math)[0].map(p => sidesOf(p).map(s => ev(s))))
    if (!prods.every(([l, r]) => close(l, c) && close(r, c))) bad(`a listed pair does not multiply to ${c}`)
    if (sums.length !== prods.length || !sums.every(([l, r]) => close(l, r))) bad('the sums do not match the pairs')
    if (!close(ev(sidesOf(ex.steps[2].focus)[1]), b)) bad(`the chosen pair does not add to ${b}`)
  }

  // Pictures: each one against the line it belongs to.
  checkScene(ex.scene, ex.start, key, ex, out)
  ex.steps.forEach((st, i) => checkScene(st.scene, st.math, `${key} step ${i + 1}`, ex, out, st))

  // The answer is what the lines reached.
  const last = ex.steps.at(-1).math, br = last.split(' | ')
  if ('x' in bind && 'y' in bind) { if (ex.answer.en !== `(${bind.x}, ${bind.y})` || ex.answer.es !== ex.answer.en) bad(`answer ${ex.answer.en}`) }
  else if (vars.length) { if (!vars.every(k => ex.answer.en.includes(String(bind[k])) && ex.answer.es.includes(String(bind[k])))) bad(`answer ${ex.answer.en}`) }
  else if (key === '5.1/3') { if (!/No solution/.test(ex.answer.en) || !/Sin solución/.test(ex.answer.es)) bad('answer should say no solution') }
  else if (br.length > 1) { if (ex.answer.en !== br.join(' and ') || ex.answer.es !== br.join(' y ')) bad(`answer ${ex.answer.en} is not ${br.join(' and ')}`) }
  else if (ex.answer.en.replace('$', '') !== last || ex.answer.es.replace('$', '') !== last) bad(`answer ${ex.answer.en} is not ${last}`)
}

/** A picture agrees with its line and with the example's answer. */
function checkScene(sc, line, where, ex, out, st) {
  if (!sc) return
  const bad = msg => out.push(`${where}: ${msg}`)
  const key = where.split(' ')[0], bind = BIND[key] ?? {}
  const sys = pieces(ex.start)[0].filter(isRel)
  if (sc.kind === 'plane') {
    const fns = sc.fns ?? []
    for (const { f, label } of fns) {
      const xs = [-2, 0, 1, 3, 7]
      if (typeof label === 'string' && isRel(label)) { if (!xs.every(x => holds(label, { x, y: fnAt(f, x) }))) bad(`the line labelled ${label} is ${fnText(f)}`) }
      else if (!sys.some(p => xs.every(x => holds(p, { x, y: fnAt(f, x) }))) && !sys.flatMap(sidesOf).some(s => xs.every(x => close(ev(s, { m: x }), fnAt(f, x))))) bad(`${fnText(f)} is not in ${ex.start}`)
    }
    for (const p of sc.points ?? []) {
      if (fns.length && !fns.some(({ f }) => close(fnAt(f, p.x), p.y))) bad(`(${p.x}, ${p.y}) is on no line`)
      if (typeof p.label === 'string' && p.label !== `(${p.x}, ${p.y})`) bad(`point labelled ${p.label} is (${p.x}, ${p.y})`)
      if (p.tone === 'ink') {
        const want = 'm' in bind ? [bind.m, ev(sidesOf(sys[0])[0], bind)] : [bind.x, bind.y]
        if (!close(p.x, want[0]) || !close(p.y, want[1])) bad(`the marked crossing (${p.x}, ${p.y}) is not the answer`)
      }
    }
    for (const s of sc.segments ?? []) {
      if (s.from[0] === s.to[0] && !close(s.from[0], bind.x)) bad(`the guide x = ${s.from[0]} is not the answer`)
      if (s.from[1] === s.to[1] && !close(s.from[1], bind.y)) bad(`the guide y = ${s.from[1]} is not the answer`)
    }
    const stp = sc.stairs
    if (stp && !fns.some(({ f }) => Array.from({ length: (stp.count ?? 1) + 1 }, (_, k) => close(fnAt(f, stp.x + k * stp.run), stp.y + k * stp.rise)).every(Boolean))) bad('the staircase leaves the line')
  }
  if (sc.kind === 'balance') {
    const [l, r] = sidesOf(line)
    if (!same(sum(sc.left), l) || !same(sum(sc.right), r)) bad(`the pans ${sum(sc.left)} | ${sum(sc.right)} are not ${line}`)
    if (sc.groups && st?.sym !== `÷${sc.groups}`) bad(`${sc.groups} groups after ${st?.sym}`)
    if (sc.leave && /^−/.test(st?.sym) && !sc.leave.every(pan => pan.includes(st.sym.slice(1)))) bad(`${st.sym} but the pans lose ${sc.leave}`)
    if (sc.arrive && /^\+/.test(st?.sym) && !sc.arrive.every(pan => pan.includes(st.sym.slice(1)))) bad(`${st.sym} but ${sc.arrive} arrive`)
  }
  if (sc.kind === 'tiles') {
    const val = g => `(${g.x2 ?? 0})x² + (${g.x ?? 0})x + (${g.u ?? 0}) − (${g.nx2 ?? 0})x² − (${g.nx ?? 0})x − (${g.nu ?? 0})`
    const total = sc.groups.map(val).join(' + ')
    const m = /^\((.+)\) − \((.+)\)$/.exec(line)
    if (!same(total, m ? `(${m[1]}) + (${m[2]})` : line)) bad(`the tiles make ${total}, not ${line}`)
    for (const g of sc.groups) if (typeof g.label === 'string' && !same(val(g), g.label)) bad(`a group labelled ${g.label} holds other tiles`)
    if (sc.result && !same(en(sc.result), total)) bad(`result ${en(sc.result)}`)
    const pairs = sc.groups.reduce((n, g) => n + Math.min(g.x2 ?? 0, g.nx2 ?? 0) + Math.min(g.x ?? 0, g.nx ?? 0) + Math.min(g.u ?? 0, g.nu ?? 0), 0)
    if ((sc.pairs ?? 0) > pairs) bad(`${sc.pairs} zero pairs, but only ${pairs} are there`)
  }
  if (sc.kind === 'area') {
    const known = ![...sc.rows, ...sc.cols].includes('?')
    if (known && sc.cells) sc.cells.forEach((row, i) => row.forEach((c, j) => { if (!same(c, `(${sc.rows[i]})(${sc.cols[j]})`)) bad(`cell ${c} is not ${sc.rows[i]} × ${sc.cols[j]}`) }))
    if (known && !isRel(line) && !same(`(${sum(sc.rows)})(${sum(sc.cols)})`, line)) bad(`the rectangle is not ${line}`)
    if (!known && (sc.cells[0][0] !== 'x²' || !close(ev(sc.cells[1][1]), ev(ex.start, { x: 0 })))) bad(`the corners are not x² and the constant of ${ex.start}`)
    for (const [i, j] of sc.focus ?? []) if (!/x/.test(sc.cells[i][j]) || /²/.test(sc.cells[i][j])) bad(`focus on ${sc.cells[i][j]}, not an x-strip`)
  }
  if (sc.kind === 'bar') {
    const value = s => ev(s.includes(' = ') ? s.split(' = ').at(-1) : s, bind)
    const lens = sc.bars.map(b => b.parts.reduce((n, p) => n + p.size, 0))
    sc.bars.forEach((b, i) => {
      const lab = en(b.label), maths = lab.includes(': ') ? lab.split(': ')[1] : isRel(lab) ? lab : null
      if (FACTOR_BARS.includes(key)) {
        // Factor bars: each part as long as its exponent; the parts multiply (at x = 2) to the bar's label.
        for (const p of b.parts) { const e = /[⁰-⁹²³¹]+/.exec(p.label); if (p.size !== (e ? Number([...e[0]].map(c => SUP[c]).join('')) : 1)) bad(`part ${p.label} is ${p.size} long`) }
        const prod = b.parts.reduce((n, p) => n * ev(p.label, { x: 2 }), 1)
        if (!close(prod, ev(lab.split(' = ').at(-1), { x: 2 }))) bad(`the parts of ${lab} make ${prod}`)
      } else {
        for (const p of b.parts) { const v = value(en(p.label)); if (!close(v, p.size)) bad(`part ${en(p.label)} is ${p.size} long, worth ${v}`) }
        if (maths && !close(value(maths), lens[i])) bad(`bar ${lab} is ${lens[i]} long`)
      }
    })
    const ps = pieces(line)[0]
    if (!FACTOR_BARS.includes(key) && sc.bars.length === 2 && ps.length === 1 && isRel(ps[0]) && !sc.bars.some(b => en(b.label).includes(': '))) {
      const [l, r] = sidesOf(ps[0])
      if (!close(lens[0], ev(l, bind)) || !close(lens[1], ev(r, bind))) bad(`the bars ${lens} are not the two sides of ${line}`)
    }
    if (sc.total && !close(sc.total.size, Math.max(...lens))) bad(`the total ${sc.total.size} is not ${Math.max(...lens)}`)
  }
  if (sc.kind === 'flow') for (const n of sc.nodes) if (n.value && isRel(n.value) && !holds(n.value, {})) bad(`${n.value} is false`)
}

/** The games: winnable, and the goal and hint say what the engine will do. */
function checkGames(lessons, out) {
  const bad = (id, msg) => out.push(`${id} game: ${msg}`)
  const ia = id => lessons[id].interactive, says = (id, ...bits) => bits.forEach(s => { if (!ia(id).goal.en.includes(s) && !ia(id).hint.en.includes(s)) bad(id, `goal and hint never say "${s}"`) })

  const g = graphCfg(ia('5.1').params), goal = crossAt(g.fixed, g.target)
  if (g.mode !== 'system' || !goal) bad('5.1', 'not a system with a crossing')
  else {
    says('5.1', `(${goal[0]}, ${goal[1]})`, fnText(g.fixed), fnText(g.target))
    const s = crossAt(g.fixed, g.start)
    if (s && s[0] === goal[0] && s[1] === goal[1]) bad('5.1', 'the start line already crosses at the goal')
    if (Math.abs(g.target.m) > 5 || g.target.b < g.win.y[0] || g.target.b > g.win.y[1]) bad('5.1', 'the target line is out of reach of the handles')
  }

  for (const [id, op] of [['5.2', 'substitute'], ['5.3', 'eliminate']]) {
    const ex = ia(id).params.example
    checkExample(ex, `${id}/game`, out)
    if (ex.steps[0].op !== op) bad(id, `the first move should be ${op}`)
    if (ex.steps.some(s => s.parts)) bad(id, 'moves are picked from chips, not parts')
    says(id, ...pieces(ex.start)[0])
    if (ex.start === lessons[id].examples[0].start) bad(id, 'the game repeats the worked example')
  }

  const { a, b } = ia('5.4').params, cross = T.crossing(a, b)
  if (!cross) bad('5.4', 'the plans never cross')
  else {
    const step = T.usageStep(cross.x)
    if (!close(cross.x % step, 0) || cross.x / step > 10) bad('5.4', `the stepper (${step}) never lands on ${cross.x}`)
    says('5.4', `$${a.fixed}`, `$${a.per.toFixed(2)}`, `$${b.fixed}`, `$${b.per.toFixed(2)}`, `$${b.fixed - a.fixed}`, `$${(a.per - b.per).toFixed(2)}`)
  }

  const m = machineConfig(ia('6.1').params)
  if (m.mode !== 'growth') bad('6.1', `mode ${m.mode}`)
  else {
    const r = v => Math.round(v * 1e6) / 1e6
    says('6.1', `$${m.start}`, `${r(m.rate * 100)}%`, `${m.years} years`, `${m.start} × ${r(1 + m.rate)} = ${r(m.start * (1 + m.rate))}`, `$${r(m.start * m.rate)}`)
  }

  const { f1: [pa, pc], f2: [pb, pd], ask } = ia('6.2').params
  if (ask !== 'product') bad('6.2', 'not a product')
  const rs = Object.fromEntries(T.regions(pa, pc, pb, pd).map(r => [r.id, r.count]))
  says('6.2', T.productText(pa, pc, pb, pd), `x by ${pd} takes ${rs.xd} x-tiles`, `${pc} by x takes ${rs.cx}`, `${pc} by ${pd} takes ${rs.cd} unit tiles`, `${pd}x + ${pc}x = ${pd + pc}x`)

  const { a: ga, b: gb, k } = ia('6.3').params
  if (T.gcd(ga, gb) !== k) bad('6.3', `k = ${k}, but GCF(${ga}, ${gb}) = ${T.gcd(ga, gb)}`)
  says('6.3', `${ga}x + ${gb}`, `GCF of ${ga} and ${gb} is ${k}`)
  for (const n of [2, 3]) if (ga % n || gb % n || T.gcd(ga / n, gb / n) === 1) bad('6.3', `the hint says ${n} groups still share`)

  const { f1, f2 } = ia('6.4').params, [A, B, C] = [f1[0] * f2[0], f1[0] * f2[1] + f2[0] * f1[1], f1[1] * f2[1]]
  if (ia('6.4').params.ask !== 'factors' || f1[1] <= 0 || f2[1] <= 0) bad('6.4', 'factors needs positive constants')
  says('6.4', T.poly(A, B, C), `${C} unit tiles`, `${B} x-tiles`)
  const fits = T.factorPairs(C).filter(([r, s]) => T.gapTiles(1, 1, r, s).total === B)
  if (A !== 1 || !fits.length) bad('6.4', `no rectangle for ${T.poly(A, B, C)}`)
  const claims = [...ia('6.4').hint.en.matchAll(/(\d+) × (\d+) gives (\d+)/g)].map(c => c.slice(1).map(Number))
  if (!claims.length || claims.some(([r, s, n]) => r * s !== C || r + s !== n) || claims.filter(([, , n]) => n === B).length !== 1) bad('6.4', 'the hint’s unit layouts are wrong')
}

/** Every problem in units 5–6 (empty when all is right). */
function problems(lessons) {
  const out = []
  for (const id of IDS) {
    const l = lessons[id]
    if (l.examples?.length !== 3) { out.push(`${id}: needs 3 examples`); continue }
    l.examples.forEach((ex, i) => checkExample(ex, `${id}/${i + 1}`, out))
    // The main example keeps the lesson's old worked problem and answer.
    const old = OLD[id].example
    for (const bit of old.answer.en.split(', ')) if (!l.examples[0].answer.en.includes(bit)) out.push(`${id}: the main answer lost "${bit}"`)
    const fig = l.figure.scene
    if (fig.kind === 'flow') checkScene(fig, '', `${id} figure`, l.examples[0], out)
    else checkScene(fig, id === '6.3' ? '6x + 9' : l.examples[0].start, `${id}/1 figure`, l.examples[0], out)
  }
  checkGames(lessons, out)
  return out
}

test('units 5–6: every example line, check row, picture and game re-derived', () => {
  assert.deepEqual(problems(U5_6), [])
})

test('each lesson has three examples, a figure and a game in the new form', () => {
  // Kind and exactly the fields of the new config (BUILD-PLAN section 6): nothing that plays through a legacy mapping.
  const want = {
    '5.1': ['graph', 'fixed mode start target', 'system'], '5.2': ['steps', 'example'], '5.3': ['steps', 'example'],
    '5.4': ['budget', 'a b mode unit', 'compare'], '6.1': ['machine', 'mode rate start years', 'growth'], '6.2': ['tiles', 'ask f1 f2 mode', 'area'],
    '6.3': ['tiles', 'a b k mode', 'gcf'], '6.4': ['tiles', 'ask f1 f2 mode', 'area'],
  }
  assert.deepEqual(Object.keys(U5_6).sort(), IDS)
  for (const id of IDS) {
    const { interactive: ia, figure } = U5_6[id], [kind, keys, mode] = want[id]
    assert.deepEqual([ia.kind, Object.keys(ia.params).sort().join(' '), ia.params.mode], [kind, keys, mode], id)
    assert.ok(figure.caption.en && figure.caption.es, `${id} caption`)
  }
})

test('planted single-value mistakes are each caught', () => {
  const plant = {
    'the crossing read as (1, 3)': o => { o['5.1'].examples[0].steps[2].math = '(1, 3)' },
    'a wrong subtraction, 2x = 5': o => { o['5.2'].examples[0].steps[2].math = '2x = 5' },
    'a check row off by one': o => { o['5.2'].examples[1].check.math = '8 = 3(3) − 1, 3 + 8 = 12' },
    'the 6 not multiplied by −2': o => { o['5.3'].examples[2].steps[0].math = '−2x − 2y = 6, 2x + 3y = 14' },
    'break-even at 40 minutes': o => { o['5.4'].examples[0].steps[2].math = 'm = 40' },
    '5³ evaluated as 25': o => { o['6.1'].examples[1].steps[2].math = '64 | 25' },
    'a middle term of 7x': o => { o['6.2'].examples[1].steps[2].math = 'x² + 7x − 10' },
    'swapped factor signs': o => { o['6.4'].examples[2].steps[2].math = '(x − 5)(x + 3)' },
    'a GCF game with k = 3': o => { o['6.3'].interactive.params.k = 3 },
    'a plan rate the goal does not state': o => { o['5.4'].interactive.params.b.per = 0.3 },
    'the figure’s crossing off the lines': o => { o['5.1'].figure.scene.points[0].y = 3 },
    'an area cell 2x where 3x belongs': o => { o['6.2'].figure.scene.cells[0][1] = '2x' },
    'a balance pan off by one': o => { o['5.2'].examples[0].steps[1].scene.right = ['9'] },
    'a bar part the wrong length': o => { o['5.4'].examples[0].scene.bars[0].parts[1].size = 45 },
    'a growth rate the goal does not state': o => { o['6.1'].interactive.params.rate = 0.05 },
    'a factor pair of the wrong number': o => { o['6.4'].examples[0].steps[0].math = '1 · 6 = 6, 2 · 4 = 8' },
  }
  for (const [name, change] of Object.entries(plant)) {
    const o = structuredClone(U5_6)
    change(o)
    assert.ok(problems(o).length > 0, `not caught: ${name}`)
  }
})
