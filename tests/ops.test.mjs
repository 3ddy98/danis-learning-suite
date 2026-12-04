// node --test tests/ops.test.mjs — the Ladder's line logic and the pictures' maths (src/components/ops, src/components/scene).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { toks, sides, branches, system, focusRanges, partRanges, strikes, fresh, flips, moveChoices } from '../src/components/ops/logic.ts'
import { fnAt, fnText, sampleFn, parseTerm, termText, sideText, addTo, splitPan, isolated, num, termIn, solve, sideAt, describe, change } from '../src/components/scene/logic.ts'

const cut = (s, rs) => rs.map(([a, b]) => s.slice(a, b))

test('a line splits into sides at its first relation', () => {
  const s = sides(toks('3x + 5 = 20'))
  assert.deepEqual(s.left.map(t => t.text), ['3x', '+', '5'])
  assert.equal(s.rel.text, '=')
  assert.deepEqual(s.right.map(t => t.text), ['20'])
  assert.equal(sides(toks('−2x ≤ 8')).rel.text, '≤')
  assert.equal(sides(toks('3 + 4 × 2²')).rel, null)
})

test('branches and systems', () => {
  assert.deepEqual(branches('x = 8 | x = −2').map(b => b.text), ['x = 8', 'x = −2'])
  assert.equal(branches('x = 8 | x = −2')[1].at, 8)
  assert.deepEqual(system('x + y = 10, x − y = 2').map(p => p.text), ['x + y = 10', 'x − y = 2'])
  assert.equal(system('(1, 3), (2, 5)'), null)
  assert.equal(system('y = 2x + 1'), null)
})

test('focus prefers whole tokens and is found in every branch', () => {
  const line = '15 = 3x + 5'
  assert.deepEqual(cut(line, focusRanges(line, '+ 5')), ['+ 5'])
  assert.deepEqual(focusRanges(line, '5'), [[10, 11]]) // the lone 5, not the one inside 15
  const b = 'x − 3 = 5 | x − 3 = −5'
  assert.deepEqual(cut(b, focusRanges(b, '− 3')), ['− 3', '− 3'])
  assert.deepEqual(focusRanges('3x = 15', '+ 5'), [])
  assert.deepEqual(focusRanges('3x = 15', undefined), [])
})

test('game parts never overlap', () => {
  const line = '3 + 4 × 2²'
  assert.deepEqual(cut(line, partRanges(line, ['+', '×', '2²'])), ['+', '×', '2²'])
  assert.deepEqual(partRanges(line, ['9']), [null])
  assert.deepEqual(cut('2 + 2', partRanges('2 + 2', ['2', '2'])), ['2', '2'])
})

test('strikes: the undone term, or the terms that cancel when eliminating', () => {
  assert.deepEqual(cut('3x + 5 = 20', strikes({ op: 'both', sym: '−5', focus: '+ 5' }, '3x + 5 = 20')), ['+ 5'])
  assert.deepEqual(strikes({ op: 'both', sym: '÷3', focus: '3x' }, '3x = 15'), [])
  const sys = 'x + y = 10, x − y = 2'
  assert.deepEqual(cut(sys, strikes({ op: 'eliminate', sym: '+' }, sys)), ['+ y', '− y'])
  const sys2 = '2x + y = 7, x + y = 4'
  assert.deepEqual(cut(sys2, strikes({ op: 'eliminate', sym: '−' }, sys2)), ['+ y', '+ y'])
  // a leading minus belongs to the term: −2x and 2x cancel when added
  const sys3 = '2x + 3y = 13, −2x + y = 3'
  assert.deepEqual(cut(sys3, strikes({ op: 'eliminate', sym: '+' }, sys3)), ['2x', '−2x'])
})

test('fresh marks only what changed, and nothing when everything did', () => {
  assert.deepEqual(cut('3x = 15', fresh('3x + 5 = 20', '3x = 15')), ['15'])
  assert.deepEqual(cut('3 + 16', fresh('3 + 4 × 4', '3 + 16')), ['16'])
  assert.deepEqual(fresh('3x = 15', 'x = 5'), [])
  assert.deepEqual(fresh(null, 'x = 5'), [])
  assert.deepEqual(fresh('x − 3 = ±5', 'x − 3 = 5 | x − 3 = −5'), [])
})

