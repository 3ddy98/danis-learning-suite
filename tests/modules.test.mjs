// node --test tests/modules.test.mjs — enforces catalog metadata parity, lazy chunk loaders, and ModuleAdapter contracts.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })

const {
  CATEGORIES,
  CATALOG_TOPICS,
  catalogLessonList,
  findCatalogLesson,
  findCatalogTopic,
  loadLesson,
  loadLessonsByIds,
  loadUnit,
} = await import('../src/data/catalog.ts')
const { TOPICS, allLessons, findLesson } = await import('../src/data/topics.ts')
const { RADIO_META, loadRadioGuide, loadRadioPool } = await import('../src/data/radio/meta.ts')
const { RADIO_POOLS, groupQuestions } = await import('../src/data/radio/index.ts')
const { findRadioGuide } = await import('../src/data/radio/guides/index.ts')
const { lessonResults } = await import('../src/learning.ts')
const {
  formatCategoryNames,
  hasTopicActivity,
  isReviewableItem,
  resolveAttemptLabel,
  resolveFlagItem,
  resolveTutorLocation,
  resolveTutorThreadTarget,
  summarizeCategory,
  summarizeTopic,
  topicMasteryGroups,
} = await import('../src/modules/registry.ts')

test('lightweight catalog metadata matches hydrated SAT lessons 1:1 (zero drift)', () => {
  const full = allLessons()
  const meta = catalogLessonList()
  assert.equal(meta.length, full.length)
  for (let i = 0; i < full.length; i++) {
    assert.equal(meta[i].lesson.id, full[i].lesson.id)
    assert.equal(meta[i].lesson.unitId, full[i].lesson.unitId)
    assert.equal(meta[i].lesson.minutes, full[i].lesson.minutes)
    assert.equal(meta[i].lesson.skill, full[i].lesson.skill)
    assert.deepEqual(meta[i].lesson.title, full[i].lesson.title)
    assert.deepEqual(meta[i].lesson.objective, full[i].lesson.objective)
    assert.equal(findCatalogLesson(full[i].lesson.id)?.topic.id, full[i].topic.id)
    assert.equal(findLesson(full[i].lesson.id)?.lesson.id, full[i].lesson.id)
  }
  assert.equal(CATALOG_TOPICS.length, TOPICS.length)
})

test('lightweight RADIO_META matches full RADIO_POOLS and guides 1:1', () => {
  assert.equal(RADIO_META.length, RADIO_POOLS.length)
  for (let i = 0; i < RADIO_POOLS.length; i++) {
    const meta = RADIO_META[i]
    const full = RADIO_POOLS[i]
    assert.equal(meta.id, full.id)
    assert.equal(meta.pool_size, full.pool_size)
    assert.equal(meta.errata, full.errata)
    assert.equal(meta.subelements.length, full.subelements.length)
    for (let s = 0; s < full.subelements.length; s++) {
      const mSub = meta.subelements[s]
      const fSub = full.subelements[s]
      assert.equal(mSub.id, fSub.id)
      assert.equal(mSub.guideMinutes, findRadioGuide(fSub.id)?.minutes)
      for (const g of mSub.topics) {
        assert.equal(g.count, groupQuestions(full, g.group).length, `${g.group}: count drift`)
      }
    }
  }
})

test('lazy module loaders fetch individual lessons, units, pools, and guides accurately', async () => {
  const l = await loadLesson('14.2')
  assert.ok(l && l.lesson.id === '14.2' && l.lesson.quiz.length === 5 && l.topic.id === 'sat-advanced-math-2')

  const u = await loadUnit('u7')
  assert.ok(u && u.unit.id === 'u7' && u.unit.lessons.length > 0 && u.topic.id === 'algebra-1-part-2')

  const multi = await loadLessonsByIds(['1.1', '20.1'])
  assert.equal(multi.size, 2)
  assert.equal(multi.get('1.1')?.topic.id, 'algebra-1')
  assert.equal(multi.get('20.1')?.topic.id, 'sat-geometry-trig')

  const tech = await loadRadioPool('technician')
  assert.ok(tech && tech.questions.length === tech.pool_size && tech.id === 'technician')

  const gT6 = await loadRadioGuide('T6')
  const gE9 = await loadRadioGuide('radio:E9')
  assert.ok(gT6 && gT6.subelementId === 'T6')
  assert.ok(gE9 && gE9.subelementId === 'E9')
})

