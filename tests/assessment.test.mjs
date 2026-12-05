// node --test tests/assessment.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

// The curriculum imports '../types' without an extension (Vite style); let Node find the .ts file.
registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { shuffle, parseNumber, canType, isCorrect, prepare, sampleTest, perLesson, scorePct, needed } = await import('../src/assessmentLogic.ts')
const { PRACTICE } = await import('../src/data/sat/practice.ts')
const { findUnit, allLessons } = await import('../src/data/topics.ts')

// Seeded PRNG so failures reproduce.
const seeded = (seed) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296 }
const allQuestions = allLessons().flatMap(x => x.lesson.quiz)

test('shuffle is a permutation', () => {
  const r = seeded(1)
  for (let k = 0; k < 50; k++) assert.deepEqual(shuffle([1, 2, 3, 4, 5], r).sort(), [1, 2, 3, 4, 5])
})

test('unit tests sample every lesson evenly and score only what was asked', () => {
  for (const unitId of ['u1', 'u2', 'u3', 'u4', 'u5', 'u6']) {
    const { unit } = findUnit(unitId)
    for (let s = 1; s <= 30; s++) {
      const asked = sampleTest(unit.lessons, 12, seeded(s))
      assert.equal(asked.length, 12)
      assert.equal(new Set(asked.map(q => q.id)).size, 12)
      const counts = unit.lessons.map(l => asked.filter(q => l.quiz.includes(q)).length)
      assert.ok(Math.min(...counts) >= 1, `${unitId}: every lesson asked`)
      assert.ok(Math.max(...counts) - Math.min(...counts) <= 1, `${unitId}: even spread ${counts}`)
    }
  }
  const { unit } = findUnit('u1')
  const asked = unit.lessons[2].quiz.slice(0, 2)
  const rows = perLesson(unit.lessons, asked, { [asked[0].id]: asked[0].answer, [asked[1].id]: (asked[1].answer + 1) % 4 })
  assert.deepEqual(rows, [{ lessonId: unit.lessons[2].id, skill: unit.lessons[2].skill, correct: 1, total: 2, pct: 50 }])
})

test('prepare shuffles order and choices but answers keep their original index', () => {
  const qs = findUnit('u2').unit.lessons[0].quiz
  const orders = new Set()
  for (let s = 1; s <= 40; s++) {
    const items = prepare(qs, seeded(s), 2)
    orders.add(items.map(i => i.q.id).join())
    assert.deepEqual(items.map(i => i.q.id).sort(), qs.map(q => q.id).sort())
    const typed = items.filter(i => i.typed)
    assert.ok(typed.length >= 1 && typed.length <= 2, 'some, not all, typed')
    for (const it of items) {
      if (it.typed) { assert.ok(canType(it.q)); continue }
      assert.deepEqual([...it.order].sort(), [0, 1, 2, 3])
      // Picking the correct choice at its shown position records the original index, which scores as correct.
      const shown = it.order.indexOf(it.q.answer)
      assert.ok(isCorrect(it.q, it.order[shown]))
      for (let pos = 0; pos < 4; pos++) if (pos !== shown) assert.ok(!isCorrect(it.q, it.order[pos]))
    }
  }
  assert.ok(orders.size > 10, 'question order varies')
  const firstCorrect = new Set()
  for (let s = 1; s <= 40; s++) for (const it of prepare(qs, seeded(s))) firstCorrect.add(it.order.indexOf(it.q.answer))
  assert.deepEqual([...firstCorrect].sort(), [0, 1, 2, 3], 'the right answer lands in every position')
})

test('no typed answer has exactly three decimals, so 8,000 can be read as thousands', async () => {
  const { allLessons } = await import('../src/data/topics.ts')
  const answers = allLessons().flatMap(({ lesson }) => lesson.quiz.map(q => q.choices[q.answer]))
  let seed = 7; const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (const gen of Object.values(PRACTICE)) for (let i = 0; i < 200; i++) { const q = gen(rand); answers.push(q.choices[q.answer]) }
  for (const c of answers) for (const t of [c.en, c.es]) {
    const v = parseNumber(t)
    assert.ok(v === null || !/\.\d{3}$/.test(String(Math.abs(v))) || Math.abs(v) < 1, `${t}: three decimals would read as thousands`)
  }
})