test('dividing an inequality by a negative flips it', () => {
  assert.equal(flips('both', '÷(−2)', '−2x < 10'), true)
  assert.equal(flips('both', '÷2', '2x < 10'), false)
  assert.equal(flips('both', '÷(−2)', '−2x = 10'), false)
})

test('move choices: the right move with the authored alternatives, in a stable order', () => {
  const L = (en, es) => ({ en, es })
  const step = { do: L('Subtract 5', 'Resta 5'), alts: [{ do: L('Divide by 3', 'Divide entre 3'), why: L('a', 'a') }] }
  const c = moveChoices(step, [L('Divide by 3', 'x'), L('Add 5', 'Suma 5'), L('Add 9', 'Suma 9')])
  assert.equal(c.length, 3)
  assert.equal(c.filter(x => x.right).length, 1)
  assert.deepEqual(c.map(x => x.do.en).sort(), ['Add 5', 'Divide by 3', 'Subtract 5'])
  assert.ok(c.find(x => x.do.en === 'Divide by 3').why)
  assert.deepEqual(moveChoices(step, []).map(x => x.do.en).length, 2)
})

test('functions evaluate and read naturally', () => {
  assert.equal(fnAt({ type: 'line', m: 2, b: 1 }, 3), 7)
  assert.equal(fnAt({ type: 'vertex', a: 2, h: 1, k: 3 }, 2), 5)
  assert.equal(fnAt({ type: 'factored', a: 1, p: 2, q: -3 }, 2), 0)
  assert.equal(fnAt({ type: 'exp', a: 3, b: 2 }, 3), 24)
  assert.equal(fnAt({ type: 'abs', a: -1, h: 2, k: 4 }, 5), 1)
  assert.equal(fnText({ type: 'line', m: 2, b: 1 }), 'y = 2x + 1')
  assert.equal(fnText({ type: 'line', m: -1, b: 4 }), 'y = −x + 4')
  assert.equal(fnText({ type: 'line', m: 0.5, b: -2 }), 'y = 0.5x − 2')
  assert.equal(fnText({ type: 'line', m: 0, b: 3 }), 'y = 3')
  assert.equal(fnText({ type: 'quad', a: 1, b: 0, c: -4 }), 'y = x² − 4')
  assert.equal(fnText({ type: 'quad', a: -2, b: 1, c: 3 }), 'y = −2x² + x + 3')
  assert.equal(fnText({ type: 'vertex', a: 2, h: 1, k: 3 }), 'y = 2(x − 1)² + 3')
  assert.equal(fnText({ type: 'vertex', a: -1, h: -2, k: 0 }), 'y = −(x + 2)²')
  assert.equal(fnText({ type: 'factored', a: 1, p: 2, q: -3 }), 'y = (x − 2)(x + 3)')
  assert.equal(fnText({ type: 'exp', a: 3, b: 2 }), 'y = 3·2ˣ')
  assert.equal(fnText({ type: 'abs', a: 1, h: 2, k: -1 }), 'y = |x − 2| − 1')
  const v = sampleFn({ type: 'abs', a: 1, h: 0.3, k: 0 }, -6, 6)
  assert.ok(v.some(([x, y]) => x === 0.3 && y === 0), 'the corner of the V is sampled')
  assert.equal(num(-2.5), '−2.5')
  assert.equal(num(1 / 3), '0.33')
})

