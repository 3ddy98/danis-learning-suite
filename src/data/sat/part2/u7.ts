// Unit 7: lessons 7.x. Spec: docs/NEXT-COURSE-PLAN.md section 5; format: docs/AUTHORING.md.
import { L, type Lesson, type Question, type Scene, type Txt, type Unit } from '../../../types'
import { shuffle, type Rand } from '../../../assessmentLogic'
import { quiz } from './kit'
import { int, nonZero, n, term, par, coef, make, undo } from '../practiceKit'

// Worked examples and figures (docs/AUTHORING.md): the spec's worked example first, then its two "more examples".
type Mapping = Extract<Scene, { kind: 'mapping' }>
type Plane = Extract<Scene, { kind: 'plane' }>
type Table = Extract<Scene, { kind: 'table' }>
type Pt = [number, number]

/** A flow picture: one node per step of the rule, with the values so far. */
const flow = (labels: Txt[], values: Txt[] = [], focus?: number): Scene =>
  ({ kind: 'flow', nodes: labels.map((label, i) => (values[i] === undefined ? { label } : { label, value: values[i] })), focus })

// Plane scenes have no circle, so the circle x² + y² = r² is drawn as 36 short segments.
const circle = (r: number) => Array.from({ length: 36 }, (_, i) => {
  const at = (k: number): Pt => [Math.round(r * Math.cos((k * Math.PI) / 18) * 1000) / 1000, Math.round(r * Math.sin((k * Math.PI) / 18) * 1000) / 1000]
  return { from: at(i), to: at(i + 1) }
})

// 7.1 What Is a Function?
const PAIRS: Mapping = { kind: 'mapping', inputs: ['1', '2'], outputs: ['4', '5', '6'], arrows: [[0, 0], [1, 1], [0, 2]] }
const PEOPLE = ['Ana', 'Ben', 'Cai'], DAYS = [L('3 May', '3 de mayo'), L('9 May', '9 de mayo')]
const BIRTHDAYS: Mapping = { kind: 'mapping', inputs: PEOPLE, outputs: DAYS, arrows: [[0, 0], [1, 1], [2, 0]] }
const BY_DAY: Mapping = { kind: 'mapping', inputs: DAYS, outputs: PEOPLE, arrows: [[0, 0], [1, 1], [0, 2]] }
const VLINE = (x: number, y0: number, y1: number) => ({ from: [x, y0] as Pt, to: [x, y1] as Pt, tone: 'accent2' as const })

const FUNCTION_EXAMPLES: Lesson['examples'] = [
  {
    title: L('Is {(1, 4), (2, 5), (1, 6)} a function?', '¿Es {(1, 4), (2, 5), (1, 6)} una función?'),
    start: 'R = {(1, 4), (2, 5), (1, 6)}',
    scene: { ...PAIRS, arrows: [] },
    steps: [
      {
        op: 'rewrite', do: L('Draw an arrow from each input to its output', 'Dibuja una flecha de cada entrada a su salida'), math: '1 → 4, 2 → 5, 1 → 6',
        why: L('In a pair (x, y), x is the input and y is its output.', 'En un par (x, y), x es la entrada e y es su salida.'),
        scene: PAIRS,
        alts: [
          { do: L('Draw the arrows from the second number to the first', 'Dibuja las flechas del segundo número al primero'),
            why: L('The input is the first number of each pair. Starting from the second tests a different relation.', 'La entrada es el primer número de cada par. Empezar por el segundo pone a prueba otra relación.') },
          { do: L('Skip the third pair (1, 6) because 1 was already used', 'Omite el tercer par (1, 6) porque el 1 ya se usó'),
            why: L('Every pair in the relation must be included. Dropping (1, 6) hides the second output of input 1.', 'Hay que incluir todos los pares de la relación. Quitar (1, 6) oculta la segunda salida de la entrada 1.') },
        ],
      },
      {
        op: 'rewrite', do: L('Look for an input that appears twice', 'Busca una entrada que aparezca dos veces'), focus: '1 → 4', math: '1 → 4, 1 → 6',
        why: L('Only a repeated input can break the rule, so that is where to look.', 'Solo una entrada repetida puede romper la regla, así que hay que buscar ahí.'),
        alts: [
          { do: L('Look for an output that appears twice', 'Busca una salida que aparezca dos veces'),
            why: L('Outputs may repeat in a function. The rule is about inputs.', 'En una función las salidas se pueden repetir. La regla trata de las entradas.') },
          { do: L('Count whether there are equal numbers of inputs and outputs', 'Cuenta si hay la misma cantidad de entradas que de salidas'),
            why: L('A function can have more or fewer outputs than inputs; what matters is that no single input splits into two outputs.', 'Una función puede tener más o menos salidas que entradas; lo que importa es que ninguna entrada se divida en dos salidas.') },
        ],
      },
      {
        op: 'rewrite', do: L('Compare the two outputs of input 1', 'Compara las dos salidas de la entrada 1'), math: '4 ≠ 6',
        why: L('Input 1 gives two different outputs, so the relation is not a function.', 'La entrada 1 da dos salidas distintas, así que la relación no es una función.'),
        scene: { ...PAIRS, flag: [0] },
        alts: [
          { do: L('Call it a function, because most inputs have one output', 'Di que es una función, porque casi todas las entradas tienen una salida'),
            why: L('One input with two outputs is enough to break the rule. Every input needs exactly one.', 'Basta una entrada con dos salidas para romper la regla. Cada entrada necesita exactamente una.') },
          { do: L('Average the two outputs of 1 to get 5', 'Promedia las dos salidas de 1 para obtener 5'),
            why: L('You cannot change the given pairs to fix a relation. Input 1 produces both 4 and 6, so it fails the function rule.', 'No puedes cambiar los pares dados para arreglar una relación. La entrada 1 produce 4 y 6, así que no cumple la regla de función.') },
        ],
      },
    ],
    check: { math: '(1, 4), (1, 6)', why: L('Both pairs really are in the set, so input 1 has two outputs.', 'Los dos pares están de verdad en el conjunto, así que la entrada 1 tiene dos salidas.') },
    answer: L('Not a function: input 1 has two outputs, 4 and 6.', 'No es una función: la entrada 1 tiene dos salidas, 4 y 6.'),
  },
  {
    title: L('Birthdays in May: person → day, and day → person', 'Cumpleaños en mayo: persona → día, y día → persona'),
    start: 'R = {(A, 3), (B, 9), (C, 3)}',
    scene: BIRTHDAYS,
    steps: [
      {
        op: 'rewrite', do: L('List the inputs: Ana, Ben and Cai', 'Haz la lista de entradas: Ana, Ben y Cai'), math: '{A, B, C}',
        why: L('Each person appears once and has one birthday, so person → day is a function. Ana and Cai sharing 3 May is fine.', 'Cada persona aparece una vez y tiene un solo cumpleaños, así que persona → día es una función. Que Ana y Cai compartan el 3 de mayo no importa.'),
        alts: [
          { do: L('Say it is not a function, because 3 appears twice', 'Di que no es una función, porque el 3 aparece dos veces'),
            why: L('There 3 is an output. Two people can share a birthday; a function only forbids one input with two outputs.', 'Ahí el 3 es una salida. Dos personas pueden cumplir años el mismo día; una función solo prohíbe una entrada con dos salidas.') },
          { do: L('Say it is not a function, because inputs are names instead of numbers', 'Di que no es una función, porque las entradas son nombres y no números'),
            why: L('Inputs and outputs do not have to be numbers. Any rule giving each input exactly one output is a function.', 'Las entradas y salidas no tienen que ser números. Toda regla que da a cada entrada una sola salida es una función.') },
        ],
      },
      {
        op: 'rewrite', do: L('Turn the arrows round: day → person', 'Da la vuelta a las flechas: día → persona'), math: '{(3, A), (9, B), (3, C)}',
        why: L('Now the dates are the inputs and the people are the outputs.', 'Ahora las fechas son las entradas y las personas son las salidas.'),
        scene: BY_DAY,
        alts: [
          { do: L('Keep the first answer: it is the same data', 'Quédate con la primera respuesta: son los mismos datos'),
            why: L('Turning the arrows round swaps inputs and outputs, so the test has to be done again.', 'Al dar la vuelta a las flechas se intercambian entradas y salidas, así que hay que repetir la prueba.') },
          { do: L('Drop one of the 3 May pairs so 3 appears only once', 'Elimina uno de los pares del 3 de mayo para que 3 aparezca una sola vez'),
            why: L('Reversing a relation keeps all its pairs. Both (3, A) and (3, C) remain when day becomes the input.', 'Invertir una relación conserva todos sus pares. Tanto (3, A) como (3, C) siguen ahí cuando el día pasa a ser la entrada.') },
        ],
      },
      {
        op: 'rewrite', do: L('Compare the outputs of input 3', 'Compara las salidas de la entrada 3'), focus: '(3, A)', math: 'A ≠ C',
        why: L('3 May leads to two people, Ana and Cai, so day → person is not a function.', 'El 3 de mayo lleva a dos personas, Ana y Cai, así que día → persona no es una función.'),
        scene: { ...BY_DAY, flag: [0] },
        alts: [
          { do: L('Call it a function: each person still has one birthday', 'Di que es una función: cada persona sigue teniendo un cumpleaños'),
            why: L('That was the first direction. Here the input is the date, and 3 May has two outputs.', 'Esa era la primera dirección. Aquí la entrada es la fecha, y el 3 de mayo tiene dos salidas.') },
          { do: L('Check only input 9, which leads to just one person', 'Revisa solo la entrada 9, que lleva a una sola persona'),
            why: L('Every input must pass the test. Input 9 is fine, but input 3 leads to both Ana and Cai, which breaks the rule.', 'Todas las entradas deben pasar la prueba. La entrada 9 está bien, pero la entrada 3 lleva a Ana y a Cai, lo que rompe la regla.') },
        ],
      },
    ],
    check: { math: '(3, A), (3, C)', why: L('Ana and Cai were both born on 3 May, so input 3 really has two outputs.', 'Ana y Cai nacieron los dos el 3 de mayo, así que la entrada 3 tiene de verdad dos salidas.') },
    answer: L('Person → birthday is a function; birthday → person is not.', 'Persona → cumpleaños es una función; cumpleaños → persona no lo es.'),
  },
  {
    title: L('The vertical line test: a circle and a U-shape', 'La prueba de la recta vertical: un círculo y una U'),
    start: 'x² + y² = 25',
    scene: { kind: 'plane', segments: circle(5) },
    steps: [
      {
        op: 'graph', do: L('Draw the vertical line x = 3', 'Traza la recta vertical x = 3'), math: 'x = 3',
        why: L('Every point on a vertical line has the same input, here x = 3.', 'Todos los puntos de una recta vertical tienen la misma entrada, aquí x = 3.'),
        scene: { kind: 'plane', segments: [...circle(5), VLINE(3, -6, 6)] },
        alts: [
          { do: L('Draw the horizontal line y = 3', 'Traza la recta horizontal y = 3'),
            why: L('A horizontal line holds an output fixed. The test is vertical because it is inputs that may not have two outputs.', 'Una recta horizontal fija una salida. La prueba es vertical porque son las entradas las que no pueden tener dos salidas.') },
          { do: L('Test only the edge line x = 5, which touches once', 'Prueba solo la recta del borde x = 5, que toca una vez'),
            why: L('Every vertical line must hit at most once. Passing at x = 5 does not save a graph that fails at x = 3.', 'Toda recta vertical debe cortar como mucho una vez. Pasar en x = 5 no salva una gráfica que falla en x = 3.') },
        ],
      },
      {
        op: 'substitute', do: L('Find where the line meets the circle', 'Busca dónde corta la recta al círculo'), math: '(3, 4), (3, −4)',
        why: L('3² + 4² = 25 and 3² + (−4)² = 25. One input, two outputs: the circle is not a function.', '3² + 4² = 25 y 3² + (−4)² = 25. Una entrada, dos salidas: el círculo no es una función.'),
        scene: { kind: 'plane', segments: [...circle(5), VLINE(3, -6, 6)], points: [{ x: 3, y: 4, label: '(3, 4)', tone: 'bad' }, { x: 3, y: -4, label: '(3, −4)', tone: 'bad' }] },
        alts: [
          { do: L('Stop at (3, 4): the line meets the circle there', 'Detente en (3, 4): ahí la recta corta el círculo'),
            why: L('The circle also runs below the x-axis, and the line meets it again at (3, −4).', 'El círculo también pasa por debajo del eje x, y la recta lo vuelve a cortar en (3, −4).') },
          { do: L('Check only y = 4 because lengths are positive', 'Revisa solo y = 4 porque las longitudes son positivas'),
            why: L('On a coordinate plane, y can be negative. Both y = 4 and y = −4 solve 3² + y² = 25, giving two outputs for x = 3.', 'En el plano cartesiano, y puede ser negativa. Tanto y = 4 como y = −4 resuelven 3² + y² = 25, dando dos salidas para x = 3.') },
        ],
      },
      {
        op: 'graph', do: L('Run the same test on the U-shape y = x²', 'Haz la misma prueba con la U, y = x²'), math: 'y = x²',
        why: L('Every vertical line meets the U exactly once, so y = x² is a function. (−2, 4) and (2, 4) share an output, which is allowed.', 'Cada recta vertical corta la U exactamente una vez, así que y = x² es una función. (−2, 4) y (2, 4) comparten salida, y eso está permitido.'),
        scene: { kind: 'plane', x: [-4, 4], y: [-2, 10], fns: [{ f: { type: 'quad', a: 1, b: 0, c: 0 }, label: 'y = x²' }], segments: [VLINE(-2, -2, 10), VLINE(2, -2, 10)],
          points: [{ x: -2, y: 4, label: '(−2, 4)', tone: 'good' }, { x: 2, y: 4, label: '(2, 4)', tone: 'good' }] },
        alts: [
          { do: L('Say the U fails: the line y = 4 meets it twice', 'Di que la U no pasa: la recta y = 4 la corta dos veces'),
            why: L('y = 4 is horizontal. Two inputs sharing the output 4 is fine; only a vertical line that meets the graph twice breaks the rule.', 'y = 4 es horizontal. Que dos entradas compartan la salida 4 no importa; solo una recta vertical que corte la gráfica dos veces rompe la regla.') },
          { do: L('Say the U fails because it curves instead of being straight', 'Di que la U no pasa porque es curva y no una recta'),
            why: L('Functions do not have to be straight lines. Every vertical line meets y = x² only once, so it is a function.', 'Las funciones no tienen que ser líneas rectas. Toda recta vertical corta y = x² una sola vez, así que es una función.') },
        ],
      },
    ],
    check: { math: '3² + (−4)² = 25', why: L('(3, −4) really is on the circle, so the input 3 has two outputs.', '(3, −4) está de verdad en el círculo, así que la entrada 3 tiene dos salidas.') },
    answer: L('The circle fails the test, because x = 3 meets it twice. The U-shape passes.', 'El círculo no pasa la prueba, porque x = 3 lo corta dos veces. La U sí la pasa.'),
  },
]
const FUNCTION_FIGURE: Lesson['figure'] = {
  scene: { ...PAIRS, flag: [0] },
  caption: L('Each arrow joins an input to its output. Input 1 has two arrows, to 4 and to 6, so this relation is not a function.', 'Cada flecha une una entrada con su salida. La entrada 1 tiene dos flechas, hacia 4 y hacia 6, así que esta relación no es una función.'),
}

