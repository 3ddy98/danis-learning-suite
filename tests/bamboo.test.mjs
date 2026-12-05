// node --test tests/bamboo.test.mjs — verifies Bamboo Canes point rules, client/server parity, and tiers.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({ resolve: (spec, ctx, next) => { try { return next(spec, ctx) } catch (e) { if (spec.startsWith('.') && !/\.\w+$/.test(spec)) return next(spec + '.ts', ctx); throw e } } })

const { BAMBOO_KIND_LABELS, BAMBOO_POINTS, BAMBOO_TIERS, bambooTier } = await import('../src/bambooLogic.ts')
const serverBamboo = await import('../server/bamboo.mjs')

test('Bamboo Canes point hierarchy stays consistent between frontend and backend', () => {
  assert.deepEqual(serverBamboo.BAMBOO_POINTS, BAMBOO_POINTS)
  // Quizzes must grant strictly more Bamboo Canes than lessons, explanations, and minigames; tests grant the most.
  assert.ok(BAMBOO_POINTS.lesson > 0)
  assert.ok(BAMBOO_POINTS.explanation > BAMBOO_POINTS.lesson)
  assert.ok(BAMBOO_POINTS.minigame > BAMBOO_POINTS.explanation)
  assert.ok(BAMBOO_POINTS.quizPass > BAMBOO_POINTS.minigame)
  assert.ok(BAMBOO_POINTS.quizPass > BAMBOO_POINTS.lesson * 2)
  assert.ok(BAMBOO_POINTS.testPass > BAMBOO_POINTS.quizPass)
})

test('bambooTier maps totals across ascending tiers cleanly with bilingual labels', () => {
  for (let i = 1; i < BAMBOO_TIERS.length; i++) {
    assert.ok(BAMBOO_TIERS[i].min > BAMBOO_TIERS[i - 1].min)
  }
  const t0 = bambooTier(0)
  assert.equal(t0.tier.id, 'sprout')
  assert.equal(t0.pct, 0)
  assert.equal(t0.toNext, 100)

  const t150 = bambooTier(150)
  assert.equal(t150.tier.id, 'stalk')
  assert.equal(t150.pct, 25)
  assert.equal(t150.toNext, 150)

  const tMax = bambooTier(5000)
  assert.equal(tMax.tier.id, 'sage')
  assert.equal(tMax.pct, 100)
  assert.equal(tMax.toNext, 0)

  for (const k of ['lesson', 'explanation', 'minigame', 'quiz', 'test', 'review']) {
    assert.ok(BAMBOO_KIND_LABELS[k].en.length >= 3 && BAMBOO_KIND_LABELS[k].es.length >= 3)
  }
})