test('balance terms parse, print, merge and share', () => {
  assert.deepEqual(parseTerm('3x'), { c: 3, v: 'x' })
  assert.deepEqual(parseTerm('−9'), { c: -9, v: '' })
  assert.deepEqual(parseTerm('x/4'), { c: 0.25, v: 'x' })
  assert.deepEqual(parseTerm('P'), { c: 1, v: 'P' })
  assert.deepEqual(parseTerm('−x'), { c: -1, v: 'x' })
  assert.equal(parseTerm('3(5)'), null)
  for (const s of ['3x', 'x', '−x', 'x/4', '2x/3', '−9', '2l', 'P/2', '15/2']) assert.equal(termText(parseTerm(s)), s)
  assert.equal(sideText([{ c: 2, v: 'x' }, { c: -9, v: '' }]), '2x − 9')
  assert.equal(sideText([]), '0')
  // 2x − 9 = 7, add 9 to both pans: −9 and +9 are a zero pair.
  assert.deepEqual(addTo([{ c: 2, v: 'x' }, { c: -9, v: '' }], { c: 9, v: '' }), [{ c: 2, v: 'x' }])
  assert.deepEqual(addTo([{ c: 7, v: '' }], { c: 9, v: '' }), [{ c: 16, v: '' }])
  assert.deepEqual(addTo([{ c: 12, v: '' }], { c: -2, v: 'x' }), [{ c: 12, v: '' }, { c: -2, v: 'x' }])
  // 3x = 15 into 3 groups is even; 15 into 2 leaves 1, and 3x into 2 leaves an x.
  assert.deepEqual(splitPan([{ c: 3, v: 'x' }], 3, 'x'), { each: [{ c: 1, v: 'x' }], rest: [] })
  assert.deepEqual(splitPan([{ c: 15, v: '' }], 2, 'x'), { each: [{ c: 7, v: '' }], rest: [{ c: 1, v: '' }] })
  assert.deepEqual(splitPan([{ c: 3, v: 'x' }], 2, 'x').rest, [{ c: 1, v: 'x' }])
  // A formula's other letters split as fractions: P − 2l into 2 groups is P/2 − l.
  assert.equal(sideText(splitPan([{ c: 1, v: 'P' }, { c: -2, v: 'l' }], 2, 'w').each), 'P/2 − l')
  assert.equal(isolated([[{ c: 1, v: 'x' }], [{ c: 5, v: '' }]], 'x'), 0)
  assert.equal(isolated([[{ c: 3, v: '' }], [{ c: 1, v: 'x' }]], 'x'), 1)
  assert.equal(isolated([[{ c: 1, v: 'x' }], [{ c: 1, v: 'x' }, { c: 2, v: '' }]], 'x'), null)
})

test('balance: focus text, the solution and the check row', () => {
  const T = s => parseTerm(s)
  assert.equal(termIn([T('3x'), T('5')], 1), '+ 5')
  assert.equal(termIn([T('2x'), T('−9')], 1), '− 9')
  assert.equal(termIn([T('3x'), T('5')], 0), '3x')
  assert.equal(solve([[T('3x'), T('5')], [T('20')]], 'x'), 5)
  assert.equal(solve([[T('5x'), T('3')], [T('3x'), T('11')]], 'x'), 4)
  assert.equal(solve([[T('2x'), T('−9')], [T('7')]], 'x'), 8)
  assert.equal(solve([[T('x/3'), T('2')], [T('8')]], 'x'), 18)
  assert.equal(solve([[T('P')], [T('2l'), T('2w')]], 'w'), null)
  assert.equal(sideAt([T('3x'), T('5')], 'x', 5), '3(5) + 5')
  assert.equal(sideAt([T('x'), T('7')], 'x', 8), '(8) + 7')
  assert.equal(sideAt([T('2x'), T('−9')], 'x', -1), '2(−1) − 9')
  assert.equal(sideAt([T('x/3'), T('2')], 'x', 18), '(18)/3 + 2')
})

test('scenes describe themselves in both languages', () => {
  const b = { kind: 'balance', left: ['3x'], right: ['15'], leave: [['5'], ['5']] }
  assert.equal(change(b, 'en'), '5 leaves both pans.')
  assert.equal(change(b, 'es'), '5 sale de ambos platillos.')
  assert.match(describe(b, 'en'), /^Balance scale\. Left pan: 3x\. Right pan: 15\. 5 leaves both pans\.$/)
  assert.match(describe({ kind: 'balance', left: ['x'], right: ['5'], groups: 3 }, 'en'), /3 equal groups/)
  assert.match(describe({ kind: 'plane', fns: [{ f: { type: 'line', m: 2, b: 1 } }], stairs: { x: 0, y: 1, run: 1, rise: 2, count: 2 } }, 'en'), /y = 2x \+ 1.*run 1, rise 2, 2 times/)
  for (const s of [{ kind: 'numberline', min: 0, max: 5 }, { kind: 'tiles', groups: [{ x: 1, u: 2 }] }, { kind: 'area', rows: ['x'], cols: ['3'] },
    { kind: 'table', head: ['x'], rows: [['1']] }, { kind: 'flow', nodes: [{ label: 'a' }], focus: 0 }, { kind: 'bar', bars: [{ parts: [{ label: 'x', size: 1 }] }] },
    { kind: 'mapping', inputs: ['1'], outputs: ['2'], arrows: [[0, 0]] }]) for (const l of ['en', 'es']) assert.ok(describe(s, l).length > 5, s.kind)
})
