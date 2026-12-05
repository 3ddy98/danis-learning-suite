import { L, type Example, type Fn, type Lesson } from '../../../types'
import type { Part1Lesson } from './index'

/* Part 1 units 3–4 in the new format: worked examples, figure and game config, laid over the curriculum files by id
   (see index.ts). Lesson text, Learn step and quiz stay in the curriculum files. */

type Scene = NonNullable<Lesson['figure']>['scene']
type NL = Extract<Scene, { kind: 'numberline' }>
type Plane = Extract<Scene, { kind: 'plane' }>
type Bar = Extract<Scene, { kind: 'bar' }>
const line = (m: number, b: number): Fn => ({ type: 'line', m, b })
/** n equal blocks of one size: items in a budget bar. */
const blocks = (n: number, size: number): Bar['bars'][number]['parts'] => Array.from({ length: n }, () => ({ label: String(size), size, tone: 'accent' as const }))

/* ---------- 3.1 Graphing Inequalities: the boundary first, then the side ---------- */
const NL5: NL = { kind: 'numberline', min: -5, max: 5 }
const SPEED: NL = { kind: 'numberline', min: 30, max: 70, step: 5 }
const GRAPH_INEQ: Lesson['examples'] = [
  {
    title: L('Graph x ≥ −1', 'Grafica x ≥ −1'),
    start: 'x ≥ −1',
    scene: NL5,
    steps: [
      {
        op: 'graph', do: L('Mark −1 with a closed circle', 'Marca −1 con un círculo cerrado'), focus: '−1', math: 'x = −1',
        why: L('≥ means "greater than or equal to", so −1 itself is a solution: the circle is filled in.', '≥ significa «mayor o igual que», así que el propio −1 es solución: el círculo va relleno.'),
        scene: { ...NL5, points: [{ v: -1 }] },
        alts: [
          { do: L('Mark −1 with an open circle', 'Marca −1 con un círculo abierto'), why: L('An open circle leaves −1 out, but −1 ≥ −1 is true: the "or equal" part includes it.', 'Un círculo abierto deja fuera el −1, pero −1 ≥ −1 es verdadero: la parte «o igual» lo incluye.') },
          { do: L('Mark +1 with a closed circle', 'Marca +1 con un círculo cerrado'), why: L('The boundary in x ≥ −1 is negative: place the circle at −1, left of 0.', 'El límite en x ≥ −1 es negativo: coloca el círculo en −1, a la izquierda del 0.') },
        ],
      },
      {
        op: 'graph', do: L('Shade to the right of −1', 'Sombrea a la derecha de −1'), math: 'x ≥ −1',
        why: L('Greater numbers lie to the right. Test 0: 0 ≥ −1 is true, and 0 is on the right.', 'Los números mayores están a la derecha. Prueba 0: 0 ≥ −1 es verdadero, y 0 está a la derecha.'),
        scene: { ...NL5, points: [{ v: -1 }], shade: [{ from: -1 }] },
        alts: [
          { do: L('Shade to the left of −1', 'Sombrea a la izquierda de −1'), why: L('Test −2, a number on the left: −2 ≥ −1 is false, so the left side holds no solutions.', 'Prueba −2, un número de la izquierda: −2 ≥ −1 es falso, así que a la izquierda no hay soluciones.') },
          { do: L('Mark only −1 and do not shade', 'Marca solo −1 y no sombrees'), why: L('x ≥ −1 holds for every number greater than −1 too, not just −1 itself.', 'x ≥ −1 se cumple para todo número mayor que −1 también, no solo para el propio −1.') },
        ],
      },
    ],
    check: { math: '0 ≥ −1', why: L('Test 0, a shaded number: 0 ≥ −1 is true. Every number from −1 upward works.', 'Prueba 0, un número sombreado: 0 ≥ −1 es verdadero. Sirve todo número de −1 hacia arriba.') },
    answer: L('x ≥ −1', 'x ≥ −1'),
  },
  {
    title: L('Graph x ≤ −2', 'Grafica x ≤ −2'),
    start: 'x ≤ −2',
    scene: NL5,
    steps: [
      {
        op: 'graph', do: L('Mark −2 with a closed circle', 'Marca −2 con un círculo cerrado'), focus: '−2', math: 'x = −2',
        why: L('≤ means "less than or equal to", so the endpoint −2 belongs to the answer.', '≤ significa «menor o igual que», así que el extremo −2 pertenece a la respuesta.'),
        scene: { ...NL5, points: [{ v: -2 }] },
        alts: [
          { do: L('Mark −2 with an open circle', 'Marca −2 con un círculo abierto'), why: L('Open circles are for < and >. Here −2 ≤ −2 is true, so −2 is included.', 'Los círculos abiertos son para < y >. Aquí −2 ≤ −2 es verdadero, así que −2 está incluido.') },
          { do: L('Mark 2 with a closed circle', 'Marca 2 con un círculo cerrado'), why: L('The minus sign puts the boundary at −2, left of 0, not at 2.', 'El signo menos coloca el límite en −2, a la izquierda del 0, no en 2.') },
        ],
      },
      {
        op: 'graph', do: L('Shade to the left of −2', 'Sombrea a la izquierda de −2'), math: 'x ≤ −2',
        why: L('Smaller numbers lie to the left: −3, −2.5 and −10 are all less than −2.', 'Los números menores están a la izquierda: −3, −2.5 y −10 son todos menores que −2.'),
        scene: { ...NL5, points: [{ v: -2 }], shade: [{ to: -2 }] },
        alts: [
          { do: L('Shade toward 0, to the right', 'Sombrea hacia el 0, a la derecha'), why: L('Test 0: 0 ≤ −2 is false, so 0 is not a solution. Here the shading runs away from 0.', 'Prueba 0: 0 ≤ −2 es falso, así que 0 no es solución. Aquí el sombreado se aleja del 0.') },
          { do: L('Shade only between −2 and 0', 'Sombrea solo entre −2 y 0'), why: L('x ≤ −2 runs left without stopping, and numbers between −2 and 0 are greater than −2.', 'x ≤ −2 sigue hacia la izquierda sin parar, y los números entre −2 y 0 son mayores que −2.') },
        ],
      },
    ],
    check: { math: '−3 ≤ −2', why: L('Test −3, a shaded number: −3 lies left of −2, so −3 ≤ −2 is true.', 'Prueba −3, un número sombreado: −3 está a la izquierda de −2, así que −3 ≤ −2 es verdadero.') },
    answer: L('x ≤ −2', 'x ≤ −2'),
  },
  {
    title: L('Speed limit 50: which speeds s are legal?', 'Límite de velocidad 50: ¿qué velocidades s son legales?'),
    start: 's ? 50',
    scene: { ...SPEED, points: [{ v: 50, tone: 'accent2', label: L('limit', 'límite') }] },
    steps: [
      {
        op: 'rewrite', do: L('Translate "limit 50" as s ≤ 50', 'Traduce «límite 50» como s ≤ 50'), focus: '?', math: 's ≤ 50',
        why: L('A limit is a maximum, not an exact value: every legal speed is 50 or below, and 50 itself is allowed.', 'Un límite es un máximo, no un valor exacto: toda velocidad legal es 50 o menos, y el propio 50 está permitido.'),
        scene: { ...SPEED, points: [{ v: 50 }], shade: [{ to: 50 }] },
        alts: [
          { do: L('Write s < 50', 'Escribe s < 50'), why: L('< leaves 50 out, but driving exactly at the limit is legal. "At most" is ≤.', '< deja fuera el 50, pero ir justo al límite es legal. «Como máximo» es ≤.') },
          { do: L('Write s ≥ 50', 'Escribe s ≥ 50'), why: L('≥ means 50 or faster: that is a minimum, the opposite of a limit.', '≥ significa 50 o más rápido: eso es un mínimo, lo contrario de un límite.') },
        ],
      },
      {
        op: 'substitute', do: L('Test 55: put it in for s', 'Prueba 55: ponlo en lugar de s'), focus: 's', math: '55 > 50',
        why: L('55 ≤ 50 is false, because 55 is more than 50: 55 is not legal, and it sits outside the shading.', '55 ≤ 50 es falso, porque 55 es más que 50: 55 no es legal, y queda fuera del sombreado.'),
        scene: { ...SPEED, points: [{ v: 50 }, { v: 55, tone: 'bad', label: '55' }], shade: [{ to: 50 }] },
        alts: [
          { do: L('Call 55 legal: it is close to 50', 'Da 55 por legal: está cerca de 50'), why: L('Close does not count: the limit is a hard edge, and 55 ≤ 50 is false.', 'Estar cerca no cuenta: el límite es un borde fijo, y 55 ≤ 50 es falso.') },
          { do: L('Say 50 is not legal either', 'Di que 50 tampoco es legal'), why: L('≤ includes equality: 50 ≤ 50 is true, so driving at 50 is legal, whereas 55 is over the limit.', '≤ incluye la igualdad: 50 ≤ 50 es verdadero, así que ir a 50 es legal, mientras que 55 pasa el límite.') },
        ],
      },
    ],
    check: { math: '50 ≤ 50', why: L('Test the limit itself: 50 ≤ 50 is true, so 50 is legal, as the closed circle shows.', 'Prueba el propio límite: 50 ≤ 50 es verdadero, así que 50 es legal, como muestra el círculo cerrado.') },
    answer: L('s ≤ 50: 50 is legal, 55 is not', 's ≤ 50: 50 es legal, 55 no'),
  },
]
const GRAPH_INEQ_FIGURE: Lesson['figure'] = {
  scene: { kind: 'numberline', min: -2, max: 8, points: [{ v: 3, open: true, label: 'x > 3' }], shade: [{ from: 3 }] },
  caption: L('The open circle leaves 3 out, because 3 > 3 is false; the shading runs right through 3.01, 4 and 100. For ≤ or ≥ the circle is filled in.', 'El círculo abierto deja fuera el 3, porque 3 > 3 es falso; el sombreado sigue a la derecha por 3.01, 4 y 100. Con ≤ o ≥ el círculo va relleno.'),
}

