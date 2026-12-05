// Unit 14: Rational & Radical Equations (SAT Advanced Math — Topic Step 3).
import { L, type Example, type HistoryNote, type Lesson, type Question, type Scene, type Unit } from '../../../types'
import type { Rand } from '../../../assessmentLogic'
import { quiz } from '../part2/kit'
import { int, nonZero, n, term, coef, gcd, make } from '../practiceKit'

const no = (doEn: string, doEs: string, whyEn: string, whyEs: string) => ({ do: L(doEn, doEs), why: L(whyEn, whyEs) })
const note = (
  era: [string, string],
  title: [string, string],
  figure: [string, string],
  story: [string, string],
  termWord: [string, string],
  roots: [string, string],
  funFact: [string, string],
): HistoryNote => ({
  era: L(...era),
  title: L(...title),
  figure: L(...figure),
  story: L(...story),
  wordOrigin: { term: L(...termWord), roots: L(...roots) },
  funFact: L(...funFact),
})

const SUP_D: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
const supDigits = (v: number) => [...String(v)].map(c => SUP_D[c]).join('')
const supFrac = (num: number, den: number) => `⁽${supDigits(num)}ᐟ${supDigits(den)}⁾`
const rootSym = (idx: number, inner: string) => (idx === 2 ? `√${inner}` : `${supDigits(idx)}√${inner}`)
const pickOf = <T>(rand: Rand, xs: T[]) => xs[int(rand, 0, xs.length - 1)]

/* ---------- 14.1: Simplifying & Combining Rational Expressions ---------- */

const FLOW141a = (focus: number): Scene => ({
  kind: 'flow',
  focus,
  nodes: [
    { label: L('Factor top & bottom', 'Factoriza arriba y abajo'), value: '(x − 2)(x + 2) / ((x + 4)(x − 2))', tone: 'accent' },
    { label: L('Record exclusions', 'Anota exclusiones'), value: 'x ≠ −4, x ≠ 2', tone: 'accent2' },
    { label: L('Cancel common factor', 'Cancela el factor común'), value: '(x + 2)/(x + 4)', tone: 'good' },
  ],
})

const FLOW141b = (focus: number): Scene => ({
  kind: 'flow',
  focus,
  nodes: [
    { label: L('Find LCD', 'Halla el MCD'), value: '(x − 1)(x + 3)', tone: 'accent' },
    { label: L('Distribute & combine', 'Distribuye y agrupa'), value: '(4x + 12 − 2x + 2)/((x − 1)(x + 3))', tone: 'accent2' },
    { label: L('Factor numerator', 'Factoriza el numerador'), value: '2(x + 7)/((x − 1)(x + 3))', tone: 'good' },
  ],
})

