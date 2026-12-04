// node --test tests/tutor.test.mjs — unit tests for AI Tutor context awareness, modes, chips, dedupe, and timestamps.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })

const {
  TUTOR_MAX_W,
  TUTOR_MIN_W,
  clampTutorWidth,
  cleanPreview,
  effectiveTutorMode,
  isExamLocked,
  isRadioContext,
  mergeHistoryMessages,
  relativeTime,
  resolveThreadTarget,
  tutorFollowUpChips,
  tutorLocationLabel,
  tutorStarterChips,
} = await import('../src/tutorLogic.ts')
const { parseUtc } = await import('../src/learning.ts')

test('tutorLocationLabel formats SAT lessons, Radio subelements, exams, and pages without leaking raw IDs', () => {
  const radioGuide = tutorLocationLabel('en', { topicId: 'radio-technician', lessonId: 'radio:T6', step: 'teach' })
  assert.ok(!radioGuide.includes('radio:'), `should not leak raw id: ${radioGuide}`)
  assert.ok(radioGuide.includes('T6') && radioGuide.includes('Guide'), radioGuide)

  const radioEs = tutorLocationLabel('es', { topicId: 'radio-extra', lessonId: 'radio:E9', step: 'quiz' })
  assert.ok(radioEs.includes('E9') && radioEs.includes('Práctica'), radioEs)

  const radioExam = tutorLocationLabel('en', { lessonId: 'radio-exam:technician', step: 'test' })
  assert.ok(radioExam.includes('FCC Exam') && radioExam.includes('Technician'), radioExam)

  const sat = tutorLocationLabel('en', { lessonId: '5.1', step: 'examples' })
  assert.ok(sat.includes('5.1') && sat.includes('Examples'), sat)

  assert.equal(tutorLocationLabel('en', { step: 'catalog' }), 'Topic catalog')
})

test('exam guardrail locks tutoring mode to coach during live tests and unlocks afterward', () => {
  assert.equal(isExamLocked({ step: 'test' }), true)
  assert.equal(isExamLocked({ step: 'test-review' }), false)
  assert.equal(effectiveTutorMode('explain', { step: 'test' }), 'coach')
  assert.equal(effectiveTutorMode('quiz', { step: 'test' }), 'coach')
  assert.equal(effectiveTutorMode('explain', { step: 'teach' }), 'explain')
  assert.equal(effectiveTutorMode('quiz', { step: 'test-review' }), 'quiz')
})

test('starter and follow-up chips adapt cleanly to SAT Math vs FCC Amateur Radio and exam lock', () => {
  assert.equal(isRadioContext({ topicId: 'radio-technician' }), true)
  assert.equal(isRadioContext({ topicId: 'algebra-1' }), false)

  const radioChips = tutorStarterChips({ topicId: 'radio-general', lessonId: 'radio:G1', step: 'teach' })
  assert.ok(radioChips.some(c => /FCC|exam/i.test(c.en)), 'radio chips should mention FCC/exam')

  const satChips = tutorStarterChips({ topicId: 'algebra-1', lessonId: '2.1', step: 'examples' })
  assert.ok(satChips.some(c => /step|example/i.test(c.en)), 'SAT chips should fit worked examples')

  const quizWrong = tutorStarterChips({ lessonId: '2.1', step: 'quiz', lastAnswer: 'x = 9' })
  assert.equal(quizWrong[0].en, 'Why is my answer wrong?')

  const lockedFollowUps = tutorFollowUpChips({ step: 'test' })
  assert.ok(lockedFollowUps.every(c => !/example|quiz/i.test(c.en)), 'exam follow-ups should stay hint-only')
})

test('resolveThreadTarget resolves lesson & radio thread IDs into clickable routes and labels', () => {
  const sat = resolveThreadTarget('en', '5.1')
  assert.equal(sat.href, '#/lesson/5.1')
  assert.ok(sat.label.includes('5.1'))

  const radio = resolveThreadTarget('en', 'radio:T6')
  assert.equal(radio.href, '#/radio/technician/learn/T6')
  assert.ok(radio.label.includes('T6') && radio.label.includes('Technician'))

  const gen = resolveThreadTarget('en', '')
  assert.equal(gen.href, null)
})

test('mergeHistoryMessages deduplicates StrictMode reloads without dropping new local messages', () => {
  const loaded = [
    { id: 1, role: 'user', content: 'Hi' },
    { id: 2, role: 'assistant', content: 'Hello!' },
  ]
  assert.equal(mergeHistoryMessages(loaded, loaded).length, 2)
  const merged = mergeHistoryMessages(loaded, [...loaded, { role: 'user', content: 'Follow up' }])
  assert.equal(merged.length, 3)
  assert.equal(merged[2].content, 'Follow up')
})

test('clampTutorWidth, relativeTime, and parseUtc handle both SQLite and PostgreSQL ISO timestamps', () => {
  assert.equal(clampTutorWidth(100), TUTOR_MIN_W)
  assert.equal(clampTutorWidth(999), TUTOR_MAX_W)
  assert.equal(clampTutorWidth(460), 460)

  const tSql = parseUtc('2026-12-04 20:00:00')
  const tIso = parseUtc('2026-12-04T20:00:00.000Z')
  assert.equal(tSql.getTime(), tIso.getTime())

  const now = new Date('2026-12-04T20:05:00Z')
  assert.equal(relativeTime('2026-12-04 20:00:00', 'en', now), '5m ago')
  assert.equal(relativeTime('2026-12-04T20:00:00.000Z', 'es', now), 'Hace 5 min')

  assert.equal(cleanPreview('**Slope** is $$m = \\frac{y_2 - y_1}{x_2 - x_1}$$'), 'Slope is m = y 2 - y 1 x 2 - x 1')
})
