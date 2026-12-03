// Endless practice: fresh typed-answer questions for skills where generating them is natural. Records nothing.
import type { Question } from '../types'
import type { Rand } from '../assessmentLogic'

const int = (rand: Rand, lo: number, hi: number) => lo + Math.floor(rand() * (hi - lo + 1))
const nonZero = (rand: Rand, lo: number, hi: number) => { let v = 0; while (v === 0) v = int(rand, lo, hi); return v }
// Numbers written the way the lessons write them: Unicode minus.
const n = (v: number) => (v < 0 ? `−${-v}` : `${v}`)
const term = (v: number) => (v < 0 ? ` − ${-v}` : v ? ` + ${v}` : '')
// A negative number after a minus sign gets parentheses: 3 − (−2).
const par = (v: number) => (v < 0 ? `(${n(v)})` : n(v))
const coef = (k: number) => (k === 1 ? '' : k === -1 ? '−' : n(k))
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a))

let seq = 0
const make = (skill: string, prompt: [string, string], answer: string, why: [string, string]): Question => ({
  id: `practice-${++seq}`, skill, prompt: { en: prompt[0], es: prompt[1] },
  choices: [{ en: answer, es: answer }], answer: 0, explanation: { en: why[0], es: why[1] }, difficulty: 2,
})
const solve = (eq: string): [string, string] => [`Solve: ${eq}`, `Resuelve: ${eq}`]
// "Subtract 5 from both sides" / "Add 5 to both sides" to undo `+ b`.
const undo = (b: number): [string, string] => b > 0
  ? [`Subtract ${b} from both sides`, `Resta ${b} a ambos lados`]
  : [`Add ${-b} to both sides`, `Suma ${-b} a ambos lados`]

function oneStep(rand: Rand = Math.random): Question {
  const s = 'one-step-equations', x = int(rand, -6, 15), a = int(rand, 2, 9)
  switch (int(rand, 0, 3)) {
    case 0: case 1: {
      const b = int(rand, 0, 1) ? a : -a, [en, es] = undo(b)
      return make(s, solve(`x${term(b)} = ${n(x + b)}`), `x = ${n(x)}`,
        [`${en}: x = ${n(x + b)}${term(-b)} = ${n(x)}.`, `${es}: x = ${n(x + b)}${term(-b)} = ${n(x)}.`])
    }
    case 2:
      return make(s, solve(`${a}x = ${n(a * x)}`), `x = ${n(x)}`,
        [`Divide both sides by ${a}: x = ${n(a * x)} ÷ ${a} = ${n(x)}.`, `Divide ambos lados entre ${a}: x = ${n(a * x)} ÷ ${a} = ${n(x)}.`])
    default: {
      const c = nonZero(rand, -5, 9)
      return make(s, solve(`x/${a} = ${n(c)}`), `x = ${n(a * c)}`,
        [`Multiply both sides by ${a}: x = ${n(c)} × ${a} = ${n(a * c)}.`, `Multiplica ambos lados por ${a}: x = ${n(c)} × ${a} = ${n(a * c)}.`])
    }
  }
}

function twoStep(rand: Rand = Math.random): Question {
  const a = int(rand, 0, 3) ? int(rand, 2, 9) : -int(rand, 2, 5), b = nonZero(rand, -15, 15), x = int(rand, -5, 12)
  const c = a * x + b, [en, es] = undo(b)
  return make('two-step-equations', solve(`${coef(a)}x${term(b)} = ${n(c)}`), `x = ${n(x)}`, [
    `${en}: ${coef(a)}x = ${n(c - b)}. Divide both sides by ${n(a)}: x = ${n(x)}.`,
    `${es}: ${coef(a)}x = ${n(c - b)}. Divide ambos lados entre ${n(a)}: x = ${n(x)}.`,
  ])
}

