// node --test tests/radio.test.mjs — verifies FCC Amateur Radio question pools, diagrams, exam sampling, and scoring.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })

const { RADIO_POOLS, cleanSubelementTitle, findRadioPool, findRadioSub, radioSubKey, subelementLabel } = await import('../src/data/radio/index.ts')
const { CATEGORIES, allLessons, findTopic } = await import('../src/data/topics.ts')
const { prepareRadioItems, radioPassPct, radioTopicSummary, sampleGroupDrill, sampleOfficialExam, sampleSubelementDrill, scoreRadioExam } = await import('../src/radioLogic.ts')

const seeded = (seed) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296 }
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])

test('all three FCC NCVEC pools load with expected sizes, subelements, groups, and clean question integrity', () => {
  assert.deepEqual(RADIO_POOLS.map(p => p.id), ['technician', 'general', 'extra'])
  const expected = {
    technician: { element: 2, pool: '2026-2030', qs: 409, exam: 35, pass: 26, subs: 10, groups: 35 },
    general: { element: 3, pool: '2023-2027', qs: 423, exam: 35, pass: 26, subs: 10, groups: 35 },
    extra: { element: 4, pool: '2024-2028', qs: 599, exam: 50, pass: 37, subs: 10, groups: 50 },
  }
  const seenIds = new Set()
  for (const pool of RADIO_POOLS) {
    const exp = expected[pool.id]
    assert.equal(pool.element, exp.element)
    assert.equal(pool.pool, exp.pool)
    assert.equal(pool.pool_size, exp.qs)
    assert.equal(pool.questions.length, exp.qs)
    assert.equal(pool.exam_questions, exp.exam)
    assert.equal(pool.passing_score, exp.pass)
    assert.equal(pool.subelements.length, exp.subs)
    const allGroups = pool.subelements.flatMap(s => s.topics.map(tp => tp.group))
    assert.equal(allGroups.length, exp.groups)
    assert.equal(new Set(allGroups).size, exp.groups)
    const subSet = new Set(pool.subelements.map(s => s.id))
    const groupSet = new Set(allGroups)

    for (const sub of pool.subelements) {
      const cleaned = cleanSubelementTitle(sub.title)
      assert.ok(cleaned.length >= 4 && !cleaned.endsWith('-'), `${sub.id}: messy title "${cleaned}"`)
      const lbl = subelementLabel(sub)
      assert.ok(lbl.en && lbl.es, `${sub.id}: bilingual label`)
      assert.equal(findRadioSub(radioSubKey(sub.id))?.sub.id, sub.id)
    }

    for (const q of pool.questions) {
      assert.ok(!seenIds.has(q.id), `duplicate question id ${q.id}`)
      seenIds.add(q.id)
      assert.ok(subSet.has(q.subelement), `${q.id}: unknown subelement ${q.subelement}`)
      assert.ok(groupSet.has(q.group), `${q.id}: unknown group ${q.group}`)
      assert.ok(q.question.trim().length > 5, `${q.id}: empty question`)
      assert.ok(['A', 'B', 'C', 'D'].includes(q.correct_answer), `${q.id}: invalid correct_answer`)
      const vals = ['A', 'B', 'C', 'D'].map(k => q.answers[k])
      assert.ok(vals.every(v => typeof v === 'string' && v.trim().length > 0), `${q.id}: blank choice`)
      assert.equal(q.correct_text, q.answers[q.correct_answer], `${q.id}: correct_text mismatch`)
    }
  }
  assert.equal(seenIds.size, 1431)
})

test('every NCVEC diagram referenced across all three pools exists as a valid PNG under public/radio-figures', () => {
  const figs = new Set(RADIO_POOLS.flatMap(p => p.questions.map(q => q.figure).filter(Boolean)))
  assert.equal(figs.size, 14)
  for (const fig of figs) {
    const file = join(process.cwd(), 'public', 'radio-figures', `${fig}.png`)
    assert.ok(existsSync(file), `missing diagram ${file}`)
    const buf = readFileSync(file)
    assert.ok(buf.length > 5000, `${fig}.png unexpectedly tiny (${buf.length} bytes)`)
    assert.deepEqual(buf.subarray(0, 8), PNG_SIG, `${fig}.png is not a valid PNG`)
  }
})

