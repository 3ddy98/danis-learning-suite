// Helpers for practice generators (Part 1 in practice.ts, Part 2 in part2/u*.ts). make() builds a one-answer typed question.
import type { Question } from '../../types'
import type { Rand } from '../../assessmentLogic'

export const int = (rand: Rand, lo: number, hi: number) => lo + Math.floor(rand() * (hi - lo + 1))
export const nonZero = (rand: Rand, lo: number, hi: number) => { let v = 0; while (v === 0) v = int(rand, lo, hi); return v }
// Numbers written the way the lessons write them: Unicode minus.
export const n = (v: number) => (v < 0 ? `−${-v}` : `${v}`)
export const term = (v: number) => (v < 0 ? ` − ${-v}` : v ? ` + ${v}` : '')
// A negative number after a minus sign gets parentheses: 3 − (−2).
export const par = (v: number) => (v < 0 ? `(${n(v)})` : n(v))
export const coef = (k: number) => (k === 1 ? '' : k === -1 ? '−' : n(k))
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a))

let seq = 0
export const make = (skill: string, prompt: [string, string], answer: string, why: [string, string]): Question => ({
  id: `practice-${++seq}`, skill, prompt: { en: prompt[0], es: prompt[1] },
  choices: [{ en: answer, es: answer }], answer: 0, explanation: { en: why[0], es: why[1] }, difficulty: 2,
})
export const solve = (eq: string): [string, string] => [`Solve: ${eq}`, `Resuelve: ${eq}`]
// "Subtract 5 from both sides" / "Add 5 to both sides" to undo `+ b`.
export const undo = (b: number): [string, string] => b > 0
  ? [`Subtract ${b} from both sides`, `Resta ${b} a ambos lados`]
  : [`Add ${-b} to both sides`, `Suma ${-b} a ambos lados`]
