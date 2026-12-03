import { L, type Lesson, type Question, type Unit } from '../types'

let n = 1000
const q = (skill: string, en: string, es: string, choices: [string, string][], answer: number, exEn: string, exEs: string, d: 1 | 2 | 3 = 1): Question =>
  ({ id: `q${++n}`, skill, prompt: L(en, es), choices: choices.map(([a, b]) => L(a, b)), answer, explanation: L(exEn, exEs), difficulty: d })
const C = (s: string): [string, string] => [s, s]

interface Spec {
  id: string; unitId: string; skill: string; minutes: number
  title: [string, string]; objective: [string, string]
  teachEn: string; teachEs: string; teach2En: string; teach2Es: string
  exTitle: [string, string]; exSteps: [string, string][]; exAnswer: string
  callout: [string, string]
  kind: Lesson['interactive']['kind']; goal: [string, string]; hint: [string, string]
  params: Lesson['interactive']['params']
  quiz: Question[]
}
function mk(s: Spec): Lesson {
  return {
    id: s.id, unitId: s.unitId, skill: s.skill, minutes: s.minutes,
    title: L(...s.title), objective: L(...s.objective),
    teach: [L(s.teachEn, s.teachEs), L(s.teach2En, s.teach2Es)],
    example: { title: L(...s.exTitle), steps: s.exSteps.map(([a, b]) => L(a, b)), answer: L(s.exAnswer, s.exAnswer) },
    callout: L(...s.callout),
    interactive: { kind: s.kind, goal: L(...s.goal), hint: L(...s.hint), params: s.params },
    quiz: s.quiz,
  }
}
// Equation quiz factory: solve ax+b=c etc.
const eqQuiz = (skill: string, items: [string, string, string[], number, string, string][]): Question[] =>
  items.map(([en, es, ch, a, xe, xs], i) => q(skill, en, es, ch.map(C) as [string, string][], a, xe, xs, (Math.min(3, i + 1)) as 1 | 2 | 3))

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

