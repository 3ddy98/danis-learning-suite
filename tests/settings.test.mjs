// node --test tests/settings.test.mjs — parity & validation tests for learner preferences.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })

const client = await import('../src/settingsLogic.ts')
const server = await import('../server/settings.mjs')

test('client and server DEFAULT_PREFS match key-for-key and value-for-value', () => {
  assert.deepEqual(client.DEFAULT_PREFS, server.DEFAULT_PREFS)
})

test('parsePreferences and normalizePreferences reject invalid values and fall back safely', () => {
  const dirty = {
    textSize: 'giant',
    highlightColor: 'neon',
    reducedMotion: 'always',
    tutorLang: 'fr',
    tutorDefaultMode: 'cheat',
    tutorDepth: 'infinite',
    tutorWidthPref: 'huge',
    historyDrawer: 'sometimes',
    reviewSize: 99,
    selectionToolbar: 'yes',
    showHighlights: 0,
    bambooToast: null,
    bambooChip: false,
    tutorInstructions: '  Prefer visual analogies  \r\n' + 'x'.repeat(600),
  }
  const s = server.parsePreferences(dirty)
  const c = client.normalizePreferences(dirty)
  assert.deepEqual(c, s)
  assert.equal(s.textSize, 'standard')
  assert.equal(s.highlightColor, 'amber')
  assert.equal(s.reviewSize, 10)
  assert.equal(s.selectionToolbar, true)
  assert.equal(s.bambooChip, false)
  assert.equal(s.tutorInstructions.length, 500)
  assert.ok(s.tutorInstructions.startsWith('Prefer visual analogies'))
})

test('mergePreferences preserves untouched settings while applying valid partial updates', () => {
  const step1 = server.mergePreferences('{}', { textSize: 'large', highlightColor: 'mint', reviewSize: 15 })
  const step2 = server.mergePreferences(JSON.stringify(step1), { tutorLang: 'es', bambooToast: false, textSize: 'bad-val' })
  assert.equal(step2.textSize, 'large')
  assert.equal(step2.highlightColor, 'mint')
  assert.equal(step2.reviewSize, 15)
  assert.equal(step2.tutorLang, 'es')
  assert.equal(step2.bambooToast, false)
  assert.deepEqual(server.parsePreferences('not-valid-json'), server.DEFAULT_PREFS)
})
