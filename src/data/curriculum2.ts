import { L, type KeyPoint, type Lesson, type Question, type Unit } from '../types'

let n = 1000
const q = (skill: string, en: string, es: string, choices: [string, string][], answer: number, exEn: string, exEs: string, d: 1 | 2 | 3 = 1): Question =>
  ({ id: `q${++n}`, skill, prompt: L(en, es), choices: choices.map(([a, b]) => L(a, b)), answer, explanation: L(exEn, exEs), difficulty: d })
const C = (s: string): [string, string] => [s, s]

interface Spec {
  id: string; unitId: string; skill: string; minutes: number
  title: [string, string]; objective: [string, string]
  teach: [string, string][]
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
            'An equation states that two expressions have the exact same value, just like two pans resting level on a balance scale. A solution is the number for x that makes the equation true — for x + 7 = 15, the solution is x = 8 because 8 + 7 = 15. To isolate x on one side, undo whatever operation was applied to it using its inverse operation, and apply that exact same change to both sides so the balance stays true.',
            'Una ecuación afirma que dos expresiones tienen exactamente el mismo valor, igual que dos platillos nivelados en una balanza. Una solución es el número que hace verdadera la igualdad: en x + 7 = 15, la solución es x = 8 porque 8 + 7 = 15. Para dejar x sola en un lado, deshaz la operación que se le aplicó usando su operación inversa, y aplica exactamente el mismo cambio en ambos lados para mantener el equilibrio.',
          ],
          [
            'There are four inverse pairs, and every one-step equation uses one of them. Addition and subtraction undo each other because opposites add to zero: in x + 7 = 15, subtract 7 from both sides to get x = 8; in x − 3 = 10, add 3 to both sides to get x = 13. Multiplication and division undo each other because dividing a number by itself gives 1: in 4x = 20, divide both sides by 4 to get x = 5; in x/4 = 6 (meaning x divided into 4 equal parts is 6), multiply both sides by 4 to get x = 24.',
            'Existen cuatro pares inversos y toda ecuación de un paso usa uno de ellos. La suma y la resta se deshacen entre sí porque dos opuestos suman cero: en x + 7 = 15, resta 7 en ambos lados para obtener x = 8; en x − 3 = 10, suma 3 en ambos lados para obtener x = 13. La multiplicación y la división se deshacen porque un número dividido entre sí mismo da 1: en 4x = 20, divide ambos lados entre 4 para obtener x = 5; en x/4 = 6 (x repartida en 4 partes iguales vale 6), multiplica ambos lados por 4 para obtener x = 24.',
          ],
          [
            'Before choosing a step, ask yourself: "What is happening to x right now, and what undoes it?" Once you find a value, substitute it back into the original equation to verify your work — for x − 3 = 10, checking 13 − 3 = 10 confirms you chose the right inverse. In real-life situations like "you started with x dollars, spent $8, and have $17 left", write the story directly as x − 8 = 17, then add 8 to both sides to recover the starting $25.',
            'Antes de elegir un paso, pregúntate: «¿qué se le está haciendo a x ahora mismo y qué operación lo deshace?». Cuando obtengas un valor, sustitúyelo en la ecuación original para comprobarlo: en x − 3 = 10, verificar 13 − 3 = 10 confirma que elegiste la inversa correcta. En historias reales como «empezaste con x dólares, gastaste $8 y te quedan $17», escribe la frase directamente como x − 8 = 17 y suma 8 en ambos lados para recuperar los $25 iniciales.',
          ],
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
      mk({
        id: '2.2', unitId: 'u2', skill: 'two-step-equations', minutes: 14,
        title: ['Two-Step Equations', 'Ecuaciones de dos pasos'],
        objective: ['Solve two-step equations like ax + b = c and x/a + b = c by undoing operations in reverse order.', 'Resolver ecuaciones de dos pasos como ax + b = c y x/a + b = c deshaciendo operaciones en orden inverso.'],
        teach: [
          [
            'In a two-step equation like 3x + 5 = 20, two operations were built around x: first x was multiplied by 3, and then 5 was added. Isolating x works like unwrapping a package — you remove the outermost layer first and work inward. Subtract 5 from both sides to get 3x = 15, then divide both sides by 3 to get x = 5.',
            'En una ecuación de dos pasos como 3x + 5 = 20 se aplicaron dos operaciones sobre x: primero se multiplicó por 3 y después se sumó 5. Aislar x funciona como desenvolver un paquete: quitas primero la capa exterior y avanzas hacia dentro. Resta 5 en ambos lados para obtener 3x = 15 y luego divide ambos lados entre 3 para llegar a x = 5.',
          ],
          [
            'Why undo addition or subtraction before multiplication or division? Dividing both sides of 3x + 5 = 20 by 3 first is mathematically legal only if you divide every term, giving x + 5/3 = 20/3 — correct, but full of fractions. Removing the loose constant term (+5) first keeps every number whole and simple. When evaluating an expression you follow PEMDAS forward; when isolating a variable you unwrap in reverse.',
            '¿Por qué conviene deshacer sumas o restas antes que multiplicaciones o divisiones? Dividir primero ambos lados de 3x + 5 = 20 entre 3 solo es válido si divides cada término, lo que produce x + 5/3 = 20/3: correcto, pero lleno de fracciones. Quitar primero el término constante (+5) mantiene los números enteros y sencillos. Al evaluar una expresión sigues PEMDAS hacia delante; al despejar una variable, lo recorres al revés.',
          ],
          [
            'The exact same two-step rhythm handles division and negative coefficients. For x/2 + 1 = 7, subtract 1 from both sides first (x/2 = 6), then multiply both sides by 2 to get x = 12. For −2x + 8 = 0, subtract 8 from both sides (−2x = −8), then divide both sides by −2 (including the minus sign!) so −2 ÷ (−2) = 1 and −8 ÷ (−2) = 4, giving x = 4. Substitute back to verify: −2(4) + 8 = −8 + 8 = 0 ✓.',
            'Exactamente el mismo ritmo de dos pasos resuelve divisiones y coeficientes negativos. En x/2 + 1 = 7, resta 1 en ambos lados primero (x/2 = 6) y luego multiplica ambos lados por 2 para obtener x = 12. En −2x + 8 = 0, resta 8 en ambos lados (−2x = −8) y luego divide ambos lados entre −2 (¡con el signo menos incluido!) para que −2 ÷ (−2) = 1 y −8 ÷ (−2) = 4, dando x = 4. Comprueba sustituyendo: −2(4) + 8 = −8 + 8 = 0 ✓.',
          ],
        ],
        keyPoints: [
          [['Step 1 — undo + or −', 'Paso 1: deshaz + o −'], ['Remove the standalone constant term from the variable\'s side first.', 'Elimina primero el término constante que está suelto en el lado de la variable.']],
          [['Step 2 — undo × or ÷', 'Paso 2: deshaz × o ÷'], ['Divide by the coefficient (or multiply away the denominator) on both sides.', 'Divide entre el coeficiente (o multiplica para quitar el denominador) en ambos lados.']],
          [['Keep negative signs together', 'Conserva el signo negativo'], ['In −2x = −8, divide both sides by −2, not +2, so x becomes positive: x = 4.', 'En −2x = −8, divide ambos lados entre −2, no entre +2, para que x quede positiva: x = 4.']],
          [['Check in the original', 'Comprueba en la original'], ['Substitute your answer into the very first equation to catch any sign or arithmetic slip.', 'Sustituye tu respuesta en la ecuación inicial para detectar cualquier error de signo o cálculo.']],
        ],
        watchOut: [
          'Do not forget the minus sign on a negative coefficient, and do not divide only part of a side. In −2x = −8, dividing by 2 leaves −x = −4 (not finished yet!); dividing both sides by −2 gives x = 4.',
          'No olvides el signo menos de un coeficiente negativo ni dividas solo una parte de un lado. En −2x = −8, dividir entre 2 deja −x = −4 (¡todavía sin despejar!); dividir ambos lados entre −2 da x = 4.',
        ],
        exTitle: ['Solve 3x + 5 = 20', 'Resuelve 3x + 5 = 20'],
        exSteps: [
          ['Subtract 5 from both sides: 3x = 15', 'Resta 5 en ambos lados: 3x = 15'],
          ['Divide both sides by 3: x = 5', 'Divide ambos lados entre 3: x = 5'],
          ['Check by substituting 5: 3(5) + 5 = 20 ✓', 'Comprueba sustituyendo 5: 3(5) + 5 = 20 ✓'],
        ],
        exAnswer: 'x = 5',
        callout: ['Reverse PEMDAS: when isolating x, undo addition and subtraction before undoing multiplication and division.', 'PEMDAS inverso: al aislar x, deshaz sumas y restas antes de deshacer multiplicaciones y divisiones.'],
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
            'When the variable appears on both sides — as in 5x + 3 = 3x + 11 — your first goal is to eliminate the variable term from one side so the equation simplifies to a familiar two-step problem. Subtract 3x from both sides: on the right, 3x − 3x adds to 0 leaving 11; on the left, 5x − 3x leaves 2x + 3. From 2x + 3 = 11, subtract 3 (2x = 8) and divide by 2 to get x = 4. Subtracting the smaller variable term usually keeps the remaining coefficient positive.',
            'Cuando la variable aparece en ambos lados —como en 5x + 3 = 3x + 11—, tu primer objetivo es eliminar el término con variable de uno de los lados para reducir la ecuación a un problema familiar de dos pasos. Resta 3x en ambos lados: a la derecha, 3x − 3x suma 0 y queda 11; a la izquierda, 5x − 3x deja 2x + 3. Desde 2x + 3 = 11, resta 3 (2x = 8) y divide entre 2 para obtener x = 4. Restar el término variable menor suele dejar un coeficiente positivo.',
          ],
          [
            'If an equation has parentheses or ungrouped like terms on one side, simplify each side on its own before working across the = sign. For 3(x − 2) = 2x + 4, distribute 3 first to get 3x − 6 = 2x + 4, subtract 2x from both sides (x − 6 = 4), and add 6 (x = 10). Notice that strategy choice can also save steps: in 2(x + 3) = 14, you can distribute to get 2x + 6 = 14 → x = 4, OR divide both sides by 2 right away to get x + 3 = 7 → x = 4, because 14 divides cleanly by 2.',
            'Si una ecuación tiene paréntesis o términos semejantes sin agrupar en un mismo lado, simplifica cada lado por separado antes de operar a ambos lados del signo =. En 3(x − 2) = 2x + 4, distribuye el 3 primero para obtener 3x − 6 = 2x + 4, resta 2x en ambos lados (x − 6 = 4) y suma 6 (x = 10). Elegir bien la estrategia también ahorra pasos: en 2(x + 3) = 14 puedes distribuir (2x + 6 = 14 → x = 4) O dividir ambos lados entre 2 desde el inicio (x + 3 = 7 → x = 4), ya que 14 es divisible entre 2.',
          ],
          [
            'Occasionally, collecting variables eliminates x from both sides at once. When that happens, read the statement that remains. In 6x + 1 = 6x + 9, subtracting 6x from both sides leaves 1 = 9, which is false no matter what x is — so the equation has no solution. By contrast, an equation like 2(x + 3) = 2x + 6 simplifies to 6 = 6, which is always true, meaning every real number is a solution.',
            'A veces, al reunir las variables, x desaparece de ambos lados al mismo tiempo. Cuando eso ocurra, lee la igualdad que queda. En 6x + 1 = 6x + 9, restar 6x en ambos lados deja 1 = 9, lo cual es falso sin importar qué valga x: la ecuación no tiene solución. En cambio, una ecuación como 2(x + 3) = 2x + 6 se reduce a 6 = 6, siempre verdadera, lo que significa que todos los números reales son solución.',
          ],
        ],
        keyPoints: [
          [['1. Simplify each side', '1. Simplifica cada lado'], ['Distribute parentheses and combine like terms on the same side before working across =.', 'Distribuye paréntesis y combina términos semejantes en un mismo lado antes de operar a ambos lados de =.']],
          [['2. Collect variable terms', '2. Reúne las variables'], ['Add or subtract a variable term from both sides so x appears on only one side.', 'Suma o resta un término con variable en ambos lados para que x quede en un solo lado.']],
          [['3. Two ways with a(x + b) = c', '3. Dos caminos en a(x + b) = c'], ['Either distribute a first, or divide both sides by a when c divides evenly.', 'Distribuye a primero, o divide ambos lados entre a si c es múltiplo exacto.']],
          [['4. Special outcomes', '4. Casos especiales'], ['False statement (1 = 9) means no solution; always-true statement (6 = 6) means all numbers.', 'Igualdad falsa (1 = 9) significa sin solución; siempre verdadera (6 = 6), todos los números.']],
        ],
        watchOut: [
          'Do not say "move 3x over" and accidentally add 3x instead of subtracting it — and if x vanishes completely in 6x + 1 = 6x + 9, the answer is not x = 0 or x = 8; the false line 1 = 9 proves there is no solution.',
          'No digas «pasa el 3x» y termines sumando 3x en vez de restarlo; y si x desaparece por completo en 6x + 1 = 6x + 9, la respuesta no es x = 0 ni x = 8: la línea falsa 1 = 9 demuestra que no hay solución.',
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
            'Turning a word problem into an equation follows four steady steps: (1) identify what you are trying to find and name it with a letter; (2) write an expression for each piece of the story; (3) connect the two equal quantities with =; (4) solve and answer in a complete sentence with units. Naming x explicitly first — "let x = the starting amount in dollars" — keeps every later step clear.',
            'Convertir un problema verbal en una ecuación sigue cuatro pasos firmes: (1) identifica qué buscas y nómbralo con una letra; (2) escribe una expresión para cada parte de la historia; (3) une con = las dos cantidades que equivalen; (4) resuelve y responde en una frase completa con unidades. Nombrar x claramente al principio —«sea x = el dinero inicial en dólares»— mantiene claro cada paso siguiente.',
          ],
          [
            'Read the structure of a sentence instead of blindly grabbing keywords. "Five more than twice a number is 21" translates piece by piece into 2x + 5 = 21. Pay special attention to subtraction order: "5 less than a number" means start with the number and subtract 5 (x − 5), never 5 − x. Likewise, "after buying a $35 book you have $65 left" starts at the unknown x, subtracts 35, and equals 65: x − 35 = 65, giving x = $100.',
            'Lee la estructura completa de la frase en lugar de cazar palabras sueltas. «Cinco más que el doble de un número es 21» se traduce pieza por pieza como 2x + 5 = 21. Presta especial atención al orden en las restas: «5 menos que un número» parte del número y le quita 5 (x − 5), nunca 5 − x. Del mismo modo, «tras comprar un libro de $35 te quedan $65» parte de la incógnita x, resta 35 e iguala a 65: x − 35 = 65, lo que da x = $100.',
          ],
          [
            'Many problems describe two related unknowns — such as two consecutive integers, or one person\'s age being twice another\'s. Instead of adding a second letter, write both quantities using the same variable: two consecutive whole numbers are x and x + 1. So "two consecutive numbers sum to 25" becomes x + (x + 1) = 25 → 2x + 1 = 25 → 2x = 24 → x = 12, giving 12 and 13 (check: 12 + 13 = 25 ✓). Always re-read the question at the end to confirm whether it asks for x or for the other quantity.',
            'Muchos problemas describen dos incógnitas relacionadas, como dos enteros consecutivos o una edad que es el doble de otra. En vez de añadir una segunda letra, escribe ambas cantidades con la misma variable: dos números enteros consecutivos son x y x + 1. Así, «dos números consecutivos suman 25» se convierte en x + (x + 1) = 25 → 2x + 1 = 25 → 2x = 24 → x = 12, lo que da 12 y 13 (comprobación: 12 + 13 = 25 ✓). Al final, vuelve a leer la pregunta para confirmar si te piden x o la otra cantidad.',
          ],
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
            'An equation like x = 3 pins down one single value, whereas an inequality describes an entire set of values that satisfy a condition. For example, x > 3 is true for 3.01, 4, 10, and 1,000 — every number to the right of 3, though not 3 itself. Everyday limits work this way: a speed limit of 50 (s ≤ 50), a minimum age of 18 (a ≥ 18), or a budget ceiling all allow many valid answers.',
            'Una ecuación como x = 3 fija un único valor, mientras que una desigualdad describe todo un conjunto de valores que cumplen una condición. Por ejemplo, x > 3 es verdadera para 3.01, 4, 10 y 1,000: todo número a la derecha de 3, aunque no el 3 mismo. Los límites cotidianos funcionan así: un límite de velocidad de 50 (s ≤ 50), una edad mínima de 18 (a ≥ 18) o un techo de presupuesto admiten muchas respuestas válidas.',
          ],
          [
            'To graph an inequality on a number line, make two decisions: the endpoint circle and the shading direction. Use an open circle for strict symbols (< and >) to show the boundary number is excluded. Use a closed (filled) circle for ≤ and ≥ (notice the extra bar underneath for "or equal to") to show the boundary is included. Then shade toward all numbers that make the sentence true — right for greater, left for less.',
            'Para graficar una desigualdad en la recta numérica tomas dos decisiones: el tipo de círculo en el extremo y la dirección del sombreado. Usa un círculo abierto para símbolos estrictos (< y >) cuando el extremo queda excluido. Usa un círculo cerrado (relleno) para ≤ y ≥ (fíjate en la línea inferior que significa «o igual a») cuando el extremo sí está incluido. Luego sombrea hacia todos los números que hacen verdadera la frase: derecha para mayor, izquierda para menor.',
          ],
          [
            'To verify a graph or check whether a specific number is a solution, substitute it into the inequality and test whether the statement is true. Is 0 a solution of x > −1? Since 0 > −1 is true, 0 lies in the shaded region. Also watch out when the variable sits on the right, as in 3 < x: read it from the variable ("x is greater than 3"), which graphs identically to x > 3 — shading to the right, not the left.',
            'Para verificar una gráfica o comprobar si un número concreto es solución, sustitúyelo en la desigualdad y comprueba si resulta verdadera. ¿Es 0 solución de x > −1? Como 0 > −1 es verdadero, el 0 pertenece a la zona sombreada. Presta atención también cuando la variable está a la derecha, como en 3 < x: léelo desde la variable («x es mayor que 3»), que se grafica exactamente igual que x > 3, sombreando hacia la derecha y no hacia la izquierda.',
          ],
        ],
        keyPoints: [
          [['Strict (< or >)', 'Estricta (< o >)'], ['Open circle at the boundary — the endpoint itself is NOT a solution.', 'Círculo abierto en el extremo: el propio límite NO es solución.']],
          [['Inclusive (≤ or ≥)', 'Inclusiva (≤ o ≥)'], ['Closed circle at the boundary — the endpoint IS included as a solution.', 'Círculo cerrado en el extremo: el límite SÍ está incluido como solución.']],
          [['Everyday phrases', 'Frases cotidianas'], ['"At least 18" means a ≥ 18; "at most 50" means s ≤ 50.', '«Al menos 18» significa a ≥ 18; «como máximo 50» significa s ≤ 50.']],
          [['Test a point', 'Prueba un valor'], ['Check an easy number like 0 in the inequality: if it makes it true, shade the side with 0.', 'Sustituye un número fácil como 0: si la hace verdadera, sombrea hacia el lado donde está el 0.']],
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
            'Solving a linear inequality follows the exact same inverse-operation steps as solving an equation — adding, subtracting, multiplying, or dividing both sides by a positive number leaves the inequality sign unchanged. There is just one vital rule to add: whenever you multiply or divide both sides by a negative number, you must flip the inequality sign (< becomes >, and ≤ becomes ≥). For −2x < 10, dividing both sides by −2 flips the sign and gives x > −5.',
            'Resolver una desigualdad lineal sigue exactamente los mismos pasos con operaciones inversas que una ecuación: sumar, restar, multiplicar o dividir ambos lados por un número positivo deja el signo intacto. Solo hay que añadir una regla fundamental: siempre que multipliques o dividas ambos lados por un número negativo, debes invertir el signo de desigualdad (< pasa a > y ≤ pasa a ≥). En −2x < 10, dividir ambos lados entre −2 invierte el signo y da x > −5.',
          ],
          [
            'Why does a negative force a flip? Look at two numbers you already know: 2 < 4, because 2 sits left of 4. Now multiply both sides by −1. The whole number line reflects across zero — 2 lands at −2 and 4 lands at −4, so −2 now sits to the right of −4: −2 > −4! Multiplying or dividing by any negative number mirrors the number line and reverses left and right, so the inequality symbol must reverse with it.',
            '¿Por qué un negativo obliga a invertir el signo? Mira dos números conocidos: 2 < 4, porque 2 está a la izquierda de 4. Ahora multiplica ambos lados por −1. Toda la recta numérica se refleja respecto al cero: 2 cae en −2 y 4 cae en −4, así que ahora −2 está a la derecha de −4: −2 > −4. Multiplicar o dividir por cualquier número negativo espeja la recta e invierte izquierda y derecha, por lo que el símbolo debe invertirse con ella.',
          ],
          [
            'Two patterns show up frequently. First, in −x ≥ 7, the hidden coefficient is −1 (−1·x ≥ 7), so dividing both sides by −1 flips the sign to x ≤ −7. Second, in a two-step problem like −4x + 2 ≤ 14, subtract 2 from both sides first (−4x ≤ 12 — subtracting never flips the sign!), then divide both sides by −4 and flip to get x ≥ −3. Finish with a quick test value from your answer — for x > −5, test x = 0 in the original: −2(0) = 0 < 10 ✓.',
            'Dos patrones aparecen muy a menudo. Primero, en −x ≥ 7 el coeficiente invisible es −1 (−1·x ≥ 7), así que dividir ambos lados entre −1 invierte el signo a x ≤ −7. Segundo, en una desigualdad de dos pasos como −4x + 2 ≤ 14, resta 2 en ambos lados primero (−4x ≤ 12: ¡restar nunca invierte el signo!) y luego divide ambos lados entre −4 invirtiendo el signo para obtener x ≥ −3. Termina probando un valor fácil de tu solución en la original: para x > −5, prueba x = 0: −2(0) = 0 < 10 ✓.',
          ],
        ],
        keyPoints: [
          [['Add or subtract', 'Sumar o restar'], ['Shifts the line without mirroring — NEVER flip the sign.', 'Desplaza la recta sin espejarla: NUNCA inviertas el signo.']],
          [['Multiply or divide by positive', 'Multiplicar o dividir por positivo'], ['Stretches or shrinks the line in place — NEVER flip the sign.', 'Estira o encoge la recta en su lugar: NUNCA inviertas el signo.']],
          [['Multiply or divide by negative', 'Multiplicar o dividir por negativo'], ['Mirrors the line across 0 — ALWAYS flip the sign (< ↔ >, ≤ ↔ ≥).', 'Espeja la recta respecto al 0: SIEMPRE invierte el signo (< ↔ >, ≤ ↔ ≥).']],
          [['Test a solution', 'Prueba una solución'], ['Pick one number from your answer and substitute it into the ORIGINAL inequality to confirm.', 'Elige un número de tu respuesta y sustitúyelo en la desigualdad ORIGINAL para confirmar.']],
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
            'Many real-world measurements must stay between two limits at the same time — a normal body temperature (97 ≤ T ≤ 99), safe tire pressure, or a healthy fasting blood-sugar reading (70 ≤ G ≤ 99). Writing −2 < x ≤ 5 is shorthand for an "and" compound inequality: x > −2 AND x ≤ 5 simultaneously. On the number line, the solution is the shaded segment between −2 and 5, open at −2 (excluded) and closed at 5 (included).',
            'Muchas mediciones reales deben mantenerse entre dos límites a la vez: una temperatura corporal normal (97 ≤ T ≤ 99), la presión segura de una llanta o una lectura saludable de glucosa (70 ≤ G ≤ 99). Escribir −2 < x ≤ 5 es una forma compacta de una desigualdad compuesta con «y»: x > −2 Y al mismo tiempo x ≤ 5. En la recta numérica, la solución es el segmento sombreado entre −2 y 5, abierto en −2 (excluido) y cerrado en 5 (incluido).',
          ],
          [
            'Because a three-part inequality like −1 ≤ 2x + 3 < 7 links two inequalities around the same middle expression, you can isolate x in the center by doing every inverse step equally to all three parts — left, middle, and right. Subtract 3 from all three parts to get −4 ≤ 2x < 4, then divide all three parts by 2 to get −2 ≤ x < 2. (If you ever divide all three parts by a negative number, both signs flip together.)',
            'Como una desigualdad de tres partes como −1 ≤ 2x + 3 < 7 une dos desigualdades alrededor de la misma expresión central, puedes aislar x en el medio aplicando cada operación inversa por igual a las tres partes: izquierda, centro y derecha. Resta 3 en las tres partes para obtener −4 ≤ 2x < 4 y luego divide las tres partes entre 2 para llegar a −2 ≤ x < 2. (Si alguna vez divides las tres partes entre un negativo, ambos signos se invierten juntos.)',
          ],
          [
            'To check whether a number belongs to an "and" interval, test it against BOTH bounds. In 97 ≤ T ≤ 99, a reading of 99.5 satisfies 97 ≤ 99.5, but fails 99.5 ≤ 99 — failing either end puts it outside the range. Notice how this differs from an "or" condition (such as a weather alert for temperatures below 0°C OR above 35°C), where passing either end triggers the condition and the graph shades two outer rays instead of one middle segment.',
            'Para comprobar si un número pertenece a un intervalo con «y», pruébalo contra AMBOS extremos. En 97 ≤ T ≤ 99, una lectura de 99.5 cumple 97 ≤ 99.5 pero falla 99.5 ≤ 99: fallar cualquiera de los dos extremos la deja fuera del rango. Fíjate en la diferencia con una condición con «o» (como una alerta por debajo de 0 °C O por encima de 35 °C), donde basta cumplir un extremo y la gráfica sombrea dos rayos exteriores en lugar de un segmento central.',
          ],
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
            'Real life rarely demands an exact total — usually you want to stay within a limit or reach at least a target. Phrases like "at most", "no more than", "under", "at least", and "more than" signal an inequality rather than an equation. With a $60 budget for $12 items, your total cost 12x may equal $60 or be less: 12x ≤ 60, which divides to x ≤ 5 (at most 5 items).',
            'La vida real rara vez exige un total exacto: por lo general quieres mantenerte dentro de un límite o alcanzar al menos una meta. Frases como «como máximo», «no más de», «menos de», «al menos» y «más de» indican una desigualdad en lugar de una ecuación. Con un presupuesto de $60 para artículos de $12, tu gasto 12x puede igualar $60 o ser menor: 12x ≤ 60, que al dividir da x ≤ 5 (como máximo 5 artículos).',
          ],
          [
            'Just like equations, many limit problems pair a fixed amount with a variable amount. If an elevator has a 1,000 lb capacity and already holds four 180-lb people (4 × 180 = 720 lb) plus x lb of cargo, the combined weight must not exceed 1,000 lb: 720 + x ≤ 1000 → x ≤ 280 lb. Check carefully whether the boundary itself is allowed: "spend under $50" is strict (8c < 50, so $50 is too much), while "at most $50" includes $50 (8c ≤ 50).',
            'Al igual que las ecuaciones, muchos problemas de límites combinan una cantidad fija con una variable. Si un ascensor tiene capacidad de 1,000 lb y ya lleva cuatro personas de 180 lb (4 × 180 = 720 lb) más x lb de carga, el peso total no debe superar 1,000 lb: 720 + x ≤ 1000 → x ≤ 280 lb. Revisa bien si el límite está permitido: «gastar menos de $50» es estricto (8c < 50, $50 ya se pasa), mientras «como máximo $50» sí incluye $50 (8c ≤ 50).',
          ],
          [
            'When the answer must be a whole number — coffees, tickets, or full weeks — the math may give a decimal, and the direction of the inequality tells you which way to round. For a maximum (8c < 50 → c < 6.25), round DOWN to 6 coffees, because 7 × $8 = $56 breaks the budget. For a minimum savings goal (40w ≥ 500 → w ≥ 12.5), round UP to 13 weeks, because 12 × $40 = $480 falls short of $500. Always test your whole-number answer back in the original condition.',
            'Cuando la respuesta debe ser un número entero —cafés, entradas o semanas completas—, el cálculo puede dar un decimal y la dirección de la desigualdad te dice hacia dónde redondear. Para un máximo (8c < 50 → c < 6.25), redondea HACIA ABAJO a 6 cafés, porque 7 × $8 = $56 supera el presupuesto. Para una meta mínima de ahorro (40w ≥ 500 → w ≥ 12.5), redondea HACIA ARRIBA a 13 semanas, porque 12 × $40 = $480 no llega a $500. Prueba siempre tu número entero en la condición original.',
          ],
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