// 7.2 Function Notation
const F_NODES: Txt[] = [L('Input x', 'Entrada x'), '×2', '−5', L('Output f(x)', 'Salida f(x)')]
const G_NODES: Txt[] = [L('Input x', 'Entrada x'), L('Square it', 'Elévalo al cuadrado'), '+1', L('Output g(x)', 'Salida g(x)')]
const T_NODES: Txt[] = [L('Minutes m', 'Minutos m'), '×4', '+20', L('Temperature T(m), °C', 'Temperatura T(m), °C')]

const NOTATION_EXAMPLES: Lesson['examples'] = [
  {
    title: L('f(x) = 2x − 5: find f(6), then solve f(x) = 11', 'f(x) = 2x − 5: halla f(6) y después resuelve f(x) = 11'),
    start: 'f(x) = 2x − 5',
    scene: flow(F_NODES),
    steps: [
      {
        op: 'substitute', do: L('Put 6 in place of x', 'Pon 6 en lugar de x'), focus: '2x', math: 'f(6) = 2(6) − 5',
        why: L('f(6) is the output when the input is 6, so every x becomes 6.', 'f(6) es la salida cuando la entrada es 6, así que cada x se convierte en 6.'),
        alts: [
          { do: L('Read f(6) as f times 6', 'Lee f(6) como f por 6'), why: L('The brackets hold the input. f is the name of the rule, not a number.', 'El paréntesis contiene la entrada. f es el nombre de la regla, no un número.') },
          { do: L('Write 26 − 5', 'Escribe 26 − 5'), why: L('2x with x = 6 is 2 times 6, not the digits 2 and 6 side by side.', '2x con x = 6 es 2 por 6, no los dígitos 2 y 6 juntos.') },
        ],
      },
      {
        op: 'evaluate', do: L('Multiply, then subtract', 'Multiplica y después resta'), focus: '2(6) − 5', math: 'f(6) = 7',
        why: L('2(6) = 12, and 12 − 5 = 7.', '2(6) = 12, y 12 − 5 = 7.'),
        scene: flow(F_NODES, ['6', '12', '7', '7'], 3),
        alts: [
          { do: L('Subtract first: 2(6 − 5)', 'Resta primero: 2(6 − 5)'),
            why: L('The rule doubles x first and then takes 5 away. Subtracting first gives 2, the wrong output.', 'La regla primero duplica x y después quita 5. Restar primero da 2, una salida equivocada.') },
          { do: L('Add 5 instead of subtracting: 12 + 5 = 17', 'Suma 5 en lugar de restar: 12 + 5 = 17'),
            why: L('The rule is 2x − 5, so subtract 5 from 12 to get 12 − 5 = 7.', 'La regla es 2x − 5, así que resta 5 a 12 para obtener 12 − 5 = 7.') },
        ],
      },
      {
        op: 'rewrite', do: L('Now the output is 11: set the rule equal to 11', 'Ahora la salida es 11: iguala la regla a 11'), math: '2x − 5 = 11',
        why: L('f(x) = 11 asks which input gives the output 11.', 'f(x) = 11 pregunta qué entrada da la salida 11.'),
        alts: [
          { do: L('Work out f(11)', 'Calcula f(11)'), why: L('f(11) puts 11 in as the input. Here 11 is the output, so solve for x.', 'f(11) mete 11 como entrada. Aquí 11 es la salida, así que despeja x.') },
          { do: L('Divide 11 by f to write x = 11/f', 'Divide 11 entre f para escribir x = 11/f'),
            why: L('f is the name of the rule, not a number multiplying x. Replace f(x) with its formula 2x − 5.', 'f es el nombre de la regla, no un número que multiplica a x. Sustituye f(x) por su fórmula 2x − 5.') },
        ],
      },
      {
        op: 'both', do: L('Add 5 to both sides', 'Suma 5 a ambos lados'), sym: '+5', focus: '− 5', math: '2x = 16',
        why: L('Run the machine backwards: undo its last step, − 5, first.', 'Haz funcionar la máquina al revés: deshaz primero su último paso, − 5.'),
        scene: flow(F_NODES, ['?', '16', '11', '11'], 1),
        alts: [
          { do: L('Subtract 5 from both sides', 'Resta 5 a ambos lados'), why: L('That gives 2x − 10 = 6. Adding 5 is what undoes − 5.', 'Eso da 2x − 10 = 6. Lo que deshace − 5 es sumar 5.') },
          { do: L('Divide both sides by 2 first', 'Divide primero ambos lados entre 2'),
            why: L('Dividing before adding 5 creates fractions: x − 5/2 = 11/2. Undoing − 5 first keeps whole numbers.', 'Dividir antes de sumar 5 crea fracciones: x − 5/2 = 11/2. Deshacer − 5 primero mantiene números enteros.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), sym: '÷2', focus: '2x', math: 'x = 8',
        why: L('Undo × 2 by dividing by 2.', 'Deshaz el × 2 dividiendo entre 2.'),
        scene: flow(F_NODES, ['8', '16', '11', '11'], 0),
        alts: [
          { do: L('Multiply both sides by 2', 'Multiplica ambos lados por 2'), why: L('x is already multiplied by 2; multiplying again gives 4x = 32.', 'x ya está multiplicada por 2; multiplicar otra vez da 4x = 32.') },
          { do: L('Subtract 2 from both sides', 'Resta 2 a ambos lados'),
            why: L('2x means 2 times x, so subtracting 2 gives 2x − 2 = 14 instead of isolating x.', '2x significa 2 por x, así que restar 2 da 2x − 2 = 14 en lugar de despejar x.') },
        ],
      },
    ],
    check: { math: '2(8) − 5 = 11', why: L('Feed 8 into the machine: 16, then 11. The output is 11.', 'Mete 8 en la máquina: 16 y luego 11. La salida es 11.') },
    answer: L('f(6) = 7, and f(x) = 11 when x = 8.', 'f(6) = 7, y f(x) = 11 cuando x = 8.'),
  },
  {
    title: L('g(x) = x² + 1: find g(−3)', 'g(x) = x² + 1: halla g(−3)'),
    start: 'g(x) = x² + 1',
    scene: flow(G_NODES),
    steps: [
      {
        op: 'substitute', do: L('Put −3 in place of x, in brackets', 'Pon −3 en lugar de x, entre paréntesis'), focus: 'x²', math: 'g(−3) = (−3)² + 1',
        why: L('The brackets make sure the whole −3, sign and all, gets squared.', 'El paréntesis asegura que se eleve al cuadrado todo el −3, con su signo.'),
        alts: [
          { do: L('Write −3² + 1', 'Escribe −3² + 1'), why: L('Without brackets, −3² means −(3²) = −9: only the 3 is squared.', 'Sin paréntesis, −3² significa −(3²) = −9: solo se eleva el 3.') },
          { do: L('Set x² + 1 = −3 to solve for x', 'Iguala x² + 1 = −3 para despejar x'),
            why: L('−3 sits inside the brackets, so −3 is the input x, not the output.', '−3 está dentro del paréntesis, así que −3 es la entrada x, no la salida.') },
        ],
      },
      {
        op: 'evaluate', do: L('Square −3', 'Eleva −3 al cuadrado'), focus: '(−3)²', math: 'g(−3) = 9 + 1',
        why: L('(−3)(−3) = 9: a negative times a negative is positive.', '(−3)(−3) = 9: negativo por negativo da positivo.'),
        scene: flow(G_NODES, ['−3', '9'], 1),
        alts: [
          { do: L('Double it: (−3)² = −6', 'Duplícalo: (−3)² = −6'), why: L('Squaring multiplies a number by itself, not by 2.', 'Elevar al cuadrado multiplica un número por sí mismo, no por 2.') },
          { do: L('Keep the sign: (−3)² = −9', 'Conserva el signo: (−3)² = −9'), why: L('(−3)(−3) is a negative times a negative, which is positive.', '(−3)(−3) es negativo por negativo, que da positivo.') },
        ],
      },
      {
        op: 'evaluate', do: L('Add 1', 'Suma 1'), math: 'g(−3) = 10',
        why: L('The last step of the rule adds 1: 9 + 1 = 10.', 'El último paso de la regla suma 1: 9 + 1 = 10.'),
        scene: flow(G_NODES, ['−3', '9', '10', '10'], 3),
        alts: [
          { do: L('Add 1 before squaring: (−3 + 1)²', 'Suma 1 antes de elevar: (−3 + 1)²'),
            why: L('The rule squares first, then adds 1. Adding first gives 4.', 'La regla primero eleva al cuadrado y después suma 1. Sumar primero da 4.') },
          { do: L('Divide 10 by −3 to isolate g', 'Divide 10 entre −3 para despejar g'),
            why: L('g(−3) is the output value itself, not g times −3. The calculation finishes at g(−3) = 10.', 'g(−3) es el valor de salida en sí, no g por −3. El cálculo termina en g(−3) = 10.') },
        ],
      },
    ],
    check: { math: '10 − 1 = (−3)²', why: L('Run the machine backwards: take 1 off 10 to get 9, and 9 is (−3)².', 'Haz funcionar la máquina al revés: quita 1 a 10 y queda 9, que es (−3)².') },
    answer: L('g(−3) = 10', 'g(−3) = 10'),
  },
  {
    title: L('Water heats up: T(m) = 20 + 4m. What does T(5) = 40 mean?', 'El agua se calienta: T(m) = 20 + 4m. ¿Qué significa T(5) = 40?'),
    start: 'T(m) = 20 + 4m',
    scene: flow(T_NODES),
    steps: [
      {
        op: 'substitute', do: L('Put m = 5 into the rule', 'Pon m = 5 en la regla'), focus: '4m', math: 'T(5) = 20 + 4(5)',
        why: L('T(m) is the water temperature in °C after m minutes, so T(5) is the temperature after 5 minutes.', 'T(m) es la temperatura del agua en °C después de m minutos, así que T(5) es la temperatura a los 5 minutos.'),
        alts: [
          { do: L('Put m = 40 into the rule', 'Pon m = 40 en la regla'), why: L('40 is the output, the temperature. The input, inside the brackets, is 5.', '40 es la salida, la temperatura. La entrada, dentro del paréntesis, es 5.') },
          { do: L('Multiply T by 5 on the left side', 'Multiplica T por 5 en el lado izquierdo'),
            why: L('T(5) names the temperature at m = 5; the brackets hold the input, not multiplication.', 'T(5) nombra la temperatura en m = 5; el paréntesis indica la entrada, no una multiplicación.') },
        ],
      },
      {
        op: 'evaluate', do: L('Work out the output', 'Calcula la salida'), focus: '4(5)', math: 'T(5) = 40',
        why: L('4(5) = 20 and 20 + 20 = 40, so the rule agrees: T(5) = 40.', '4(5) = 20 y 20 + 20 = 40, así que la regla coincide: T(5) = 40.'),
        scene: flow(T_NODES, ['5', '20', '40', '40'], 3),
        alts: [
          { do: L('Add first: (20 + 4)(5) = 120', 'Suma primero: (20 + 4)(5) = 120'), why: L('Multiply before adding: only the 4 is multiplied by 5.', 'Multiplica antes de sumar: solo el 4 se multiplica por 5.') },
          { do: L('Replace 4m with 4 + 5 = 9 to get 29', 'Sustituye 4m por 4 + 5 = 9 para obtener 29'),
            why: L('4m means 4 times m, not 4 + m. Here 4(5) = 20, and 20 + 20 = 40.', '4m significa 4 por m, no 4 + m. Aquí 4(5) = 20, y 20 + 20 = 40.') },
        ],
      },
      {
        op: 'rewrite', do: L('Read it as input → output', 'Léelo como entrada → salida'), math: '5 → 40',
        why: L('Input 5 minutes, output 40 °C: after 5 minutes of heating, the water is at 40 °C.', 'Entrada 5 minutos, salida 40 °C: después de 5 minutos calentándose, el agua está a 40 °C.'),
        alts: [
          { do: L('Read it as 40 minutes → 5 °C', 'Léelo como 40 minutos → 5 °C'),
            why: L('The number in the brackets is the input (minutes); the number after = is the output (degrees).', 'El número del paréntesis es la entrada (minutos); el número después del = es la salida (grados).') },
          { do: L('Read 40 as the temperature rise per minute', 'Lee 40 como la subida de temperatura por minuto'),
            why: L('The rate is 4 °C per minute. T(5) = 40 gives the total temperature, 40 °C, at minute 5.', 'La tasa es 4 °C por minuto. T(5) = 40 da la temperatura total, 40 °C, en el minuto 5.') },
        ],
      },
    ],
    check: { math: '(40 − 20) ÷ 4 = 5', why: L('Run the machine backwards from 40 °C: take off 20, divide by 4, and you are back at 5 minutes.', 'Haz funcionar la máquina al revés desde 40 °C: quita 20, divide entre 4 y vuelves a 5 minutos.') },
    answer: L('T(5) = 40 means that after 5 minutes the water is at 40 °C.', 'T(5) = 40 significa que a los 5 minutos el agua está a 40 °C.'),
  },
]
const NOTATION_FIGURE: Lesson['figure'] = {
  scene: flow([L('Input', 'Entrada'), '×3', '+2', L('Output', 'Salida')], ['4', '12', '14', 'f(4) = 14'], 3),
  caption: L('The rule f(x) = 3x + 2 as a machine: 4 goes in, is multiplied by 3, then 2 is added. The output is f(4) = 14.', 'La regla f(x) = 3x + 2 como máquina: entra 4, se multiplica por 3 y después se suma 2. La salida es f(4) = 14.'),
}

// 7.3 Domain, Range & Reading Graphs
const DOMAIN = L('domain', 'dominio'), RANGE = L('range', 'rango')
const PATH: Plane = { kind: 'plane', x: [-1, 7], y: [-1, 6], segments: [{ from: [0, 1], to: [4, 5] }, { from: [4, 5], to: [6, 2] }],
  points: [{ x: 0, y: 1, label: '(0, 1)' }, { x: 4, y: 5, label: '(4, 5)' }, { x: 6, y: 2, label: '(6, 2)' }] }
const TICKETS: Plane = { kind: 'plane', x: [-1, 12], y: [-10, 90] }
const TICKET_DOTS = Array.from({ length: 11 }, (_, k) => ({ x: k, y: 8 * k }))
const AFTERNOON: Plane = { kind: 'plane', x: [-1, 7], y: [10, 30], segments: [{ from: [0, 20], to: [2, 27] }, { from: [2, 27], to: [6, 14] }],
  points: [{ x: 0, y: 20, label: '(0, 20)' }, { x: 2, y: 27, label: '(2, 27)' }, { x: 6, y: 14, label: '(6, 14)' }] }

const DOMAIN_EXAMPLES: Lesson['examples'] = [
  {
    title: L('Read a graph from (0, 1) up to (4, 5), then down to (6, 2)', 'Lee una gráfica que sube de (0, 1) a (4, 5) y baja a (6, 2)'),
    start: '(0, 1) → (4, 5) → (6, 2)',
    scene: PATH,
    steps: [
      {
        op: 'rewrite', do: L('Read the domain: from the leftmost x to the rightmost x', 'Lee el dominio: de la x más a la izquierda a la x más a la derecha'), math: '0 ≤ x ≤ 6',
        why: L('The graph starts at x = 0, ends at x = 6 and covers every x in between.', 'La gráfica empieza en x = 0, termina en x = 6 y cubre todas las x intermedias.'),
        scene: { ...PATH, brackets: [{ axis: 'x', from: 0, to: 6, label: DOMAIN }] },
        alts: [
          { do: L('Use the y-values: 1 ≤ x ≤ 5', 'Usa los valores de y: 1 ≤ x ≤ 5'),
            why: L('The domain is the inputs, read along the x-axis. The y-values give the range.', 'El dominio son las entradas, que se leen sobre el eje x. Los valores de y dan el rango.') },
          { do: L('Stop the domain at the peak: 0 ≤ x ≤ 4', 'Detén el dominio en el pico: 0 ≤ x ≤ 4'),
            why: L('The graph continues past the peak all the way to (6, 2), so x runs to 6.', 'La gráfica sigue más allá del pico hasta (6, 2), así que x llega hasta 6.') },
        ],
      },
      {
        op: 'rewrite', do: L('Read the range: from the lowest y to the highest y', 'Lee el rango: de la y más baja a la y más alta'), math: '1 ≤ y ≤ 5',
        why: L('The lowest point is at y = 1 and the peak is at y = 5.', 'El punto más bajo está en y = 1 y el pico, en y = 5.'),
        scene: { ...PATH, brackets: [{ axis: 'x', from: 0, to: 6, label: DOMAIN }, { axis: 'y', from: 1, to: 5, label: RANGE }] },
        alts: [
          { do: L('Use the two ends: 1 ≤ y ≤ 2', 'Usa los dos extremos: 1 ≤ y ≤ 2'), why: L('The highest point is the peak in the middle, (4, 5), not an end.', 'El punto más alto es el pico del medio, (4, 5), no un extremo.') },
          { do: L('Use the x-values: 0 ≤ y ≤ 6', 'Usa los valores de x: 0 ≤ y ≤ 6'),
            why: L('0 to 6 is the horizontal span (domain). Range measures vertical heights along the y-axis, from 1 to 5.', 'De 0 a 6 es el ancho horizontal (dominio). El rango mide alturas verticales en el eje y, de 1 a 5.') },
        ],
      },
      {
        op: 'rewrite', do: L('Find where the graph rises and where it falls', 'Busca dónde sube la gráfica y dónde baja'), math: '0 ≤ x ≤ 4 | 4 ≤ x ≤ 6',
        why: L('It rises from x = 0 to 4 (increasing), then falls from 4 to 6 (decreasing).', 'Sube de x = 0 a 4 (es creciente) y después baja de 4 a 6 (es decreciente).'),
        scene: { ...PATH, segments: [{ from: [0, 1], to: [4, 5], tone: 'good' }, { from: [4, 5], to: [6, 2], tone: 'bad' }],
          brackets: [{ axis: 'x', from: 0, to: 4, label: L('rises', 'sube') }, { axis: 'x', from: 4, to: 6, label: L('falls', 'baja') }] },
        alts: [
          { do: L('Describe it with y: it increases from y = 1 to 5', 'Descríbelo con y: crece de y = 1 a 5'),
            why: L('Increasing and decreasing are given as x-intervals: where along the x-axis the graph goes up or down.', 'Creciente y decreciente se dan como intervalos de x: en qué tramo del eje x la gráfica sube o baja.') },
          { do: L('Call it increasing on the whole graph because every y is positive', 'Di que crece en toda la gráfica porque toda y es positiva'),
            why: L('Positive y-values only mean above the x-axis. From x = 4 to 6 the graph heads downhill, so it is decreasing there.', 'Valores positivos de y solo significan encima del eje x. De x = 4 a 6 la gráfica baja, así que ahí es decreciente.') },
        ],
      },
      {
        op: 'evaluate', do: L('Find the average rate of change from x = 0 to 4', 'Halla la tasa de cambio promedio de x = 0 a 4'), math: '4 ÷ 4 = 1',
        why: L('Change in output over change in input: y rises 5 − 1 = 4 while x moves 4 − 0 = 4.', 'Cambio en la salida entre cambio en la entrada: y sube 5 − 1 = 4 mientras x avanza 4 − 0 = 4.'),
        scene: { ...PATH, stairs: { x: 0, y: 1, run: 4, rise: 4, count: 1 } },
        alts: [
          { do: L('Use the two ends, (0, 1) and (6, 2)', 'Usa los dos extremos, (0, 1) y (6, 2)'),
            why: L('The question asks about x = 0 to 4, so use the points at those inputs: (0, 1) and (4, 5).', 'La pregunta es de x = 0 a 4, así que usa los puntos de esas entradas: (0, 1) y (4, 5).') },
          { do: L('Stop after subtracting y-values: 5 − 1 = 4', 'Detente tras restar los valores de y: 5 − 1 = 4'),
            why: L('4 is the total rise, not the rate per unit of x. Divide by the input change 4 − 0 = 4 to get 4 ÷ 4 = 1.', '4 es la subida total, no la tasa por unidad de x. Divide entre el cambio de entrada 4 − 0 = 4 para obtener 4 ÷ 4 = 1.') },
        ],
      },
    ],
    check: { math: '1 + 1(4) = 5', why: L('Start at y = 1 and rise 1 for each of the 4 steps across: you reach the peak, 5.', 'Empieza en y = 1 y sube 1 por cada uno de los 4 pasos: llegas al pico, 5.') },
    answer: L('Domain 0 ≤ x ≤ 6 and range 1 ≤ y ≤ 5. It increases from x = 0 to 4 and decreases from 4 to 6; the average rate of change from 0 to 4 is 1.',
      'Dominio 0 ≤ x ≤ 6 y rango 1 ≤ y ≤ 5. Crece de x = 0 a 4 y decrece de 4 a 6; la tasa de cambio promedio de 0 a 4 es 1.'),
  },
  {
    title: L('Tickets cost $8 and you have $80: find the domain', 'Los boletos cuestan $8 y tienes $80: halla el dominio'),
    start: 'C = 8n',
    scene: { ...TICKETS, fns: [{ f: { type: 'line', m: 8, b: 0 }, dashed: true, from: 0, to: 11, label: 'C = 8n' }] },
    steps: [
      {
        op: 'rewrite', do: L('Spend at most $80', 'Gasta como máximo $80'), math: '8n ≤ 80',
        why: L('n tickets cost 8n dollars, and that cannot go over the $80 you have.', 'n boletos cuestan 8n dólares, y eso no puede pasar de los $80 que tienes.'),
        alts: [
          { do: L('Write 8n = 80', 'Escribe 8n = 80'), why: L('You may also buy fewer tickets. $80 is a limit, not the exact amount spent.', 'También puedes comprar menos boletos. $80 es un límite, no lo que gastas exactamente.') },
          { do: L('Write 8n ≥ 80', 'Escribe 8n ≥ 80'),
            why: L('You have $80 total, so the cost 8n cannot exceed 80. "At most $80" means ≤ 80, not ≥ 80.', 'Tienes $80 en total, así que el costo 8n no puede superar 80. «Como máximo $80» significa ≤ 80, no ≥ 80.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 8', 'Divide ambos lados entre 8'), sym: '÷8', focus: '8n', math: 'n ≤ 10',
        why: L('At most 10 tickets: dividing by a positive number keeps the ≤.', 'Como máximo 10 boletos: dividir entre un número positivo mantiene el ≤.'),
        alts: [
          { do: L('Subtract 8 from both sides', 'Resta 8 a ambos lados'), why: L('8n means 8 times n, so undo it by dividing.', '8n significa 8 por n, así que se deshace dividiendo.') },
          { do: L('Flip the sign to n ≥ 10', 'Invierte el signo a n ≥ 10'),
            why: L('Dividing by a positive number, 8, keeps the inequality pointing the same way: n ≤ 10.', 'Dividir entre un número positivo, 8, mantiene el sentido de la desigualdad: n ≤ 10.') },
        ],
      },
      {
        op: 'rewrite', do: L('Keep only whole numbers from 0 up', 'Quédate solo con los números enteros desde 0'), math: '{0, 1, 2, …, 10}',
        why: L('You cannot buy −1 or 2.5 tickets, so the inputs are the whole numbers 0 to 10, and the graph is 11 separate dots.', 'No se pueden comprar −1 ni 2.5 boletos, así que las entradas son los números enteros de 0 a 10, y la gráfica son 11 puntos sueltos.'),
        scene: { ...TICKETS, points: TICKET_DOTS, brackets: [{ axis: 'x', from: 0, to: 10, label: DOMAIN }] },
        alts: [
          { do: L('Use every number from 0 to 10, like 2.5', 'Usa todos los números de 0 a 10, como 2.5'),
            why: L('Tickets come whole. 2.5 tickets cannot be bought, so the graph is dots, not a solid line.', 'Los boletos son enteros. No se pueden comprar 2.5 boletos, así que la gráfica son puntos, no una línea continua.') },
          { do: L('Include negative whole numbers: …, −2, −1, 0, …, 10', 'Incluye enteros negativos: …, −2, −1, 0, …, 10'),
            why: L('The number of tickets bought cannot be negative, so the domain starts at 0.', 'El número de boletos comprados no puede ser negativo, así que el dominio empieza en 0.') },
        ],
      },
    ],
    check: { math: '8(10) = 80, 8(11) = 88 > 80', why: L('10 tickets cost exactly $80, and an 11th would take the total to $88, over budget.', '10 boletos cuestan exactamente $80, y uno más llevaría el total a $88, por encima del presupuesto.') },
    answer: L('The domain is {0, 1, 2, …, 10}: whole numbers of tickets from 0 to 10.', 'El dominio es {0, 1, 2, …, 10}: números enteros de boletos de 0 a 10.'),
  },
  {
    title: L('An afternoon of temperatures: the average rate of change from noon to 6 pm', 'Las temperaturas de una tarde: la tasa de cambio promedio de las 12:00 a las 18:00'),
    start: '(0, 20) → (2, 27) → (6, 14)',
    scene: AFTERNOON,
    steps: [
      {
        op: 'rewrite', do: L('Read the two ends: noon (t = 0) and 6 pm (t = 6)', 'Lee los dos extremos: las 12:00 (t = 0) y las 18:00 (t = 6)'), focus: '(0, 20)', math: 'T(0) = 20, T(6) = 14',
        why: L('T(t) is the temperature t hours after noon. An average rate of change uses only the start and the end of the interval.', 'T(t) es la temperatura t horas después de las 12:00. Una tasa de cambio promedio usa solo el principio y el final del intervalo.'),
        scene: { ...AFTERNOON, fns: [{ f: { type: 'line', m: -1, b: 20 }, dashed: true, from: 0, to: 6, tone: 'accent2' }] },
        alts: [
          { do: L('Use the peak (2, 27) as the end', 'Usa el pico (2, 27) como final'),
            why: L('The interval runs to 6 pm, so the end is at t = 6, wherever the peak is.', 'El intervalo llega hasta las 18:00, así que el final está en t = 6, esté donde esté el pico.') },
          { do: L('Average all three temperatures: (20 + 27 + 14) ÷ 3', 'Promedia las tres temperaturas: (20 + 27 + 14) ÷ 3'),
            why: L('Average rate of change measures how output changes per unit of time using only the start t = 0 and end t = 6.', 'La tasa de cambio promedio mide cuánto cambia la salida por unidad de tiempo usando solo el inicio t = 0 y el final t = 6.') },
        ],
      },
      {
        op: 'evaluate', do: L('Change in temperature: end minus start', 'Cambio de temperatura: final menos principio'), math: '14 − 20 = −6',
        why: L('From 20 °C at noon to 14 °C at 6 pm, the temperature changed by −6 °C.', 'De 20 °C a las 12:00 a 14 °C a las 18:00, la temperatura cambió −6 °C.'),
        alts: [
          { do: L('Work out 20 − 14 = 6', 'Calcula 20 − 14 = 6'),
            why: L('That is start minus end, so the sign comes out wrong. It got colder, so the change is negative.', 'Eso es principio menos final, así que el signo sale mal. Se enfrió, así que el cambio es negativo.') },
          { do: L('Subtract the peak from the end: 14 − 27 = −13', 'Resta el pico al final: 14 − 27 = −13'),
            why: L('The interval starts at t = 0 where T(0) = 20, not at t = 2 where T(2) = 27.', 'El intervalo empieza en t = 0 donde T(0) = 20, no en t = 2 donde T(2) = 27.') },
        ],
      },
      {
        op: 'evaluate', do: L('Divide by the change in time, 6 − 0 = 6 hours', 'Divide entre el cambio de tiempo, 6 − 0 = 6 horas'), focus: '−6', math: '−6 ÷ 6 = −1',
        why: L('On average the temperature fell 1 °C each hour.', 'En promedio, la temperatura bajó 1 °C cada hora.'),
        alts: [
          { do: L('Drop the minus sign: 1 °C per hour', 'Quita el signo menos: 1 °C por hora'), why: L('It ended colder than it started, so the average rate is negative.', 'Terminó más fría de lo que empezó, así que la tasa promedio es negativa.') },
          { do: L('Divide by 2 segments instead of 6 hours: −6 ÷ 2 = −3', 'Divide entre 2 tramos en lugar de 6 horas: −6 ÷ 2 = −3'),
            why: L('Divide by the elapsed time 6 − 0 = 6 hours, not by the number of segments on the graph.', 'Divide entre el tiempo transcurrido 6 − 0 = 6 horas, no entre el número de tramos de la gráfica.') },
        ],
      },
    ],
    check: { math: '20 + 6(−1) = 14', why: L('Start at 20 °C and change by −1 °C an hour for 6 hours: you reach 14 °C.', 'Empieza en 20 °C y cambia −1 °C por hora durante 6 horas: llegas a 14 °C.') },
    answer: L('−1 °C per hour: over the afternoon it cooled 1 °C an hour on average, even though it warmed up until 2 pm.', '−1 °C por hora: a lo largo de la tarde se enfrió 1 °C por hora en promedio, aunque se calentó hasta las 14:00.'),
  },
]
const DOMAIN_FIGURE: Lesson['figure'] = {
  scene: { ...PATH, brackets: [{ axis: 'x', from: 0, to: 6, label: DOMAIN }, { axis: 'y', from: 1, to: 5, label: RANGE }] },
  caption: L('Read the domain along the x-axis, from 0 to 6, and the range up the y-axis, from 1 to 5.', 'Lee el dominio sobre el eje x, de 0 a 6, y el rango sobre el eje y, de 1 a 5.'),
}

// 7.4 Arithmetic Sequences
const DIFF = L('Difference', 'Diferencia')
const terms = (a1: number, d: number, ns: number[]): Txt[][] => ns.map(n => [String(n), String(a1 + (n - 1) * d).replace('-', '−')])
const SEQ = (rows: Txt[][], extra: Partial<Table> = {}): Table => ({ kind: 'table', head: ['n', 'aₙ'], rows, ...extra })

const SEQUENCE_EXAMPLES: Lesson['examples'] = [
  {
    title: L('The 10th term of 7, 11, 15, …', 'El término 10 de 7, 11, 15, …'),
    start: '7, 11, 15, …',
    scene: SEQ(terms(7, 4, [1, 2, 3])),
    steps: [
      {
        op: 'evaluate', do: L('Find the common difference', 'Halla la diferencia común'), math: 'd = 11 − 7 = 4',
        why: L('Each term is 4 more than the one before: 15 − 11 = 4 as well.', 'Cada término es 4 más que el anterior: 15 − 11 = 4 también.'),
        scene: SEQ(terms(7, 4, [1, 2, 3]), { diffs: [{ label: DIFF, values: ['+4', '+4'] }] }),
        alts: [
          { do: L('Take d = 7, the first term', 'Toma d = 7, el primer término'), why: L('7 is where the sequence starts. d is the gap between neighbouring terms.', '7 es donde empieza la sucesión. d es el salto entre términos vecinos.') },
          { do: L('Subtract backwards: d = 7 − 11 = −4', 'Resta al revés: d = 7 − 11 = −4'),
            why: L('Always subtract a term minus the previous term: 11 − 7 = 4. The terms grow, so d is positive.', 'Resta siempre un término menos el anterior: 11 − 7 = 4. Los términos crecen, así que d es positiva.') },
        ],
      },
      {
        op: 'substitute', do: L('Count the steps to the 10th term: 9 steps of 4', 'Cuenta los pasos hasta el término 10: 9 pasos de 4'), math: 'a₁₀ = 7 + 9·4',
        why: L('Term 1 is already at 7, so getting to term 10 takes 10 − 1 = 9 steps.', 'El término 1 ya está en 7, así que llegar al término 10 lleva 10 − 1 = 9 pasos.'),
        scene: SEQ([...terms(7, 4, [1, 2, 3]), ['…', '…'], ['10', '7 + 9·4']], { focus: { row: 4 } }),
        alts: [
          { do: L('Write a₁₀ = 7 + 10·4', 'Escribe a₁₀ = 7 + 10·4'), why: L('That takes 10 steps and lands on the 11th term, 47.', 'Eso da 10 pasos y cae en el término 11, que es 47.') },
          { do: L('Multiply 4 by 10 only: a₁₀ = 10·4 = 40', 'Multiplica solo 4 por 10: a₁₀ = 10·4 = 40'),
            why: L('That ignores the starting term 7. Start at a₁ = 7 and add 9 steps of 4.', 'Eso ignora el primer término 7. Empieza en a₁ = 7 y suma 9 pasos de 4.') },
        ],
      },
      {
        op: 'evaluate', do: L('Multiply, then add', 'Multiplica y después suma'), focus: '9·4', math: 'a₁₀ = 43',
        why: L('9·4 = 36, and 7 + 36 = 43.', '9·4 = 36, y 7 + 36 = 43.'),
        scene: SEQ([...terms(7, 4, [1, 2, 3]), ['…', '…'], ...terms(7, 4, [10])], { focus: { row: 4 } }),
        alts: [
          { do: L('Add first: (7 + 9)·4 = 64', 'Suma primero: (7 + 9)·4 = 64'), why: L('Only the steps are multiplied: 9 steps of 4 make 36, added to the 7.', 'Solo se multiplican los pasos: 9 pasos de 4 son 36, que se suman al 7.') },
          { do: L('Add all three numbers: 7 + 9 + 4 = 20', 'Suma los tres números: 7 + 9 + 4 = 20'),
            why: L('9·4 means 9 steps of 4, which is 9 × 4 = 36, then 7 + 36 = 43.', '9·4 significa 9 pasos de 4, que son 9 × 4 = 36, y luego 7 + 36 = 43.') },
        ],
      },
    ],
    check: { math: '4(10) + 3 = 43', why: L('The rule aₙ = 4n + 3 gives 7, 11, 15 for n = 1, 2, 3, and 43 for n = 10.', 'La regla aₙ = 4n + 3 da 7, 11, 15 para n = 1, 2, 3, y 43 para n = 10.') },
    answer: L('a₁₀ = 43', 'a₁₀ = 43'),
  },
  {
    title: L('A rule for 20, 17, 14, …', 'Una regla para 20, 17, 14, …'),
    start: '20, 17, 14, …',
    scene: SEQ(terms(20, -3, [1, 2, 3])),
    steps: [
      {
        op: 'evaluate', do: L('Find the common difference', 'Halla la diferencia común'), math: 'd = 17 − 20 = −3',
        why: L('Each term is 3 less than the one before, so d is negative.', 'Cada término es 3 menos que el anterior, así que d es negativa.'),
        scene: SEQ(terms(20, -3, [1, 2, 3]), { diffs: [{ label: DIFF, values: ['−3', '−3'] }] }),
        alts: [
          { do: L('Take d = 3', 'Toma d = 3'), why: L('The terms go down, so each step subtracts 3: d = −3.', 'Los términos bajan, así que cada paso resta 3: d = −3.') },
          { do: L('Take d = 20, the starting term', 'Toma d = 20, el primer término'),
            why: L('20 is a₁, where the sequence begins. The common difference d is the step between consecutive terms: 17 − 20 = −3.', '20 es a₁, donde empieza la sucesión. La diferencia común d es el paso entre términos consecutivos: 17 − 20 = −3.') },
        ],
      },
      {
        op: 'substitute', do: L('Use aₙ = a₁ + (n − 1)d with a₁ = 20 and d = −3', 'Usa aₙ = a₁ + (n − 1)d con a₁ = 20 y d = −3'), math: 'aₙ = 20 − 3(n − 1)',
        why: L('Term n is the first term plus n − 1 steps of −3, which is 20 − 3(n − 1).', 'El término n es el primer término más n − 1 pasos de −3, es decir, 20 − 3(n − 1).'),
        alts: [
          { do: L('Write aₙ = 20 − 3n', 'Escribe aₙ = 20 − 3n'), why: L('That gives 17 for n = 1, not 20: by term n only n − 1 steps have been taken.', 'Eso da 17 para n = 1, no 20: hasta el término n solo se han dado n − 1 pasos.') },
          { do: L('Swap a₁ and d: aₙ = −3 + 20(n − 1)', 'Intercambia a₁ y d: aₙ = −3 + 20(n − 1)'),
            why: L('The first term a₁ = 20 stands alone, and the step d = −3 multiplies (n − 1).', 'El primer término a₁ = 20 va solo, y el paso d = −3 multiplica a (n − 1).') },
        ],
      },
      {
        op: 'distribute', do: L('Multiply out the brackets', 'Quita los paréntesis'), focus: '− 3(n − 1)', math: 'aₙ = 20 − 3n + 3',
        why: L('−3 times n is −3n, and −3 times −1 is +3.', '−3 por n es −3n, y −3 por −1 es +3.'),
        alts: [
          { do: L('Write 20 − 3n − 3', 'Escribe 20 − 3n − 3'), why: L('The −3 multiplies both terms: −3 times −1 is +3, because two negatives make a positive.', 'El −3 multiplica los dos términos: −3 por −1 es +3, porque dos negativos dan positivo.') },
          { do: L('Write 20 − 3n − 1 without multiplying −1 by −3', 'Escribe 20 − 3n − 1 sin multiplicar −1 por −3'),
            why: L('−3 multiplies every term inside the brackets, including −1: (−3)(−1) = 3.', '−3 multiplica cada término dentro del paréntesis, incluido −1: (−3)(−1) = 3.') },
        ],
      },
      {
        op: 'combine', do: L('Combine the numbers', 'Junta los números'), math: 'aₙ = 23 − 3n',
        why: L('20 + 3 = 23; the n-term stays as it is.', '20 + 3 = 23; el término con n se queda igual.'),
        scene: { kind: 'plane', x: [0, 7], y: [0, 24], fns: [{ f: { type: 'line', m: -3, b: 23 }, dashed: true, label: 'aₙ = 23 − 3n' }],
          points: [1, 2, 3, 4, 5, 6].map(n => ({ x: n, y: 23 - 3 * n })), stairs: { x: 1, y: 20, run: 1, rise: -3, count: 3 } },
        alts: [
          { do: L('Combine 20 − 3n into 17n', 'Junta 20 − 3n en 17n'), why: L('20 and −3n are unlike terms: one has n, the other does not.', '20 y −3n no son términos semejantes: uno tiene n y el otro no.') },
          { do: L('Subtract 3 from 20 to get aₙ = 17 − 3n', 'Resta 3 a 20 para obtener aₙ = 17 − 3n'),
            why: L('Both 20 and +3 are positive constants, so combine them by adding: 20 + 3 = 23.', 'Tanto 20 como +3 son constantes positivas, así que júntalas sumando: 20 + 3 = 23.') },
        ],
      },
    ],
    check: { math: '23 − 3(3) = 14', why: L('n = 3 gives 14, the third term.', 'n = 3 da 14, el tercer término.') },
    answer: L('aₙ = 23 − 3n', 'aₙ = 23 − 3n'),
  },
  {
    title: L('Which term of 4, 9, 14, … is 99?', '¿Qué término de 4, 9, 14, … es 99?'),
    start: '4, 9, 14, …',
    scene: SEQ(terms(4, 5, [1, 2, 3]), { diffs: [{ label: DIFF, values: ['+5', '+5'] }] }),
    steps: [
      {
        op: 'substitute', do: L('Set the nth term equal to 99', 'Iguala el término n-ésimo a 99'), math: '4 + 5(n − 1) = 99',
        why: L('a₁ = 4 and d = 5, and we want the n whose term is 99.', 'a₁ = 4 y d = 5, y buscamos el n cuyo término es 99.'),
        alts: [
          { do: L('Divide 99 by 5', 'Divide 99 entre 5'), why: L('The sequence starts at 4, not at 0, so 99 is not just a number of fives.', 'La sucesión empieza en 4, no en 0, así que 99 no es solo una cantidad de cincos.') },
          { do: L('Plug n = 99 into the formula: 4 + 5(99 − 1)', 'Sustituye n = 99 en la fórmula: 4 + 5(99 − 1)'),
            why: L('That finds the 99th term (494). Here 99 is the term value aₙ, so solve for n.', 'Eso calcula el término 99 (494). Aquí 99 es el valor aₙ, así que despeja n.') },
        ],
      },
      {
        op: 'both', do: L('Subtract 4 from both sides', 'Resta 4 a ambos lados'), sym: '−4', focus: '4', math: '5(n − 1) = 95',
        why: L('Undo the + 4 first, and the brackets stay whole.', 'Deshaz primero el + 4, y el paréntesis queda entero.'),
        alts: [
          { do: L('Divide both sides by 5 first', 'Divide primero ambos lados entre 5'),
            why: L('The 4 is not multiplied by 5, so dividing now makes fractions: 4/5 + (n − 1) = 99/5.', 'El 4 no está multiplicado por 5, así que dividir ahora crea fracciones: 4/5 + (n − 1) = 99/5.') },
          { do: L('Add 4 and 5 first: 9(n − 1) = 99', 'Suma 4 y 5 primero: 9(n − 1) = 99'),
            why: L('5 multiplies (n − 1), so you cannot add 4 and 5 before multiplying. Undo + 4 from both sides instead.', '5 multiplica a (n − 1), así que no puedes sumar 4 y 5 antes de multiplicar. Mejor deshaz el + 4 en ambos lados.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 5', 'Divide ambos lados entre 5'), sym: '÷5', focus: '5(n − 1)', math: 'n − 1 = 19',
        why: L('5 multiplies the brackets, so dividing by 5 undoes it: 95 ÷ 5 = 19.', 'El 5 multiplica al paréntesis, así que dividir entre 5 lo deshace: 95 ÷ 5 = 19.'),
        alts: [
          { do: L('Subtract 5 from both sides', 'Resta 5 a ambos lados'), why: L('5(n − 1) is 5 times the brackets; subtracting 5 does not undo multiplying.', '5(n − 1) es 5 por el paréntesis; restar 5 no deshace una multiplicación.') },
          { do: L('Add 1 to both sides before dividing by 5', 'Suma 1 a ambos lados antes de dividir entre 5'),
            why: L('The − 1 is locked inside 5(n − 1), so it is multiplied by 5. Divide both sides by 5 first.', 'El − 1 está encerrado dentro de 5(n − 1), multiplicado por 5. Divide primero ambos lados entre 5.') },
        ],
      },
      {
        op: 'both', do: L('Add 1 to both sides', 'Suma 1 a ambos lados'), sym: '+1', focus: '− 1', math: 'n = 20',
        why: L('n − 1 = 19 counts the steps; the term number is one more.', 'n − 1 = 19 cuenta los pasos; el número de término es uno más.'),
        scene: SEQ([...terms(4, 5, [1, 2, 3]), ['…', '…'], ...terms(4, 5, [19, 20])], { focus: { row: 5 } }),
        alts: [
          { do: L('Stop at n = 19', 'Detente en n = 19'), why: L('19 is the number of steps from the first term. The 19th term is 94; 99 is one step further.', '19 es el número de pasos desde el primer término. El término 19 es 94; 99 está un paso más allá.') },
          { do: L('Subtract 1 from 19 to get n = 18', 'Resta 1 a 19 para obtener n = 18'),
            why: L('In n − 1 = 19, undo − 1 by adding 1 to both sides: 19 + 1 = 20.', 'En n − 1 = 19, deshaz − 1 sumando 1 a ambos lados: 19 + 1 = 20.') },
        ],
      },
    ],
    check: { math: '4 + 5(20 − 1) = 99', why: L('4 + 95 = 99, so the 20th term is 99.', '4 + 95 = 99, así que el término 20 es 99.') },
    answer: L('99 is the 20th term.', '99 es el término 20.'),
  },
]
const SEQUENCE_FIGURE: Lesson['figure'] = {
  scene: SEQ(terms(7, 4, [1, 2, 3, 4]), { diffs: [{ label: DIFF, values: ['+4', '+4', '+4'] }] }),
  caption: L('Each term is 4 more than the one before. Term n is the first term plus n − 1 steps of 4: aₙ = 7 + 4(n − 1).', 'Cada término es 4 más que el anterior. El término n es el primer término más n − 1 pasos de 4: aₙ = 7 + 4(n − 1).'),
}

export const U7: Unit = {
  id: 'u7',
  title: L('Functions', 'Funciones'),
  summary: L('Relations, function notation, domain and range, and arithmetic sequences.', 'Relaciones, notación de funciones, dominio y rango, y sucesiones aritméticas.'),
  lessons: [
    {
      id: '7.1', unitId: 'u7', skill: 'functions-intro', minutes: 12,
      title: L('What Is a Function?', '¿Qué es una función?'),
      objective: L('Decide whether a relation is a function from a list of pairs, a table, a graph or a rule.', 'Decidir si una relación es una función a partir de una lista de pares, una tabla, una gráfica o una regla.'),
      teach: [
        L('A function is a rule that matches every input with exactly one output. Think of a vending machine: pressing button B2 always drops the same snack. If one button could randomly drop two different snacks, the machine would fail the rule and would not be a function. Functions appear as sets of ordered pairs, tables, mapping diagrams, graphs, or equations linking an input x to an output y.',
          'Una función es una regla que empareja cada entrada con exactamente una salida. Piensa en una máquina expendedora: pulsar el botón B2 siempre entrega el mismo producto. Si un botón pudiera entregar dos productos distintos, la máquina rompería la regla y no sería una función. Las funciones aparecen como pares ordenados, tablas, diagramas de flechas, gráficas o ecuaciones que unen una entrada x con una salida y.'),
        L('When reading a list of pairs, a table, or a mapping diagram, scan the inputs (the x-column or first number in each pair). Repeated outputs are completely allowed — Ana and Cai can share a birthday, and in y = x², both 2 and −2 give 4. What breaks a function is a repeated input tied to two different outputs, like (1, 4) and (1, 6), because input 1 has no single answer.',
          'Al leer una lista de pares, una tabla o un diagrama de flechas, revisa las entradas (la columna x o el primer número de cada par). Las salidas repetidas están permitidas: Ana y Cai pueden cumplir años el mismo día, y en y = x², tanto 2 como −2 dan 4. Lo que rompe una función es una entrada repetida con dos salidas distintas, como (1, 4) y (1, 6), porque la entrada 1 no tiene una sola respuesta.'),
        L('On a coordinate graph, every vertical line marks a single input x, giving you the vertical line test. Sweep a vertical line across the entire graph: if every vertical line crosses at most once, it is a function; if any vertical line hits two or more points — as x = 3 hits (3, 4) and (3, −4) on the circle x² + y² = 25 — it is not.',
          'En una gráfica de coordenadas, cada recta vertical marca una sola entrada x, lo que da la prueba de la recta vertical. Recorre toda la gráfica con una recta vertical: si cada una corta como máximo una vez, es una función; si alguna toca dos o más puntos — como x = 3 corta en (3, 4) y (3, −4) el círculo x² + y² = 25 — no lo es.'),
      ],
      visuals: [
        {
          after: 1,
          graphic: {
            kind: 'scene',
            title: L('Mapping test: shared output vs. split input', 'Prueba de flechas: salida compartida frente a entrada dividida'),
            frames: [
              {
                scene: { kind: 'mapping', inputs: ['1', '2', '3'], outputs: ['4', '5'], arrows: [[0, 0], [1, 1], [2, 0]] },
                caption: L('Function ✓ — inputs 1 and 3 share output 4, and every input has just 1 arrow.', 'Función ✓ — las entradas 1 y 3 comparten la salida 4, y cada entrada tiene solo 1 flecha.'),
              },
              {
                scene: { kind: 'mapping', inputs: ['1', '2'], outputs: ['4', '5', '6'], arrows: [[0, 0], [1, 1], [0, 2]] },
                caption: L('Check input 1: it sends an arrow to 4 and another arrow to 6.', 'Revisa la entrada 1: envía una flecha a 4 y otra flecha a 6.'),
              },
              {
                scene: { kind: 'mapping', inputs: ['1', '2'], outputs: ['4', '5', '6'], arrows: [[0, 0], [1, 1], [0, 2]], flag: [0] },
                caption: L('Not a function ✗ — one input (1) gives 2 different outputs (4 and 6).', 'No es función ✗ — una entrada (1) da 2 salidas distintas (4 y 6).'),
              },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'diagram',
            title: L('Vertical line test on a graph', 'Prueba de la recta vertical en una gráfica'),
            variant: 'vlt',
          },
        },
      ],
      keyPoints: [
        { label: L('Core rule', 'Regla central'), text: L('Every input gets exactly 1 output. Inputs do not have to be numbers — people, dates, or buttons all work.', 'Cada entrada recibe exactamente 1 salida. Las entradas no tienen que ser números: personas, fechas o botones también sirven.') },
        { label: L('Repeated inputs break it', 'Entradas repetidas la rompen'), text: L('If one input x has two different outputs — like (1, 4) and (1, 6), or x² + y² = 25 giving y = 4 and y = −4 at x = 3 — the relation is not a function.', 'Si una misma entrada x tiene dos salidas distintas — como (1, 4) y (1, 6), o x² + y² = 25 dando y = 4 e y = −4 en x = 3 — la relación no es función.') },
        { label: L('Repeated outputs are allowed', 'Las salidas repetidas valen'), text: L('Different inputs may share an output: in y = x², both 2 and −2 give 4, and in {(3, 7), (5, 7), (8, 7)}, inputs 3, 5, and 8 each appear once with output 7.', 'Entradas distintas pueden compartir salida: en y = x², tanto 2 como −2 dan 4, y en {(3, 7), (5, 7), (8, 7)}, las entradas 3, 5 y 8 aparecen una vez con salida 7.') },
        { label: L('Vertical line test', 'Prueba de la recta vertical'), text: L('A graph is a function only if every vertical line meets it at most once — curves like y = x² pass, while a circle fails.', 'Una gráfica es función solo si toda recta vertical la corta como mucho una vez: curvas como y = x² pasan, pero un círculo no.') },
      ],
      watchOut: L('Do not reject a relation just because an output repeats. In y = x², (−2, 4) and (2, 4) share output 4, yet each input x gives only 1 output. Always check for a repeated input, not a repeated output.',
        'No rechaces una relación solo porque una salida se repita. En y = x², (−2, 4) y (2, 4) comparten la salida 4, pero cada entrada x da solo 1 salida. Busca siempre una entrada repetida, no una salida repetida.'),
      callout: L('One input, one output. Two inputs may share an output; one input may never have two.', 'Una entrada, una salida. Dos entradas pueden compartir salida; una entrada nunca puede tener dos.'),
      examples: FUNCTION_EXAMPLES, figure: FUNCTION_FIGURE,
      interactive: {
        kind: 'machine',
        goal: L('Three machines, three rules. Feed each one inputs, and try some inputs twice. Then label each machine: is it a function or not?', 'Tres máquinas, tres reglas. Dale entradas a cada una y prueba algunas dos veces. Después marca cada máquina: ¿es una función o no?'),
        hint: L('A machine fails only when one input gives two different outputs. Different inputs that give the same output are fine.', 'Una máquina falla solo si una entrada da dos salidas distintas. Que entradas distintas den la misma salida no es problema.'),
        // y = 2x + 1; a "square root" machine that answers 4 → 2 or −2; a constant machine that always gives 5.
        params: { mode: 'relation', machines: [{ ops: [['×', 2], ['+', 1]] }, { multi: true }, { const: 5 }] },
      },
      quiz: quiz('7.1', 'functions-intro', [
        { q: ['Which set of pairs is a function?', '¿Qué conjunto de pares es una función?'],
          choices: ['{(1, 2), (1, 3), (2, 4)}', '{(1, 2), (2, 3), (3, 2)}', '{(2, 5), (3, 6), (2, 7)}', '{(0, 1), (5, 2), (5, 3)}'], answer: 1,
          why: ['Inputs 1, 2 and 3 each appear once, so each has one output. The output 2 repeats, which is allowed. Each other set repeats an input with two different outputs.',
            'Las entradas 1, 2 y 3 aparecen una vez cada una, así que cada una tiene una salida. La salida 2 se repite, y eso está permitido. Cada uno de los otros conjuntos repite una entrada con dos salidas distintas.'] },
        { q: ['A library gives each member a card number. Is "each member → their card number" a function?', 'Una biblioteca da a cada socio un número de carné. ¿Es «cada socio → su número de carné» una función?'],
          choices: [['Yes: each member has exactly one card number', 'Sí: cada socio tiene exactamente un número de carné'], ['No: there are many members and many numbers', 'No: hay muchos socios y muchos números'],
            ['No: an input has to be a number', 'No: una entrada tiene que ser un número'], ['Only if the numbers go up in order', 'Solo si los números van en orden']], answer: 0,
          why: ['Each member (input) has exactly one card number (output), so it is a function. Inputs do not have to be numbers, and a function can have as many inputs as you like.',
            'Cada socio (entrada) tiene exactamente un número de carné (salida), así que es una función. Las entradas no tienen que ser números, y una función puede tener tantas entradas como quieras.'] },
        { q: ['A graph passes the vertical line test when…', 'Una gráfica pasa la prueba de la recta vertical cuando…'],
          choices: [['some vertical line meets it exactly once', 'alguna recta vertical la corta exactamente una vez'], ['every horizontal line meets it at most once', 'toda recta horizontal la corta como mucho una vez'],
            ['every vertical line meets it at most once', 'toda recta vertical la corta como mucho una vez'], ['it is a straight line', 'es una recta']], answer: 2,
          why: ['A vertical line picks out one input x. If every such line meets the graph at most once, no input has two outputs. One line is not enough: the test needs every one. Curves can pass too.',
            'Una recta vertical marca una entrada x. Si toda recta así corta la gráfica como mucho una vez, ninguna entrada tiene dos salidas. Una sola recta no basta: la prueba exige todas. Las curvas también pueden pasarla.'] },
        { q: ['Is y = x² a function?', '¿Es y = x² una función?'],
          choices: [['No: 2 and −2 give the same output', 'No: 2 y −2 dan la misma salida'], ['No: its graph is not a straight line', 'No: su gráfica no es una recta'],
            ['Only for positive values of x', 'Solo para valores positivos de x'], ['Yes: each input x gives only one y', 'Sí: cada entrada x da solo una y']], answer: 3,
          why: ['Squaring a number gives one result, so each input has one output. 2 and −2 sharing the output 4 is two inputs with one output, which is allowed.',
            'Elevar un número al cuadrado da un solo resultado, así que cada entrada tiene una salida. Que 2 y −2 compartan la salida 4 son dos entradas con una salida, y eso está permitido.'] },
        { q: ['Is {(3, 7), (5, 7), (8, 7)} a function?', '¿Es {(3, 7), (5, 7), (8, 7)} una función?'],
          choices: [['No: the output 7 is repeated', 'No: la salida 7 se repite'], ['Yes: each input has exactly one output', 'Sí: cada entrada tiene exactamente una salida'],
            ['No: the output never changes, so there is no rule', 'No: la salida nunca cambia, así que no hay regla'], ['You cannot tell without a formula', 'No se puede saber sin una fórmula']], answer: 1,
          why: ['Inputs 3, 5 and 8 each appear once, each with the output 7. Sharing an output is allowed, so this constant relation is a function, and the pairs are enough to decide.',
            'Las entradas 3, 5 y 8 aparecen una vez cada una, todas con la salida 7. Compartir salida está permitido, así que esta relación constante es una función, y los pares bastan para decidirlo.'] },
      ]),
    },
    {
      id: '7.2', unitId: 'u7', skill: 'function-notation', minutes: 12,
      title: L('Function Notation', 'Notación de funciones'),
      objective: L('Read, evaluate and solve with f(x), and say what it means in context.', 'Leer, evaluar y resolver con f(x), y explicar qué significa en contexto.'),
      teach: [
        L('Function notation writes f(x) — read "f of x" — for the output of rule f when you feed in input x. Writing f(x) = 3x + 2 tells the same relationship as y = 3x + 2, while also naming the function and showing the input right inside the parentheses.',
          'La notación de funciones escribe f(x) — que se lee «f de x» — para la salida de la regla f cuando entra x. Escribir f(x) = 3x + 2 expresa la misma relación que y = 3x + 2, pero además nombra la función y muestra la entrada dentro del paréntesis.'),
        L('Function notation asks two opposite questions. To evaluate f(4), substitute 4 for x and calculate the output: f(4) = 3(4) + 2 = 14. To solve f(x) = 20, the output 20 is given, so set 3x + 2 = 20 and undo the steps to find the input x = 6.',
          'La notación plantea dos preguntas opuestas. Para evaluar f(4), sustituye x por 4 y calcula la salida: f(4) = 3(4) + 2 = 14. Para resolver f(x) = 20, ya conoces la salida 20, así que iguala 3x + 2 = 20 y deshaz los pasos para hallar la entrada x = 6.'),
        L('When substituting a negative number, wrap it in parentheses so the sign stays attached — in g(x) = x² − 3, g(−2) = (−2)² − 3 = 4 − 3 = 1. In real contexts, read the parentheses as the input and the number after = as the output: if C(h) = 15h + 40 is the dollar cost of h repair hours, C(3) = 85 means 3 hours cost $85.',
          'Al sustituir un número negativo, enciérralo entre paréntesis para conservar su signo: en g(x) = x² − 3, g(−2) = (−2)² − 3 = 4 − 3 = 1. En contextos reales, lee el paréntesis como entrada y el número tras = como salida: si C(h) = 15h + 40 es el costo en dólares de h horas de reparación, C(3) = 85 significa que 3 horas cuestan $85.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Following an input through f(x) = 3x + 2', 'Sigue una entrada a través de f(x) = 3x + 2'),
            frames: [
              { scene: flow([L('Input x', 'Entrada x'), '×3', '+2', L('Output f(x)', 'Salida f(x)')], ['4'], 0), caption: L('Start with input x = 4 inside f(4).', 'Empieza con la entrada x = 4 dentro de f(4).') },
              { scene: flow([L('Input x', 'Entrada x'), '×3', '+2', L('Output f(x)', 'Salida f(x)')], ['4', '12'], 1), caption: L('Multiply by 3: 3(4) = 12.', 'Multiplica por 3: 3(4) = 12.') },
              { scene: flow([L('Input x', 'Entrada x'), '×3', '+2', L('Output f(x)', 'Salida f(x)')], ['4', '12', '14'], 2), caption: L('Add 2: 12 + 2 = 14.', 'Suma 2: 12 + 2 = 14.') },
              { scene: flow([L('Input x', 'Entrada x'), '×3', '+2', L('Output f(x)', 'Salida f(x)')], ['4', '12', '14', 'f(4) = 14'], 3), caption: L('Output: f(4) = 14.', 'Salida: f(4) = 14.') },
            ],
          },
        },
        {
          after: 1,
          graphic: {
            kind: 'compare',
            title: L('Evaluate vs. Solve for f(x) = 3x + 2', 'Evaluar frente a resolver en f(x) = 3x + 2'),
            cols: [
              {
                heading: L('Evaluate f(4) — input given', 'Evaluar f(4) — dan la entrada'),
                tone: 'accent',
                steps: [
                  { parts: ['f(4)', '3(4) + 2'], note: L('Substitute x = 4', 'Sustituye x = 4') },
                  { parts: ['f(4)', '12 + 2'] },
                  { parts: ['f(4)', '14'], badge: { tone: 'good', text: L('Output is 14', 'Salida: 14') } },
                ],
                footer: L('Number inside f(…) is the input.', 'El número dentro de f(…) es la entrada.'),
              },
              {
                heading: L('Solve f(x) = 20 — output given', 'Resolver f(x) = 20 — dan la salida'),
                tone: 'accent2',
                steps: [
                  { parts: ['3x + 2', '20'], op: '−2' },
                  { parts: ['3x', '18'], op: '÷3' },
                  { parts: ['x', '6'], badge: { tone: 'good', text: L('Input is 6', 'Entrada: 6') } },
                ],
                footer: L('Number after = is the output.', 'El número tras = es la salida.'),
              },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'ladder',
            title: L('Evaluating with a negative input: g(x) = x² − 3', 'Evaluar con entrada negativa: g(x) = x² − 3'),
            steps: [
              { parts: ['g(−2)', '(−2)² − 3'], note: L('Wrap −2 in parentheses', 'Encierra −2 entre paréntesis') },
              { parts: ['g(−2)', '4 − 3'], note: L('(−2)(−2) = 4, positive', '(−2)(−2) = 4, positivo') },
              { parts: ['g(−2)', '1'], badge: { tone: 'good', text: L('Not −7', 'No −7') } },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Name, not multiplication', 'Nombre, no multiplicación'), text: L('f(x) names the output of rule f at input x; f(4) never means f × 4.', 'f(x) nombra la salida de la regla f en la entrada x; f(4) nunca significa f × 4.') },
        { label: L('Evaluate vs. solve', 'Evaluar frente a resolver'), text: L('Find f(4) gives the input and asks for the output. Solve f(x) = 20 gives the output and asks for x.', 'Halla f(4) da la entrada y pide la salida. Resuelve f(x) = 20 da la salida y pide x.') },
        { label: L('Parentheses protect signs', 'El paréntesis protege el signo'), text: L('When substituting a negative number into x², write (−2)² = 4 so the minus sign gets squared too.', 'Al sustituir un número negativo en x², escribe (−2)² = 4 para que el signo menos también se eleve al cuadrado.') },
        { label: L('Reading context', 'Leer el contexto'), text: L('In C(10) = 50, the 10 inside is the input (10 photos) and 50 is the output ($50).', 'En C(10) = 50, el 10 de dentro es la entrada (10 fotos) y 50 es la salida ($50).') },
      ],
      watchOut: L('Do not mix up solving f(x) = 21 with evaluating f(21). For f(x) = 4x + 1, solving f(x) = 21 sets 4x + 1 = 21 to get x = 5, whereas substituting 21 for x computes f(21) = 85 — a completely different question.',
        'No confundas resolver f(x) = 21 con evaluar f(21). En f(x) = 4x + 1, resolver f(x) = 21 iguala 4x + 1 = 21 para obtener x = 5, mientras que sustituir x por 21 calcula f(21) = 85, otra pregunta distinta.'),
      callout: L('f(2) means "put 2 in", not "f times 2". And f(x) = 20 asks for the input.', 'f(2) significa «mete el 2», no «f por 2». Y f(x) = 20 pregunta por la entrada.'),
      examples: NOTATION_EXAMPLES, figure: NOTATION_FIGURE,
      interactive: {
        kind: 'machine',
        goal: L('Feed inputs to the machine f and read each result as f(input) = output. Once you can predict three outputs, build the rule f(x) = … from the cards.', 'Dale entradas a la máquina f y lee cada resultado como f(entrada) = salida. Cuando puedas predecir tres salidas, arma la regla f(x) = … con las tarjetas.'),
        hint: L('f(2) = 5 means input 2, output 5. Compare a few inputs with their outputs: what is done to every input?', 'f(2) = 5 significa entrada 2, salida 5. Compara algunas entradas con sus salidas: ¿qué se le hace a cada entrada?'),
        // f(x) = 4x − 3, so f(2) = 5; the other cards are distractors.
        params: { mode: 'notation', ops: [['×', 4], ['−', 3]], cards: [['×', 4], ['−', 3], ['×', 3], ['+', 3], ['−', 4]], name: 'f' },
      },
      quiz: quiz('7.2', 'function-notation', [
        { q: ['f(x) = x + 9. Find f(1).', 'f(x) = x + 9. Halla f(1).'],
          choices: ['9', '10', '8', '1'], answer: 1,
          why: ['Put 1 in for x: f(1) = 1 + 9 = 10. (9 would be f(0), and 1 is only the input.)', 'Sustituye x por 1: f(1) = 1 + 9 = 10. (9 sería f(0), y 1 es solo la entrada.)'] },
        { q: ['f(x) = 5x − 2. Find f(−1).', 'f(x) = 5x − 2. Halla f(−1).'],
          choices: ['3', '−3', '−7', '7'], answer: 2,
          why: ['5(−1) = −5, then −5 − 2 = −7. Losing the sign of −1 gives 3; adding the 2 instead of subtracting gives −3.', '5(−1) = −5, y luego −5 − 2 = −7. Si se pierde el signo de −1 sale 3; si se suma el 2 en vez de restarlo sale −3.'] },
        { q: ['f(x) = 4x + 1. Solve f(x) = 21.', 'f(x) = 4x + 1. Resuelve f(x) = 21.'],
          choices: ['x = 5', 'x = 85', 'x = 20', 'x = 5.5'], answer: 0,
          why: ['f(x) = 21 gives the output, so solve 4x + 1 = 21: 4x = 20 and x = 5. Check: f(5) = 21. 85 is f(21), the answer to a different question.',
            'f(x) = 21 da la salida, así que resuelve 4x + 1 = 21: 4x = 20 y x = 5. Comprobación: f(5) = 21. 85 es f(21), la respuesta a otra pregunta.'] },
        { q: ['C(n) = 2n + 30 is the cost in dollars of printing n photos. What does C(10) = 50 mean?', 'C(n) = 2n + 30 es el costo en dólares de imprimir n fotos. ¿Qué significa C(10) = 50?'],
          choices: [['50 photos cost $10', '50 fotos cuestan $10'], ['Each photo costs $50', 'Cada foto cuesta $50'], ['10 photos cost $50', '10 fotos cuestan $50'], ['C times 10 is 50', 'C por 10 es 50']], answer: 2,
          why: ['The input n = 10 is the number of photos and the output 50 is the cost: 2(10) + 30 = 50. So 10 photos cost $50.', 'La entrada n = 10 es el número de fotos y la salida 50 es el costo: 2(10) + 30 = 50. Así que 10 fotos cuestan $50.'] },
        { q: ['g(x) = x² − 3. Find g(−2).', 'g(x) = x² − 3. Halla g(−2).'],
          choices: ['−7', '1', '−5', '7'], answer: 1,
          why: ['(−2)² = 4, because a negative times a negative is positive. Then 4 − 3 = 1. Squaring −2 as −4 gives −7.', '(−2)² = 4, porque negativo por negativo es positivo. Luego 4 − 3 = 1. Si se eleva −2 al cuadrado como −4, sale −7.'] },
      ]),
    },
    {
      id: '7.3', unitId: 'u7', skill: 'domain-range', minutes: 14,
      title: L('Domain, Range & Reading Graphs', 'Dominio, rango y lectura de gráficas'),
      objective: L('Find domain and range from a graph, a table or a situation, and read a graph\'s main features.', 'Hallar el dominio y el rango a partir de una gráfica, una tabla o una situación, y leer los rasgos principales de una gráfica.'),
      teach: [
        L('The domain of a function is the set of all allowed inputs (read left to right along the x-axis), and the range is the set of all outputs that actually occur (read bottom to top along the y-axis). A battery draining from 100% to 0% in 10 hours has domain 0 ≤ t ≤ 10 and range 0 ≤ B ≤ 100.',
          'El dominio de una función es el conjunto de todas las entradas permitidas (de izquierda a derecha sobre el eje x), y el rango es el conjunto de todas las salidas que ocurren (de abajo arriba sobre el eje y). Una batería que baja de 100% a 0% en 10 horas tiene dominio 0 ≤ t ≤ 10 y rango 0 ≤ B ≤ 100.'),
        L('Real-world context also tells you whether the domain is continuous (every value on an interval) or discrete (separate whole numbers). If tickets cost $6 and you have at most $30, you can only buy 0, 1, 2, 3, 4, or 5 whole tickets — never −2 or 2.5 — so the domain is the list {0, 1, 2, 3, 4, 5}.',
          'El contexto real también indica si el dominio es continuo (todos los valores de un intervalo) o discreto (números enteros separados). Si cada boleto cuesta $6 y tienes como máximo $30, solo puedes comprar 0, 1, 2, 3, 4 o 5 boletos enteros — nunca −2 ni 2.5 — así que el dominio es la lista {0, 1, 2, 3, 4, 5}.'),
        L('Reading a graph left to right also reveals where the function is increasing (y rises as x rises) and decreasing (y falls as x rises). Between any two inputs a and b, the average rate of change is (f(b) − f(a)) ÷ (b − a): the same rise-over-run idea as slope, applied to any curve or segment.',
          'Al leer una gráfica de izquierda a derecha también ves dónde la función es creciente (y sube cuando x sube) y decreciente (y baja cuando x sube). Entre dos entradas a y b, la tasa de cambio promedio es (f(b) − f(a)) ÷ (b − a): la misma idea de subida entre avance que la pendiente, aplicada a cualquier gráfica.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Reading domain, range, and rising/falling intervals', 'Leer dominio, rango e intervalos crecientes y decrecientes'),
            frames: [
              {
                scene: { ...PATH, brackets: [{ axis: 'x', from: 0, to: 6, label: DOMAIN }] },
                caption: L('Domain along x (left to right): 0 ≤ x ≤ 6.', 'Dominio sobre x (izquierda a derecha): 0 ≤ x ≤ 6.'),
              },
              {
                scene: { ...PATH, brackets: [{ axis: 'x', from: 0, to: 6, label: DOMAIN }, { axis: 'y', from: 1, to: 5, label: RANGE }] },
                caption: L('Range along y (lowest to highest peak): 1 ≤ y ≤ 5.', 'Rango sobre y (del punto más bajo al pico más alto): 1 ≤ y ≤ 5.'),
              },
              {
                scene: { ...PATH, segments: [{ from: [0, 1], to: [4, 5], tone: 'good' }, { from: [4, 5], to: [6, 2], tone: 'bad' }],
                  brackets: [{ axis: 'x', from: 0, to: 4, label: L('rises', 'sube') }, { axis: 'x', from: 4, to: 6, label: L('falls', 'baja') }] },
                caption: L('Increasing on 0 ≤ x ≤ 4 (green); decreasing on 4 ≤ x ≤ 6 (red).', 'Creciente en 0 ≤ x ≤ 4 (verde); decreciente en 4 ≤ x ≤ 6 (rojo).'),
              },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'ladder',
            title: L('Average rate of change from f(1) = 4 to f(3) = 10', 'Tasa de cambio promedio de f(1) = 4 a f(3) = 10'),
            steps: [
              { parts: ['(f(3) − f(1)) / (3 − 1)'], note: L('Change in output ÷ change in input', 'Cambio en la salida ÷ cambio en la entrada') },
              { parts: ['(10 − 4) / (3 − 1)'], op: '−', note: L('Subtract end minus start on top and bottom', 'Resta final menos inicio arriba y abajo') },
              { parts: ['6 / 2'], op: '÷2', note: L('Divide by the input gap', 'Divide entre el salto de entrada') },
              { parts: ['3'], badge: { tone: 'good', text: L('+3 output per 1 in x', '+3 de salida por cada 1 en x') } },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Domain (x) vs. Range (y)', 'Dominio (x) frente a rango (y)'), text: L('Scan left-to-right for domain (inputs) and bottom-to-top for range (outputs) — include middle peaks or valleys, not just endpoints.', 'Recorre de izquierda a derecha el dominio (entradas) y de abajo arriba el rango (salidas), incluyendo picos o valles intermedios, no solo extremos.') },
        { label: L('Discrete vs. continuous', 'Discreto frente a continuo'), text: L('Countable items like tickets use a set of whole numbers {0, 1, 2, …}; time or temperature uses an interval like 0 ≤ t ≤ 10.', 'Artículos contables como boletos usan números enteros {0, 1, 2, …}; tiempo o temperatura usan un intervalo como 0 ≤ t ≤ 10.') },
        { label: L('Increasing & decreasing', 'Creciente y decreciente'), text: L('Always read left to right: going uphill means increasing (y rises as x rises); going downhill means decreasing.', 'Lee siempre de izquierda a derecha: subir significa creciente (y sube cuando x sube); bajar significa decreciente.') },
        { label: L('Average rate of change', 'Tasa de cambio promedio'), text: L('Compute (f(b) − f(a)) ÷ (b − a) using only the two endpoints of the interval.', 'Calcula (f(b) − f(a)) ÷ (b − a) usando solo los dos extremos del intervalo.') },
      ],
      watchOut: L('Do not stop after subtracting the outputs when finding an average rate of change. From f(1) = 4 to f(3) = 10, the output rises by 10 − 4 = 6 over 3 − 1 = 2 input steps, so the rate is 6 ÷ 2 = 3, not 6.',
        'No te detengas tras restar las salidas al hallar una tasa de cambio promedio. De f(1) = 4 a f(3) = 10, la salida sube 10 − 4 = 6 en 3 − 1 = 2 pasos de entrada, así que la tasa es 6 ÷ 2 = 3, no 6.'),
      callout: L('Read the domain left to right along the x-axis, and the range bottom to top along the y-axis.', 'Lee el dominio de izquierda a derecha sobre el eje x, y el rango de abajo arriba sobre el eje y.'),
      examples: DOMAIN_EXAMPLES, figure: DOMAIN_FIGURE,
      interactive: {
        kind: 'graph',
        goal: L('A path is drawn on the grid. Drag the brackets along each axis so they cover its domain (along x) and its range (along y). Then mark where the graph rises.', 'Hay un camino dibujado en la cuadrícula. Arrastra los corchetes sobre cada eje para que cubran su dominio (sobre x) y su rango (sobre y). Después marca dónde sube la gráfica.'),
        hint: L('The domain runs from the leftmost point of the path to the rightmost; the range from the lowest point to the highest. The ends of the path count.', 'El dominio va del punto más a la izquierda del camino al más a la derecha; el rango, del punto más bajo al más alto. Los extremos del camino cuentan.'),
        // Domain −4 ≤ x ≤ 5, range −2 ≤ y ≤ 4; rises on −4 ≤ x ≤ −1 and 2 ≤ x ≤ 5.
        params: { mode: 'segments', path: [[-4, 1], [-1, 4], [2, -2], [5, 3]], ask: 'both', increasing: true },
      },
      quiz: quiz('7.3', 'domain-range', [
        { q: ['The domain of a function is…', 'El dominio de una función es…'],
          choices: [['all its possible inputs', 'el conjunto de todas sus entradas posibles'], ['all its outputs', 'el conjunto de todas sus salidas'], ['its highest value', 'su valor más alto'], ['where it crosses the x-axis', 'donde corta el eje x']], answer: 0,
          why: ['The domain is the inputs, read along the x-axis. The outputs make up the range.', 'El dominio son las entradas, que se leen sobre el eje x. Las salidas forman el rango.'] },
        { q: ['A graph is the segment from (−2, 0) to (3, 5). What is its range?', 'Una gráfica es el segmento de (−2, 0) a (3, 5). ¿Cuál es su rango?'],
          choices: ['−2 ≤ x ≤ 3', '0 ≤ y ≤ 5', '−2 ≤ y ≤ 5', 'y ≥ 0'], answer: 1,
          why: ['The range is the outputs, read bottom to top: y runs from 0 up to 5, and the segment stops there. −2 ≤ x ≤ 3 is its domain.', 'El rango son las salidas, que se leen de abajo arriba: y va de 0 a 5, y el segmento termina ahí. −2 ≤ x ≤ 3 es su dominio.'] },
        { q: ['Tickets cost $6 each and you can spend at most $30. What is the domain for t, the number of tickets?', 'Los boletos cuestan $6 cada uno y puedes gastar como mucho $30. ¿Cuál es el dominio de t, el número de boletos?'],
          choices: ['0 ≤ t ≤ 5', '{1, 2, 3, 4, 5}', '0 ≤ t ≤ 30', '{0, 1, 2, 3, 4, 5}'], answer: 3,
          why: ['6t ≤ 30 gives t ≤ 5, and tickets come in whole numbers, so t is 0, 1, 2, 3, 4 or 5. 0 ≤ t ≤ 5 would allow 2.5 tickets, and buying none is also possible.',
            '6t ≤ 30 da t ≤ 5, y los boletos se compran enteros, así que t es 0, 1, 2, 3, 4 o 5. 0 ≤ t ≤ 5 admitiría 2.5 boletos, y no comprar ninguno también es posible.'] },
        { q: ['A function is increasing on an interval when…', 'Una función es creciente en un intervalo cuando…'],
          choices: [['y goes up as x goes down', 'y sube cuando x baja'], ['all its y-values are positive', 'todos sus valores de y son positivos'], ['y goes up as x goes up', 'y sube cuando x sube'], ['its graph gets steeper', 'su gráfica se vuelve más empinada']], answer: 2,
          why: ['Read left to right: if the outputs rise as the inputs rise, the function is increasing there. It can be increasing while its values are negative, and it does not have to get steeper.',
            'Lee de izquierda a derecha: si las salidas suben cuando suben las entradas, la función es creciente ahí. Puede ser creciente con valores negativos, y no tiene por qué volverse más empinada.'] },
        { q: ['f(1) = 4 and f(3) = 10. What is the average rate of change from x = 1 to x = 3?', 'f(1) = 4 y f(3) = 10. ¿Cuál es la tasa de cambio promedio de x = 1 a x = 3?'],
          choices: ['6', '1/3', '7', '3'], answer: 3,
          why: ['(10 − 4) ÷ (3 − 1) = 6 ÷ 2 = 3: on average the output grows by 3 for each step of 1 in x. 6 forgets to divide by the change in input.',
            '(10 − 4) ÷ (3 − 1) = 6 ÷ 2 = 3: en promedio la salida crece 3 por cada paso de 1 en x. 6 olvida dividir entre el cambio en la entrada.'] },
      ]),
    },
    {
      id: '7.4', unitId: 'u7', skill: 'arithmetic-sequences', minutes: 14,
      title: L('Arithmetic Sequences', 'Sucesiones aritméticas'),
      objective: L('Recognise arithmetic sequences, continue them and write the nth-term rule.', 'Reconocer sucesiones aritméticas, continuarlas y escribir la regla del término n-ésimo.'),
      teach: [
        L('An arithmetic sequence adds the same fixed step — the common difference d — to each term. Always subtract a term minus the previous term: in 5, 8, 11, 14, … each jump adds d = 8 − 5 = 3; in 30, 24, 18, … the terms fall, so d = 24 − 30 = −6.',
          'Una sucesión aritmética suma el mismo paso fijo — la diferencia común d — a cada término. Resta siempre un término menos el anterior: en 5, 8, 11, 14, … cada salto suma d = 8 − 5 = 3; en 30, 24, 18, … los términos bajan, así que d = 24 − 30 = −6.'),
        L('To jump to term n without listing every term, count steps from term 1: since term 1 took 0 steps, term n takes n − 1 steps, giving aₙ = a₁ + (n − 1)d. Expanding turns this into the linear function y = dn + (a₁ − d), with slope d and 0th term intercept a₁ − d: for 5, 8, 11, …, aₙ = 5 + 3(n − 1) = 3n + 2.',
          'Para saltar al término n sin escribir toda la lista, cuenta pasos desde el término 1: como el término 1 dio 0 pasos, el término n da n − 1 pasos, con aₙ = a₁ + (n − 1)d. Al desarrollar queda la función lineal y = dn + (a₁ − d), con pendiente d e intercepto del término 0 igual a a₁ − d: en 5, 8, 11, …, aₙ = 5 + 3(n − 1) = 3n + 2.'),
        L('Because its domain is {1, 2, 3, …}, the graph is discrete dots along y = dn + (a₁ − d). You can also solve backwards to find which term hits a target: set a₁ + (n − 1)d equal to the target, find n − 1, then add 1. In 4, 9, 14, …, 4 + 5(n − 1) = 99 gives n − 1 = 19, so n = 20.',
          'Como su dominio es {1, 2, 3, …}, su gráfica son puntos sueltos sobre y = dn + (a₁ − d). También puedes resolver al revés para hallar qué término alcanza un objetivo: iguala a₁ + (n − 1)d al objetivo, halla n − 1 y suma 1. En 4, 9, 14, …, 4 + 5(n − 1) = 99 da n − 1 = 19, así que n = 20.'),
      ],
      visuals: [
        {
          after: 0,
          graphic: {
            kind: 'scene',
            title: L('Seeing the constant difference d = +3', 'Ver la diferencia constante d = +3'),
            frames: [
              { scene: SEQ(terms(5, 3, [1, 2, 3, 4]), { focus: { row: 0 } }), caption: L('Term 1 starts at a₁ = 5 (0 steps taken).', 'El término 1 empieza en a₁ = 5 (0 pasos dados).') },
              { scene: SEQ(terms(5, 3, [1, 2, 3, 4]), { diffs: [{ label: DIFF, values: ['+3', '+3', '+3'] }], focus: { row: 1 } }), caption: L('Each next row adds the same step d = +3.', 'Cada fila siguiente suma el mismo paso d = +3.') },
              { scene: SEQ(terms(5, 3, [1, 2, 3, 4]), { diffs: [{ label: DIFF, values: ['+3', '+3', '+3'] }], focus: { row: 3 } }), caption: L('Term 4 took 3 jumps of 3: 5 + 3·3 = 14.', 'El término 4 dio 3 saltos de 3: 5 + 3·3 = 14.') },
            ],
          },
        },
        {
          after: 2,
          graphic: {
            kind: 'compare',
            title: L('Two ways to use aₙ = a₁ + (n − 1)d', 'Dos formas de usar aₙ = a₁ + (n − 1)d'),
            cols: [
              {
                heading: L('Find term 20 of 5, 8, 11, …', 'Halla el término 20 de 5, 8, 11, …'),
                tone: 'accent',
                steps: [
                  { parts: ['a₂₀', '5 + (20 − 1)·3'] },
                  { parts: ['a₂₀', '5 + 19·3'] },
                  { parts: ['a₂₀', '62'], badge: { tone: 'good', text: L('19 steps of 3', '19 pasos de 3') } },
                ],
                footer: L('Explicit rule: aₙ = 3n + 2.', 'Regla explícita: aₙ = 3n + 2.'),
              },
              {
                heading: L('Which term of 4, 9, 14, … is 99?', '¿Qué término de 4, 9, 14, … es 99?'),
                tone: 'accent2',
                steps: [
                  { parts: ['4 + 5(n − 1)', '99'], op: '−4' },
                  { parts: ['5(n − 1)', '95'], op: '÷5' },
                  { parts: ['n − 1', '19'], op: '+1' },
                  { parts: ['n', '20'], badge: { tone: 'good', text: L('Term 20', 'Término 20') } },
                ],
                footer: L('Add 1 at the end: 19 steps → term 20.', 'Suma 1 al final: 19 pasos → término 20.'),
              },
            ],
          },
        },
      ],
      keyPoints: [
        { label: L('Common difference d', 'Diferencia común d'), text: L('Always subtract term minus previous term (a₂ − a₁). When terms decrease, d is negative.', 'Resta siempre un término menos el anterior (a₂ − a₁). Cuando los términos bajan, d es negativa.') },
        { label: L('Explicit formula', 'Fórmula explícita'), text: L('aₙ = a₁ + (n − 1)d jumps straight to term n without finding every term before it.', 'aₙ = a₁ + (n − 1)d salta directo al término n sin calcular todos los anteriores.') },
        { label: L('Recursive vs. explicit', 'Recursiva frente a explícita'), text: L('Recursive (aₙ = aₙ₋₁ + 3) builds step by step; explicit (aₙ = 3n + 2) computes any term directly.', 'La recursiva (aₙ = aₙ₋₁ + 3) avanza paso a paso; la explícita (aₙ = 3n + 2) calcula cualquier término directo.') },
        { label: L('Linear connection', 'Conexión lineal'), text: L('Plotted on a grid, the terms form dots along the line y = dn + (a₁ − d), with slope d and 0th term intercept a₁ − d.', 'En una gráfica, los términos forman puntos sobre la recta y = dn + (a₁ − d), con pendiente d e intercepto del término 0 igual a a₁ − d.') },
      ],
      watchOut: L('Do not multiply d by n instead of n − 1. For a₁ = 3 and d = 5, term 12 has taken only 11 steps: a₁₂ = 3 + 11·5 = 58. Using 3 + 12·5 = 63 lands one term too far (term 13).',
        'No multipliques d por n en lugar de n − 1. Con a₁ = 3 y d = 5, el término 12 solo ha dado 11 pasos: a₁₂ = 3 + 11·5 = 58. Usar 3 + 12·5 = 63 se pasa un término (da el término 13).'),
      callout: L('Use n − 1, not n: the first term has taken no steps yet.', 'Usa n − 1, no n: el primer término todavía no ha dado ningún paso.'),
      examples: SEQUENCE_EXAMPLES, figure: SEQUENCE_FIGURE,
      interactive: {
        kind: 'machine',
        goal: L('The machine starts at 5 and adds the same amount each time. Predict the next terms, then build the rule for the nth term.', 'La máquina empieza en 5 y suma la misma cantidad cada vez. Predice los términos siguientes y después arma la regla del término n-ésimo.'),
        hint: L('Find the difference between neighbouring terms. Term n has taken n − 1 of those steps from the first term.', 'Halla la diferencia entre términos vecinos. El término n ha dado n − 1 de esos pasos desde el primer término.'),
        params: { mode: 'sequence', kind: 'arith', a1: 5, d: 3 },
      },
      quiz: quiz('7.4', 'arithmetic-sequences', [
        { q: ['What is the next term of 2, 6, 10, 14, …?', '¿Cuál es el término siguiente de 2, 6, 10, 14, …?'],
          choices: ['16', '28', '18', '15'], answer: 2,
          why: ['The common difference is 4, so the next term is 14 + 4 = 18. Doubling (28) would be a different kind of sequence.', 'La diferencia común es 4, así que el término siguiente es 14 + 4 = 18. Duplicar (28) sería otro tipo de sucesión.'] },
        { q: ['What is the common difference of 30, 24, 18, …?', '¿Cuál es la diferencia común de 30, 24, 18, …?'],
          choices: ['6', '−6', '12', '0.8'], answer: 1,
          why: ['Subtract each term from the next: 24 − 30 = −6 and 18 − 24 = −6. The terms go down, so d is negative.', 'Resta a cada término el anterior: 24 − 30 = −6 y 18 − 24 = −6. Los términos bajan, así que d es negativa.'] },
        { q: ['a₁ = 3 and d = 5. Find a₁₂.', 'a₁ = 3 y d = 5. Halla a₁₂.'],
          choices: ['63', '60', '53', '58'], answer: 3,
          why: ['a₁₂ = 3 + (12 − 1)·5 = 3 + 55 = 58. Using 12·5 instead of 11·5 gives 63: one step too many.', 'a₁₂ = 3 + (12 − 1)·5 = 3 + 55 = 58. Usar 12·5 en vez de 11·5 da 63: un paso de más.'] },
        { q: ['Which rule gives the sequence 9, 13, 17, …?', '¿Qué regla da la sucesión 9, 13, 17, …?'],
          choices: ['aₙ = 4n + 5', 'aₙ = 4n + 9', 'aₙ = 9n + 4', 'aₙ = n + 4'], answer: 0,
          why: ['d = 4, so aₙ = 9 + (n − 1)·4 = 4n + 5. Check: n = 1 gives 9 and n = 2 gives 13. aₙ = 4n + 9 starts at 13, one step late.',
            'd = 4, así que aₙ = 9 + (n − 1)·4 = 4n + 5. Comprobación: n = 1 da 9 y n = 2 da 13. aₙ = 4n + 9 empieza en 13, un paso tarde.'] },
        { q: ['In 4, 9, 14, …, which term equals 99?', 'En 4, 9, 14, …, ¿qué término vale 99?'],
          choices: [['the 19th', 'el término 19'], ['the 20th', 'el término 20'], ['the 95th', 'el término 95'], ['the 99th', 'el término 99']], answer: 1,
          why: ['Solve 4 + 5(n − 1) = 99: 5(n − 1) = 95, so n − 1 = 19 and n = 20. Stopping at n − 1 = 19 gives the 19th. Check: 4 + 19·5 = 99.',
            'Resuelve 4 + 5(n − 1) = 99: 5(n − 1) = 95, así que n − 1 = 19 y n = 20. Quedarse en n − 1 = 19 da el término 19. Comprobación: 4 + 19·5 = 99.'] },
      ]),
    },
  ],
}

const SUB = '₀₁₂₃₄₅₆₇₈₉'
const sub = (k: number) => String(k).replace(/\d/g, d => SUB[+d])

/** Count the inputs with more than one output: 0 means it is a function. */
function functionsIntro(rand: Rand = Math.random): Question {
  const broken = [0, 0, 1, 1, 2][int(rand, 0, 4)]
  const inputs = shuffle([-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9], rand).slice(0, 4 - broken)
  const out = () => int(rand, -2, 9)
  const pairs: [number, number][] = inputs.map(x => [x, out()])
  for (let i = 0; i < broken; i++) {
    let o = out()
    while (o === pairs[i][1]) o = out()
    pairs.push([inputs[i], o])
  }
  // Half the functions repeat an output on purpose: that is allowed.
  if (!broken && int(rand, 0, 1)) pairs[1][1] = pairs[0][1]
  const set = `{${shuffle(pairs, rand).map(([x, y]) => `(${n(x)}, ${n(y)})`).join(', ')}}`
  const twos = inputs.slice(0, broken).map((x, i) => [x, pairs[i][1], pairs[4 - broken + i][1]])
  const why: [string, string] = broken
    ? [`${twos.map(([x, a, b]) => `Input ${n(x)} has the outputs ${n(a)} and ${n(b)}`).join(', and ')}. So ${broken} input${broken > 1 ? 's break' : ' breaks'} the rule: this is not a function.`,
      `${twos.map(([x, a, b]) => `La entrada ${n(x)} tiene las salidas ${n(a)} y ${n(b)}`).join(', y ')}. Así que ${broken} entrada${broken > 1 ? 's rompen' : ' rompe'} la regla: no es una función.`]
    : [`Each input appears once, so the answer is 0: this is a function.${pairs[1][1] === pairs[0][1] ? ` The repeated output ${n(pairs[0][1])} is fine.` : ''}`,
      `Cada entrada aparece una sola vez, así que la respuesta es 0: es una función.${pairs[1][1] === pairs[0][1] ? ` Que se repita la salida ${n(pairs[0][1])} no es problema.` : ''}`]
  return make('functions-intro', [`How many inputs in ${set} have more than one output? (A function has 0.)`, `¿Cuántas entradas de ${set} tienen más de una salida? (Una función tiene 0.)`], n(broken), why)
}

/** Evaluate a linear or quadratic function, or solve a linear f(x) = k. */
function functionNotation(rand: Rand = Math.random): Question {
  const s = 'function-notation', f = ['f', 'g', 'h'][int(rand, 0, 2)]
  const a = (int(rand, 0, 3) ? 1 : -1) * int(rand, 2, 9), b = nonZero(rand, -12, 12)
  const rule = `${f}(x) = ${n(a)}x${term(b)}`
  switch (int(rand, 0, 2)) {
    case 0: {
      const x = int(rand, -6, 9), v = a * x + b
      return make(s, [`${rule}. Find ${f}(${n(x)}).`, `${rule}. Halla ${f}(${n(x)}).`], n(v), [
        `Put ${n(x)} in for x: ${f}(${n(x)}) = ${n(a)}(${n(x)})${term(b)} = ${n(a * x)}${term(b)} = ${n(v)}.`,
        `Sustituye x por ${n(x)}: ${f}(${n(x)}) = ${n(a)}(${n(x)})${term(b)} = ${n(a * x)}${term(b)} = ${n(v)}.`])
    }
    case 1: {
      const c = [1, 1, 2, -1][int(rand, 0, 3)], k = nonZero(rand, -9, 9), x = nonZero(rand, -5, 5), sq = x * x, v = c * sq + k
      const front = c === 1 ? '' : c === -1 ? '−' : n(c)
      const mid = c === 1 ? n(sq) : c === -1 ? n(-sq) : `${n(c)}(${sq})`
      const neg: [string, string] = x < 0 ? [' A negative number squared is positive.', ' Un número negativo al cuadrado es positivo.'] : ['', '']
      const q = `${f}(x) = ${coef(c)}x²${term(k)}`
      return make(s, [`${q}. Find ${f}(${n(x)}).`, `${q}. Halla ${f}(${n(x)}).`], n(v), [
        `${f}(${n(x)}) = ${front}(${n(x)})²${term(k)} = ${mid}${term(k)} = ${n(v)}.${neg[0]}`,
        `${f}(${n(x)}) = ${front}(${n(x)})²${term(k)} = ${mid}${term(k)} = ${n(v)}.${neg[1]}`])
    }
    default: {
      const x = int(rand, -6, 10), k = a * x + b, [en, es] = undo(b)
      return make(s, [`${rule}. Solve ${f}(x) = ${n(k)}.`, `${rule}. Resuelve ${f}(x) = ${n(k)}.`], `x = ${n(x)}`, [
        `${f}(x) = ${n(k)} gives the output, so solve ${n(a)}x${term(b)} = ${n(k)}. ${en}: ${n(a)}x = ${n(k - b)}. Divide both sides by ${n(a)}: x = ${n(x)}.`,
        `${f}(x) = ${n(k)} da la salida, así que resuelve ${n(a)}x${term(b)} = ${n(k)}. ${es}: ${n(a)}x = ${n(k - b)}. Divide ambos lados entre ${n(a)}: x = ${n(x)}.`])
    }
  }
}

/** Average rate of change between two points, bare or in context. */
function averageRate(rand: Rand = Math.random): Question {
  const s = 'domain-range'
  if (int(rand, 0, 2)) {
    const x1 = int(rand, -5, 4), run = int(rand, 1, 6), rate = nonZero(rand, -6, 6), y1 = int(rand, -10, 12)
    const x2 = x1 + run, y2 = y1 + rate * run
    return make(s, [
      `f(${n(x1)}) = ${n(y1)} and f(${n(x2)}) = ${n(y2)}. Find the average rate of change of f from x = ${n(x1)} to x = ${n(x2)}.`,
      `f(${n(x1)}) = ${n(y1)} y f(${n(x2)}) = ${n(y2)}. Halla la tasa de cambio promedio de f de x = ${n(x1)} a x = ${n(x2)}.`], n(rate), [
      `(change in output) ÷ (change in input) = (${n(y2)} − ${par(y1)}) ÷ (${n(x2)} − ${par(x1)}) = ${n(y2 - y1)} ÷ ${run} = ${n(rate)}.`,
      `(cambio en la salida) ÷ (cambio en la entrada) = (${n(y2)} − ${par(y1)}) ÷ (${n(x2)} − ${par(x1)}) = ${n(y2 - y1)} ÷ ${run} = ${n(rate)}.`])
  }
  const rate = -int(rand, 2, 9), run = int(rand, 2, 8), t1 = int(rand, 2, 6), t2 = t1 + run
  const v2 = int(rand, 5, 60), v1 = v2 - rate * run
  return make(s, [
    `A tank holds ${v1} litres of water after ${t1} minutes and ${v2} litres after ${t2} minutes. Find the average rate of change, in litres per minute.`,
    `Un depósito tiene ${v1} litros de agua a los ${t1} minutos y ${v2} litros a los ${t2} minutos. Halla la tasa de cambio promedio, en litros por minuto.`], n(rate), [
    `(${v2} − ${v1}) ÷ (${t2} − ${t1}) = ${n(v2 - v1)} ÷ ${run} = ${n(rate)}. The rate is negative because the tank loses water: ${-rate} litres a minute on average.`,
    `(${v2} − ${v1}) ÷ (${t2} − ${t1}) = ${n(v2 - v1)} ÷ ${run} = ${n(rate)}. La tasa es negativa porque el depósito pierde agua: ${-rate} litros por minuto en promedio.`])
}

/** The nth term of an arithmetic sequence, or the n of a given term. */
function arithmetic(rand: Rand = Math.random): Question {
  const s = 'arithmetic-sequences', a1 = int(rand, -10, 20), d = nonZero(rand, -7, 9), k = int(rand, 8, 40)
  const seq = `${n(a1)}, ${n(a1 + d)}, ${n(a1 + 2 * d)}, …`, ak = a1 + (k - 1) * d
  if (int(rand, 0, 1)) return make(s, [
    `The arithmetic sequence ${seq} goes on the same way. Find term ${k}, a${sub(k)}.`,
    `La sucesión aritmética ${seq} sigue igual. Halla el término ${k}, a${sub(k)}.`], n(ak), [
    `d = ${n(d)}, so a${sub(k)} = ${n(a1)} + (${k} − 1)·${par(d)} = ${n(a1)}${term((k - 1) * d)} = ${n(ak)}.`,
    `d = ${n(d)}, así que a${sub(k)} = ${n(a1)} + (${k} − 1)·${par(d)} = ${n(a1)}${term((k - 1) * d)} = ${n(ak)}.`])
  return make(s, [
    `In the arithmetic sequence ${seq}, what is n when aₙ = ${n(ak)}?`,
    `En la sucesión aritmética ${seq}, ¿cuánto vale n cuando aₙ = ${n(ak)}?`], n(k), [
    `d = ${n(d)}. Solve ${n(a1)} + (n − 1)·${par(d)} = ${n(ak)}: (n − 1)·${par(d)} = ${n(ak - a1)}, so n − 1 = ${k - 1} and n = ${k}.`,
    `d = ${n(d)}. Resuelve ${n(a1)} + (n − 1)·${par(d)} = ${n(ak)}: (n − 1)·${par(d)} = ${n(ak - a1)}, así que n − 1 = ${k - 1} y n = ${k}.`])
}

/** Practice generators for this unit, keyed by lesson skill. */
export const P7: Partial<Record<string, (rand?: Rand) => Question>> = {
  'functions-intro': functionsIntro,
  'function-notation': functionNotation,
  'domain-range': averageRate,
  'arithmetic-sequences': arithmetic,
}
