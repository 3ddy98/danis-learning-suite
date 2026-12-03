import { L, type Lesson } from '../../types'
import type { Part1Lesson } from './index'

/* Part 1 units 0–2 in the new format: worked examples, figure and game config, laid over the curriculum files by id
   (see index.ts). Lesson text, Learn step and quiz stay in the curriculum files. Lessons here: 1.2 and 2.2 (pilots); the retrofit adds the rest. */

/* ---------- 1.2 in the new format: the order of operations as a flow, one rule lit per step ---------- */
type Scene = NonNullable<Lesson['figure']>['scene']
const RULES = [L('Parentheses ( )', 'Paréntesis ( )'), L('Exponents', 'Exponentes'), L('Multiply and divide', 'Multiplica y divide'), L('Add and subtract', 'Suma y resta')]
/** The four ranks top to bottom; `at` lights the rule in use and shows the work done with it. */
const pemdas = (at?: number, work?: string): Scene => ({ kind: 'flow', nodes: RULES.map((label, i) => ({ label, ...(i === at && work ? { value: work } : {}) })), focus: at })
const ORDER: NonNullable<Lesson['examples']> = [
  {
    title: L('Evaluate 3 + 4 × 2²', 'Evalúa 3 + 4 × 2²'),
    start: '3 + 4 × 2²',
    scene: pemdas(),
    steps: [
      {
        op: 'evaluate', do: L('Evaluate the exponent: 2² = 4', 'Evalúa el exponente: 2² = 4'), focus: '2²', parts: ['+', '×', '2²'], math: '3 + 4 × 4',
        why: L('There are no parentheses, so exponents come first: 2² = 2 × 2 = 4.', 'No hay paréntesis, así que los exponentes van primero: 2² = 2 × 2 = 4.'),
        scene: pemdas(1, '2² = 4'),
        alts: [
          { do: L('Add first: 3 + 4 = 7', 'Suma primero: 3 + 4 = 7'), why: L('Adding first leads to 7 × 4 = 28, the classic wrong answer. Addition waits until the end.', 'Sumar primero lleva a 7 × 4 = 28, la respuesta incorrecta clásica. La suma espera hasta el final.') },
          { do: L('Multiply first: 4 × 2 = 8', 'Multiplica primero: 4 × 2 = 8'), why: L('The 2 belongs to 2², and the exponent is worked out before any multiplication.', 'El 2 pertenece a 2², y el exponente se calcula antes de cualquier multiplicación.') },
        ],
      },
      {
        op: 'evaluate', do: L('Multiply: 4 × 4 = 16', 'Multiplica: 4 × 4 = 16'), focus: '4 × 4', parts: ['+', '4 × 4'], math: '3 + 16',
        why: L('Multiplication comes before addition.', 'La multiplicación va antes que la suma.'),
        scene: pemdas(2, '4 × 4 = 16'),
        alts: [{ do: L('Add: 3 + 4 = 7', 'Suma: 3 + 4 = 7'), why: L('Addition waits while a multiplication is still pending: 7 × 4 would give 28.', 'La suma espera mientras quede una multiplicación: 7 × 4 daría 28.') }],
      },
      {
        op: 'evaluate', do: L('Add: 3 + 16 = 19', 'Suma: 3 + 16 = 19'), focus: '3 + 16', parts: ['3 + 16'], math: '19',
        why: L('Only the addition is left.', 'Solo queda la suma.'),
        scene: pemdas(3, '3 + 16 = 19'),
      },
    ],
    check: { math: '3 + 4 × 2² = 19', why: L('A calculator that follows the order of operations gives 19 too. Adding first would have given 28.', 'Una calculadora que sigue el orden de operaciones también da 19. Sumar primero habría dado 28.') },
    answer: L('19', '19'),
  },
  {
    title: L('Evaluate 2 + 3 × 4²', 'Evalúa 2 + 3 × 4²'),
    start: '2 + 3 × 4²',
    scene: pemdas(),
    steps: [
      {
        op: 'evaluate', do: L('Evaluate the exponent: 4² = 16', 'Evalúa el exponente: 4² = 16'), focus: '4²', math: '2 + 3 × 16',
        why: L('Exponents outrank multiplication and addition: 4² = 4 × 4 = 16.', 'Los exponentes van antes que la multiplicación y la suma: 4² = 4 × 4 = 16.'),
        scene: pemdas(1, '4² = 16'),
        alts: [
          { do: L('Add first: 2 + 3 = 5', 'Suma primero: 2 + 3 = 5'), why: L('That gives 5 × 16 = 80. Addition comes last.', 'Eso da 5 × 16 = 80. La suma va al final.') },
          { do: L('Multiply first: 3 × 4 = 12', 'Multiplica primero: 3 × 4 = 12'), why: L('The 4 is part of 4², so square it first. Multiplying first would give 2 + 12² = 146.', 'El 4 es parte de 4², así que elévalo primero. Multiplicar primero daría 2 + 12² = 146.') },
        ],
      },
      {
        op: 'evaluate', do: L('Multiply: 3 × 16 = 48', 'Multiplica: 3 × 16 = 48'), focus: '3 × 16', math: '2 + 48',
        why: L('Multiplication comes before addition.', 'La multiplicación va antes que la suma.'),
        scene: pemdas(2, '3 × 16 = 48'),
        alts: [{ do: L('Add: 2 + 3 = 5', 'Suma: 2 + 3 = 5'), why: L('The multiplication is not done yet; 5 × 16 = 80 is a different calculation.', 'La multiplicación aún no está hecha; 5 × 16 = 80 es otro cálculo.') }],
      },
      {
        op: 'evaluate', do: L('Add: 2 + 48 = 50', 'Suma: 2 + 48 = 50'), focus: '2 + 48', math: '50',
        why: L('Only the addition is left.', 'Solo queda la suma.'),
        scene: pemdas(3, '2 + 48 = 50'),
      },
    ],
    check: { math: '2 + 3 × 4² = 50', why: L('Typed into a calculator exactly as written, it gives 50 too.', 'Escrito en una calculadora tal cual, también da 50.') },
    answer: L('50', '50'),
  },
  {
    title: L('The classic trap: 6 + 2 × 5', 'La trampa clásica: 6 + 2 × 5'),
    start: '6 + 2 × 5',
    scene: pemdas(),
    steps: [
      {
        op: 'evaluate', do: L('Multiply first: 2 × 5 = 10', 'Multiplica primero: 2 × 5 = 10'), focus: '2 × 5', math: '6 + 10',
        why: L('Multiplication outranks addition, wherever it sits in the line.', 'La multiplicación va antes que la suma, esté donde esté en la línea.'),
        scene: pemdas(2, '2 × 5 = 10'),
        alts: [{ do: L('Add first: 6 + 2 = 8', 'Suma primero: 6 + 2 = 8'), why: L('Left to right only applies within the same rank. Adding first gives 8 × 5 = 40, a different answer.', 'De izquierda a derecha solo vale dentro del mismo rango. Sumar primero da 8 × 5 = 40, otra respuesta.') }],
      },
      {
        op: 'evaluate', do: L('Add: 6 + 10 = 16', 'Suma: 6 + 10 = 16'), focus: '6 + 10', math: '16',
        why: L('Only the addition is left.', 'Solo queda la suma.'),
        scene: pemdas(3, '6 + 10 = 16'),
      },
    ],
    check: { math: '6 + 2 × 5 = 16', why: L('A calculator gives 16, not 40.', 'Una calculadora da 16, no 40.') },
    answer: L('16, not 40', '16, no 40'),
  },
]
const ORDER_FIGURE: Lesson['figure'] = {
  scene: { kind: 'flow', nodes: [
    { label: RULES[0], value: '(1 + 2) × 3 = 9' }, { label: RULES[1], value: '2 × 3² = 18' },
    { label: RULES[2], value: '8 ÷ 2 × 3 = 12' }, { label: RULES[3], value: '7 − 2 + 1 = 6' },
  ] },
  caption: L('Work from the top rule down. Multiply and divide share a rank, and so do add and subtract: within a rank, go left to right.', 'Trabaja de la regla de arriba hacia abajo. Multiplicar y dividir tienen el mismo rango, igual que sumar y restar: dentro de un rango, ve de izquierda a derecha.'),
}

