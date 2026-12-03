// node --test tests/authoring.test.mjs — the authoring rules in docs/BUILD-PLAN.md section 5, over every lesson.
// It checks shape, not maths: the verifier re-solves answers separately.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { TOPICS, allLessons } = await import('../src/data/topics.ts')

const all = allLessons()
// Units written in the new format: once their course is available, every lesson must have examples and a figure, with a
// wrong move (alt) on every step. STRICT_CONTENT=1, which authors run while writing, holds every unit to that, Part 1 too
// (the retrofit). Wave 4 makes it the default. Examples that exist are always checked.
const NEW_FORMAT = new Set(['u7', 'u8', 'u9', 'u10', 'u11', 'u12'])
const STRICT = process.env.STRICT_CONTENT === '1'
const KINDS = ['numberline', 'balance', 'graph', 'tiles', 'budget', 'machine', 'steps', 'translate']
const OPS = ['both', 'evaluate', 'substitute', 'distribute', 'combine', 'factor', 'rewrite', 'split', 'eliminate', 'graph', 'check']
const SCENES = ['balance', 'numberline', 'tiles', 'area', 'plane', 'table', 'flow', 'bar', 'mapping']

const isLText = v => v && typeof v === 'object' && typeof v.en === 'string' && typeof v.es === 'string' && v.en.trim() !== '' && v.es.trim() !== ''
const isTxt = v => (typeof v === 'string' && v.trim() !== '') || isLText(v)
// Maths lines hold no words: a run of 3+ letters is prose (GCF/MCD are the only abbreviations used as maths).
const WORDY = /[A-Za-zÀ-ÖØ-öø-ÿ]{3,}/
const wordy = s => WORDY.test(s.replace(/GCF|MCD/g, ''))

/** Problems with one picture, as short strings (empty when fine). */
function sceneProblems(s, where) {
  const out = []
  const bad = msg => out.push(`${where}: ${msg}`)
  if (!s || !SCENES.includes(s.kind)) return [`${where}: unknown scene kind ${s?.kind}`]
  if (s.label !== undefined && !isLText(s.label)) bad('label must be words in both languages')
  const txts = (arr, what) => (arr ?? []).forEach((t, i) => { if (!isTxt(t)) bad(`${what}[${i}] is empty`) })
  const inRange = (v, lo, hi, what) => { if (typeof v !== 'number' || v < lo || v > hi) bad(`${what} ${v} is outside ${lo}…${hi}`) }
  switch (s.kind) {
    case 'balance':
      if (!Array.isArray(s.left) || !Array.isArray(s.right)) bad('balance needs left and right'); txts(s.left, 'left'); txts(s.right, 'right'); break
    case 'numberline':
      if (!(s.min < s.max)) bad('min must be below max')
      for (const p of s.points ?? []) inRange(p.v, s.min, s.max, 'point')
      for (const h of s.hops ?? []) { inRange(h.from, s.min, s.max, 'hop start'); inRange(h.to, s.min, s.max, 'hop end') }
      break
    case 'tiles':
      if (!s.groups?.length) bad('tiles need at least one group')
      for (const g of s.groups ?? []) for (const k of ['x2', 'x', 'u', 'nx2', 'nx', 'nu']) if (g[k] !== undefined && !(Number.isInteger(g[k]) && g[k] >= 0 && g[k] <= 30)) bad(`tile count ${k}=${g[k]}`)
      break
    case 'area':
      txts(s.rows, 'rows'); txts(s.cols, 'cols')
      if (s.cells && (s.cells.length !== s.rows.length || s.cells.some(r => r.length !== s.cols.length))) bad('cells must be rows × cols')
      for (const [r, c] of [...(s.focus ?? []), ...(s.missing ?? [])]) if (!(r < s.rows.length && c < s.cols.length)) bad(`cell ${r},${c} is outside the grid`)
      break
    case 'plane': {
      const [x0, x1] = s.x ?? [-6, 6], [y0, y1] = s.y ?? [-6, 6]
      if (!(x0 < x1 && y0 < y1)) bad('plane ranges must be increasing')
      for (const p of s.points ?? []) { inRange(p.x, x0, x1, 'point x'); inRange(p.y, y0, y1, 'point y') }
      break
    }
    case 'table':
      txts(s.head, 'head')
      for (const r of s.rows ?? []) if (r.length !== s.head.length) bad('every row needs one cell per heading')
      break
    case 'flow':
      if (!s.nodes?.length) bad('flow needs nodes'); txts(s.nodes?.map(n => n.label), 'node')
      if (s.focus !== undefined && !(s.focus >= 0 && s.focus < s.nodes.length)) bad('focus is not a node')
      break
    case 'bar':
      if (!s.bars?.length) bad('bar needs bars')
      for (const b of s.bars ?? []) for (const p of b.parts) { if (!(p.size > 0)) bad('bar part sizes must be positive'); if (!isTxt(p.label)) bad('bar part needs a label') }
      break
    case 'mapping':
      txts(s.inputs, 'inputs'); txts(s.outputs, 'outputs')
      for (const [a, b] of s.arrows ?? []) if (!(a < s.inputs.length && b < s.outputs.length)) bad(`arrow ${a}→${b} is outside the lists`)
      break
  }
  return out
}

