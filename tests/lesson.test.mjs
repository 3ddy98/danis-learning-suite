import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resumeStep, nextAfter, lineParts, toTex, titlePool, nextChoices } from '../src/components/lesson/logic.ts'

const row = (step, status = 'in-progress', interactive_done = 0) => ({ step, status, interactive_done, quiz_best: 0 })
const T = (en, es = en) => ({ en, es })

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

test('line highlight only marks a minority of new terms', () => {
  const moved = (line, prev) => lineParts(line, prev).filter(p => p.moved).map(p => p.text)
  assert.deepEqual(moved('3x = 15', '3x + 5 = 20'), ['15'])
  assert.deepEqual(moved('x = 5', '3x = 15'), []) // every term new: no highlight
  assert.deepEqual(moved('3x + 5 = 20', null), [])
})

test('line tokens: prose stays text, maths becomes TeX', () => {
  const parts = lineParts('x = 5. Check: 3(5)+5 = 20 ✓', '3x = 15')
  assert.deepEqual(parts.map(p => p.tex === null), [false, false, false, true, false, false, false, true])
  assert.equal(lineParts('−9 está más a la izquierda que −4.', null).find(p => p.text === 'a').tex, null)
  assert.equal(lineParts('let x = what each friend pays', null)[1].tex, 'x')
  assert.equal(lineParts('El MCD de 4x² y 2x es 2x', null).find(p => p.text === 'y').tex, null)
  assert.equal(lineParts('6 + y = 10 → y = 4', null).filter(p => p.tex === 'y').length, 2)
  assert.equal(toTex('$21.50'), '\\$21.50')
  assert.equal(toTex('−3x²'), '-3x^2')
})

test('predictions: real title plus distinct, non-synonymous distractors', () => {
  const ex = (...titles) => ({ steps: titles.map(t => ({ title: T(t) })) })
  const ex1 = ex('Subtract 5', 'Divide by 3')
  const ex2 = ex('The problem', 'Add 3 to both sides', 'Divide both sides by 4', 'Check')
  const pool = titlePool([ex1, ex2])
  assert.ok(!pool.some(t => t.en === 'The problem'))
  const titles = ex2.steps.map(s => s.title)
  const c = nextChoices(titles, 1, pool, 'en').map(t => t.en)
  assert.equal(c.length, 3)
  assert.ok(c.includes('Add 3 to both sides') && c.includes('Divide both sides by 4')) // skip-ahead distractor first
  const d = nextChoices(titles, 2, pool, 'en').map(t => t.en)
  assert.ok(d.includes('Divide both sides by 4') && !d.includes('Divide by 3')) // same verb would also be right
  assert.ok(!d.includes('Add 3 to both sides')) // already done
  assert.deepEqual(nextChoices([T('Step'), T('')], 1, pool, 'en'), []) // untitled step: no question
  const mult = nextChoices([T('The problem'), T('Multiply')], 1, [T('Resist and multiply first'), T('Add')], 'en').map(t => t.en)
  assert.deepEqual(mult.sort(), ['Add', 'Multiply'])
})
