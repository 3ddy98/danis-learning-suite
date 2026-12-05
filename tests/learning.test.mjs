// Run: node --test tests/learning.test.mjs
process.env.TZ = 'America/Mexico_City' // UTC-6 all year: an evening attempt is stored on the next UTC day
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { localDay, lessonResults, masteryLevel, masteryMap, reviewSchedule, streak, weekActivity, dueReviews, nextLesson } from '../src/learning.ts'

const today = new Date(2026, 11, 10, 9) // 10 Dec 2026, 09:00 local
// SQLite-style UTC timestamp for a local day `daysAgo` before today, at the given local hour
const at = (daysAgo, hour = 12) => new Date(2026, 11, 10 - daysAgo, hour).toISOString().slice(0, 19).replace('T', ' ')
const quiz = (id, score, daysAgo) => ({ ref_type: 'quiz', ref_id: id, score, passed: score >= 80 ? 1 : 0, created_at: at(daysAgo) })
const unitTest = (perLesson, daysAgo) => ({ ref_type: 'test', ref_id: 'u1', score: 50, passed: 0, created_at: at(daysAgo), answers_json: JSON.stringify(perLesson) })
const row = quiz_best => ({ status: 'in-progress', quiz_best, interactive_done: 1, step: 'quiz' })

test('localDay uses the local calendar day, not the UTC one', () => {
  assert.equal(localDay('2026-12-03 03:00:00'), '2026-12-02')
  assert.equal(localDay(at(0, 22)), '2026-12-10')
})

test('lessonResults flattens quizzes, test breakdowns and skips bad JSON', () => {
  const r = lessonResults([quiz('1.1', 80, 0), unitTest([{ lessonId: '1.2', pct: 33 }, { lessonId: '1.3', pct: 100 }], 1), { ...unitTest([], 2), answers_json: '{oops' }])
  assert.deepEqual(r, [
    { lessonId: '1.1', pct: 80, day: '2026-12-10' },
    { lessonId: '1.2', pct: 33, day: '2026-12-09' },
    { lessonId: '1.3', pct: 100, day: '2026-12-09' },
  ])
})

test('masteryLevel', () => {
  const attempts = [quiz('1.1', 90, 5), unitTest([{ lessonId: '1.1', pct: 100 }, { lessonId: '1.3', pct: 20 }], 2), quiz('1.2', 80, 3), quiz('1.2', 100, 3)]
  const progress = { '1.1': row(90), '1.2': row(100), '2.1': row(0) }
  assert.equal(masteryLevel('1.1', progress, attempts), 'mastered') // passed, then ≥ 80 on a later day
  assert.equal(masteryLevel('1.2', progress, attempts), 'passed') // passed twice, same day
  assert.equal(masteryLevel('2.1', progress, attempts), 'started') // progress row only
  assert.equal(masteryLevel('1.3', progress, attempts), 'started') // test result only
  assert.equal(masteryLevel('4.1', progress, attempts), 'new')
})

test('streak counts back from today, or from yesterday when today is empty', () => {
  assert.equal(streak([], today), 0)
  assert.equal(streak([quiz('1.1', 50, 0), quiz('1.1', 50, 1), quiz('1.1', 50, 2), quiz('1.1', 50, 4)], today), 3)
  assert.equal(streak([quiz('1.1', 50, 1), quiz('1.1', 50, 2)], today), 2)
  assert.equal(streak([quiz('1.1', 50, 2)], today), 0)
  // late evening yesterday is stored as today in UTC, but counts as yesterday
  assert.equal(streak([{ ...quiz('1.1', 50, 0), created_at: at(1, 23) }, quiz('1.1', 50, 2)], today), 2)
})

test('weekActivity is 7 days, oldest first, today last', () => {
  assert.deepEqual(weekActivity([quiz('1.1', 50, 0), quiz('1.1', 50, 6), quiz('1.1', 50, 7)], today), [true, false, false, false, false, false, true])
})

test('dueReviews spaces reviews 1, 3, 7, 14 days by number of pass days', () => {
  const progress = { a: row(100), b: row(100), c: row(100), d: row(100), e: row(60), f: row(90) }
  const attempts = [
    quiz('a', 100, 1), // passed once, 1 day ago: not yet (needs > 1)
    quiz('b', 100, 2), // passed once, 2 days ago: due
    quiz('c', 100, 9), quiz('c', 90, 3), // 2 pass days, last 3 days ago: not yet (needs > 3)
    quiz('d', 100, 9), quiz('d', 90, 4), // 2 pass days, last 4 days ago: due
    quiz('e', 60, 20), // never passed
    // f: passed per progress but no attempt left in the history: not due
  ]
  assert.deepEqual(dueReviews(progress, attempts, today), ['b', 'd'])
  // 4 or more pass days: needs > 14
  assert.deepEqual(dueReviews({ a: row(100) }, [30, 25, 20, 14].map(n => quiz('a', 100, n)), today), [])
  assert.deepEqual(dueReviews({ a: row(100) }, [40, 30, 25, 20, 15].map(n => quiz('a', 100, n)), today), ['a'])
})

test('nextLesson is the first not-yet-passed lesson in course order', () => {
  assert.equal(nextLesson(['0.1', '1.1', '1.2'], {}), '0.1')
  assert.equal(nextLesson(['0.1', '1.1', '1.2'], { '0.1': row(100), '1.1': row(70), '1.2': row(90) }), '1.1')
  assert.equal(nextLesson(['0.1'], { '0.1': row(80) }), undefined)
})

test('masteryMap matches masteryLevel in a single pass and reviewSchedule respects include filter', () => {
  const attempts = [quiz('1.1', 90, 5), quiz('1.1', 95, 2), quiz('1.2', 85, 3), quiz('radio:T1', 90, 2)]
  const progress = { '1.1': row(95), '1.2': row(85), '2.1': row(40), 'radio:T1': row(90) }
  const map = masteryMap(['1.1', '1.2', '2.1', '3.1'], progress, attempts)
  assert.deepEqual(map, { '1.1': 'mastered', '1.2': 'passed', '2.1': 'started', '3.1': 'new' })

  const filtered = reviewSchedule(progress, attempts, id => !id.startsWith('radio:'))
  assert.ok(filtered.every(s => !s.lessonId.startsWith('radio:')), 'non-reviewable module items excluded from schedule')
  assert.deepEqual(dueReviews(progress, attempts, today, id => !id.startsWith('radio:')), ['1.2'])
})