/** Problems with one worked example. */
// strict (new-format units): every step also needs at least one authored wrong move, so predictions are real choices.
function exampleProblems(ex, where, strict = false) {
  const out = []
  const bad = msg => out.push(`${where}: ${msg}`)
  if (!isLText(ex.title)) bad('title in both languages')
  if (!isLText(ex.answer)) bad('answer in both languages')
  if (typeof ex.start !== 'string' || !ex.start.trim()) bad('start line is empty')
  else if (wordy(ex.start)) bad(`start line holds words: "${ex.start}"`)
  if (ex.scene) out.push(...sceneProblems(ex.scene, `${where} scene`))
  if (!(ex.steps?.length >= 2 && ex.steps.length <= 5)) bad(`needs 2 to 5 steps, has ${ex.steps?.length}`)
  if (!ex.check) bad('needs a check row')
  else { if (wordy(ex.check.math)) bad(`check holds words: "${ex.check.math}"`); if (!isLText(ex.check.why)) bad('check why in both languages') }
  let prev = ex.start
  ;(ex.steps ?? []).forEach((st, i) => {
    const w = `${where} step ${i + 1}`
    if (!OPS.includes(st.op)) out.push(`${w}: unknown op ${st.op}`)
    if (!isLText(st.do)) out.push(`${w}: "do" in both languages`)
    if (!isLText(st.why)) out.push(`${w}: "why" in both languages`)
    if (typeof st.math !== 'string' || !st.math.trim()) out.push(`${w}: math is empty`)
    else if (wordy(st.math)) out.push(`${w}: math holds words: "${st.math}" (words go in "do" and "why")`)
    if (st.focus !== undefined && !String(prev).includes(st.focus)) out.push(`${w}: focus "${st.focus}" is not in the previous line "${prev}"`)
    if (st.parts && st.focus !== undefined && !st.parts.includes(st.focus)) out.push(`${w}: parts must include the focus`)
    if (strict && !st.alts?.length) out.push(`${w}: needs at least one alt (a tempting wrong move with its why)`)
    if (st.alts && (st.alts.length > 2 || st.alts.some(a => !isLText(a.do) || !isLText(a.why)))) out.push(`${w}: up to 2 alts, each with do and why in both languages`)
    if (st.scene) out.push(...sceneProblems(st.scene, `${w} scene`))
    prev = st.math
  })
  return out
}

test('lesson and question ids are unique', () => {
  const ids = all.map(x => x.lesson.id)
  assert.equal(new Set(ids).size, ids.length)
  const qids = all.flatMap(x => x.lesson.quiz.map(q => q.id))
  assert.deepEqual(qids.filter((q, i) => qids.indexOf(q) !== i), [])
})

test('every lesson sits in the unit it names, and available courses have no empty units', () => {
  for (const { unit, lesson } of all) assert.equal(lesson.unitId, unit.id, lesson.id)
  for (const t of TOPICS.filter(t => t.status === 'available')) for (const u of t.units) assert.ok(u.lessons.length > 0, `${t.id} ${u.id} is empty`)
})