test('parseNumber normalises what learners type', () => {
  for (const [s, v] of [['5', 5], [' 5 ', 5], ['x = 5', 5], ['X=5', 5], ['−3', -3], ['-3', -3], ['2,5', 2.5], ['2.5', 2.5], ['.5', 0.5], ['3/4', 0.75], ['−1/2', -0.5], ['$225', 225], ['1 2', 12],
    ['8,000', 8000], ['8.000', 8000], ['−2,496', -2496], ['1,000,000', 1e6], ['$16,000', 16000], ['8 000', 8000], ['0,125', 0.125], ['12,5', 12.5], ['1,5', 1.5]]) assert.equal(parseNumber(s), v, s)
  for (const s of ['', 'x', 'y = 5', 'five', '3/0', '1/2/3', '(3, 2)']) assert.equal(parseNumber(s), null, s)
})

test('isCorrect for choices and typed answers', () => {
  const q = allQuestions.find(x => x.id === 'q1001') // x + 5 = 12, answer "x = 7"
  assert.ok(canType(q))
  for (const a of ['7', ' 7 ', 'x = 7', 'x=7', '7.0', '14/2', q.answer]) assert.ok(isCorrect(q, a), String(a))
  for (const a of ['17', '-7', '', 'seven', undefined, (q.answer + 1) % 4]) assert.ok(!isCorrect(q, a), String(a))
  assert.ok(isCorrect(allQuestions.find(x => x.id === 'q2011'), '−4'), 'Unicode minus')
  assert.ok(!canType(allQuestions.find(x => x.id === 'q1025')), '"Which is NOT…" has many right numbers')
  assert.ok(!canType(allQuestions.find(x => x.id === 'q2004')), '"y = 0" is not an x answer')
  // Across the real data: every typed-eligible question accepts its right answer as written in both languages and rejects every distractor.
  const typeable = allQuestions.filter(canType)
  assert.ok(typeable.length >= 20)
  for (const t of typeable) {
    assert.ok(isCorrect(t, t.choices[t.answer].en) && isCorrect(t, t.choices[t.answer].es), t.id)
    t.choices.forEach((c, i) => { if (i !== t.answer) assert.ok(!isCorrect(t, c.en), `${t.id} distractor ${c.en}`) })
  }
})

test('pass marks', () => {
  assert.equal(needed(5, 80), 4)
  assert.equal(needed(12, 70), 9)
  const qs = allQuestions.slice(0, 4)
  assert.equal(scorePct(qs, { [qs[0].id]: qs[0].answer, [qs[1].id]: qs[1].answer }), 50)
})

// Independent check of a generated question: substitute the stated answer into what the learner sees.
const js = s => s.replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/(\d)²/g, '$1**2').replace(/(\d)\s*([x(])/g, '$1*$2').replace(/-x/g, '-1*x')
const holds = (eq, x) => { const [l, r] = eq.split('=').map(side => new Function('x', `return ${js(side)}`)(x)); return Math.abs(l - r) < 1e-9 }

// Part 2 generators are re-solved by their own unit tests (tests/part2-*.test.mjs); the shape checks here cover all of them.
test('each generator states an answer that solves its question', () => {
  const r = seeded(7)
  for (const [skill, gen] of Object.entries(PRACTICE)) {
    for (let k = 0; k < 400; k++) {
      const q = gen(r)
      assert.equal(q.skill, skill)
      assert.ok(q.prompt.en && q.prompt.es && q.explanation.en && q.explanation.es)
      assert.ok(canType(q), `${skill}: typed answer ${q.choices[0].en}`)
      const ans = parseNumber(q.choices[q.answer].en), p = q.prompt.en
      if (p.startsWith('Solve: ')) {
        const eq = p.slice(7)
        assert.ok(holds(eq, ans), `${eq} at x = ${ans}`)
        assert.ok(!holds(eq, ans + 1), `${eq} has one solution`)
      } else if (p.startsWith('Evaluate: ')) {
        assert.equal(new Function(`return ${js(p.slice(10))}`)(), ans, p)
      } else if (skill === 'slope') {
        const [x1, y1, x2, y2] = p.match(/−?\d+/g).map(v => Number(v.replace('−', '-')))
        assert.ok(Math.abs((y2 - y1) / (x2 - x1) - ans) < 1e-9, p)
      }
      assert.ok(q.explanation.en.includes(q.choices[q.answer].en.replace('x = ', '')), `${p}: explanation reaches the answer`)
    }
  }
  assert.notEqual(PRACTICE.slope(r).id, PRACTICE.slope(r).id, 'fresh ids')
})
