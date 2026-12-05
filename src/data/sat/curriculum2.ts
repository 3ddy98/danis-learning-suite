import { L, type KeyPoint, type LearnVisualItem, type Lesson, type Question, type Unit } from '../../types'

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
  params: Record<string, number | number[] | string>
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
            'An equation states that two sides hold the exact same value, like two pans on a level balance scale. A solution is the number for x that keeps the equality true. To isolate x, identify what operation acts on x and apply its exact inverse to both sides: addition undoes subtraction (opposites sum to 0) and multiplication undoes division (equal factors divide to 1).',
            'Una ecuación afirma que ambos lados tienen exactamente el mismo valor, como dos platillos nivelados en una balanza. Una solución es el valor de x que hace verdadera la igualdad. Para aislar x, identifica qué operación actúa sobre x y aplica exactamente su operación inversa en ambos lados: la suma deshace la resta (los opuestos suman 0) y la multiplicación deshace la división (factores iguales se dividen en 1).',
          ],
          [
            'Two frequent SAT variations still take just one move. When a fraction multiplies x, as in (2/3)x = 8, multiply both sides by its reciprocal 3/2 instead of dividing awkwardly: since (3/2)(2/3) = 1, x = 8 × (3/2) = 12. When a leading minus sits on x, as in −x = 7, it hides −1·x; multiply or divide both sides by −1 to flip signs and get x = −7.',
            'Dos variantes frecuentes del SAT también requieren un solo movimiento. Cuando una fracción multiplica a x, como en (2/3)x = 8, multiplica ambos lados por su recíproco 3/2 en vez de dividir entre fracciones: como (3/2)(2/3) = 1, queda x = 8 × (3/2) = 12. Cuando aparece −x = 7, oculta el coeficiente −1·x; multiplica o divide ambos lados por −1 para cambiar signos y obtener x = −7.',
          ],
          [
            'Before acting, ask: "What is happening to x right now, and what undoes it?" Then substitute your answer back into the original equation to confirm both sides match — in "you spent $8 from x and have $17 left", x − 8 = 17 adds 8 to both sides for x = $25 (check: 25 − 8 = 17).',
            'Antes de actuar, pregúntate: «¿qué se le está haciendo a x ahora mismo y qué lo deshace?». Luego sustituye tu respuesta en la ecuación original para comprobar que ambos lados coincidan: en «gastaste $8 de x y te quedan $17», x − 8 = 17 suma 8 en ambos lados para dar x = $25 (comprobación: 25 − 8 = 17).',
          ],
        ],
        visuals: [
          {
            after: 0,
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
          {
            after: 1,
            graphic: {
              kind: 'compare',
              title: L('Fractional coefficient: reciprocal vs. wrong subtraction', 'Coeficiente fraccionario: recíproco vs. resta equivocada'),
              cols: [
                {
                  heading: L('Multiply by reciprocal 3/2', 'Multiplica por el recíproco 3/2'),
                  tone: 'good',
                  steps: [
                    { parts: ['(2/3)x', '8'], op: '×(3/2)', note: L('(3/2)(2/3) = 1', '(3/2)(2/3) = 1') },
                    { parts: ['x', '12'], badge: { tone: 'good', text: L('(2/3)(12) = 8', '(2/3)(12) = 8') } },
                  ],
                  footer: L('A fraction next to x is multiplication — undo it with the reciprocal.', 'Una fracción junto a x multiplica: deshazla con su recíproco.'),
                },
                {
                  heading: L('Trap: subtracting 2/3', 'Trampa: restar 2/3'),
                  tone: 'bad',
                  steps: [
                    { parts: ['(2/3)x', '8'], op: '−2/3', note: L('Does not undo ×(2/3)', 'No deshace ×(2/3)') },
                    { parts: ['(2/3)x − 2/3', '22/3'], badge: { tone: 'bad', text: L('x is still stuck', 'x sigue atrapada') } },
                  ],
                  footer: L('Subtraction only undoes addition, never a coefficient.', 'La resta solo deshace sumas, nunca un coeficiente.'),
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Undo + and −', 'Deshaz + y −'], ['In x + 5 = 12, subtract 5 from both sides to get x = 7; in x − 3 = 10, add 3 to get x = 13.', 'En x + 5 = 12, resta 5 en ambos lados para obtener x = 7; en x − 3 = 10, suma 3 y obtienes x = 13.']],
          [['Undo × and ÷', 'Deshaz × y ÷'], ['In 3x = 21, divide both sides by 3 to get x = 7; in x/4 = 6, multiply both sides by 4 to get x = 24.', 'En 3x = 21, divide ambos lados entre 3 para obtener x = 7; en x/4 = 6, multiplica ambos lados por 4 y da x = 24.']],
          [['Fractional coefficients', 'Coeficientes fraccionarios'], ['In (2/3)x = 8, multiply both sides by the reciprocal 3/2 so (3/2)(2/3) = 1, giving x = 12.', 'En (2/3)x = 8, multiplica ambos lados por el recíproco 3/2 para que (3/2)(2/3) = 1, dando x = 12.']],
          [['Negative −x coefficient', 'Coeficiente negativo −x'], ['Read −x = 7 as −1·x = 7, then multiply or divide both sides by −1 to isolate positive x = −7.', 'Lee −x = 7 como −1·x = 7 y luego multiplica o divide ambos lados por −1 para aislar x = −7.']],
        ],
        watchOut: [
          'Do not repeat the operation or confuse multiplication with addition. In x/4 = 6, dividing 6 by 4 wrongly gives 1.5 instead of 24; in (2/3)x = 8, subtracting 2/3 fails because 2/3 multiplies x — multiply both sides by 3/2 for x = 12.',
          'No repitas la operación ni confundas multiplicación con suma. En x/4 = 6, dividir 6 entre 4 da 1.5 en lugar de 24; en (2/3)x = 8, restar 2/3 falla porque 2/3 multiplica a x: multiplica ambos lados por 3/2 para obtener x = 12.',
        ],
        exTitle: ['Solve x + 7 = 15', 'Resuelve x + 7 = 15'],
        exSteps: [
          ['Subtract 7 from both sides: x = 15 − 7 = 8', 'Resta 7 en ambos lados: x = 15 − 7 = 8'],
          ['Check by substituting 8: 8 + 7 = 15 ✓', 'Comprueba sustituyendo 8: 8 + 7 = 15 ✓'],
        ],
        exAnswer: 'x = 8',
        callout: ['Apply the exact inverse operation to both sides — reciprocals undo fractions, and dividing by −1 clears −x.', 'Aplica la operación inversa exacta en ambos lados: el recíproco deshace fracciones y dividir entre −1 despeja −x.'],
        kind: 'balance', goal: ['Use inverse operations on the Balance Lab to isolate x in x + 7 = 15.', 'Usa operaciones inversas en el Laboratorio de Balanza para aislar x en x + 7 = 15.'], hint: ['Subtract the same amount from both pans.', 'Resta la misma cantidad de ambos platillos.'], params: { a: 1, b: 7, c: 15 },
        quiz: eqQuiz('one-step-equations', [
          ['Solve: x + 5 = 12', 'Resuelve: x + 5 = 12', ['x = 7', 'x = 17', 'x = 5', 'x = 60'], 0, 'Undo +5 by subtracting 5 from both sides: x = 12 − 5 = 7.', 'Deshaz +5 restando 5 en ambos lados: x = 12 − 5 = 7.'],
          ['Solve: x − 3 = 10', 'Resuelve: x − 3 = 10', ['x = 7', 'x = 13', 'x = 3', 'x = 30'], 1, 'Undo −3 by adding 3 to both sides: x = 10 + 3 = 13.', 'Deshaz −3 sumando 3 en ambos lados: x = 10 + 3 = 13.'],
          ['Solve: 3x = 21', 'Resuelve: 3x = 21', ['x = 24', 'x = 18', 'x = 7', 'x = 63'], 2, 'Undo multiplying by 3 by dividing both sides by 3: x = 21 ÷ 3 = 7.', 'Deshaz la multiplicación dividiendo ambos lados entre 3: x = 21 ÷ 3 = 7.'],
          ['Solve: x/4 = 6', 'Resuelve: x/4 = 6', ['x = 10', 'x = 24', 'x = 2', 'x = 1.5'], 1, 'Undo dividing by 4 by multiplying both sides by 4: x = 6 × 4 = 24.', 'Deshaz la división multiplicando ambos lados por 4: x = 6 × 4 = 24.'],
          ['You had some money, spent $8, and have $17 left. Equation for the start?', 'Tenías dinero, gastaste $8 y te quedan $17. ¿Ecuación del inicio?', ['x + 8 = 17', 'x − 8 = 17', '8x = 17', 'x/8 = 17'], 1, 'Starting amount x minus $8 spent equals $17 left: x − 8 = 17 (so x = $25).', 'Cantidad inicial x menos $8 gastados iguala $17 que quedan: x − 8 = 17 (x = $25).'],
        ]),
      }),
      mk({
        id: '2.2', unitId: 'u2', skill: 'two-step-equations', minutes: 14,
        title: ['Two-Step Equations', 'Ecuaciones de dos pasos'],
        objective: ['Solve two-step equations like ax + b = c and x/a + b = c by undoing operations in reverse order.', 'Resolver ecuaciones de dos pasos como ax + b = c y x/a + b = c deshaciendo operaciones en orden inverso.'],
        teach: [
          [
            'In a two-step equation like 3x + 5 = 20, two operations wrap x in order: first ×3, then +5. Isolating x means unwrapping outside-in — reverse PEMDAS. Peel off the outer constant first by subtracting 5 from both sides (3x = 15), then divide by 3 (x = 5). Dividing by 3 first is valid only if you divide every term, creating messy fractions (x + 5/3 = 20/3).',
            'En una ecuación de dos pasos como 3x + 5 = 20, dos operaciones envuelven a x en orden: primero ×3 y luego +5. Aislar x consiste en desenvolver de afuera hacia adentro: PEMDAS al revés. Quita primero la constante exterior restando 5 en ambos lados (3x = 15) y luego divide entre 3 (x = 5). Dividir entre 3 al principio exige dividir cada término, creando fracciones incómodas (x + 5/3 = 20/3).',
          ],
          [
            'The same outside-in order handles division terms and negative coefficients — especially when the constant sits first, as in 10 − 2x = 4. Here 10 is positive while the minus sign belongs to −2x: subtract 10 from both sides (−2x = −6), then divide by −2 (never +2) for x = 3. In x/2 + 1 = 7, subtract 1 first (x/2 = 6), then multiply by 2 (x = 12).',
            'El mismo orden resuelve términos con división y coeficientes negativos, sobre todo con constante inicial como 10 − 2x = 4. Aquí 10 es positivo y el signo menos pertenece a −2x: resta 10 en ambos lados (−2x = −6) y divide entre −2 (nunca +2) para hallar x = 3. En x/2 + 1 = 7, resta 1 primero (x/2 = 6) y multiplica por 2 (x = 12).',
          ],
          [
            'One SAT favorite still follows outside-in order: a long fraction bar groups the entire numerator inside invisible parentheses. In (x + 4)/3 = 5, ÷3 is the outer layer! Multiply both sides by 3 FIRST to free the numerator (x + 4 = 15), then subtract 4 for x = 11 (check: (11 + 4)/3 = 5).',
            'Un clásico del SAT también sigue este orden: una barra de fracción larga agrupa todo el numerador en paréntesis invisibles. En (x + 4)/3 = 5, ÷3 es la capa exterior. Multiplica ambos lados por 3 PRIMERO para liberar el numerador (x + 4 = 15) y luego resta 4 para obtener x = 11 (comprobación: (11 + 4)/3 = 5).',
          ],
        ],
        visuals: [
          {
            after: 0,
            graphic: {
              kind: 'ladder',
              title: L('Unwrap outside-in (reverse PEMDAS): 3x + 5 = 20', 'Desenvuelve de afuera hacia adentro: 3x + 5 = 20'),
              steps: [
                { parts: ['3x + 5', '20'], op: '−5', note: L('Undo outer +5 first', 'Deshaz primero el +5 exterior') },
                { parts: ['3x', '15'], op: '÷3', note: L('Undo inner ×3 next', 'Luego deshaz el ×3 interior') },
                { parts: ['x', '5'] },
              ],
              check: L('Check: 3(5) + 5 = 15 + 5 = 20', 'Comprobación: 3(5) + 5 = 15 + 5 = 20'),
            },
          },
          {
            after: 1,
            graphic: {
              kind: 'compare',
              title: L('Division & negative coefficients follow the same order', 'División y coeficientes negativos siguen el mismo orden'),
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
                  heading: L('Leading constant: 10 − 2x = 4', 'Constante inicial: 10 − 2x = 4'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['10 − 2x', '4'], op: '−10', note: L('Keep the minus on −2x', 'Deja el signo en −2x') },
                    { parts: ['−2x', '−6'], op: '÷(−2)', note: L('Divide by −2', 'Divide entre −2') },
                    { parts: ['x', '3'], badge: { tone: 'good', text: L('10 − 2(3) = 4', '10 − 2(3) = 4') } },
                  ],
                },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('Loose constant vs. grouped fraction-bar numerator', 'Constante suelta vs. numerador agrupado en fracción'),
              cols: [
                {
                  heading: L('Loose +4: x/3 + 4 = 5', '+4 suelto: x/3 + 4 = 5'),
                  tone: 'accent',
                  steps: [
                    { parts: ['x/3 + 4', '5'], op: '−4', note: L('+4 is outside ÷3', '+4 está fuera de ÷3') },
                    { parts: ['x/3', '1'], op: '×3', note: L('Multiply by 3', 'Multiplica por 3') },
                    { parts: ['x', '3'], badge: { tone: 'good', text: L('3/3 + 4 = 5', '3/3 + 4 = 5') } },
                  ],
                },
                {
                  heading: L('Grouped top: (x + 4)/3 = 5', 'Numerador junto: (x + 4)/3 = 5'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['(x + 4)/3', '5'], op: '×3', note: L('÷3 is the outer layer!', '¡÷3 es la capa exterior!') },
                    { parts: ['x + 4', '15'], op: '−4', note: L('Now subtract 4', 'Ahora resta 4') },
                    { parts: ['x', '11'], badge: { tone: 'good', text: L('(11 + 4)/3 = 5', '(11 + 4)/3 = 5') } },
                  ],
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Undo outside-in', 'Desenvuelve de afuera hacia adentro'], ['Reverse PEMDAS: remove loose + or − constants before dividing or multiplying the variable term.', 'PEMDAS inverso: quita las constantes sueltas con + o − antes de dividir o multiplicar el término con variable.']],
          [['Fraction bars group the top', 'La barra agrupa el numerador'], ['In (x + 4)/3 = 5, ÷3 wraps the whole top, so multiply by 3 FIRST (x + 4 = 15), then subtract 4 (x = 11).', 'En (x + 4)/3 = 5, ÷3 envuelve todo el numerador, así que multiplica por 3 PRIMERO (x + 4 = 15) y luego resta 4 (x = 11).']],
          [['Keep signs attached', 'Conserva cada signo con su término'], ['In 10 − 2x = 4, subtracting 10 leaves −2x = −6; divide by −2, not +2, to get x = 3.', 'En 10 − 2x = 4, restar 10 deja −2x = −6; divide entre −2, no +2, para obtener x = 3.']],
          [['Check in the original', 'Comprueba en la original'], ['Substitute your solution back into the starting equation to catch any sign or order-of-steps slip.', 'Sustituye tu solución en la ecuación inicial para detectar cualquier error de signo o de orden.']],
        ],
        watchOut: [
          'Do not drop the minus sign in 10 − 2x = 4 (subtracting 10 leaves −2x = −6, NOT 2x = −6), and do not subtract 4 first in (x + 4)/3 = 5 — multiply by 3 first because 4 is trapped inside the fraction bar.',
          'No pierdas el signo menos en 10 − 2x = 4 (restar 10 deja −2x = −6, NO 2x = −6), ni restes 4 primero en (x + 4)/3 = 5: multiplica por 3 primero porque el 4 está atrapado en el numerador.',
        ],
        exTitle: ['Solve 3x + 5 = 20', 'Resuelve 3x + 5 = 20'],
        exSteps: [
          ['Subtract 5 from both sides: 3x = 15', 'Resta 5 en ambos lados: 3x = 15'],
          ['Divide both sides by 3: x = 5', 'Divide ambos lados entre 3: x = 5'],
          ['Check by substituting 5: 3(5) + 5 = 20 ✓', 'Comprueba sustituyendo 5: 3(5) + 5 = 20 ✓'],
        ],
        exAnswer: 'x = 5',
        callout: ['Unwrap x outside-in: clear loose + or − terms first, unless a fraction bar traps them inside ÷.', 'Desenvuelve x de afuera hacia adentro: quita primero sumas o restas sueltas, salvo si una fracción las agrupa.'],
        kind: 'balance', goal: ['Isolate x in 3x + 5 = 20 using two inverse steps.', 'Aísla x en 3x + 5 = 20 con dos pasos inversos.'], hint: ['First remove the +5, then split into 3 groups.', 'Primero quita el +5, luego divide en 3 grupos.'], params: { a: 3, b: 5, c: 20 },
        quiz: eqQuiz('two-step-equations', [
          ['Solve: 2x + 4 = 14', 'Resuelve: 2x + 4 = 14', ['x = 5', 'x = 9', 'x = 7', 'x = 4'], 0, 'Subtract 4 from both sides (2x = 10), then divide both sides by 2: x = 5.', 'Resta 4 en ambos lados (2x = 10) y divide entre 2: x = 5.'],
          ['Solve: 5x − 3 = 12', 'Resuelve: 5x − 3 = 12', ['x = 3', 'x = 9', 'x = 1.8', 'x = 5'], 0, 'Add 3 to both sides (5x = 15), then divide both sides by 5: x = 3.', 'Suma 3 en ambos lados (5x = 15) y divide entre 5: x = 3.'],
          ['Solve: x/2 + 1 = 7', 'Resuelve: x/2 + 1 = 7', ['x = 16', 'x = 12', 'x = 3', 'x = 6'], 1, 'Subtract 1 from both sides (x/2 = 6), then multiply both sides by 2: x = 12.', 'Resta 1 en ambos lados (x/2 = 6) y multiplica por 2: x = 12.'],
          ['Solve: −2x + 8 = 0', 'Resuelve: −2x + 8 = 0', ['x = −4', 'x = 4', 'x = 8', 'x = 0'], 1, 'Subtract 8 from both sides (−2x = −8), then divide both sides by −2: x = 4.', 'Resta 8 en ambos lados (−2x = −8) y divide entre −2: x = 4.'],
          ['A gym: $20 sign-up + $10/month = $70 total. Months?', 'Gimnasio: $20 inscripción + $10/mes = $70 total. ¿Meses?', ['9', '5', '7', '2'], 1, 'Model as 20 + 10m = 70. Subtract 20 (10m = 50), then divide by 10: m = 5 months.', 'Modela como 20 + 10m = 70. Resta 20 (10m = 50) y divide entre 10: m = 5 meses.'],
        ]),
      }),
      mk({
        id: '2.3', unitId: 'u2', skill: 'multi-step-equations', minutes: 16,
        title: ['Multi-Step & Variables on Both Sides', 'Varios pasos y variables en ambos lados'],
        objective: ['Simplify both sides, gather variable terms onto one side, solve multi-step equations, and recognize special cases.', 'Simplificar ambos lados, reunir términos con variable en un lado, resolver ecuaciones de varios pasos y reconocer casos especiales.'],
        teach: [
          [
            'When the variable appears on both sides, simplify each side first, then eliminate the smaller x-term so a clean two-step equation remains. In 5x + 3 = 3x + 11, subtracting 3x yields 2x + 3 = 11 and x = 4. When parentheses stand alone like 2(x + 3) = 14, dividing both sides by 2 first saves a step.',
            'Cuando la variable está en ambos lados, simplifica cada lado primero y elimina el término menor en x para llegar a una ecuación de dos pasos. En 5x + 3 = 3x + 11, restar 3x da 2x + 3 = 11 y x = 4. Si el paréntesis está solo, como 2(x + 3) = 14, dividir entre 2 primero ahorra un paso.',
          ],
          [
            'Clear complex structure upfront: distribute parentheses across every inner term (3(x − 2) = 2x + 4 gives 3x − 6 = 2x + 4), and clear fractions in ONE move by multiplying EVERY term on both sides by the LCD. In x/2 + 1/3 = 5/6, multiplying every term by LCD 6 instantly gives integers: 3x + 2 = 5, so x = 1.',
            'Limpia estructuras complejas al inicio: distribuye paréntesis sobre cada término (3(x − 2) = 2x + 4 da 3x − 6 = 2x + 4) y elimina fracciones en UN paso multiplicando CADA término por el m.c.d. En x/2 + 1/3 = 5/6, multiplicar cada término por el m.c.d. 6 deja enteros al instante: 3x + 2 = 5, así que x = 1.',
          ],
          [
            'If x vanishes from both sides, a false line (1 = 9) means no solution and a true line (6 = 6) means infinitely many solutions. This powers a signature SAT Module 2 parameter question: in kx + 4 = 3x + 9, k = 3 matches slopes while constants differ (4 ≠ 9) for no solution; in kx + 4 = 3x + 4, k = 3 makes both sides identical for infinite solutions.',
            'Si x desaparece de ambos lados, una línea falsa (1 = 9) indica sin solución y una cierta (6 = 6) indica infinitas soluciones. Esto impulsa una pregunta típica del Módulo 2 del SAT: en kx + 4 = 3x + 9, k = 3 iguala pendientes con constantes distintas (4 ≠ 9) sin solución; en kx + 4 = 3x + 4, k = 3 iguala ambos lados con infinitas soluciones.',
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
              title: L('Two clean multi-step shortcuts', 'Dos atajos limpios de varios pasos'),
              cols: [
                {
                  heading: L('Clear fractions in 1 move (LCD 6)', 'Elimina fracciones en 1 paso (m.c.d. 6)'),
                  tone: 'accent',
                  steps: [
                    { parts: ['x/2 + 1/3', '5/6'], op: '×6', note: L('Multiply EVERY term by 6', 'Multiplica CADA término por 6') },
                    { parts: ['3x + 2', '5'], op: '−2' },
                    { parts: ['3x', '3'], op: '÷3' },
                    { parts: ['x', '1'], badge: { tone: 'good', text: L('All integers!', '¡Todo en enteros!') } },
                  ],
                },
                {
                  heading: L('Divide lone factor first: 2(x + 3) = 14', 'Divide el factor suelto: 2(x + 3) = 14'),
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
              title: L('SAT parameter k: no solution vs. infinitely many', 'Parámetro k del SAT: sin solución vs. infinitas'),
              cols: [
                {
                  heading: L('No solution: kx + 4 = 3x + 9', 'Sin solución: kx + 4 = 3x + 9'),
                  tone: 'bad',
                  steps: [
                    { parts: ['kx + 4', '3x + 9'], note: L('Set k = 3 (same slope)', 'Elige k = 3 (misma pendiente)') },
                    { parts: ['3x + 4', '3x + 9'], op: '−3x' },
                    { parts: ['4', '9'], badge: { tone: 'bad', text: L('False → No solution', 'Falso → Sin solución') } },
                  ],
                  footer: L('Same x-coefficient (k = 3) with different constants (4 ≠ 9).', 'Mismo coeficiente en x (k = 3) y constantes distintas (4 ≠ 9).'),
                },
                {
                  heading: L('Infinite solutions: kx + 4 = 3x + 4', 'Infinitas soluciones: kx + 4 = 3x + 4'),
                  tone: 'good',
                  steps: [
                    { parts: ['kx + 4', '3x + 4'], note: L('Set k = 3 (identical sides)', 'Elige k = 3 (lados idénticos)') },
                    { parts: ['3x + 4', '3x + 4'], op: '−3x' },
                    { parts: ['4', '4'], badge: { tone: 'good', text: L('Always true → All real x', 'Siempre cierto → Todo x real') } },
                  ],
                  footer: L('Same x-coefficient (k = 3) and equal constants (4 = 4).', 'Mismo coeficiente en x (k = 3) y constantes iguales (4 = 4).'),
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['1. Simplify, then gather x', '1. Simplifica y reúne x'], ['Distribute parentheses and combine same-side like terms first, then eliminate the smaller x-term from both sides.', 'Distribuye paréntesis y combina términos semejantes en cada lado primero; luego elimina el término menor en x en ambos lados.']],
          [['2. Clear fractions with the LCD', '2. Quita fracciones con el m.c.d.'], ['Multiply EVERY term on both sides — including whole numbers — by the LCD (e.g., ×6 turns x/2 + 1/3 = 5/6 into 3x + 2 = 5).', 'Multiplica CADA término de ambos lados —incluidos los enteros— por el m.c.d. (×6 convierte x/2 + 1/3 = 5/6 en 3x + 2 = 5).']],
          [['3. Zero vs. infinite solutions', '3. Cero vs. infinitas soluciones'], ['When x cancels out, a false line (1 = 9) means no solution and an always-true line (6 = 6) means infinitely many solutions.', 'Si x se cancela, una línea falsa (1 = 9) indica sin solución y una siempre verdadera (6 = 6) indica infinitas soluciones.']],
          [['4. SAT parameter k test', '4. Prueba SAT con parámetro k'], ['To force 0 or infinite solutions in kx + 4 = 3x + 9, match x-coefficients (k = 3), then check whether constants differ or match.', 'Para forzar 0 o infinitas soluciones en kx + 4 = 3x + 9, iguala los coeficientes de x (k = 3) y revisa si las constantes difieren o coinciden.']],
        ],
        watchOut: [
          'When clearing fractions, multiply EVERY term by the LCD — in x/2 + 3 = 5, multiplying by 2 gives x + 6 = 10, NOT x + 3 = 5! Also, if x cancels in 6x + 1 = 6x + 9, the false line 1 = 9 means no solution, never x = 0 or x = 8.',
          'Al quitar fracciones, multiplica CADA término por el m.c.d.: en x/2 + 3 = 5, multiplicar por 2 da x + 6 = 10, ¡NO x + 3 = 5! Además, si x desaparece en 6x + 1 = 6x + 9, la línea falsa 1 = 9 significa sin solución, nunca x = 0 ni x = 8.',
        ],
        exTitle: ['Solve 5x + 3 = 3x + 11', 'Resuelve 5x + 3 = 3x + 11'],
        exSteps: [
          ['Subtract 3x from both sides: 2x + 3 = 11', 'Resta 3x en ambos lados: 2x + 3 = 11'],
          ['Subtract 3 from both sides: 2x = 8', 'Resta 3 en ambos lados: 2x = 8'],
          ['Divide both sides by 2: x = 4 ✓', 'Divide ambos lados entre 2: x = 4 ✓'],
        ],
        exAnswer: 'x = 4',
        callout: ['Clear fractions with the LCD, gather x onto one side, and compare coefficients to spot zero or infinite solutions.', 'Elimina fracciones con el m.c.d., reúne x en un lado y compara coeficientes para detectar cero o infinitas soluciones.'],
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
            'Modeling follows four steps: name x with its unit, translate phrases, set equal with =, and check in context. Most linear problems use fixed plus rate — $20 sign-up plus $10/month totaling $70 writes 20 + 10m = 70. Watch subtraction order: spending $35 from x to leave $65 writes x − 35 = 65 (x = $100), and "5 less than x" reverses to x − 5.',
            'Modelar sigue cuatro pasos: nombra x con unidad, traduce frases, iguala con = y comprueba en contexto. Casi todo modelo lineal usa fijo más tasa: $20 de inscripción más $10/mes hasta $70 se escribe 20 + 10m = 70. Cuida la resta: gastar $35 de x dejando $65 da x − 35 = 65 (x = $100), y «5 menos que x» se invierte a x − 5.',
          ],
          [
            'With two linked unknowns, build both from ONE variable. Two consecutive integers are x and x + 1, so summing to 25 gives x + (x + 1) = 25, yielding 12 and 13. For a rectangle whose length is 5 cm longer than width w with perimeter 38 cm, sum all sides: 2w + 2(w + 5) = 38 → 4w + 10 = 38 → w = 7 cm.',
            'Con dos incógnitas ligadas, exprésalas con UNA variable. Dos enteros consecutivos son x y x + 1, así que sumar 25 da x + (x + 1) = 25, dando 12 y 13. En un rectángulo cuyo largo mide 5 cm más que su ancho w y perímetro 38 cm, suma los lados: 2w + 2(w + 5) = 38 → 4w + 10 = 38 → w = 7 cm.',
          ],
          [
            'On the SAT, check the target before solving! If 2x + 5 = 17 and the question asks for 4x + 10, simply double both sides for 4x + 10 = 34 without finding x = 6. Always verify units (dollars, cm, months) match the exact quantity asked.',
            'En el SAT, revisa la meta antes de despejar. Si 2x + 5 = 17 y piden 4x + 10, duplica ambos lados para obtener 4x + 10 = 34 sin hallar x = 6. Verifica siempre que las unidades (dólares, cm, meses) correspondan a lo pedido.',
          ],
        ],
        visuals: [
          { after: 0, graphic: { kind: 'diagram', title: L('Subtraction order reverses "less than"', 'El orden de la resta invierte «menos que»'), variant: 'sub-order' } },
          {
            after: 1,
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
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('SAT target-expression shortcut: if 2x + 5 = 17, find 4x + 10', 'Atajo SAT de expresión objetivo: si 2x + 5 = 17, halla 4x + 10'),
              cols: [
                {
                  heading: L('Direct scale (1 step)', 'Escala directa (1 paso)'),
                  tone: 'good',
                  steps: [
                    { parts: ['2x + 5', '17'], op: '×2', note: L('Notice 2(2x + 5) = 4x + 10', 'Nota que 2(2x + 5) = 4x + 10') },
                    { parts: ['4x + 10', '34'], badge: { tone: 'good', text: L('Answer: 34', 'Respuesta: 34') } },
                  ],
                  footer: L('No need to solve for x = 6 at all.', 'No hace falta despejar x = 6.'),
                },
                {
                  heading: L('Solve for x first (3 steps)', 'Despeja x primero (3 pasos)'),
                  tone: 'accent',
                  steps: [
                    { parts: ['2x + 5', '17'], op: '−5' },
                    { parts: ['2x', '12'], op: '÷2' },
                    { parts: ['x', '6'], note: L('Still must compute 4(6) + 10 = 34', 'Falta calcular 4(6) + 10 = 34') },
                  ],
                  footer: L('Stopping at x = 6 is a classic SAT trap.', 'Quedarse en x = 6 es una trampa clásica del SAT.'),
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Fixed + rate = total', 'Fijo + tasa = total'], ['Separate one-time amounts from per-unit rates: $20 sign-up + $10/month = $70 writes 20 + 10m = 70.', 'Separa montos fijos de tasas por unidad: $20 inscripción + $10/mes = $70 se escribe 20 + 10m = 70.']],
          [['Subtraction reverses order', 'La resta invierte el orden'], ['"5 less than x" and "spend $35 from x" both put x first: x − 5 and x − 35.', '«5 menos que x» y «gastar $35 de x» ponen ambos a x primero: x − 5 y x − 35.']],
          [['One variable for linked parts', 'Una variable para partes ligadas'], ['Use x and x + 1 for consecutive integers, and 2w + 2(w + 5) for a rectangle perimeter.', 'Usa x y x + 1 para enteros consecutivos, y 2w + 2(w + 5) para el perímetro de un rectángulo.']],
          [['SAT shortcut & unit check', 'Atajo SAT y control de unidades'], ['Spot scaled expressions (2x + 5 = 17 → 4x + 10 = 34), attach units, and confirm you answered what was asked.', 'Detecta expresiones escaladas (2x + 5 = 17 → 4x + 10 = 34), añade unidades y confirma que respondes lo pedido.']],
        ],
        watchOut: [
          'Do not write "5 less than x" as 5 − x (it is x − 5), and never stop early at x = 6 when the SAT asks for 4x + 10 (34) or at x = 12 when it asks for the larger consecutive integer (13).',
          'No escribas «5 menos que x» como 5 − x (es x − 5), y nunca te detengas en x = 6 si el SAT pregunta por 4x + 10 (34) ni en x = 12 si pregunta por el entero consecutivo mayor (13).',
        ],
        exTitle: ['Twice a number plus 5 is 21', 'El doble de un número más 5 es 21'],
        exSteps: [
          ['Name x and translate: 2x + 5 = 21', 'Nombra x y traduce: 2x + 5 = 21'],
          ['Subtract 5 from both sides: 2x = 16', 'Resta 5 en ambos lados: 2x = 16'],
          ['Divide both sides by 2: x = 8', 'Divide ambos lados entre 2: x = 8'],
        ],
        exAnswer: 'x = 8',
        callout: ['Define x with units, spot direct expression shortcuts, and confirm your answer matches the exact quantity asked.', 'Define x con unidades, busca atajos de expresión directa y confirma que tu respuesta coincide con lo pedido.'],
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
            'While an equation pins down one value, an inequality describes a whole range — like speed limit s ≤ 50, minimum age a ≥ 18, or x > 3 (which includes 3.01, 4, and 100, not 3). On a number line, an open circle excludes the boundary for strict symbols (<, >), while a closed circle includes it for inclusive symbols (≤, ≥); shade every true value.',
            'Mientras una ecuación fija un valor, una desigualdad describe todo un rango: velocidad s ≤ 50, edad mínima a ≥ 18 o x > 3 (incluye 3.01, 4 y 100, no 3). En la recta, un círculo abierto excluye el extremo en símbolos estrictos (<, >) y uno cerrado lo incluye en inclusivos (≤, ≥); sombrea los valores verdaderos.',
          ],
          [
            'SAT constraint phrases decide the dot before any algebra begins. Ask whether the boundary itself works: "at least 18" and "no fewer than 18" include 18 (a ≥ 18, closed), while "at most 50" and "no more than 50" include 50 (s ≤ 50, closed). Strict phrases — "more than 3" (x > 3) and "fewer than 5" (x < 5) — take an open circle.',
            'Las frases del SAT deciden el círculo antes del álgebra. Pregunta si el extremo cuenta: «al menos 18» y «no menos de 18» incluyen 18 (a ≥ 18, cerrado), y «como máximo 50» y «no más de 50» incluyen 50 (s ≤ 50, cerrado). Frases estrictas —«más de 3» (x > 3) y «menos de 5» (x < 5)— llevan círculo abierto.',
          ],
          [
            'Beware inequalities written backwards with x on the right! Read from x instead of blindly following the arrow: 5 ≥ x means x ≤ 5 (closed at 5, shaded left), and 3 < x means x > 3 (open at 3, shaded right). Testing 0 confirms direction fast: in x > −1, 0 > −1 is true, so shade toward 0.',
            'Cuidado con desigualdades al revés con x a la derecha. Lee desde x en vez de seguir la flecha a ciegas: 5 ≥ x significa x ≤ 5 (cerrado en 5, izquierda) y 3 < x significa x > 3 (abierto en 3, derecha). Probar 0 confirma rápido: en x > −1, 0 > −1 es cierto, así que sombrea hacia 0.',
          ],
        ],
        visuals: [
          { after: 0, graphic: { kind: 'numline', title: L('Open circle (excluded) vs closed circle (included)', 'Círculo abierto (excluido) vs cerrado (incluido)'), variant: 'ineq' } },
          {
            after: 1,
            graphic: {
              kind: 'scene',
              title: L('SAT inequality wording → symbol & boundary circle', 'Frases de desigualdad del SAT → símbolo y extremo'),
              frames: [
                {
                  scene: {
                    kind: 'table',
                    head: [L('SAT phrase', 'Frase SAT'), L('Symbol', 'Símbolo'), L('Circle', 'Círculo'), L('Example', 'Ejemplo')],
                    rows: [
                      [L('at least / no fewer than', 'al menos / no menos de'), '≥', L('Closed', 'Cerrado'), 'a ≥ 18'],
                      [L('at most / no more than', 'como máximo / no más de'), '≤', L('Closed', 'Cerrado'), 's ≤ 50'],
                      [L('more than / exceeds', 'más de / supera'), '>', L('Open', 'Abierto'), 'x > 3'],
                      [L('fewer than / under', 'menos de / debajo de'), '<', L('Open', 'Abierto'), 'x < 5'],
                    ],
                    focus: { row: 0 },
                  },
                  caption: L('At least 18 includes 18 and higher → closed circle at 18.', 'Al menos 18 incluye 18 o más → círculo cerrado en 18.'),
                },
                {
                  scene: {
                    kind: 'table',
                    head: [L('SAT phrase', 'Frase SAT'), L('Symbol', 'Símbolo'), L('Circle', 'Círculo'), L('Example', 'Ejemplo')],
                    rows: [
                      [L('at least / no fewer than', 'al menos / no menos de'), '≥', L('Closed', 'Cerrado'), 'a ≥ 18'],
                      [L('at most / no more than', 'como máximo / no más de'), '≤', L('Closed', 'Cerrado'), 's ≤ 50'],
                      [L('more than / exceeds', 'más de / supera'), '>', L('Open', 'Abierto'), 'x > 3'],
                      [L('fewer than / under', 'menos de / debajo de'), '<', L('Open', 'Abierto'), 'x < 5'],
                    ],
                    focus: { row: 1 },
                  },
                  caption: L('At most 50 includes 50 and lower → closed circle at 50.', 'Como máximo 50 incluye 50 o menos → círculo cerrado en 50.'),
                },
                {
                  scene: {
                    kind: 'table',
                    head: [L('SAT phrase', 'Frase SAT'), L('Symbol', 'Símbolo'), L('Circle', 'Círculo'), L('Example', 'Ejemplo')],
                    rows: [
                      [L('at least / no fewer than', 'al menos / no menos de'), '≥', L('Closed', 'Cerrado'), 'a ≥ 18'],
                      [L('at most / no more than', 'como máximo / no más de'), '≤', L('Closed', 'Cerrado'), 's ≤ 50'],
                      [L('more than / exceeds', 'más de / supera'), '>', L('Open', 'Abierto'), 'x > 3'],
                      [L('fewer than / under', 'menos de / debajo de'), '<', L('Open', 'Abierto'), 'x < 5'],
                    ],
                    focus: { row: 2 },
                  },
                  caption: L('More than 3 excludes 3 itself → open circle at 3.', 'Más de 3 excluye al propio 3 → círculo abierto en 3.'),
                },
                {
                  scene: {
                    kind: 'table',
                    head: [L('SAT phrase', 'Frase SAT'), L('Symbol', 'Símbolo'), L('Circle', 'Círculo'), L('Example', 'Ejemplo')],
                    rows: [
                      [L('at least / no fewer than', 'al menos / no menos de'), '≥', L('Closed', 'Cerrado'), 'a ≥ 18'],
                      [L('at most / no more than', 'como máximo / no más de'), '≤', L('Closed', 'Cerrado'), 's ≤ 50'],
                      [L('more than / exceeds', 'más de / supera'), '>', L('Open', 'Abierto'), 'x > 3'],
                      [L('fewer than / under', 'menos de / debajo de'), '<', L('Open', 'Abierto'), 'x < 5'],
                    ],
                    focus: { row: 3 },
                  },
                  caption: L('Fewer than 5 excludes 5 itself → open circle at 5.', 'Menos de 5 excluye al propio 5 → círculo abierto en 5.'),
                },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('Reading backwards: rewrite 5 ≥ x with x on the left', 'Leer al revés: reescribe 5 ≥ x con x a la izquierda'),
              cols: [
                {
                  heading: L('Keep wide end toward 5', 'Mantén la abertura hacia 5'),
                  tone: 'good',
                  steps: [
                    { parts: ['5', 'x'], rel: '≥', note: L('Read from x: x is ≤ 5', 'Lee desde x: x es ≤ 5') },
                    { parts: ['x', '5'], rel: '≤', badge: { tone: 'good', text: L('Shade left · 0 works', 'Sombrea izq. · 0 cumple') } },
                  ],
                  footer: L('Test 0 in the original: 5 ≥ 0 is true.', 'Prueba 0 en la original: 5 ≥ 0 es cierto.'),
                },
                {
                  heading: L('Trap: copy the ≥ arrow blindly', 'Trampa: copiar ≥ sin girar'),
                  tone: 'bad',
                  steps: [
                    { parts: ['5', 'x'], rel: '≥' },
                    { parts: ['x', '5'], rel: '≥', badge: { tone: 'bad', text: L('Wrong side · 6 fails', 'Lado erróneo · 6 falla') } },
                  ],
                  footer: L('Test 6 in the original: 5 ≥ 6 is false.', 'Prueba 6 en la original: 5 ≥ 6 es falso.'),
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Open vs. closed circle', 'Círculo abierto vs. cerrado'], ['Strict symbols (<, >) use an open circle (boundary excluded); inclusive symbols (≤, ≥) use a closed circle (boundary included).', 'Símbolos estrictos (<, >) llevan círculo abierto (extremo fuera); símbolos inclusivos (≤, ≥) llevan círculo cerrado (extremo dentro).']],
          [['Inclusive SAT wording', 'Frases inclusivas del SAT'], ['"At least" and "no fewer than" mean ≥; "at most" and "no more than" mean ≤.', '«Al menos» y «no menos de» significan ≥; «como máximo» y «no más de» significan ≤.']],
          [['Strict SAT wording', 'Frases estrictas del SAT'], ['"More than" and "exceeds" mean >; "fewer than" and "under" mean <.', '«Más de» y «supera» significan >; «menos de» y «debajo de» significan <.']],
          [['Backwards inequalities & test 0', 'Desigualdades al revés y prueba 0'], ['Rewrite 5 ≥ x as x ≤ 5 (keep the wide side toward 5), then substitute 0 to verify which side to shade.', 'Reescribe 5 ≥ x como x ≤ 5 (mantén la abertura hacia 5) y sustituye 0 para confirmar qué lado sombrear.']],
        ],
        watchOut: [
          'Do not draw a closed circle for x < 5 (5 < 5 is false), and never follow the symbol arrow blindly when x is on the right — 5 ≥ x means x ≤ 5 (shaded left; 0 satisfies 5 ≥ 0, while 6 fails 5 ≥ 6).',
          'No dibujes un círculo cerrado para x < 5 (5 < 5 es falso), ni sigas la punta del símbolo a ciegas cuando x está a la derecha: 5 ≥ x significa x ≤ 5 (sombreado a la izquierda; 0 cumple 5 ≥ 0, mientras 6 falla 5 ≥ 6).',
        ],
        exTitle: ['Graph x ≥ −1', 'Grafica x ≥ −1'],
        exSteps: [
          ['Mark the boundary: closed circle at −1 because ≥ includes −1', 'Marca el extremo: círculo cerrado en −1 porque ≥ incluye −1'],
          ['Shade the solution side: shade to the right for all numbers greater than −1', 'Sombrea el lado solución: sombrea a la derecha para los números mayores que −1'],
        ],
        exAnswer: 'x ≥ −1',
        callout: ['Open excludes (<, >), closed includes (≤, ≥); move x to the left and test 0 to verify shading.', 'Abierto excluye (<, >), cerrado incluye (≤, ≥); pasa x a la izquierda y prueba 0 para verificar el sombreado.'],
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
            'Solving a linear inequality uses the same steps as an equation — with ONE rule: whenever you multiply or divide both sides by a negative, flip the sign (< ↔ >, ≤ ↔ ≥). Why? In 2 < 5, 2 sits left of 5; multiplying by −1 mirrors the number line across 0, placing −2 right of −5 so −2 > −5 (just as 2 < 4 reflects to −2 > −4 below).',
            'Resolver una desigualdad usa los mismos pasos que una ecuación, con UNA regla: al multiplicar o dividir ambos lados por un negativo, invierte el signo (< ↔ >, ≤ ↔ ≥). ¿Por qué? En 2 < 5, 2 está a la izquierda de 5; multiplicar por −1 espeja la recta respecto al 0 y deja −2 a la derecha de −5, dando −2 > −5 (como 2 < 4 pasa a −2 > −4 abajo).',
          ],
          [
            'Know when NOT to flip: adding or subtracting never flips, and multiplying or dividing by a positive never flips — even when the right side is negative! In 3x < −12, dividing by positive 3 keeps x < −4. Flip only for negative factors or divisors: −4x ≤ 12 divides by −4 to give x ≥ −3, and −x ≥ 7 divides by −1 to give x ≤ −7.',
            'Recuerda cuándo NO invertir: sumar o restar nunca invierte, y multiplicar o dividir por un positivo tampoco, ¡aunque la derecha sea negativa! En 3x < −12, dividir entre 3 positivo mantiene x < −4. Invierte solo con negativos: −4x ≤ 12 divide entre −4 para dar x ≥ −3, y −x ≥ 7 divide entre −1 para dar x ≤ −7.',
          ],
          [
            'Confirm your direction by testing one easy point (like 0) in the ORIGINAL inequality. For −2x < 10, x > −5 includes 0 and −2(0) = 0 < 10 holds; forgetting to flip (x < −5) fails at −6 because −2(−6) = 12 is not < 10.',
            'Confirma el sentido probando un punto fácil (como 0) en la desigualdad ORIGINAL. En −2x < 10, x > −5 incluye 0 y cumple −2(0) = 0 < 10; olvidar invertir (x < −5) falla en −6 porque −2(−6) = 12 no es < 10.',
          ],
        ],
        visuals: [
          { after: 0, graphic: { kind: 'numline', title: L('Why multiplying by −1 flips the inequality sign', 'Por qué multiplicar por −1 invierte el signo'), variant: 'flip' } },
          {
            after: 1,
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
          [['Why negatives reverse order', 'Por qué el negativo invierte'], ['Multiplying or dividing by a negative mirrors the number line across 0: 2 < 5 flips to −2 > −5.', 'Multiplicar o dividir por un negativo espeja la recta respecto al 0: 2 < 5 se invierte a −2 > −5.']],
          [['When to flip', 'Cuándo invertir'], ['ALWAYS flip < ↔ > or ≤ ↔ ≥ when multiplying or dividing by a negative — including −x ≥ 7 → x ≤ −7.', 'SIEMPRE invierte < ↔ > o ≤ ↔ ≥ al multiplicar o dividir por un negativo, incluso en −x ≥ 7 → x ≤ −7.']],
          [['When NOT to flip', 'Cuándo NO invertir'], ['Never flip when adding, subtracting, or dividing a negative by a positive: 3x < −12 stays x < −4.', 'Nunca inviertas al sumar, restar o dividir un negativo entre un positivo: 3x < −12 sigue siendo x < −4.']],
          [['Test one point to verify', 'Prueba un punto para verificar'], ['Plug an easy number (like 0) from your solution side into the ORIGINAL inequality to confirm the shading direction.', 'Sustituye un número fácil (como 0) de tu lado solución en la desigualdad ORIGINAL para confirmar el sentido.']],
        ],
        watchOut: [
          'Do not flip the sign just because the right side is negative! In 3x < −12, dividing by positive 3 keeps x < −4 (NOT x > −4). Conversely, forgetting to flip in −2x < 10 gives x < −5, which fails when you test −6: −2(−6) = 12 is not < 10.',
          '¡No inviertas el signo solo porque el lado derecho sea negativo! En 3x < −12, dividir entre 3 positivo mantiene x < −4 (NO x > −4). Al revés, olvidar invertir en −2x < 10 da x < −5, que falla al probar −6: −2(−6) = 12 no es < 10.',
        ],
        exTitle: ['Solve −2x < 10', 'Resuelve −2x < 10'],
        exSteps: [
          ['Divide both sides by −2 and flip: x > −5', 'Divide ambos lados entre −2 e invierte: x > −5'],
          ['Check with test value 0: −2(0) = 0 < 10 ✓', 'Comprueba con el valor 0: −2(0) = 0 < 10 ✓'],
        ],
        exAnswer: 'x > −5',
        callout: ['Flip the sign ONLY when multiplying or dividing by a negative — then test one point in the original inequality.', 'Invierte el signo SOLO al multiplicar o dividir por un negativo, y comprueba un punto en la desigualdad original.'],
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
        objective: ['Read, solve, and graph "and" and "or" compound inequalities, including special cases.', 'Leer, resolver y graficar desigualdades compuestas con «y» y con «o», incluidos casos especiales.'],
        teach: [
          [
            'A compound inequality joins two bounds with AND (intersection) or OR (union). An AND condition requires BOTH inequalities to hold simultaneously — like normal temperature (97 ≤ T ≤ 99) or sandwiched −2 < x ≤ 5 (x > −2 AND x ≤ 5), shading only the overlap segment. By contrast, an OR condition like x ≤ −2 or x > 3 keeps every number passing either bound, shading two outward rays.',
            'Una desigualdad compuesta une dos límites con Y (intersección) o con O (unión). Una condición con Y exige que se cumplan AMBAS desigualdades a la vez —como temperatura normal (97 ≤ T ≤ 99) o −2 < x ≤ 5, es decir x > −2 Y x ≤ 5—, sombreando solo el segmento de intersección. En cambio, una condición con O como x ≤ −2 o x > 3 acepta todo número que cumpla un límite, sombreando dos rayos exteriores.',
          ],
          [
            'To isolate x in the center of a sandwiched AND inequality like −1 ≤ 2x + 3 < 7, apply every inverse step equally to ALL THREE parts — left, middle, and right: subtract 3 everywhere (−4 ≤ 2x < 4), then divide everywhere by 2 (−2 ≤ x < 2). Dividing by a negative flips BOTH signs together. For OR inequalities, solve each branch separately and join them with "or".',
            'Para aislar x en el centro de una desigualdad con Y como −1 ≤ 2x + 3 < 7, aplica cada paso inverso por igual a LAS TRES partes —izquierda, centro y derecha—: resta 3 en todo (−4 ≤ 2x < 4) y divide todo entre 2 (−2 ≤ x < 2). Dividir entre un negativo invierte AMBOS signos juntos. En desigualdades con O, resuelve cada rama aparte y únelas con «o».',
          ],
          [
            'Always sketch both rays to spot two classic SAT special cases: an impossible AND of non-overlapping rays (x < −1 AND x > 4) has no solution, while an OR of overlapping rays (x > −1 OR x < 4) covers the entire number line — all real numbers.',
            'Dibuja siempre ambos rayos para detectar dos casos especiales del SAT: una Y imposible de rayos separados como x < −1 Y x > 4 no tiene solución, mientras una O de rayos cruzados como x > −1 O x < 4 cubre toda la recta numérica: todos los números reales.',
          ],
        ],
        visuals: [
          { after: 0, graphic: { kind: 'numline', title: L('AND intersection segment: −2 < x ≤ 5', 'Segmento de intersección (Y): −2 < x ≤ 5'), variant: 'compound' } },
          {
            after: 1,
            graphic: {
              kind: 'ladder',
              title: L('Act on all three parts at once: −1 ≤ 2x + 3 < 7', 'Opera las tres partes a la vez: −1 ≤ 2x + 3 < 7'),
              steps: [
                { parts: ['−1', '2x + 3', '7'], rel: ['≤', '<'], op: '−3', note: L('Subtract 3 from all three parts', 'Resta 3 en las tres partes') },
                { parts: ['−4', '2x', '4'], rel: ['≤', '<'], op: '÷2', note: L('Divide all three parts by 2', 'Divide las tres partes entre 2') },
                { parts: ['−2', 'x', '2'], rel: ['≤', '<'], badge: { tone: 'good', text: L('Closed at −2, open at 2', 'Cerrado en −2, abierto en 2') } },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'scene',
              title: L('OR outward rays & compound special cases', 'Rayos exteriores (O) y casos especiales compuestos'),
              frames: [
                {
                  scene: {
                    kind: 'numberline', min: -6, max: 6,
                    shade: [{ to: -2, tone: 'accent' }, { from: 3, tone: 'accent' }],
                    points: [{ v: -2, tone: 'accent' }, { v: 3, open: true, tone: 'accent' }],
                  },
                  caption: L('OR union — x ≤ −2 or x > 3: two outward rays; passing either bound works.', 'Unión O — x ≤ −2 o x > 3: dos rayos exteriores; basta cumplir un extremo.'),
                },
                {
                  scene: {
                    kind: 'numberline', min: -6, max: 6,
                    shade: [{ to: -1, tone: 'bad' }, { from: 4, tone: 'bad' }],
                    points: [{ v: -1, open: true, tone: 'bad' }, { v: 4, open: true, tone: 'bad' }],
                  },
                  caption: L('Impossible AND — x < −1 and x > 4: zero overlap → no solution.', 'Y imposible — x < −1 y x > 4: sin intersección → sin solución.'),
                },
                {
                  scene: {
                    kind: 'numberline', min: -6, max: 6,
                    shade: [{ from: -1, tone: 'good' }, { to: 4, tone: 'good' }],
                    points: [{ v: -1, open: true, tone: 'accent' }, { v: 4, open: true, tone: 'accent2' }],
                  },
                  caption: L('All-real OR — x > −1 or x < 4: rays overlap to cover every real number.', 'O total — x > −1 o x < 4: los rayos se cruzan y cubren todos los reales.'),
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['AND = intersection (between)', 'Y = intersección (entre extremos)'], ['a < x ≤ b requires BOTH bounds simultaneously; only the overlap segment is shaded.', 'a < x ≤ b exige AMBOS límites a la vez; solo se sombrea el segmento de intersección.']],
          [['Three-part balance', 'Equilibrio en tres partes'], ['Apply every inverse move to left, middle, AND right; dividing by a negative flips BOTH signs.', 'Aplica cada operación inversa a izquierda, centro Y derecha; dividir por un negativo invierte AMBOS signos.']],
          [['OR = union (either ray)', 'O = unión (cualquier rayo)'], ['Solve each branch separately — x ≤ −2 or x > 3 keeps every number satisfying either inequality.', 'Resuelve cada rama por separado: x ≤ −2 o x > 3 incluye todo número que cumpla alguna desigualdad.']],
          [['Contradiction vs. all reals', 'Contradicción vs. todos los reales'], ['Disjoint AND, like x < −1 and x > 4, has no solution; overlapping OR, like x > −1 or x < 4, gives all real numbers.', 'Una Y sin cruce, como x < −1 y x > 4, no tiene solución; una O con cruce, como x > −1 o x < 4, da todos los reales.']],
        ],
        watchOut: [
          'Do not skip the left bound in −1 ≤ 2x + 3 < 7 (subtracting 3 only from middle and right wrongly leaves −1 ≤ 2x < 4 instead of −4 ≤ 2x < 4), and do not confuse AND with OR: x < −1 AND x > 4 has no solution, not two outward rays.',
          'No olvides el límite izquierdo en −1 ≤ 2x + 3 < 7 (restar 3 solo en centro y derecha deja mal −1 ≤ 2x < 4 en vez de −4 ≤ 2x < 4), ni confundas Y con O: x < −1 Y x > 4 no tiene solución, no dos rayos exteriores.',
        ],
        exTitle: ['Solve −1 ≤ 2x + 3 < 7', 'Resuelve −1 ≤ 2x + 3 < 7'],
        exSteps: [
          ['Subtract 3 from all three parts: −4 ≤ 2x < 4', 'Resta 3 en las tres partes: −4 ≤ 2x < 4'],
          ['Divide all three parts by 2: −2 ≤ x < 2', 'Divide las tres partes entre 2: −2 ≤ x < 2'],
        ],
        exAnswer: '−2 ≤ x < 2',
        callout: ['AND keeps only the overlap (act on all three parts); OR keeps either ray — sketch both to spot special cases.', '«Y» guarda solo la intersección (opera las tres partes); «O» guarda cualquier rayo: dibuja ambos para casos especiales.'],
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
            'Budget caps, weight limits, and savings goals translate into inequalities: "at most" gives ≤, "under" gives <, and "at least" gives ≥. With $60 for $12 items, 12x ≤ 60 gives x ≤ 5. Many SAT problems combine a fixed baseline with a variable load — an elevator with a 1000 lb cap carrying four 180-lb riders (720 lb) plus x lb cargo obeys 720 + x ≤ 1000, so x ≤ 280 lb.',
            'Presupuestos, topes de peso y metas se traducen en desigualdades: «como máximo» usa ≤, «menos de» usa < y «al menos» usa ≥. Con $60 para artículos de $12, 12x ≤ 60 da x ≤ 5. Muchos problemas del SAT suman una base fija y una variable: un ascensor con tope de 1000 lb que lleva cuatro personas de 180 lb (720 lb) más x lb cumple 720 + x ≤ 1000, dando x ≤ 280 lb.',
          ],
          [
            'For whole-number items, NEVER round to the nearest integer — let the inequality decide! Maximums (≤, <) always round DOWN: under $50 on $8 coffees gives 8c < 50 → c < 6.25, so 6 coffees ($48 < $50). Minimums (≥, >) always round UP — a huge SAT trap! For 42 riders in 10-seat vans, 10n ≥ 42 gives n ≥ 4.2, requiring 5 whole vans since 4 hold only 40.',
            'En artículos enteros, NUNCA redondees al entero más cercano: decide la desigualdad. Máximos (≤, <) bajan siempre: menos de $50 en cafés de $8 da 8c < 50 → c < 6.25, es decir 6 cafés ($48 < $50). Mínimos (≥, >) suben siempre, ¡gran trampa del SAT! Para 42 viajeros en furgonetas de 10 plazas, 10n ≥ 42 da n ≥ 4.2, exigiendo 5 furgonetas porque 4 solo llevan 40.',
          ],
          [
            'Enforce whole-number domain limits too: real item counts must be integers ≥ 0, so x ≤ 5 allows 0, 1, 2, 3, 4, or 5. Test your rounded integer and its neighbor (5 vans seat 50 ≥ 42; 4 seat 40 < 42) to catch off-by-one slips.',
            'Aplica también el dominio entero: cantidades reales deben ser enteros ≥ 0, así que x ≤ 5 permite 0, 1, 2, 3, 4 o 5. Prueba tu entero redondeado y su vecino (5 furgonetas sientan 50 ≥ 42; 4 sientan 40 < 42) para evitar errores por una unidad.',
          ],
        ],
        visuals: [
          {
            after: 0,
            graphic: {
              kind: 'ladder',
              title: L('Fixed load + cargo within 1000 lb cap', 'Carga fija + mercancía dentro del tope de 1000 lb'),
              steps: [
                { parts: ['720 + x', '1000'], rel: '≤', op: '−720', note: L('Subtract 720 from both sides', 'Resta 720 en ambos lados') },
                { parts: ['x', '280'], rel: '≤', badge: { tone: 'good', text: L('At most 280 lb cargo', 'Máximo 280 lb de carga') } },
              ],
            },
          },
          {
            after: 1,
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
                  heading: L('Minimum: 42 riders in 10-seat vans', 'Mínimo: 42 viajeros en furgonetas de 10'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['10n', '42'], rel: '≥', op: '÷10' },
                    { parts: ['n', '4.2'], rel: '≥' },
                    { parts: ['5'], badge: { tone: 'good', text: L('Round UP ↑ (50 seats ≥ 42)', 'Redondea ARRIBA ↑ (50 plazas ≥ 42)') } },
                  ],
                  footer: L('4 vans hold only 40 riders — 2 would be left behind!', '4 furgonetas solo llevan 40: ¡quedarían 2 sin asiento!'),
                },
              ],
            },
          },
        ],
        keyPoints: [
          [['Match wording to ≤, ≥, <, >', 'Empareja frases con ≤, ≥, <, >'], ['"At most" / "no more than" → ≤; "at least" / "minimum" → ≥; "under" → <; "more than" → >.', '«Como máximo» / «no más de» → ≤; «al menos» / «mínimo» → ≥; «menos de» → <; «más de» → >.']],
          [['Fixed + variable constraints', 'Restricción fija + variable'], ['Add baseline fees or weights to the variable term before comparing to the cap (720 + x ≤ 1000).', 'Suma costos o pesos fijos al término variable antes de comparar con el tope (720 + x ≤ 1000).']],
          [['Maximums DOWN, minimums UP', 'Máximos ABAJO, mínimos ARRIBA'], ['Never round blindly to the nearest integer: c < 6.25 rounds DOWN to 6, while n ≥ 4.2 vans rounds UP to 5.', 'Nunca redondees al entero más cercano: c < 6.25 baja a 6, mientras n ≥ 4.2 furgonetas sube a 5.']],
          [['Whole-number domain & neighbor check', 'Dominio entero y prueba del vecino'], ['Counts must be whole numbers ≥ 0; plug both your rounded integer and its neighbor into the original cap.', 'Las cantidades deben ser enteros ≥ 0; comprueba tu entero redondeado y su vecino en el límite original.']],
        ],
        watchOut: [
          'Never use nearest-integer rounding on whole-item inequalities! For 42 riders in 10-seat vans, n ≥ 4.2 looks close to 4, yet 4 vans hold only 40 (leaving 2 behind) — you must round UP to 5. Likewise, a budget giving x ≤ 5.8 must round DOWN to 5.',
          '¡Nunca uses redondeo al entero más cercano en desigualdades de artículos enteros! Para 42 viajeros en furgonetas de 10 asientos, n ≥ 4.2 parece cerca de 4, pero 4 furgonetas solo llevan 40 (dejan a 2 fuera): debes subir a 5. Igual, un presupuesto x ≤ 5.8 debe bajar a 5.',
        ],
        exTitle: ['How many $12 items fit a $60 budget?', '¿Cuántos artículos de $12 caben en $60?'],
        exSteps: [
          ['Model the budget cap: 12x ≤ 60', 'Modela el límite del presupuesto: 12x ≤ 60'],
          ['Divide both sides by 12: x ≤ 5', 'Divide ambos lados entre 12: x ≤ 5'],
          ['Interpret in context: at most 5 whole items', 'Interpreta en contexto: como máximo 5 artículos enteros'],
        ],
        exAnswer: 'x ≤ 5',
        callout: ['Solve first, then let the constraint round whole items: maximums round down, minimums round up — test both neighbors.', 'Resuelve primero y deja que el límite redondee enteros: máximos hacia abajo, mínimos hacia arriba; prueba ambos vecinos.'],
        kind: 'budget', goal: ['Adjust items purchased so the total stays within the $60 budget.', 'Ajusta los artículos comprados para que el total quede dentro de los $60.'], hint: ['Each item costs $12. Stay at or under $60.', 'Cada artículo cuesta $12. Mantente en $60 o menos.'], params: { mode: 'ceiling', target: 60, fixed: 0, per: 12 },
        quiz: eqQuiz('inequality-word-problems', [
          ['"At most 10" means:', '«Como máximo 10» significa:', ['x > 10', 'x ≥ 10', 'x ≤ 10', 'x < 10'], 2, '"At most 10" allows 10 or anything smaller: x ≤ 10.', '«Como máximo 10» permite 10 o cualquier valor menor: x ≤ 10.'],
          ['You need at least $200 saved, saving $25/week. Weeks w?', 'Necesitas ahorrar al menos $200, $25/semana. ¿Semanas w?', ['25w < 200', '25w ≥ 200', '25w ≤ 200', 'w ≥ 200'], 1, '"At least $200" means 200 or more: 25w ≥ 200 (which solves to w ≥ 8 weeks).', '«Al menos $200» significa 200 o más: 25w ≥ 200 (que se resuelve en w ≥ 8 semanas).'],
          ['A van holds at most 8 people. Inequality?', 'Una furgoneta lleva como máximo 8 personas. ¿Desigualdad?', ['p ≥ 8', 'p > 8', 'p ≤ 8', 'p < 8'], 2, 'Maximum capacity includes 8 and anything smaller: p ≤ 8.', 'La capacidad máxima incluye 8 y cualquier número menor: p ≤ 8.'],
          ['Spend under $50 on $8 coffees: max whole coffees?', 'Gastar menos de $50 en cafés de $8: ¿máximo de cafés enteros?', ['7', '6', '8', '5'], 1, '8c < 50 divides to c < 6.25; round down to stay under $50: 6 coffees ($48 < $50).', '8c < 50 da c < 6.25; redondea hacia abajo para gastar menos de $50: 6 cafés ($48 < $50).'],
          ['Elevator limit 1,000 lb. Four 180-lb people + x lb cargo?', 'Límite de ascensor 1,000 lb. ¿Cuatro personas de 180 lb + x lb de carga?', ['x ≤ 280', 'x ≤ 720', 'x ≥ 280', 'x = 280'], 0, 'Four people weigh 4 × 180 = 720 lb, so 720 + x ≤ 1000 → subtract 720 → x ≤ 280 lb.', 'Cuatro personas pesan 4 × 180 = 720 lb, así que 720 + x ≤ 1000 → resta 720 → x ≤ 280 lb.'],
        ]),
      }),
    ],
  },
]