test('lesson text is complete in both languages', () => {
  const problems = []
  for (const { lesson: l } of all) {
    for (const k of ['title', 'objective', 'callout']) if (!isLText(l[k])) problems.push(`${l.id} ${k}`)
    if (!l.teach?.length || !l.teach.every(isLText)) problems.push(`${l.id} teach`)
    if (!KINDS.includes(l.interactive.kind)) problems.push(`${l.id} game kind ${l.interactive.kind}`)
    if (!isLText(l.interactive.goal) || !isLText(l.interactive.hint)) problems.push(`${l.id} game goal and hint`)
  }
  assert.deepEqual(problems, [])
})

test('quizzes: 5 questions, a valid answer, distinct choices, explanations in both languages', () => {
  const problems = []
  for (const { lesson: l } of all) {
    if (l.quiz.length !== 5) problems.push(`${l.id} has ${l.quiz.length} questions`)
    for (const q of l.quiz) {
      if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length)) problems.push(`${q.id} answer index`)
      if (q.choices.length < 2 || !q.choices.every(isLText)) problems.push(`${q.id} choices`)
      for (const lang of ['en', 'es']) if (new Set(q.choices.map(c => c[lang].trim())).size !== q.choices.length) problems.push(`${q.id} repeats a choice (${lang})`)
      if (!isLText(q.prompt) || !isLText(q.explanation)) problems.push(`${q.id} prompt or explanation`)
      if (q.skill !== l.skill) problems.push(`${q.id} skill ${q.skill} is not the lesson's ${l.skill}`)
    }
  }
  assert.deepEqual(problems, [])
})

test('worked examples and figures follow the authoring rules', () => {
  const problems = []
  for (const { topic, unit, lesson: l } of all) {
    const required = STRICT || (NEW_FORMAT.has(unit.id) && topic.status === 'available')
    if (l.examples || required) {
      if (l.examples?.length !== 3) problems.push(`${l.id}: needs 3 examples, has ${l.examples?.length ?? 0}`)
      ;(l.examples ?? []).forEach((ex, i) => problems.push(...exampleProblems(ex, `${l.id} example ${i + 1}`, STRICT || NEW_FORMAT.has(unit.id))))
    }
    if (l.figure || required) {
      if (!l.figure) problems.push(`${l.id}: needs a figure`)
      else {
        problems.push(...sceneProblems(l.figure.scene, `${l.id} figure`))
        if (!isLText(l.figure.caption)) problems.push(`${l.id}: figure caption in both languages`)
      }
    }
  }
  assert.deepEqual(problems, [])
})

test('the rules catch the slips they are for', () => {
  const step = { op: 'both', do: { en: 'Subtract 5', es: 'Resta 5' }, why: { en: 'Keeps it equal.', es: 'Mantiene la igualdad.' } }
  const ok = { title: { en: 'Solve', es: 'Resuelve' }, answer: { en: 'x = 5', es: 'x = 5' }, start: '3x + 5 = 20',
    steps: [{ ...step, focus: '+ 5', math: '3x = 15' }, { ...step, math: 'x = 5' }], check: { math: '3(5) + 5 = 20', why: step.why } }
  assert.deepEqual(exampleProblems(ok, 'ok'), [])
  assert.match(exampleProblems({ ...ok, steps: [{ ...step, focus: '+ 7', math: '3x = 15' }, ok.steps[1]] }, 'x').join(), /focus "\+ 7" is not in the previous line/)
  assert.match(exampleProblems({ ...ok, steps: [{ ...step, math: 'then x = 5' }, ok.steps[1]] }, 'x').join(), /holds words/)
  assert.match(exampleProblems({ ...ok, check: undefined }, 'x').join(), /check row/)
  assert.match(exampleProblems(ok, 'x', true).join(), /needs at least one alt/)
  assert.match(sceneProblems({ kind: 'numberline', min: 0, max: 10, points: [{ v: 12 }] }, 'nl').join(), /outside/)
  assert.match(sceneProblems({ kind: 'mapping', inputs: ['1'], outputs: ['2'], arrows: [[0, 1]] }, 'm').join(), /outside the lists/)
})