/* ---------- 3.2 Solving Inequalities: the shading follows each move, and a negative divisor mirrors it ---------- */
const NL10: NL = { kind: 'numberline', min: -10, max: 10 }
const NL14: NL = { kind: 'numberline', min: -6, max: 14 }
const NLQ: NL = { kind: 'numberline', min: -2, max: 14 }
const SOLVE_INEQ: Lesson['examples'] = [
  {
    title: L('Solve −2x < 10', 'Resuelve −2x < 10'),
    start: '−2x < 10',
    scene: { ...NL10, points: [{ v: 10, open: true }], shade: [{ to: 10 }], label: L('Shaded: the values of −2x that make −2x < 10 true, everything below 10.', 'Sombreado: los valores de −2x que cumplen −2x < 10, todo lo que queda por debajo de 10.') },
    steps: [
      {
        op: 'both', do: L('Divide both sides by −2 and flip the sign', 'Divide ambos lados entre −2 e invierte el signo'), sym: '÷(−2)', focus: '−2x', math: '−2x/(−2) > 10/(−2)',
        why: L('Dividing by a negative mirrors the number line about 0: left and right swap, so < becomes >.', 'Dividir entre un negativo refleja la recta respecto al 0: izquierda y derecha se intercambian, así que < pasa a >.'),
        scene: { ...NL10, points: [{ v: -5, open: true }], shade: [{ from: -5 }], mirror: true, label: L('The line mirrors about 0: the shading swaps sides and now runs right of −5.', 'La recta se refleja respecto al 0: el sombreado cambia de lado y ahora va a la derecha de −5.') },
        alts: [
          { do: L('Divide both sides by −2 and keep <', 'Divide ambos lados entre −2 y deja <'), why: L('That gives x < −5, but test −6: −2(−6) = 12, and 12 < 10 is false. A negative divisor flips the sign.', 'Eso da x < −5, pero prueba −6: −2(−6) = 12, y 12 < 10 es falso. Un divisor negativo invierte el signo.') },
          { do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), why: L('That leaves −x < 5, not x: the minus belongs to the −2.', 'Eso deja −x < 5, no x: el signo menos pertenece al −2.') },
        ],
      },
      {
        op: 'evaluate', do: L('Simplify both sides', 'Simplifica ambos lados'), focus: '10/(−2)', math: 'x > −5',
        why: L('−2x ÷ (−2) = x, and a positive divided by a negative is negative: 10 ÷ (−2) = −5.', '−2x ÷ (−2) = x, y un positivo entre un negativo da negativo: 10 ÷ (−2) = −5.'),
        alts: [
          { do: L('Write x > 5', 'Escribe x > 5'), why: L('10 ÷ (−2) is negative: −5, not 5.', '10 ÷ (−2) es negativo: −5, no 5.') },
          { do: L('Flip the sign a second time: x < −5', 'Invierte el signo una segunda vez: x < −5'), why: L('The sign already flipped when dividing by −2. Simplifying 10/(−2) = −5 keeps >.', 'El signo ya se invirtió al dividir entre −2. Simplificar 10/(−2) = −5 mantiene >.') },
        ],
      },
    ],
    check: { math: '−2(0) < 10', why: L('Test 0, a number in x > −5, in the original: −2 × 0 = 0, and 0 < 10 is true.', 'Prueba 0, un número de x > −5, en la original: −2 × 0 = 0, y 0 < 10 es verdadero.') },
    answer: L('x > −5', 'x > −5'),
  },
  {
    title: L('Solve −3x ≥ 12', 'Resuelve −3x ≥ 12'),
    start: '−3x ≥ 12',
    scene: { ...NL14, points: [{ v: 12 }], shade: [{ from: 12 }], label: L('Shaded: the values of −3x that make −3x ≥ 12 true, 12 and above.', 'Sombreado: los valores de −3x que cumplen −3x ≥ 12, de 12 hacia arriba.') },
    steps: [
      {
        op: 'both', do: L('Divide both sides by −3 and flip the sign', 'Divide ambos lados entre −3 e invierte el signo'), sym: '÷(−3)', focus: '−3x', math: '−3x/(−3) ≤ 12/(−3)',
        why: L('x is multiplied by a negative, so dividing it away mirrors the line: ≥ turns into ≤.', 'x está multiplicada por un negativo, así que al dividir se refleja la recta: ≥ se convierte en ≤.'),
        scene: { ...NL14, points: [{ v: -4 }], shade: [{ to: -4 }], mirror: true, label: L('The line mirrors about 0: the shading now runs left from −4, and −4 stays included.', 'La recta se refleja respecto al 0: el sombreado ahora va a la izquierda de −4, y −4 sigue incluido.') },
        alts: [
          { do: L('Divide both sides by −3 and keep ≥', 'Divide ambos lados entre −3 y deja ≥'), why: L('That gives x ≥ −4, but test 0: −3(0) = 0, and 0 ≥ 12 is false. Dividing by a negative flips the sign.', 'Eso da x ≥ −4, pero prueba 0: −3(0) = 0, y 0 ≥ 12 es falso. Dividir entre un negativo invierte el signo.') },
          { do: L('Add 3 to both sides', 'Suma 3 en ambos lados'), why: L('−3x is −3 times x, not x − 3: adding 3 gives −3x + 3 ≥ 15, and x is still multiplied by −3.', '−3x es −3 por x, no x − 3: sumar 3 da −3x + 3 ≥ 15, y x sigue multiplicada por −3.') },
        ],
      },
      {
        op: 'evaluate', do: L('Simplify both sides', 'Simplifica ambos lados'), focus: '12/(−3)', math: 'x ≤ −4',
        why: L('−3x ÷ (−3) = x and 12 ÷ (−3) = −4.', '−3x ÷ (−3) = x y 12 ÷ (−3) = −4.'),
        alts: [
          { do: L('Write x ≤ 4', 'Escribe x ≤ 4'), why: L('12 ÷ (−3) is negative: −4, not 4.', '12 ÷ (−3) es negativo: −4, no 4.') },
          { do: L('Flip the sign back to ≥: x ≥ −4', 'Devuelve el signo a ≥: x ≥ −4'), why: L('Simplifying 12/(−3) = −4 does not divide by a negative again, so ≤ stays.', 'Simplificar 12/(−3) = −4 no divide otra vez entre un negativo, así que ≤ se queda.') },
        ],
      },
    ],
    check: { math: '−3(−5) ≥ 12', why: L('Test −5, a number in x ≤ −4, in the original: −3 × (−5) = 15, and 15 ≥ 12 is true.', 'Prueba −5, un número de x ≤ −4, en la original: −3 × (−5) = 15, y 15 ≥ 12 es verdadero.') },
    answer: L('x ≤ −4', 'x ≤ −4'),
  },
  {
    title: L('Solve x/4 − 1 > 2', 'Resuelve x/4 − 1 > 2'),
    start: 'x/4 − 1 > 2',
    scene: { ...NLQ, points: [{ v: 2, open: true }], shade: [{ from: 2 }], label: L('Shaded: the values of x/4 − 1 that are greater than 2.', 'Sombreado: los valores de x/4 − 1 mayores que 2.') },
    steps: [
      {
        op: 'both', do: L('Add 1 to both sides', 'Suma 1 en ambos lados'), sym: '+1', focus: '− 1', math: 'x/4 > 3',
        why: L('Undo the subtraction first. Adding slides every number the same way, so the sign stays.', 'Deshaz primero la resta. Sumar desplaza todos los números igual, así que el signo se queda.'),
        scene: { ...NLQ, points: [{ v: 3, open: true }], shade: [{ from: 3 }], hops: [{ from: 2, to: 3, label: '+1' }], label: L('Adding 1 slides the boundary from 2 to 3: the values of x/4 are greater than 3.', 'Sumar 1 desliza el límite de 2 a 3: los valores de x/4 son mayores que 3.') },
        alts: [
          { do: L('Multiply both sides by 4', 'Multiplica ambos lados por 4'), why: L('Allowed, but then the 1 is multiplied too: x − 4 > 8. Undo the − 1 first.', 'Se puede, pero entonces el 1 también se multiplica: x − 4 > 8. Deshaz primero el − 1.') },
          { do: L('Add 1 and flip the sign', 'Suma 1 e invierte el signo'), why: L('Adding never flips: only multiplying or dividing by a negative does.', 'Sumar nunca invierte el signo: solo multiplicar o dividir por un negativo.') },
        ],
      },
      {
        op: 'both', do: L('Multiply both sides by 4', 'Multiplica ambos lados por 4'), sym: '×4', focus: 'x/4', math: 'x > 12',
        why: L('x/4 is a quarter of x, and four quarters make x. 4 is positive, so the direction stays.', 'x/4 es un cuarto de x, y cuatro cuartos forman x. 4 es positivo, así que la dirección se mantiene.'),
        scene: { ...NLQ, points: [{ v: 12, open: true }], shade: [{ from: 12 }], hops: [{ from: 3, to: 12, label: '×4' }] },
        alts: [
          { do: L('Divide both sides by 4', 'Divide ambos lados entre 4'), why: L('x is already divided by 4; dividing again gives x/16 > 3/4. Undo ÷ with ×.', 'x ya está dividida entre 4; dividir otra vez da x/16 > 3/4. Deshaz ÷ con ×.') },
          { do: L('Multiply by 4 and flip the sign: x < 12', 'Multiplica por 4 e invierte el signo: x < 12'), why: L('4 is positive, so multiplying keeps the order of the number line and > stays.', '4 es positivo, así que multiplicar mantiene el orden de la recta y > se queda.') },
        ],
      },
    ],
    check: { math: '16/4 − 1 > 2', why: L('Test 16, a number in x > 12: 16 ÷ 4 − 1 = 3, and 3 > 2 is true.', 'Prueba 16, un número de x > 12: 16 ÷ 4 − 1 = 3, y 3 > 2 es verdadero.') },
    answer: L('x > 12', 'x > 12'),
  },
]
const SOLVE_INEQ_FIGURE: Lesson['figure'] = {
  scene: { kind: 'numberline', min: -8, max: 8, points: [{ v: -5, open: true, label: 'x > −5' }], shade: [{ from: -5 }], mirror: true },
  caption: L('−2x < 10 divided by −2 gives x > −5. Dividing by a negative mirrors the line about the dashed line at 0, so the shading swaps sides and < becomes >.', '−2x < 10 dividido entre −2 da x > −5. Dividir entre un negativo refleja la recta respecto a la línea discontinua en 0, así que el sombreado cambia de lado y < pasa a >.'),
}
/** The game: a step that never flips, then one that does. */
const SOLVE_GAME: Example = {
  title: L('Solve −3x + 4 ≥ 10', 'Resuelve −3x + 4 ≥ 10'),
  start: '−3x + 4 ≥ 10',
  steps: [
    {
      op: 'both', do: L('Subtract 4 from both sides', 'Resta 4 en ambos lados'), sym: '−4', focus: '+ 4', math: '−3x ≥ 6',
      why: L('Subtracting slides every number the same way, so the sign stays ≥.', 'Restar desplaza todos los números igual, así que el signo sigue siendo ≥.'),
      alts: [
        { do: L('Divide both sides by −3', 'Divide ambos lados entre −3'), why: L('Allowed, but it divides the 4 too and gives fractions: x − 4/3 ≤ −10/3. Undo the + 4 first.', 'Se puede, pero también divide el 4 y da fracciones: x − 4/3 ≤ −10/3. Deshaz primero el + 4.') },
        { do: L('Subtract 4 and flip the sign', 'Resta 4 e invierte el signo'), why: L('Subtracting never flips the sign, even when the line holds a negative.', 'Restar nunca invierte el signo, aunque la línea tenga un negativo.') },
      ],
    },
    {
      op: 'both', do: L('Divide both sides by −3', 'Divide ambos lados entre −3'), sym: '÷(−3)', focus: '−3x', math: 'x ≤ −2',
      why: L('Dividing by a negative mirrors the line about 0, so ≥ turns into ≤.', 'Dividir entre un negativo refleja la recta respecto al 0, así que ≥ se convierte en ≤.'),
      alts: [
        { do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), why: L('That leaves −x, not x: the minus is part of the −3.', 'Eso deja −x, no x: el signo menos es parte del −3.') },
        { do: L('Add 3 to both sides', 'Suma 3 en ambos lados'), why: L('−3x is −3 times x: dividing undoes it, not adding.', '−3x es −3 por x: lo deshace dividir, no sumar.') },
      ],
    },
  ],
  check: { math: '−3(−3) + 4 ≥ 10', why: L('Test −3, a shaded number, in the original: −3 × (−3) + 4 = 9 + 4 = 13, and 13 ≥ 10 is true.', 'Prueba −3, un número sombreado, en la original: −3 × (−3) + 4 = 9 + 4 = 13, y 13 ≥ 10 es verdadero.') },
  answer: L('x ≤ −2', 'x ≤ −2'),
}

