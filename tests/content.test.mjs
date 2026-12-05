// Content quality, inline visual, and math rendering checks for all Algebra I lessons (Part 1 + Part 2, EN + ES).
// Run: node --test tests/content.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { CATEGORIES, SAT_TRACKS, TOPICS, allLessons, findTopic, topicLessons, unitNumber } = await import('../src/data/topics.ts')
const { HISTORY } = await import('../src/data/sat/history.ts')
const { mathify } = await import('../src/mathify.ts')

const part1 = TOPICS.find(t => t.id === 'algebra-1').units.flatMap(u => u.lessons)
const part2 = TOPICS.find(t => t.id === 'algebra-1-part-2').units.flatMap(u => u.lessons)
const advMath2 = TOPICS.find(t => t.id === 'sat-advanced-math-2').units.flatMap(u => u.lessons)
const psda = TOPICS.find(t => t.id === 'sat-problem-solving-data').units.flatMap(u => u.lessons)
const geoTrig = TOPICS.find(t => t.id === 'sat-geometry-trig').units.flatMap(u => u.lessons)
const lessons = allLessons().map(x => x.lesson)
const wc = s => s.trim().split(/\s+/).length
const splitTitle = s => { const c = s.indexOf(':'); return c > 0 && !s.slice(0, c).includes('=') ? s.slice(0, c).trim() : '' }
const exampleText = (l, lang) => (l.examples ?? []).map(ex => [ex.title[lang], ex.start, ...ex.steps.map(s => `${s.do[lang]}: ${s.math}`),
  ...(ex.check ? [`${lang === 'es' ? 'Comprobación' : 'Check'}: ${ex.check.math}`] : []), ex.answer[lang]].join('\n')).join('\n\n')

function visualTexts(g, lang) {
  const out = []
  if (g.title) out.push(g.title[lang])
  if (g.kind === 'ladder') {
    for (const s of g.steps) { out.push(...s.parts); if (s.note) out.push(s.note[lang]); if (s.badge) out.push(s.badge.text[lang]) }
    if (g.check) out.push(g.check[lang])
  } else if (g.kind === 'compare') {
    for (const col of g.cols) {
      out.push(col.heading[lang])
      for (const s of col.steps) { out.push(...s.parts); if (s.note) out.push(s.note[lang]); if (s.badge) out.push(s.badge.text[lang]) }
      if (col.footer) out.push(col.footer[lang])
    }
  } else if (g.kind === 'arcs' && g.caption) {
    out.push(g.caption[lang])
  } else if (g.kind === 'scene') {
    for (const fr of g.frames) {
      if (fr.caption) out.push(fr.caption[lang])
      if (fr.scene.label) out.push(fr.scene.label[lang])
    }
  }
  return out
}

function checkSceneFrame(s, where) {
  const inRange = (v, lo, hi, what) => assert.ok(typeof v === 'number' && v >= lo && v <= hi, `${where}: ${what} ${v} outside ${lo}..${hi}`)
  switch (s.kind) {
    case 'numberline':
      assert.ok(s.min < s.max, `${where}: min < max`)
      for (const p of s.points ?? []) inRange(p.v, s.min, s.max, 'point')
      for (const h of s.hops ?? []) { inRange(h.from, s.min, s.max, 'hop start'); inRange(h.to, s.min, s.max, 'hop end') }
      break
    case 'plane': {
      const [x0, x1] = s.x ?? [-6, 6], [y0, y1] = s.y ?? [-6, 6]
      assert.ok(x0 < x1 && y0 < y1, `${where}: plane ranges increasing`)
      for (const p of s.points ?? []) { inRange(p.x, x0, x1, 'point x'); inRange(p.y, y0, y1, 'point y') }
      break
    }
    case 'area':
      if (s.cells) assert.equal(s.cells.length, s.rows.length, `${where}: cells rows`)
      for (const r of s.cells ?? []) assert.equal(r.length, s.cols.length, `${where}: cells cols`)
      for (const [r, c] of [...(s.focus ?? []), ...(s.missing ?? [])]) assert.ok(r < s.rows.length && c < s.cols.length, `${where}: cell out of bounds`)
      break
    case 'table':
      for (const r of s.rows ?? []) assert.equal(r.length, s.head.length, `${where}: table row width`)
      break
    case 'flow':
      assert.ok(s.nodes?.length > 0, `${where}: flow nodes`)
      if (s.focus !== undefined) assert.ok(s.focus >= 0 && s.focus < s.nodes.length, `${where}: flow focus`)
      break
    case 'mapping':
      for (const [a, b] of s.arrows ?? []) assert.ok(a < s.inputs.length && b < s.outputs.length, `${where}: arrow out of bounds`)
      break
  }
}