test('sampleOfficialExam draws exactly 1 question from every syllabus topic group (35 for Tech/General, 50 for Extra)', () => {
  for (const pool of RADIO_POOLS) {
    const expectedGroups = pool.subelements.flatMap(s => s.topics.map(tp => tp.group)).sort()
    const seenDraws = new Set()
    for (let s = 1; s <= 25; s++) {
      const qs = sampleOfficialExam(pool, seeded(s))
      assert.equal(qs.length, pool.exam_questions)
      assert.equal(new Set(qs.map(q => q.id)).size, pool.exam_questions)
      assert.deepEqual(qs.map(q => q.group).sort(), expectedGroups)
      for (const sub of pool.subelements) {
        assert.equal(qs.filter(q => q.subelement === sub.id).length, sub.exam_questions, `${pool.id} ${sub.id}`)
      }
      seenDraws.add(qs.slice(0, 5).map(q => q.id).join(','))
    }
    assert.ok(seenDraws.size >= 20, `${pool.id}: official exam draws should vary`)
  }
})

test('subelement drills, group drills, and choice shuffling preserve official answers', () => {
  const tech = findRadioPool('technician')
  const drill12 = sampleSubelementDrill(tech, 'T1', 12, seeded(42))
  assert.equal(drill12.length, 12)
  assert.equal(new Set(drill12.map(q => q.id)).size, 12)
  assert.ok(drill12.every(q => q.subelement === 'T1'))
  // T1 has 6 groups -> 12 questions should pull exactly 2 from every group
  const groupCounts = tech.subelements[0].topics.map(tp => drill12.filter(q => q.group === tp.group).length)
  assert.deepEqual(groupCounts, [2, 2, 2, 2, 2, 2])

  const drillAll = sampleSubelementDrill(tech, 'T1', 0, seeded(7))
  assert.equal(drillAll.length, tech.subelements[0].pool_questions)

  const gqs = sampleGroupDrill(tech, 'T6C', seeded(9))
  assert.ok(gqs.length >= 8 && gqs.every(q => q.group === 'T6C'))
  assert.ok(gqs.some(q => q.figure === 'T-1' || q.figure === 'T-2' || q.figure === 'T-3'))

  const items = prepareRadioItems(gqs, seeded(11))
  for (const it of items) {
    assert.deepEqual([...it.order].sort(), ['A', 'B', 'C', 'D'])
    assert.ok(it.order.includes(it.q.correct_answer))
  }
})

test('scoreRadioExam enforces exact FCC passing thresholds (26/35 and 37/50) and computes subelement diagnosis', () => {
  for (const pool of RADIO_POOLS) {
    assert.equal(radioPassPct(pool), 74)
    const qs = sampleOfficialExam(pool, seeded(101))
    const passAns = {}
    const failAns = {}
    qs.forEach((q, i) => {
      const wrong = ['A', 'B', 'C', 'D'].find(k => k !== q.correct_answer)
      passAns[q.id] = i < pool.passing_score ? q.correct_answer : wrong
      failAns[q.id] = i < pool.passing_score - 1 ? q.correct_answer : wrong
    })
    const passed = scoreRadioExam(pool, qs, passAns, true)
    assert.equal(passed.correct, pool.passing_score)
    assert.equal(passed.passed, true)
    assert.equal(passed.perSubelement.length, 10)
    assert.equal(passed.perSubelement.reduce((s, x) => s + x.total, 0), pool.exam_questions)

    const failed = scoreRadioExam(pool, qs, failAns, true)
    assert.equal(failed.correct, pool.passing_score - 1)
    assert.equal(failed.passed, false)
  }
})

test('radioTopicSummary and catalog registry integrate cleanly without disrupting SAT lessons', () => {
  assert.deepEqual(CATEGORIES.map(c => c.id), ['sat', 'radio'])
  assert.equal(allLessons().length, 87)
  for (const id of ['radio-technician', 'radio-general', 'radio-extra']) {
    const tp = findTopic(id)
    assert.ok(tp && tp.category === 'radio' && tp.status === 'available' && tp.radioPool, id)
  }
  const tech = findRadioPool('technician')
  const progress = {
    'radio:T1': { status: 'complete', quiz_best: 83, interactive_done: 1, step: 'quiz' },
    'radio:T2': { status: 'in-progress', quiz_best: 60, interactive_done: 1, step: 'quiz' },
  }
  const attempts = [
    { ref_type: 'test', ref_id: 'radio-exam:technician', score: 80, passed: 1, created_at: '2026-12-04 12:00:00' },
    { ref_type: 'test', ref_id: 'radio-exam:technician', score: 66, passed: 0, created_at: '2026-12-03 12:00:00' },
  ]
  const stat = radioTopicSummary(tech, progress, attempts)
  assert.equal(stat.passedSubs, 1)
  assert.equal(stat.startedSubs, 2)
  assert.equal(stat.bestExam?.score, 80)
  assert.equal(stat.passedExams, 1)
  assert.equal(stat.nextSub?.id, 'T2')
  assert.equal(stat.complete, false)
})
