// Unit 7: lessons 7.x. Spec: docs/NEXT-COURSE-PLAN.md section 5; format: docs/AUTHORING.md.
import { L, type Question, type Unit } from '../../types'
import { shuffle, type Rand } from '../../assessmentLogic'
import { quiz } from './kit'
import { int, nonZero, n, term, par, coef, make, undo } from '../practiceKit'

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
        L('A function gives exactly one output for each input. A vending machine is one: the same button always gives the same snack. If one button could give two different snacks, the machine would not be a function.',
          'Una función da exactamente una salida para cada entrada. Una máquina expendedora lo es: el mismo botón siempre da el mismo producto. Si un botón pudiera dar dos productos distintos, la máquina no sería una función.'),
        L('What breaks the rule is a repeated input with different outputs. Repeated outputs are fine: two people can share a birthday, but each person has only one birthday. On a graph, use the vertical line test: if any vertical line meets the graph more than once, it is not a function.',
          'Lo que rompe la regla es una entrada repetida con salidas distintas. Las salidas repetidas no son problema: dos personas pueden cumplir años el mismo día, pero cada persona tiene un solo cumpleaños. En una gráfica, usa la prueba de la recta vertical: si alguna recta vertical corta la gráfica más de una vez, no es una función.'),
      ],
      callout: L('One input, one output. Two inputs may share an output; one input may never have two.', 'Una entrada, una salida. Dos entradas pueden compartir salida; una entrada nunca puede tener dos.'),
      interactive: {
        kind: 'machine',
        goal: L('Three machines, three rules. Feed each one inputs, and try some inputs twice. Then label each machine: is it a function or not?', 'Tres máquinas, tres reglas. Dale entradas a cada una y prueba algunas dos veces. Después marca cada máquina: ¿es una función o no?'),
        hint: L('A machine fails only when one input gives two different outputs. Different inputs that give the same output are fine.', 'Una máquina falla solo si una entrada da dos salidas distintas. Que entradas distintas den la misma salida no es problema.'),
        // y = 2x + 1; a "square root" machine that answers 4 → 2 or −2; a constant machine that always gives 5.
        params: { mode: 'relation', machines: [{ ops: [['×', 2], ['+', 1]] }, { multi: true }, { ops: [['×', 0], ['+', 5]] }] },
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
            ['Only for positive x', 'Solo para x positivo'], ['Yes: each x gives one y, even though 2 and −2 both give 4', 'Sí: cada x da un solo y, aunque 2 y −2 den los dos 4']], answer: 3,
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
        L('f(x), read "f of x", is the output of the function f for the input x. f(x) = 3x + 2 says the same as y = 3x + 2, but it gives the function a name and shows the input. So f(4) = 3(4) + 2 = 14: put 4 in, and 14 comes out.',
          'f(x), que se lee «f de x», es la salida de la función f para la entrada x. f(x) = 3x + 2 dice lo mismo que y = 3x + 2, pero le pone nombre a la función y deja ver la entrada. Así, f(4) = 3(4) + 2 = 14: entra 4 y sale 14.'),
        L('Notation asks two kinds of question. To evaluate, you are given the input and find the output. To solve, you are given the output and find the input: f(x) = 20 means 3x + 2 = 20, so x = 6. In context, if C(h) = 15h + 40 is the cost in dollars of h hours of a repair, then C(3) = 85 means 3 hours cost $85.',
          'La notación plantea dos tipos de pregunta. Para evaluar, te dan la entrada y buscas la salida. Para resolver, te dan la salida y buscas la entrada: f(x) = 20 significa 3x + 2 = 20, así que x = 6. En contexto, si C(h) = 15h + 40 es el costo en dólares de h horas de una reparación, C(3) = 85 significa que 3 horas cuestan $85.'),
      ],
      callout: L('f(2) means "put 2 in", not "f times 2". And f(x) = 20 asks for the input.', 'f(2) significa «mete el 2», no «f por 2». Y f(x) = 20 pregunta por la entrada.'),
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
        L('The domain is every input the function allows; the range is every output that actually happens. A phone battery that drains from 100% to 0% in 10 hours has domain 0 ≤ t ≤ 10 (hours) and range 0 ≤ B ≤ 100 (percent). Context can shrink the domain: you cannot buy −2 or 2.5 tickets.',
          'El dominio es toda entrada que la función admite; el rango es toda salida que de verdad ocurre. La batería de un teléfono que baja de 100% a 0% en 10 horas tiene dominio 0 ≤ t ≤ 10 (horas) y rango 0 ≤ B ≤ 100 (por ciento). El contexto puede achicar el dominio: no se pueden comprar −2 ni 2.5 entradas.'),
        L('A graph also shows where the function rises (it is increasing) and falls (it is decreasing), its highest and lowest points, and where it crosses the axes. Between two points, the average rate of change is (change in output) ÷ (change in input): the idea of slope, used on any graph. If a room warms from 12 °C to 20 °C over 4 hours, the average rate is (20 − 12) ÷ 4 = 2 degrees per hour.',
          'Una gráfica también muestra dónde la función sube (es creciente) y dónde baja (es decreciente), sus puntos más alto y más bajo, y dónde corta los ejes. Entre dos puntos, la tasa de cambio promedio es (cambio en la salida) ÷ (cambio en la entrada): la idea de pendiente, usada en cualquier gráfica. Si una habitación pasa de 12 °C a 20 °C en 4 horas, la tasa promedio es (20 − 12) ÷ 4 = 2 grados por hora.'),
      ],
      callout: L('Read the domain left to right along the x-axis, and the range bottom to top along the y-axis.', 'Lee el dominio de izquierda a derecha sobre el eje x, y el rango de abajo arriba sobre el eje y.'),
      interactive: {
        kind: 'graph',
        goal: L('A path is drawn on the grid. Drag the brackets along each axis so they cover its domain (along x) and its range (along y).', 'Hay un camino dibujado en la cuadrícula. Arrastra los corchetes sobre cada eje para que cubran su dominio (sobre x) y su rango (sobre y).'),
        hint: L('The domain runs from the leftmost point of the path to the rightmost; the range from the lowest point to the highest. The ends of the path count.', 'El dominio va del punto más a la izquierda del camino al más a la derecha; el rango, del punto más bajo al más alto. Los extremos del camino cuentan.'),
        // Domain −4 ≤ x ≤ 5, range −2 ≤ y ≤ 4.
        params: { mode: 'segments', path: [[-4, 1], [-1, 4], [2, -2], [5, 3]], ask: 'both' },
      },
      quiz: quiz('7.3', 'domain-range', [
        { q: ['The domain of a function is…', 'El dominio de una función es…'],
          choices: [['all its possible inputs', 'el conjunto de todas sus entradas posibles'], ['all its outputs', 'el conjunto de todas sus salidas'], ['its highest value', 'su valor más alto'], ['where it crosses the x-axis', 'donde corta el eje x']], answer: 0,
          why: ['The domain is the inputs, read along the x-axis. The outputs make up the range.', 'El dominio son las entradas, que se leen sobre el eje x. Las salidas forman el rango.'] },
        { q: ['A graph is the segment from (−2, 0) to (3, 5). What is its range?', 'Una gráfica es el segmento de (−2, 0) a (3, 5). ¿Cuál es su rango?'],
          choices: ['−2 ≤ x ≤ 3', '0 ≤ y ≤ 5', '−2 ≤ y ≤ 5', 'y ≥ 0'], answer: 1,
          why: ['The range is the outputs, read bottom to top: y runs from 0 up to 5, and the segment stops there. −2 ≤ x ≤ 3 is its domain.', 'El rango son las salidas, que se leen de abajo arriba: y va de 0 a 5, y el segmento termina ahí. −2 ≤ x ≤ 3 es su dominio.'] },
        { q: ['Tickets cost $6 each and you can spend at most $30. What is the domain for t, the number of tickets?', 'Las entradas cuestan $6 cada una y puedes gastar como mucho $30. ¿Cuál es el dominio de t, el número de entradas?'],
          choices: ['0 ≤ t ≤ 5', '{1, 2, 3, 4, 5}', '0 ≤ t ≤ 30', '{0, 1, 2, 3, 4, 5}'], answer: 3,
          why: ['6t ≤ 30 gives t ≤ 5, and tickets come in whole numbers, so t is 0, 1, 2, 3, 4 or 5. 0 ≤ t ≤ 5 would allow 2.5 tickets, and buying none is also possible.',
            '6t ≤ 30 da t ≤ 5, y las entradas se compran enteras, así que t es 0, 1, 2, 3, 4 o 5. 0 ≤ t ≤ 5 admitiría 2.5 entradas, y no comprar ninguna también es posible.'] },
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
        L('An arithmetic sequence adds the same amount each time. In 5, 8, 11, 14, … the common difference is d = 3. Rows of seats in a theatre, each with 2 more seats than the row in front, and a jar that gets the same deposit every week both grow this way.',
          'Una sucesión aritmética suma la misma cantidad cada vez. En 5, 8, 11, 14, … la diferencia común es d = 3. Las filas de un teatro, cada una con 2 asientos más que la de delante, y un frasco que recibe el mismo depósito cada semana crecen así.'),
        L('The nth term is aₙ = a₁ + (n − 1)d. For 5, 8, 11, … the 20th term is 5 + 19·3 = 62. The sequence is a linear function of n with slope d, so its graph is a row of dots on a line. The recursive rule aₙ = aₙ₋₁ + 3 (each term is the one before plus 3) and the explicit rule aₙ = 3n + 2 describe the same sequence.',
          'El término n-ésimo es aₙ = a₁ + (n − 1)d. Para 5, 8, 11, … el término 20 es 5 + 19·3 = 62. La sucesión es una función lineal de n con pendiente d, así que su gráfica es una fila de puntos sobre una recta. La regla recursiva aₙ = aₙ₋₁ + 3 (cada término es el anterior más 3) y la regla explícita aₙ = 3n + 2 describen la misma sucesión.'),
      ],
      callout: L('Use n − 1, not n: the first term has taken no steps yet.', 'Usa n − 1, no n: el primer término todavía no ha dado ningún paso.'),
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