test('all 87 SAT Math lessons (Steps 1–5) have concise teaching prose, inline visuals, and complete bilingual content within tutor limits', () => {
  assert.equal(part1.length, 25)
  assert.equal(part2.length, 26)
  assert.equal(advMath2.length, 12)
  assert.equal(psda.length, 12)
  assert.equal(geoTrig.length, 12)
  assert.equal(lessons.length, 87)
  for (const l of lessons) {
    assert.ok(l.teach.length >= 3, `${l.id}: expected at least 3 teach paragraphs`)
    assert.ok(l.visuals && l.visuals.length >= 2, `${l.id}: expected at least 2 inline visuals`)
    for (const [vi, v] of l.visuals.entries()) {
      assert.ok(v.after >= 0 && v.after < l.teach.length, `${l.id}: visual after=${v.after} out of range`)
      if (v.graphic.kind === 'scene') {
        assert.ok(v.graphic.frames.length >= 1, `${l.id} visual ${vi}: scene needs frames`)
        v.graphic.frames.forEach((fr, fi) => checkSceneFrame(fr.scene, `${l.id} visual ${vi} frame ${fi}`))
      }
    }
    for (const [ei, ex] of (l.examples ?? []).entries()) {
      for (const [si, st] of ex.steps.entries()) {
        assert.equal(st.alts?.length, 2, `${l.id} ex${ei + 1} step ${si + 1}: expected 2 authored alts`)
        if (st.op === 'both') assert.ok(st.focus, `${l.id} ex${ei + 1} step ${si + 1}: both step requires focus`)
      }
    }
    assert.ok(l.keyPoints && l.keyPoints.length >= 4, `${l.id}: expected at least 4 keyPoints`)
    assert.ok(l.watchOut?.en && l.watchOut?.es, `${l.id}: missing watchOut`)
    for (const lang of ['en', 'es']) {
      const teachWords = l.teach.reduce((sum, p) => sum + wc(p[lang]), 0)
      const totalWords = teachWords + l.keyPoints.reduce((s, k) => s + wc(k.label[lang]) + wc(k.text[lang]), 0) + wc(l.watchOut[lang]) + wc(l.callout[lang])
      assert.ok(teachWords >= 165, `${l.id} [${lang}]: teach too short (${teachWords} words)`)
      assert.ok(totalWords >= 280, `${l.id} [${lang}]: total Learn content too short (${totalWords} words)`)
      for (const kp of l.keyPoints) assert.ok(kp.label[lang].trim() && kp.text[lang].trim(), `${l.id} [${lang}]: blank keyPoint`)
      const visible = [
        ...l.teach.map(x => x[lang]),
        ...l.keyPoints.map(k => `${k.label[lang]}: ${k.text[lang]}`),
        l.watchOut[lang],
        l.callout[lang],
        exampleText(l, lang),
      ].join('\n')
      assert.ok(visible.length <= 4000, `${l.id} [${lang}]: visibleText (${visible.length}) exceeds 4000-char tutor slice`)
    }
  }
})

test('every legacy worked example step in Part 1 has a title in both languages', () => {
  for (const l of part1) {
    assert.ok(l.example.steps.length >= 2, `${l.id}: expected at least 2 example steps`)
    for (const step of l.example.steps) {
      assert.ok(splitTitle(step.en), `${l.id} [en]: untitled example step "${step.en}"`)
      assert.ok(splitTitle(step.es), `${l.id} [es]: untitled example step "${step.es}"`)
    }
  }
})