test('ModuleAdapter registry summarizes, resolves flags/attempts/tutor, and guards reviewability uniformly', () => {
  const satTopic = findCatalogTopic('algebra-1')
  const radioTopic = findCatalogTopic('radio-technician')
  assert.ok(satTopic && radioTopic)

  const progress = {
    '1.1': { status: 'complete', quiz_best: 100, interactive_done: 1, step: 'quiz' },
    'radio:T1': { status: 'complete', quiz_best: 83, interactive_done: 1, step: 'quiz' },
  }
  const attempts = [
    { ref_type: 'quiz', ref_id: '1.1', score: 100, passed: 1, created_at: '2026-12-01 12:00:00' },
    { ref_type: 'quiz', ref_id: '1.1', score: 90, passed: 1, created_at: '2026-12-03 12:00:00' },
    { ref_type: 'test', ref_id: 'radio-exam:technician', score: 86, passed: 1, created_at: '2026-12-04 12:00:00' },
  ]
  const review = [
    { lesson_id: '1.2', skill: 'order-of-ops' },
    { lesson_id: 'radio:T2', skill: 'T2' },
  ]

  const satSum = summarizeTopic(satTopic, 'en', progress, attempts, review)
  const radSum = summarizeTopic(radioTopic, 'en', progress, attempts, review)
  assert.equal(satSum.passed, 1)
  assert.equal(satSum.flagCount, 1)
  assert.equal(radSum.passed, 1)
  assert.equal(radSum.flagCount, 1)

  assert.ok(hasTopicActivity(satTopic, progress, attempts))
  assert.ok(hasTopicActivity(radioTopic, progress, attempts))

  const parsed = lessonResults(attempts)
  const satGroups = topicMasteryGroups(satTopic, 'en', progress, attempts, review, parsed)
  assert.equal(satGroups.mastered, 1)
  assert.equal(satGroups.passed, 1)
  const radGroups = topicMasteryGroups(radioTopic, 'en', progress, attempts, review, parsed)
  assert.equal(radGroups.passed, 1)

  assert.equal(resolveFlagItem('1.2', 'en')?.route, 'lesson/1.2')
  assert.equal(resolveFlagItem('radio:T2', 'en')?.route, 'radio/technician/drill/T2')
  assert.ok(resolveAttemptLabel(attempts[0], 'en').includes('1.1'))
  assert.ok(resolveAttemptLabel(attempts[2], 'en').includes('Technician'))

  assert.ok(resolveTutorLocation('en', { lessonId: '5.1', step: 'teach' })?.includes('5.1'))
  assert.ok(resolveTutorLocation('en', { lessonId: 'radio:T6', step: 'teach' })?.includes('T6'))
  assert.equal(resolveTutorThreadTarget('en', '5.1')?.href, '#/lesson/5.1')
  assert.equal(resolveTutorThreadTarget('en', 'radio:T6')?.href, '#/radio/technician/learn/T6')

  assert.equal(isReviewableItem('1.1'), true)
  assert.equal(isReviewableItem('radio:T1'), false)

  const catSummary = summarizeCategory(CATALOG_TOPICS.filter(tp => tp.category === 'sat'), 'en', progress, attempts)
  assert.ok(catSummary.includes('lessons passed'))
  assert.ok(formatCategoryNames('en').includes(CATEGORIES[0].title.en))
})
