// node --test tests/highlight.test.mjs — unit tests for text-quote highlight anchoring and matching.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })

const {
  findHighlightMatch,
  normalizeHighlightText,
  parseAnchor,
  serializeAnchor,
} = await import('../src/highlightLogic.ts')

test('normalizeHighlightText collapses whitespace and trims edges', () => {
  assert.equal(normalizeHighlightText('  Ohm’s\n  law\t relates  voltage  '), 'Ohm’s law relates voltage')
  assert.equal(normalizeHighlightText(''), '')
})

test('serializeAnchor + parseAnchor round-trips context and handles malformed JSON safely', () => {
  const raw = serializeAnchor({
    prefix: 'a very long preceding sentence that should be clipped to the trailing thirty-six characters right here',
    suffix: 'and a very long following sentence that should be clipped to the leading thirty-six characters right here',
  })
  const parsed = parseAnchor(raw)
  assert.ok(parsed.prefix.length <= 36)
  assert.ok(parsed.suffix.length <= 36)
  assert.ok(parsed.prefix.endsWith('right here'))
  assert.ok(parsed.suffix.startsWith('and a very long'))
  assert.deepEqual(parseAnchor('not-json'), { prefix: '', suffix: '' })
  assert.deepEqual(parseAnchor(''), { prefix: '', suffix: '' })
})

test('findHighlightMatch finds unique occurrences cleanly', () => {
  const page = 'Voltage equals current times resistance in every linear circuit.'
  const hit = findHighlightMatch(page, 'current   times\nresistance')
  assert.deepEqual(hit, { start: 15, end: 39 })
  assert.equal(page.slice(hit.start, hit.end), 'current times resistance')
})

test('findHighlightMatch disambiguates repeated phrases using prefix and suffix context', () => {
  const page = 'First slope means rise over run. Later we check slope in word problems. Finally slope appears in tables.'
  const second = findHighlightMatch(
    page,
    'slope',
    parseAnchor(serializeAnchor({ prefix: 'Later we check', suffix: 'in word problems.' })),
  )
  assert.ok(second)
  assert.equal(page.slice(second.start - 6, second.end + 8), 'check slope in word')

  const third = findHighlightMatch(
    page,
    'slope',
    parseAnchor(serializeAnchor({ prefix: 'Finally', suffix: 'appears in tables.' })),
  )
  assert.ok(third)
  assert.equal(page.slice(third.start - 8, third.end + 8), 'Finally slope appears')
})

test('findHighlightMatch prefers anchor.exact when display text differs across MathJax nodes', () => {
  const page = 'A variable is a letter like that stands for an unknown number.'
  const hit = findHighlightMatch(
    page,
    'letter like x that stands',
    parseAnchor(serializeAnchor({ prefix: 'A variable is a', suffix: 'for an unknown', exact: 'letter like that stands' })),
  )
  assert.ok(hit)
  assert.equal(page.slice(hit.start, hit.end), 'letter like that stands')
})

test('findHighlightMatch returns null when text is absent (e.g. different lesson step)', () => {
  assert.equal(findHighlightMatch('Quiz question 1 of 5', 'Core idea paragraph'), null)
  assert.equal(findHighlightMatch('', 'anything'), null)
  assert.equal(findHighlightMatch('some text', '   '), null)
})