test('all quizzes have 5 valid questions with no untranslated English prose in Spanish', () => {
  for (const l of lessons) {
    assert.equal(l.quiz.length, 5, `${l.id}: expected 5 quiz questions`)
    for (const q of l.quiz) {
      assert.ok(q.answer >= 0 && q.answer < q.choices.length, `${l.id} ${q.id}: invalid answer index`)
      assert.equal(new Set(q.choices.map(c => c.en)).size, q.choices.length, `${l.id} ${q.id}: duplicate EN choices`)
      assert.equal(new Set(q.choices.map(c => c.es)).size, q.choices.length, `${l.id} ${q.id}: duplicate ES choices`)
      for (const c of q.choices) {
        if (c.en === c.es && !c.en.includes(' / ')) {
          assert.ok(!/[a-zA-Z]{3,}/.test(c.en.replace(/\b(?:GCF|MCD|sin|cos|tan)\b/g, '')), `${l.id} ${q.id}: untranslated prose choice "${c.en}"`)
        }
      }
    }
  }
})

test('mathify produces balanced TeX without bare currency delimiters, stray carets, or swallowed prose', () => {
  const TEX_CMDS = /\\(times|div|cdot|le|ge|ne|pm|mp|to|leftarrow|ldots|circ|frac|sqrt|sin|cos|tan|pi|theta)|GCF/g
  for (const l of lessons) {
    for (const lang of ['en', 'es']) {
      const texts = [
        l.title[lang], l.objective[lang],
        ...l.teach.map(p => p[lang]),
        ...l.visuals.flatMap(v => visualTexts(v.graphic, lang)),
        ...l.keyPoints.flatMap(k => [k.label[lang], k.text[lang]]),
        l.watchOut[lang], l.callout[lang],
        ...(l.example ? [l.example.title[lang], l.example.answer[lang], ...l.example.steps.map(s => s[lang])] : []),
        ...(l.examples ?? []).flatMap(ex => [
          ex.title[lang], ex.start, ex.answer[lang],
          ...(ex.check ? [ex.check.math, ...(ex.check.note ? [ex.check.note[lang]] : [])] : []),
          ...ex.steps.flatMap(st => [st.do[lang], st.math, ...(st.alts ?? []).flatMap(a => [a.do[lang], a.why[lang]])]),
        ]),
        ...l.quiz.flatMap(q => [q.prompt[lang], q.explanation[lang]]),
        ...(HISTORY[l.id] ? [HISTORY[l.id].title[lang], HISTORY[l.id].story[lang], HISTORY[l.id].wordOrigin.roots[lang], HISTORY[l.id].funFact[lang]] : []),
      ]
      for (const txt of texts) {
        const out = mathify(txt)
        assert.ok(!/(?<!\\)\$/.test(out), `${l.id} [${lang}]: unescaped $ in "${out}"`)
        for (const [, tex] of out.matchAll(/\\\((.*?)\\\)/g)) {
          const stripped = tex.replace(TEX_CMDS, '')
          assert.ok(!/[A-Za-z]{3,}/.test(stripped), `${l.id} [${lang}]: prose swallowed into TeX "${tex}" from "${txt}"`)
          let depth = 0
          for (const ch of tex) { if (ch === '(') depth++; else if (ch === ')') depth--; assert.ok(depth >= 0, `${l.id} [${lang}]: unmatched ) in "${tex}" from "${txt}"`) }
          assert.equal(depth, 0, `${l.id} [${lang}]: unmatched ( in "${tex}" from "${txt}"`)
        }
        const outsideTex = out.replace(/\\\(.*?\\\)/g, '')
        assert.ok(!/\^/.test(outsideTex), `${l.id} [${lang}]: stray ^ outside TeX in "${out}"`)
      }
    }
  }
})

