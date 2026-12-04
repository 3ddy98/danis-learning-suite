// node --test tests/theme.test.mjs — unit tests for dark/light/system theme preference resolution.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })
const { THEME_COLORS, normalizeThemePref, resolveTheme } = await import('../src/theme.ts')

test('normalizeThemePref defaults unknown values cleanly to system', () => {
  assert.equal(normalizeThemePref('light'), 'light')
  assert.equal(normalizeThemePref('dark'), 'dark')
  assert.equal(normalizeThemePref('system'), 'system')
  assert.equal(normalizeThemePref(null), 'system')
  assert.equal(normalizeThemePref('sepia'), 'system')
})

test('resolveTheme respects explicit choices and follows system preference when set to system', () => {
  assert.equal(resolveTheme('light', false), 'light')
  assert.equal(resolveTheme('light', true), 'light')
  assert.equal(resolveTheme('dark', false), 'dark')
  assert.equal(resolveTheme('dark', true), 'dark')
  assert.equal(resolveTheme('system', false), 'light')
  assert.equal(resolveTheme('system', true), 'dark')
  assert.notEqual(THEME_COLORS.light, THEME_COLORS.dark)
})
