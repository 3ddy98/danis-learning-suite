// Pure Bamboo Canes scoring rules, tiers, and labels (zero React imports — Node-testable in tests/bamboo.test.mjs).
import { L, type BambooKind, type LText } from './types'

/** Canonical Bamboo Canes point values — quizzes grant substantially more than lessons. */
export const BAMBOO_POINTS = {
  lesson: 10,          // Reading Learn step or a Radio study guide
  explanation: 15,     // Completing Worked Examples / explanations
  minigame: 20,        // Solving a Play & Explore interactive lab
  review: 25,          // Completing a Daily Review / Extra Practice session
  quizPass: 40,        // First time passing a lesson quiz or subelement drill
  quizRepeat: 15,      // Passing a quiz again on a later attempt
  quizPerfect: 10,     // Bonus for first 100% score on a quiz
  quizTry: 10,         // Completing a quiz below pass mark (effort credit)
  testPass: 75,        // First time passing a unit test or official practice exam
  testRepeat: 25,      // Passing a test/exam again on a later attempt
  testPerfect: 15,     // Bonus for first 100% score on a test/exam
  testTry: 15,         // Completing a test/exam below pass mark
} as const

export interface BambooTier {
  id: string
  min: number
  nextMin: number | null
  title: LText
}

export const BAMBOO_TIERS: BambooTier[] = [
  { id: 'sprout', min: 0, nextMin: 100, title: L('Bamboo Sprout', 'Brote de bambú') },
  { id: 'stalk', min: 100, nextMin: 300, title: L('Stalk Climber', 'Escalador de bambú') },
  { id: 'grove', min: 300, nextMin: 750, title: L('Grove Keeper', 'Guardián del bosque') },
  { id: 'master', min: 750, nextMin: 1500, title: L('Bamboo Master', 'Maestro del bambú') },
  { id: 'sage', min: 1500, nextMin: null, title: L('Panda Sage', 'Sabio panda') },
]

export const BAMBOO_KIND_LABELS: Record<BambooKind, LText> = {
  lesson: L('Lessons & guides', 'Lecciones y guías'),
  explanation: L('Examples', 'Ejemplos'),
  minigame: L('Minigames', 'Minijuegos'),
  quiz: L('Quizzes', 'Cuestionarios'),
  test: L('Tests & exams', 'Exámenes'),
  review: L('Reviews', 'Repasos'),
}

export function bambooTier(total: number): { tier: BambooTier; pct: number; toNext: number } {
  const safe = Math.max(0, Math.floor(total || 0))
  let tier = BAMBOO_TIERS[0]
  for (const t of BAMBOO_TIERS) {
    if (safe >= t.min) tier = t
  }
  if (tier.nextMin === null) return { tier, pct: 100, toNext: 0 }
  const span = Math.max(1, tier.nextMin - tier.min)
  const pct = Math.min(100, Math.round(((safe - tier.min) / span) * 100))
  return { tier, pct, toNext: Math.max(0, tier.nextMin - safe) }
}