function multiStep(rand: Rand = Math.random): Question {
  const s = 'multi-step-equations', x = int(rand, -4, 10)
  if (int(rand, 0, 1)) {
    const a = int(rand, 2, 6), b = nonZero(rand, -9, 9), [en, es] = undo(b)
    return make(s, solve(`${a}(x${term(b)}) = ${n(a * (x + b))}`), `x = ${n(x)}`, [
      `Divide both sides by ${a}: x${term(b)} = ${n(x + b)}. ${en}: x = ${n(x)}.`,
      `Divide ambos lados entre ${a}: x${term(b)} = ${n(x + b)}. ${es}: x = ${n(x)}.`,
    ])
  }
  const c = int(rand, 1, 6), a = c + int(rand, 1, 4), b = nonZero(rand, -12, 12), d = (a - c) * x + b, k = a - c
  const [en, es] = undo(b)
  const last: [string, string] = k === 1 ? ['', ''] : [` Divide both sides by ${k}: x = ${n(x)}.`, ` Divide ambos lados entre ${k}: x = ${n(x)}.`]
  return make(s, solve(`${a}x${term(b)} = ${coef(c)}x${term(d)}`), `x = ${n(x)}`, [
    `Subtract ${coef(c)}x from both sides: ${coef(k)}x${term(b)} = ${n(d)}. ${en}: ${coef(k)}x = ${n(d - b)}.${last[0]}`,
    `Resta ${coef(c)}x a ambos lados: ${coef(k)}x${term(b)} = ${n(d)}. ${es}: ${coef(k)}x = ${n(d - b)}.${last[1]}`,
  ])
}

function orderOfOps(rand: Rand = Math.random): Question {
  const s = 'order-of-operations', a = int(rand, 2, 12), b = int(rand, 2, 6), c = int(rand, 2, 6)
  const ask = (e: string): [string, string] => [`Evaluate: ${e}`, `Evalúa: ${e}`]
  switch (int(rand, 0, 3)) {
    case 0: return make(s, ask(`${a} + ${b} × ${c}`), n(a + b * c), [
      `Multiply first: ${b} × ${c} = ${b * c}. Then add: ${a} + ${b * c} = ${a + b * c}.`,
      `Primero multiplica: ${b} × ${c} = ${b * c}. Luego suma: ${a} + ${b * c} = ${a + b * c}.`])
    case 1: return make(s, ask(`(${a} + ${b}) × ${c}`), n((a + b) * c), [
      `Parentheses first: ${a} + ${b} = ${a + b}. Then multiply: ${a + b} × ${c} = ${(a + b) * c}.`,
      `Primero el paréntesis: ${a} + ${b} = ${a + b}. Luego multiplica: ${a + b} × ${c} = ${(a + b) * c}.`])
    case 2: return make(s, ask(`${c} × ${b}²`), n(c * b * b), [
      `Exponent first: ${b}² = ${b * b}. Then multiply: ${c} × ${b * b} = ${c * b * b}.`,
      `Primero el exponente: ${b}² = ${b * b}. Luego multiplica: ${c} × ${b * b} = ${c * b * b}.`])
    default: return make(s, ask(`${a * b} ÷ ${b} × ${c}`), n(a * c), [
      `Division and multiplication go left to right: ${a * b} ÷ ${b} = ${a}, then ${a} × ${c} = ${a * c}.`,
      `División y multiplicación van de izquierda a derecha: ${a * b} ÷ ${b} = ${a}, luego ${a} × ${c} = ${a * c}.`])
  }
}

function slope(rand: Rand = Math.random): Question {
  const x1 = int(rand, -4, 5), y1 = int(rand, -5, 6), run = int(rand, 1, 6), rise = int(rand, -8, 8)
  const x2 = x1 + run, y2 = y1 + rise, g = gcd(rise, run)
  const m = run / g === 1 ? n(rise / g) : `${n(rise / g)}/${run / g}`
  const pts = `(${n(x1)}, ${n(y1)}) and (${n(x2)}, ${n(y2)})`, ptsEs = `(${n(x1)}, ${n(y1)}) y (${n(x2)}, ${n(y2)})`
  return make('slope', [`Find the slope of the line through ${pts}.`, `Halla la pendiente de la recta que pasa por ${ptsEs}.`], m, [
    `Rise: ${n(y2)} − ${par(y1)} = ${n(rise)}. Run: ${n(x2)} − ${par(x1)} = ${run}. Slope = rise ÷ run = ${n(rise)} ÷ ${run} = ${m}.`,
    `Subida: ${n(y2)} − ${par(y1)} = ${n(rise)}. Avance: ${n(x2)} − ${par(x1)} = ${run}. Pendiente = subida ÷ avance = ${n(rise)} ÷ ${run} = ${m}.`,
  ])
}

/** Generators keyed by lesson skill. */
export const PRACTICE: Partial<Record<string, (rand?: Rand) => Question>> = {
  'one-step-equations': oneStep,
  'two-step-equations': twoStep,
  'multi-step-equations': multiStep,
  'order-of-operations': orderOfOps,
  slope,
}