test('every math-track lesson has a unique, complete bilingual math-history sidebar note', () => {
  const mathLessons = allLessons().filter(x => x.topic.meta.track === 'math').map(x => x.lesson)
  const ids = new Set(mathLessons.map(l => l.id))
  assert.deepEqual(Object.keys(HISTORY).sort(), [...ids].sort(), `HISTORY keys must match the ${mathLessons.length} math lesson ids exactly`)
  const seenEn = new Set(), seenEs = new Set()
  for (const l of mathLessons) {
    const h = HISTORY[l.id]
    assert.ok(h, `${l.id}: missing HISTORY note`)
    for (const lang of ['en', 'es']) {
      for (const f of [h.era[lang], h.title[lang], h.figure[lang], h.story[lang], h.wordOrigin.term[lang], h.wordOrigin.roots[lang], h.funFact[lang]]) {
        assert.ok(f && f.trim().length >= 2, `${l.id} [${lang}]: empty history field`)
      }
      assert.ok(wc(h.story[lang]) >= 35, `${l.id} [${lang}]: history story too short`)
    }
    assert.ok(!seenEn.has(h.title.en), `${l.id}: duplicate EN history title "${h.title.en}"`)
    assert.ok(!seenEs.has(h.title.es), `${l.id}: duplicate ES history title "${h.title.es}"`)
    seenEn.add(h.title.en); seenEs.add(h.title.es)
  }
})

test('topic helpers resolve topics, lessons, and unit numbers including future topics', () => {
  const p1 = findTopic('algebra-1')
  const p2 = findTopic('algebra-1-part-2')
  assert.ok(p1 && p2)
  assert.equal(findTopic('missing-topic'), undefined)
  assert.equal(topicLessons(p1).length, 25)
  assert.equal(topicLessons(p2).length, 26)
  assert.equal(unitNumber(p1, p1.units[0]), 1)
  assert.equal(unitNumber(p2, p2.units[0]), 7)
  const fakeTopic = { id: 'geo', category: 'sat', module: 'lesson', icon: '△', status: 'available', title: { en: '', es: '' }, description: { en: '', es: '' }, meta: { track: 'math', step: 99, domain: { en: '', es: '' }, weight: { en: '', es: '' }, skills: [] }, unitMeta: [], units: [{ id: 'geo-a', title: { en: '', es: '' }, summary: { en: '', es: '' }, lessons: [] }, { id: 'geo-b', title: { en: '', es: '' }, summary: { en: '', es: '' }, lessons: [] }] }
  assert.equal(unitNumber(fakeTopic, fakeTopic.units[1]), 2)
})

test('catalog covers registered categories, sequential steps, and bilingual metadata', () => {
  assert.ok(CATEGORIES.length >= 2, 'at least 2 seed categories registered')
  assert.equal(new Set(CATEGORIES.map(c => c.id)).size, CATEGORIES.length, 'category ids must be unique')
  assert.ok(CATEGORIES.some(c => c.id === 'sat') && CATEGORIES.some(c => c.id === 'radio'))
  assert.deepEqual(SAT_TRACKS.map(tr => tr.id), ['math', 'rw', 'strategy'])
  assert.equal(new Set(TOPICS.map(tp => tp.id)).size, TOPICS.length, 'topic ids must be unique')
  for (const cat of CATEGORIES) {
    const group = TOPICS.filter(tp => tp.category === cat.id)
    assert.ok(group.length > 0, `${cat.id}: category must contain at least one topic`)
    assert.deepEqual(group.map(tp => tp.meta.step), group.map((_, i) => i + 1), `${cat.id} steps must be sequential 1..N`)
  }
  assert.ok(TOPICS.filter(tp => tp.meta.track === 'math').length >= 5, 'SAT Math track needs all 4 domains (5 steps)')
  assert.ok(TOPICS.filter(tp => tp.meta.track === 'rw').length >= 4, 'SAT Reading & Writing track needs all 4 domains')
  assert.ok(TOPICS.filter(tp => tp.meta.track === 'strategy').length >= 1, '1600 Strategy capstone required')
  assert.equal(TOPICS.filter(tp => tp.category === 'radio').length, 3, 'Radio category has Technician, General, and Amateur Extra')
  for (const tp of TOPICS) {
    assert.ok(tp.meta.skills.length >= 4, `${tp.id}: expected at least 4 skills`)
    for (const lang of ['en', 'es']) {
      for (const s of [tp.title[lang], tp.description[lang], tp.meta.domain[lang], tp.meta.weight[lang], ...tp.meta.skills.map(k => k[lang])]) {
        assert.ok(s && s.trim().length >= 2, `${tp.id} [${lang}]: blank catalog field`)
      }
    }
  }
})