export const UNITS_2_6: Unit[] = [
  {
    id: 'u2', title: L('Solving Linear Equations', 'Resolver ecuaciones lineales'),
    summary: L('One-step, two-step, multi-step equations and word problems.', 'Ecuaciones de uno, dos y varios pasos y problemas verbales.'),
    lessons: [
      mk({
        id: '2.1', unitId: 'u2', skill: 'one-step-equations', minutes: 12,
        title: ['One-Step Equations', 'Ecuaciones de un paso'], objective: ['Solve x + a = b and ax = b by inverse operations.', 'Resolver x + a = b y ax = b con operaciones inversas.'],
        teachEn: 'An equation is a balance: both sides are equal. To isolate x, undo what was done to it. If 7 was added, subtract 7 from both sides — the balance stays true.', teachEs: 'Una ecuación es una balanza: ambos lados son iguales. Para aislar x, deshaz lo que se le hizo. Si se sumó 7, resta 7 en ambos lados: la balanza sigue en equilibrio.',
        teach2En: 'Multiplication is undone by division: 4x = 20 means four equal groups total 20, so each group (x) is 5. Always check by substituting back.', teach2Es: 'La multiplicación se deshace con división: 4x = 20 significa cuatro grupos iguales que suman 20, así que cada grupo (x) es 5. Comprueba siempre sustituyendo.',
        exTitle: ['Solve x + 7 = 15', 'Resuelve x + 7 = 15'], exSteps: [['Subtract 7 from both sides: x = 15 − 7', 'Resta 7 en ambos lados: x = 15 − 7'], ['x = 8. Check: 8 + 7 = 15 ✓', 'x = 8. Comprobación: 8 + 7 = 15 ✓']], exAnswer: 'x = 8',
        callout: ['Golden rule: whatever you do to one side, do to the other.', 'Regla de oro: lo que hagas en un lado, hazlo en el otro.'],
        kind: 'balance', goal: ['Use inverse operations on the Balance Lab to isolate x in x + 7 = 15.', 'Usa operaciones inversas en el Laboratorio de Balanza para aislar x en x + 7 = 15.'], hint: ['Subtract the same amount from both pans.', 'Resta la misma cantidad de ambos platillos.'], params: { a: 1, b: 7, c: 15 },
        quiz: eqQuiz('one-step-equations', [
          ['Solve: x + 5 = 12', 'Resuelve: x + 5 = 12', ['x = 7', 'x = 17', 'x = 5', 'x = 60'], 0, 'Subtract 5: x = 7.', 'Resta 5: x = 7.'],
          ['Solve: x − 3 = 10', 'Resuelve: x − 3 = 10', ['x = 7', 'x = 13', 'x = 3', 'x = 30'], 1, 'Add 3: x = 13.', 'Suma 3: x = 13.'],
          ['Solve: 3x = 21', 'Resuelve: 3x = 21', ['x = 24', 'x = 18', 'x = 7', 'x = 63'], 2, 'Divide by 3: x = 7.', 'Divide entre 3: x = 7.'],
          ['Solve: x/4 = 6', 'Resuelve: x/4 = 6', ['x = 10', 'x = 24', 'x = 2', 'x = 1.5'], 1, 'Multiply by 4: x = 24.', 'Multiplica por 4: x = 24.'],
          ['You had some money, spent $8, and have $17 left. Equation for the start?', 'Tenías dinero, gastaste $8 y te quedan $17. ¿Ecuación del inicio?', ['x + 8 = 17', 'x − 8 = 17', '8x = 17', 'x/8 = 17'], 1, 'Start minus spent equals left: x − 8 = 17 (x = $25).', 'Inicio menos gasto es lo que queda: x − 8 = 17 (x = $25).'],
        ]),
      }),
      { ...mk({
        id: '2.2', unitId: 'u2', skill: 'two-step-equations', minutes: 14,
        title: ['Two-Step Equations', 'Ecuaciones de dos pasos'], objective: ['Solve ax + b = c by undoing addition, then multiplication.', 'Resolver ax + b = c deshaciendo la suma y luego la multiplicación.'],
        teachEn: 'Undo operations in reverse order — like unwrapping: first remove what was added/subtracted, then what was multiplied/divided. For 3x + 5 = 20, subtract 5, then divide by 3.', teachEs: 'Deshaz las operaciones en orden inverso, como desenvolver: primero lo sumado/restado, luego lo multiplicado/dividido. Para 3x + 5 = 20, resta 5 y luego divide entre 3.',
        teach2En: 'Think of x dressed in layers: ×3 then +5. Undress in reverse: −5, then ÷3. Each step keeps both sides equal.', teach2Es: 'Piensa en x con capas: ×3 y luego +5. Quítalas en reversa: −5, luego ÷3. Cada paso mantiene la igualdad.',
        exTitle: ['Solve 3x + 5 = 20', 'Resuelve 3x + 5 = 20'], exSteps: [['Subtract 5: 3x = 15', 'Resta 5: 3x = 15'], ['Divide by 3: x = 5. Check: 3(5)+5 = 20 ✓', 'Divide entre 3: x = 5. Comprobación: 3(5)+5 = 20 ✓']], exAnswer: 'x = 5',
        callout: ['Reverse PEMDAS: deal with +/− before ×/÷ when isolating x.', 'PEMDAS inverso: al aislar x, atiende +/− antes que ×/÷.'],
        kind: 'balance', goal: ['Isolate x in 3x + 5 = 20 using two inverse steps.', 'Aísla x en 3x + 5 = 20 con dos pasos inversos.'], hint: ['First remove the +5, then split into 3 groups.', 'Primero quita el +5, luego divide en 3 grupos.'], params: { left: ['3x', '5'], right: ['20'] },
        quiz: eqQuiz('two-step-equations', [
          ['Solve: 2x + 4 = 14', 'Resuelve: 2x + 4 = 14', ['x = 5', 'x = 9', 'x = 7', 'x = 4'], 0, '2x = 10, so x = 5.', '2x = 10, así que x = 5.'],
          ['Solve: 5x − 3 = 12', 'Resuelve: 5x − 3 = 12', ['x = 3', 'x = 9', 'x = 1.8', 'x = 5'], 0, '5x = 15, so x = 3.', '5x = 15, así que x = 3.'],
          ['Solve: x/2 + 1 = 7', 'Resuelve: x/2 + 1 = 7', ['x = 16', 'x = 12', 'x = 3', 'x = 6'], 1, 'x/2 = 6, so x = 12.', 'x/2 = 6, así que x = 12.'],
          ['Solve: −2x + 8 = 0', 'Resuelve: −2x + 8 = 0', ['x = −4', 'x = 4', 'x = 8', 'x = 0'], 1, '−2x = −8, so x = 4.', '−2x = −8, así que x = 4.'],
          ['A gym: $20 sign-up + $10/month = $70 total. Months?', 'Gimnasio: $20 inscripción + $10/mes = $70 total. ¿Meses?', ['9', '5', '7', '2'], 1, '20 + 10m = 70 → 10m = 50 → m = 5.', '20 + 10m = 70 → 10m = 50 → m = 5.'],
        ]),
      }), examples: TWO_STEP, figure: TWO_STEP_FIGURE },
      mk({
        id: '2.3', unitId: 'u2', skill: 'multi-step-equations', minutes: 16,
        title: ['Multi-Step & Variables on Both Sides', 'Varios pasos y variables en ambos lados'], objective: ['Collect variables on one side and solve.', 'Reunir las variables en un lado y resolver.'],
        teachEn: 'With variables on both sides, first move the smaller variable term to one side. For 5x + 3 = 3x + 11, subtract 3x from both sides: 2x + 3 = 11.', teachEs: 'Con variables en ambos lados, mueve primero el término variable menor a un lado. Para 5x + 3 = 3x + 11, resta 3x en ambos lados: 2x + 3 = 11.',
        teach2En: 'Then finish as a two-step equation. Distribute first if parentheses appear: 2(x + 3) = 14 becomes 2x + 6 = 14.', teach2Es: 'Luego termina como una ecuación de dos pasos. Distribuye primero si hay paréntesis: 2(x + 3) = 14 se convierte en 2x + 6 = 14.',
        exTitle: ['Solve 5x + 3 = 3x + 11', 'Resuelve 5x + 3 = 3x + 11'], exSteps: [['Subtract 3x: 2x + 3 = 11', 'Resta 3x: 2x + 3 = 11'], ['Subtract 3: 2x = 8', 'Resta 3: 2x = 8'], ['Divide by 2: x = 4 ✓', 'Divide entre 2: x = 4 ✓']], exAnswer: 'x = 4',
        callout: ['Goal: variables on one side, numbers on the other — then isolate.', 'Meta: variables en un lado, números en el otro; luego aísla.'],
        kind: 'balance', goal: ['Gather x-terms on one side of the balance and solve 5x + 3 = 3x + 11.', 'Reúne los términos x en un lado de la balanza y resuelve 5x + 3 = 3x + 11.'], hint: ['Remove 3x from both sides first.', 'Quita 3x de ambos lados primero.'], params: { a: 5, b: 3, c: 11, a2: 3 },
        quiz: eqQuiz('multi-step-equations', [
          ['Solve: 4x + 2 = 2x + 10', 'Resuelve: 4x + 2 = 2x + 10', ['x = 4', 'x = 6', 'x = 2', 'x = 8'], 0, '2x = 8, so x = 4.', '2x = 8, así que x = 4.'],
          ['Solve: 2(x + 3) = 14', 'Resuelve: 2(x + 3) = 14', ['x = 7', 'x = 4', 'x = 5', 'x = 10'], 1, '2x + 6 = 14 → 2x = 8 → x = 4.', '2x + 6 = 14 → 2x = 8 → x = 4.'],
          ['Solve: 7x − 5 = 2x + 20', 'Resuelve: 7x − 5 = 2x + 20', ['x = 5', 'x = 3', 'x = 15', 'x = 25'], 0, '5x = 25, so x = 5.', '5x = 25, así que x = 5.'],
          ['Solve: 3(x − 2) = 2x + 4', 'Resuelve: 3(x − 2) = 2x + 4', ['x = 2', 'x = 10', 'x = 6', 'x = −2'], 1, '3x − 6 = 2x + 4 → x = 10.', '3x − 6 = 2x + 4 → x = 10.'],
          ['Solve: 6x + 1 = 6x + 9', 'Resuelve: 6x + 1 = 6x + 9', ['x = 8', 'No solution', 'x = 0', 'All numbers'], 1, 'Subtracting 6x gives 1 = 9, false: no solution.', 'Al restar 6x queda 1 = 9, falso: sin solución.'],
        ]),
      }),
      mk({
        id: '2.4', unitId: 'u2', skill: 'equation-word-problems', minutes: 15,
        title: ['Equations from Word Problems', 'Ecuaciones desde problemas verbales'], objective: ['Translate a real situation into an equation and solve it.', 'Traducir una situación real a una ecuación y resolverla.'],
        teachEn: 'Four steps: (1) name the unknown with a letter, (2) write what each phrase means mathematically, (3) set the expressions equal, (4) solve and answer in words with units.', teachEs: 'Cuatro pasos: (1) nombra la incógnita con una letra, (2) escribe qué significa cada frase matemáticamente, (3) iguala las expresiones, (4) resuelve y responde con palabras y unidades.',
        teach2En: '"Five more than twice a number is 21" becomes 2x + 5 = 21. Keywords help: "more than" adds, "times" multiplies, "is" means equals.', teach2Es: '«Cinco más que el doble de un número es 21» se convierte en 2x + 5 = 21. Las palabras clave ayudan: «más que» suma, «veces» multiplica, «es» significa igual.',
        exTitle: ['Twice a number plus 5 is 21', 'El doble de un número más 5 es 21'], exSteps: [['Let x = the number → 2x + 5 = 21', 'Sea x = el número → 2x + 5 = 21'], ['2x = 16 → x = 8', '2x = 16 → x = 8']], exAnswer: 'x = 8',
        callout: ['Always finish with a sentence: "The number is 8" — not just x = 8.', 'Termina siempre con una frase: «El número es 8», no solo x = 8.'],
        kind: 'budget', goal: ['Build the equation for a $70 budget and solve it by adjusting the monthly amount.', 'Construye la ecuación para un presupuesto de $70 y resuélvela ajustando el monto mensual.'], hint: ['Fixed cost plus per-month cost equals the total.', 'Costo fijo más costo por mes iguala el total.'], params: { mode: 'equation', target: 70, fixed: 20, per: 10 },
        quiz: eqQuiz('equation-word-problems', [
          ['Three times a number is 27. The number?', 'El triple de un número es 27. ¿El número?', ['9', '81', '24', '3'], 0, '3x = 27 → x = 9.', '3x = 27 → x = 9.'],
          ['A number increased by 9 is 20. Equation?', 'Un número aumentado en 9 es 20. ¿Ecuación?', ['9x = 20', 'x + 9 = 20', 'x − 9 = 20', 'x/9 = 20'], 1, 'x + 9 = 20.', 'x + 9 = 20.'],
          ['Rent $900 split equally by 4 roommates. Each pays?', 'Renta de $900 dividida entre 4 compañeros. ¿Cada uno paga?', ['$225', '$900', '$450', '$200'], 0, '900/4 = $225.', '900/4 = $225.'],
          ['After buying a $35 book you have $65. You started with?', 'Tras comprar un libro de $35 tienes $65. ¿Con cuánto empezaste?', ['$30', '$100', '$65', '$35'], 1, 'x − 35 = 65 → x = $100.', 'x − 35 = 65 → x = $100.'],
          ['Two consecutive numbers sum to 25. Smaller?', 'Dos números consecutivos suman 25. ¿El menor?', ['13', '12', '25', '11'], 1, 'x + (x+1) = 25 → 2x = 24 → x = 12.', 'x + (x+1) = 25 → 2x = 24 → x = 12.'],
        ]),
      }),
    ],
  },
  {
    id: 'u3', title: L('Inequalities', 'Desigualdades'),
    summary: L('Graphing, solving, and applying inequalities.', 'Graficar, resolver y aplicar desigualdades.'),
    lessons: [
      mk({
        id: '3.1', unitId: 'u3', skill: 'graph-inequalities', minutes: 12,
        title: ['Graphing Inequalities', 'Graficar desigualdades'], objective: ['Graph x > a, x ≤ a and read interval graphs.', 'Graficar x > a, x ≤ a y leer gráficas de intervalos.'],
        teachEn: 'An inequality has many solutions. On a number line, an open circle means "not included" (> or <); a closed circle means "included" (≥ or ≤). Shade toward the solutions.', teachEs: 'Una desigualdad tiene muchas soluciones. En la recta, un círculo abierto significa «no incluido» (> o <); uno cerrado, «incluido» (≥ o ≤). Sombrea hacia las soluciones.',
        teach2En: 'x > 3 means every number greater than 3: 3.1, 4, 100 — but not 3 itself. Speed limits, budgets, and minimum ages are all inequalities in daily life.', teach2Es: 'x > 3 significa todo número mayor que 3: 3.1, 4, 100, pero no 3. Los límites de velocidad, presupuestos y edades mínimas son desigualdades cotidianas.',
        exTitle: ['Graph x ≥ −1', 'Grafica x ≥ −1'], exSteps: [['Closed circle at −1 (included)', 'Círculo cerrado en −1 (incluido)'], ['Shade to the right', 'Sombrea a la derecha']], exAnswer: 'x ≥ −1',
        callout: ['Open = excluded, closed = included. The arrow points at all solutions.', 'Abierto = excluido, cerrado = incluido. La flecha apunta a todas las soluciones.'],
        kind: 'numberline', goal: ['Place the boundary for x > 2 and shade the solution side.', 'Ubica el límite para x > 2 y sombrea el lado solución.'], hint: ['Open circle: 2 itself is not a solution.', 'Círculo abierto: 2 no es solución.'], params: { mode: 'inequality', target: 2, min: -5, max: 10 },
        quiz: eqQuiz('graph-inequalities', [
          ['For x < 5, the circle at 5 is:', 'Para x < 5, el círculo en 5 es:', ['Closed / Cerrado', 'Open / Abierto', 'Half-open / Semiabierto', 'No circle / Sin círculo'], 1, 'Strict < excludes the endpoint: open circle.', 'El < estricto excluye el extremo: círculo abierto.'],
          ['Which inequality matches: closed at 2, shaded right?', '¿Qué desigualdad coincide: cerrado en 2, sombreado a la derecha?', ['x < 2', 'x ≤ 2', 'x ≥ 2', 'x > 2'], 2, 'Included and greater: x ≥ 2.', 'Incluido y mayor: x ≥ 2.'],
          ['Is 0 a solution of x > −1?', '¿Es 0 solución de x > −1?', ['Yes / Sí', 'No / No', 'Only if x = 0 / Solo si x = 0', 'Never / Nunca'], 0, '0 > −1 is true.', '0 > −1 es verdadero.'],
          ['"At least 18" as an inequality (age a):', '«Al menos 18» como desigualdad (edad a):', ['a < 18', 'a > 18', 'a ≤ 18', 'a ≥ 18'], 3, 'At least means ≥.', '«Al menos» significa ≥.'],
          ['Which is NOT a solution of x ≤ 4?', '¿Cuál NO es solución de x ≤ 4?', ['4', '0', '−2', '5'], 3, '5 > 4, so it fails.', '5 > 4, así que no cumple.'],
        ]),
      }),
      mk({
        id: '3.2', unitId: 'u3', skill: 'solve-inequalities', minutes: 14,
        title: ['Solving Inequalities (the Sign Flip)', 'Resolver desigualdades (el cambio de signo)'], objective: ['Solve inequalities, flipping the sign when multiplying/dividing by a negative.', 'Resolver desigualdades cambiando el signo al multiplicar/dividir por un negativo.'],
        teachEn: 'Solve like an equation — with one exception: multiplying or dividing both sides by a negative flips the inequality. −2x < 10 becomes x > −5.', teachEs: 'Resuelve como una ecuación, con una excepción: multiplicar o dividir ambos lados por un negativo invierte la desigualdad. −2x < 10 se convierte en x > −5.',
        teach2En: 'Why? If 2 < 4, then −2 > −4: negatives reverse order. Test a value after solving: for x > −5, try 0: −2(0)=0 < 10 ✓.', teach2Es: '¿Por qué? Si 2 < 4, entonces −2 > −4: los negativos invierten el orden. Prueba un valor: para x > −5, usa 0: −2(0)=0 < 10 ✓.',
        exTitle: ['Solve −2x < 10', 'Resuelve −2x < 10'], exSteps: [['Divide by −2 and flip: x > −5', 'Divide entre −2 e invierte: x > −5'], ['Check 0: 0 < 10 ✓', 'Comprueba con 0: 0 < 10 ✓']], exAnswer: 'x > −5',
        callout: ['Flip only when you multiply/divide by a negative — never when adding or subtracting.', 'Invierte solo al multiplicar/dividir por un negativo, nunca al sumar o restar.'],
        kind: 'numberline', goal: ['Solve −2x < 10 and place the new boundary on the line.', 'Resuelve −2x < 10 y ubica el nuevo límite en la recta.'], hint: ['Dividing by −2 flips the direction.', 'Dividir entre −2 invierte la dirección.'], params: { mode: 'inequality', target: -5, min: -10, max: 10 },
        quiz: eqQuiz('solve-inequalities', [
          ['Solve: x + 4 ≤ 9', 'Resuelve: x + 4 ≤ 9', ['x ≤ 13', 'x ≤ 5', 'x ≥ 5', 'x < 5'], 1, 'Subtract 4: x ≤ 5.', 'Resta 4: x ≤ 5.'],
          ['Solve: 3x > 15', 'Resuelve: 3x > 15', ['x > 45', 'x > 5', 'x < 5', 'x > 12'], 1, 'Divide by 3 (positive, no flip): x > 5.', 'Divide entre 3 (positivo, sin invertir): x > 5.'],
          ['Solve: −x ≥ 7', 'Resuelve: −x ≥ 7', ['x ≥ −7', 'x ≤ −7', 'x ≥ 7', 'x ≤ 7'], 1, 'Divide by −1 and flip: x ≤ −7.', 'Divide entre −1 e invierte: x ≤ −7.'],
          ['Solve: x/2 − 1 < 3', 'Resuelve: x/2 − 1 < 3', ['x < 4', 'x < 8', 'x > 8', 'x < 2'], 1, 'x/2 < 4 → x < 8.', 'x/2 < 4 → x < 8.'],
          ['Solve: −4x + 2 ≤ 14', 'Resuelve: −4x + 2 ≤ 14', ['x ≤ −3', 'x ≥ −3', 'x ≥ 3', 'x ≤ 3'], 1, '−4x ≤ 12 → flip → x ≥ −3.', '−4x ≤ 12 → invertir → x ≥ −3.'],
        ]),
      }),
      mk({
        id: '3.3', unitId: 'u3', skill: 'compound-inequalities', minutes: 14,
        title: ['Compound Inequalities', 'Desigualdades compuestas'], objective: ['Solve and graph "and" compound inequalities like −2 < x ≤ 5.', 'Resolver y graficar desigualdades compuestas «y» como −2 < x ≤ 5.'],
        teachEn: 'A compound inequality with "and" means both conditions hold: −2 < x ≤ 5 is the overlap — numbers between −2 and 5, including 5 only.', teachEs: 'Una desigualdad compuesta con «y» significa que ambas condiciones se cumplen: −2 < x ≤ 5 es la intersección: números entre −2 y 5, incluyendo solo el 5.',
        teach2En: 'Solve all three parts at once: whatever you do to the middle, do to both ends. −1 ≤ 2x + 3 < 7 becomes −2 ≤ x < 2.', teach2Es: 'Resuelve las tres partes a la vez: lo que hagas en el centro, hazlo en ambos extremos. −1 ≤ 2x + 3 < 7 se convierte en −2 ≤ x < 2.',
        exTitle: ['Solve −1 ≤ 2x + 3 < 7', 'Resuelve −1 ≤ 2x + 3 < 7'], exSteps: [['Subtract 3 everywhere: −4 ≤ 2x < 4', 'Resta 3 en todo: −4 ≤ 2x < 4'], ['Divide by 2: −2 ≤ x < 2', 'Divide entre 2: −2 ≤ x < 2']], exAnswer: '−2 ≤ x < 2',
        callout: ['Healthy ranges work this way: a temperature, a blood-sugar reading, or a safe speed must stay at or above one bound and below another — both at once.', 'Los rangos saludables funcionan así: una temperatura, una lectura de glucosa o una velocidad segura debe mantenerse en un límite o por encima y por debajo de otro, ambos a la vez.'],
        kind: 'numberline', goal: ['Shade the interval −2 ≤ x < 2 on the number line.', 'Sombrea el intervalo −2 ≤ x < 2 en la recta numérica.'], hint: ['Closed at −2, open at 2.', 'Cerrado en −2, abierto en 2.'], params: { mode: 'interval', target: -2, target2: 2, min: -6, max: 6 },
        quiz: eqQuiz('compound-inequalities', [
          ['In −2 < x ≤ 5, is 5 a solution?', 'En −2 < x ≤ 5, ¿es 5 solución?', ['Yes / Sí', 'No / No', 'Only if x = 5 / Solo si x = 5', 'Never / Nunca'], 0, '≤ includes 5.', '≤ incluye el 5.'],
          ['Solve: 1 < x + 2 < 6', 'Resuelve: 1 < x + 2 < 6', ['−1 < x < 4', '3 < x < 8', '−1 < x < 8', '1 < x < 4'], 0, 'Subtract 2 everywhere.', 'Resta 2 en todo.'],
          ['Which value satisfies −3 ≤ x < 1?', '¿Qué valor cumple −3 ≤ x < 1?', ['1', '−4', '0', '2'], 2, '0 is between −3 (included) and 1 (excluded).', '0 está entre −3 (incluido) y 1 (excluido).'],
          ['Solve: −6 ≤ 3x ≤ 12', 'Resuelve: −6 ≤ 3x ≤ 12', ['−2 ≤ x ≤ 4', '−6 ≤ x ≤ 12', '−18 ≤ x ≤ 36', '2 ≤ x ≤ 4'], 0, 'Divide all parts by 3.', 'Divide todo entre 3.'],
          ['A "normal" temp T: 97 ≤ T ≤ 99. Is 99.5 normal?', 'Temperatura «normal» T: 97 ≤ T ≤ 99. ¿Es 99.5 normal?', ['Yes / Sí', 'No / No', 'Only at 99 / Solo en 99', 'Always / Siempre'], 1, '99.5 > 99, outside the range.', '99.5 > 99, fuera del rango.'],
        ]),
      }),
      mk({
        id: '3.4', unitId: 'u3', skill: 'inequality-word-problems', minutes: 14,
        title: ['Inequality Word Problems', 'Problemas verbales con desigualdades'], objective: ['Model budgets and limits with inequalities.', 'Modelar presupuestos y límites con desigualdades.'],
        teachEn: 'Words like "at most", "no more than", "at least", and "under" signal inequalities, not equations. A $60 budget for $12 items means 12x ≤ 60.', teachEs: 'Palabras como «como máximo», «no más de», «al menos» y «menos de» indican desigualdades, no ecuaciones. Un presupuesto de $60 para artículos de $12 es 12x ≤ 60.',
        teach2En: 'Solve, then interpret: 12x ≤ 60 gives x ≤ 5 — you can buy at most 5 items. Whole-number contexts round down, never up past the limit.', teach2Es: 'Resuelve e interpreta: 12x ≤ 60 da x ≤ 5: puedes comprar como máximo 5 artículos. En contextos de números enteros se redondea hacia abajo, nunca sobre el límite.',
        exTitle: ['How many $12 items fit a $60 budget?', '¿Cuántos artículos de $12 caben en $60?'], exSteps: [['Model: 12x ≤ 60', 'Modelo: 12x ≤ 60'], ['Divide: x ≤ 5 items', 'Divide: x ≤ 5 artículos']], exAnswer: 'x ≤ 5',
        callout: ['If the math says 5.7 items, the real answer is 5 — context rounds for you.', 'Si el cálculo dice 5.7 artículos, la respuesta real es 5: el contexto redondea.'],
        kind: 'budget', goal: ['Adjust items purchased so the total stays within the $60 budget.', 'Ajusta los artículos comprados para que el total quede dentro de los $60.'], hint: ['Each item costs $12. Stay at or under $60.', 'Cada artículo cuesta $12. Mantente en $60 o menos.'], params: { mode: 'ceiling', target: 60, fixed: 0, per: 12 },
        quiz: eqQuiz('inequality-word-problems', [
          ['"At most 10" means:', '«Como máximo 10» significa:', ['x > 10', 'x ≥ 10', 'x ≤ 10', 'x < 10'], 2, 'At most = ≤.', '«Como máximo» = ≤.'],
          ['You need at least $200 saved, saving $25/week. Weeks w?', 'Necesitas ahorrar al menos $200, $25/semana. ¿Semanas w?', ['25w < 200', '25w ≥ 200', '25w ≤ 200', 'w ≥ 200'], 1, 'At least: 25w ≥ 200 → w ≥ 8.', 'Al menos: 25w ≥ 200 → w ≥ 8.'],
          ['A van holds at most 8 people. Inequality?', 'Una furgoneta lleva como máximo 8 personas. ¿Desigualdad?', ['p ≥ 8', 'p > 8', 'p ≤ 8', 'p < 8'], 2, 'Capacity is a maximum: p ≤ 8.', 'La capacidad es un máximo: p ≤ 8.'],
          ['Spend under $50 on $8 coffees: max whole coffees?', 'Gastar menos de $50 en cafés de $8: ¿máximo de cafés enteros?', ['7', '6', '8', '5'], 1, '8c < 50 → c < 6.25 → 6 coffees.', '8c < 50 → c < 6.25 → 6 cafés.'],
          ['Elevator limit 1,000 lb. Four 180-lb people + x lb cargo?', 'Límite de ascensor 1,000 lb. Cuatro personas de 180 lb + x lb de carga?', ['x ≤ 280', 'x ≤ 720', 'x ≥ 280', 'x = 280'], 0, '720 + x ≤ 1000 → x ≤ 280 lb.', '720 + x ≤ 1000 → x ≤ 280 lb.'],
        ]),
      }),
    ],
  },
]