/* ---------- 3.3 Compound Inequalities: every move hits all three parts ---------- */
const NLC: NL = { kind: 'numberline', min: -6, max: 8 }
const NLC2: NL = { kind: 'numberline', min: -6, max: 10 }
const GLUCOSE: NL = { kind: 'numberline', min: 60, max: 110, step: 5 }
const COMPOUND: Lesson['examples'] = [
  {
    title: L('Solve −1 ≤ 2x + 3 < 7', 'Resuelve −1 ≤ 2x + 3 < 7'),
    start: '−1 ≤ 2x + 3 < 7',
    scene: { ...NLC, points: [{ v: -1 }, { v: 7, open: true }], shade: [{ from: -1, to: 7 }], label: L('Shaded: the values of 2x + 3, from −1 (included) up to 7 (left out).', 'Sombreado: los valores de 2x + 3, desde −1 (incluido) hasta 7 (excluido).') },
    steps: [
      {
        op: 'both', do: L('Subtract 3 from all three parts', 'Resta 3 en las tres partes'), sym: '−3', focus: '+ 3', math: '−4 ≤ 2x < 4',
        why: L('Whatever you do to the middle, do to both ends, so the limits still fit: −1 − 3 = −4 and 7 − 3 = 4.', 'Lo que hagas al centro, hazlo en ambos extremos para que los límites sigan encajando: −1 − 3 = −4 y 7 − 3 = 4.'),
        scene: { ...NLC, points: [{ v: -4 }, { v: 4, open: true }], shade: [{ from: -4, to: 4 }], hops: [{ from: -1, to: -4, label: '−3' }, { from: 7, to: 4, label: '−3' }], label: L('Both ends slide 3 to the left: the values of 2x run from −4 up to 4.', 'Ambos extremos se deslizan 3 a la izquierda: los valores de 2x van de −4 a 4.') },
        alts: [
          { do: L('Subtract 3 from the middle and the right only', 'Resta 3 solo en el centro y la derecha'), why: L('Then −1 stays put and the lower limit no longer fits: every step must hit left, middle and right.', 'Entonces el −1 se queda igual y el límite inferior deja de encajar: cada paso debe aplicarse a izquierda, centro y derecha.') },
          { do: L('Divide all three parts by 2 first', 'Divide primero las tres partes entre 2'), why: L('Allowed, but it splits the 3 as well: −1/2 ≤ x + 3/2 < 7/2. Undo the + 3 first.', 'Se puede, pero también parte el 3: −1/2 ≤ x + 3/2 < 7/2. Deshaz primero el + 3.') },
        ],
      },
      {
        op: 'both', do: L('Divide all three parts by 2', 'Divide las tres partes entre 2'), sym: '÷2', focus: '2x', math: '−2 ≤ x < 2',
        why: L('2 is positive, so both signs stay: −4 ÷ 2 = −2 and 4 ÷ 2 = 2.', '2 es positivo, así que ambos signos se quedan: −4 ÷ 2 = −2 y 4 ÷ 2 = 2.'),
        scene: { ...NLC, points: [{ v: -2 }, { v: 2, open: true }], shade: [{ from: -2, to: 2 }], hops: [{ from: -4, to: -2, label: '÷2' }, { from: 4, to: 2, label: '÷2' }] },
        alts: [
          { do: L('Divide by 2 and flip both signs', 'Divide entre 2 e invierte ambos signos'), why: L('Flip only for a negative divisor. 2 is positive, so ≤ and < stay.', 'Solo se invierte con un divisor negativo. 2 es positivo, así que ≤ y < se quedan.') },
          { do: L('Divide only the middle by 2: −4 ≤ x < 4', 'Divide solo el centro entre 2: −4 ≤ x < 4'), why: L('Both endpoints must be divided by 2 too, or the interval stretches twice as wide as it should.', 'Ambos extremos también deben dividirse entre 2, o el intervalo queda el doble de ancho.') },
        ],
      },
    ],
    check: { math: '−1 ≤ 2(0) + 3 < 7', why: L('Test 0, a shaded number: 2 × 0 + 3 = 3, and −1 ≤ 3 < 7 holds at both ends.', 'Prueba 0, un número sombreado: 2 × 0 + 3 = 3, y −1 ≤ 3 < 7 se cumple en ambos extremos.') },
    answer: L('−2 ≤ x < 2', '−2 ≤ x < 2'),
  },
  {
    title: L('Solve 0 < x + 4 ≤ 9', 'Resuelve 0 < x + 4 ≤ 9'),
    start: '0 < x + 4 ≤ 9',
    scene: { ...NLC2, points: [{ v: 0, open: true }, { v: 9 }], shade: [{ from: 0, to: 9 }], label: L('Shaded: the values of x + 4, above 0 and up to 9.', 'Sombreado: los valores de x + 4, mayores que 0 y hasta 9.') },
    steps: [
      {
        op: 'both', do: L('Subtract 4 from all three parts', 'Resta 4 en las tres partes'), sym: '−4', focus: '+ 4', math: '−4 < x ≤ 5',
        why: L('One x sits in the middle. Taking 4 off it, and off both ends, keeps all three parts in step.', 'Una x está en el centro. Quitarle 4, y también a ambos extremos, mantiene las tres partes a la par.'),
        scene: { ...NLC2, points: [{ v: -4, open: true }, { v: 5 }], shade: [{ from: -4, to: 5 }], hops: [{ from: 0, to: -4, label: '−4' }, { from: 9, to: 5, label: '−4' }] },
        alts: [
          { do: L('Subtract 4 from the middle only', 'Resta 4 solo en el centro'), why: L('That gives 0 < x ≤ 9, a different interval: 9 would count, but 9 + 4 = 13 is more than 9.', 'Eso da 0 < x ≤ 9, otro intervalo: el 9 contaría, pero 9 + 4 = 13 es más que 9.') },
          { do: L('Add 4 to all three parts', 'Suma 4 en las tres partes'), why: L('That gives 4 < x + 8 ≤ 13: adding 4 makes + 4 bigger instead of undoing it.', 'Eso da 4 < x + 8 ≤ 13: sumar 4 agranda el + 4 en vez de deshacerlo.') },
        ],
      },
      {
        op: 'rewrite', do: L('Read it as two conditions that hold together', 'Léelo como dos condiciones que se cumplen a la vez'), focus: '−4 < x ≤ 5', math: 'x > −4, x ≤ 5',
        why: L('−4 < x ≤ 5 means x > −4 and x ≤ 5 at once. Each end has its own symbol: open at −4, closed at 5.', '−4 < x ≤ 5 significa x > −4 y x ≤ 5 a la vez. Cada extremo tiene su símbolo: abierto en −4, cerrado en 5.'),
        alts: [
          { do: L('Close the circle at −4 too', 'Cierra también el círculo en −4'), why: L('−4 < x is strict: −4 < −4 is false, so −4 is left out. Only the 5 end has ≤.', '−4 < x es estricta: −4 < −4 es falso, así que −4 queda fuera. Solo el extremo 5 lleva ≤.') },
          { do: L('Write x < −4 and x ≤ 5', 'Escribe x < −4 y x ≤ 5'), why: L('−4 < x means −4 is smaller than x, so x is greater than −4: x > −4, not x < −4.', '−4 < x significa que −4 es menor que x, así que x es mayor que −4: x > −4, no x < −4.') },
        ],
      },
    ],
    check: { math: '0 < 1 + 4 ≤ 9', why: L('Test 1, a shaded number: 1 + 4 = 5, and 0 < 5 ≤ 9 holds at both ends.', 'Prueba 1, un número sombreado: 1 + 4 = 5, y 0 < 5 ≤ 9 se cumple en ambos extremos.') },
    answer: L('−4 < x ≤ 5', '−4 < x ≤ 5'),
  },
  {
    title: L('A healthy range: is a fasting glucose of 105 inside 70 ≤ G ≤ 99?', 'Un rango saludable: ¿una glucosa en ayunas de 105 está dentro de 70 ≤ G ≤ 99?'),
    start: '70 ≤ G ≤ 99',
    scene: { ...GLUCOSE, points: [{ v: 70 }, { v: 99 }], shade: [{ from: 70, to: 99 }] },
    steps: [
      {
        op: 'rewrite', do: L('Split it into its two ends', 'Sepáralo en sus dos extremos'), focus: '70 ≤ G ≤ 99', math: 'G ≥ 70, G ≤ 99',
        why: L('70 ≤ G ≤ 99 means both at once: at least 70 and at most 99.', '70 ≤ G ≤ 99 significa ambas cosas a la vez: al menos 70 y como máximo 99.'),
        alts: [
          { do: L('Read it as G ≥ 70 or G ≤ 99', 'Léelo como G ≥ 70 o G ≤ 99'), why: L('With "or", every reading passes one end or the other, even 500. A range needs both ends at once.', 'Con «o», toda lectura cumple un extremo o el otro, incluso 500. Un rango necesita ambos extremos a la vez.') },
          { do: L('Write G ≤ 70 and G ≤ 99', 'Escribe G ≤ 70 y G ≤ 99'), why: L('70 ≤ G puts 70 on the low side of G, which reads as G ≥ 70, not G ≤ 70.', '70 ≤ G pone el 70 en el lado bajo de G, lo que se lee como G ≥ 70, no G ≤ 70.') },
        ],
      },
      {
        op: 'substitute', do: L('Test G = 105 at both ends', 'Prueba G = 105 en ambos extremos'), math: '105 ≥ 70, 105 > 99',
        why: L('105 passes the lower end but fails the upper one, because 105 ≤ 99 is false. Failing either end puts a value outside.', '105 cumple el extremo inferior pero no el superior, porque 105 ≤ 99 es falso. Fallar cualquiera de los extremos deja el valor fuera.'),
        scene: { ...GLUCOSE, points: [{ v: 70 }, { v: 99 }, { v: 105, tone: 'bad', label: '105' }], shade: [{ from: 70, to: 99 }] },
        alts: [
          { do: L('Test only the lower end: 105 ≥ 70, so it is normal', 'Prueba solo el extremo inferior: 105 ≥ 70, así que es normal'), why: L('Both ends must hold. 105 ≤ 99 is false, so 105 is outside the range.', 'Deben cumplirse ambos extremos. 105 ≤ 99 es falso, así que 105 queda fuera del rango.') },
          { do: L('Call 105 inside the range because it is near 99', 'Di que 105 está dentro del rango porque está cerca de 99'), why: L('99 is the strict top of 70 ≤ G ≤ 99, so any value above 99 fails G ≤ 99.', '99 es el tope exacto de 70 ≤ G ≤ 99, así que cualquier valor mayor que 99 no cumple G ≤ 99.') },
        ],
      },
    ],
    check: { math: '105 − 99 = 6', why: L('105 is 6 above the top of the range, outside the shading on the right.', '105 está 6 por encima del tope del rango, fuera del sombreado por la derecha.') },
    answer: L('105 is outside the range: it fails G ≤ 99.', '105 queda fuera del rango: no cumple G ≤ 99.'),
  },
]
const COMPOUND_FIGURE: Lesson['figure'] = {
  scene: { kind: 'numberline', min: -6, max: 6, points: [{ v: -2, label: '−2 ≤' }, { v: 2, open: true, label: '< 2' }], shade: [{ from: -2, to: 2 }] },
  caption: L('−2 ≤ x < 2: the closed circle keeps −2, the open circle leaves 2 out, and only the stretch between them is shaded, because x must pass both ends.', '−2 ≤ x < 2: el círculo cerrado conserva el −2, el abierto deja fuera el 2, y solo se sombrea el tramo entre ambos, porque x debe cumplir los dos extremos.'),
}

