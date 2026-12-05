// Shared helpers for the Part 2 unit files (u7.ts … u12.ts). Authoring guide: docs/AUTHORING.md.
import { L, type Question } from '../../../types'

/** A choice: the same text in both languages, or [English, Spanish]. */
type Choice = string | [string, string]
export interface QuizItem { q: [string, string]; choices: Choice[]; answer: number; why: [string, string] }

/** A lesson's 5 quiz questions at difficulty 1, 2, 3, 3, 3, with ids made from the lesson id so they never collide. */
export function quiz(lessonId: string, skill: string, items: QuizItem[]): Question[] {
  return items.map((it, i) => ({
    id: `q${lessonId}-${i + 1}`, skill, prompt: L(...it.q),
    choices: it.choices.map(c => (typeof c === 'string' ? L(c, c) : L(...c))),
    answer: it.answer, explanation: L(...it.why), difficulty: Math.min(3, i + 1) as 1 | 2 | 3,
  }))
}
