import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resumeStep, nextAfter } from '../src/components/lesson/logic.ts'
import { toTex } from '../src/mathify.ts'

const row = (step, status = 'in-progress', interactive_done = 0) => ({ step, status, interactive_done, quiz_best: 0 })

test('resume: saved step while in progress, Learn when new or finished', () => {
  assert.equal(resumeStep(undefined, false), 'teach')
  assert.equal(resumeStep(row('examples'), false), 'examples')
  assert.equal(resumeStep(row('quiz', 'complete', 1), true), 'teach')
  assert.equal(resumeStep(row('quiz'), false), 'interact') // never resume into a locked quiz
  assert.equal(resumeStep(row('bogus'), false), 'teach')
})

test('next after a passed quiz: lesson, then unit test, including after the last lesson', () => {
  const list = [['1.1', 'u1'], ['1.2', 'u1'], ['2.1', 'u2']].map(([id, u]) => ({ lesson: { id }, unit: { id: u } }))
  assert.deepEqual(nextAfter(list, '1.1'), { kind: 'lesson', id: '1.2' })
  assert.deepEqual(nextAfter(list, '1.2'), { kind: 'test', unitId: 'u1' })
  assert.deepEqual(nextAfter(list, '2.1'), { kind: 'test', unitId: 'u2' })
  assert.deepEqual(nextAfter(list, 'nope'), { kind: 'dashboard' })
})

test('toTex keeps currency and turns minus and powers into TeX', () => {
  assert.equal(toTex('$21.50'), '\\$21.50')
  assert.equal(toTex('−3x²'), '-3x^2')
})
