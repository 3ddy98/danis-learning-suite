// Run: node --test tests/review.test.mjs
// The daily review's round trip through the schedule: what ReviewPage records is what learning.ts reads back.
process.env.TZ = 'America/Mexico_City'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dueReviews, masteryLevel, reviewSchedule } from '../src/learning.ts'
import { perLesson, sampleTest } from '../src/assessmentLogic.ts'

const today = new Date(2026, 11, 10, 9) // 10 Dec 2026, 09:00 local
const at = (daysAgo, hour = 12) => new Date(2026, 11, 10 - daysAgo, hour).toISOString().slice(0, 19).replace('T', ' ')
const quiz = (id, score, daysAgo) => ({ ref_type: 'quiz', ref_id: id, score, passed: score >= 80 ? 1 : 0, created_at: at(daysAgo) })
// Same shape as ReviewPage's api.attempt: the server stores perLesson as answers_json.
const review = (refId, results, daysAgo, hour) => ({ ref_type: 'review', ref_id: refId, score: 0, passed: 0, created_at: at(daysAgo, hour), answers_json: JSON.stringify(results) })
const row = quiz_best => ({ status: 'complete', quiz_best, interactive_done: 1, step: 'quiz' })
const progress = { a: row(100), b: row(90), c: row(80), d: row(40) }
const base = [quiz('a', 100, 5), quiz('b', 90, 3), quiz('c', 80, 1), quiz('d', 40, 3)]

test('reviewSchedule gives each passed lesson its due day, most overdue first, and agrees with dueReviews', () => {
  assert.deepEqual(reviewSchedule(progress, base), [
    { lessonId: 'a', due: '2026-12-07' },
    { lessonId: 'b', due: '2026-12-09' },
    { lessonId: 'c', due: '2026-12-11' }, // passed yesterday; due once more than 1 day has passed
  ])
  assert.deepEqual(dueReviews(progress, base, today), ['a', 'b'])
})

test('a review that holds moves the lesson to a longer gap and masters it; one that slips stays due', () => {
  const results = [{ lessonId: 'a', skill: 's', correct: 2, total: 2, pct: 100 }, { lessonId: 'b', skill: 's', correct: 1, total: 2, pct: 50 }]
  const after = [review('daily', results, 0, 23), ...base] // late evening: stored on the next UTC day, still today locally
  assert.deepEqual(dueReviews(progress, after, today), ['b'])
  assert.equal(reviewSchedule(progress, after).find(r => r.lessonId === 'a').due, '2026-12-14') // 2 pass days: gap 3
  assert.equal(masteryLevel('a', progress, after), 'mastered')
  assert.equal(masteryLevel('b', progress, after), 'passed')
})

test('a second review on the same day adds nothing', () => {
  const r = [{ lessonId: 'a', pct: 100 }]
  const once = [review('daily', r, 0), ...base], twice = [review('daily', r, 0), ...once]
  assert.deepEqual(reviewSchedule(progress, twice), reviewSchedule(progress, once))
})

test('extra practice never changes the schedule or mastery, for better or worse', () => {
  const good = [review('extra', [{ lessonId: 'c', pct: 100 }], 0), ...base]
  const bad = [review('extra', [{ lessonId: 'c', pct: 0 }], 0), ...base]
  assert.deepEqual(reviewSchedule(progress, good), reviewSchedule(progress, base))
  assert.deepEqual(reviewSchedule(progress, bad), reviewSchedule(progress, base))
  assert.equal(masteryLevel('c', progress, good), 'passed')
})

test('a session of six spreads over up to three lessons and is scored per lesson', () => {
  const lesson = id => ({ id, skill: id, quiz: [1, 2, 3, 4, 5].map(n => ({ id: `${id}${n}`, answer: 0, choices: [] })) })
  const ls = ['x', 'y', 'z'].map(lesson)
  const counts = qs => Object.values(Object.groupBy(qs, q => q.id[0])).map(g => g.length).sort()
  assert.deepEqual(counts(sampleTest(ls, 6)), [2, 2, 2])
  assert.deepEqual(counts(sampleTest(ls.slice(0, 2), 6)), [3, 3])
  assert.deepEqual(counts(sampleTest(ls.slice(0, 1), 6)), [5])
  const qs = sampleTest(ls, 6), answers = Object.fromEntries(qs.map(q => [q.id, q.id[0] === 'x' ? 0 : 1]))
  assert.deepEqual(perLesson(ls, qs, answers).map(p => [p.lessonId, p.pct]), [['x', 100], ['y', 0], ['z', 0]])
})
