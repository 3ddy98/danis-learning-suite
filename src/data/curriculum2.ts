import { L, type KeyPoint, type LearnVisualItem, type Lesson, type Question, type Unit } from '../types'

let n = 1000
const q = (skill: string, en: string, es: string, choices: [string, string][], answer: number, exEn: string, exEs: string, d: 1 | 2 | 3 = 1): Question =>
  ({ id: `q${++n}`, skill, prompt: L(en, es), choices: choices.map(([a, b]) => L(a, b)), answer, explanation: L(exEn, exEs), difficulty: d })
const C = (s: string): [string, string] => [s, s]

interface Spec {
  id: string; unitId: string; skill: string; minutes: number
  title: [string, string]; objective: [string, string]
  teach: [string, string][]
  visuals: LearnVisualItem[]
  keyPoints: [[string, string], [string, string]][]
  watchOut: [string, string]
  exTitle: [string, string]; exSteps: [string, string][]; exAnswer: string
  callout: [string, string]
  kind: Lesson['interactive']['kind']; goal: [string, string]; hint: [string, string]
  params: Lesson['interactive']['params']
  quiz: Question[]
}
function mk(s: Spec): Lesson {
  const keyPoints: KeyPoint[] = s.keyPoints.map(([lbl, txt]) => ({ label: L(...lbl), text: L(...txt) }))
  return {
    id: s.id, unitId: s.unitId, skill: s.skill, minutes: s.minutes,
    title: L(...s.title), objective: L(...s.objective),
    teach: s.teach.map(([en, es]) => L(en, es)),
    visuals: s.visuals,
    keyPoints,
    watchOut: L(...s.watchOut),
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
        title: ['One-Step Equations', 'Ecuaciones de un paso'],
        objective: ['Solve one-step equations with addition, subtraction, multiplication, or division using inverse operations.', 'Resolver ecuaciones de un paso con suma, resta, multiplicación o división mediante operaciones inversas.'],
        teach: [
          [
            'An equation states that two sides have the exact same value, like two pans on a level balance scale. A solution is the number for x that keeps the sentence true. To get x alone, undo the operation attached to x using its inverse operation — and apply that exact same change to both sides.',
            'Una ecuación afirma que ambos lados tienen exactamente el mismo valor, como dos platillos nivelados en una balanza. Una solución es el número para x que hace verdadera la igualdad. Para dejar x sola, deshaz la operación aplicada a x usando su operación inversa y aplica exactamente el mismo cambio en ambos lados.',
          ],
          [
            'Every one-step equation uses one of four inverse pairs — addition undoes subtraction (opposites add to 0), and multiplication undoes division (equal factors divide to 1):',
            'Toda ecuación de un paso usa uno de cuatro pares inversos: la suma deshace la resta (los opuestos suman 0) y la multiplicación deshace la división (factores iguales se dividen en 1):',
          ],
          [
            'Before acting, ask: "What is happening to x, and what undoes it?" Then substitute your answer back into the original equation to confirm both sides match — in "you spent $8 from x and have $17 left", x − 8 = 17 adds 8 to both sides for x = $25 (check: 25 − 8 = 17).',
            'Antes de actuar, pregúntate: «¿qué se le está haciendo a x y qué lo deshace?». Luego sustituye tu respuesta en la ecuación original para verificar que ambos lados coincidan: en «gastaste $8 de x y te quedan $17», x − 8 = 17 suma 8 en ambos lados para dar x = $25 (comprobación: 25 − 8 = 17).',
          ],
        ],
        visuals: [
          {
            after: 1,
            graphic: {
              kind: 'compare',
              title: L('The four one-step inverse operations', 'Las cuatro operaciones inversas de un paso'),
              cols: [
                {
                  heading: L('Undo + with −', 'Deshaz + con −'),
                  tone: 'accent',
                  steps: [
                    { parts: ['x + 7', '15'], op: '−7' },
                    { parts: ['x', '8'], badge: { tone: 'good', text: L('8 + 7 = 15', '8 + 7 = 15') } },
                  ],
                },
                {
                  heading: L('Undo − with +', 'Deshaz − con +'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['x − 3', '10'], op: '+3' },
                    { parts: ['x', '13'], badge: { tone: 'good', text: L('13 − 3 = 10', '13 − 3 = 10') } },
                  ],
                },
                {
                  heading: L('Undo × with ÷', 'Deshaz × con ÷'),
                  tone: 'accent',
                  steps: [
                    { parts: ['4x', '20'], op: '÷4' },
                    { parts: ['x', '5'], badge: { tone: 'good', text: L('4(5) = 20', '4(5) = 20') } },
                  ],
                },
                {
                  heading: L('Undo ÷ with ×', 'Deshaz ÷ con ×'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['x/4', '6'], op: '×4' },
                    { parts: ['x', '24'], badge: { tone: 'good', text: L('24/4 = 6', '24/4 = 6') } },
                  ],
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Undo + with −', 'Deshaz + con −'], ['In x + 5 = 12, subtract 5 from both sides (+5 − 5 = 0) to get x = 7.', 'En x + 5 = 12, resta 5 en ambos lados (+5 − 5 = 0) y obtienes x = 7.']],
          [['Undo − with +', 'Deshaz − con +'], ['In x − 3 = 10, add 3 to both sides (−3 + 3 = 0) to get x = 13.', 'En x − 3 = 10, suma 3 en ambos lados (−3 + 3 = 0) y obtienes x = 13.']],
          [['Undo × with ÷', 'Deshaz × con ÷'], ['In 3x = 21, divide both sides by 3 (3/3 = 1) to get x = 7.', 'En 3x = 21, divide ambos lados entre 3 (3/3 = 1) y obtienes x = 7.']],
          [['Undo ÷ with ×', 'Deshaz ÷ con ×'], ['In x/4 = 6, multiply both sides by 4 to get x = 24.', 'En x/4 = 6, multiplica ambos lados por 4 y obtienes x = 24.']],
        ],
        watchOut: [
          'Do not repeat the operation already in the equation instead of undoing it. In x − 3 = 10, subtracting 3 gives 7 (and 7 − 3 = 4 ≠ 10); in x/4 = 6, dividing 6 by 4 gives 1.5 instead of multiplying to get 24.',
          'No repitas la misma operación que ya aparece en la ecuación en vez de deshacerla. En x − 3 = 10, restar 3 da 7 (y 7 − 3 = 4 ≠ 10); en x/4 = 6, dividir 6 entre 4 da 1.5 en lugar de multiplicar para obtener 24.',
        ],
        exTitle: ['Solve x + 7 = 15', 'Resuelve x + 7 = 15'],
        exSteps: [
          ['Subtract 7 from both sides: x = 15 − 7 = 8', 'Resta 7 en ambos lados: x = 15 − 7 = 8'],
          ['Check by substituting 8: 8 + 7 = 15 ✓', 'Comprueba sustituyendo 8: 8 + 7 = 15 ✓'],
        ],
        exAnswer: 'x = 8',
        callout: ['Golden rule of equations: whatever operation you apply to one side, apply the exact same operation to the other side — then substitute back to check.', 'Regla de oro de las ecuaciones: cualquier operación que apliques en un lado, aplícala exactamente igual en el otro, y luego sustituye para comprobar.'],
        kind: 'balance', goal: ['Use inverse operations on the Balance Lab to isolate x in x + 7 = 15.', 'Usa operaciones inversas en el Laboratorio de Balanza para aislar x en x + 7 = 15.'], hint: ['Subtract the same amount from both pans.', 'Resta la misma cantidad de ambos platillos.'], params: { a: 1, b: 7, c: 15 },
        quiz: eqQuiz('one-step-equations', [
          ['Solve: x + 5 = 12', 'Resuelve: x + 5 = 12', ['x = 7', 'x = 17', 'x = 5', 'x = 60'], 0, 'Undo +5 by subtracting 5 from both sides: x = 12 − 5 = 7.', 'Deshaz +5 restando 5 en ambos lados: x = 12 − 5 = 7.'],
          ['Solve: x − 3 = 10', 'Resuelve: x − 3 = 10', ['x = 7', 'x = 13', 'x = 3', 'x = 30'], 1, 'Undo −3 by adding 3 to both sides: x = 10 + 3 = 13.', 'Deshaz −3 sumando 3 en ambos lados: x = 10 + 3 = 13.'],
          ['Solve: 3x = 21', 'Resuelve: 3x = 21', ['x = 24', 'x = 18', 'x = 7', 'x = 63'], 2, 'Undo multiplying by 3 by dividing both sides by 3: x = 21 ÷ 3 = 7.', 'Deshaz la multiplicación dividiendo ambos lados entre 3: x = 21 ÷ 3 = 7.'],
          ['Solve: x/4 = 6', 'Resuelve: x/4 = 6', ['x = 10', 'x = 24', 'x = 2', 'x = 1.5'], 1, 'Undo dividing by 4 by multiplying both sides by 4: x = 6 × 4 = 24.', 'Deshaz la división multiplicando ambos lados por 4: x = 6 × 4 = 24.'],
          ['You had some money, spent $8, and have $17 left. Equation for the start?', 'Tenías dinero, gastaste $8 y te quedan $17. ¿Ecuación del inicio?', ['x + 8 = 17', 'x − 8 = 17', '8x = 17', 'x/8 = 17'], 1, 'Starting amount x minus $8 spent equals $17 left: x − 8 = 17 (so x = $25).', 'Cantidad inicial x menos $8 gastados iguala $17 que quedan: x − 8 = 17 (x = $25).'],
        ]),
      }),
      { ...mk({
        id: '2.2', unitId: 'u2', skill: 'two-step-equations', minutes: 14,
        title: ['Two-Step Equations', 'Ecuaciones de dos pasos'],
        objective: ['Solve two-step equations like ax + b = c and x/a + b = c by undoing operations in reverse order.', 'Resolver ecuaciones de dos pasos como ax + b = c y x/a + b = c deshaciendo operaciones en orden inverso.'],
        teach: [
          [
            'In a two-step equation like 3x + 5 = 20, two operations were built around x: first ×3, then +5. Isolating x works like unwrapping a package — peel off the outer constant layer first, then undo the multiplication:',
            'En una ecuación de dos pasos como 3x + 5 = 20 se aplicaron dos operaciones sobre x: primero ×3 y luego +5. Aislar x funciona como desenvolver un paquete: quita primero la capa exterior (+5) y después deshaz la multiplicación:',
          ],
          [
            'Why undo addition or subtraction first? Dividing 3x + 5 = 20 by 3 right away is only valid if you divide every term, creating fractions (x + 5/3 = 20/3). Removing the loose constant first keeps every step whole and clean — PEMDAS in reverse.',
            '¿Por qué deshacer sumas o restas primero? Dividir 3x + 5 = 20 entre 3 al principio solo es válido si divides cada término, lo que crea fracciones (x + 5/3 = 20/3). Quitar primero la constante suelta mantiene cada paso entero y limpio: PEMDAS al revés.',
          ],
          [
            'The exact same two-step rhythm handles equations with division and equations with negative coefficients (remember to divide by the negative sign too!):',
            'Exactamente el mismo ritmo de dos pasos resuelve ecuaciones con división y ecuaciones con coeficientes negativos (¡recuerda dividir también entre el signo negativo!):',
          ],
        ],
        visuals: [
          {
            after: 0,
            graphic: {
              kind: 'ladder',
              title: L('Unwrap in reverse: 3x + 5 = 20', 'Desenvuelve al revés: 3x + 5 = 20'),
              steps: [
                { parts: ['3x + 5', '20'], op: '−5', note: L('Subtract 5 from both sides', 'Resta 5 en ambos lados') },
                { parts: ['3x', '15'], op: '÷3', note: L('Divide both sides by 3', 'Divide ambos lados entre 3') },
                { parts: ['x', '5'] },
              ],
              check: L('Check: 3(5) + 5 = 15 + 5 = 20', 'Comprobación: 3(5) + 5 = 15 + 5 = 20'),
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('Division & negative coefficients follow the same rhythm', 'División y coeficientes negativos siguen el mismo ritmo'),
              cols: [
                {
                  heading: L('With division: x/2 + 1 = 7', 'Con división: x/2 + 1 = 7'),
                  tone: 'accent',
                  steps: [
                    { parts: ['x/2 + 1', '7'], op: '−1', note: L('Subtract 1', 'Resta 1') },
                    { parts: ['x/2', '6'], op: '×2', note: L('Multiply by 2', 'Multiplica por 2') },
                    { parts: ['x', '12'], badge: { tone: 'good', text: L('12/2 + 1 = 7', '12/2 + 1 = 7') } },
                  ],
                },
                {
                  heading: L('Negative coefficient: −2x + 8 = 0', 'Coeficiente negativo: −2x + 8 = 0'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['−2x + 8', '0'], op: '−8', note: L('Subtract 8', 'Resta 8') },
                    { parts: ['−2x', '−8'], op: '÷(−2)', note: L('Divide by −2', 'Divide entre −2') },
                    { parts: ['x', '4'], badge: { tone: 'good', text: L('−2(4) + 8 = 0', '−2(4) + 8 = 0') } },
                  ],
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Step 1 — undo + or −', 'Paso 1: deshaz + o −'], ['Remove the standalone constant term from the variable\'s side first.', 'Elimina primero el término constante suelto en el lado de la variable.']],
          [['Step 2 — undo × or ÷', 'Paso 2: deshaz × o ÷'], ['Divide by the coefficient (or multiply away the denominator) on both sides.', 'Divide entre el coeficiente (o multiplica para quitar el denominador) en ambos lados.']],
          [['Keep negative signs together', 'Conserva el signo negativo'], ['In −2x = −8, divide both sides by −2, not +2, so x becomes positive: x = 4.', 'En −2x = −8, divide ambos lados entre −2, no +2, para que x quede positiva: x = 4.']],
          [['Check in the original', 'Comprueba en la original'], ['Substitute your answer into the very first equation to catch any sign or arithmetic slip.', 'Sustituye tu respuesta en la ecuación inicial para detectar cualquier error de signo o cálculo.']],
        ],
        watchOut: [
          'Do not forget the minus sign on a negative coefficient, and do not divide only part of a side. In −2x = −8, dividing by 2 leaves −x = −4 (unfinished!); dividing both sides by −2 gives x = 4.',
          'No olvides el signo menos de un coeficiente negativo ni dividas solo una parte de un lado. En −2x = −8, dividir entre 2 deja −x = −4 (¡sin terminar!); dividir ambos lados entre −2 da x = 4.',
        ],
        exTitle: ['Solve 3x + 5 = 20', 'Resuelve 3x + 5 = 20'],
        exSteps: [
          ['Subtract 5 from both sides: 3x = 15', 'Resta 5 en ambos lados: 3x = 15'],
          ['Divide both sides by 3: x = 5', 'Divide ambos lados entre 3: x = 5'],
          ['Check by substituting 5: 3(5) + 5 = 20 ✓', 'Comprueba sustituyendo 5: 3(5) + 5 = 20 ✓'],
        ],
        exAnswer: 'x = 5',
        callout: ['Reverse PEMDAS: when isolating x, undo addition and subtraction before undoing multiplication and division.', 'PEMDAS inverso: al aislar x, deshaz sumas y restas antes de deshacer multiplicaciones y divisiones.'],
        kind: 'balance', goal: ['Isolate x in 3x + 5 = 20 using two inverse steps.', 'Aísla x en 3x + 5 = 20 con dos pasos inversos.'], hint: ['First remove the +5, then split into 3 groups.', 'Primero quita el +5, luego divide en 3 grupos.'], params: { left: ['3x', '5'], right: ['20'] },
        quiz: eqQuiz('two-step-equations', [
          ['Solve: 2x + 4 = 14', 'Resuelve: 2x + 4 = 14', ['x = 5', 'x = 9', 'x = 7', 'x = 4'], 0, 'Subtract 4 from both sides (2x = 10), then divide both sides by 2: x = 5.', 'Resta 4 en ambos lados (2x = 10) y divide entre 2: x = 5.'],
          ['Solve: 5x − 3 = 12', 'Resuelve: 5x − 3 = 12', ['x = 3', 'x = 9', 'x = 1.8', 'x = 5'], 0, 'Add 3 to both sides (5x = 15), then divide both sides by 5: x = 3.', 'Suma 3 en ambos lados (5x = 15) y divide entre 5: x = 3.'],
          ['Solve: x/2 + 1 = 7', 'Resuelve: x/2 + 1 = 7', ['x = 16', 'x = 12', 'x = 3', 'x = 6'], 1, 'Subtract 1 from both sides (x/2 = 6), then multiply both sides by 2: x = 12.', 'Resta 1 en ambos lados (x/2 = 6) y multiplica por 2: x = 12.'],
          ['Solve: −2x + 8 = 0', 'Resuelve: −2x + 8 = 0', ['x = −4', 'x = 4', 'x = 8', 'x = 0'], 1, 'Subtract 8 from both sides (−2x = −8), then divide both sides by −2: x = 4.', 'Resta 8 en ambos lados (−2x = −8) y divide entre −2: x = 4.'],
          ['A gym: $20 sign-up + $10/month = $70 total. Months?', 'Gimnasio: $20 inscripción + $10/mes = $70 total. ¿Meses?', ['9', '5', '7', '2'], 1, 'Model as 20 + 10m = 70. Subtract 20 (10m = 50), then divide by 10: m = 5 months.', 'Modela como 20 + 10m = 70. Resta 20 (10m = 50) y divide entre 10: m = 5 meses.'],
        ]),
      }), examples: TWO_STEP, figure: TWO_STEP_FIGURE },
      mk({
        id: '2.3', unitId: 'u2', skill: 'multi-step-equations', minutes: 16,
        title: ['Multi-Step & Variables on Both Sides', 'Varios pasos y variables en ambos lados'],
        objective: ['Simplify both sides, gather variable terms onto one side, solve multi-step equations, and recognize special cases.', 'Simplificar ambos lados, reunir términos con variable en un lado, resolver ecuaciones de varios pasos y reconocer casos especiales.'],
        teach: [
          [
            'When the variable appears on both sides, your first goal is to eliminate the variable term from one side so you are left with a familiar two-step equation. Subtracting the smaller x-term from both sides usually keeps the remaining coefficient positive:',
            'Cuando la variable aparece en ambos lados, tu primer objetivo es eliminar el término con variable de uno de los lados para llegar a una ecuación conocida de dos pasos. Restar el término menor en x en ambos lados suele mantener positivo el coeficiente restante:',
          ],
          [
            'If parentheses or ungrouped like terms appear, simplify each side on its own before working across the = sign — distribute first, then gather x-terms. When parentheses stand alone on one side (like 2(x + 3) = 14), you can also choose a shortcut and divide first:',
            'Si hay paréntesis o términos semejantes sin agrupar, simplifica cada lado por separado antes de operar a ambos lados de =: distribuye primero y luego reúne los términos con x. Cuando un paréntesis está solo en un lado (como 2(x + 3) = 14), también puedes elegir un atajo y dividir primero:',
          ],
          [
            'Occasionally, collecting x-terms eliminates x from both sides at once. When that happens, read the statement left behind: a false statement means no solution, while an always-true statement means every real number works:',
            'A veces, al reunir las x, la variable desaparece de ambos lados a la vez. Cuando eso ocurra, lee la igualdad que queda: una igualdad falsa indica que no hay solución, mientras una siempre verdadera indica que sirve cualquier número real:',
          ],
        ],
        visuals: [
          {
            after: 0,
            graphic: {
              kind: 'ladder',
              title: L('Gather x on one side, then solve: 5x + 3 = 3x + 11', 'Reúne x en un lado y resuelve: 5x + 3 = 3x + 11'),
              steps: [
                { parts: ['5x + 3', '3x + 11'], op: '−3x', note: L('Subtract 3x from both sides', 'Resta 3x en ambos lados') },
                { parts: ['2x + 3', '11'], op: '−3', note: L('Subtract 3 from both sides', 'Resta 3 en ambos lados') },
                { parts: ['2x', '8'], op: '÷2', note: L('Divide both sides by 2', 'Divide ambos lados entre 2') },
                { parts: ['x', '4'] },
              ],
              check: L('Check: 5(4) + 3 = 23 and 3(4) + 11 = 23', 'Comprobación: 5(4) + 3 = 23 y 3(4) + 11 = 23'),
            },
          },
          {
            after: 1,
            graphic: {
              kind: 'arcs',
              title: L('Parentheses first: distribute in 3(x − 2) = 2x + 4', 'Paréntesis primero: distribuye en 3(x − 2) = 2x + 4'),
              factor: '3',
              terms: ['x', '− 2'],
              products: ['3 · x', '3 · (−2)'],
              rest: '= 2x + 4',
              result: '3x − 6 = 2x + 4   →   x = 10',
              caption: L('After distributing, subtract 2x from both sides (x − 6 = 4), then add 6 (x = 10).', 'Tras distribuir, resta 2x en ambos lados (x − 6 = 4) y luego suma 6 (x = 10).'),
            },
          },
          {
            after: 1,
            graphic: {
              kind: 'compare',
              title: L('Two valid strategies for 2(x + 3) = 14', 'Dos estrategias válidas para 2(x + 3) = 14'),
              cols: [
                {
                  heading: L('Way A: Distribute first', 'Camino A: Distribuye primero'),
                  tone: 'accent',
                  steps: [
                    { parts: ['2(x + 3)', '14'], ops: ['2·x + 2·3', null], note: L('Distribute 2', 'Distribuye el 2') },
                    { parts: ['2x + 6', '14'], op: '−6' },
                    { parts: ['2x', '8'], op: '÷2' },
                    { parts: ['x', '4'], badge: { tone: 'good', text: L('3 steps', '3 pasos') } },
                  ],
                },
                {
                  heading: L('Way B: Divide by 2 first', 'Camino B: Divide entre 2 primero'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['2(x + 3)', '14'], op: '÷2', note: L('14 divides evenly by 2', '14 es divisible entre 2') },
                    { parts: ['x + 3', '7'], op: '−3' },
                    { parts: ['x', '4'], badge: { tone: 'good', text: L('2 steps!', '¡2 pasos!') } },
                  ],
                },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('Special cases when x vanishes from both sides', 'Casos especiales cuando x desaparece de ambos lados'),
              cols: [
                {
                  heading: L('No solution', 'Sin solución'),
                  tone: 'bad',
                  steps: [
                    { parts: ['6x + 1', '6x + 9'], op: '−6x' },
                    { parts: ['1', '9'], badge: { tone: 'bad', text: L('False → No solution', 'Falso → Sin solución') } },
                  ],
                  footer: L('No value of x can ever make 1 equal 9.', 'Ningún valor de x puede hacer que 1 sea igual a 9.'),
                },
                {
                  heading: L('All real numbers', 'Todos los reales'),
                  tone: 'good',
                  steps: [
                    { parts: ['2(x + 3)', '2x + 6'] },
                    { parts: ['2x + 6', '2x + 6'], op: '−2x' },
                    { parts: ['6', '6'], badge: { tone: 'good', text: L('Always true → All numbers', 'Siempre cierto → Todos') } },
                  ],
                  footer: L('Both sides are identical for every x.', 'Ambos lados son idénticos para cualquier x.'),
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['1. Simplify each side', '1. Simplifica cada lado'], ['Distribute parentheses and combine like terms on the same side before working across =.', 'Distribuye paréntesis y combina términos semejantes en un mismo lado antes de operar a ambos lados de =.']],
          [['2. Collect variable terms', '2. Reúne las variables'], ['Add or subtract a variable term from both sides so x appears on only one side.', 'Suma o resta un término con variable en ambos lados para que x quede en un solo lado.']],
          [['3. Two ways with a(x + b) = c', '3. Dos caminos en a(x + b) = c'], ['Either distribute a first, or divide both sides by a when c divides evenly.', 'Distribuye a primero, o divide ambos lados entre a si c es múltiplo exacto.']],
          [['4. Special outcomes', '4. Casos especiales'], ['False statement (1 = 9) means no solution; always-true statement (6 = 6) means all numbers.', 'Igualdad falsa (1 = 9) significa sin solución; siempre verdadera (6 = 6), todos los números.']],
        ],
        watchOut: [
          'Do not say "move 3x over" and accidentally add 3x instead of subtracting it — and if x vanishes in 6x + 1 = 6x + 9, the answer is not x = 0 or x = 8; the false line 1 = 9 proves there is no solution.',
          'No digas «pasa el 3x» y termines sumando 3x en vez de restarlo; y si x desaparece en 6x + 1 = 6x + 9, la respuesta no es x = 0 ni x = 8: la línea falsa 1 = 9 demuestra que no hay solución.',
        ],
        exTitle: ['Solve 5x + 3 = 3x + 11', 'Resuelve 5x + 3 = 3x + 11'],
        exSteps: [
          ['Subtract 3x from both sides: 2x + 3 = 11', 'Resta 3x en ambos lados: 2x + 3 = 11'],
          ['Subtract 3 from both sides: 2x = 8', 'Resta 3 en ambos lados: 2x = 8'],
          ['Divide both sides by 2: x = 4 ✓', 'Divide ambos lados entre 2: x = 4 ✓'],
        ],
        exAnswer: 'x = 4',
        callout: ['Simplify each side, gather x-terms onto one side by adding or subtracting on both sides, then finish as a two-step equation.', 'Simplifica cada lado, reúne los términos con x en un solo lado sumando o restando en ambos lados y termina como una ecuación de dos pasos.'],
        kind: 'balance', goal: ['Gather x-terms on one side of the balance and solve 5x + 3 = 3x + 11.', 'Reúne los términos x en un lado de la balanza y resuelve 5x + 3 = 3x + 11.'], hint: ['Remove 3x from both sides first.', 'Quita 3x de ambos lados primero.'], params: { a: 5, b: 3, c: 11, a2: 3 },
        quiz: eqQuiz('multi-step-equations', [
          ['Solve: 4x + 2 = 2x + 10', 'Resuelve: 4x + 2 = 2x + 10', ['x = 4', 'x = 6', 'x = 2', 'x = 8'], 0, 'Subtract 2x from both sides (2x + 2 = 10), subtract 2 (2x = 8), divide by 2: x = 4.', 'Resta 2x en ambos lados (2x + 2 = 10), resta 2 (2x = 8) y divide entre 2: x = 4.'],
          ['Solve: 2(x + 3) = 14', 'Resuelve: 2(x + 3) = 14', ['x = 7', 'x = 4', 'x = 5', 'x = 10'], 1, 'Distribute to get 2x + 6 = 14 (or divide by 2 to get x + 3 = 7); either way x = 4.', 'Distribuye para obtener 2x + 6 = 14 (o divide entre 2: x + 3 = 7); en ambos casos x = 4.'],
          ['Solve: 7x − 5 = 2x + 20', 'Resuelve: 7x − 5 = 2x + 20', ['x = 5', 'x = 3', 'x = 15', 'x = 25'], 0, 'Subtract 2x from both sides (5x − 5 = 20), add 5 (5x = 25), divide by 5: x = 5.', 'Resta 2x en ambos lados (5x − 5 = 20), suma 5 (5x = 25) y divide entre 5: x = 5.'],
          ['Solve: 3(x − 2) = 2x + 4', 'Resuelve: 3(x − 2) = 2x + 4', ['x = 2', 'x = 10', 'x = 6', 'x = −2'], 1, 'Distribute 3: 3x − 6 = 2x + 4. Subtract 2x (x − 6 = 4), then add 6: x = 10.', 'Distribuye el 3: 3x − 6 = 2x + 4. Resta 2x (x − 6 = 4) y suma 6: x = 10.'],
          ['Solve: 6x + 1 = 6x + 9', 'Resuelve: 6x + 1 = 6x + 9', ['x = 8', 'No solution / Sin solución', 'x = 0', 'All numbers / Todos los números'], 1, 'Subtracting 6x from both sides leaves 1 = 9, which is false — so there is no solution.', 'Al restar 6x en ambos lados queda 1 = 9, que es falso: no tiene solución.'],
        ]),
      }),
      mk({
        id: '2.4', unitId: 'u2', skill: 'equation-word-problems', minutes: 15,
        title: ['Equations from Word Problems', 'Ecuaciones desde problemas verbales'],
        objective: ['Translate real-world descriptions into linear equations, solve them, and state answers with units.', 'Traducir situaciones reales a ecuaciones lineales, resolverlas y expresar la respuesta con unidades.'],
        teach: [
          [
            'Turning a word problem into an equation follows four steady steps: (1) name the unknown with a letter, (2) translate each phrase into an expression, (3) link equal quantities with =, and (4) solve and answer in a complete sentence with units.',
            'Convertir un problema verbal en una ecuación sigue cuatro pasos firmes: (1) nombra la incógnita con una letra, (2) traduce cada frase en una expresión, (3) une con = las cantidades equivalentes y (4) resuelve y responde con palabras y unidades.',
          ],
          [
            'Read the full relationship instead of blindly translating left to right — especially with subtraction! "After spending $35 from x you have $65" writes x − 35 = 65 (x = $100), and "5 less than a number" reverses the order:',
            'Lee la relación completa en vez de traducir a ciegas de izquierda a derecha, ¡sobre todo en restas! «Tras gastar $35 de x te quedan $65» se escribe x − 35 = 65 (x = $100), y «5 menos que un número» invierte el orden:',
          ],
          [
            'When a problem mentions two related unknowns — such as two consecutive integers — reuse ONE variable (x and x + 1) instead of introducing a second letter:',
            'Cuando un problema menciona dos incógnitas relacionadas —como dos enteros consecutivos—, reutiliza UNA sola variable (x y x + 1) en lugar de introducir una segunda letra:',
          ],
        ],
        visuals: [
          { after: 1, graphic: { kind: 'diagram', title: L('Subtraction order reverses "less than"', 'El orden de la resta invierte «menos que»'), variant: 'sub-order' } },
          {
            after: 2,
            graphic: {
              kind: 'ladder',
              title: L('Two consecutive numbers sum to 25 (let them be x and x + 1)', 'Dos números consecutivos suman 25 (sean x y x + 1)'),
              steps: [
                { parts: ['x + (x + 1)', '25'], ops: ['x + x = 2x', null], note: L('Combine like terms on the left', 'Combina términos semejantes') },
                { parts: ['2x + 1', '25'], op: '−1', note: L('Subtract 1 from both sides', 'Resta 1 en ambos lados') },
                { parts: ['2x', '24'], op: '÷2', note: L('Divide both sides by 2', 'Divide ambos lados entre 2') },
                { parts: ['x', '12'], badge: { tone: 'good', text: L('Numbers: 12 and 13', 'Números: 12 y 13') } },
              ],
              check: L('Check in the story: 12 + 13 = 25', 'Comprobación en la historia: 12 + 13 = 25'),
            },
          },
        ],
        keyPoints: [
          [['Four-step routine', 'Rutina de cuatro pasos'], ['Name x → translate each phrase → set equal with = → solve and check in the story.', 'Nombra x → traduce cada frase → iguala con = → resuelve y comprueba en la historia.']],
          [['Subtraction order', 'Orden en la resta'], ['"7 less than x" and "spend $35 from x" both put x first: x − 7 and x − 35.', '«7 menos que x» y «gastar $35 de x» ponen ambos a x primero: x − 7 y x − 35.']],
          [['Two linked unknowns', 'Dos incógnitas relacionadas'], ['Consecutive integers are x and x + 1; "twice as much" uses x and 2x.', 'Dos enteros consecutivos son x y x + 1; «el doble» usa x y 2x.']],
          [['Answer in context', 'Responde en contexto'], ['Attach the unit ($100, 9 weeks) and verify it fits every fact in the problem.', 'Añade la unidad ($100, 9 semanas) y verifica que encaje con todos los datos del enunciado.']],
        ],
        watchOut: [
          'Do not translate "less than" in left-to-right word order ("5 less than x" is x − 5, not 5 − x), and do not forget to add BOTH consecutive numbers in x + (x + 1) = 25.',
          'No traduzcas «menos que» de izquierda a derecha («5 menos que x» es x − 5, no 5 − x), ni olvides sumar ambos números consecutivos en x + (x + 1) = 25.',
        ],
        exTitle: ['Twice a number plus 5 is 21', 'El doble de un número más 5 es 21'],
        exSteps: [
          ['Name x and translate: 2x + 5 = 21', 'Nombra x y traduce: 2x + 5 = 21'],
          ['Subtract 5 from both sides: 2x = 16', 'Resta 5 en ambos lados: 2x = 16'],
          ['Divide both sides by 2: x = 8', 'Divide ambos lados entre 2: x = 8'],
        ],
        exAnswer: 'x = 8',
        callout: ['Always finish with a sentence in context — "The number is 8" or "You started with $100" — and check it against the story.', 'Termina siempre con una frase en contexto —«El número es 8» o «Empezaste con $100»— y compruébala en la historia.'],
        kind: 'budget', goal: ['Build the equation for a $70 budget and solve it by adjusting the monthly amount.', 'Construye la ecuación para un presupuesto de $70 y resuélvela ajustando el monto mensual.'], hint: ['Fixed cost plus per-month cost equals the total.', 'Costo fijo más costo por mes iguala el total.'], params: { mode: 'equation', target: 70, fixed: 20, per: 10 },
        quiz: eqQuiz('equation-word-problems', [
          ['Three times a number is 27. The number?', 'El triple de un número es 27. ¿El número?', ['9', '81', '24', '3'], 0, 'Translate "three times a number is 27" as 3x = 27, then divide by 3: x = 9.', 'Traduce «el triple de un número es 27» como 3x = 27 y divide entre 3: x = 9.'],
          ['A number increased by 9 is 20. Equation?', 'Un número aumentado en 9 es 20. ¿Ecuación?', ['9x = 20', 'x + 9 = 20', 'x − 9 = 20', 'x/9 = 20'], 1, '"Increased by 9" adds 9 to the unknown x: x + 9 = 20.', '«Aumentado en 9» suma 9 a la incógnita x: x + 9 = 20.'],
          ['Rent $900 split equally by 4 roommates. Each pays?', 'Renta de $900 dividida entre 4 compañeros. ¿Cada uno paga?', ['$225', '$900', '$450', '$200'], 0, 'Four equal shares make $900: 4x = 900, so x = 900 ÷ 4 = $225 each.', 'Cuatro partes iguales forman $900: 4x = 900, así que x = 900 ÷ 4 = $225 cada uno.'],
          ['After buying a $35 book you have $65. You started with?', 'Tras comprar un libro de $35 tienes $65. ¿Con cuánto empezaste?', ['$30', '$100', '$65', '$35'], 1, 'Starting amount minus $35 equals $65: x − 35 = 65. Add 35 to both sides: x = $100.', 'Monto inicial menos $35 iguala $65: x − 35 = 65. Suma 35 en ambos lados: x = $100.'],
          ['Two consecutive numbers sum to 25. Smaller?', 'Dos números consecutivos suman 25. ¿El menor?', ['13', '12', '25', '11'], 1, 'Let the numbers be x and x + 1: x + (x + 1) = 25 → 2x + 1 = 25 → 2x = 24 → x = 12 (the pair is 12 and 13).', 'Sean los números x y x + 1: x + (x + 1) = 25 → 2x + 1 = 25 → 2x = 24 → x = 12 (el par es 12 y 13).'],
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
        title: ['Graphing Inequalities', 'Graficar desigualdades'],
        objective: ['Read, translate, and graph inequalities on a number line with open and closed endpoints.', 'Leer, traducir y graficar desigualdades en la recta numérica con extremos abiertos y cerrados.'],
        teach: [
          [
            'While an equation pins down one exact number, an inequality describes an entire range of valid values — such as a speed limit (s ≤ 50), a minimum age (a ≥ 18), or every number strictly above 3 (x > 3, which includes 3.01, 4, and 100, though not 3 itself).',
            'Mientras una ecuación fija un único número, una desigualdad describe todo un rango de valores válidos: un límite de velocidad (s ≤ 50), una edad mínima (a ≥ 18) o todo número estrictamente mayor que 3 (x > 3, que incluye 3.01, 4 y 100, aunque no al 3).',
          ],
          [
            'Graphing uses two visual signals: an open circle for strict symbols (<, >) to exclude the endpoint, and a closed circle for inclusive symbols (≤, ≥) to include it. Then shade every number that makes the sentence true:',
            'Graficar usa dos señales visuales: círculo abierto para símbolos estrictos (<, >) cuando el extremo queda fuera, y círculo cerrado para símbolos inclusivos (≤, ≥) cuando queda dentro. Luego sombrea los números que hacen verdadera la desigualdad:',
          ],
          [
            'To verify a graph or check whether a number is a solution, substitute it into the inequality — for x > −1, testing 0 gives 0 > −1 (true!). If the variable sits on the right, like 3 < x, read from the variable ("x is greater than 3"), which graphs identically to x > 3.',
            'Para verificar una gráfica o saber si un número es solución, sustitúyelo en la desigualdad: en x > −1, probar 0 da 0 > −1 (¡verdadero!). Si la variable está a la derecha, como 3 < x, léelo desde la variable («x es mayor que 3»), que se grafica igual que x > 3.',
          ],
        ],
        visuals: [
          { after: 1, graphic: { kind: 'numline', title: L('Open circle (excluded) vs closed circle (included)', 'Círculo abierto (excluido) vs cerrado (incluido)'), variant: 'ineq' } },
        ],
        keyPoints: [
          [['Strict (< or >)', 'Estricta (< o >)'], ['Open circle at the boundary — the endpoint itself is NOT a solution.', 'Círculo abierto en el extremo: el propio límite NO es solución.']],
          [['Inclusive (≤ or ≥)', 'Inclusiva (≤ o ≥)'], ['Closed circle at the boundary — the endpoint IS included as a solution.', 'Círculo cerrado en el extremo: el límite SÍ está incluido como solución.']],
          [['Everyday phrases', 'Frases cotidianas'], ['"At least 18" means a ≥ 18; "at most 50" means s ≤ 50.', '«Al menos 18» significa a ≥ 18; «como máximo 50» significa s ≤ 50.']],
          [['Test a point', 'Prueba un valor'], ['Check an easy number like 0 in the inequality: if true, shade the side with 0.', 'Sustituye un número fácil como 0: si es cierto, sombrea hacia el lado del 0.']],
        ],
        watchOut: [
          'Do not draw a closed circle for x < 5 (5 is not less than 5!), and never follow the arrow of < blindly when the variable is on the right — 2 ≤ x means x ≥ 2, which shades to the right.',
          'No dibujes un círculo cerrado para x < 5 (¡5 no es menor que 5!), ni sigas la punta de < a ciegas si la variable está a la derecha: 2 ≤ x significa x ≥ 2, que se sombrea hacia la derecha.',
        ],
        exTitle: ['Graph x ≥ −1', 'Grafica x ≥ −1'],
        exSteps: [
          ['Mark the boundary: closed circle at −1 because ≥ includes −1', 'Marca el extremo: círculo cerrado en −1 porque ≥ incluye −1'],
          ['Shade the solution side: shade to the right for all numbers greater than −1', 'Sombrea el lado solución: sombrea a la derecha para los números mayores que −1'],
        ],
        exAnswer: 'x ≥ −1',
        callout: ['Open circle = excluded (<, >); closed circle = included (≤, ≥). The shaded arrow marks every number that makes the inequality true.', 'Círculo abierto = excluido (<, >); círculo cerrado = incluido (≤, ≥). La flecha sombreada marca cada número que cumple la desigualdad.'],
        kind: 'numberline', goal: ['Place the boundary for x > 2 and shade the solution side.', 'Ubica el límite para x > 2 y sombrea el lado solución.'], hint: ['Open circle: 2 itself is not a solution.', 'Círculo abierto: 2 no es solución.'], params: { mode: 'inequality', target: 2, min: -5, max: 10 },
        quiz: eqQuiz('graph-inequalities', [
          ['For x < 5, the circle at 5 is:', 'Para x < 5, el círculo en 5 es:', ['Closed / Cerrado', 'Open / Abierto', 'Half-open / Semiabierto', 'No circle / Sin círculo'], 1, 'Strict < excludes the boundary 5, so graph an open circle at 5.', 'El símbolo estricto < excluye el límite 5, así que se usa un círculo abierto.'],
          ['Which inequality matches: closed at 2, shaded right?', '¿Qué desigualdad coincide: cerrado en 2, sombreado a la derecha?', ['x < 2', 'x ≤ 2', 'x ≥ 2', 'x > 2'], 2, 'Closed circle means "or equal to" and shading right means greater: x ≥ 2.', 'Círculo cerrado significa «o igual a» y sombreado a la derecha significa mayor: x ≥ 2.'],
          ['Is 0 a solution of x > −1?', '¿Es 0 solución de x > −1?', ['Yes / Sí', 'No / No', 'Only if x = 0 / Solo si x = 0', 'Never / Nunca'], 0, 'Substitute 0: 0 > −1 is true because 0 lies to the right of −1 on the number line.', 'Sustituye 0: 0 > −1 es verdadero porque 0 está a la derecha de −1 en la recta.'],
          ['"At least 18" as an inequality (age a):', '«Al menos 18» como desigualdad (edad a):', ['a < 18', 'a > 18', 'a ≤ 18', 'a ≥ 18'], 3, '"At least 18" means 18 or older — 18 is included and higher values work: a ≥ 18.', '«Al menos 18» significa 18 o más: incluye 18 y cualquier valor superior: a ≥ 18.'],
          ['Which is NOT a solution of x ≤ 4?', '¿Cuál NO es solución de x ≤ 4?', ['4', '0', '−2', '5'], 3, '4, 0, and −2 are all ≤ 4, but 5 > 4, so 5 fails the inequality.', '4, 0 y −2 cumplen ≤ 4, pero 5 > 4, así que 5 no es solución.'],
        ]),
      }),
      mk({
        id: '3.2', unitId: 'u3', skill: 'solve-inequalities', minutes: 14,
        title: ['Solving Inequalities (the Sign Flip)', 'Resolver desigualdades (el cambio de signo)'],
        objective: ['Solve one- and two-step inequalities and flip the inequality sign whenever multiplying or dividing by a negative.', 'Resolver desigualdades de uno y dos pasos invirtiendo el signo al multiplicar o dividir por un negativo.'],
        teach: [
          [
            'Solving a linear inequality uses the same balance steps as an equation — with ONE crucial exception: whenever you multiply or divide both sides by a negative number, flip the inequality sign (< ↔ >, ≤ ↔ ≥). Thus −2x < 10 divides by −2 and flips to x > −5.',
            'Resolver una desigualdad lineal usa los mismos pasos de equilibrio que una ecuación, con UNA excepción clave: cada vez que multipliques o dividas ambos lados por un número negativo, invierte el signo (< ↔ >, ≤ ↔ ≥). Así, −2x < 10 al dividir entre −2 se invierte a x > −5.',
          ],
          [
            'Why does a negative force a flip? Multiplying or dividing by a negative mirrors the entire number line across 0, swapping left and right:',
            '¿Por qué un negativo obliga a invertir el signo? Multiplicar o dividir por un negativo refleja toda la recta numérica respecto al 0 e intercambia izquierda y derecha:',
          ],
          [
            'Watch two details in multi-step problems: −x ≥ 7 hides a coefficient of −1 (dividing by −1 flips to x ≤ −7), and a negative on the right side alone NEVER triggers a flip unless you actually divide or multiply by a negative:',
            'Cuida dos detalles en problemas de varios pasos: −x ≥ 7 oculta un coeficiente −1 (al dividir entre −1 se invierte a x ≤ −7), y un negativo en el lado derecho NUNCA invierte el signo salvo que dividas o multipliques por un negativo:',
          ],
        ],
        visuals: [
          { after: 1, graphic: { kind: 'numline', title: L('Why multiplying by −1 flips the inequality sign', 'Por qué multiplicar por −1 invierte el signo'), variant: 'flip' } },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('When to flip vs when NOT to flip', 'Cuándo invertir vs cuándo NO invertir'),
              cols: [
                {
                  heading: L('Divide by −4 → FLIP', 'Dividir entre −4 → INVERTIR'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['−4x + 2', '14'], rel: '≤', op: '−2', note: L('Subtract 2 (no flip)', 'Resta 2 (sin invertir)') },
                    { parts: ['−4x', '12'], rel: '≤', op: '÷(−4) ⇄', note: L('Negative divisor → flip!', 'Divisor negativo → ¡invierte!') },
                    { parts: ['x', '−3'], rel: '≥', badge: { tone: 'good', text: L('Flipped ≤ to ≥', '≤ pasó a ≥') } },
                  ],
                },
                {
                  heading: L('Divide by +3 → NO flip', 'Dividir entre +3 → NO invertir'),
                  tone: 'accent',
                  steps: [
                    { parts: ['3x', '−12'], rel: '<', op: '÷3', note: L('Dividing by POSITIVE 3', 'Divides entre 3 POSITIVO') },
                    { parts: ['x', '−4'], rel: '<', badge: { tone: 'info', text: L('Sign stays <', 'El signo sigue <') } },
                  ],
                  footer: L('A negative on the right (−12) does not flip the sign.', 'Un negativo a la derecha (−12) no invierte el signo.'),
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Add or subtract', 'Sumar o restar'], ['Shifts the line without mirroring — NEVER flip the sign.', 'Desplaza la recta sin espejarla: NUNCA inviertas el signo.']],
          [['Multiply or divide by positive', 'Multiplicar o dividir por positivo'], ['Stretches or shrinks the line in place — NEVER flip the sign.', 'Estira o encoge la recta en su lugar: NUNCA inviertas el signo.']],
          [['Multiply or divide by negative', 'Multiplicar o dividir por negativo'], ['Mirrors the line across 0 — ALWAYS flip the sign (< ↔ >, ≤ ↔ ≥).', 'Espeja la recta respecto al 0: SIEMPRE invierte el signo (< ↔ >, ≤ ↔ ≥).']],
          [['Test a solution', 'Prueba una solución'], ['Pick an easy number (like 0) from your answer and test it in the ORIGINAL inequality.', 'Elige un número fácil (como 0) de tu respuesta y pruébalo en la desigualdad ORIGINAL.']],
        ],
        watchOut: [
          'Do not flip the sign just because the right side is negative! In 3x < −12, you divide by positive 3, so the sign stays < (x < −4). Flip only when the number you multiply or divide by is negative.',
          '¡No inviertas el signo solo porque el lado derecho sea negativo! En 3x < −12 divides entre 3 positivo, así que el signo sigue siendo < (x < −4). Invierte únicamente cuando el número por el que multiplicas o divides es negativo.',
        ],
        exTitle: ['Solve −2x < 10', 'Resuelve −2x < 10'],
        exSteps: [
          ['Divide both sides by −2 and flip: x > −5', 'Divide ambos lados entre −2 e invierte: x > −5'],
          ['Check with test value 0: −2(0) = 0 < 10 ✓', 'Comprueba con el valor 0: −2(0) = 0 < 10 ✓'],
        ],
        exAnswer: 'x > −5',
        callout: ['Flip the inequality sign ONLY when you multiply or divide both sides by a negative number — never when adding, subtracting, or using positives.', 'Invierte el signo SOLO al multiplicar o dividir ambos lados por un número negativo: nunca al sumar, restar ni operar con positivos.'],
        kind: 'numberline', goal: ['Solve −2x < 10 and place the new boundary on the line.', 'Resuelve −2x < 10 y ubica el nuevo límite en la recta.'], hint: ['Dividing by −2 flips the direction.', 'Dividir entre −2 invierte la dirección.'], params: { mode: 'inequality', target: -5, min: -10, max: 10 },
        quiz: eqQuiz('solve-inequalities', [
          ['Solve: x + 4 ≤ 9', 'Resuelve: x + 4 ≤ 9', ['x ≤ 13', 'x ≤ 5', 'x ≥ 5', 'x < 5'], 1, 'Subtract 4 from both sides (no flip when subtracting): x ≤ 5.', 'Resta 4 en ambos lados (restar no invierte el signo): x ≤ 5.'],
          ['Solve: 3x > 15', 'Resuelve: 3x > 15', ['x > 45', 'x > 5', 'x < 5', 'x > 12'], 1, 'Divide both sides by positive 3 (no flip): x > 5.', 'Divide ambos lados entre 3 positivo (sin invertir): x > 5.'],
          ['Solve: −x ≥ 7', 'Resuelve: −x ≥ 7', ['x ≥ −7', 'x ≤ −7', 'x ≥ 7', 'x ≤ 7'], 1, '−x means −1·x. Divide both sides by −1 and flip ≥ to ≤: x ≤ −7.', '−x significa −1·x. Divide ambos lados entre −1 e invierte ≥ a ≤: x ≤ −7.'],
          ['Solve: x/2 − 1 < 3', 'Resuelve: x/2 − 1 < 3', ['x < 4', 'x < 8', 'x > 8', 'x < 2'], 1, 'Add 1 to both sides (x/2 < 4), then multiply by positive 2 (no flip): x < 8.', 'Suma 1 en ambos lados (x/2 < 4) y multiplica por 2 positivo (sin invertir): x < 8.'],
          ['Solve: −4x + 2 ≤ 14', 'Resuelve: −4x + 2 ≤ 14', ['x ≤ −3', 'x ≥ −3', 'x ≥ 3', 'x ≤ 3'], 1, 'Subtract 2 (−4x ≤ 12), then divide both sides by −4 and flip ≤ to ≥: x ≥ −3.', 'Resta 2 (−4x ≤ 12), luego divide ambos lados entre −4 e invierte ≤ a ≥: x ≥ −3.'],
        ]),
      }),
      mk({
        id: '3.3', unitId: 'u3', skill: 'compound-inequalities', minutes: 14,
        title: ['Compound Inequalities', 'Desigualdades compuestas'],
        objective: ['Read, solve, and graph "and" compound inequalities like −2 < x ≤ 5.', 'Leer, resolver y graficar desigualdades compuestas con «y» como −2 < x ≤ 5.'],
        teach: [
          [
            'Many real measurements must stay between a floor and a ceiling at the same time — like normal body temperature (97 ≤ T ≤ 99) or fasting glucose (70 ≤ G ≤ 99). Writing −2 < x ≤ 5 means BOTH x > −2 AND x ≤ 5 hold simultaneously, shading the overlap segment between the two ends:',
            'Muchas mediciones reales deben mantenerse entre un piso y un techo a la vez, como la temperatura normal (97 ≤ T ≤ 99) o la glucosa en ayunas (70 ≤ G ≤ 99). Escribir −2 < x ≤ 5 significa que se cumplen AMBAS: x > −2 Y x ≤ 5, sombreando el segmento entre ambos extremos:',
          ],
          [
            'To isolate x in the middle of a three-part inequality, apply every inverse operation equally to ALL THREE parts — left, middle, and right (if dividing by a negative, both signs flip together):',
            'Para aislar x en el centro de una desigualdad de tres partes, aplica cada operación inversa por igual a LAS TRES partes —izquierda, centro y derecha— (si divides entre un negativo, ambos signos se invierten juntos):',
          ],
          [
            'For an "and" interval, a test value must satisfy BOTH ends — in 97 ≤ T ≤ 99, 99.5 passes 97 ≤ 99.5 but fails 99.5 ≤ 99, putting it outside the range. (By contrast, an "or" condition — like an alert below 0°C or above 35°C — shades two outer rays because passing either end is enough.)',
            'En un intervalo con «y», un valor debe cumplir AMBOS extremos: en 97 ≤ T ≤ 99, 99.5 cumple 97 ≤ 99.5 pero falla 99.5 ≤ 99, quedando fuera. (En cambio, una condición con «o» —como alerta bajo 0 °C o sobre 35 °C— sombrea dos rayos exteriores porque basta cumplir un extremo.)',
          ],
        ],
        visuals: [
          { after: 0, graphic: { kind: 'numline', title: L('Overlap segment: −2 < x ≤ 5', 'Segmento de intersección: −2 < x ≤ 5'), variant: 'compound' } },
          {
            after: 1,
            graphic: {
              kind: 'ladder',
              title: L('Do the same step to all three parts: −1 ≤ 2x + 3 < 7', 'Aplica el mismo paso a las tres partes: −1 ≤ 2x + 3 < 7'),
              steps: [
                { parts: ['−1', '2x + 3', '7'], rel: ['≤', '<'], op: '−3', note: L('Subtract 3 from all three parts', 'Resta 3 en las tres partes') },
                { parts: ['−4', '2x', '4'], rel: ['≤', '<'], op: '÷2', note: L('Divide all three parts by 2', 'Divide las tres partes entre 2') },
                { parts: ['−2', 'x', '2'], rel: ['≤', '<'], badge: { tone: 'good', text: L('Closed at −2, open at 2', 'Cerrado en −2, abierto en 2') } },
              ],
            },
          },
        ],
        keyPoints: [
          [['Reading a < x ≤ b', 'Leer a < x ≤ b'], ['Means x sits between a and b: greater than a AND at most b.', 'Significa que x está entre a y b: mayor que a Y como máximo b.']],
          [['Three-part balance', 'Equilibrio en tres partes'], ['Whatever you do to isolate x in the middle, do to BOTH the left and right ends.', 'Todo lo que hagas para despejar x en el centro, hazlo también en AMBOS extremos.']],
          [['Both bounds must hold', 'Ambas condiciones cuentan'], ['A value is in the interval only when it satisfies both the lower and upper bounds.', 'Un valor pertenece al intervalo solo si cumple a la vez el límite inferior y el superior.']],
          [['Check each endpoint', 'Revisa cada extremo'], ['Each end has its own symbol: −3 ≤ x < 1 includes −3 (closed) and excludes 1 (open).', 'Cada extremo tiene su símbolo: −3 ≤ x < 1 incluye −3 (cerrado) y excluye 1 (abierto).']],
        ],
        watchOut: [
          'Do not apply an operation to only two of the three parts. In −1 ≤ 2x + 3 < 7, subtracting 3 from the middle and right while leaving −1 untouched breaks the lower bound — every step must hit left, middle, AND right.',
          'No apliques una operación solo a dos de las tres partes. En −1 ≤ 2x + 3 < 7, restar 3 en el centro y la derecha dejando intacto el −1 rompe el límite inferior: cada paso debe aplicarse a izquierda, centro Y derecha.',
        ],
        exTitle: ['Solve −1 ≤ 2x + 3 < 7', 'Resuelve −1 ≤ 2x + 3 < 7'],
        exSteps: [
          ['Subtract 3 from all three parts: −4 ≤ 2x < 4', 'Resta 3 en las tres partes: −4 ≤ 2x < 4'],
          ['Divide all three parts by 2: −2 ≤ x < 2', 'Divide las tres partes entre 2: −2 ≤ x < 2'],
        ],
        exAnswer: '−2 ≤ x < 2',
        callout: ['Healthy ranges work this way: a temperature, a blood-sugar reading, or a safe speed must stay at or above one bound and at or below another — both at once.', 'Los rangos saludables funcionan así: una temperatura, una lectura de glucosa o una velocidad segura debe mantenerse en un límite o por encima y en otro o por debajo, ambos a la vez.'],
        kind: 'numberline', goal: ['Shade the interval −2 ≤ x < 2 on the number line.', 'Sombrea el intervalo −2 ≤ x < 2 en la recta numérica.'], hint: ['Closed at −2, open at 2.', 'Cerrado en −2, abierto en 2.'], params: { mode: 'interval', target: -2, target2: 2, min: -6, max: 6 },
        quiz: eqQuiz('compound-inequalities', [
          ['In −2 < x ≤ 5, is 5 a solution?', 'En −2 < x ≤ 5, ¿es 5 solución?', ['Yes / Sí', 'No / No', 'Only if x = 5 / Solo si x = 5', 'Never / Nunca'], 0, '5 is greater than −2 and ≤ includes 5 itself, so both bounds hold.', '5 es mayor que −2 y el símbolo ≤ incluye al propio 5, así que se cumplen ambos límites.'],
          ['Solve: 1 < x + 2 < 6', 'Resuelve: 1 < x + 2 < 6', ['−1 < x < 4', '3 < x < 8', '−1 < x < 8', '1 < x < 4'], 0, 'Subtract 2 from all three parts: 1 − 2 < x < 6 − 2, giving −1 < x < 4.', 'Resta 2 en las tres partes: 1 − 2 < x < 6 − 2, lo que da −1 < x < 4.'],
          ['Which value satisfies −3 ≤ x < 1?', '¿Qué valor cumple −3 ≤ x < 1?', ['1', '−4', '0', '2'], 2, '0 lies between −3 (included) and 1 (excluded); 1 itself is excluded by <.', '0 está entre −3 (incluido) y 1 (excluido); el 1 queda excluido por <.'],
          ['Solve: −6 ≤ 3x ≤ 12', 'Resuelve: −6 ≤ 3x ≤ 12', ['−2 ≤ x ≤ 4', '−6 ≤ x ≤ 12', '−18 ≤ x ≤ 36', '2 ≤ x ≤ 4'], 0, 'Divide all three parts by positive 3: −2 ≤ x ≤ 4.', 'Divide las tres partes entre 3 positivo: −2 ≤ x ≤ 4.'],
          ['A "normal" temp T: 97 ≤ T ≤ 99. Is 99.5 normal?', 'Temperatura «normal» T: 97 ≤ T ≤ 99. ¿Es 99.5 normal?', ['Yes / Sí', 'No / No', 'Only at 99 / Solo en 99', 'Always / Siempre'], 1, '99.5 is greater than the upper limit 99, so it falls outside the interval.', '99.5 supera el límite superior 99, así que queda fuera del intervalo.'],
        ]),
      }),
      mk({
        id: '3.4', unitId: 'u3', skill: 'inequality-word-problems', minutes: 14,
        title: ['Inequality Word Problems', 'Problemas verbales con desigualdades'],
        objective: ['Translate real-world limits and goals into inequalities, solve them, and round appropriately in context.', 'Traducir límites y metas reales a desigualdades, resolverlas y redondear adecuadamente según el contexto.'],
        teach: [
          [
            'Phrases like "at most", "no more than", "under", "at least", and "more than" signal an inequality rather than an equation. With a $60 budget for $12 items, total spending 12x may equal $60 or stay below it: 12x ≤ 60 → x ≤ 5.',
            'Frases como «como máximo», «no más de», «menos de», «al menos» y «más de» indican una desigualdad. Con un presupuesto de $60 para artículos de $12, el gasto 12x puede igualar $60 o quedar por debajo: 12x ≤ 60 → x ≤ 5.',
          ],
          [
            'Many limits combine a fixed load with a variable amount — like an elevator with a 1,000 lb cap carrying four 180-lb people (720 lb) plus x lb of cargo:',
            'Muchos límites combinan una carga fija con una variable, como un ascensor con tope de 1,000 lb que ya lleva cuatro personas de 180 lb (720 lb) más x lb de carga:',
          ],
          [
            'When an answer must be a whole number (coffees, tickets, full weeks), the inequality\'s direction tells you which way to round — NEVER just to the nearest integer:',
            'Cuando la respuesta debe ser entera (cafés, entradas, semanas completas), la dirección de la desigualdad decide hacia dónde redondear, NUNCA el redondeo automático al entero más cercano:',
          ],
        ],
        visuals: [
          {
            after: 1,
            graphic: {
              kind: 'ladder',
              title: L('Fixed load + cargo within 1,000 lb cap', 'Carga fija + mercancía dentro del tope de 1,000 lb'),
              steps: [
                { parts: ['720 + x', '1000'], rel: '≤', op: '−720', note: L('Subtract 720 from both sides', 'Resta 720 en ambos lados') },
                { parts: ['x', '280'], rel: '≤', badge: { tone: 'good', text: L('At most 280 lb cargo', 'Máximo 280 lb de carga') } },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('Whole-unit rounding: maximums DOWN, minimums UP', 'Redondeo entero: máximos ABAJO, mínimos ARRIBA'),
              cols: [
                {
                  heading: L('Maximum: under $50 ($8 coffees)', 'Máximo: menos de $50 (cafés de $8)'),
                  tone: 'accent',
                  steps: [
                    { parts: ['8c', '50'], rel: '<', op: '÷8' },
                    { parts: ['c', '6.25'], rel: '<' },
                    { parts: ['6'], badge: { tone: 'good', text: L('Round DOWN ↓ ($48 < $50)', 'Redondea ABAJO ↓ ($48 < $50)') } },
                  ],
                  footer: L('7 coffees ($56) would break the $50 limit.', '7 cafés ($56) superarían el límite de $50.'),
                },
                {
                  heading: L('Minimum: at least $500 ($40/wk)', 'Mínimo: al menos $500 ($40/sem)'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['40w', '500'], rel: '≥', op: '÷40' },
                    { parts: ['w', '12.5'], rel: '≥' },
                    { parts: ['13'], badge: { tone: 'good', text: L('Round UP ↑ ($520 ≥ $500)', 'Redondea ARRIBA ↑ ($520 ≥ $500)') } },
                  ],
                  footer: L('12 weeks ($480) would fall short of $500.', '12 semanas ($480) no alcanzarían los $500.'),
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['At most / no more than (≤)', 'Como máximo / no más de (≤)'], ['Sets a ceiling that includes the boundary: capacity of 8 people → p ≤ 8.', 'Fija un techo que incluye el límite: capacidad de 8 personas → p ≤ 8.']],
          [['At least / minimum (≥)', 'Al menos / mínimo (≥)'], ['Sets a floor that includes the boundary: save at least $200 → 25w ≥ 200.', 'Fija un piso que incluye el límite: ahorrar al menos $200 → 25w ≥ 200.']],
          [['Under / over (< or >)', 'Menos de / más de (< o >)'], ['Strict limits exclude the boundary: under $50 → 8c < 50.', 'Los límites estrictos excluyen el extremo: menos de $50 → 8c < 50.']],
          [['Context rounding', 'Redondeo según contexto'], ['Round DOWN for maximums (stay under the cap); round UP for minimums (reach the goal).', 'Redondea HACIA ABAJO en máximos (sin pasarte del tope) y HACIA ARRIBA en mínimos (para alcanzar la meta).']],
        ],
        watchOut: [
          'Never use automatic nearest-integer rounding on whole-item inequalities. If a budget gives x ≤ 5.8, rounding up to 6 overspends; if a savings goal gives w ≥ 12.2, rounding down to 12 comes up short.',
          'Nunca redondees automáticamente al entero más cercano en desigualdades de unidades enteras. Si un presupuesto da x ≤ 5.8, subir a 6 se pasa del tope; si una meta de ahorro da w ≥ 12.2, bajar a 12 se queda corto.',
        ],
        exTitle: ['How many $12 items fit a $60 budget?', '¿Cuántos artículos de $12 caben en $60?'],
        exSteps: [
          ['Model the budget cap: 12x ≤ 60', 'Modela el límite del presupuesto: 12x ≤ 60'],
          ['Divide both sides by 12: x ≤ 5', 'Divide ambos lados entre 12: x ≤ 5'],
          ['Interpret in context: at most 5 whole items', 'Interpreta en contexto: como máximo 5 artículos enteros'],
        ],
        exAnswer: 'x ≤ 5',
        callout: ['Solve the inequality first, then let the real-world limit decide: maximums round down to stay safe, minimums round up to reach the target.', 'Resuelve primero la desigualdad y deja que el límite real decida: los máximos redondean hacia abajo para no pasarse y los mínimos hacia arriba para cumplir la meta.'],
        kind: 'budget', goal: ['Adjust items purchased so the total stays within the $60 budget.', 'Ajusta los artículos comprados para que el total quede dentro de los $60.'], hint: ['Each item costs $12. Stay at or under $60.', 'Cada artículo cuesta $12. Mantente en $60 o menos.'], params: { mode: 'ceiling', target: 60, fixed: 0, per: 12 },
        quiz: eqQuiz('inequality-word-problems', [
          ['"At most 10" means:', '«Como máximo 10» significa:', ['x > 10', 'x ≥ 10', 'x ≤ 10', 'x < 10'], 2, '"At most 10" allows 10 or anything smaller: x ≤ 10.', '«Como máximo 10» permite 10 o cualquier valor menor: x ≤ 10.'],
          ['You need at least $200 saved, saving $25/week. Weeks w?', 'Necesitas ahorrar al menos $200, $25/semana. ¿Semanas w?', ['25w < 200', '25w ≥ 200', '25w ≤ 200', 'w ≥ 200'], 1, '"At least $200" means 200 or more: 25w ≥ 200 (which solves to w ≥ 8 weeks).', '«Al menos $200» significa 200 o más: 25w ≥ 200 (que se resuelve en w ≥ 8 semanas).'],
          ['A van holds at most 8 people. Inequality?', 'Una furgoneta lleva como máximo 8 personas. ¿Desigualdad?', ['p ≥ 8', 'p > 8', 'p ≤ 8', 'p < 8'], 2, 'Maximum capacity includes 8 and anything smaller: p ≤ 8.', 'La capacidad máxima incluye 8 y cualquier número menor: p ≤ 8.'],
          ['Spend under $50 on $8 coffees: max whole coffees?', 'Gastar menos de $50 en cafés de $8: ¿máximo de cafés enteros?', ['7', '6', '8', '5'], 1, '8c < 50 divides to c < 6.25; round down to stay under $50: 6 coffees ($48 < $50).', '8c < 50 da c < 6.25; redondea hacia abajo para gastar menos de $50: 6 cafés ($48 < $50).'],
          ['Elevator limit 1,000 lb. Four 180-lb people + x lb cargo?', 'Límite de ascensor 1,000 lb. Cuatro personas de 180 lb + x lb de carga?', ['x ≤ 280', 'x ≤ 720', 'x ≥ 280', 'x = 280'], 0, 'Four people weigh 4 × 180 = 720 lb, so 720 + x ≤ 1000 → subtract 720 → x ≤ 280 lb.', 'Cuatro personas pesan 4 × 180 = 720 lb, así que 720 + x ≤ 1000 → resta 720 → x ≤ 280 lb.'],
        ]),
      }),
    ],
  },
]
