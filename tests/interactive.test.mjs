import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fmt, keyStep, labelStep } from '../src/interactiveLogic.ts'

test('numbers take a typographic minus', () => {
  assert.equal(fmt(-4), '−4')
  assert.equal(fmt(3), '3')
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
