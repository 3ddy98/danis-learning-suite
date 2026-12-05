// node --test tests/radio.test.mjs — verifies FCC Amateur Radio question pools, diagrams, exam sampling, and scoring.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })

const { RADIO_POOLS, cleanSubelementTitle, findRadioPool, findRadioSub, radioSubKey, subelementLabel } = await import('../src/data/radio/index.ts')
const { RADIO_GUIDES, findRadioGuide } = await import('../src/data/radio/guides/index.ts')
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
  assert.ok(CATEGORIES.some(c => c.id === 'radio'), 'radio category registered')
  assert.ok(allLessons().length >= 87)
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

test('all 30 FCC subelements, all 120 syllabus groups, and all 14 NCVEC diagrams have complete bilingual Study Guides', () => {
  assert.equal(RADIO_GUIDES.length, 30)
  const expectedFigs = new Set(RADIO_POOLS.flatMap(p => p.questions.map(q => q.figure).filter(Boolean)))
  const coveredFigs = new Set()
  let totalSections = 0
  let totalTables = 0

  const checkLText = (v, where) => {
    assert.ok(v && typeof v.en === 'string' && typeof v.es === 'string', `${where}: must be LText`)
    assert.ok(v.en.trim().length > 0 && v.es.trim().length > 0, `${where}: non-empty EN & ES`)
    for (const lang of ['en', 'es']) {
      assert.ok(!/\\(?:frac|Omega|mu|pi|times|div|sqrt)\b/.test(v[lang]), `${where} (${lang}): raw LaTeX in "${v[lang]}"`)
    }
    const q = (v.es.match(/\?/g) ?? []).length
    const o = (v.es.match(/¿/g) ?? []).length
    assert.equal(o, q, `${where} (es): unmatched ? without ¿ in "${v.es}"`)
  }

  for (const pool of RADIO_POOLS) {
    for (const sub of pool.subelements) {
      const g = findRadioGuide(sub.id)
      assert.ok(g, `missing Study Guide for ${sub.id}`)
      assert.equal(g.poolId, pool.id, `${sub.id}: poolId mismatch`)
      assert.ok(g.minutes >= 4 && g.minutes <= 25, `${sub.id}: reading minutes out of range`)
      checkLText(g.overview, `${sub.id} overview`)
      checkLText(g.watchOut, `${sub.id} watchOut`)
      checkLText(g.callout, `${sub.id} callout`)
      assert.ok(g.keyPoints.length >= 4, `${sub.id}: needs at least 4 keyPoints`)
      for (const [ki, kp] of g.keyPoints.entries()) {
        checkLText(kp.label, `${sub.id} keyPoint ${ki + 1} label`)
        checkLText(kp.text, `${sub.id} keyPoint ${ki + 1} text`)
      }

      const coveredGroups = new Set()
      for (const [si, sec] of g.sections.entries()) {
        totalSections++
        assert.ok(sec.groups.length >= 1, `${sub.id} sec ${si + 1}: empty groups`)
        sec.groups.forEach(gr => coveredGroups.add(gr))
        checkLText(sec.title, `${sub.id} sec ${si + 1} title`)
        assert.ok(sec.body.length >= 2, `${sub.id} sec ${si + 1}: needs >= 2 teaching paragraphs`)
        sec.body.forEach((p, pi) => checkLText(p, `${sub.id} sec ${si + 1} p${pi + 1}`))
        if (sec.table) {
          totalTables++
          if (sec.table.title) checkLText(sec.table.title, `${sub.id} sec ${si + 1} table title`)
          assert.ok(sec.table.headers.length >= 2, `${sub.id} sec ${si + 1}: table needs >= 2 columns`)
          sec.table.headers.forEach((h, hi) => checkLText(h, `${sub.id} sec ${si + 1} th[${hi}]`))
          assert.ok(sec.table.rows.length >= 2, `${sub.id} sec ${si + 1}: table needs >= 2 rows`)
          for (const [ri, row] of sec.table.rows.entries()) {
            assert.equal(row.length, sec.table.headers.length, `${sub.id} sec ${si + 1} row ${ri}: column width mismatch`)
            row.forEach((cell, ci) => checkLText(cell, `${sub.id} sec ${si + 1} td[${ri},${ci}]`))
          }
        }
        if (sec.figure) {
          assert.ok(expectedFigs.has(sec.figure.id), `${sub.id} sec ${si + 1}: unknown figure ${sec.figure.id}`)
          coveredFigs.add(sec.figure.id)
          checkLText(sec.figure.caption, `${sub.id} sec ${si + 1} fig caption`)
          assert.ok((sec.figure.callouts?.length ?? 0) >= 2, `${sub.id} sec ${si + 1}: figure ${sec.figure.id} needs labeled callouts`)
          sec.figure.callouts.forEach((c, ci) => checkLText(c, `${sub.id} sec ${si + 1} fig callout ${ci}`))
        }
      }

      const expectedGroups = sub.topics.map(tp => tp.group).sort()
      assert.deepEqual([...coveredGroups].sort(), expectedGroups, `${sub.id}: guide must cover every syllabus group exactly`)
    }
  }

  assert.deepEqual([...coveredFigs].sort(), [...expectedFigs].sort(), 'guides must walk through all 14 NCVEC figures')
  assert.ok(totalSections >= 120, `expected >= 120 topic-group sections, got ${totalSections}`)
  assert.ok(totalTables >= 50, `expected rich quick-reference tables across guides, got ${totalTables}`)
})
