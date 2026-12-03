// Content quality, inline visual, and math rendering checks for Algebra I lessons (EN + ES).
// Run: node --test tests/content.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { TOPICS } = await import('../src/data/topics.ts')
const { mathify } = await import('../src/mathify.ts')

const lessons = TOPICS.find(t => t.id === 'algebra-1').units.flatMap(u => u.lessons)
const wc = s => s.trim().split(/\s+/).length
const splitTitle = s => { const c = s.indexOf(':'); return c > 0 && !s.slice(0, c).includes('=') ? s.slice(0, c).trim() : '' }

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
  }
  return out
}

test('all 25 Algebra I lessons have concise teaching prose, inline visuals, and complete bilingual content within tutor limits', () => {
  assert.equal(lessons.length, 25)
  for (const l of lessons) {
    assert.ok(l.teach.length >= 3, `${l.id}: expected at least 3 teach paragraphs`)
    assert.ok(l.visuals && l.visuals.length >= 1, `${l.id}: expected at least 1 inline visual`)
    for (const v of l.visuals) {
      assert.ok(v.after >= 0 && v.after < l.teach.length, `${l.id}: visual after=${v.after} out of range`)
    }
    assert.ok(l.keyPoints && l.keyPoints.length >= 3, `${l.id}: expected at least 3 keyPoints`)
    assert.ok(l.watchOut?.en && l.watchOut?.es, `${l.id}: missing watchOut`)
    for (const lang of ['en', 'es']) {
      const teachWords = l.teach.reduce((sum, p) => sum + wc(p[lang]), 0)
      const totalWords = teachWords + l.keyPoints.reduce((s, k) => s + wc(k.label[lang]) + wc(k.text[lang]), 0) + wc(l.watchOut[lang]) + wc(l.callout[lang])
      assert.ok(teachWords >= 80, `${l.id} [${lang}]: teach too short (${teachWords} words)`)
      assert.ok(totalWords >= 210, `${l.id} [${lang}]: total Learn content too short (${totalWords} words)`)
      for (const kp of l.keyPoints) assert.ok(kp.label[lang].trim() && kp.text[lang].trim(), `${l.id} [${lang}]: blank keyPoint`)
      const visible = [
        ...l.teach.map(x => x[lang]),
        ...l.keyPoints.map(k => `${k.label[lang]}: ${k.text[lang]}`),
        l.watchOut[lang],
        l.callout[lang],
        ...l.example.steps.map(x => x[lang]),
      ].join('\n')
      assert.ok(visible.length <= 4000, `${l.id} [${lang}]: visibleText (${visible.length}) exceeds 4000-char tutor slice`)
    }
  }
})

test('every lesson worked example step has a title in both languages so step prediction stays active', () => {
  for (const l of lessons) {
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
          assert.ok(!/[a-zA-Z]{3,}/.test(c.en), `${l.id} ${q.id}: untranslated prose choice "${c.en}"`)
        }
      }
    }
  }
})

test('mathify produces balanced TeX without bare currency delimiters, stray carets, or swallowed prose', () => {
  const TEX_CMDS = /\\(times|div|cdot|le|ge|ne|pm|mp|to|leftarrow|ldots|circ|frac|sqrt)|GCF/g
  for (const l of lessons) {
    for (const lang of ['en', 'es']) {
      const texts = [
        l.title[lang], l.objective[lang],
        ...l.teach.map(p => p[lang]),
        ...l.visuals.flatMap(v => visualTexts(v.graphic, lang)),
        ...l.keyPoints.flatMap(k => [k.label[lang], k.text[lang]]),
        l.watchOut[lang], l.callout[lang],
        l.example.title[lang], l.example.answer[lang],
        ...l.example.steps.map(s => s[lang]),
        ...l.quiz.flatMap(q => [q.prompt[lang], q.explanation[lang]]),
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