const EX141: Example[] = [
  {
    title: L('Simplify (x² − 4)/(x² + 2x − 8)', 'Simplifica (x² − 4)/(x² + 2x − 8)'),
    start: '(x² − 4)/(x² + 2x − 8)',
    scene: FLOW141a(0),
    steps: [
      {
        op: 'factor',
        do: L('Factor x² − 4 as a difference of squares', 'Factoriza x² − 4 como diferencia de cuadrados'),
        focus: 'x² − 4',
        math: '(x − 2)(x + 2)/(x² + 2x − 8)',
        why: L('Both numerator and denominator must be factored before any factor can cancel.', 'Tanto el numerador como el denominador deben factorizarse antes de cancelar cualquier factor.'),
        alts: [
          no('Cancel x² from top and bottom', 'Cancela x² arriba y abajo', 'x² is a term inside sums and differences, not a factor of the entire fraction.', 'x² es un término dentro de sumas y restas, no un factor de toda la fracción.'),
          no('Divide −4 by −8 first', 'Divide primero −4 entre −8', '−4 and −8 are subtracted terms, not multiplied factors; factor the polynomials first.', '−4 y −8 son términos restados, no factores multiplicados; factoriza primero los polinomios.'),
        ],
      },
      {
        op: 'factor',
        do: L('Factor x² + 2x − 8 and list exclusions', 'Factoriza x² + 2x − 8 y anota exclusiones'),
        focus: 'x² + 2x − 8',
        math: '(x − 2)(x + 2)/((x + 4)(x − 2))',
        why: L('4 · (−2) = −8 and 4 − 2 = 2. Setting each denominator factor to 0 excludes x = −4 and x = 2.', '4 · (−2) = −8 y 4 − 2 = 2. Igualar cada factor del denominador a 0 excluye x = −4 y x = 2.'),
        scene: FLOW141a(1),
        alts: [
          no('Factor as (x − 4)(x + 2)', 'Factoriza como (x − 4)(x + 2)', 'That expands to x² − 2x − 8, which has the wrong middle sign (+2x needs +4 and −2).', 'Eso da x² − 2x − 8, con el signo del medio incorrecto (+2x necesita +4 y −2).'),
          no('Exclude only x = −4', 'Excluye solo x = −4', 'Record exclusions from the original denominator before canceling, so x = 2 stays excluded too.', 'Anota las exclusiones del denominador original antes de cancelar, así que x = 2 también se excluye.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Cancel the shared factor (x − 2)', 'Cancela el factor común (x − 2)'),
        focus: '(x − 2)',
        math: '(x + 2)/(x + 4)',
        why: L('For x ≠ 2, (x − 2)/(x − 2) = 1, leaving (x + 2)/(x + 4) with x ≠ −4 and x ≠ 2.', 'Para x ≠ 2, (x − 2)/(x − 2) = 1, quedando (x + 2)/(x + 4) con x ≠ −4 y x ≠ 2.'),
        scene: FLOW141a(2),
        alts: [
          no('Cancel x to get 2/4 = 1/2', 'Cancela x para obtener 2/4 = 1/2', 'x is added to 2 and 4, not multiplied; (x + 2)/(x + 4) is already fully simplified.', 'x se suma a 2 y a 4, no multiplica; (x + 2)/(x + 4) ya está completamente simplificada.'),
          no('Cancel (x + 2) with (x + 4) to get 1/2', 'Cancela (x + 2) con (x + 4) para dar 1/2', 'Only identical factors cancel; (x + 2) and (x + 4) differ by 2.', 'Solo se cancelan factores idénticos; (x + 2) y (x + 4) difieren en 2.'),
        ],
      },
    ],
    check: {
      math: '(3² − 4)/(3² + 2(3) − 8) = (3 + 2)/(3 + 4)',
      why: L('At x = 3, the original is 5/7 and the simplified fraction is 5/7.', 'En x = 3, la original da 5/7 y la simplificada da 5/7.'),
    },
    answer: L('(x + 2)/(x + 4), with x ≠ −4 and x ≠ 2', '(x + 2)/(x + 4), con x ≠ −4 y x ≠ 2'),
  },
  {
    title: L('Combine 4/(x − 1) − 2/(x + 3)', 'Combina 4/(x − 1) − 2/(x + 3)'),
    start: '4/(x − 1) − 2/(x + 3)',
    scene: FLOW141b(0),
    steps: [
      {
        op: 'rewrite',
        do: L('Rewrite over the LCD (x − 1)(x + 3)', 'Reescribe con el MCD (x − 1)(x + 3)'),
        focus: '4/(x − 1)',
        math: '(4(x + 3) − 2(x − 1))/((x − 1)(x + 3))',
        why: L('Multiply the first fraction by (x + 3)/(x + 3) and the second by (x − 1)/(x − 1) so denominators match.', 'Multiplica la primera fracción por (x + 3)/(x + 3) y la segunda por (x − 1)/(x − 1) para igualar denominadores.'),
        alts: [
          no('Subtract tops and bottoms: 2/(−4)', 'Resta arriba y abajo: 2/(−4)', 'Fractions cannot be subtracted straight across; match denominators first.', 'Las fracciones no se restan directo; iguala primero los denominadores.'),
          no('Multiply numerators only without changing denominators', 'Multiplica solo numeradores sin cambiar denominadores', 'Changing the numerator without the denominator alters the fraction value.', 'Cambiar el numerador sin el denominador altera el valor de la fracción.'),
        ],
      },
      {
        op: 'distribute',
        do: L('Distribute 4 and −2 in the numerator', 'Distribuye 4 y −2 en el numerador'),
        focus: '4(x + 3) − 2(x − 1)',
        math: '(4x + 12 − 2x + 2)/((x − 1)(x + 3))',
        why: L('Watch the double negative: −2 · (−1) = +2, not −2.', 'Cuida el doble negativo: −2 · (−1) = +2, no −2.'),
        scene: FLOW141b(1),
        alts: [
          no('Write −2(x − 1) as −2x − 2', 'Escribe −2(x − 1) como −2x − 2', 'Distributing −2 to −1 gives +2, not −2.', 'Distribuir −2 sobre −1 da +2, no −2.'),
          no('Cancel (x + 3) before distributing', 'Cancela (x + 3) antes de distribuir', '(x + 3) multiplies only 4, not the whole numerator 4(x + 3) − 2(x − 1).', '(x + 3) solo multiplica a 4, no a todo el numerador 4(x + 3) − 2(x − 1).'),
        ],
      },
      {
        op: 'combine',
        do: L('Combine like terms in the numerator', 'Agrupa términos semejantes en el numerador'),
        focus: '4x + 12 − 2x + 2',
        math: '(2x + 14)/((x − 1)(x + 3))',
        why: L('4x − 2x = 2x and 12 + 2 = 14.', '4x − 2x = 2x y 12 + 2 = 14.'),
        alts: [
          no('Add 4x + 2x = 6x', 'Suma 4x + 2x = 6x', 'The second term is −2x, so 4x − 2x = 2x.', 'El segundo término es −2x, así que 4x − 2x = 2x.'),
          no('Subtract 12 − 2 = 10', 'Resta 12 − 2 = 10', 'Both constants are positive (+12 and +2), so they add to 14.', 'Ambas constantes son positivas (+12 y +2), así que suman 14.'),
        ],
      },
      {
        op: 'factor',
        do: L('Factor 2 from 2x + 14 to check for common factors', 'Factoriza 2 en 2x + 14 para revisar factores comunes'),
        focus: '2x + 14',
        math: '2(x + 7)/((x − 1)(x + 3))',
        why: L('Neither 2 nor (x + 7) matches (x − 1) or (x + 3), confirming the result is in lowest terms.', 'Ni 2 ni (x + 7) coincide con (x − 1) ni (x + 3), confirmando que es irreducible.'),
        scene: FLOW141b(2),
        alts: [
          no('Factor 2x + 14 as 2(x + 14)', 'Factoriza 2x + 14 como 2(x + 14)', 'Factoring out 2 divides both terms by 2: 14 ÷ 2 = 7.', 'Sacar factor común 2 divide ambos términos entre 2: 14 ÷ 2 = 7.'),
          no('Expand the denominator right away', 'Desarrolla el denominador de inmediato', 'Keeping the denominator factored makes exclusions (x ≠ 1, x ≠ −3) and cancellations obvious.', 'Mantener el denominador factorizado hace evidentes las exclusiones (x ≠ 1, x ≠ −3) y cancelaciones.'),
        ],
      },
    ],
    check: {
      math: '4/(2 − 1) − 2/(2 + 3) = 2(2 + 7)/((2 − 1)(2 + 3))',
      why: L('At x = 2, both sides equal 4 − 2/5 = 18/5.', 'En x = 2, ambos lados valen 4 − 2/5 = 18/5.'),
    },
    answer: L('2(x + 7)/((x − 1)(x + 3)), with x ≠ 1 and x ≠ −3', '2(x + 7)/((x − 1)(x + 3)), con x ≠ 1 y x ≠ −3'),
  },
  {
    title: L('Simplify (12 − 3x)/(x² − 16)', 'Simplifica (12 − 3x)/(x² − 16)'),
    start: '(12 − 3x)/(x² − 16)',
    scene: { kind: 'numberline', min: -6, max: 6, points: [{ v: -4, label: '−4', open: true, tone: 'bad' }, { v: 4, label: '4', open: true, tone: 'bad' }], label: L('Excluded values where x² − 16 = 0.', 'Valores excluidos donde x² − 16 = 0.') },
    steps: [
      {
        op: 'factor',
        do: L('Factor −3 from 12 − 3x to reverse the sign', 'Factoriza −3 en 12 − 3x para invertir el signo'),
        focus: '12 − 3x',
        math: '−3(x − 4)/(x² − 16)',
        why: L('Factoring out −3 turns 12 − 3x into −3(x − 4), matching the (x − 4) factor below.', 'Sacar −3 convierte 12 − 3x en −3(x − 4), que coincide con el factor (x − 4) de abajo.'),
        alts: [
          no('Factor +3 to get 3(x − 4)', 'Factoriza +3 para obtener 3(x − 4)', '3(x − 4) expands to 3x − 12, the opposite of 12 − 3x; you need −3.', '3(x − 4) da 3x − 12, el opuesto de 12 − 3x; necesitas −3.'),
          no('Divide 12 by −16 first', 'Divide primero 12 entre −16', '12 and −16 are terms inside binomials, not standalone factors.', '12 y −16 son términos en binomios, no factores sueltos.'),
        ],
      },
      {
        op: 'factor',
        do: L('Factor x² − 16 as (x − 4)(x + 4)', 'Factoriza x² − 16 como (x − 4)(x + 4)'),
        focus: 'x² − 16',
        math: '−3(x − 4)/((x − 4)(x + 4))',
        why: L('x² − 16 = (x − 4)(x + 4), which excludes x = 4 and x = −4.', 'x² − 16 = (x − 4)(x + 4), lo que excluye x = 4 y x = −4.'),
        alts: [
          no('Factor x² − 16 as (x − 4)²', 'Factoriza x² − 16 como (x − 4)²', '(x − 4)² = x² − 8x + 16; a difference of squares uses opposite signs.', '(x − 4)² = x² − 8x + 16; una diferencia de cuadrados lleva signos opuestos.'),
          no('Factor x² − 16 as (x − 8)(x + 8)', 'Factoriza x² − 16 como (x − 8)(x + 8)', '√16 = 4, not 8; 8² = 64.', '√16 = 4, no 8; 8² = 64.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Cancel the matching factor (x − 4)', 'Cancela el factor común (x − 4)'),
        focus: '(x − 4)',
        math: '−3/(x + 4)',
        why: L('Dividing numerator and denominator by (x − 4) leaves −3/(x + 4) for x ≠ 4 and x ≠ −4.', 'Dividir numerador y denominador entre (x − 4) deja −3/(x + 4) para x ≠ 4 y x ≠ −4.'),
        scene: { kind: 'table', head: ['x', '(12 − 3x)/(x² − 16)', '−3/(x + 4)'], rows: [['0', '−3/4', '−3/4'], ['2', '−1/2', '−1/2'], ['4', '0/0', '−3/8']], focus: { row: 2 } },
        alts: [
          no('Drop the minus sign: 3/(x + 4)', 'Quita el signo menos: 3/(x + 4)', 'Since 4 − x = −(x − 4), the −3 stays negative after canceling (x − 4).', 'Como 4 − x = −(x − 4), el −3 sigue siendo negativo tras cancelar (x − 4).'),
          no('Keep x = 4 in the domain', 'Conserva x = 4 en el dominio', 'At x = 4 the original fraction is 0/0, which is not defined even after canceling.', 'En x = 4 la fracción original es 0/0, indefinida aun después de cancelar.'),
        ],
      },
    ],
    check: {
      math: '(12 − 3(2))/(2² − 16) = −3/(2 + 4)',
      why: L('At x = 2, 6/(−12) = −1/2 and −3/6 = −1/2.', 'En x = 2, 6/(−12) = −1/2 y −3/6 = −1/2.'),
    },
    answer: L('−3/(x + 4), with x ≠ 4 and x ≠ −4', '−3/(x + 4), con x ≠ 4 y x ≠ −4'),
  },
]

const GAME141: Example = {
  title: L('Combine 5/(x² − 4) + 3/(x − 2)', 'Combina 5/(x² − 4) + 3/(x − 2)'),
  start: '5/(x² − 4) + 3/(x − 2)',
  scene: { kind: 'flow', focus: 0, nodes: [{ label: L('Factor denominator', 'Factoriza denominador'), value: 'x² − 4' }, { label: L('Match LCD', 'Iguala al MCD'), value: '(x − 2)(x + 2)' }, { label: L('Distribute & add', 'Distribuye y suma'), value: '(3x + 11)/((x − 2)(x + 2))' }] },
  steps: [
    {
      op: 'factor',
      do: L('Factor x² − 4 to discover the LCD', 'Factoriza x² − 4 para hallar el MCD'),
      focus: 'x² − 4',
      parts: ['5', 'x² − 4', 'x − 2'],
      math: '5/((x − 2)(x + 2)) + 3/(x − 2)',
      why: L('Factoring x² − 4 = (x − 2)(x + 2) shows that the second denominator already shares (x − 2).', 'Factorizar x² − 4 = (x − 2)(x + 2) muestra que el segundo denominador ya comparte (x − 2).'),
      alts: [
        no('Add 5 + 3 right away', 'Suma 5 + 3 de inmediato', 'You cannot add numerators until both fractions share the same denominator.', 'No puedes sumar numeradores hasta que ambas fracciones tengan igual denominador.'),
        no('Factor x − 2', 'Factoriza x − 2', 'x − 2 is already linear and prime; factor the quadratic x² − 4 first.', 'x − 2 ya es lineal y primo; factoriza primero el cuadrático x² − 4.'),
      ],
    },
    {
      op: 'rewrite',
      do: L('Multiply 3/(x − 2) by (x + 2)/(x + 2) and combine over the LCD', 'Multiplica 3/(x − 2) por (x + 2)/(x + 2) y combina sobre el MCD'),
      focus: '3/(x − 2)',
      parts: ['5', '((x − 2)(x + 2))', '3/(x − 2)'],
      math: '(5 + 3(x + 2))/((x − 2)(x + 2))',
      why: L('Only the second fraction is missing the factor (x + 2), so multiply its top and bottom by (x + 2).', 'Solo a la segunda fracción le falta (x + 2), así que multiplica arriba y abajo por (x + 2).'),
      scene: { kind: 'flow', focus: 1, nodes: [{ label: L('Factor denominator', 'Factoriza denominador'), value: '(x − 2)(x + 2)' }, { label: L('Match LCD', 'Iguala al MCD'), value: '3(x + 2)/((x − 2)(x + 2))', tone: 'accent' }, { label: L('Distribute & add', 'Distribuye y suma'), value: '(3x + 11)/((x − 2)(x + 2))' }] },
      alts: [
        no('Multiply 5 by (x + 2)', 'Multiplica 5 por (x + 2)', 'The first fraction already has the full LCD (x − 2)(x + 2), so 5 stays unchanged.', 'La primera fracción ya tiene todo el MCD (x − 2)(x + 2), así que 5 no cambia.'),
        no('Expand ((x − 2)(x + 2)) back out', 'Vuelve a desarrollar ((x − 2)(x + 2))', 'Keep the LCD factored so the missing factor (x + 2) for 3/(x − 2) stays visible.', 'Deja el MCD factorizado para ver el factor faltante (x + 2) de 3/(x − 2).'),
      ],
    },
    {
      op: 'distribute',
      do: L('Distribute 3 over (x + 2)', 'Distribuye 3 sobre (x + 2)'),
      focus: '3(x + 2)',
      parts: ['5 +', '3(x + 2)', '((x − 2)(x + 2))'],
      math: '(5 + 3x + 6)/((x − 2)(x + 2))',
      why: L('3(x + 2) = 3x + 6; expand the numerator before collecting constants.', '3(x + 2) = 3x + 6; desarrolla el numerador antes de sumar constantes.'),
      alts: [
        no('Add 5 + 3 first to get 8(x + 2)', 'Suma 5 + 3 primero para dar 8(x + 2)', 'Multiplication precedes addition: distribute 3 across (x + 2) before adding 5.', 'La multiplicación va antes que la suma: distribuye 3 en (x + 2) antes de sumar 5.'),
        no('Cancel (x + 2) with the denominator', 'Cancela (x + 2) con el denominador', '(x + 2) is inside one addend of 5 + 3(x + 2), not a factor of the whole numerator.', '(x + 2) está solo en un sumando de 5 + 3(x + 2), no es factor de todo el numerador.'),
      ],
    },
    {
      op: 'combine',
      do: L('Combine 5 + 6 in the numerator', 'Suma 5 + 6 en el numerador'),
      focus: '5 + 3x + 6',
      parts: ['5 + 3x + 6', '(x − 2)', '(x + 2)'],
      math: '(3x + 11)/((x − 2)(x + 2))',
      why: L('5 + 6 = 11, giving (3x + 11)/((x − 2)(x + 2)) with x ≠ 2 and x ≠ −2.', '5 + 6 = 11, dando (3x + 11)/((x − 2)(x + 2)) con x ≠ 2 y x ≠ −2.'),
      scene: { kind: 'flow', focus: 2, nodes: [{ label: L('Factor denominator', 'Factoriza denominador'), value: '(x − 2)(x + 2)' }, { label: L('Match LCD', 'Iguala al MCD'), value: '3(x + 2)/((x − 2)(x + 2))' }, { label: L('Distribute & add', 'Distribuye y suma'), value: '(3x + 11)/((x − 2)(x + 2))', tone: 'good' }] },
      alts: [
        no('Cancel 6 with −2 inside (x − 2)', 'Cancela 6 con −2 dentro de (x − 2)', '6 and −2 are terms inside sums, never shared factors.', '6 y −2 son términos dentro de sumas, nunca factores comunes.'),
        no('Cancel 6 with +2 inside (x + 2)', 'Cancela 6 con +2 dentro de (x + 2)', 'Terms inside sums cannot cancel; combine 5 + 3x + 6 into 3x + 11 instead.', 'No se cancelan términos en sumas; agrupa 5 + 3x + 6 en 3x + 11.'),
      ],
    },
  ],
  check: {
    math: '5/(3² − 4) + 3/(3 − 2) = (3(3) + 11)/((3 − 2)(3 + 2))',
    why: L('At x = 3, 5/5 + 3/1 = 4 and 20/5 = 4.', 'En x = 3, 5/5 + 3/1 = 4 y 20/5 = 4.'),
  },
  answer: L('(3x + 11)/((x − 2)(x + 2)), with x ≠ 2 and x ≠ −2', '(3x + 11)/((x − 2)(x + 2)), con x ≠ 2 y x ≠ −2'),
}

const FIG141: Lesson['figure'] = {
  scene: {
    kind: 'numberline',
    min: -6,
    max: 6,
    points: [
      { v: -4, label: 'x ≠ −4', open: true, tone: 'bad' },
      { v: 2, label: 'x ≠ 2', open: true, tone: 'bad' },
    ],
  },
  caption: L('Open circles mark excluded values where the original denominator equals 0. Always list them before canceling factors.', 'Los círculos abiertos marcan los valores excluidos donde el denominador original vale 0. Anótalos siempre antes de cancelar factores.'),
}

/* ---------- 14.2: Solving Rational Equations & Excluded Values ---------- */

const FLOW142 = (focus?: number): Scene => ({
  kind: 'flow',
  focus,
  nodes: [
    { label: L('1. List exclusions', '1. Anota exclusiones'), value: L('Denominator ≠ 0', 'Denominador ≠ 0'), tone: 'accent2' },
    { label: L('2. Multiply by LCD', '2. Multiplica por el MCD'), value: L('Clear every fraction', 'Elimina toda fracción'), tone: 'accent' },
    { label: L('3. Solve', '3. Resuelve'), value: L('Linear or quadratic', 'Lineal o cuadrática') },
    { label: L('4. Check roots', '4. Comprueba raíces'), value: L('Reject extraneous', 'Descarta extrañas'), tone: 'good' },
  ],
})

const EX142: Example[] = [
  {
    title: L('Solve 8/(x + 2) = 4/(x − 1)', 'Resuelve 8/(x + 2) = 4/(x − 1)'),
    start: '8/(x + 2) = 4/(x − 1)',
    scene: { kind: 'balance', left: ['8/(x + 2)'], right: ['4/(x − 1)'] },
    steps: [
      {
        op: 'both',
        do: L('Cross-multiply (with x ≠ −2, x ≠ 1)', 'Multiplica en cruz (con x ≠ −2, x ≠ 1)'),
        sym: '×(x + 2)(x − 1)',
        focus: '8/(x + 2)',
        math: '8(x − 1) = 4(x + 2)',
        why: L('Multiplying both sides by the LCD (x + 2)(x − 1) clears both fractions cleanly.', 'Multiplicar ambos lados por el MCD (x + 2)(x − 1) elimina ambas fracciones de una vez.'),
        scene: { kind: 'balance', left: ['8(x − 1)'], right: ['4(x + 2)'] },
        alts: [
          no('Multiply straight across: 8(x + 2) = 4(x − 1)', 'Multiplica en línea: 8(x + 2) = 4(x − 1)', 'Cross-multiplication pairs each numerator with the opposite denominator.', 'La multiplicación cruzada empareja cada numerador con el denominador opuesto.'),
          no('Set denominators equal: x + 2 = x − 1', 'Iguala denominadores: x + 2 = x − 1', 'The numerators 8 and 4 are different, so the denominators cannot be equal.', 'Los numeradores 8 y 4 son distintos, así que los denominadores no pueden ser iguales.'),
        ],
      },
      {
        op: 'distribute',
        do: L('Distribute on both sides', 'Distribuye en ambos lados'),
        focus: '8(x − 1)',
        math: '8x − 8 = 4x + 8',
        why: L('8(x − 1) = 8x − 8 and 4(x + 2) = 4x + 8.', '8(x − 1) = 8x − 8 y 4(x + 2) = 4x + 8.'),
        alts: [
          no('Write 8x − 1 = 4x + 2', 'Escribe 8x − 1 = 4x + 2', 'Multiply both terms inside each bracket: 8 · (−1) = −8 and 4 · 2 = 8.', 'Multiplica ambos términos en cada paréntesis: 8 · (−1) = −8 y 4 · 2 = 8.'),
          no('Subtract 4 from 8 before distributing', 'Resta 4 a 8 antes de distribuir', '8 multiplies (x − 1) and 4 multiplies (x + 2); distribute before combining.', '8 multiplica a (x − 1) y 4 a (x + 2); distribuye antes de combinar.'),
        ],
      },
      {
        op: 'both',
        do: L('Subtract 4x from both sides', 'Resta 4x en ambos lados'),
        sym: '−4x',
        focus: '4x',
        math: '4x − 8 = 8',
        why: L('Collecting x-terms on the left leaves 4x − 8 = 8.', 'Reunir los términos en x a la izquierda deja 4x − 8 = 8.'),
        scene: { kind: 'balance', left: ['4x', '−8'], right: ['8'] },
        alts: [
          no('Add 4x to get 12x − 8 = 8', 'Suma 4x para dar 12x − 8 = 8', '4x is positive on the right, so subtract 4x from both sides to eliminate it.', '4x es positivo a la derecha, así que resta 4x en ambos lados para eliminarlo.'),
          no('Cancel −8 and +8 to get 8x = 4x', 'Cancela −8 y +8 para dar 8x = 4x', 'Opposite signs on opposite sides add when you move them, rather than canceling.', 'Signos opuestos en lados distintos se suman al moverlos, no se cancelan.'),
        ],
      },
      {
        op: 'both',
        do: L('Add 8 to both sides', 'Suma 8 en ambos lados'),
        sym: '+8',
        focus: '− 8',
        math: '4x = 16',
        why: L('Adding 8 undoes − 8 and gives 8 + 8 = 16.', 'Sumar 8 deshace − 8 y da 8 + 8 = 16.'),
        alts: [
          no('Subtract 8 to get 4x = 0', 'Resta 8 para dar 4x = 0', 'To undo − 8 on the left, add 8 to both sides.', 'Para deshacer − 8 a la izquierda, suma 8 en ambos lados.'),
          no('Divide by 4 first without dividing −8', 'Divide entre 4 sin dividir −8', 'Dividing by 4 must apply to every term, or add 8 first to isolate 4x.', 'Dividir entre 4 afecta a cada término, o suma 8 primero para aislar 4x.'),
        ],
      },
      {
        op: 'both',
        do: L('Divide both sides by 4 and check domain', 'Divide ambos lados entre 4 y revisa el dominio'),
        sym: '÷4',
        focus: '4x',
        math: 'x = 4',
        why: L('16 ÷ 4 = 4, and x = 4 is neither −2 nor 1, so it is a valid solution.', '16 ÷ 4 = 4, y x = 4 no es ni −2 ni 1, así que es una solución válida.'),
        scene: { kind: 'balance', left: ['x'], right: ['4'] },
        alts: [
          no('Subtract 4 to get x = 12', 'Resta 4 para dar x = 12', '4 multiplies x, so undo multiplication by dividing by 4.', '4 multiplica a x, así que deshaz la multiplicación dividiendo entre 4.'),
          no('Invert to x = 4/16 = 1/4', 'Invierte a x = 4/16 = 1/4', 'Divide the right side 16 by the coefficient 4: 16 ÷ 4 = 4.', 'Divide el lado derecho 16 entre el coeficiente 4: 16 ÷ 4 = 4.'),
        ],
      },
    ],
    check: {
      math: '8/(4 + 2) = 4/(4 − 1)',
      why: L('8/6 simplifies to 4/3, matching 4/3 on the right.', '8/6 se simplifica a 4/3, igual que 4/3 a la derecha.'),
    },
    answer: L('x = 4', 'x = 4'),
  },
  {
    title: L('Solve 2/x + 3/(x + 2) = 1', 'Resuelve 2/x + 3/(x + 2) = 1'),
    start: '2/x + 3/(x + 2) = 1',
    scene: FLOW142(1),
    steps: [
      {
        op: 'both',
        do: L('Multiply every term by LCD x(x + 2) (x ≠ 0, x ≠ −2)', 'Multiplica cada término por el MCD x(x + 2) (x ≠ 0, x ≠ −2)'),
        sym: '×x(x + 2)',
        focus: '= 1',
        math: '2(x + 2) + 3x = x(x + 2)',
        why: L('Every term — including the 1 on the right — must be multiplied by x(x + 2).', 'Cada término — incluido el 1 de la derecha — debe multiplicarse por x(x + 2).'),
        alts: [
          no('Leave 1 unchanged on the right', 'Deja el 1 sin cambiar a la derecha', 'Multiplying only the left side breaks equality; 1 · x(x + 2) = x(x + 2).', 'Multiplicar solo la izquierda rompe la igualdad; 1 · x(x + 2) = x(x + 2).'),
          no('Add 2 + 3 over x + (x + 2)', 'Suma 2 + 3 sobre x + (x + 2)', 'Never add denominators across fractions; clear them with the LCD x(x + 2).', 'Nunca sumes denominadores entre fracciones; elimínalos con el MCD x(x + 2).'),
        ],
      },
      {
        op: 'distribute',
        do: L('Expand and combine x-terms', 'Desarrolla y agrupa los términos en x'),
        focus: '2(x + 2)',
        math: '5x + 4 = x² + 2x',
        why: L('2x + 4 + 3x = 5x + 4 on the left, and x(x + 2) = x² + 2x on the right.', '2x + 4 + 3x = 5x + 4 a la izquierda, y x(x + 2) = x² + 2x a la derecha.'),
        alts: [
          no('Write 2(x + 2) as 2x + 2', 'Escribe 2(x + 2) como 2x + 2', 'Distribute 2 to both terms: 2 · 2 = 4.', 'Distribuye 2 a ambos términos: 2 · 2 = 4.'),
          no('Write x(x + 2) as x² + 2', 'Escribe x(x + 2) como x² + 2', 'x multiplies both x and 2, giving x² + 2x.', 'x multiplica tanto a x como a 2, dando x² + 2x.'),
        ],
      },
      {
        op: 'both',
        do: L('Subtract 5x + 4 from both sides', 'Resta 5x + 4 en ambos lados'),
        sym: '−5x − 4',
        focus: '5x + 4',
        math: '0 = x² − 3x − 4',
        why: L('Setting the quadratic equal to 0 prepares it for factoring: 2x − 5x = −3x.', 'Igualar la cuadrática a 0 la prepara para factorizar: 2x − 5x = −3x.'),
        alts: [
          no('Keep +4 on the right: x² − 3x + 4 = 0', 'Deja +4 a la derecha: x² − 3x + 4 = 0', 'Subtracting 4 from 0 gives −4, not +4.', 'Restar 4 de 0 da −4, no +4.'),
          no('Divide both sides by x', 'Divide ambos lados entre x', '4 has no factor of x, so dividing by x brings fractions back.', '4 no tiene factor x, así que dividir entre x devuelve fracciones.'),
        ],
      },
      {
        op: 'factor',
        do: L('Factor x² − 3x − 4', 'Factoriza x² − 3x − 4'),
        focus: 'x² − 3x − 4',
        math: '0 = (x − 4)(x + 1)',
        why: L('(−4) · 1 = −4 and −4 + 1 = −3.', '(−4) · 1 = −4 y −4 + 1 = −3.'),
        alts: [
          no('Factor as (x + 4)(x − 1)', 'Factoriza como (x + 4)(x − 1)', 'That expands to x² + 3x − 4, which has +3x instead of −3x.', 'Eso da x² + 3x − 4, con +3x en lugar de −3x.'),
          no('Factor as (x − 2)(x − 2)', 'Factoriza como (x − 2)(x − 2)', '(−2)(−2) = +4, not −4.', '(−2)(−2) = +4, no −4.'),
        ],
      },
      {
        op: 'split',
        do: L('Solve each factor and verify exclusions', 'Resuelve cada factor y verifica exclusiones'),
        focus: '(x − 4)(x + 1)',
        math: 'x = 4 | x = −1',
        why: L('Neither 4 nor −1 equals the excluded values 0 or −2, so both roots are valid.', 'Ni 4 ni −1 coincide con los valores excluidos 0 o −2, así que ambas raíces sirven.'),
        scene: { kind: 'table', head: ['x', '2/x + 3/(x + 2)', L('Status', 'Estado')], rows: [['4', '1/2 + 1/2 = 1', L('Valid', 'Válida')], ['−1', '−2 + 3 = 1', L('Valid', 'Válida')]] },
        alts: [
          no('Drop x = −1 because it is negative', 'Descarta x = −1 por ser negativa', 'Negative roots are valid whenever every denominator stays nonzero (−1 ≠ 0, −2).', 'Las raíces negativas sirven mientras ningún denominador sea cero (−1 ≠ 0, −2).'),
          no('Flip signs to x = −4 | x = 1', 'Invierte signos a x = −4 | x = 1', 'x − 4 = 0 gives x = 4, and x + 1 = 0 gives x = −1.', 'x − 4 = 0 da x = 4, y x + 1 = 0 da x = −1.'),
        ],
      },
    ],
    check: {
      math: '2/4 + 3/(4 + 2) = 1 | 2/(−1) + 3/(−1 + 2) = 1',
      why: L('For x = 4, 1/2 + 1/2 = 1; for x = −1, −2 + 3 = 1.', 'Para x = 4, 1/2 + 1/2 = 1; para x = −1, −2 + 3 = 1.'),
    },
    answer: L('x = 4 or x = −1', 'x = 4 o x = −1'),
  },
  {
    title: L('Solve x/(x − 2) − 1/(x + 2) = 8/(x² − 4)', 'Resuelve x/(x − 2) − 1/(x + 2) = 8/(x² − 4)'),
    start: 'x/(x − 2) − 1/(x + 2) = 8/(x² − 4)',
    scene: { kind: 'table', head: [L('Denominator', 'Denominador'), L('Excluded', 'Excluido')], rows: [['x − 2', 'x ≠ 2'], ['x + 2', 'x ≠ −2']] },
    steps: [
      {
        op: 'factor',
        do: L('Factor x² − 4 to find the LCD (x − 2)(x + 2)', 'Factoriza x² − 4 para hallar el MCD (x − 2)(x + 2)'),
        focus: 'x² − 4',
        math: 'x/(x − 2) − 1/(x + 2) = 8/((x − 2)(x + 2))',
        why: L('Factoring shows the LCD is (x − 2)(x + 2) and flags x = 2 and x = −2 as excluded.', 'Factorizar muestra que el MCD es (x − 2)(x + 2) y marca x = 2 y x = −2 como excluidos.'),
        alts: [
          no('Multiply by all three denominators at once', 'Multiplica por los tres denominadores a la vez', 'That creates a degree 4 equation; factoring reveals x² − 4 already contains both linear factors.', 'Eso crea una ecuación de grado 4; factorizar muestra que x² − 4 ya contiene ambos factores.'),
          no('Skip listing exclusions until the end', 'Omite anotar exclusiones hasta el final', 'Flagging x ≠ 2 and x ≠ −2 upfront prevents accidentally circling an extraneous SAT trap.', 'Marcar x ≠ 2 y x ≠ −2 al inicio evita elegir por error una trampa extraña del SAT.'),
        ],
      },
      {
        op: 'both',
        do: L('Multiply every term by (x − 2)(x + 2)', 'Multiplica cada término por (x − 2)(x + 2)'),
        sym: '×(x − 2)(x + 2)',
        focus: '8/((x − 2)(x + 2))',
        math: 'x(x + 2) − (x − 2) = 8',
        why: L('Each denominator cancels cleanly, leaving a polynomial equation.', 'Cada denominador se cancela limpiamente, dejando una ecuación polinómica.'),
        alts: [
          no('Multiply 8 by (x − 2)(x + 2) again', 'Vuelve a multiplicar 8 por (x − 2)(x + 2)', 'The right denominator IS (x − 2)(x + 2), so it cancels completely, leaving 8.', 'El denominador derecho ES (x − 2)(x + 2), así que se cancela entero y queda 8.'),
          no('Drop the parentheses around (x − 2)', 'Quita los paréntesis de (x − 2)', 'The minus applies to both x and −2, so −(x − 2) = −x + 2.', 'El signo menos afecta tanto a x como a −2, así que −(x − 2) = −x + 2.'),
        ],
      },
      {
        op: 'distribute',
        do: L('Expand, combine like terms, and subtract 8', 'Desarrolla, agrupa términos semejantes y resta 8'),
        focus: 'x(x + 2) − (x − 2)',
        math: 'x² + x − 6 = 0',
        why: L('x² + 2x − x + 2 − 8 = x² + x − 6.', 'x² + 2x − x + 2 − 8 = x² + x − 6.'),
        alts: [
          no('Write x² + x − 10 = 0', 'Escribe x² + x − 10 = 0', '−(−2) is +2, and 2 − 8 = −6, not −10.', '−(−2) es +2, y 2 − 8 = −6, no −10.'),
          no('Write x² + 3x − 6 = 0', 'Escribe x² + 3x − 6 = 0', '2x − x = +x, not 3x.', '2x − x = +x, no 3x.'),
        ],
      },
      {
        op: 'factor',
        do: L('Factor the quadratic', 'Factoriza la cuadrática'),
        focus: 'x² + x − 6',
        math: '(x + 3)(x − 2) = 0',
        why: L('3 · (−2) = −6 and 3 − 2 = 1, giving candidate roots x = −3 and x = 2.', '3 · (−2) = −6 y 3 − 2 = 1, dando las candidatas x = −3 y x = 2.'),
        alts: [
          no('Factor as (x − 3)(x + 2) = 0', 'Factoriza como (x − 3)(x + 2) = 0', 'That gives −x in the middle instead of +x.', 'Eso da −x en el medio en lugar de +x.'),
          no('Factor as (x + 6)(x − 1) = 0', 'Factoriza como (x + 6)(x − 1) = 0', '6 − 1 = 5, not 1.', '6 − 1 = 5, no 1.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Reject extraneous x = 2 and keep x = −3', 'Descarta la extraña x = 2 y conserva x = −3'),
        focus: '(x − 2)',
        math: 'x = −3',
        why: L('x = 2 makes x − 2 = 0 (division by 0), so it is extraneous. Only x = −3 is valid.', 'x = 2 hace x − 2 = 0 (división entre 0), así que es extraña. Solo x = −3 sirve.'),
        scene: { kind: 'numberline', min: -5, max: 5, points: [{ v: -3, label: '−3', tone: 'good' }, { v: 2, label: '2', open: true, tone: 'bad' }] },
        alts: [
          no('Keep both x = −3 and x = 2', 'Conserva tanto x = −3 como x = 2', 'Substituting x = 2 into x/(x − 2) gives 2/0, which is not defined.', 'Sustituir x = 2 en x/(x − 2) da 2/0, que no está definido.'),
          no('Reject x = −3 and keep x = 2', 'Descarta x = −3 y conserva x = 2', 'A negative number is fine as long as no denominator is 0; −3 makes every denominator nonzero.', 'Un número negativo sirve mientras ningún denominador sea 0; −3 deja todos los denominadores distintos de cero.'),
        ],
      },
    ],
    check: {
      math: '−3/(−3 − 2) − 1/(−3 + 2) = 8/((−3)² − 4)',
      why: L('Left side: 3/5 − (−1) = 8/5. Right side: 8/(9 − 4) = 8/5.', 'Izquierda: 3/5 − (−1) = 8/5. Derecha: 8/(9 − 4) = 8/5.'),
    },
    answer: L('x = −3 (x = 2 is extraneous)', 'x = −3 (x = 2 es extraña)'),
  },
]

const GAME142: Example = {
  title: L('Solve 3/(x + 1) + 2 = 15/(x + 1)', 'Resuelve 3/(x + 1) + 2 = 15/(x + 1)'),
  start: '3/(x + 1) + 2 = 15/(x + 1)',
  scene: FLOW142(1),
  steps: [
    {
      op: 'both',
      do: L('Multiply every term by (x + 1) (with x ≠ −1)', 'Multiplica cada término por (x + 1) (con x ≠ −1)'),
      sym: '×(x + 1)',
      focus: '(x + 1)',
      parts: ['3', '(x + 1)', '+ 2'],
      math: '3 + 2(x + 1) = 15',
      why: L('Multiplying every term — including + 2 — by the LCD (x + 1) clears all denominators at once.', 'Multiplicar cada término — incluido + 2 — por el MCD (x + 1) elimina todos los denominadores a la vez.'),
      scene: { kind: 'balance', left: ['3', '2(x + 1)'], right: ['15'] },
      alts: [
        no('Add 3 + 2 to get 5/(x + 1)', 'Suma 3 + 2 para dar 5/(x + 1)', '2 is a whole number, not over (x + 1); clear the denominator (x + 1) first.', '2 es un entero, no está sobre (x + 1); elimina primero el denominador (x + 1).'),
        no('Subtract 2 without clearing denominators', 'Resta 2 sin eliminar denominadores', 'Clearing (x + 1) first turns the equation straight into a simple linear one.', 'Eliminar (x + 1) primero convierte la ecuación directo en una lineal sencilla.'),
      ],
    },
    {
      op: 'distribute',
      do: L('Distribute 2(x + 1) and combine 3 + 2', 'Distribuye 2(x + 1) y suma 3 + 2'),
      focus: '2(x + 1)',
      parts: ['3 +', '2(x + 1)', '15'],
      math: '2x + 5 = 15',
      why: L('2(x + 1) = 2x + 2, and 3 + 2 = 5.', '2(x + 1) = 2x + 2, y 3 + 2 = 5.'),
      scene: { kind: 'balance', left: ['2x', '5'], right: ['15'] },
      alts: [
        no('Add 3 + 2 first to get 5(x + 1)', 'Suma 3 + 2 primero para dar 5(x + 1)', 'Multiplication precedes addition: distribute 2 across (x + 1) before adding 3.', 'La multiplicación va antes que la suma: distribuye 2 en (x + 1) antes de sumar 3.'),
        no('Divide 15 by 2 first', 'Divide 15 entre 2 primero', '3 is added outside 2(x + 1), so dividing early creates fractions; distribute first.', '3 se suma fuera de 2(x + 1), así que dividir antes crea fracciones; distribuye primero.'),
      ],
    },
    {
      op: 'both',
      do: L('Subtract 5 from both sides', 'Resta 5 en ambos lados'),
      sym: '−5',
      focus: '+ 5',
      parts: ['2x', '+ 5', '15'],
      math: '2x = 10',
      why: L('Subtracting 5 isolates 2x cleanly: 15 − 5 = 10.', 'Restar 5 aísla 2x limpiamente: 15 − 5 = 10.'),
      scene: { kind: 'balance', left: ['2x'], right: ['10'], leave: [['5'], ['5']] },
      alts: [
        no('Divide by 2 before subtracting 5', 'Divide entre 2 antes de restar 5', 'Undoing + 5 first avoids fractions like 5/2 and 15/2.', 'Deshacer + 5 primero evita fracciones como 5/2 y 15/2.'),
        no('Subtract 15 from both sides', 'Resta 15 en ambos lados', 'That leaves 2x − 10 = 0 instead of isolating 2x directly.', 'Eso deja 2x − 10 = 0 en vez de aislar 2x directamente.'),
      ],
    },
    {
      op: 'both',
      do: L('Divide both sides by 2 and check x ≠ −1', 'Divide ambos lados entre 2 y revisa x ≠ −1'),
      sym: '÷2',
      focus: '2',
      parts: ['2', 'x', '10'],
      math: 'x = 5',
      why: L('10 ÷ 2 = 5, and x = 5 does not make x + 1 equal to 0, so it is valid.', '10 ÷ 2 = 5, y x = 5 no hace que x + 1 valga 0, así que es válida.'),
      scene: { kind: 'balance', left: ['x'], right: ['5'] },
      alts: [
        no('Subtract x from both sides', 'Resta x en ambos lados', 'Subtracting x leaves x on both sides; divide by the coefficient 2 instead.', 'Restar x deja x en ambos lados; divide mejor entre el coeficiente 2.'),
        no('Subtract 10 from both sides', 'Resta 10 en ambos lados', 'That turns 2x = 10 into 2x − 10 = 0; divide by 2 to leave x alone.', 'Eso convierte 2x = 10 en 2x − 10 = 0; divide entre 2 para dejar x sola.'),
      ],
    },
  ],
  check: {
    math: '3/(5 + 1) + 2 = 15/(5 + 1)',
    why: L('3/6 + 2 = 0.5 + 2 = 2.5, matching 15/6 = 2.5.', '3/6 + 2 = 0.5 + 2 = 2.5, igual que 15/6 = 2.5.'),
  },
  answer: L('x = 5', 'x = 5'),
}

const FIG142: Lesson['figure'] = {
  scene: FLOW142(),
  caption: L('Follow all four steps on every rational equation: flagging zero-denominator exclusions first protects you from extraneous roots.', 'Sigue los cuatro pasos en toda ecuación racional: anotar primero las exclusiones protege contra raíces extrañas.'),
}

/* ---------- 14.3: Solving Radical Equations & Extraneous Roots ---------- */

const FLOW143 = (focus: number): Scene => ({
  kind: 'flow',
  focus,
  nodes: [
    { label: L('Isolate √', 'Aísla √'), value: '√(3x + 1) = 5', tone: 'accent' },
    { label: L('Square both sides', 'Eleva al cuadrado'), value: '3x + 1 = 25', tone: 'accent2' },
    { label: L('Solve & check', 'Resuelve y comprueba'), value: 'x = 8', tone: 'good' },
  ],
})

const EX143: Example[] = [
  {
    title: L('Solve √(3x + 1) − 2 = 3', 'Resuelve √(3x + 1) − 2 = 3'),
    start: '√(3x + 1) − 2 = 3',
    scene: FLOW143(0),
    steps: [
      {
        op: 'both',
        do: L('Add 2 to isolate the square root', 'Suma 2 para aislar la raíz cuadrada'),
        sym: '+2',
        focus: '− 2',
        math: '√(3x + 1) = 5',
        why: L('Isolate the radical before squaring so no cross-term radical appears.', 'Aísla el radical antes de elevar al cuadrado para evitar términos mixtos con raíz.'),
        alts: [
          no('Square term by term: (3x + 1) + 4 = 9', 'Eleva término a término: (3x + 1) + 4 = 9', 'Squaring a difference creates a middle term: (a − b)² ≠ a² + b². Isolate √ first.', 'Elevar una resta crea un término medio: (a − b)² ≠ a² + b². Aísla √ primero.'),
          no('Subtract 1 inside the root', 'Resta 1 dentro de la raíz', 'The + 1 is locked under the square root until you isolate and square.', 'El + 1 está atrapado dentro de la raíz hasta que aísles y eleves al cuadrado.'),
        ],
      },
      {
        op: 'both',
        do: L('Square both sides', 'Eleva ambos lados al cuadrado'),
        sym: '²',
        focus: '√(3x + 1)',
        math: '3x + 1 = 25',
        why: L('Since 5 ≥ 0, squaring undoes √: (√(3x + 1))² = 3x + 1 and 5² = 25.', 'Como 5 ≥ 0, elevar al cuadrado deshace √: (√(3x + 1))² = 3x + 1 y 5² = 25.'),
        scene: FLOW143(1),
        alts: [
          no('Write 3x + 1 = 5', 'Escribe 3x + 1 = 5', 'Both sides must be squared, so 5 becomes 5² = 25.', 'Ambos lados se elevan al cuadrado, así que 5 pasa a ser 5² = 25.'),
          no('Write 3x + 1 = 10', 'Escribe 3x + 1 = 10', 'Squaring multiplies 5 by itself (5 · 5 = 25), not by 2.', 'Elevar al cuadrado multiplica 5 por sí mismo (5 · 5 = 25), no por 2.'),
        ],
      },
      {
        op: 'both',
        do: L('Subtract 1 from both sides', 'Resta 1 en ambos lados'),
        sym: '−1',
        focus: '+ 1',
        math: '3x = 24',
        why: L('Undo + 1 before dividing by 3: 25 − 1 = 24.', 'Deshaz + 1 antes de dividir entre 3: 25 − 1 = 24.'),
        alts: [
          no('Add 1 to get 3x = 26', 'Suma 1 para dar 3x = 26', '+ 1 is undone by subtracting 1.', '+ 1 se deshace restando 1.'),
          no('Divide by 3 first to get x + 1 = 25/3', 'Divide entre 3 primero para dar x + 1 = 25/3', 'Dividing 3x + 1 by 3 divides 1 too (1/3); subtract 1 first for clean integers.', 'Dividir 3x + 1 entre 3 también divide al 1 (1/3); resta 1 primero para enteros limpios.'),
        ],
      },
      {
        op: 'both',
        do: L('Divide both sides by 3', 'Divide ambos lados entre 3'),
        sym: '÷3',
        focus: '3x',
        math: 'x = 8',
        why: L('24 ÷ 3 = 8, and substituting x = 8 confirms √25 − 2 = 3.', '24 ÷ 3 = 8, y al sustituir x = 8 se confirma √25 − 2 = 3.'),
        scene: FLOW143(2),
        alts: [
          no('Subtract 3 to get x = 21', 'Resta 3 para dar x = 21', '3 multiplies x, so divide by 3 to isolate x.', '3 multiplica a x, así que divide entre 3 para aislar x.'),
          no('Multiply by 3 to get x = 72', 'Multiplica por 3 para dar x = 72', 'Dividing undoes multiplication: 24 ÷ 3 = 8.', 'Dividir deshace la multiplicación: 24 ÷ 3 = 8.'),
        ],
      },
    ],
    check: {
      math: '√(3(8) + 1) − 2 = 3',
      why: L('3 · 8 + 1 = 25, √25 = 5, and 5 − 2 = 3.', '3 · 8 + 1 = 25, √25 = 5, y 5 − 2 = 3.'),
    },
    answer: L('x = 8', 'x = 8'),
  },
  {
    title: L('Solve √(2x + 7) − 2 = x', 'Resuelve √(2x + 7) − 2 = x'),
    start: '√(2x + 7) − 2 = x',
    scene: { kind: 'table', head: ['x', '√(2x + 7) − 2', 'x'], rows: [['?', '?', '?']] },
    steps: [
      {
        op: 'both',
        do: L('Add 2 to isolate the radical', 'Suma 2 para aislar el radical'),
        sym: '+2',
        focus: '− 2',
        math: '√(2x + 7) = x + 2',
        why: L('With √(2x + 7) isolated, note that x + 2 must be ≥ 0 (so x ≥ −2).', 'Con √(2x + 7) aislado, nota que x + 2 debe ser ≥ 0 (es decir, x ≥ −2).'),
        alts: [
          no('Square both sides immediately', 'Eleva ambos lados al cuadrado de inmediato', 'Squaring √(2x + 7) − 2 leaves a −4√(2x + 7) term; isolate the root first.', 'Elevar √(2x + 7) − 2 deja un término −4√(2x + 7); aísla primero la raíz.'),
          no('Subtract 2 to get √(2x + 7) = x − 2', 'Resta 2 para dar √(2x + 7) = x − 2', 'Undo − 2 by adding 2 to both sides.', 'Deshaz − 2 sumando 2 en ambos lados.'),
        ],
      },
      {
        op: 'both',
        do: L('Square both sides: (x + 2)² = x² + 4x + 4', 'Eleva ambos lados: (x + 2)² = x² + 4x + 4'),
        sym: '²',
        focus: '√(2x + 7)',
        math: '2x + 7 = x² + 4x + 4',
        why: L('Square the entire right binomial (x + 2)² = x² + 4x + 4, including the middle term 4x.', 'Eleva todo el binomio derecho (x + 2)² = x² + 4x + 4, incluido el término medio 4x.'),
        alts: [
          no('Write (x + 2)² as x² + 4', 'Escribe (x + 2)² como x² + 4', '(x + 2)(x + 2) = x² + 4x + 4; dropping the middle term 4x loses the right equation.', '(x + 2)(x + 2) = x² + 4x + 4; omitir el término medio 4x cambia la ecuación.'),
          no('Square only the left side', 'Eleva al cuadrado solo la izquierda', 'Both sides must be squared to preserve equality.', 'Ambos lados deben elevarse al cuadrado para conservar la igualdad.'),
        ],
      },
      {
        op: 'both',
        do: L('Subtract 2x + 7 from both sides', 'Resta 2x + 7 en ambos lados'),
        sym: '−2x − 7',
        focus: '2x + 7',
        math: '0 = x² + 2x − 3',
        why: L('4x − 2x = 2x and 4 − 7 = −3, putting the quadratic in standard form.', '4x − 2x = 2x y 4 − 7 = −3, dejando la cuadrática en forma estándar.'),
        alts: [
          no('Add 2x + 7 to get x² + 6x + 11 = 0', 'Suma 2x + 7 para dar x² + 6x + 11 = 0', 'Subtract 2x and 7 from both sides to clear the left side to 0.', 'Resta 2x y 7 en ambos lados para dejar 0 a la izquierda.'),
          no('Write 0 = x² + 2x + 3', 'Escribe 0 = x² + 2x + 3', '4 − 7 = −3, not +3.', '4 − 7 = −3, no +3.'),
        ],
      },
      {
        op: 'factor',
        do: L('Factor x² + 2x − 3', 'Factoriza x² + 2x − 3'),
        focus: 'x² + 2x − 3',
        math: '0 = (x + 3)(x − 1)',
        why: L('3 · (−1) = −3 and 3 − 1 = 2, giving candidates x = −3 and x = 1.', '3 · (−1) = −3 y 3 − 1 = 2, dando las candidatas x = −3 y x = 1.'),
        alts: [
          no('Factor as (x − 3)(x + 1)', 'Factoriza como (x − 3)(x + 1)', 'That expands to x² − 2x − 3, which has the wrong middle sign.', 'Eso da x² − 2x − 3, con el signo del medio equivocado.'),
          no('Stop without testing candidates', 'Detente sin probar las candidatas', 'Squaring can invent extraneous roots; always test both in the original equation.', 'Elevar al cuadrado puede crear raíces extrañas; prueba siempre ambas en la original.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Test both candidates in the original equation and reject x = −3', 'Prueba ambas candidatas en la original y descarta x = −3'),
        focus: '(x + 3)',
        math: 'x = 1',
        why: L('At x = 1: √9 − 2 = 1 works. At x = −3: √1 − 2 = −1 ≠ −3, so x = −3 is extraneous.', 'En x = 1: √9 − 2 = 1 sirve. En x = −3: √1 − 2 = −1 ≠ −3, así que x = −3 es extraña.'),
        scene: { kind: 'table', head: ['x', '√(2x + 7) − 2', 'x', L('Result', 'Resultado')], rows: [['1', '3 − 2 = 1', '1', L('Valid', 'Válida')], ['−3', '1 − 2 = −1', '−3', L('Extraneous', 'Extraña')]], focus: { row: 0 } },
        alts: [
          no('Keep both x = 1 and x = −3', 'Conserva tanto x = 1 como x = −3', 'In the original equation, x = −3 gives −1 on the left and −3 on the right.', 'En la ecuación original, x = −3 da −1 a la izquierda y −3 a la derecha.'),
          no('Keep x = −3 and reject x = 1', 'Conserva x = −3 y descarta x = 1', 'At x = −3, √(2(−3) + 7) = 1 while x + 2 = −1; only x = 1 holds.', 'En x = −3, √(2(−3) + 7) = 1 mientras x + 2 = −1; solo x = 1 se cumple.'),
        ],
      },
    ],
    check: {
      math: '√(2(1) + 7) − 2 = 1',
      why: L('√9 − 2 = 3 − 2 = 1, matching x = 1.', '√9 − 2 = 3 − 2 = 1, igual que x = 1.'),
    },
    answer: L('x = 1 (x = −3 is extraneous)', 'x = 1 (x = −3 es extraña)'),
  },
  {
    title: L('Solve √(4x + 5) + 6 = 2', 'Resuelve √(4x + 5) + 6 = 2'),
    start: '√(4x + 5) + 6 = 2',
    scene: { kind: 'numberline', min: -6, max: 6, shade: [{ from: 0, to: 6, tone: 'good' }], label: L('Principal square roots always lie at or above 0.', 'Las raíces cuadradas principales son siempre mayores o iguales que 0.') },
    steps: [
      {
        op: 'both',
        do: L('Subtract 6 from both sides', 'Resta 6 en ambos lados'),
        sym: '−6',
        focus: '+ 6',
        math: '√(4x + 5) = −4',
        why: L('Isolating the radical reveals a negative number (−4) on the right side.', 'Aislar el radical revela un número negativo (−4) en el lado derecho.'),
        scene: { kind: 'numberline', min: -6, max: 6, shade: [{ from: 0, to: 6, tone: 'good' }], points: [{ v: -4, label: '−4', tone: 'bad' }] },
        alts: [
          no('Add 6 to get √(4x + 5) = 8', 'Suma 6 para dar √(4x + 5) = 8', '+ 6 is undone by subtracting 6, giving 2 − 6 = −4.', '+ 6 se deshace restando 6, lo que da 2 − 6 = −4.'),
          no('Square term by term: 4x + 5 + 36 = 4', 'Eleva término a término: 4x + 5 + 36 = 4', 'Never square across a sum; isolate the radical first.', 'Nunca eleves sobre una suma; aísla primero el radical.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Compare with the principal square root rule', 'Compara con la regla de la raíz cuadrada principal'),
        focus: '−4',
        math: '√(4x + 5) ≥ 0 > −4',
        why: L('For every real x where it exists, √(4x + 5) is ≥ 0, so it can never equal −4.', 'Para todo x real donde existe, √(4x + 5) es ≥ 0, así que nunca puede valer −4.'),
        alts: [
          no('Square −4 to get 4x + 5 = 16', 'Eleva −4 al cuadrado para dar 4x + 5 = 16', 'Squaring produces the extraneous candidate x = 11/4, which gives √16 + 6 = 10 ≠ 2.', 'Elevar al cuadrado crea la candidata extraña x = 11/4, que da √16 + 6 = 10 ≠ 2.'),
          no('Drop the minus and solve √(4x + 5) = 4', 'Quita el menos y resuelve √(4x + 5) = 4', 'Changing −4 to +4 changes the equation completely; 2 − 6 is −4.', 'Cambiar −4 a +4 altera la ecuación; 2 − 6 es −4.'),
        ],
      },
    ],
    check: {
      math: '√16 + 6 = 10 ≠ 2',
      why: L('Even the squared candidate x = 11/4 makes √(4(11/4) + 5) + 6 = 4 + 6 = 10, not 2.', 'Incluso la candidata x = 11/4 hace √(4(11/4) + 5) + 6 = 4 + 6 = 10, no 2.'),
    },
    answer: L('No real solution (a square root cannot equal −4)', 'Sin solución real (una raíz cuadrada no puede valer −4)'),
  },
]

const GAME143: Example = {
  title: L('Solve √(x + 2) + 4 = x', 'Resuelve √(x + 2) + 4 = x'),
  start: '√(x + 2) + 4 = x',
  scene: { kind: 'table', head: ['x', '√(x + 2) + 4', 'x'], rows: [['?', '?', '?']] },
  steps: [
    {
      op: 'both',
      do: L('Subtract 4 to isolate the radical', 'Resta 4 para aislar el radical'),
      sym: '−4',
      focus: '+ 4',
      parts: ['√(x + 2)', '+ 4', 'x'],
      math: '√(x + 2) = x − 4',
      why: L('Always isolate the square root before squaring both sides.', 'Aísla siempre la raíz cuadrada antes de elevar ambos lados al cuadrado.'),
      alts: [
        no('Square √(x + 2) + 4 right away', 'Eleva √(x + 2) + 4 al cuadrado ya', 'Squaring before isolating leaves a messy 8√(x + 2) term; subtract 4 first.', 'Elevar antes de aislar deja un término 8√(x + 2); resta 4 primero.'),
        no('Subtract x from both sides', 'Resta x en ambos lados', 'Moving x left keeps the radical unisolated; subtract 4 instead.', 'Mover x a la izquierda deja el radical sin aislar; resta 4 en su lugar.'),
      ],
    },
    {
      op: 'both',
      do: L('Square both sides and expand (x − 4)²', 'Eleva ambos lados al cuadrado y desarrolla (x − 4)²'),
      sym: '²',
      focus: '√(x + 2)',
      parts: ['√(x + 2)', 'x', '− 4'],
      math: 'x + 2 = x² − 8x + 16',
      why: L('(√(x + 2))² = x + 2 and (x − 4)² = x² − 8x + 16.', '(√(x + 2))² = x + 2 y (x − 4)² = x² − 8x + 16.'),
      alts: [
        no('Subtract x before squaring', 'Resta x antes de elevar al cuadrado', 'The radical is already isolated on the left; moving x breaks isolation.', 'El radical ya está aislado a la izquierda; mover x rompe el aislamiento.'),
        no('Add 4 back to both sides', 'Suma 4 otra vez en ambos lados', 'That undoes Step 1; with the root isolated, square both whole sides now.', 'Eso deshace el paso 1; con la raíz aislada, eleva ahora ambos lados completos.'),
      ],
    },
    {
      op: 'both',
      do: L('Subtract x + 2 from both sides', 'Resta x + 2 en ambos lados'),
      sym: '−x − 2',
      focus: 'x + 2',
      parts: ['x + 2', 'x²', '+ 16'],
      math: 'x² − 9x + 14 = 0',
      why: L('−8x − x = −9x and 16 − 2 = 14, giving standard quadratic form.', '−8x − x = −9x y 16 − 2 = 14, dejando la forma cuadrática estándar.'),
      alts: [
        no('Take the square root of x²', 'Saca la raíz cuadrada de x²', 'x² sits inside a sum with −8x + 16; collect all terms onto one side to set equal to 0.', 'x² está en una suma con −8x + 16; reúne todos los términos en un lado igualado a 0.'),
        no('Subtract 16 from both sides', 'Resta 16 en ambos lados', 'Leaving x + 2 on the left splits the quadratic; move x + 2 to make one side 0.', 'Dejar x + 2 a la izquierda divide la cuadrática; mueve x + 2 para igualar a 0.'),
      ],
    },
    {
      op: 'factor',
      do: L('Factor using −9x + 14 (−7 and −2)', 'Factoriza usando −9x + 14 (−7 y −2)'),
      focus: '− 9x + 14',
      parts: ['x²', '− 9x + 14', '0'],
      math: '(x − 7)(x − 2) = 0',
      why: L('(−7)(−2) = 14 and −7 − 2 = −9, yielding candidates x = 7 and x = 2.', '(−7)(−2) = 14 y −7 − 2 = −9, dando las candidatas x = 7 y x = 2.'),
      alts: [
        no('Take √(x²) directly', 'Saca √(x²) directamente', 'The −9x term prevents using square roots alone; factor using −9x + 14.', 'El término −9x impide usar raíces directas; factoriza con −9x + 14.'),
        no('Move 14 across 0', 'Pasa 14 al otro lado del 0', 'Keep 0 on one side to apply the Zero Product Property.', 'Mantén 0 en un lado para aplicar la propiedad del producto cero.'),
      ],
    },
    {
      op: 'rewrite',
      do: L('Keep the factor whose root passes the original check: x = 7', 'Conserva el factor cuya raíz pasa la comprobación original: x = 7'),
      focus: '(x − 7)',
      parts: ['(x − 7)', '(x − 2)', '0'],
      math: 'x = 7',
      why: L('x = 7 gives √9 + 4 = 7 (valid), whereas positive x = 2 gives √4 + 4 = 6 ≠ 2 (extraneous).', 'x = 7 da √9 + 4 = 7 (válida), mientras que x = 2 da √4 + 4 = 6 ≠ 2 (extraña).'),
      scene: { kind: 'table', head: ['x', '√(x + 2) + 4', 'x', L('Status', 'Estado')], rows: [['7', '3 + 4 = 7', '7', L('Valid', 'Válida')], ['2', '2 + 4 = 6', '2', L('Extraneous', 'Extraña')]], focus: { row: 0 } },
      alts: [
        no('Keep x = 2 from (x − 2) = 0', 'Conserva x = 2 de (x − 2) = 0', 'Test x = 2 in √(x + 2) + 4 = x: √4 + 4 = 6 ≠ 2, so x = 2 is extraneous!', 'Prueba x = 2 en √(x + 2) + 4 = x: √4 + 4 = 6 ≠ 2, ¡así que x = 2 es extraña!'),
        no('Stop at 0 without testing both roots', 'Detente en 0 sin probar ambas raíces', 'Always substitute every candidate into the original radical equation; only (x − 7) gives a true root.', 'Sustituye siempre cada candidata en la ecuación radical original; solo (x − 7) da una raíz válida.'),
      ],
    },
  ],
  check: {
    math: '√(7 + 2) + 4 = 7',
    why: L('√9 + 4 = 3 + 4 = 7 holds, whereas x = 2 fails with 6 ≠ 2.', '√9 + 4 = 3 + 4 = 7 se cumple, mientras que x = 2 falla con 6 ≠ 2.'),
  },
  answer: L('x = 7 (x = 2 is extraneous)', 'x = 7 (x = 2 es extraña)'),
}

const FIG143: Lesson['figure'] = {
  scene: {
    kind: 'table',
    head: ['x', '√(x + 6)', 'x', L('Check', 'Comprobación')],
    rows: [
      ['3', '√9 = 3', '3', L('Valid', 'Válida')],
      ['−2', '√4 = 2', '−2', L('Extraneous', 'Extraña')],
    ],
    focus: { row: 0 },
  },
  caption: L('Squaring √(x + 6) = x yields x = 3 and x = −2. Testing in the original equation keeps 3 and rejects extraneous −2.', 'Elevar √(x + 6) = x al cuadrado da x = 3 y x = −2. Probar en la ecuación original conserva 3 y descarta la extraña −2.'),
}

/* ---------- 14.4: Fractional Exponents & Radical–Power Conversions ---------- */

const FLOW144a = (focus: number): Scene => ({
  kind: 'flow',
  focus,
  nodes: [
    { label: L('Power over root', 'Potencia sobre raíz'), value: '27⁽²ᐟ³⁾ = (³√27)²', tone: 'accent' },
    { label: L('Take root first', 'Saca la raíz primero'), value: '³√27 = 3', tone: 'accent2' },
    { label: L('Apply power', 'Aplica la potencia'), value: '3² = 9', tone: 'good' },
  ],
})

const FLOW144b = (focus: number): Scene => ({
  kind: 'flow',
  focus,
  nodes: [
    { label: L('Flip negative exponent', 'Invierte exponente negativo'), value: '1/16⁽³ᐟ⁴⁾', tone: 'accent' },
    { label: L('Root first', 'Primero la raíz'), value: '1/(⁴√16)³ = 1/2³', tone: 'accent2' },
    { label: L('Evaluate power', 'Calcula la potencia'), value: '1/8', tone: 'good' },
  ],
})

const EX144: Example[] = [
  {
    title: L('Evaluate 27⁽²ᐟ³⁾', 'Calcula 27⁽²ᐟ³⁾'),
    start: '27⁽²ᐟ³⁾',
    scene: FLOW144a(0),
    steps: [
      {
        op: 'rewrite',
        do: L('Rewrite using power over root with the root first', 'Reescribe como potencia sobre raíz, con la raíz primero'),
        focus: '27⁽²ᐟ³⁾',
        math: '(³√27)²',
        why: L('In 2/3, the bottom 3 is the cube root and the top 2 is the square.', 'En 2/3, el 3 de abajo es la raíz cúbica y el 2 de arriba es el cuadrado.'),
        alts: [
          no('Swap power and root: (√27)³', 'Invierte potencia y raíz: (√27)³', 'Denominator = root, numerator = power: 3 is the root index and 2 is the exponent.', 'Denominador = raíz, numerador = potencia: 3 es el índice de raíz y 2 es el exponente.'),
          no('Multiply 27 · 2/3 = 18', 'Multiplica 27 · 2/3 = 18', '2/3 is an exponent, not a multiplying factor.', '2/3 es un exponente, no un factor multiplicador.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Evaluate the cube root: ³√27 = 3', 'Calcula la raíz cúbica: ³√27 = 3'),
        focus: '³√27',
        math: '3²',
        why: L('Since 3³ = 27, taking the cube root first shrinks 27 down to 3.', 'Como 3³ = 27, sacar primero la raíz cúbica reduce 27 a 3.'),
        scene: FLOW144a(1),
        alts: [
          no('Divide 27 by 3 to get 9', 'Divide 27 entre 3 para dar 9', 'A cube root asks what number cubed equals 27 (3 · 3 · 3 = 27), not 27 ÷ 3.', 'La raíz cúbica busca qué número al cubo da 27 (3 · 3 · 3 = 27), no 27 ÷ 3.'),
          no('Square 27 first to get ³√729', 'Eleva 27 al cuadrado para dar ³√729', 'Valid mathematically, but working with 729 is much slower than taking ³√27 = 3 first.', 'Es válido, pero trabajar con 729 es mucho más lento que sacar ³√27 = 3 primero.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Square 3: 3² = 9', 'Eleva 3 al cuadrado: 3² = 9'),
        focus: '3²',
        math: '9',
        why: L('3 · 3 = 9, so 27⁽²ᐟ³⁾ = 9.', '3 · 3 = 9, así que 27⁽²ᐟ³⁾ = 9.'),
        scene: FLOW144a(2),
        alts: [
          no('Multiply 3 · 2 = 6', 'Multiplica 3 · 2 = 6', '3² means 3 · 3 = 9, not 3 · 2.', '3² significa 3 · 3 = 9, no 3 · 2.'),
          no('Stop at 3', 'Detente en 3', '3 is only 27⁽¹ᐟ³⁾; you still must apply the numerator power 2.', '3 es solo 27⁽¹ᐟ³⁾; falta aplicar la potencia 2 del numerador.'),
        ],
      },
    ],
    check: {
      math: '9³ = 729 = 27²',
      why: L('Cubing 9 gives 729, which equals 27², confirming 27⁽²ᐟ³⁾ = 9.', 'Elevar 9 al cubo da 729, igual a 27², confirmando que 27⁽²ᐟ³⁾ = 9.'),
    },
    answer: L('9', '9'),
  },
  {
    title: L('Evaluate 16⁽⁻³ᐟ⁴⁾', 'Calcula 16⁽⁻³ᐟ⁴⁾'),
    start: '16⁽⁻³ᐟ⁴⁾',
    scene: FLOW144b(0),
    steps: [
      {
        op: 'rewrite',
        do: L('Use the negative-exponent rule to write a reciprocal', 'Usa la regla del exponente negativo para escribir el recíproco'),
        focus: '16⁽⁻³ᐟ⁴⁾',
        math: '1/16⁽³ᐟ⁴⁾',
        why: L('A negative exponent sends the base to the denominator with a positive exponent.', 'Un exponente negativo lleva la base al denominador con exponente positivo.'),
        alts: [
          no('Put a minus sign in front: −16⁽³ᐟ⁴⁾', 'Pon un menos delante: −16⁽³ᐟ⁴⁾', 'A negative exponent creates a reciprocal (still positive), never a negative number.', 'Un exponente negativo crea un recíproco (positivo), nunca un número negativo.'),
          no('Flip the exponent fraction to 16⁽⁴ᐟ³⁾', 'Invierte la fracción del exponente a 16⁽⁴ᐟ³⁾', 'Negating an exponent flips the base to 1/base, not the fraction inside the exponent.', 'Un exponente negativo invierte la base a 1/base, no la fracción del exponente.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Rewrite 16⁽³ᐟ⁴⁾ as (⁴√16)³', 'Reescribe 16⁽³ᐟ⁴⁾ como (⁴√16)³'),
        focus: '16⁽³ᐟ⁴⁾',
        math: '1/(⁴√16)³',
        why: L('Denominator 4 is the fourth root and numerator 3 is the cube.', 'El denominador 4 es la raíz cuarta y el numerador 3 es el cubo.'),
        alts: [
          no('Write 1/(³√16)⁴', 'Escribe 1/(³√16)⁴', 'In 3/4, the bottom 4 is the root index and the top 3 is the power.', 'En 3/4, el 4 inferior es el índice de raíz y el 3 superior es la potencia.'),
          no('Multiply 16 · 3/4 = 12', 'Multiplica 16 · 3/4 = 12', '3/4 is a power-and-root exponent, not a factor multiplying 16.', '3/4 es un exponente de potencia y raíz, no un factor que multiplica a 16.'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Evaluate ⁴√16 = 2', 'Calcula ⁴√16 = 2'),
        focus: '⁴√16',
        math: '1/2³',
        why: L('2⁴ = 16, so the fourth root of 16 is 2.', '2⁴ = 16, así que la raíz cuarta de 16 es 2.'),
        scene: FLOW144b(1),
        alts: [
          no('Divide 16 ÷ 4 = 4', 'Divide 16 ÷ 4 = 4', '4⁴ = 256, not 16; the fourth root of 16 is 2.', '4⁴ = 256, no 16; la raíz cuarta de 16 es 2.'),
          no('Take √16 = 4 instead of ⁴√16', 'Saca √16 = 4 en lugar de ⁴√16', 'The denominator is 4, so take the fourth root (2), not the square root (4).', 'El denominador es 4, así que saca la raíz cuarta (2), no la cuadrada (4).'),
        ],
      },
      {
        op: 'evaluate',
        do: L('Evaluate 2³ = 8', 'Calcula 2³ = 8'),
        focus: '2³',
        math: '1/8',
        why: L('2 · 2 · 2 = 8, giving 1/8.', '2 · 2 · 2 = 8, dando 1/8.'),
        scene: FLOW144b(2),
        alts: [
          no('Compute 2 · 3 = 6 to get 1/6', 'Calcula 2 · 3 = 6 para dar 1/6', '2³ is 2 · 2 · 2 = 8, not 2 · 3.', '2³ es 2 · 2 · 2 = 8, no 2 · 3.'),
          no('Drop the 1/ and write 8', 'Quita el 1/ y escribe 8', 'The exponent was negative (−3/4), so the answer stays a reciprocal: 1/8.', 'El exponente era negativo (−3/4), así que la respuesta sigue siendo recíproca: 1/8.'),
        ],
      },
    ],
    check: {
      math: '8⁴ = 4096 = 16³',
      why: L('Since 8⁴ = 16³, 16⁽³ᐟ⁴⁾ = 8, and taking the reciprocal gives 16⁽⁻³ᐟ⁴⁾ = 1/8.', 'Como 8⁴ = 16³, 16⁽³ᐟ⁴⁾ = 8, y el recíproco da 16⁽⁻³ᐟ⁴⁾ = 1/8.'),
    },
    answer: L('1/8', '1/8'),
  },
  {
    title: L('Simplify ³√(x²) · √x for x > 0', 'Simplifica ³√(x²) · √x para x > 0'),
    start: '³√(x²) · √x',
    scene: { kind: 'table', head: [L('Form', 'Forma'), L('Expression', 'Expresión')], rows: [[L('Radicals', 'Radicales'), '³√(x²) · √x'], [L('Exponents', 'Exponentes'), '?']], focus: { row: 0 } },
    steps: [
      {
        op: 'rewrite',
        do: L('Convert ³√(x²) to x⁽²ᐟ³⁾', 'Convierte ³√(x²) en x⁽²ᐟ³⁾'),
        focus: '³√(x²)',
        math: 'x⁽²ᐟ³⁾ · √x',
        why: L('Power 2 goes over root 3 to give x⁽²ᐟ³⁾.', 'La potencia 2 va sobre la raíz 3 para dar x⁽²ᐟ³⁾.'),
        alts: [
          no('Write x⁽³ᐟ²⁾', 'Escribe x⁽³ᐟ²⁾', 'Power goes on top and root on bottom: 2/3, not 3/2.', 'La potencia va arriba y la raíz abajo: 2/3, no 3/2.'),
          no('Combine roots directly as ⁵√(x³)', 'Combina raíces directo como ⁵√(x³)', 'Different root indices cannot be added; convert both radicals to fractional exponents first.', 'No se suman índices distintos; convierte primero ambos radicales a exponentes fraccionarios.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Convert √x to x⁽¹ᐟ²⁾', 'Convierte √x en x⁽¹ᐟ²⁾'),
        focus: '√x',
        math: 'x⁽²ᐟ³⁾ · x⁽¹ᐟ²⁾',
        why: L('An unwritten root index is 2 and an unwritten power is 1, so √x = x⁽¹ᐟ²⁾.', 'Un índice omitido es 2 y una potencia omitida es 1, así que √x = x⁽¹ᐟ²⁾.'),
        scene: { kind: 'table', head: [L('Form', 'Forma'), L('Expression', 'Expresión')], rows: [[L('Radicals', 'Radicales'), '³√(x²) · √x'], [L('Exponents', 'Exponentes'), 'x⁽²ᐟ³⁾ · x⁽¹ᐟ²⁾']], focus: { row: 1 } },
        alts: [
          no('Write √x as x²', 'Escribe √x como x²', 'x² squares x; the square root is the reciprocal power x⁽¹ᐟ²⁾.', 'x² eleva x al cuadrado; la raíz cuadrada es la potencia recíproca x⁽¹ᐟ²⁾.'),
          no('Write √x as x⁽¹ᐟ¹⁾', 'Escribe √x como x⁽¹ᐟ¹⁾', 'Square root means index 2, so the exponent is 1/2.', 'Raíz cuadrada significa índice 2, así que el exponente es 1/2.'),
        ],
      },
      {
        op: 'combine',
        do: L('Add exponents: 2/3 + 1/2 = 7/6', 'Suma exponentes: 2/3 + 1/2 = 7/6'),
        focus: 'x⁽²ᐟ³⁾ · x⁽¹ᐟ²⁾',
        math: 'x⁽⁷ᐟ⁶⁾',
        why: L('Multiplying same bases adds exponents: 2/3 + 1/2 = 4/6 + 3/6 = 7/6.', 'Multiplicar bases iguales suma exponentes: 2/3 + 1/2 = 4/6 + 3/6 = 7/6.'),
        alts: [
          no('Multiply exponents: 2/3 · 1/2 = 1/3', 'Multiplica exponentes: 2/3 · 1/2 = 1/3', 'Multiply exponents only for a power of a power; here two powers of x multiply, so add them.', 'Multiplica exponentes solo en potencia de potencia; aquí se multiplican potencias de x, así que se suman.'),
          no('Add tops and bottoms: (2 + 1)/(3 + 2) = 3/5', 'Suma arriba y abajo: (2 + 1)/(3 + 2) = 3/5', 'Use common denominator 6: 4/6 + 3/6 = 7/6.', 'Usa denominador común 6: 4/6 + 3/6 = 7/6.'),
        ],
      },
      {
        op: 'rewrite',
        do: L('Write x⁽⁷ᐟ⁶⁾ in radical form', 'Escribe x⁽⁷ᐟ⁶⁾ en forma radical'),
        focus: 'x⁽⁷ᐟ⁶⁾',
        math: '⁶√(x⁷)',
        why: L('Numerator 7 is the power and denominator 6 is the root index.', 'El numerador 7 es la potencia y el denominador 6 es el índice de la raíz.'),
        scene: { kind: 'table', head: ['x = 64', '³√(64²) · √64', '⁶√(64⁷)'], rows: [[L('Value', 'Valor'), '16 · 8 = 128', '2⁷ = 128']] },
        alts: [
          no('Write ⁷√(x⁶)', 'Escribe ⁷√(x⁶)', 'Denominator 6 is the root index, not 7.', 'El denominador 6 es el índice de la raíz, no 7.'),
          no('Write (7/6)x', 'Escribe (7/6)x', '7/6 is an exponent on x, not a coefficient.', '7/6 es un exponente de x, no un coeficiente.'),
        ],
      },
    ],
    check: {
      math: '16 · 8 = 128 = 2⁷',
      why: L('At x = 64, ³√(64²) = 16 and √64 = 8, giving 16 · 8 = 128, and (⁶√64)⁷ = 2⁷ = 128.', 'En x = 64, ³√(64²) = 16 y √64 = 8, dando 16 · 8 = 128, y (⁶√64)⁷ = 2⁷ = 128.'),
    },
    answer: L('x⁽⁷ᐟ⁶⁾ (or ⁶√(x⁷))', 'x⁽⁷ᐟ⁶⁾ (o ⁶√(x⁷))'),
  },
]

const GAME144: Example = {
  title: L('Evaluate 2 · 64⁽²ᐟ³⁾ − 5', 'Calcula 2 · 64⁽²ᐟ³⁾ − 5'),
  start: '2 · 64⁽²ᐟ³⁾ − 5',
  scene: { kind: 'flow', focus: 0, nodes: [{ label: L('Rewrite power', 'Reescribe potencia'), value: '(³√64)²', tone: 'accent' }, { label: L('Root first', 'Primero raíz'), value: '4² = 16', tone: 'accent2' }, { label: L('Finish arithmetic', 'Termina aritmética'), value: '2 · 16 − 5 = 27', tone: 'good' }] },
  steps: [
    {
      op: 'rewrite',
      do: L('Rewrite 64⁽²ᐟ³⁾ root-first as (³√64)²', 'Reescribe 64⁽²ᐟ³⁾ con raíz primero como (³√64)²'),
      focus: '64⁽²ᐟ³⁾',
      parts: ['2 ·', '64⁽²ᐟ³⁾', '− 5'],
      math: '2 · (³√64)² − 5',
      why: L('Exponents come before multiplication and subtraction, and 64⁽²ᐟ³⁾ = (³√64)².', 'Los exponentes van antes que multiplicar y restar, y 64⁽²ᐟ³⁾ = (³√64)².'),
      alts: [
        no('Multiply 2 · 64 first', 'Multiplica 2 · 64 primero', 'Exponents apply only to 64, not to 2 · 64; handle 64⁽²ᐟ³⁾ before multiplying by 2.', 'El exponente solo afecta a 64, no a 2 · 64; resuelve 64⁽²ᐟ³⁾ antes de multiplicar por 2.'),
        no('Subtract 5 from 64 first', 'Resta 5 a 64 primero', 'Subtraction comes last; convert and evaluate 64⁽²ᐟ³⁾ first.', 'La resta va al final; convierte y evalúa 64⁽²ᐟ³⁾ primero.'),
      ],
    },
    {
      op: 'evaluate',
      do: L('Evaluate ³√64 = 4 inside the parentheses', 'Calcula ³√64 = 4 dentro del paréntesis'),
      focus: '³√64',
      parts: ['2 ·', '³√64', '− 5'],
      math: '2 · 4² − 5',
      why: L('4³ = 64, so taking the cube root first gives 4.', '4³ = 64, así que sacar primero la raíz cúbica da 4.'),
      scene: { kind: 'flow', focus: 1, nodes: [{ label: L('Rewrite power', 'Reescribe potencia'), value: '(³√64)²' }, { label: L('Root first', 'Primero raíz'), value: '³√64 = 4', tone: 'accent2' }, { label: L('Finish arithmetic', 'Termina aritmética'), value: '2 · 16 − 5 = 27' }] },
      alts: [
        no('Multiply 2 into the parentheses', 'Multiplica 2 dentro del paréntesis', 'Compute the root and square inside (³√64)² before multiplying by 2.', 'Calcula la raíz y el cuadrado de (³√64)² antes de multiplicar por 2.'),
        no('Subtract 5 before taking the root', 'Resta 5 antes de sacar la raíz', 'Finish the parentheses and exponent before subtracting 5.', 'Termina el paréntesis y el exponente antes de restar 5.'),
      ],
    },
    {
      op: 'evaluate',
      do: L('Square 4: 4² = 16', 'Eleva 4 al cuadrado: 4² = 16'),
      focus: '4²',
      parts: ['2 ·', '4²', '− 5'],
      math: '2 · 16 − 5',
      why: L('4² = 16; finish the exponent before multiplying by 2.', '4² = 16; termina el exponente antes de multiplicar por 2.'),
      alts: [
        no('Multiply 2 · 4 = 8 before squaring', 'Multiplica 2 · 4 = 8 antes de elevar', 'Exponents come before multiplication: square 4 first to get 16.', 'Los exponentes van antes que multiplicar: eleva 4 al cuadrado para dar 16.'),
        no('Subtract 4 − 5 = −1', 'Resta 4 − 5 = −1', 'Apply the square to 4 and multiply by 2 before subtracting 5.', 'Aplica el cuadrado a 4 y multiplica por 2 antes de restar 5.'),
      ],
    },
    {
      op: 'evaluate',
      do: L('Multiply 2 · 16 = 32, then subtract 5', 'Multiplica 2 · 16 = 32 y luego resta 5'),
      focus: '2 · 16',
      parts: ['2 · 16', '−', '5'],
      math: '27',
      why: L('2 · 16 = 32, and 32 − 5 = 27.', '2 · 16 = 32, y 32 − 5 = 27.'),
      scene: { kind: 'flow', focus: 2, nodes: [{ label: L('Rewrite power', 'Reescribe potencia'), value: '(³√64)²' }, { label: L('Root first', 'Primero raíz'), value: '4² = 16' }, { label: L('Finish arithmetic', 'Termina aritmética'), value: '32 − 5 = 27', tone: 'good' }] },
      alts: [
        no('Subtract 16 − 5 first', 'Resta 16 − 5 primero', 'Multiplication comes before subtraction: compute 2 · 16 = 32 first.', 'La multiplicación va antes que la resta: calcula primero 2 · 16 = 32.'),
        no('Work with 5 before multiplying', 'Opera con 5 antes de multiplicar', 'Multiply 2 · 16 = 32 first, then subtract 5 to reach 27.', 'Multiplica 2 · 16 = 32 primero y luego resta 5 para llegar a 27.'),
      ],
    },
  ],
  check: {
    math: '2 · 16 − 5 = 27',
    why: L('Since 4³ = 64, 64⁽²ᐟ³⁾ = 4² = 16, and 2 · 16 − 5 = 32 − 5 = 27.', 'Como 4³ = 64, 64⁽²ᐟ³⁾ = 4² = 16, y 2 · 16 − 5 = 32 − 5 = 27.'),
  },
  answer: L('27', '27'),
}

const FIG144: Lesson['figure'] = {
  scene: {
    kind: 'table',
    head: [L('Rule', 'Regla'), L('Radical form', 'Forma radical'), L('Example', 'Ejemplo')],
    rows: [
      ['a⁽¹ᐟ²⁾', '√a', '9⁽¹ᐟ²⁾ = 3'],
      ['a⁽¹ᐟ³⁾', '³√a', '8⁽¹ᐟ³⁾ = 2'],
      ['a⁽²ᐟ³⁾', '(³√a)²', '27⁽²ᐟ³⁾ = 9'],
      ['a⁽³ᐟ⁴⁾', '(⁴√a)³', '16⁽³ᐟ⁴⁾ = 8'],
    ],
  },
  caption: L('In every fractional exponent, the denominator names the root and the numerator names the power. Taking the root first keeps every step small.', 'En todo exponente fraccionario, el denominador indica la raíz y el numerador la potencia. Sacar primero la raíz mantiene pequeños los cálculos.'),
}

/* ---------- Unit 14 Export ---------- */

export const U14: Unit = {
  id: 'u14',
  title: L('Rational & Radical Equations', 'Ecuaciones racionales y con radicales'),
  summary: L(
    'Simplifying rational expressions, solving rational and radical equations, catching extraneous roots, and mastering fractional exponents.',
    'Simplificar expresiones racionales, resolver ecuaciones racionales y radicales, detectar soluciones extrañas y dominar exponentes fraccionarios.',
  ),
  lessons: [
    {
      id: '14.1',
      unitId: 'u14',
      skill: 'rational-expressions',
      minutes: 14,
      examples: EX141,
      figure: FIG141,
      title: L('Simplifying & Combining Rational Expressions', 'Simplificar y combinar expresiones racionales'),
      objective: L(
        'Factor and simplify rational expressions, identify excluded values, and combine fractions over a common denominator.',
        'Factorizar y simplificar expresiones racionales, hallar valores excluidos y combinar fracciones con denominador común.',
      ),
      teach: [
        L(
          'A rational expression is a fraction whose numerator and denominator are polynomials, such as (x² − 9)/(x² − 3x). Just as 6/15 simplifies by factoring out 3 to get (3 · 2)/(3 · 5) = 2/5, a rational expression simplifies ONLY by factoring numerator and denominator completely and canceling identical factors. Here (x² − 9)/(x² − 3x) = (x − 3)(x + 3)/(x(x − 3)) = (x + 3)/x. Never cancel individual terms linked by + or −: (x + 4)/x is NOT 4, because at x = 2, (2 + 4)/2 = 3, not 4.',
          'Una expresión racional es una fracción con polinomios en numerador y denominador, como (x² − 9)/(x² − 3x). Igual que 6/15 se simplifica sacando 3 para dar (3 · 2)/(3 · 5) = 2/5, una expresión racional se simplifica SOLO factorizando arriba y abajo por completo y cancelando factores idénticos. Aquí (x² − 9)/(x² − 3x) = (x − 3)(x + 3)/(x(x − 3)) = (x + 3)/x. Nunca canceles términos ligados por + o −: (x + 4)/x NO es 4, pues en x = 2, (2 + 4)/2 = 3, no 4.',
        ),
        L(
          'Adding or subtracting rational expressions follows the exact rule of numerical fractions: match the denominators first, then combine numerators over that shared denominator. To add 3/(x + 1) + 2/(x − 2), the least common denominator (LCD) is (x + 1)(x − 2). Multiply the first fraction by (x − 2)/(x − 2) and the second by (x + 1)/(x + 1), distribute, and collect like terms to get (3x − 6 + 2x + 2)/((x + 1)(x − 2)) = (5x − 4)/((x + 1)(x − 2)). Keep the denominator factored so any final common factor stays visible.',
          'Sumar o restar expresiones racionales sigue la misma regla que las fracciones numéricas: iguala primero los denominadores y luego combina los numeradores sobre ese denominador común. Para sumar 3/(x + 1) + 2/(x − 2), el mínimo común denominador (MCD) es (x + 1)(x − 2). Multiplica la primera fracción por (x − 2)/(x − 2) y la segunda por (x + 1)/(x + 1), distribuye y agrupa para llegar a (3x − 6 + 2x + 2)/((x + 1)(x − 2)) = (5x − 4)/((x + 1)(x − 2)). Deja el denominador factorizado para ver cualquier factor común final.',
        ),
        L(
          'Always record excluded values from the original denominators BEFORE canceling. In (x² − 9)/(x² − 3x), setting x(x − 3) = 0 forbids x = 0 and x = 3; even after (x − 3) cancels, x = 3 still makes the original fraction 0/0. On the SAT, equivalent-fraction questions frequently hide opposite factors like (3 − x)/(x − 3) = −1 (factor out −1 from 3 − x) or ask you to match numerator coefficients after combining two fractions.',
          'Anota siempre los valores excluidos de los denominadores originales ANTES de cancelar. En (x² − 9)/(x² − 3x), igualar x(x − 3) = 0 prohíbe x = 0 y x = 3; aun tras cancelar (x − 3), x = 3 hace que la fracción original valga 0/0. En el SAT, las preguntas de fracciones equivalentes suelen ocultar factores opuestos como (3 − x)/(x − 3) = −1 (saca −1 de 3 − x) o pedir coeficientes del numerador tras combinar dos fracciones.',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'compare',
            title: L('Valid factor canceling vs. illegal term canceling', 'Cancelación válida de factores frente a cancelación ilegal de términos'),
            cols: [
              {
                heading: L('Factor first: (x² − 9)/(x² − 3x)', 'Factoriza primero: (x² − 9)/(x² − 3x)'),
                tone: 'good',
                steps: [
                  { parts: ['(x − 3)(x + 3) / (x(x − 3))'] },
                  { parts: ['(x + 3)/x'], badge: { tone: 'good', text: L('x ≠ 0, x ≠ 3', 'x ≠ 0, x ≠ 3') } },
                ],
                footer: L('Shared factor (x − 3) divides out cleanly.', 'El factor común (x − 3) se divide limpiamente.'),
              },
              {
                heading: L('Trap: (x + 4)/x', 'Trampa: (x + 4)/x'),
                tone: 'bad',
                steps: [
                  { parts: ['(x + 4)/x ≠ 4'] },
                  { parts: ['(2 + 4)/2 = 3 ≠ 4'], badge: { tone: 'bad', text: L('Never cancel terms', 'Nunca canceles términos') } },
                ],
                footer: L('x is added to 4, not multiplied.', 'x se suma a 4, no multiplica.'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'ladder',
            title: L('Combining over LCD (x + 1)(x − 2)', 'Combinar con el MCD (x + 1)(x − 2)'),
            steps: [
              { parts: ['3/(x + 1) + 2/(x − 2)'], op: 'LCD', note: L('Multiply each fraction by the missing factor', 'Multiplica cada fracción por el factor faltante') },
              { parts: ['(3(x − 2) + 2(x + 1)) / ((x + 1)(x − 2))'], op: 'expand', note: L('Distribute 3 and 2 in the numerator', 'Distribuye 3 y 2 en el numerador') },
              { parts: ['(3x − 6 + 2x + 2) / ((x + 1)(x − 2))'], op: 'combine', note: L('Collect x-terms and constants', 'Agrupa términos en x y constantes') },
              { parts: ['(5x − 4) / ((x + 1)(x − 2))'], badge: { tone: 'good', text: L('x ≠ −1, x ≠ 2', 'x ≠ −1, x ≠ 2') } },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Factor before canceling', 'Factoriza antes de cancelar'), text: L('Only identical multiplied factors divide out; never cross out terms separated by + or −.', 'Solo se cancelan factores multiplicados iguales; nunca taches términos separados por + o −.') },
        { label: L('Exclusions come first', 'Las exclusiones van primero'), text: L('Set every original denominator equal to 0 before canceling; those x-values stay excluded.', 'Iguala cada denominador original a 0 antes de cancelar; esos valores de x siguen excluidos.') },
        { label: L('Match denominators to add', 'Iguala denominadores para sumar'), text: L('Multiply each fraction by the missing LCD factor over itself, then distribute and combine numerators.', 'Multiplica cada fracción por el factor faltante sobre sí mismo; luego distribuye y suma numeradores.') },
        { label: L('Opposite factors equal −1', 'Factores opuestos dan −1'), text: L('Since b − a = −(a − b), any ratio (b − a)/(a − b) simplifies to −1 for a ≠ b.', 'Como b − a = −(a − b), toda razón (b − a)/(a − b) se simplifica a −1 para a ≠ b.') },
      ],
      watchOut: L(
        'Do not cancel x in (x + 6)/x. Testing x = 2 gives (2 + 6)/2 = 8/2 = 4, whereas illegally crossing out x leaves 6. Factor the entire numerator first; if x does not factor out of every term, it cannot cancel.',
        'No canceles x en (x + 6)/x. Probar x = 2 da (2 + 6)/2 = 8/2 = 4, mientras que tachar x ilegalmente deja 6. Factoriza primero todo el numerador; si x no sale de cada término, no se cancela.',
      ),
      callout: L('Factor completely, note every zero of the original denominator, and cancel only matching factors.', 'Factoriza por completo, anota cada cero del denominador original y cancela solo factores iguales.'),
      interactive: {
        kind: 'steps',
        goal: L('Combine 5/(x² − 4) + 3/(x − 2) into one simplified fraction by tapping the right part at each step.', 'Combina 5/(x² − 4) + 3/(x − 2) en una sola fracción tocando la parte correcta en cada paso.'),
        hint: L('Factor x² − 4 first so you can see the single factor missing from the second denominator.', 'Factoriza x² − 4 primero para ver el único factor que falta en el segundo denominador.'),
        params: { example: GAME141 },
      },
      quiz: quiz('14.1', 'rational-expressions', [
        {
          q: ['Find the excluded value of x for the expression (x + 5)/(x − 7).', 'Halla el valor excluido de x para la expresión (x + 5)/(x − 7).'],
          choices: ['−5', '7', '−7', '5'],
          answer: 1,
          why: ['Set the denominator equal to 0: x − 7 = 0 gives x = 7. The numerator zero x = −5 is allowed.', 'Iguala el denominador a 0: x − 7 = 0 da x = 7. El cero del numerador x = −5 sí está permitido.'],
        },
        {
          q: ['Simplify (x² − 16)/(x² − 4x) for x ≠ 0 and x ≠ 4.', 'Simplifica (x² − 16)/(x² − 4x) para x ≠ 0 y x ≠ 4.'],
          choices: ['(x − 4)/x', '4/x', 'x − 4', '(x + 4)/x'],
          answer: 3,
          why: ['Factor top and bottom: (x − 4)(x + 4)/(x(x − 4)). Canceling the shared factor (x − 4) leaves (x + 4)/x.', 'Factoriza arriba y abajo: (x − 4)(x + 4)/(x(x − 4)). Al cancelar el factor común (x − 4) queda (x + 4)/x.'],
        },
        {
          q: ['Which expression is equivalent to (x² − 25)/(5 − x) for x ≠ 5?', '¿Qué expresión equivale a (x² − 25)/(5 − x) para x ≠ 5?'],
          choices: ['−x − 5', 'x + 5', 'x − 5', '−x + 5'],
          answer: 0,
          why: ['Factor as (x − 5)(x + 5)/(−(x − 5)). Canceling (x − 5) leaves −(x + 5) = −x − 5.', 'Factoriza como (x − 5)(x + 5)/(−(x − 5)). Al cancelar (x − 5) queda −(x + 5) = −x − 5.'],
        },
        {
          q: ['Combine 2/(x + 1) + 3/(x − 4) into a single fraction for x ≠ −1 and x ≠ 4.', 'Combina 2/(x + 1) + 3/(x − 4) en una sola fracción para x ≠ −1 y x ≠ 4.'],
          choices: ['(5x + 5)/((x + 1)(x − 4))', '5/(2x − 3)', '(5x − 5)/((x + 1)(x − 4))', '(5x − 11)/((x + 1)(x − 4))'],
          answer: 2,
          why: ['Over LCD (x + 1)(x − 4), the numerator is 2(x − 4) + 3(x + 1) = 2x − 8 + 3x + 3 = 5x − 5.', 'Con MCD (x + 1)(x − 4), el numerador es 2(x − 4) + 3(x + 1) = 2x − 8 + 3x + 3 = 5x − 5.'],
        },
        {
          q: ['For x ≠ 2 and x ≠ −3, 4/(x − 2) − 1/(x + 3) equals (ax + 14)/((x − 2)(x + 3)). What is a?', 'Para x ≠ 2 y x ≠ −3, 4/(x − 2) − 1/(x + 3) equivale a (ax + 14)/((x − 2)(x + 3)). ¿Cuánto vale a?'],
          choices: ['5', '3', '14', '−3'],
          answer: 1,
          why: ['Combine over (x − 2)(x + 3): 4(x + 3) − 1(x − 2) = 4x + 12 − x + 2 = 3x + 14, so a = 3.', 'Combina sobre (x − 2)(x + 3): 4(x + 3) − 1(x − 2) = 4x + 12 − x + 2 = 3x + 14, así que a = 3.'],
        },
      ]),
    },
    {
      id: '14.2',
      unitId: 'u14',
      skill: 'rational-equations',
      minutes: 14,
      examples: EX142,
      figure: FIG142,
      title: L('Solving Rational Equations & Excluded Values', 'Resolver ecuaciones racionales y valores excluidos'),
      objective: L(
        'Clear denominators using cross-multiplication or the LCD and reject any extraneous root that makes a denominator zero.',
        'Eliminar denominadores multiplicando en cruz o por el MCD y descartar cualquier raíz extraña que anule un denominador.',
      ),
      teach: [
        L(
          'A rational equation contains a variable in at least one denominator, such as 6/(x − 2) = 3/2 or 2/x + 3/(x + 2) = 1. Fractions look intimidating only until you clear them in a single move. When each side is a single fraction (a proportion), cross-multiplication clears both denominators immediately: 6/(x − 2) = 3/2 becomes 6 · 2 = 3(x − 2), giving 12 = 3x − 6, so 3x = 18 and x = 6.',
          'Una ecuación racional contiene una variable en al menos un denominador, como 6/(x − 2) = 3/2 o 2/x + 3/(x + 2) = 1. Las fracciones solo intimidan hasta que las eliminas en un solo paso. Cuando cada lado es una única fracción (una proporción), multiplicar en cruz limpia ambos denominadores al instante: 6/(x − 2) = 3/2 pasa a 6 · 2 = 3(x − 2), dando 12 = 3x − 6, así que 3x = 18 y x = 6.',
        ),
        L(
          'When three or more terms appear, cross-multiplying does not apply directly. Instead, find the least common denominator (LCD) of every fraction, record every excluded value upfront, and multiply EVERY term on both sides — including whole numbers — by that LCD. In 4/(x − 1) + 2 = 10/(x − 1), multiplying every term by (x − 1) clears all fractions into 4 + 2(x − 1) = 10, an ordinary linear equation giving 2x = 8 and x = 4.',
          'Cuando hay tres o más términos, no se multiplica en cruz directamente. En cambio, halla el mínimo común denominador (MCD) de todas las fracciones, anota primero cada valor excluido y multiplica CADA término de ambos lados — incluidos los enteros — por ese MCD. En 4/(x − 1) + 2 = 10/(x − 1), multiplicar todo por (x − 1) elimina las fracciones en 4 + 2(x − 1) = 10, una ecuación lineal que da 2x = 8 y x = 4.',
        ),
        L(
          'Multiplying both sides by an expression containing x carries one critical trap: if a solved candidate makes the LCD equal to 0, you multiplied both sides by 0, which can turn a false statement into 0 = 0! Any candidate root that zeroes out an original denominator is extraneous and must be rejected. In x/(x − 3) = 3/(x − 3) + 2, clearing (x − 3) gives x = 3, yet x = 3 causes division by 0 — so there is no solution.',
          'Multiplicar ambos lados por una expresión con x trae una trampa clave: si una candidata hace el MCD igual a 0, multiplicaste ambos lados por 0, convirtiendo algo falso en 0 = 0. Toda raíz candidata que anule un denominador original es extraña y debe descartarse. En x/(x − 3) = 3/(x − 3) + 2, eliminar (x − 3) da x = 3, pero x = 3 divide entre 0, así que no hay solución.',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'ladder',
            title: L('Clear every term by LCD (x − 1): 4/(x − 1) + 2 = 10/(x − 1)', 'Elimina con el MCD (x − 1): 4/(x − 1) + 2 = 10/(x − 1)'),
            steps: [
              { parts: ['4/(x − 1) + 2', '10/(x − 1)'], op: '×(x − 1)', note: L('Multiply every term (x ≠ 1)', 'Multiplica cada término (x ≠ 1)') },
              { parts: ['4 + 2(x − 1)', '10'], op: 'expand', note: L('4 + 2x − 2 = 2x + 2', '4 + 2x − 2 = 2x + 2') },
              { parts: ['2x + 2', '10'], op: '−2', note: L('Subtract 2 from both sides', 'Resta 2 en ambos lados') },
              { parts: ['2x', '8'], op: '÷2', note: L('Divide by 2', 'Divide entre 2') },
              { parts: ['x', '4'], badge: { tone: 'good', text: L('4 ≠ 1 · valid', '4 ≠ 1 · válida') } },
            ],
            check: L('Check: 4/3 + 2 = 10/3', 'Comprueba: 4/3 + 2 = 10/3'),
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('Valid root vs. extraneous zero-denominator root', 'Raíz válida frente a raíz extraña con denominador cero'),
            cols: [
              {
                heading: L('Valid: 6/(x − 2) = 3/2', 'Válida: 6/(x − 2) = 3/2'),
                tone: 'good',
                steps: [
                  { parts: ['12', '3(x − 2)'] },
                  { parts: ['x', '6'] },
                  { parts: ['6 − 2', '4 ≠ 0'], badge: { tone: 'good', text: L('Valid root', 'Raíz válida') } },
                ],
                footer: L('Denominator is 4 (nonzero).', 'El denominador es 4 (no cero).'),
              },
              {
                heading: L('Extraneous: x/(x − 3) = 3/(x − 3) + 2', 'Extraña: x/(x − 3) = 3/(x − 3) + 2'),
                tone: 'bad',
                steps: [
                  { parts: ['x', '3 + 2(x − 3)'] },
                  { parts: ['x', '3'] },
                  { parts: ['3 − 3', '0'], badge: { tone: 'bad', text: L('No solution', 'Sin solución') } },
                ],
                footer: L('x = 3 causes division by 0.', 'x = 3 provoca división entre 0.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('List exclusions at step zero', 'Anota exclusiones al inicio'), text: L('Write every x that makes an original denominator 0 before touching the equation.', 'Escribe todo x que haga 0 un denominador original antes de tocar la ecuación.') },
        { label: L('Multiply EVERY term by the LCD', 'Multiplica CADA término por el MCD'), text: L('Whole-number terms like + 2 or = 1 must also be multiplied by the LCD.', 'Los términos enteros como + 2 o = 1 también deben multiplicarse por el MCD.') },
        { label: L('Cross-multiply proportions only', 'Multiplica en cruz solo proporciones'), text: L('Use a/b = c/d → ad = bc only when each side is one single fraction.', 'Usa a/b = c/d → ad = bc solo cuando cada lado es una sola fracción.') },
        { label: L('Reject zero-denominator roots', 'Descarta raíces excluidas'), text: L('Any solved candidate that matches an excluded value is extraneous and must be crossed out.', 'Toda candidata que coincida con un valor excluido es extraña y se descarta.') },
      ],
      watchOut: L(
        'In 3/x + 2 = 5/x, multiplying by x must hit the 2 as well: 3 + 2x = 5 gives 2x = 2, so x = 1. Forgetting to multiply the 2 produces the false shortcut 3 + 2 = 5 and erases x completely.',
        'En 3/x + 2 = 5/x, multiplicar por x debe afectar también al 2: 3 + 2x = 5 da 2x = 2, así que x = 1. Olvidar multiplicar el 2 produce 3 + 2 = 5 y borra x por completo.',
      ),
      callout: L('Clear every term with the LCD, solve cleanly, and reject any root that makes a denominator zero.', 'Multiplica cada término por el MCD, resuelve y descarta cualquier raíz que haga cero un denominador.'),
      interactive: {
        kind: 'steps',
        goal: L('Solve 3/(x + 1) + 2 = 15/(x + 1) by tapping the right part to act on at each step.', 'Resuelve 3/(x + 1) + 2 = 15/(x + 1) tocando la parte correcta en cada paso.'),
        hint: L('Clear the shared denominator (x + 1) first — and remember to multiply + 2 by (x + 1) too.', 'Elimina primero el denominador común (x + 1), y recuerda multiplicar también + 2 por (x + 1).'),
        params: { example: GAME142 },
      },
      quiz: quiz('14.2', 'rational-equations', [
        {
          q: ['Find x if 10/(x − 3) = 2.', 'Halla x si 10/(x − 3) = 2.'],
          choices: ['x = 2', 'x = 5', 'x = 8', 'x = 13'],
          answer: 2,
          why: ['Multiply both sides by (x − 3): 10 = 2(x − 3) = 2x − 6. Adding 6 gives 2x = 16, so x = 8 (and 8 ≠ 3).', 'Multiplica ambos lados por (x − 3): 10 = 2(x − 3) = 2x − 6. Sumar 6 da 2x = 16, así que x = 8 (y 8 ≠ 3).'],
        },
        {
          q: ['Find x if 6/(x + 1) = 4/(x − 2).', 'Halla x si 6/(x + 1) = 4/(x − 2).'],
          choices: ['x = 8', 'x = 4', 'x = −8', 'x = 2'],
          answer: 0,
          why: ['Cross-multiply: 6(x − 2) = 4(x + 1), so 6x − 12 = 4x + 4, 2x = 16, and x = 8. Check: 6/9 = 4/6 = 2/3.', 'Multiplica en cruz: 6(x − 2) = 4(x + 1), así que 6x − 12 = 4x + 4, 2x = 16 y x = 8. Comprobación: 6/9 = 4/6 = 2/3.'],
        },
        {
          q: ['Solve x/(x − 4) = 4/(x − 4) + 3.', 'Resuelve x/(x − 4) = 4/(x − 4) + 3.'],
          choices: ['x = 4', 'x = 2', 'x = −4', ['No solution', 'Sin solución']],
          answer: 3,
          why: ['Multiplying by (x − 4) gives x = 4 + 3(x − 4) = 3x − 8, so 2x = 8 and x = 4. Because x = 4 makes x − 4 = 0, it is extraneous: no solution.', 'Multiplicar por (x − 4) da x = 4 + 3(x − 4) = 3x − 8, así que 2x = 8 y x = 4. Como x = 4 hace x − 4 = 0, es extraña: sin solución.'],
        },
        {
          q: ['What is the valid solution to x/(x − 1) + 2/(x + 1) = 2/(x² − 1)?', '¿Cuál es la solución válida de x/(x − 1) + 2/(x + 1) = 2/(x² − 1)?'],
          choices: ['x = 1', 'x = −4', ['x = −4 and x = 1', 'x = −4 y x = 1'], ['No solution', 'Sin solución']],
          answer: 1,
          why: ['Multiply by (x − 1)(x + 1): x(x + 1) + 2(x − 1) = 2 gives x² + 3x − 4 = 0, or (x + 4)(x − 1) = 0. Since x = 1 is excluded, only x = −4 works.', 'Multiplica por (x − 1)(x + 1): x(x + 1) + 2(x − 1) = 2 da x² + 3x − 4 = 0, es decir (x + 4)(x − 1) = 0. Como x = 1 está excluido, solo x = −4 sirve.'],
        },
        {
          q: ['One printer finishes a job in 6 hours and a faster one in 3 hours. Together, 1/6 + 1/3 = 1/t. Find t.', 'Una impresora termina un trabajo en 6 horas y otra más rápida en 3 horas. Juntas, 1/6 + 1/3 = 1/t. Halla t.'],
          choices: ['4.5', '3', '2', '9'],
          answer: 2,
          why: ['1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 = 1/t, so t = 2 hours.', '1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 = 1/t, así que t = 2 horas.'],
        },
      ]),
    },
    {
      id: '14.3',
      unitId: 'u14',
      skill: 'radical-equations',
      minutes: 14,
      examples: EX143,
      figure: FIG143,
      title: L('Solving Radical Equations & Extraneous Roots', 'Resolver ecuaciones con radicales y raíces extrañas'),
      objective: L(
        'Isolate radicals, square both sides cleanly, and test every candidate in the original equation to catch extraneous roots.',
        'Aislar radicales, elevar ambos lados al cuadrado y probar cada candidato en la ecuación original para detectar raíces extrañas.',
      ),
      teach: [
        L(
          'A radical equation places the variable inside a root, such as √(2x + 5) − 3 = 2 or √(x + 6) = x. Because squaring undoes a square root — (√u)² = u for u ≥ 0 — the winning habit is always to isolate the radical FIRST, then square both whole sides. In √(2x + 5) − 3 = 2, add 3 first to reach √(2x + 5) = 5, then square both sides to get 2x + 5 = 25, giving 2x = 20 and x = 10.',
          'Una ecuación con radical coloca la variable dentro de una raíz, como √(2x + 5) − 3 = 2 o √(x + 6) = x. Como elevar al cuadrado deshace la raíz — (√u)² = u para u ≥ 0 — el hábito clave es aislar primero el radical y luego elevar ambos lados completos al cuadrado. En √(2x + 5) − 3 = 2, suma 3 primero para obtener √(2x + 5) = 5, luego eleva al cuadrado para tener 2x + 5 = 25, dando 2x = 20 y x = 10.',
        ),
        L(
          'Squaring both sides is a one-way move, not a reversible balance step. Notice that −3 = 3 is false, yet squaring turns it into (−3)² = 3², or 9 = 9, which is true! That is why squaring can invent extraneous (ghost) roots that satisfy the squared equation yet fail the original one. In √(x + 6) = x, squaring yields x + 6 = x², or (x − 3)(x + 2) = 0, giving x = 3 and x = −2. Plugging back in shows √(3 + 6) = 3 works, while √(−2 + 6) = 2 ≠ −2 fails.',
          'Elevar ambos lados al cuadrado es un paso en un solo sentido, no reversible. Nota que −3 = 3 es falso, pero al elevarlo queda (−3)² = 3², es decir 9 = 9, que es verdadero. Por eso elevar al cuadrado puede crear raíces extrañas (fantasma) que cumplen la ecuación elevada pero fallan en la original. En √(x + 6) = x, elevar da x + 6 = x², o (x − 3)(x + 2) = 0, con x = 3 y x = −2. Al comprobar, √(3 + 6) = 3 sirve, pero √(−2 + 6) = 2 ≠ −2 falla.',
        ),
        L(
          'Remember that the principal square root √ always outputs a nonnegative value (√u ≥ 0). That rule catches two favorite SAT Module 2 traps on sight. First, once isolated, an equation like √(x + 4) = −3 has no real solution immediately — do not waste time squaring it. Second, even a positive candidate can be extraneous when the other side is x − 4 (which is negative for x < 4), so always plug every candidate back into the original equation.',
          'Recuerda que la raíz cuadrada principal √ siempre entrega un valor no negativo (√u ≥ 0). Esa regla detecta al instante dos trampas clásicas del Módulo 2 del SAT. Primero, tras aislar, √(x + 4) = −3 no tiene solución real de inmediato: no pierdas tiempo elevando al cuadrado. Segundo, incluso una candidata positiva puede ser extraña si el otro lado es x − 4 (negativo para x < 4), así que prueba siempre cada candidata en la ecuación original.',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'ladder',
            title: L('Solve √(x + 6) = x and check both candidates', 'Resuelve √(x + 6) = x y comprueba ambas candidatas'),
            steps: [
              { parts: ['√(x + 6)', 'x'], op: '²', note: L('Radical is isolated → square both sides', 'Radical aislado → eleva ambos lados') },
              { parts: ['x + 6', 'x²'], op: '−x − 6', note: L('Collect onto one side', 'Reúne en un solo lado') },
              { parts: ['0', '(x − 3)(x + 2)'], op: 'split', note: L('Candidates: x = 3 or x = −2', 'Candidatas: x = 3 o x = −2') },
              { parts: ['x', '3'], badge: { tone: 'good', text: L('x = −2 rejected', 'x = −2 descartada') } },
            ],
            check: L('Original check: √(3 + 6) = 3', 'Comprobación original: √(3 + 6) = 3'),
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'compare',
            title: L('Original check for √(x + 6) = x', 'Comprobación original para √(x + 6) = x'),
            cols: [
              {
                heading: L('Test x = 3', 'Prueba x = 3'),
                tone: 'good',
                steps: [
                  { parts: ['√(3 + 6)', '3'] },
                  { parts: ['√9', '3'] },
                  { parts: ['3', '3'], badge: { tone: 'good', text: L('Valid solution', 'Solución válida') } },
                ],
                footer: L('Matches the principal root.', 'Coincide con la raíz principal.'),
              },
              {
                heading: L('Test x = −2', 'Prueba x = −2'),
                tone: 'bad',
                steps: [
                  { parts: ['√(−2 + 6)', '−2'] },
                  { parts: ['√4', '−2'] },
                  { parts: ['2', '−2'], rel: '≠', badge: { tone: 'bad', text: L('Extraneous · reject', 'Extraña · descarta') } },
                ],
                footer: L('Created by squaring.', 'Creada al elevar al cuadrado.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Isolate √ first', 'Aísla √ primero'), text: L('Move added or subtracted terms off the radical side before squaring to avoid cross terms.', 'Quita sumas o restas del lado del radical antes de elevar para evitar términos cruzados.') },
        { label: L('Principal root is ≥ 0', 'La raíz principal es ≥ 0'), text: L('If isolating leaves √(...) = negative, stop immediately — there is no real solution.', 'Si al aislar queda √(...) = negativo, detente de inmediato: no hay solución real.') },
        { label: L('Square binomials fully', 'Eleva binomios completos'), text: L('(x − 4)² = x² − 8x + 16; never drop the middle −8x term.', '(x − 4)² = x² − 8x + 16; nunca omitas el término medio −8x.') },
        { label: L('Always check in the original', 'Comprueba en la original'), text: L('Test every candidate in the starting equation; squaring can invent even positive extraneous roots.', 'Prueba toda candidata en la ecuación inicial; elevar al cuadrado crea incluso raíces extrañas positivas.') },
      ],
      watchOut: L(
        'Do not square √(x + 2) + 3 = 7 term by term to get (x + 2) + 9 = 49 (which gives the wrong x = 38). Isolate first: subtract 3 to get √(x + 2) = 4, then square both sides to get x + 2 = 16, so x = 14.',
        'No eleves √(x + 2) + 3 = 7 término a término para obtener (x + 2) + 9 = 49 (que da el erróneo x = 38). Aísla primero: resta 3 para tener √(x + 2) = 4, luego eleva al cuadrado para obtener x + 2 = 16, así que x = 14.',
      ),
      callout: L('Isolate the radical, square whole sides, and test every candidate back in the original equation.', 'Aísla el radical, eleva lados completos al cuadrado y prueba cada candidato en la ecuación original.'),
      interactive: {
        kind: 'steps',
        goal: L('Solve √(x + 2) + 4 = x and catch the extraneous positive root by tapping the right part at each step.', 'Resuelve √(x + 2) + 4 = x y detecta la raíz extraña positiva tocando la parte correcta en cada paso.'),
        hint: L('Subtract 4 to isolate √(x + 2) first, expand (x − 4)² fully, and check both roots in the original equation.', 'Resta 4 para aislar √(x + 2) primero, desarrolla (x − 4)² completo y prueba ambas raíces en la ecuación original.'),
        params: { example: GAME143 },
      },
      quiz: quiz('14.3', 'radical-equations', [
        {
          q: ['Find x if √(2x − 1) = 5.', 'Halla x si √(2x − 1) = 5.'],
          choices: ['x = 13', 'x = 3', 'x = 12', 'x = 26'],
          answer: 0,
          why: ['Square both sides: 2x − 1 = 25, so 2x = 26 and x = 13. Check: √(26 − 1) = √25 = 5.', 'Eleva ambos lados al cuadrado: 2x − 1 = 25, así que 2x = 26 y x = 13. Comprobación: √(26 − 1) = √25 = 5.'],
        },
        {
          q: ['Find x if √(x + 5) + 2 = 6.', 'Halla x si √(x + 5) + 2 = 6.'],
          choices: ['x = 27', 'x = −1', 'x = 11', 'x = 59'],
          answer: 2,
          why: ['Isolate the radical first: √(x + 5) = 4. Square both sides: x + 5 = 16, so x = 11. Check: √16 + 2 = 6.', 'Aísla primero el radical: √(x + 5) = 4. Eleva al cuadrado: x + 5 = 16, así que x = 11. Comprobación: √16 + 2 = 6.'],
        },
        {
          q: ['Solve √(3x + 4) + 5 = 2.', 'Resuelve √(3x + 4) + 5 = 2.'],
          choices: ['x = 5/3', ['No real solution', 'Sin solución real'], 'x = −1', 'x = 3'],
          answer: 1,
          why: ['Subtracting 5 gives √(3x + 4) = −3. A principal square root cannot be negative, so there is no real solution.', 'Restar 5 da √(3x + 4) = −3. Una raíz cuadrada principal no puede ser negativa, así que no hay solución real.'],
        },
        {
          q: ['What is the valid solution to √(x + 20) = x?', '¿Cuál es la solución válida de √(x + 20) = x?'],
          choices: ['x = −4', ['x = 5 and x = −4', 'x = 5 y x = −4'], ['No real solution', 'Sin solución real'], 'x = 5'],
          answer: 3,
          why: ['Squaring gives x + 20 = x², or (x − 5)(x + 4) = 0. Testing x = −4 gives √16 = 4 ≠ −4 (extraneous), while x = 5 gives √25 = 5.', 'Elevar da x + 20 = x², o (x − 5)(x + 4) = 0. Probar x = −4 da √16 = 4 ≠ −4 (extraña), mientras x = 5 da √25 = 5.'],
        },
        {
          q: ['What is the valid solution to √(2x − 1) + 2 = x?', '¿Cuál es la solución válida de √(2x − 1) + 2 = x?'],
          choices: ['x = 1', ['x = 5 and x = 1', 'x = 5 y x = 1'], 'x = 5', ['No real solution', 'Sin solución real']],
          answer: 2,
          why: ['Isolate: √(2x − 1) = x − 2. Square: 2x − 1 = x² − 4x + 4, giving (x − 5)(x − 1) = 0. Test x = 1: √1 + 2 = 3 ≠ 1 (extraneous); x = 5 gives √9 + 2 = 5.', 'Aísla: √(2x − 1) = x − 2. Eleva: 2x − 1 = x² − 4x + 4, dando (x − 5)(x − 1) = 0. Prueba x = 1: √1 + 2 = 3 ≠ 1 (extraña); x = 5 da √9 + 2 = 5.'],
        },
      ]),
    },
    {
      id: '14.4',
      unitId: 'u14',
      skill: 'rational-exponents',
      minutes: 14,
      examples: EX144,
      figure: FIG144,
      title: L('Fractional Exponents & Radical–Power Conversions', 'Exponentes fraccionarios y conversiones con radicales'),
      objective: L(
        'Convert between radicals and fractional exponents, evaluate fractional powers root-first, and simplify products using exponent laws.',
        'Convertir entre radicales y exponentes fraccionarios, evaluar potencias fraccionarias sacando primero la raíz y simplificar con leyes de exponentes.',
      ),
      teach: [
        L(
          'Exponent laws remain unbroken even when exponents are fractions. Because (a⁽¹ᐟ²⁾)² = a¹ = a, the value a⁽¹ᐟ²⁾ must be the nonnegative number whose square is a — namely a⁽¹ᐟ²⁾ = √a. By the same rule, a⁽¹ᐟⁿ⁾ = ⁿ√a for any integer n ≥ 2 (with a ≥ 0 when n is even). For a general fraction m/n, remember power over root: the numerator m is the exponent and the denominator n is the root index, so a⁽ᵐᐟⁿ⁾ = (ⁿ√a)ᵐ = ⁿ√(aᵐ).',
          'Las leyes de exponentes siguen intactas aunque los exponentes sean fracciones. Como (a⁽¹ᐟ²⁾)² = a¹ = a, el valor a⁽¹ᐟ²⁾ es el número no negativo cuyo cuadrado es a: es decir, a⁽¹ᐟ²⁾ = √a. Por la misma regla, a⁽¹ᐟⁿ⁾ = ⁿ√a para todo entero n ≥ 2 (con a ≥ 0 si n es par). Para una fracción general m/n, recuerda potencia sobre raíz: el numerador m es el exponente y el denominador n es el índice de la raíz, así que a⁽ᵐᐟⁿ⁾ = (ⁿ√a)ᵐ = ⁿ√(aᵐ).',
        ),
        L(
          'Although (ⁿ√a)ᵐ and ⁿ√(aᵐ) give identical results, always take the root FIRST when evaluating numbers! Compare both routes on 27⁽²ᐟ³⁾: taking the cube root first gives (³√27)² = 3² = 9 in seconds, whereas squaring first forces ³√(27²) = ³√729 = 9. Negative fractional exponents combine reciprocals with power-over-root: 16⁽⁻³ᐟ⁴⁾ = 1/16⁽³ᐟ⁴⁾ = 1/(⁴√16)³ = 1/2³ = 1/8.',
          'Aunque (ⁿ√a)ᵐ y ⁿ√(aᵐ) dan resultados idénticos, saca siempre la raíz PRIMERO al evaluar números. Compara ambas rutas en 27⁽²ᐟ³⁾: sacar la raíz cúbica primero da (³√27)² = 3² = 9 al instante, mientras que elevar primero obliga a calcular ³√(27²) = ³√729 = 9. Los exponentes fraccionarios negativos combinan recíprocos con potencia sobre raíz: 16⁽⁻³ᐟ⁴⁾ = 1/16⁽³ᐟ⁴⁾ = 1/(⁴√16)³ = 1/2³ = 1/8.',
        ),
        L(
          'Many hard SAT Module 2 questions multiply or divide radicals with different indices, such as √x · ³√x. In radical form they look stuck because the indices 2 and 3 do not match, yet rewriting them as fractional exponents unlocks every exponent law at once: √x · ³√x = x⁽¹ᐟ²⁾ · x⁽¹ᐟ³⁾. Add the fractions 1/2 + 1/3 = 3/6 + 2/6 = 5/6 to reach x⁽⁵ᐟ⁶⁾ = ⁶√(x⁵) cleanly.',
          'Muchas preguntas difíciles del Módulo 2 del SAT multiplican o dividen radicales con índices distintos, como √x · ³√x. En forma radical parecen trabados porque los índices 2 y 3 no coinciden, pero pasarlos a exponentes fraccionarios activa todas las leyes de exponentes: √x · ³√x = x⁽¹ᐟ²⁾ · x⁽¹ᐟ³⁾. Suma las fracciones 1/2 + 1/3 = 3/6 + 2/6 = 5/6 para llegar limpiamente a x⁽⁵ᐟ⁶⁾ = ⁶√(x⁵).',
        ),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'compare',
            title: L('Root-first vs. power-first on 8⁽²ᐟ³⁾', 'Raíz primero frente a potencia primero en 8⁽²ᐟ³⁾'),
            cols: [
              {
                heading: L('Root first: (³√8)²', 'Raíz primero: (³√8)²'),
                tone: 'good',
                steps: [
                  { parts: ['8⁽²ᐟ³⁾'] },
                  { parts: ['(³√8)²'] },
                  { parts: ['2²'] },
                  { parts: ['4'], badge: { tone: 'good', text: L('Small numbers', 'Números pequeños') } },
                ],
                footer: L('³√8 = 2, then 2² = 4.', '³√8 = 2, y luego 2² = 4.'),
              },
              {
                heading: L('Power first: ³√(8²)', 'Potencia primero: ³√(8²)'),
                tone: 'accent2',
                steps: [
                  { parts: ['8⁽²ᐟ³⁾'] },
                  { parts: ['³√(8²)'] },
                  { parts: ['³√64'] },
                  { parts: ['4'], badge: { tone: 'info', text: L('Same answer', 'Misma respuesta') } },
                ],
                footer: L('Works, but numbers grow faster.', 'Funciona, pero los números crecen más.'),
              },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'ladder',
            title: L('Simplifying √x · ³√x via rational exponents', 'Simplificar √x · ³√x con exponentes fraccionarios'),
            steps: [
              { parts: ['√x · ³√x'], op: 'rewrite', note: L('Convert each radical to a fractional power', 'Convierte cada radical a potencia fraccionaria') },
              { parts: ['x⁽¹ᐟ²⁾ · x⁽¹ᐟ³⁾'], op: '+ exp', note: L('Same base → add 1/2 + 1/3 = 5/6', 'Misma base → suma 1/2 + 1/3 = 5/6') },
              { parts: ['x⁽⁵ᐟ⁶⁾'], op: 'root', note: L('Numerator 5 = power, denominator 6 = root', 'Numerador 5 = potencia, denominador 6 = raíz') },
              { parts: ['⁶√(x⁵)'], badge: { tone: 'good', text: L('Simplified', 'Simplificado') } },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Power over root', 'Potencia sobre raíz'), text: L('In a⁽ᵐᐟⁿ⁾ = (ⁿ√a)ᵐ = ⁿ√(aᵐ), the numerator m is the power and the denominator n is the root index.', 'En a⁽ᵐᐟⁿ⁾ = (ⁿ√a)ᵐ = ⁿ√(aᵐ), el numerador m es la potencia y el denominador n es el índice de la raíz.') },
        { label: L('Take the root first', 'Saca primero la raíz'), text: L('For 27⁽²ᐟ³⁾, compute ³√27 = 3 first and then 3² = 9 so values stay tiny.', 'En 27⁽²ᐟ³⁾, calcula ³√27 = 3 primero y luego 3² = 9 para mantener valores pequeños.') },
        { label: L('Negative fractional powers', 'Potencias fraccionarias negativas'), text: L('Flip to a reciprocal first (a⁽⁻ᵐᐟⁿ⁾ = 1/a⁽ᵐᐟⁿ⁾); a negative exponent does not make a positive base negative.', 'Invierte al recíproco primero (a⁽⁻ᵐᐟⁿ⁾ = 1/a⁽ᵐᐟⁿ⁾); un exponente negativo no vuelve negativa una base positiva.') },
        { label: L('Convert mixed radicals', 'Convierte radicales mixtos'), text: L('Rewrite ⁿ√(xᵐ) as x⁽ᵐᐟⁿ⁾ whenever you multiply, divide, or nest different roots.', 'Reescribe ⁿ√(xᵐ) como x⁽ᵐᐟⁿ⁾ siempre que multipliques, dividas o anides raíces distintas.') },
      ],
      watchOut: L(
        'Do not swap numerator and denominator or multiply the base by the exponent. In 8⁽²ᐟ³⁾, the bottom 3 is the root (³√8 = 2) and the top 2 is the power (2² = 4) — whereas 8 × 2/3 = 16/3 wrongly treats the exponent as a factor.',
        'No intercambies numerador y denominador ni multipliques la base por el exponente. En 8⁽²ᐟ³⁾, el 3 inferior es la raíz (³√8 = 2) y el 2 superior es la potencia (2² = 4); en cambio, 8 × 2/3 = 16/3 trata por error el exponente como factor.',
      ),
      callout: L('In a fractional exponent, power sits on top and root sits underneath — take the root first.', 'En un exponente fraccionario, la potencia va arriba y la raíz abajo: saca primero la raíz.'),
      interactive: {
        kind: 'steps',
        goal: L('Evaluate 2 · 64⁽²ᐟ³⁾ − 5 root-first by tapping the part to compute next at each step.', 'Calcula 2 · 64⁽²ᐟ³⁾ − 5 sacando primero la raíz al tocar la parte correcta en cada paso.'),
        hint: L('Handle the fractional exponent 64⁽²ᐟ³⁾ before multiplying by 2 or subtracting 5: take ³√64 first.', 'Resuelve el exponente fraccionario 64⁽²ᐟ³⁾ antes de multiplicar por 2 o restar 5: saca ³√64 primero.'),
        params: { example: GAME144 },
      },
      quiz: quiz('14.4', 'rational-exponents', [
        {
          q: ['What is the value of 8⁽²ᐟ³⁾?', '¿Cuál es el valor de 8⁽²ᐟ³⁾?'],
          choices: ['16/3', '6', '16', '4'],
          answer: 3,
          why: ['Take the cube root first, then square: 8⁽²ᐟ³⁾ = (³√8)² = 2² = 4.', 'Saca primero la raíz cúbica y luego eleva al cuadrado: 8⁽²ᐟ³⁾ = (³√8)² = 2² = 4.'],
        },
        {
          q: ['What is the value of 81⁽³ᐟ⁴⁾?', '¿Cuál es el valor de 81⁽³ᐟ⁴⁾?'],
          choices: ['9', '27', '12', '243'],
          answer: 1,
          why: ['Since 3⁴ = 81, ⁴√81 = 3. Raising to the power 3 gives 3³ = 27.', 'Como 3⁴ = 81, ⁴√81 = 3. Elevar a la potencia 3 da 3³ = 27.'],
        },
        {
          q: ['What is the value of 32⁽⁻²ᐟ⁵⁾?', '¿Cuál es el valor de 32⁽⁻²ᐟ⁵⁾?'],
          choices: ['1/4', '−4', '4', '−1/4'],
          answer: 0,
          why: ['Flip for the negative exponent: 1/32⁽²ᐟ⁵⁾ = 1/(⁵√32)² = 1/2² = 1/4.', 'Invierte por el exponente negativo: 1/32⁽²ᐟ⁵⁾ = 1/(⁵√32)² = 1/2² = 1/4.'],
        },
        {
          q: ['Which expression is equivalent to ⁵√(x³) for x > 0?', '¿Qué expresión equivale a ⁵√(x³) para x > 0?'],
          choices: ['x⁽⁵ᐟ³⁾', 'x⁽¹ᐟ¹⁵⁾', 'x⁽³ᐟ⁵⁾', '3x⁽¹ᐟ⁵⁾'],
          answer: 2,
          why: ['Power over root places exponent 3 in the numerator and root index 5 in the denominator: x⁽³ᐟ⁵⁾.', 'Potencia sobre raíz coloca el exponente 3 en el numerador y el índice 5 en el denominador: x⁽³ᐟ⁵⁾.'],
        },
        {
          q: ['For x > 0, √x · ⁴√(x³) equals xᵏ. What is the value of k?', 'Para x > 0, √x · ⁴√(x³) equivale a xᵏ. ¿Cuál es el valor de k?'],
          choices: ['3/8', '5/4', '2/3', '7/4'],
          answer: 1,
          why: ['Rewrite as x⁽¹ᐟ²⁾ · x⁽³ᐟ⁴⁾ and add exponents: 1/2 + 3/4 = 2/4 + 3/4 = 5/4, so k = 5/4.', 'Reescribe como x⁽¹ᐟ²⁾ · x⁽³ᐟ⁴⁾ y suma exponentes: 1/2 + 3/4 = 2/4 + 3/4 = 5/4, así que k = 5/4.'],
        },
      ]),
    },
  ],
}

/* ---------- Practice Generators (P14) ---------- */

function rationalExprPractice(rand: Rand = Math.random): Question {
  const s = 'rational-expressions'
  if (int(rand, 0, 1) === 0) {
    const b = pickOf(rand, [1, 2, 3, 4])
    const r = nonZero(rand, -9, 9)
    let a = nonZero(rand, -9, 9)
    while (a === -r) a = nonZero(rand, -9, 9)
    const c = -b * r
    const expr = `(x${term(a)})/(${coef(b)}x${term(c)})`
    const denomEq = `${coef(b)}x${term(c)} = 0`
    const step = b === 1 ? `${denomEq} gives x = ${n(r)}` : `${denomEq} gives ${b}x = ${n(-c)}, so x = ${n(r)}`
    const stepEs = b === 1 ? `${denomEq} da x = ${n(r)}` : `${denomEq} da ${b}x = ${n(-c)}, así que x = ${n(r)}`
    return make(
      s,
      [`Find the excluded value of x for ${expr}.`, `Halla el valor excluido de x para ${expr}.`],
      `x = ${n(r)}`,
      [`Set the denominator to 0: ${step}.`, `Iguala el denominador a 0: ${stepEs}.`],
    )
  }
  const p = nonZero(rand, -7, 7)
  let q = nonZero(rand, -7, 7)
  while (q === p) q = nonZero(rand, -7, 7)
  let a = nonZero(rand, -6, 6), b = nonZero(rand, -6, 6)
  while (a + b === 0 || a * q + b * p === 0) { a = nonZero(rand, -6, 6); b = nonZero(rand, -6, 6) }
  const k = a + b, m = a * q + b * p
  const sign = b > 0 ? `+ ${b}` : `− ${-b}`
  const sum = `${n(a)}/(x${term(p)}) ${sign}/(x${term(q)})`
  const lcd = `(x${term(p)})(x${term(q)})`
  const askK = int(rand, 0, 1) === 0
  const sym = askK ? 'k' : 'm'
  const ans = askK ? k : m
  const numForm = askK ? `(kx${term(m)})/${lcd}` : `(${coef(k)}x + m)/${lcd}`
  return make(
    s,
    [
      `For x ≠ ${n(-p)} and x ≠ ${n(-q)}, ${sum} equals ${numForm}. Find ${sym}.`,
      `Para x ≠ ${n(-p)} y x ≠ ${n(-q)}, ${sum} equivale a ${numForm}. Halla ${sym}.`,
    ],
    n(ans),
    [
      `Combine over ${lcd}: numerator is ${n(a)}(x${term(q)}) ${sign}(x${term(p)}) = ${coef(k)}x${term(m)}, so ${sym} = ${n(ans)}.`,
      `Combina sobre ${lcd}: el numerador es ${n(a)}(x${term(q)}) ${sign}(x${term(p)}) = ${coef(k)}x${term(m)}, así que ${sym} = ${n(ans)}.`,
    ],
  )
}

function rationalEqPractice(rand: Rand = Math.random): Question {
  const s = 'rational-equations'
  if (int(rand, 0, 1) === 0) {
    let c = int(rand, 1, 6), d = int(rand, 2, 7)
    while (gcd(c, d) !== 1) { c = int(rand, 1, 6); d = int(rand, 2, 7) }
    const k = nonZero(rand, -4, 4)
    const a = c * k, dk = d * k
    let b = nonZero(rand, -8, 8)
    while (dk - b === 0) b = nonZero(rand, -8, 8)
    const x = dk - b
    const eq = `${n(a)}/(x${term(b)}) = ${c}/${d}`
    return make(
      s,
      [`Find x: ${eq}`, `Halla x: ${eq}`],
      `x = ${n(x)}`,
      [
        `Cross-multiply: ${n(a * d)} = ${c}(x${term(b)}), so x${term(b)} = ${n(dk)} and x = ${n(x)} (denominator ${n(dk)} ≠ 0).`,
        `Multiplica en cruz: ${n(a * d)} = ${c}(x${term(b)}), así que x${term(b)} = ${n(dk)} y x = ${n(x)} (denominador ${n(dk)} ≠ 0).`,
      ],
    )
  }
  const x = nonZero(rand, -6, 6)
  const c = nonZero(rand, -4, 4)
  const total = c * x
  let a = nonZero(rand, -9, 9)
  if (a === total) a = a === 1 ? -1 : 1
  const b = total - a
  const bStr = b > 0 ? `+ ${b}/x` : `− ${-b}/x`
  const eq = `${n(a)}/x ${bStr} = ${n(c)}`
  return make(
    s,
    [`Find x: ${eq}`, `Halla x: ${eq}`],
    `x = ${n(x)}`,
    [
      `Multiply by x (x ≠ 0): ${n(a)}${term(b)} = ${coef(c)}x, so ${n(total)} = ${coef(c)}x and x = ${n(x)}.`,
      `Multiplica por x (x ≠ 0): ${n(a)}${term(b)} = ${coef(c)}x, así que ${n(total)} = ${coef(c)}x y x = ${n(x)}.`,
    ],
  )
}

function radicalEqPractice(rand: Rand = Math.random): Question {
  const s = 'radical-equations'
  const r = int(rand, 2, 7)
  const a = int(rand, 1, 5)
  let x = int(rand, 1, 9)
  if (r * r - a * x === 0) x = x === 9 ? 8 : x + 1
  const b = r * r - a * x
  const c = nonZero(rand, -6, 6)
  const d = r + c
  const rad = `√(${coef(a)}x${term(b)})`
  const eq = `${rad}${term(c)} = ${n(d)}`
  const isolateEn = c > 0 ? `Subtract ${c}` : `Add ${-c}`
  const isolateEs = c > 0 ? `Resta ${c}` : `Suma ${-c}`
  return make(
    s,
    [`Find x: ${eq}`, `Halla x: ${eq}`],
    `x = ${n(x)}`,
    [
      `${isolateEn}: ${rad} = ${r}. Square both sides: ${coef(a)}x${term(b)} = ${r * r}, so ${coef(a)}x = ${n(a * x)} and x = ${n(x)}. Check: √${r * r}${term(c)} = ${n(d)}.`,
      `${isolateEs}: ${rad} = ${r}. Eleva al cuadrado: ${coef(a)}x${term(b)} = ${r * r}, así que ${coef(a)}x = ${n(a * x)} y x = ${n(x)}. Comprobación: √${r * r}${term(c)} = ${n(d)}.`,
    ],
  )
}

const CLEAN_POWERS: [number, number, number, number][] = [
  // [base, root, r, power] where r^root = base and result = r^power <= 125
  [4, 2, 2, 3], [9, 2, 3, 3], [16, 2, 4, 3], [25, 2, 5, 3],
  [8, 3, 2, 2], [8, 3, 2, 4], [27, 3, 3, 2], [27, 3, 3, 4],
  [64, 3, 4, 2], [125, 3, 5, 2], [16, 4, 2, 3], [81, 4, 3, 3],
  [32, 5, 2, 2], [32, 5, 2, 3], [32, 5, 2, 4],
  [8, 3, 2, 1], [27, 3, 3, 1], [64, 3, 4, 1], [125, 3, 5, 1],
  [16, 4, 2, 1], [81, 4, 3, 1], [32, 5, 2, 1],
]

function rationalExpPractice(rand: Rand = Math.random): Question {
  const s = 'rational-exponents'
  const mode = int(rand, 0, 2)
  if (mode === 0) {
    const [base, root, r, m] = pickOf(rand, CLEAN_POWERS)
    const val = r ** m
    const expr = `${base}${supFrac(m, root)}`
    const rt = rootSym(root, String(base))
    const step = m === 1 ? `${rt} = ${r}` : `(${rt})${supDigits(m)} = ${r}${supDigits(m)} = ${val}`
    return make(
      s,
      [`Compute ${expr}.`, `Calcula ${expr}.`],
      n(val),
      [`Take the root first: ${expr} = ${step}.`, `Saca primero la raíz: ${expr} = ${step}.`],
    )
  }
  if (mode === 1) {
    const [base, root, r, m] = pickOf(rand, CLEAN_POWERS.filter(([, , rr, mm]) => rr ** mm <= 64))
    const val = r ** m
    const expr = `${base}${supFrac(m, root)}`
    const rt = rootSym(root, String(base))
    if (int(rand, 0, 1) === 0) {
      const k = int(rand, 2, 5)
      const ans = k * val
      return make(
        s,
        [`Compute ${k} · ${expr}.`, `Calcula ${k} · ${expr}.`],
        n(ans),
        [
          `${expr} = (${rt})${supDigits(m)} = ${val}, so ${k} · ${val} = ${ans}.`,
          `${expr} = (${rt})${supDigits(m)} = ${val}, así que ${k} · ${val} = ${ans}.`,
        ],
      )
    }
    const c = nonZero(rand, -10, 12)
    const ans = val + c
    return make(
      s,
      [`Compute ${expr}${term(c)}.`, `Calcula ${expr}${term(c)}.`],
      n(ans),
      [
        `${expr} = (${rt})${supDigits(m)} = ${val}, and ${val}${term(c)} = ${n(ans)}.`,
        `${expr} = (${rt})${supDigits(m)} = ${val}, y ${val}${term(c)} = ${n(ans)}.`,
      ],
    )
  }
  const d = pickOf(rand, [2, 3, 4, 5, 6])
  const k = int(rand, 1, 4)
  let a = int(rand, 1, k * d - 1)
  while (gcd(a, d) !== 1 || gcd(k * d - a, d) !== 1) a = int(rand, 1, k * d - 1)
  const b = k * d - a
  const prod = `x${supFrac(a, d)} · x${supFrac(b, d)}`
  return make(
    s,
    [`For x > 0, ${prod} = xᵏ. Find k.`, `Para x > 0, ${prod} = xᵏ. Halla k.`],
    n(k),
    [
      `Multiply same bases by adding exponents: ${a}/${d} + ${b}/${d} = ${k * d}/${d} = ${k}, so k = ${k}.`,
      `Multiplica bases iguales sumando exponentes: ${a}/${d} + ${b}/${d} = ${k * d}/${d} = ${k}, así que k = ${k}.`,
    ],
  )
}

export const P14: Record<string, (rand?: Rand) => Question> = {
  'rational-expressions': rationalExprPractice,
  'rational-equations': rationalEqPractice,
  'radical-equations': radicalEqPractice,
  'rational-exponents': rationalExpPractice,
}

/* ---------- History Sidebar Notes (H14) ---------- */

export const H14: Record<string, HistoryNote> = {
  '14.1': note(
    ['Bruges & Leiden · 1548–1620', 'Brujas y Leiden · 1548–1620'],
    ['Simon Stevin and Treating Algebraic Fractions Like Numbers', 'Simon Stevin y cómo tratar fracciones algebraicas como números'],
    ['Simon Stevin', 'Simon Stevin'],
    [
      'Flemish engineer and mathematician Simon Stevin transformed everyday arithmetic in 1585 by championing decimal fractions, and in his treatise L’Arithmétique he took an equally bold step for algebra: treating polynomials and rational expressions just like ordinary numbers. He showed that factoring polynomials to reduce algebraic fractions follows the exact greatest-common-divisor logic Euclid proved for integers nearly two millennia earlier.',
      'El ingeniero y matemático flamenco Simon Stevin transformó la aritmética cotidiana en 1585 al impulsar las fracciones decimales, y en su tratado L’Arithmétique dio un paso igual de audaz en el álgebra: tratar polinomios y expresiones racionales igual que números comunes. Mostró que factorizar polinomios para simplificar fracciones algebraicas sigue la misma lógica del máximo común divisor que Euclides probó para enteros casi dos milenios antes.',
    ],
    ['Rational', 'Racional'],
    ['Latin ratio (“reckoning, proportion”), via rationalis — a ratio of two polynomials', 'Del latín ratio («cálculo, proporción»), vía rationalis: razón entre dos polinomios'],
    [
      'Stevin also built a wind-powered land yacht with sails that carried Prince Maurice and 26 guests along a Dutch beach faster than galloping horses!',
      '¡Stevin también construyó un carro de vela impulsado por el viento que llevó al príncipe Mauricio y a 26 invitados por una playa holandesa más rápido que caballos al galope!',
    ],
  ),
  '14.2': note(
    ['Cairo · c. 850–930 CE', 'El Cairo · c. 850–930 d. C.'],
    ['Abu Kamil’s Method for Clearing Unknown Denominators', 'El método de Abu Kamil para eliminar denominadores desconocidos'],
    ['Abu Kamil Shuja ibn Aslam', 'Abu Kamil Shuya ibn Aslam'],
    [
      'Working in Egypt a generation after al-Khwarizmi, mathematician Abu Kamil earned the title al-Hasib al-Misri (“the Egyptian Calculator”) by pushing algebra well beyond basic equations. His Kitab fi al-jabr wa’l-muqabala systematically solved problems where unknowns sat inside denominators, showing how multiplying every term by the shared unknown factor converts messy rational puzzles into clean quadratic equations.',
      'Trabajando en Egipto una generación después de al-Juarismi, el matemático Abu Kamil se ganó el apodo de al-Hasib al-Misri («el Calculador Egipcio») al llevar el álgebra más allá de las ecuaciones básicas. Su Kitab fi al-jabr wa’l-muqabala resolvió sistemáticamente problemas con incógnitas en denominadores, mostrando cómo multiplicar cada término por el factor común convierte acertijos racionales en ecuaciones cuadráticas limpias.',
    ],
    ['Extraneous', 'Extraña'],
    ['Latin extraneus (“external, foreign”), from extra (“outside”) — a candidate outside the domain', 'Del latín extraneus («externo, ajeno»), de extra («fuera»): una candidata fuera del dominio'],
    [
      'Fibonacci admired Abu Kamil’s fraction equations so deeply that he adapted more than 25 of Abu Kamil’s original problems directly into his landmark 1202 book Liber Abaci!',
      '¡Fibonacci admiraba tanto las ecuaciones con fracciones de Abu Kamil que adaptó más de 25 de sus problemas originales directamente en su célebre libro Liber Abaci de 1202!',
    ],
  ),
  '14.3': note(
    ['Bologna · 1526–1572', 'Bolonia · 1526–1572'],
    ['Bombelli and Why Squaring Can Invent Ghost Solutions', 'Bombelli y por qué elevar al cuadrado crea soluciones fantasma'],
    ['Rafael Bombelli', 'Rafael Bombelli'],
    [
      'Italian hydraulic engineer Rafael Bombelli spent the 1550s draining Tuscan marshes by day and untangling radical equations in his landmark textbook L’Algebra by night. While testing radical formulas from Cardano and Tartaglia, Bombelli demonstrated that raising both sides to a power can silently introduce phantom values that violate the original root sign—and he also wrote the earliest clear rules for square roots of negative numbers.',
      'El ingeniero hidráulico italiano Rafael Bombelli pasó la década de 1550 drenando pantanos toscanos de día y resolviendo ecuaciones con radicales en su obra L’Algebra de noche. Al comprobar las fórmulas de Cardano y Tartaglia, Bombelli demostró que elevar ambos lados a una potencia puede introducir valores fantasma que violan el signo de la raíz original, y escribió las primeras reglas claras para raíces de números negativos.',
    ],
    ['Radical', 'Radical'],
    ['Latin radix (“root”), via Late Latin radicalis — the root from which a power grows', 'Del latín radix («raíz»), vía latín tardío radicalis: la raíz de la que nace una potencia'],
    [
      'Bombelli wrote R.q. (from radice quadrata) for square root and R.c. for cube root, and half of his manuscript stayed undiscovered in a Bologna library until 1923!',
      '¡Bombelli escribía R.q. (de radice quadrata) para raíz cuadrada y R.c. para raíz cúbica, y la mitad de su manuscrito permaneció sin descubrir en una biblioteca de Bolonia hasta 1923!',
    ],
  ),
  '14.4': note(
    ['Paris · c. 1360 & Oxford · 1656', 'París · c. 1360 y Oxford · 1656'],
    ['How Wallis Turned Roots Into Fractional Powers', 'Cómo Wallis convirtió las raíces en potencias fraccionarias'],
    ['Nicole Oresme & John Wallis', 'Nicole Oresme y John Wallis'],
    [
      'Around 1360, French scholar Nicole Oresme conceived of “half-powers” and “two-thirds powers” to compare geometric ratios, three centuries before algebra had modern exponent notation. In 1656, Oxford mathematician John Wallis unified the idea in Arithmetica Infinitorum, defining fractional exponents like 1/2, 1/3, and 2/3 as exact roots so that roots and powers obey one seamless set of exponent laws.',
      'Hacia 1360, el erudito francés Nicole Oresme imaginó «medias potencias» y «potencias de dos tercios» para comparar razones geométricas, tres siglos antes de existir la notación moderna. En 1656, el matemático de Oxford John Wallis unificó la idea en Arithmetica Infinitorum, definiendo exponentes fraccionarios como 1/2, 1/3 y 2/3 como raíces exactas para que raíces y potencias sigan unas mismas leyes.',
    ],
    ['Exponent', 'Exponente'],
    ['Latin exponere (“to place out, set forth”), from ex- (“out”) + ponere (“to place”)', 'Del latín exponere («colocar fuera, exponer»), de ex- («fuera») + ponere («poner»)'],
    [
      'John Wallis also introduced the sideways figure-eight symbol ∞ for infinity in 1655—and decoded encrypted letters during the English Civil War!',
      '¡John Wallis también introdujo el símbolo ∞ para el infinito en 1655 y descifró cartas cifradas durante la Guerra Civil inglesa!',
    ],
  ),
}