/* ---------- 2.2 in the new format: three worked examples on the balance (the template in docs/AUTHORING.md) ---------- */
const TWO_STEP: Lesson['examples'] = [
  {
    title: L('Solve 3x + 5 = 20', 'Resuelve 3x + 5 = 20'),
    start: '3x + 5 = 20',
    scene: { kind: 'balance', left: ['3x', '5'], right: ['20'] },
    steps: [
      {
        op: 'both', do: L('Subtract 5 from both sides', 'Resta 5 en ambos lados'), sym: '−5', focus: '+ 5', math: '3x = 15',
        why: L('The 5 was added to 3x. Taking 5 off both pans removes it and keeps the scale level.', 'El 5 se sumó a 3x. Quitar 5 de ambos platillos lo elimina y mantiene la balanza nivelada.'),
        scene: { kind: 'balance', left: ['3x'], right: ['15'], leave: [['5'], ['5']] },
        alts: [
          { do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), why: L('Allowed, but it splits the 5 as well: x + 5/3 = 20/3. Take the 5 off first and the numbers stay whole.', 'Se puede, pero también parte el 5: x + 5/3 = 20/3. Quita primero el 5 y los números siguen enteros.') },
          { do: L('Subtract 5 from the left side only', 'Resta 5 solo del lado izquierdo'), why: L('Then the sides are no longer equal and the scale tips. Whatever you do to one side, do to the other.', 'Entonces los lados dejan de ser iguales y la balanza se inclina. Lo que hagas a un lado, hazlo también al otro.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), sym: '÷3', focus: '3x', math: 'x = 5',
        why: L('3x is three equal groups of x. Sharing both pans into 3 equal groups leaves one x balancing 5.', '3x son tres grupos iguales de x. Repartir ambos platillos en 3 grupos iguales deja una x equilibrando 5.'),
        scene: { kind: 'balance', left: ['x'], right: ['5'], groups: 3 },
        alts: [
          { do: L('Subtract 3 from both sides', 'Resta 3 en ambos lados'), why: L('3x means 3 times x, not 3 plus x: taking away 3 gives 3x − 3 = 12, and x is still multiplied by 3.', '3x significa 3 por x, no 3 más x: restar 3 da 3x − 3 = 12, y x sigue multiplicada por 3.') },
          { do: L('Multiply both sides by 3', 'Multiplica ambos lados por 3'), why: L('That gives 9x = 45, further from x on its own. Undo × 3 with ÷ 3.', 'Eso da 9x = 45, más lejos de x sola. Deshaz el × 3 con ÷ 3.') },
        ],
      },
    ],
    check: { math: '3(5) + 5 = 20', why: L('Put 5 back in for x: 3 × 5 + 5 = 15 + 5 = 20, the same as the right side.', 'Sustituye x por 5: 3 × 5 + 5 = 15 + 5 = 20, igual que el lado derecho.') },
    answer: L('x = 5', 'x = 5'),
  },
  {
    title: L('Solve 4x − 3 = 17', 'Resuelve 4x − 3 = 17'),
    start: '4x − 3 = 17',
    scene: { kind: 'balance', left: ['4x', '−3'], right: ['17'] },
    steps: [
      {
        op: 'both', do: L('Add 3 to both sides', 'Suma 3 en ambos lados'), sym: '+3', focus: '− 3', math: '4x = 20',
        why: L('Adding 3 cancels the −3, because −3 + 3 = 0. Add the same 3 on the right to keep the balance.', 'Sumar 3 anula el −3, porque −3 + 3 = 0. Suma el mismo 3 a la derecha para mantener el equilibrio.'),
        scene: { kind: 'balance', left: ['4x'], right: ['20'], arrive: [['3'], ['3']], leave: [['−3'], []],
          label: L('3 is added to both pans. On the left, +3 and −3 make zero, so only 4x is left; on the right, 17 + 3 = 20.', 'Se añade 3 a ambos platillos. A la izquierda, +3 y −3 suman cero y solo queda 4x; a la derecha, 17 + 3 = 20.') },
        alts: [
          { do: L('Subtract 3 from both sides', 'Resta 3 en ambos lados'), why: L('That makes 4x − 6 = 14: the −3 grows instead of disappearing. Undo subtracting with adding.', 'Eso da 4x − 6 = 14: el −3 crece en vez de desaparecer. Deshaz la resta con una suma.') },
          { do: L('Divide both sides by 4', 'Divide ambos lados entre 4'), why: L('Allowed, but it gives x − 3/4 = 17/4: fractions. Clear the −3 first.', 'Se puede, pero da x − 3/4 = 17/4: fracciones. Quita primero el −3.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 4', 'Divide ambos lados entre 4'), sym: '÷4', focus: '4x', math: 'x = 5',
        why: L('4x is four equal groups of x. Sharing both pans into 4 groups leaves one x balancing 5.', '4x son cuatro grupos iguales de x. Repartir ambos platillos en 4 grupos deja una x equilibrando 5.'),
        scene: { kind: 'balance', left: ['x'], right: ['5'], groups: 4 },
        alts: [
          { do: L('Subtract 4 from both sides', 'Resta 4 en ambos lados'), why: L('4x is 4 times x: subtracting 4 does not undo a multiplication.', '4x es 4 por x: restar 4 no deshace una multiplicación.') },
          { do: L('Add 3 to both sides again', 'Suma 3 otra vez en ambos lados'), why: L('The −3 is already gone. Adding 3 again gives 4x + 3 = 23: a new layer, not progress.', 'El −3 ya no está. Sumar 3 otra vez da 4x + 3 = 23: una capa nueva, no un avance.') },
        ],
      },
    ],
    check: { math: '4(5) − 3 = 17', why: L('4 × 5 − 3 = 20 − 3 = 17, the same as the right side.', '4 × 5 − 3 = 20 − 3 = 17, igual que el lado derecho.') },
    answer: L('x = 5', 'x = 5'),
  },
  {
    title: L('Solve x/3 + 2 = 8', 'Resuelve x/3 + 2 = 8'),
    start: 'x/3 + 2 = 8',
    scene: { kind: 'balance', left: ['x/3', '2'], right: ['8'] },
    steps: [
      {
        op: 'both', do: L('Subtract 2 from both sides', 'Resta 2 en ambos lados'), sym: '−2', focus: '+ 2', math: 'x/3 = 6',
        why: L('Take off the layer that was added last, the + 2, from both pans.', 'Quita de ambos platillos la capa que se añadió al final, el + 2.'),
        scene: { kind: 'balance', left: ['x/3'], right: ['6'], leave: [['2'], ['2']] },
        alts: [
          { do: L('Multiply both sides by 3', 'Multiplica ambos lados por 3'), why: L('Allowed, but then the 2 is multiplied too: x + 6 = 24. That is one more step than needed.', 'Se puede, pero entonces el 2 también se multiplica: x + 6 = 24. Es un paso más de lo necesario.') },
          { do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), why: L('x is already divided by 3. Dividing again gives x/9: undo ÷ with ×.', 'x ya está dividida entre 3. Dividir otra vez da x/9: deshaz ÷ con ×.') },
        ],
      },
      {
        op: 'both', do: L('Multiply both sides by 3', 'Multiplica ambos lados por 3'), sym: '×3', focus: 'x/3', math: 'x = 18',
        why: L('x/3 is a third of x. Three copies of each pan make a whole x on the left and 3 × 6 = 18 on the right.', 'x/3 es un tercio de x. Tres copias de cada platillo forman una x entera a la izquierda y 3 × 6 = 18 a la derecha.'),
        scene: { kind: 'balance', left: ['x'], right: ['18'], arrive: [['x/3', 'x/3'], ['6', '6']],
          label: L('Two more copies arrive on each pan: three x/3 make x, and three 6s make 18.', 'Llegan dos copias más a cada platillo: tres x/3 forman x, y tres 6 forman 18.') },
        alts: [
          { do: L('Subtract 3 from both sides', 'Resta 3 en ambos lados'), why: L('x is divided by 3, not reduced by 3. Undo ÷ 3 with × 3.', 'x está dividida entre 3, no disminuida en 3. Deshaz ÷ 3 con × 3.') },
          { do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), why: L('That gives x/9 = 2, further from x on its own.', 'Eso da x/9 = 2, más lejos de x sola.') },
        ],
      },
    ],
    check: { math: '18/3 + 2 = 8', why: L('18 ÷ 3 = 6, and 6 + 2 = 8, the same as the right side.', '18 ÷ 3 = 6, y 6 + 2 = 8, igual que el lado derecho.') },
    answer: L('x = 18', 'x = 18'),
  },
]
const TWO_STEP_FIGURE: Lesson['figure'] = {
  scene: { kind: 'balance', left: ['3x', '5'], right: ['20'] },
  caption: L('Both pans weigh the same. Take 5 off both pans, then share each pan into 3 equal groups: one x balances 5.', 'Ambos platillos pesan lo mismo. Quita 5 de ambos platillos y luego reparte cada uno en 3 grupos iguales: una x equilibra 5.'),
}

export const U0_2: Record<string, Part1Lesson> = {
  '1.2': {
    examples: ORDER, figure: ORDER_FIGURE,
    interactive: { kind: 'steps', goal: L('Evaluate 3 + 4 × 2² one step at a time. Before each step, choose what to do next — the expression rewrites itself so you can see why the order matters.', 'Evalúa 3 + 4 × 2² paso a paso. Antes de cada paso, elige qué hacer a continuación: la expresión se reescribe para que veas por qué importa el orden.'), hint: L('Precise language helps: say "evaluate the exponent", not "do the little number". Exponents and multiplication come before addition.', 'El lenguaje preciso ayuda: di «evalúa el exponente», no «haz el numerito». Exponentes y multiplicación van antes que la suma.'), params: { example: ORDER[0] } },
  },
  '2.2': {
    examples: TWO_STEP, figure: TWO_STEP_FIGURE,
    interactive: {
      kind: 'balance', goal: L('Isolate x in 3x + 5 = 20 using two inverse steps.', 'Aísla x en 3x + 5 = 20 con dos pasos inversos.'),
      hint: L('First remove the +5, then split into 3 groups.', 'Primero quita el +5, luego divide en 3 grupos.'), params: { left: ['3x', '5'], right: ['20'] },
    },
  },
}
