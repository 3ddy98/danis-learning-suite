import { test } from 'node:test'
import assert from 'node:assert/strict'
import { linear, term, keyStep, labelStep, ineqSymbol, crossing, labelX, balanceStages, splitTiles, gcd } from '../src/interactiveLogic.ts'

test('linear expressions read naturally', () => {
  assert.equal(linear(2, 1), '2x + 1')
  assert.equal(linear(-1, 3), '−x + 3')
  assert.equal(linear(1, -2), 'x − 2')
  assert.equal(linear(3, 0), '3x')
  assert.equal(linear(0, -4), '−4')
  assert.equal(term(-2), '−2x')
})

test('keyStep moves by one and stays in range', () => {
  assert.equal(keyStep('ArrowRight', 3, -5, 5), 4)
  assert.equal(keyStep('ArrowDown', -5, -5, 5), -5)
  assert.equal(keyStep('End', 0, -5, 5), 5)
  assert.equal(keyStep('a', 0, -5, 5), null)
})

test('number line labels thin out on long lines', () => {
  assert.equal(labelStep(-10, 10), 2)
  assert.equal(labelStep(-6, 6), 1)
  assert.equal(labelStep(-10, 10, true), 5)
  assert.equal(labelStep(-6, 6, true), 2)
})

test('inequality symbol follows direction and end type', () => {
  assert.equal(ineqSymbol('right', false), '>')
  assert.equal(ineqSymbol('left', true), '≤')
})

test('crossing of two lines', () => {
  assert.deepEqual(crossing(1, 1, -1, 3), { x: 1, y: 2 })
  assert.equal(crossing(2, 1, 2, 5), null)
})

test('line label sits inside the window', () => {
  for (const [m, b] of [[2, 1], [3, 2], [-1, 3], [0, 0], [0.5, 3]]) {
    const x = labelX(m, b, 6)
    assert.ok(Math.abs(m * x + b) <= 5, `${m}x + ${b} at ${x}`)
  }
})

test('balance stages for every balance lesson', () => {
  // 2.1: x + 7 = 15 needs one subtraction and no division (dividing by 1 is not a step)
  let r = balanceStages(1, 7, 15)
  assert.deepEqual(r.stages.map(s => s.op), ['subtract', undefined])
  assert.deepEqual(r.stages[1], { left: ['x'], right: ['8'], value: 8 })
  // 2.2: 3x + 5 = 20
  r = balanceStages(3, 5, 20)
  assert.deepEqual(r.stages.map(s => [s.left.join(' + '), s.right.join(' + ')]), [['3x + 5', '20'], ['3x', '15'], ['x', '5']])
  // 2.3: 5x + 3 = 3x + 11
  r = balanceStages(5, 3, 11, 3)
  assert.deepEqual(r.stages.map(s => s.op), ['gather', 'subtract', 'divide', undefined])
  assert.equal(r.x, 4)
  assert.deepEqual(r.stages.map(s => s.value), [23, 11, 8, 4]) // 5·4 + 3, 2·4 + 3, 2·4, 4
  // 5.3: 2x = 12, only a division
  r = balanceStages(2, 0, 12)
  assert.deepEqual(r.stages.map(s => s.op), ['divide', undefined])
})

test('tiles split into equal groups only by a common factor', () => {
  assert.equal(gcd(6, 9), 3)
  assert.deepEqual(splitTiles(6, 9, 3), { each: { x: 2, u: 3 }, rest: { x: 0, u: 0 }, even: true })
  assert.equal(splitTiles(6, 9, 2).even, false)
  assert.deepEqual(splitTiles(6, 9, 2).rest, { x: 0, u: 1 })
})