/* ---------- 3.4 Inequality Word Problems: the bar must not cross the line ---------- */
const BUDGET60 = { size: 60, label: L('budget $60', 'presupuesto $60') }
const CAP90 = { size: 90, label: L('at most $90', 'máximo $90') }
const GOAL500 = { size: 500, label: L('goal $500', 'meta $500') }
const WORD_INEQ: Lesson['examples'] = [
  {
    title: L('How many $12 items fit a $60 budget?', '¿Cuántos artículos de $12 caben en $60?'),
    start: '12x ? 60',
    scene: { kind: 'bar', bars: [{ parts: [{ label: '12x', size: 60, unknown: true }] }], limit: BUDGET60, label: L('x items at $12 each cost 12x, and that must not cross the $60 line.', 'x artículos de $12 cuestan 12x, y eso no debe pasar la línea de $60.') },
    steps: [
      {
        op: 'rewrite', do: L('Model the budget cap: 12x ≤ 60', 'Modela el límite del presupuesto: 12x ≤ 60'), focus: '?', math: '12x ≤ 60',
        why: L('Spending may reach $60 or stay below it, but never pass it: "at most" is ≤.', 'El gasto puede llegar a $60 o quedarse por debajo, pero nunca pasarlo: «como máximo» es ≤.'),
        alts: [
          { do: L('Write 12x ≥ 60', 'Escribe 12x ≥ 60'), why: L('≥ means $60 or more: that is a minimum, not a budget cap.', '≥ significa $60 o más: eso es un mínimo, no un tope de presupuesto.') },
          { do: L('Write 12x = 60', 'Escribe 12x = 60'), why: L('= allows only exactly $60. Spending less also fits the budget, so use ≤.', '= solo permite exactamente $60. Gastar menos también cabe en el presupuesto, así que usa ≤.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 12', 'Divide ambos lados entre 12'), sym: '÷12', focus: '12x', math: 'x ≤ 5',
        why: L('Dividing by a positive number keeps the direction: 60 ÷ 12 = 5.', 'Dividir entre un número positivo mantiene la dirección: 60 ÷ 12 = 5.'),
        scene: { kind: 'bar', bars: [{ parts: blocks(6, 12) }], limit: BUDGET60, label: L('Cut into $12 blocks: 5 fit under the $60 line, and a 6th would cross it.', 'En bloques de $12: caben 5 bajo la línea de $60, y un 6.º la cruzaría.') },
        alts: [
          { do: L('Subtract 12 from both sides', 'Resta 12 en ambos lados'), why: L('12x is 12 times x: dividing undoes it, not subtracting.', '12x es 12 por x: lo deshace dividir, no restar.') },
          { do: L('Divide by 12 and flip the sign', 'Divide entre 12 e invierte el signo'), why: L('Flip only for a negative divisor. 12 is positive, so ≤ stays.', 'Solo se invierte con un divisor negativo. 12 es positivo, así que ≤ se queda.') },
        ],
      },
    ],
    check: { math: '12(5) = 60 ≤ 60', why: L('5 items cost exactly $60, within the budget; a 6th would make $72. So at most 5 whole items.', '5 artículos cuestan justo $60, dentro del presupuesto; un 6.º haría $72. Así que como máximo 5 artículos enteros.') },
    answer: L('At most 5 items', 'Como máximo 5 artículos'),
  },
  {
    title: L('Tickets cost $15 each and you can spend at most $90. How many tickets?', 'Las entradas cuestan $15 cada una y puedes gastar como máximo $90. ¿Cuántas entradas?'),
    start: '15t ? 90',
    scene: { kind: 'bar', bars: [{ parts: [{ label: '15t', size: 90, unknown: true }] }], limit: CAP90, label: L('t tickets at $15 each cost 15t, and that must stay at or under $90.', 't entradas de $15 cuestan 15t, y eso debe quedarse en $90 o menos.') },
    steps: [
      {
        op: 'rewrite', do: L('Translate "at most $90": 15t ≤ 90', 'Traduce «como máximo $90»: 15t ≤ 90'), focus: '?', math: '15t ≤ 90',
        why: L('t is the number of tickets and 15t their cost. "At most" lets the cost reach 90 but never pass it.', 't es el número de entradas y 15t su costo. «Como máximo» deja que el costo llegue a 90 pero nunca lo pase.'),
        alts: [
          { do: L('Write 15t < 90', 'Escribe 15t < 90'), why: L('"At most" includes $90 itself: spending exactly $90 is allowed, so use ≤.', '«Como máximo» incluye los propios $90: gastar justo $90 está permitido, así que usa ≤.') },
          { do: L('Write 15t ≥ 90', 'Escribe 15t ≥ 90'), why: L('≥ means spending $90 or more. "At most $90" is a ceiling, so use ≤.', '≥ significa gastar $90 o más. «Como máximo $90» es un techo, así que usa ≤.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 15', 'Divide ambos lados entre 15'), sym: '÷15', focus: '15t', math: 't ≤ 6',
        why: L('15 is positive, so the sign stays: 90 ÷ 15 = 6.', '15 es positivo, así que el signo se queda: 90 ÷ 15 = 6.'),
        scene: { kind: 'bar', bars: [{ parts: blocks(7, 15) }], limit: CAP90, label: L('Six $15 blocks reach the $90 line exactly; a 7th would cross it.', 'Seis bloques de $15 llegan justo a la línea de $90; un 7.º la cruzaría.') },
        alts: [
          { do: L('Multiply both sides by 15', 'Multiplica ambos lados por 15'), why: L('That gives 225t ≤ 1350, further from t on its own. Undo × 15 with ÷ 15.', 'Eso da 225t ≤ 1350, más lejos de t sola. Deshaz × 15 con ÷ 15.') },
          { do: L('Subtract 15 from both sides', 'Resta 15 en ambos lados'), why: L('15t is 15 times t, not t + 15: subtracting 15 leaves 15t − 15 ≤ 75 instead of isolating t.', '15t es 15 por t, no t + 15: restar 15 deja 15t − 15 ≤ 75 en vez de despejar t.') },
        ],
      },
    ],
    check: { math: '15(6) = 90 ≤ 90', why: L('6 tickets cost exactly $90, so they fit; a 7th would make $105.', '6 entradas cuestan justo $90, así que caben; una 7.ª haría $105.') },
    answer: L('At most 6 tickets', 'Como máximo 6 entradas'),
  },
  {
    title: L('Save at least $500 by putting away $40 a week. How many weeks?', 'Ahorra al menos $500 guardando $40 a la semana. ¿Cuántas semanas?'),
    start: '40w ? 500',
    scene: { kind: 'bar', bars: [{ parts: [{ label: '40w', size: 500, unknown: true }] }], total: GOAL500, label: L('w weeks at $40 each save 40w, and that must reach the $500 goal.', 'w semanas de $40 ahorran 40w, y eso debe llegar a la meta de $500.') },
    steps: [
      {
        op: 'rewrite', do: L('Translate "at least $500": 40w ≥ 500', 'Traduce «al menos $500»: 40w ≥ 500'), focus: '?', math: '40w ≥ 500',
        why: L('"At least" points the other way: the savings must reach 500 or go past it.', '«Al menos» apunta al otro lado: el ahorro debe llegar a 500 o pasarlo.'),
        alts: [
          { do: L('Write 40w ≤ 500', 'Escribe 40w ≤ 500'), why: L('≤ is "at most": it caps the savings instead of reaching the goal.', '≤ es «como máximo»: pone un tope al ahorro en vez de alcanzar la meta.') },
          { do: L('Write 40w > 500', 'Escribe 40w > 500'), why: L('> leaves out saving exactly $500. "At least" includes the $500 goal itself, so use ≥.', '> deja fuera ahorrar exactamente $500. «Al menos» incluye la propia meta de $500, así que usa ≥.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 40', 'Divide ambos lados entre 40'), sym: '÷40', focus: '40w', math: 'w ≥ 12.5',
        why: L('40 is positive, so the sign stays: 500 ÷ 40 = 12.5.', '40 es positivo, así que el signo se queda: 500 ÷ 40 = 12.5.'),
        alts: [
          { do: L('Divide by 40 and flip the sign', 'Divide entre 40 e invierte el signo'), why: L('40 is positive, so there is no flip: the weeks must be 12.5 or more.', '40 es positivo, así que no se invierte: las semanas deben ser 12.5 o más.') },
          { do: L('Subtract 40 from both sides', 'Resta 40 en ambos lados'), why: L('40w is 40 times w: dividing by 40 counts how many $40 weeks reach $500.', '40w es 40 por w: dividir entre 40 cuenta cuántas semanas de $40 llegan a $500.') },
        ],
      },
      {
        op: 'rewrite', do: L('Round up to whole weeks', 'Redondea hacia arriba a semanas enteras'), focus: '12.5', math: 'w ≥ 13',
        why: L('Only whole weeks count, and 12 is less than 12.5. For a minimum, round up: the first whole number that works is 13.', 'Solo cuentan semanas enteras, y 12 es menos que 12.5. Para un mínimo, redondea hacia arriba: el primer entero que sirve es 13.'),
        scene: { kind: 'bar', bars: [{ label: L('12 weeks', '12 semanas'), parts: [{ label: '480', size: 480, tone: 'accent' }] }, { label: L('13 weeks', '13 semanas'), parts: [{ label: '520', size: 520, tone: 'accent' }] }], total: GOAL500, label: L('12 weeks save $480, short of the goal; 13 weeks save $520, past it.', '12 semanas ahorran $480, por debajo de la meta; 13 semanas ahorran $520, por encima.') },
        alts: [
          { do: L('Round down to 12 weeks', 'Redondea hacia abajo a 12 semanas'), why: L('12 weeks save only 40 × 12 = $480, short of $500. For a minimum, round up.', '12 semanas ahorran solo 40 × 12 = $480, menos de $500. Para un mínimo, redondea hacia arriba.') },
          { do: L('Leave the answer as 12.5 weeks', 'Deja la respuesta en 12.5 semanas'), why: L('You add $40 once each week, so only whole weeks count: after 12 weeks you have $480 and reach $500 at week 13.', 'Añades $40 una vez por semana, así que solo cuentan semanas enteras: tras 12 semanas tienes $480 y llegas a $500 en la semana 13.') },
        ],
      },
    ],
    check: { math: '40(13) = 520 ≥ 500', why: L('13 weeks save $520, which reaches the goal; 12 weeks would save only $480.', '13 semanas ahorran $520, que alcanza la meta; 12 semanas ahorrarían solo $480.') },
    answer: L('13 weeks', '13 semanas'),
  },
]
const WORD_INEQ_FIGURE: Lesson['figure'] = {
  scene: { kind: 'bar', bars: [{ label: '12x ≤ 60', parts: blocks(6, 12) }], limit: BUDGET60 },
  caption: L('Each $12 block is one item. Five blocks reach the $60 line exactly, and a sixth crosses it: x ≤ 5, so at most 5 items.', 'Cada bloque de $12 es un artículo. Cinco bloques llegan justo a la línea de $60, y un sexto la cruza: x ≤ 5, así que como máximo 5 artículos.'),
}

/* ---------- 4.1 The Coordinate Plane: along x first, then up or down y ---------- */
const GRID: Plane = { kind: 'plane', x: [-5, 5], y: [-5, 5] }
const COORD: Lesson['examples'] = [
  {
    title: L('Plot (−2, 4)', 'Ubica (−2, 4)'),
    start: 'x = −2, y = 4',
    scene: GRID,
    steps: [
      {
        op: 'graph', do: L('Walk along x: left 2', 'Avanza en x: 2 a la izquierda'), focus: 'x = −2', math: '(−2, 0)',
        why: L('Start at the origin, (0, 0). x comes first, and −2 is negative: 2 units left.', 'Empieza en el origen, (0, 0). x va primero, y −2 es negativo: 2 unidades a la izquierda.'),
        scene: { ...GRID, walk: { x: -2, y: 0 } },
        alts: [
          { do: L('Walk right 4 along x', 'Avanza 4 a la derecha en x'), why: L('That reads the pair backwards. The first number, −2, is x; using 4 for x heads for (4, −2), a different point.', 'Eso lee el par al revés. El primer número, −2, es x; usar 4 como x lleva a (4, −2), otro punto.') },
          { do: L('Walk right 2 along x', 'Avanza 2 a la derecha en x'), why: L('−2 is negative, and negative x goes left.', '−2 es negativo, y la x negativa va a la izquierda.') },
        ],
      },
      {
        op: 'graph', do: L('Then go up 4 and mark the point', 'Luego sube 4 y marca el punto'), math: '(−2, 4)',
        why: L('y = 4 is positive, so go up 4 from x = −2.', 'y = 4 es positivo, así que sube 4 desde x = −2.'),
        scene: { ...GRID, walk: { x: -2, y: 4 }, points: [{ x: -2, y: 4, label: '(−2, 4)' }] },
        alts: [
          { do: L('Go down 4', 'Baja 4'), why: L('4 is positive, and positive y goes up. Down 4 would land on (−2, −4).', '4 es positivo, y la y positiva sube. Bajar 4 llevaría a (−2, −4).') },
          { do: L('Go right 4 instead', 'Avanza 4 a la derecha en su lugar'), why: L('The second coordinate is y, which moves vertically. Going right 4 would land on (2, 0).', 'La segunda coordenada es y, que se mueve en vertical. Avanzar 4 a la derecha llevaría a (2, 0).') },
        ],
      },
    ],
    check: { math: '−2 < 0, 4 > 0', why: L('x is negative and y positive: left of the y-axis and above the x-axis, in quadrant II, the top-left. That is where the point sits.', 'x es negativa e y positiva: a la izquierda del eje y y por encima del eje x, en el cuadrante II, arriba a la izquierda. Ahí está el punto.') },
    answer: L('(−2, 4)', '(−2, 4)'),
  },
  {
    title: L('Plot (4, −3)', 'Ubica (4, −3)'),
    start: 'x = 4, y = −3',
    scene: GRID,
    steps: [
      {
        op: 'graph', do: L('Walk along x: right 4', 'Avanza en x: 4 a la derecha'), focus: 'x = 4', math: '(4, 0)',
        why: L('Every point starts from the origin, and x always goes first: positive 4 moves right.', 'Todo punto parte del origen, y x siempre va primero: 4 positivo mueve a la derecha.'),
        scene: { ...GRID, walk: { x: 4, y: 0 } },
        alts: [
          { do: L('Walk left 3 along x', 'Avanza 3 a la izquierda en x'), why: L('That uses the second number as x and heads for (−3, 4). In (4, −3) the first number, 4, is x.', 'Eso usa el segundo número como x y lleva a (−3, 4). En (4, −3) el primer número, 4, es x.') },
          { do: L('Walk left 4 along x', 'Avanza 4 a la izquierda en x'), why: L('4 is positive, and positive x moves right from the origin, not left.', '4 es positivo, y la x positiva avanza a la derecha desde el origen, no a la izquierda.') },
        ],
      },
      {
        op: 'graph', do: L('Then go down 3 and mark the point', 'Luego baja 3 y marca el punto'), math: '(4, −3)',
        why: L('Negative y moves down: 3 below the x-axis.', 'La y negativa mueve hacia abajo: 3 por debajo del eje x.'),
        scene: { ...GRID, walk: { x: 4, y: -3 }, points: [{ x: 4, y: -3, label: '(4, −3)' }] },
        alts: [
          { do: L('Go up 3', 'Sube 3'), why: L('−3 is negative, and negative y goes down. Up 3 would land on (4, 3).', '−3 es negativo, y la y negativa baja. Subir 3 llevaría a (4, 3).') },
          { do: L('Go left 3 along the x-axis', 'Avanza 3 a la izquierda por el eje x'), why: L('y = −3 is a vertical move, down 3 from (4, 0). Moving left stays on the x-axis at (1, 0).', 'y = −3 es un movimiento vertical, 3 hacia abajo desde (4, 0). Moverse a la izquierda sigue en el eje x en (1, 0).') },
        ],
      },
    ],
    check: { math: '4 > 0, −3 < 0', why: L('x is positive and y negative: right of the y-axis and below the x-axis, in quadrant IV, the bottom-right.', 'x es positiva e y negativa: a la derecha del eje y y por debajo del eje x, en el cuadrante IV, abajo a la derecha.') },
    answer: L('(4, −3)', '(4, −3)'),
  },
  {
    title: L('Read the point on the grid', 'Lee el punto de la cuadrícula'),
    start: '(x, y)',
    scene: { ...GRID, points: [{ x: -3, y: 1 }] },
    steps: [
      {
        op: 'graph', do: L('Read x: count left or right from the origin', 'Lee x: cuenta a la izquierda o a la derecha del origen'), focus: 'x', math: 'x = −3',
        why: L('The point is 3 units left of the y-axis, and left is negative.', 'El punto está 3 unidades a la izquierda del eje y, y la izquierda es negativa.'),
        scene: { ...GRID, points: [{ x: -3, y: 1 }], walk: { x: -3, y: 0 } },
        alts: [
          { do: L('Read x = 3', 'Lee x = 3'), why: L('The point is left of the y-axis, so its x is negative: −3.', 'El punto está a la izquierda del eje y, así que su x es negativa: −3.') },
          { do: L('Read x = 1', 'Lee x = 1'), why: L('1 is how far up the point is: that is y. x is the move left or right.', '1 es cuánto sube el punto: eso es y. x es el movimiento a izquierda o derecha.') },
        ],
      },
      {
        op: 'graph', do: L('Read y: count up or down', 'Lee y: cuenta hacia arriba o hacia abajo'), math: 'x = −3, y = 1',
        why: L('The point is 1 unit above the x-axis, and up is positive.', 'El punto está 1 unidad por encima del eje x, y arriba es positivo.'),
        scene: { ...GRID, points: [{ x: -3, y: 1 }], walk: { x: -3, y: 1 } },
        alts: [
          { do: L('Read y = −1', 'Lee y = −1'), why: L('The point is above the x-axis, so y is positive: 1.', 'El punto está por encima del eje x, así que y es positiva: 1.') },
          { do: L('Read y = −3', 'Lee y = −3'), why: L('−3 is how far left the point sits, which is x. Its height above the x-axis is y = 1.', '−3 es cuánto está a la izquierda el punto, que es x. Su altura sobre el eje x es y = 1.') },
        ],
      },
      {
        op: 'rewrite', do: L('Write the pair in order (x, y)', 'Escribe el par en orden (x, y)'), focus: 'x = −3, y = 1', math: '(−3, 1)',
        why: L('The order is part of the meaning: x first, then y.', 'El orden es parte del significado: primero x, luego y.'),
        scene: { ...GRID, points: [{ x: -3, y: 1, label: '(−3, 1)' }], walk: { x: -3, y: 1 } },
        alts: [
          { do: L('Write (1, −3)', 'Escribe (1, −3)'), why: L('(1, −3) is 1 right and 3 down, a point in quadrant IV. x comes first.', '(1, −3) está 1 a la derecha y 3 abajo, un punto del cuadrante IV. x va primero.') },
          { do: L('Write (3, 1)', 'Escribe (3, 1)'), why: L('Dropping the minus moves the point into quadrant I. Left of the y-axis keeps x = −3.', 'Quitar el signo menos mueve el punto al cuadrante I. A la izquierda del eje y se conserva x = −3.') },
        ],
      },
    ],
    check: { math: '−3 < 0, 1 > 0', why: L('x is negative and y positive: quadrant II, the top-left, which is where the point sits.', 'x es negativa e y positiva: cuadrante II, arriba a la izquierda, que es donde está el punto.') },
    answer: L('(−3, 1)', '(−3, 1)'),
  },
]
const COORD_FIGURE: Lesson['figure'] = {
  scene: { ...GRID, walk: { x: -2, y: 4 }, points: [{ x: -2, y: 4, label: '(−2, 4)' }] },
  caption: L('From the origin, walk along x first (left 2), then up y (up 4). (−2, 4) lands in quadrant II, the top-left.', 'Desde el origen, avanza primero en x (2 a la izquierda) y luego en y (sube 4). (−2, 4) cae en el cuadrante II, arriba a la izquierda.'),
}

/* ---------- 4.2 Slope: rise over run, drawn as a staircase ---------- */
const S1: Plane = { kind: 'plane', x: [-1, 5], y: [-1, 7] }
const S2: Plane = { kind: 'plane', x: [-1, 4], y: [-1, 8] }
const P = (x: number, y: number) => ({ x, y, label: `(${x}, ${y})`.replace(/-/g, '−'), tone: 'accent2' as const })
const SLOPE: Lesson['examples'] = [
  {
    title: L('Slope through (1, 2) and (3, 6)', 'Pendiente por (1, 2) y (3, 6)'),
    start: '(1, 2), (3, 6)',
    scene: { ...S1, points: [P(1, 2), P(3, 6)] },
    steps: [
      {
        op: 'substitute', do: L('Put both points into the slope formula', 'Sustituye ambos puntos en la fórmula de la pendiente'), math: 'm = (6 − 2)/(3 − 1)',
        why: L('m = (y₂ − y₁)/(x₂ − x₁): the change in y on top, the change in x below, both as point 2 minus point 1.', 'm = (y₂ − y₁)/(x₂ − x₁): el cambio en y arriba, el cambio en x abajo, ambos como punto 2 menos punto 1.'),
        alts: [
          { do: L('Put x on top: m = (3 − 1)/(6 − 2)', 'Pon x arriba: m = (3 − 1)/(6 − 2)'), why: L('That is run over rise, 1/2. Slope puts the change in y on top.', 'Eso es avance entre subida, 1/2. La pendiente pone arriba el cambio en y.') },
          { do: L('Mix the order: m = (6 − 2)/(1 − 3)', 'Mezcla el orden: m = (6 − 2)/(1 − 3)'), why: L('Top and bottom must subtract in the same order. Mixing them gives −2 instead of 2.', 'Arriba y abajo deben restar en el mismo orden. Mezclarlos da −2 en vez de 2.') },
        ],
      },
      {
        op: 'evaluate', do: L('Subtract top and bottom', 'Resta arriba y abajo'), focus: '(6 − 2)/(3 − 1)', math: 'm = 4/2',
        why: L('From (1, 2) to (3, 6) the line rises 4 while it runs 2.', 'De (1, 2) a (3, 6) la recta sube 4 mientras avanza 2.'),
        scene: { ...S1, points: [P(1, 2), P(3, 6)], stairs: { x: 1, y: 2, run: 2, rise: 4 } },
        alts: [
          { do: L('Stop at the rise: m = 4', 'Quédate con la subida: m = 4'), why: L('4 is only the rise. Slope divides it by the run, 2.', '4 es solo la subida. La pendiente la divide entre el avance, 2.') },
          { do: L('Add instead of subtracting: m = 8/4', 'Suma en lugar de restar: m = 8/4'), why: L('Slope measures change by subtracting coordinates: (6 − 2)/(3 − 1) = 4/2, not (6 + 2)/(3 + 1).', 'La pendiente mide el cambio restando coordenadas: (6 − 2)/(3 − 1) = 4/2, no (6 + 2)/(3 + 1).') },
        ],
      },
      {
        op: 'evaluate', do: L('Simplify the fraction', 'Simplifica la fracción'), focus: '4/2', math: 'm = 2',
        why: L('4/2 = 2: for every 1 step to the right, the line rises 2.', '4/2 = 2: por cada paso de 1 a la derecha, la recta sube 2.'),
        scene: { ...S1, fns: [{ f: line(2, 0), label: 'm = 2' }], points: [P(1, 2), P(3, 6)], stairs: { x: 1, y: 2, run: 1, rise: 2, count: 2 } },
        alts: [
          { do: L('Simplify 4/2 to 1/2', 'Simplifica 4/2 a 1/2'), why: L('4 ÷ 2 = 2. 1/2 would be 2 ÷ 4, run over rise.', '4 ÷ 2 = 2. 1/2 sería 2 ÷ 4, avance entre subida.') },
          { do: L('Multiply instead: 4 × 2 = 8', 'Multiplica en su lugar: 4 × 2 = 8'), why: L('A fraction bar means division, rise divided by run: 4 ÷ 2 = 2, not 4 × 2.', 'La barra de fracción significa división, subida entre avance: 4 ÷ 2 = 2, no 4 × 2.') },
        ],
      },
    ],
    check: { math: '2 + 2 × 2 = 6', why: L('From (1, 2), two steps of up 2 for each 1 to the right reach y = 6 at x = 3: the slope fits both points.', 'Desde (1, 2), dos pasos de subir 2 por cada 1 a la derecha llegan a y = 6 en x = 3: la pendiente encaja con ambos puntos.') },
    answer: L('m = 2', 'm = 2'),
  },
  {
    title: L('Slope through (0, 1) and (2, 7)', 'Pendiente por (0, 1) y (2, 7)'),
    start: '(0, 1), (2, 7)',
    scene: { ...S2, points: [P(0, 1), P(2, 7)] },
    steps: [
      {
        op: 'rewrite', do: L('Write the slope formula', 'Escribe la fórmula de la pendiente'), math: 'm = (y₂ − y₁)/(x₂ − x₁)',
        why: L('Rise over run, read off two points: the change in y over the change in x.', 'Subida entre avance, leída de dos puntos: el cambio en y entre el cambio en x.'),
        alts: [
          { do: L('Write m = (x₂ − x₁)/(y₂ − y₁)', 'Escribe m = (x₂ − x₁)/(y₂ − y₁)'), why: L('That is run over rise, upside down. The change in y goes on top.', 'Eso es avance entre subida, al revés. El cambio en y va arriba.') },
          { do: L('Write m = (y₂ + y₁)/(x₂ + x₁)', 'Escribe m = (y₂ + y₁)/(x₂ + x₁)'), why: L('Slope uses the change between points, so you subtract the coordinates rather than adding them.', 'La pendiente usa el cambio entre los puntos, así que restas las coordenadas en lugar de sumarlas.') },
        ],
      },
      {
        op: 'substitute', do: L('Substitute in the same order', 'Sustituye en el mismo orden'), focus: '(y₂ − y₁)/(x₂ − x₁)', math: 'm = (7 − 1)/(2 − 0)',
        why: L('(2, 7) is point 2 and (0, 1) is point 1, on top and below alike.', '(2, 7) es el punto 2 y (0, 1) el punto 1, igual arriba que abajo.'),
        alts: [
          { do: L('Write m = (7 − 1)/(0 − 2)', 'Escribe m = (7 − 1)/(0 − 2)'), why: L('Top and bottom must walk the same direction. Mixing them gives −3, a falling line, but this line rises.', 'Arriba y abajo deben ir en la misma dirección. Mezclarlos da −3, una recta que baja, pero esta recta sube.') },
          { do: L('Subtract x from y in each point: (7 − 2)/(1 − 0)', 'Resta x de y en cada punto: (7 − 2)/(1 − 0)'), why: L('Keep y-values together on top and x-values together below: (7 − 1)/(2 − 0).', 'Mantén los valores de y juntos arriba y los de x juntos abajo: (7 − 1)/(2 − 0).') },
        ],
      },
      {
        op: 'evaluate', do: L('Simplify', 'Simplifica'), focus: '(7 − 1)/(2 − 0)', math: 'm = 6/2 = 3',
        why: L('Up 6 over 2 across: each step to the right climbs 3.', 'Sube 6 en 2 de avance: cada paso a la derecha sube 3.'),
        scene: { ...S2, fns: [{ f: line(3, 1), label: 'm = 3' }], points: [P(0, 1), P(2, 7)], stairs: { x: 0, y: 1, run: 1, rise: 3, count: 2 } },
        alts: [
          { do: L('Stop at the rise: m = 6', 'Quédate con la subida: m = 6'), why: L('x moves 2, not 1, so divide the rise by the run: 6/2 = 3.', 'x avanza 2, no 1, así que divide la subida entre el avance: 6/2 = 3.') },
          { do: L('Invert the fraction: m = 2/6 = 1/3', 'Invierte la fracción: m = 2/6 = 1/3'), why: L('6 is the rise on top and 2 is the run below, so 6/2 = 3, not 1/3.', '6 es la subida arriba y 2 es el avance abajo, así que 6/2 = 3, no 1/3.') },
        ],
      },
    ],
    check: { math: '1 + 3 × 2 = 7', why: L('From (0, 1), two steps of up 3 for each 1 to the right reach (2, 7).', 'Desde (0, 1), dos pasos de subir 3 por cada 1 a la derecha llegan a (2, 7).') },
    answer: L('m = 3', 'm = 3'),
  },
  {
    title: L('A falling line: slope through (0, 6) and (3, 0)', 'Una recta que baja: pendiente por (0, 6) y (3, 0)'),
    start: '(0, 6), (3, 0)',
    scene: { ...S1, points: [P(0, 6), P(3, 0)] },
    steps: [
      {
        op: 'substitute', do: L('Put both points into the slope formula', 'Sustituye ambos puntos en la fórmula de la pendiente'), math: 'm = (0 − 6)/(3 − 0)',
        why: L('y shrinks from 6 to 0 while x grows from 0 to 3: point 2 minus point 1, top and bottom.', 'y baja de 6 a 0 mientras x crece de 0 a 3: punto 2 menos punto 1, arriba y abajo.'),
        alts: [
          { do: L('Drop the minus: m = (6 − 0)/(3 − 0)', 'Quita el menos: m = (6 − 0)/(3 − 0)'), why: L('That subtracts in opposite orders, 6 − 0 on top but 3 − 0 below. The line falls, so the rise is 0 − 6 = −6.', 'Eso resta en órdenes opuestos: 6 − 0 arriba pero 3 − 0 abajo. La recta baja, así que la subida es 0 − 6 = −6.') },
          { do: L('Put x on top: m = (3 − 0)/(0 − 6)', 'Pon x arriba: m = (3 − 0)/(0 − 6)'), why: L('That is run over rise, −1/2. Change in y goes on top and change in x below.', 'Eso es avance entre subida, −1/2. El cambio en y va arriba y el cambio en x abajo.') },
        ],
      },
      {
        op: 'evaluate', do: L('Simplify', 'Simplifica'), focus: '(0 − 6)/(3 − 0)', math: 'm = −6/3 = −2',
        why: L('A negative rise is a fall: down 2 for every 1 to the right.', 'Una subida negativa es una bajada: baja 2 por cada 1 a la derecha.'),
        scene: { ...S1, fns: [{ f: line(-2, 6), label: 'm = −2' }], points: [P(0, 6), P(3, 0)], stairs: { x: 0, y: 6, run: 1, rise: -2, count: 3 } },
        alts: [
          { do: L('Write m = −1/2', 'Escribe m = −1/2'), why: L('That is run over rise. −6 ÷ 3 = −2.', 'Eso es avance entre subida. −6 ÷ 3 = −2.') },
          { do: L('Write m = 2, dropping the negative sign', 'Escribe m = 2, quitando el signo negativo'), why: L('A negative divided by a positive is negative: −6/3 = −2, matching a falling line.', 'Un negativo entre un positivo es negativo: −6/3 = −2, como corresponde a una recta que baja.') },
        ],
      },
    ],
    check: { math: '6 − 2 × 3 = 0', why: L('From (0, 6), three steps of down 2 for each 1 to the right land on (3, 0).', 'Desde (0, 6), tres pasos de bajar 2 por cada 1 a la derecha llegan a (3, 0).') },
    answer: L('m = −2', 'm = −2'),
  },
]
const SLOPE_FIGURE: Lesson['figure'] = {
  scene: { ...S1, fns: [{ f: line(2, 0), label: 'm = 2' }], stairs: { x: 1, y: 2, run: 1, rise: 2, count: 2 }, points: [P(1, 2), P(3, 6)] },
  caption: L('Between (1, 2) and (3, 6) the line rises 4 while it runs 2. Each step of 1 to the right climbs 2, so m = 4/2 = 2.', 'Entre (1, 2) y (3, 6) la recta sube 4 mientras avanza 2. Cada paso de 1 a la derecha sube 2, así que m = 4/2 = 2.'),
}

/* ---------- 4.3 Slope-Intercept Form: every move drawn on the plane ---------- */
const SLOPE_INTERCEPT: Lesson['examples'] = [
  {
    title: L('Graph y = 2x + 1', 'Grafica y = 2x + 1'),
    start: 'y = 2x + 1',
    scene: { kind: 'plane', x: [-3, 5], y: [-2, 6] },
    steps: [
      {
        op: 'rewrite', do: L('Read the slope m and the intercept b', 'Lee la pendiente m y el intercepto b'), focus: '2x + 1', math: 'm = 2, b = 1',
        why: L('In y = mx + b, the number times x is the slope and the number added on is where the line crosses the y-axis.', 'En y = mx + b, el número que multiplica a x es la pendiente y el número que se suma es donde la recta cruza el eje y.'),
        alts: [
          { do: L('Read m = 1, b = 2', 'Lee m = 1, b = 2'), why: L('Swapped: the slope is the number multiplying x (2), and b is the number on its own (1).', 'Al revés: la pendiente es el número que multiplica a x (2), y b es el número solo (1).') },
          { do: L('Include x in the slope: m = 2x', 'Incluye x en la pendiente: m = 2x'), why: L('The slope m is just the number multiplying x, so m = 2 without the x.', 'La pendiente m es solo el número que multiplica a x, así que m = 2 sin la x.') },
        ],
      },
      {
        op: 'graph', do: L('Plot b on the y-axis', 'Ubica b en el eje y'), focus: 'b = 1', math: '(0, 1)',
        why: L('At x = 0 the line is at y = b, so it crosses the y-axis at (0, 1).', 'En x = 0 la recta está en y = b, así que cruza el eje y en (0, 1).'),
        scene: { kind: 'plane', x: [-3, 5], y: [-2, 6], points: [{ x: 0, y: 1, label: '(0, 1)', tone: 'accent2' }] },
        alts: [
          { do: L('Plot (1, 0)', 'Ubica (1, 0)'), why: L('b is a y-value: the point is 0 across and 1 up, on the y-axis.', 'b es un valor de y: el punto está 0 a la derecha y 1 arriba, sobre el eje y.') },
          { do: L('Plot (0, 2) using the slope as the start', 'Ubica (0, 2) usando la pendiente como inicio'), why: L('2 is the slope m, not the y-intercept. The line starts on the y-axis at b = 1, so at (0, 1).', '2 es la pendiente m, no el intercepto en y. La recta empieza en el eje y en b = 1, así que en (0, 1).') },
        ],
      },
      {
        op: 'graph', do: L('From b, go right 1 and up 2, twice', 'Desde b, avanza 1 a la derecha y sube 2, dos veces'), focus: '(0, 1)', math: '(0, 1) → (1, 3) → (2, 5)',
        why: L('A slope of 2 means a rise of 2 for every run of 1.', 'Una pendiente de 2 significa subir 2 por cada avance de 1.'),
        scene: { kind: 'plane', x: [-3, 5], y: [-2, 6], stairs: { x: 0, y: 1, run: 1, rise: 2, count: 2 },
          points: [{ x: 0, y: 1, tone: 'accent2' }, { x: 1, y: 3, tone: 'accent2' }, { x: 2, y: 5, label: '(2, 5)', tone: 'accent2' }] },
        alts: [
          { do: L('Go right 2 and up 1', 'Avanza 2 a la derecha y sube 1'), why: L('That is a slope of 1/2. Slope is rise over run: up 2 for each 1 across.', 'Esa es una pendiente de 1/2. La pendiente es subida entre avance: sube 2 por cada 1 a la derecha.') },
          { do: L('Step from the origin (0, 0) instead of (0, 1)', 'Avanza desde el origen (0, 0) en vez de (0, 1)'), why: L('The line crosses the y-axis at b = 1, so the slope steps must start at (0, 1), not (0, 0).', 'La recta cruza el eje y en b = 1, así que los pasos de la pendiente deben partir de (0, 1), no de (0, 0).') },
        ],
      },
      {
        op: 'graph', do: L('Draw the line through the points', 'Traza la recta por los puntos'), math: 'y = 2x + 1',
        why: L('Two points fix a line and the third confirms it. Extend it in both directions.', 'Dos puntos fijan una recta y el tercero lo confirma. Extiéndela en ambos sentidos.'),
        scene: { kind: 'plane', x: [-3, 5], y: [-2, 6], fns: [{ f: line(2, 1), label: 'y = 2x + 1' }], stairs: { x: 0, y: 1, run: 1, rise: 2, count: 2 },
          points: [{ x: 0, y: 1, tone: 'accent2' }, { x: 1, y: 3, tone: 'accent2' }, { x: 2, y: 5, tone: 'accent2' }] },
        alts: [
          { do: L('Join (0, 1) to (2, 5) and stop there', 'Une (0, 1) con (2, 5) y detente ahí'), why: L('y = 2x + 1 holds for every x, not only from 0 to 2: the line runs on past both points.', 'y = 2x + 1 se cumple para todo x, no solo de 0 a 2: la recta sigue más allá de ambos puntos.') },
          { do: L('Draw the line through the origin (0, 0) too', 'Traza la recta pasando también por el origen (0, 0)'), why: L('At x = 0, y = 2(0) + 1 = 1, so (0, 0) is not on the line.', 'En x = 0, y = 2(0) + 1 = 1, así que (0, 0) no está en la recta.') },
        ],
      },
    ],
    check: { math: '5 = 2(2) + 1', why: L('The point (2, 5) is on the line: put x = 2 into the equation and you get y = 5.', 'El punto (2, 5) está en la recta: pon x = 2 en la ecuación y obtienes y = 5.') },
    answer: L('y = 2x + 1 crosses the y-axis at (0, 1) and rises 2 for every 1 across.', 'y = 2x + 1 cruza el eje y en (0, 1) y sube 2 por cada 1 de avance.'),
  },
  {
    title: L('Graph y = −x + 4', 'Grafica y = −x + 4'),
    start: 'y = −x + 4',
    scene: { kind: 'plane', x: [-2, 6], y: [-2, 6] },
    steps: [
      {
        op: 'rewrite', do: L('Read the slope m and the intercept b', 'Lee la pendiente m y el intercepto b'), focus: '−x + 4', math: 'm = −1, b = 4',
        why: L('−x is −1 times x, so the slope is −1. The 4 is where the line crosses the y-axis.', '−x es −1 por x, así que la pendiente es −1. El 4 es donde la recta cruza el eje y.'),
        alts: [
          { do: L('Read m = 1, b = 4', 'Lee m = 1, b = 4'), why: L('The minus sign belongs to the slope: −x is −1 times x, so m = −1.', 'El signo menos pertenece a la pendiente: −x es −1 por x, así que m = −1.') },
          { do: L('Read m = 0, because no number is written before x', 'Lee m = 0, porque no hay ningún número escrito antes de x'), why: L('A lone −x has an unwritten coefficient of −1, not 0: 0x would make x disappear.', 'Una −x sola tiene un coeficiente implícito de −1, no 0: 0x haría desaparecer la x.') },
        ],
      },
      {
        op: 'graph', do: L('Plot b on the y-axis', 'Ubica b en el eje y'), focus: 'b = 4', math: '(0, 4)',
        why: L('The line crosses the y-axis at y = b, which is (0, 4).', 'La recta cruza el eje y en y = b, que es (0, 4).'),
        scene: { kind: 'plane', x: [-2, 6], y: [-2, 6], points: [{ x: 0, y: 4, label: '(0, 4)', tone: 'accent2' }] },
        alts: [
          { do: L('Plot (4, 0) on the x-axis', 'Ubica (4, 0) en el eje x'), why: L('b is where the line meets the y-axis, so the point is (0, 4): 0 across, 4 up.', 'b es donde la recta corta el eje y, así que el punto es (0, 4): 0 a la derecha, 4 arriba.') },
          { do: L('Plot (0, −1) on the y-axis', 'Ubica (0, −1) en el eje y'), why: L('−1 is the slope m. The y-intercept is b = 4, so the line starts at (0, 4).', '−1 es la pendiente m. El intercepto en y es b = 4, así que la recta empieza en (0, 4).') },
        ],
      },
      {
        op: 'graph', do: L('From b, go right 1 and down 1, twice', 'Desde b, avanza 1 a la derecha y baja 1, dos veces'), focus: '(0, 4)', math: '(0, 4) → (1, 3) → (2, 2)',
        why: L('A negative slope falls: each step to the right goes down 1.', 'Una pendiente negativa baja: cada paso a la derecha desciende 1.'),
        scene: { kind: 'plane', x: [-2, 6], y: [-2, 6], stairs: { x: 0, y: 4, run: 1, rise: -1, count: 2 },
          points: [{ x: 0, y: 4, tone: 'accent2' }, { x: 1, y: 3, tone: 'accent2' }, { x: 2, y: 2, label: '(2, 2)', tone: 'accent2' }] },
        alts: [
          { do: L('Go right 1 and up 1', 'Avanza 1 a la derecha y sube 1'), why: L('That would be a slope of +1. With m = −1 the line falls as you move right.', 'Esa sería una pendiente de +1. Con m = −1 la recta baja al avanzar a la derecha.') },
          { do: L('Go left 1 and down 1', 'Avanza 1 a la izquierda y baja 1'), why: L('Left 1 and down 1 is −1/(−1) = +1, a rising line. For m = −1, move right 1 and down 1.', '1 a la izquierda y 1 abajo es −1/(−1) = +1, una recta que sube. Para m = −1, avanza 1 a la derecha y baja 1.') },
        ],
      },
      {
        op: 'graph', do: L('Draw the line through the points', 'Traza la recta por los puntos'), math: 'y = −x + 4',
        why: L('The points line up; the line through them is the graph.', 'Los puntos quedan alineados; la recta que pasa por ellos es la gráfica.'),
        scene: { kind: 'plane', x: [-2, 6], y: [-2, 6], fns: [{ f: line(-1, 4), label: 'y = −x + 4' }], stairs: { x: 0, y: 4, run: 1, rise: -1, count: 2 },
          points: [{ x: 0, y: 4, tone: 'accent2' }, { x: 1, y: 3, tone: 'accent2' }, { x: 2, y: 2, tone: 'accent2' }] },
        alts: [
          { do: L('Join (0, 4) to (2, 2) and stop there', 'Une (0, 4) con (2, 2) y detente ahí'), why: L('The equation holds for every x, so the line goes on past both points in both directions.', 'La ecuación se cumple para todo x, así que la recta sigue más allá de ambos puntos en los dos sentidos.') },
          { do: L('Draw a horizontal line through y = 4', 'Traza una recta horizontal por y = 4'), why: L('A horizontal line has slope 0. Here m = −1, so the line slopes down through (1, 3) and (2, 2).', 'Una recta horizontal tiene pendiente 0. Aquí m = −1, así que la recta baja pasando por (1, 3) y (2, 2).') },
        ],
      },
    ],
    check: { math: '2 = −2 + 4', why: L('Put x = 2 into the equation: −2 + 4 = 2, so (2, 2) is on the line.', 'Pon x = 2 en la ecuación: −2 + 4 = 2, así que (2, 2) está en la recta.') },
    answer: L('y = −x + 4 crosses the y-axis at (0, 4) and falls 1 for every 1 across.', 'y = −x + 4 cruza el eje y en (0, 4) y baja 1 por cada 1 de avance.'),
  },
  {
    title: L('Read the equation of a line', 'Lee la ecuación de una recta'),
    start: 'y = mx + b',
    scene: { kind: 'plane', x: [-2, 6], y: [-4, 4], fns: [{ f: line(0.5, -2) }] },
    steps: [
      {
        op: 'graph', do: L('Find where the line crosses the y-axis', 'Halla dónde cruza la recta el eje y'), focus: 'b', math: 'b = −2',
        why: L('The line meets the y-axis at (0, −2), and that y-value is b.', 'La recta corta el eje y en (0, −2), y ese valor de y es b.'),
        scene: { kind: 'plane', x: [-2, 6], y: [-4, 4], fns: [{ f: line(0.5, -2) }], points: [{ x: 0, y: -2, label: '(0, −2)', tone: 'accent2' }] },
        alts: [
          { do: L('Read where it crosses the x-axis', 'Lee dónde cruza el eje x'), why: L('That point, (4, 0), is where y = 0. b is where the line meets the y-axis.', 'Ese punto, (4, 0), es donde y = 0. b es donde la recta corta el eje y.') },
          { do: L('Read b = 2, dropping the negative sign', 'Lee b = 2, quitando el signo negativo'), why: L('The line crosses the y-axis below the origin at (0, −2), so b = −2, not 2.', 'La recta cruza el eje y debajo del origen en (0, −2), así que b = −2, no 2.') },
        ],
      },
      {
        op: 'graph', do: L('From (0, −2), count rise over run', 'Desde (0, −2), cuenta subida entre avance'), focus: 'b = −2', math: 'm = 1/2, b = −2',
        why: L('From (0, −2), go right 2 and up 1 to land on the line again: a rise of 1 over a run of 2.', 'Desde (0, −2), avanza 2 a la derecha y sube 1 para volver a la recta: subida 1 entre avance 2.'),
        scene: { kind: 'plane', x: [-2, 6], y: [-4, 4], fns: [{ f: line(0.5, -2) }], stairs: { x: 0, y: -2, run: 2, rise: 1, count: 2 },
          points: [{ x: 0, y: -2, tone: 'accent2' }, { x: 2, y: -1, tone: 'accent2' }, { x: 4, y: 0, tone: 'accent2' }] },
        alts: [
          { do: L('Count run over rise: m = 2', 'Cuenta avance entre subida: m = 2'), why: L('Slope is rise over run, up over across: 1/2, not 2.', 'La pendiente es subida entre avance: 1/2, no 2.') },
          { do: L('Write a negative slope: m = −1/2', 'Escribe una pendiente negativa: m = −1/2'), why: L('The line rises as you move right, from (0, −2) to (2, −1), so the slope is positive: 1/2.', 'La recta sube al avanzar a la derecha, de (0, −2) a (2, −1), así que la pendiente es positiva: 1/2.') },
        ],
      },
      {
        op: 'substitute', do: L('Put m and b into y = mx + b', 'Pon m y b en y = mx + b'), focus: 'm = 1/2, b = −2', math: 'y = (1/2)x − 2',
        why: L('The slope multiplies x and b is added at the end; adding −2 is subtracting 2.', 'La pendiente multiplica a x y b se suma al final; sumar −2 es restar 2.'),
        scene: { kind: 'plane', x: [-2, 6], y: [-4, 4], fns: [{ f: line(0.5, -2), label: 'y = (1/2)x − 2' }], stairs: { x: 0, y: -2, run: 2, rise: 1, count: 2 },
          points: [{ x: 0, y: -2, tone: 'accent2' }, { x: 2, y: -1, tone: 'accent2' }, { x: 4, y: 0, tone: 'accent2' }] },
        alts: [
          { do: L('Write y = −2x + 1/2', 'Escribe y = −2x + 1/2'), why: L('Swapped: the slope, 1/2, multiplies x, and b = −2 is added at the end.', 'Al revés: la pendiente, 1/2, multiplica a x, y b = −2 se suma al final.') },
          { do: L('Write y = (1/2)x + 2', 'Escribe y = (1/2)x + 2'), why: L('The y-intercept is −2, below the x-axis, so the constant term is − 2, not + 2.', 'El intercepto en y es −2, por debajo del eje x, así que el término constante es − 2, no + 2.') },
        ],
      },
    ],
    check: { math: '0 = (1/2)(4) − 2', why: L('The line passes through (4, 0): half of 4 is 2, and 2 − 2 = 0.', 'La recta pasa por (4, 0): la mitad de 4 es 2, y 2 − 2 = 0.') },
    answer: L('y = (1/2)x − 2', 'y = (1/2)x − 2'),
  },
]
const SLOPE_INTERCEPT_FIGURE: Lesson['figure'] = {
  scene: { kind: 'plane', x: [-3, 5], y: [-2, 6], fns: [{ f: line(2, 1), label: 'y = 2x + 1' }], stairs: { x: 0, y: 1, run: 1, rise: 2, count: 2 },
    points: [{ x: 0, y: 1, label: 'b', tone: 'accent2' }] },
  caption: L('Start at b on the y-axis, then climb by the slope m each step.', 'Empieza en b sobre el eje y, luego sube según la pendiente m en cada paso.'),
}

/* ---------- 4.4 Writing Equations from Data: the rate from the table, the start at x = 0 ---------- */
const XY = ['x', 'y']
const PAY = [['0', '10'], ['1', '25'], ['2', '40']]
const FEES = [['0', '5'], ['1', '9'], ['2', '13']]
const FEE_HEAD = [L('orders x', 'pedidos x'), L('cost y ($)', 'costo y ($)')]
const TWO_PTS: Plane = { kind: 'plane', x: [-1, 5], y: [0, 16], yScale: 2 }
const EQ_DATA: Lesson['examples'] = [
  {
    title: L('Write the equation for the table (0, 10), (1, 25), (2, 40)', 'Escribe la ecuación de la tabla (0, 10), (1, 25), (2, 40)'),
    start: '(0, 10), (1, 25), (2, 40)',
    scene: { kind: 'table', head: XY, rows: PAY },
    steps: [
      {
        op: 'evaluate', do: L('Find the slope from two rows', 'Halla la pendiente con dos filas'), math: 'm = (25 − 10)/(1 − 0) = 15',
        why: L('y grows by the same 15 for each step of 1 in x, and a constant rate means a straight line.', 'y crece lo mismo, 15, por cada paso de 1 en x, y una tasa constante significa una recta.'),
        scene: { kind: 'table', head: XY, rows: PAY, focus: { col: 1 }, diffs: [{ label: L('change in y', 'cambio en y'), values: ['+15', '+15'] }] },
        alts: [
          { do: L('Read m = 10, the first y-value', 'Lee m = 10, el primer valor de y'), why: L('10 is the value at x = 0, the start: that is b. The slope is the change per step, 15.', '10 es el valor en x = 0, el inicio: eso es b. La pendiente es el cambio por paso, 15.') },
          { do: L('Read m = 25, the y at x = 1', 'Lee m = 25, la y en x = 1'), why: L('25 is a value, not a change. Slope is how much y grows per step: 25 − 10 = 15.', '25 es un valor, no un cambio. La pendiente es cuánto crece y por paso: 25 − 10 = 15.') },
        ],
      },
      {
        op: 'rewrite', do: L('Read b where x is 0', 'Lee b donde x vale 0'), math: 'm = 15, b = 10',
        why: L('b is the starting value: y when x = 0, in the first row.', 'b es el valor inicial: y cuando x = 0, en la primera fila.'),
        scene: { kind: 'table', head: XY, rows: PAY, focus: { row: 0 } },
        alts: [
          { do: L('Read b = 25, the y at x = 1', 'Lee b = 25, la y en x = 1'), why: L('b is the value at x = 0, which is 10. 25 comes one step later.', 'b es el valor en x = 0, que es 10. 25 llega un paso después.') },
          { do: L('Read b = 0, the first x-value', 'Lee b = 0, el primer valor de x'), why: L('b is the y-value when x = 0, not the x-value itself: at x = 0 the table gives y = 10.', 'b es el valor de y cuando x = 0, no el valor de x: en x = 0 la tabla da y = 10.') },
        ],
      },
      {
        op: 'substitute', do: L('Put m and b into y = mx + b', 'Pon m y b en y = mx + b'), focus: 'm = 15, b = 10', math: 'y = 15x + 10',
        why: L('The slope multiplies x, and the starting value is added on.', 'La pendiente multiplica a x, y el valor inicial se suma.'),
        scene: { kind: 'plane', x: [-1, 4], y: [0, 60], yScale: 10, fns: [{ f: line(15, 10), label: 'y = 15x + 10' }],
          points: [{ x: 0, y: 10, tone: 'accent2' }, { x: 1, y: 25, tone: 'accent2' }, { x: 2, y: 40, label: '(2, 40)', tone: 'accent2' }] },
        alts: [
          { do: L('Write y = 10x + 15', 'Escribe y = 10x + 15'), why: L('Swapped: 15 is the rate, so it multiplies x; 10 is the start, added on.', 'Al revés: 15 es la tasa, así que multiplica a x; 10 es el inicio, que se suma.') },
          { do: L('Write y = 15x, leaving out b', 'Escribe y = 15x, dejando fuera b'), why: L('Without + 10, x = 0 would give y = 0 instead of 10 from the table.', 'Sin + 10, x = 0 daría y = 0 en lugar del 10 de la tabla.') },
        ],
      },
    ],
    check: { math: '15(2) + 10 = 40', why: L('Check with the row (2, 40): 15 × 2 + 10 = 30 + 10 = 40.', 'Comprueba con la fila (2, 40): 15 × 2 + 10 = 30 + 10 = 40.') },
    answer: L('y = 15x + 10', 'y = 15x + 10'),
  },
  {
    title: L('A delivery fee: $5, then $9 for 1 order and $13 for 2', 'Una tarifa de entrega: $5, luego $9 por 1 pedido y $13 por 2'),
    start: '(0, 5), (1, 9), (2, 13)',
    scene: { kind: 'table', head: FEE_HEAD, rows: FEES },
    steps: [
      {
        op: 'evaluate', do: L('Find the jump per order', 'Halla el salto por pedido'), math: 'm = 9 − 5 = 4',
        why: L('Each extra order adds the same $4, so the rate is m = 4 per order.', 'Cada pedido más suma los mismos $4, así que la tasa es m = 4 por pedido.'),
        scene: { kind: 'table', head: FEE_HEAD, rows: FEES, focus: { col: 1 }, diffs: [{ label: L('jump', 'salto'), values: ['+4', '+4'] }] },
        alts: [
          { do: L('Read m = 5, the first cost', 'Lee m = 5, el primer costo'), why: L('$5 is the cost before any order: that is b. The rate is the jump per order.', '$5 es el costo antes de cualquier pedido: eso es b. La tasa es el salto por pedido.') },
          { do: L('Read m = 9, the cost for 1 order', 'Lee m = 9, el costo de 1 pedido'), why: L('$9 includes the $5 base fee plus 1 order. Subtract to find the per-order rate: 9 − 5 = 4.', '$9 incluye la tarifa base de $5 más 1 pedido. Resta para hallar la tasa por pedido: 9 − 5 = 4.') },
        ],
      },
      {
        op: 'rewrite', do: L('Read the base fee b at x = 0', 'Lee la tarifa base b en x = 0'), math: 'm = 4, b = 5',
        why: L('With no orders the cost is $5: the value before anything ships.', 'Sin pedidos el costo es $5: el valor antes de enviar nada.'),
        scene: { kind: 'table', head: FEE_HEAD, rows: FEES, focus: { row: 0 } },
        alts: [
          { do: L('Read b = 9, the cost for 1 order', 'Lee b = 9, el costo de 1 pedido'), why: L('b is the value at 0 orders, $5. $9 already includes one order.', 'b es el valor con 0 pedidos, $5. $9 ya incluye un pedido.') },
          { do: L('Read b = 4, the jump between rows', 'Lee b = 4, el salto entre filas'), why: L('4 is the slope m, the cost per order. The base fee b is the starting cost at x = 0, which is 5.', '4 es la pendiente m, el costo por pedido. La tarifa base b es el costo inicial en x = 0, que es 5.') },
        ],
      },
      {
        op: 'substitute', do: L('Put m and b into y = mx + b', 'Pon m y b en y = mx + b'), focus: 'm = 4, b = 5', math: 'y = 4x + 5',
        why: L('$4 per order times x orders, plus the $5 base fee.', '$4 por pedido por x pedidos, más la tarifa base de $5.'),
        scene: { kind: 'plane', x: [-1, 4], y: [0, 20], yScale: 2, fns: [{ f: line(4, 5), label: 'y = 4x + 5' }],
          points: [{ x: 0, y: 5, tone: 'accent2' }, { x: 1, y: 9, tone: 'accent2' }, { x: 2, y: 13, label: '(2, 13)', tone: 'accent2' }] },
        alts: [
          { do: L('Write y = 4x', 'Escribe y = 4x'), why: L('That leaves out the $5 base fee: 0 orders would cost $0, not $5.', 'Eso deja fuera la tarifa base de $5: 0 pedidos costarían $0, no $5.') },
          { do: L('Write y = 5x + 4', 'Escribe y = 5x + 4'), why: L('Swapped: $4 multiplies each order x, while the $5 base fee is added once.', 'Al revés: $4 multiplica cada pedido x, mientras que la tarifa base de $5 se suma una vez.') },
        ],
      },
    ],
    check: { math: '4(2) + 5 = 13', why: L('2 orders: 4 × 2 + 5 = 8 + 5 = 13, the last row of the table.', '2 pedidos: 4 × 2 + 5 = 8 + 5 = 13, la última fila de la tabla.') },
    answer: L('y = 4x + 5', 'y = 4x + 5'),
  },
  {
    title: L('Only two points: (1, 7) and (3, 13)', 'Solo dos puntos: (1, 7) y (3, 13)'),
    start: '(1, 7), (3, 13)',
    scene: { ...TWO_PTS, points: [P(1, 7), P(3, 13)] },
    steps: [
      {
        op: 'evaluate', do: L('Find the slope first', 'Halla primero la pendiente'), math: 'm = (13 − 7)/(3 − 1) = 3',
        why: L('Slope needs only the two points: up 6 while x moves 2, so 6/2 = 3.', 'La pendiente solo necesita los dos puntos: sube 6 mientras x avanza 2, así que 6/2 = 3.'),
        scene: { ...TWO_PTS, points: [P(1, 7), P(3, 13)], stairs: { x: 1, y: 7, run: 1, rise: 3, count: 2 } },
        alts: [
          { do: L('Use m = 13 − 7 = 6', 'Usa m = 13 − 7 = 6'), why: L('x jumps by 2 here, not 1: divide the change in y by the change in x, 6/2 = 3.', 'Aquí x salta 2, no 1: divide el cambio en y entre el cambio en x, 6/2 = 3.') },
          { do: L('Put x on top: m = (3 − 1)/(13 − 7)', 'Pon x arriba: m = (3 − 1)/(13 − 7)'), why: L('That is run over rise, 1/3. Slope puts the change in y on top: (13 − 7)/(3 − 1) = 3.', 'Eso es avance entre subida, 1/3. La pendiente pone arriba el cambio en y: (13 − 7)/(3 − 1) = 3.') },
        ],
      },
      {
        op: 'substitute', do: L('Put m and the point (1, 7) into y = mx + b', 'Pon m y el punto (1, 7) en y = mx + b'), math: '7 = 3(1) + b',
        why: L('Neither point has x = 0, so feed one known point into y = mx + b and solve for b.', 'Ningún punto tiene x = 0, así que mete un punto conocido en y = mx + b y despeja b.'),
        alts: [
          { do: L('Take b = 7, the first y-value', 'Toma b = 7, el primer valor de y'), why: L('7 is y at x = 1, not at x = 0. Substitute the point and solve for b.', '7 es la y en x = 1, no en x = 0. Sustituye el punto y despeja b.') },
          { do: L('Swap x and y: 1 = 3(7) + b', 'Intercambia x e y: 1 = 3(7) + b'), why: L('In (1, 7), x is 1 and y is 7, so 7 goes on the y-side and 1 goes in for x.', 'En (1, 7), x es 1 e y es 7, así que 7 va en el lado de y y 1 va en lugar de x.') },
        ],
      },
      {
        op: 'both', do: L('Subtract 3 from both sides', 'Resta 3 en ambos lados'), sym: '−3', focus: '3(1)', math: '4 = b',
        why: L('3(1) = 3 is added to b, so taking 3 off both sides leaves b alone: 7 − 3 = 4.', '3(1) = 3 se suma a b, así que quitar 3 en ambos lados deja b sola: 7 − 3 = 4.'),
        alts: [
          { do: L('Add 3 to both sides', 'Suma 3 en ambos lados'), why: L('3 is added to b, so undo it by subtracting. Adding gives 10 = 6 + b.', '3 se suma a b, así que se deshace restando. Sumar da 10 = 6 + b.') },
          { do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), why: L('3 is added to b, not multiplying b: undo + 3 with − 3 to get b = 4.', '3 se suma a b, no multiplica a b: deshaz + 3 con − 3 para obtener b = 4.') },
        ],
      },
      {
        op: 'substitute', do: L('Put m and b into y = mx + b', 'Pon m y b en y = mx + b'), math: 'y = 3x + 4',
        why: L('m = 3 and b = 4 drop into their places.', 'm = 3 y b = 4 caen en su lugar.'),
        scene: { ...TWO_PTS, fns: [{ f: line(3, 4), label: 'y = 3x + 4' }], points: [P(1, 7), P(3, 13), { x: 0, y: 4, label: 'b = 4', tone: 'accent' }] },
        alts: [
          { do: L('Write y = 4x + 3', 'Escribe y = 4x + 3'), why: L('Swapped: the slope, 3, multiplies x, and b = 4 is added.', 'Al revés: la pendiente, 3, multiplica a x, y b = 4 se suma.') },
          { do: L('Write y = 3x + 7', 'Escribe y = 3x + 7'), why: L('7 is the y-value at x = 1, not the y-intercept. Solving gave b = 4.', '7 es el valor de y en x = 1, no el intercepto en y. Al despejar se obtuvo b = 4.') },
        ],
      },
    ],
    check: { math: '3(3) + 4 = 13', why: L('Verify with the second point (3, 13): 3 × 3 + 4 = 9 + 4 = 13.', 'Verifica con el segundo punto (3, 13): 3 × 3 + 4 = 9 + 4 = 13.') },
    answer: L('y = 3x + 4', 'y = 3x + 4'),
  },
]
const EQ_DATA_FIGURE: Lesson['figure'] = {
  scene: { kind: 'table', head: XY, rows: [...PAY, ['3', '55']], focus: { row: 0 }, diffs: [{ label: L('change in y', 'cambio en y'), values: ['+15', '+15', '+15'] }] },
  caption: L('Each step of 1 in x adds the same 15 to y, so m = 15; the row x = 0 holds the starting value b = 10. Together: y = 15x + 10.', 'Cada paso de 1 en x suma lo mismo, 15, a y, así que m = 15; la fila x = 0 tiene el valor inicial b = 10. Juntos: y = 15x + 10.'),
}

export const U3_4: Record<string, Part1Lesson> = {
  '3.1': {
    examples: GRAPH_INEQ, figure: GRAPH_INEQ_FIGURE,
    interactive: {
      kind: 'numberline', params: { mode: 'inequality', min: -5, max: 10, rel: '>', value: 2 },
      goal: L('Graph x > 2: mark the boundary, choose an open or closed circle and the side to shade, then check with a test number.', 'Grafica x > 2: marca el límite, elige círculo abierto o cerrado y el lado que sombrear, y comprueba con un número de prueba.'),
      hint: L('2 > 2 is false, so 2 itself is left out. Test a number on each side, such as 0 and 3.', '2 > 2 es falso, así que el propio 2 queda fuera. Prueba un número de cada lado, como 0 y 3.'),
    },
  },
  '3.2': {
    examples: SOLVE_INEQ, figure: SOLVE_INEQ_FIGURE,
    interactive: {
      kind: 'numberline', params: { mode: 'solve', min: -6, max: 12, example: SOLVE_GAME },
      goal: L('Solve −3x + 4 ≥ 10 one move at a time. The shading shows the values of the side with x: watch it slide when you subtract, and mirror when you divide by a negative.', 'Resuelve −3x + 4 ≥ 10 paso a paso. El sombreado muestra los valores del lado con x: mira cómo se desliza al restar y cómo se refleja al dividir entre un negativo.'),
      hint: L('Undo the + 4 first: subtracting never flips. Dividing by −3 mirrors the line, so the sign turns around.', 'Deshaz primero el + 4: restar nunca invierte. Dividir entre −3 refleja la recta, así que el signo se da la vuelta.'),
    },
  },
  '3.3': {
    examples: COMPOUND, figure: COMPOUND_FIGURE,
    interactive: {
      kind: 'numberline', params: { mode: 'interval', min: -6, max: 6, from: -2, to: 2, closedFrom: true, closedTo: false },
      goal: L('Draw −2 ≤ x < 2: drag both ends into place, then choose open or closed for each end.', 'Dibuja −2 ≤ x < 2: arrastra ambos extremos a su lugar y elige abierto o cerrado para cada uno.'),
      hint: L('≤ at −2 includes it, so that circle is closed; < at 2 leaves it out, so that circle is open.', '≤ en −2 lo incluye, así que ese círculo es cerrado; < en 2 lo deja fuera, así que ese círculo es abierto.'),
    },
  },
  '3.4': {
    examples: WORD_INEQ, figure: WORD_INEQ_FIGURE,
    interactive: {
      kind: 'budget', params: { mode: 'ceiling', fixed: 6, per: 12, limit: 60 },
      goal: L('A $60 budget has to cover a $6 delivery fee plus $12 per item. Take the fee off the bar, then cut the rest into $12 blocks: how many whole items stay under the $60 line?', 'Un presupuesto de $60 debe cubrir una tarifa de entrega de $6 más $12 por artículo. Quita la tarifa de la barra y corta el resto en bloques de $12: ¿cuántos artículos enteros quedan bajo la línea de $60?'),
      hint: L('6 + 12x ≤ 60. Take off the fee first. Part of an item cannot be bought, so round down.', '6 + 12x ≤ 60. Quita primero la tarifa. No se puede comprar parte de un artículo, así que redondea hacia abajo.'),
    },
  },
  '4.1': {
    examples: COORD, figure: COORD_FIGURE,
    interactive: {
      kind: 'graph', params: { mode: 'point', x: 3, y: -2 },
      goal: L('Plot (3, −2): walk along x first, then up or down y. Tap a grid point, drag the dot, or move it with the arrow keys, then press Check.', 'Ubica (3, −2): avanza primero en x y luego sube o baja en y. Toca un punto de la cuadrícula, arrastra el punto o muévelo con las flechas, y pulsa Comprobar.'),
      hint: L('Right 3 along x, then down 2: y = −2 is below the x-axis.', '3 a la derecha en x y luego 2 abajo: y = −2 está por debajo del eje x.'),
    },
  },
  '4.2': {
    examples: SLOPE, figure: SLOPE_FIGURE,
    interactive: {
      kind: 'graph', params: { mode: 'line', target: line(2, 0), start: line(0, 0), handles: 'intercept', stairs: true },
      goal: L('The dashed line passes through (1, 2) and (3, 6). Set your line\'s slope to match it: the staircase shows how far it rises for every 1 step to the right.', 'La recta discontinua pasa por (1, 2) y (3, 6). Ajusta la pendiente de tu recta para que coincida: la escalera muestra cuánto sube por cada paso de 1 a la derecha.'),
      hint: L('m = (6 − 2)/(3 − 1). Both lines already cross the y-axis at 0, so only the slope needs to change.', 'm = (6 − 2)/(3 − 1). Ambas rectas ya cortan el eje y en 0, así que solo hay que cambiar la pendiente.'),
    },
  },
  '4.3': {
    examples: SLOPE_INTERCEPT, figure: SLOPE_INTERCEPT_FIGURE,
    interactive: {
      kind: 'graph', params: { mode: 'line', target: line(2, 1), start: line(1, 0), handles: 'intercept', stairs: true },
      goal: L('Match the dashed line y = 2x + 1: move b to where it crosses the y-axis, then set the slope. The staircase climbs by the slope from b.', 'Iguala la recta discontinua y = 2x + 1: mueve b a donde corta el eje y y luego ajusta la pendiente. La escalera sube según la pendiente desde b.'),
      hint: L('Start at b = 1 on the y-axis, then go up 2 for every 1 to the right.', 'Empieza en b = 1 sobre el eje y y luego sube 2 por cada 1 a la derecha.'),
    },
  },
  '4.4': {
    examples: EQ_DATA, figure: EQ_DATA_FIGURE,
    interactive: {
      kind: 'graph', params: { mode: 'tracer', f: line(15, 10), xs: [0, 1, 2, 3], x: [-1, 4], y: [0, 60] },
      goal: L('Fill the table for y = 15x + 10: move the tracer to each x, go up to the line and across to the y-axis, and read y.', 'Completa la tabla de y = 15x + 10: lleva el trazador a cada x, sube hasta la recta y cruza hasta el eje y para leer el valor.'),
      hint: L('At x = 0 the line starts at b = 10; each step of 1 to the right adds 15.', 'En x = 0 la recta empieza en b = 10; cada paso de 1 a la derecha suma 15.'),
    },
  },
}
