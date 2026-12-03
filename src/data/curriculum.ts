import { L, type Lesson, type Question, type Unit } from '../types'

let n = 0
const q = (skill: string, en: string, es: string, choices: [string, string][], answer: number, exEn: string, exEs: string, difficulty: 1 | 2 | 3 = 1): Question => ({
  id: `q${++n}`, skill, prompt: L(en, es), choices: choices.map(([a, b]) => L(a, b)), answer, explanation: L(exEn, exEs), difficulty,
})
const p = (en: string, es: string) => L(en, es)

function lesson(partial: Omit<Lesson, 'quiz'> & { quiz: Question[] }): Lesson { return partial }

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

export const CURRICULUM: Unit[] = [
  {
    id: 'u1', title: L('Foundations: Numbers & Expressions', 'Fundamentos: números y expresiones'),
    summary: L('Integers, order of operations, variables, and combining terms.', 'Enteros, orden de operaciones, variables y combinación de términos.'),
    lessons: [
      lesson({
        id: '0.1', unitId: 'u1', skill: 'algebra-everyday', minutes: 10,
        title: L('Introduction: You Already Use Algebra Every Day', 'Introducción: ya usas álgebra todos los días'),
        objective: L('See algebra as a language for translating real situations — not as homework or harder arithmetic.', 'Ver el álgebra como un lenguaje para traducir situaciones reales, no como tarea ni aritmética más difícil.'),
        teach: [p('Before any symbols: think about yesterday. You probably split a cost with someone, compared the price per kilo of two products, doubled or halved a recipe, figured out when to leave home to arrive on time, or calculated how many hours of work pay for something you want. In every case you did the same three things: you had an unknown (how much each person pays? when must I leave?), facts you knew, and a relationship between them. That is algebra. You already think this way — this course only teaches you the written language for a way of thinking you already own.', 'Antes de cualquier símbolo: piensa en ayer. Probablemente dividiste un gasto con alguien, comparaste el precio por kilo de dos productos, duplicaste o redujiste una receta, calculaste a qué hora salir de casa para llegar a tiempo, o cuántas horas de trabajo pagan algo que quieres. En cada caso hiciste las mismas tres cosas: tenías una incógnita (¿cuánto paga cada uno?, ¿a qué hora debo salir?), datos que conocías y una relación entre ellos. Eso es álgebra. Ya piensas así: este curso solo te enseña el lenguaje escrito de una forma de pensar que ya tienes.'),
        p('Algebra is a translation, nothing more mysterious. Everyday language says: "Each of us pays the same, and together we cover the bill." Mathematical language says the same thing more shortly: x = what each person pays, so 4x = 86. Five situations you will meet in this course, all already familiar: (1) splitting a bill or rent (sharing a total equally), (2) comparing prices per unit at the market or supermarket (which pack is really cheaper?), (3) scaling a recipe for more or fewer guests, (4) time and travel (distance, speed, and when to leave), and (5) work and money (hours × wage, a savings goal, staying within a budget). Notice what the symbols do: a letter like x is only a name for "the thing I do not know yet". An equation is only a sentence with = instead of "is". An inequality like "at most 60" is a budget you already respect. Learning algebra means learning to write down, precisely, reasoning you already do out loud — and then letting the written form do the heavy calculating for you.', 'El álgebra es una traducción, nada más misterioso. El lenguaje cotidiano dice: «Cada uno paga lo mismo y entre todos cubrimos la cuenta». El lenguaje matemático dice lo mismo más breve: x = lo que paga cada uno, así que 4x = 86. Cinco situaciones que verás en este curso, todas familiares: (1) dividir una cuenta o la renta (repartir un total en partes iguales), (2) comparar precios por unidad en el mercado o supermercado (¿qué paquete es realmente más barato?), (3) escalar una receta para más o menos invitados, (4) tiempo y viaje (distancia, velocidad y a qué hora salir), y (5) trabajo y dinero (horas × salario, una meta de ahorro, mantenerse en un presupuesto). Fíjate en lo que hacen los símbolos: una letra como x es solo el nombre de «lo que aún no sé». Una ecuación es solo una frase con = en lugar de «es». Una desigualdad como «como máximo 60» es un presupuesto que ya respetas. Aprender álgebra significa aprender a escribir con precisión un razonamiento que ya haces en voz alta, y luego dejar que la forma escrita haga los cálculos pesados por ti.')],
        example: { title: L('Translate: "Four friends split an $86 bill equally"', 'Traduce: «Cuatro amigos dividen una cuenta de $86 en partes iguales»'), steps: [L('Name the unknown: let x = what each friend pays.', 'Nombra la incógnita: sea x = lo que paga cada amigo.'), L('Four equal shares make the total: 4x = 86.', 'Cuatro partes iguales forman el total: 4x = 86.'), L('Solve in one step: x = 86 ÷ 4 = 21.5.', 'Resuelve en un paso: x = 86 ÷ 4 = 21.5.')], answer: L('Each friend pays $21.50 — the algebra only wrote down what you already reasoned.', 'Cada amigo paga $21.50: el álgebra solo escribió lo que ya razonaste.') },
        callout: L('Reframe to remember: symbols are shorthand, not a new way of thinking. x = "the unknown", = means "is", ≤ means "at most". You supply the thinking; algebra supplies the handwriting.', 'Para recordar: los símbolos son abreviaturas, no una nueva forma de pensar. x = «la incógnita», = significa «es», ≤ significa «como máximo». Tú aportas el pensamiento; el álgebra aporta la escritura.'),
        interactive: { kind: 'translate', goal: L('The Translation Game: five everyday situations. For each, choose the faithful translation into algebra — name what x means first.', 'El Juego de Traducción: cinco situaciones cotidianas. Para cada una, elige la traducción fiel al álgebra: primero nombra qué significa x.'), hint: L('Ask: what is unknown here? That is x. Then ask: what sentence relates the known facts to it?', 'Pregunta: ¿qué es lo desconocido aquí? Eso es x. Luego: ¿qué frase relaciona los datos conocidos con ello?'), params: {} },
        quiz: [
          q('algebra-everyday', 'In "5 coworkers split a $120 bill equally", what should x mean?', 'En «5 compañeros dividen una cuenta de $120 en partes iguales», ¿qué debe significar x?', [['The total bill', 'La cuenta total'], ['What each person pays', 'Lo que paga cada persona'], ['The number of coworkers', 'El número de compañeros'], ['The tip', 'La propina']], 1, 'x names the unknown: each person\'s share.', 'x nombra la incógnita: la parte de cada persona.'),
          q('algebra-everyday', 'Translate: "A pack of 6 costs $9; a pack of 10 costs $14. Which is cheaper per item?" Algebra compares:', 'Traduce: «Un paquete de 6 cuesta $9; uno de 10 cuesta $14. ¿Cuál es más barato por artículo?» El álgebra compara:', [['9 + 6 vs 14 + 10', '9 + 6 vs 14 + 10'], ['$9 ÷ 6 vs $14 ÷ 10 (price per item)', '$9 ÷ 6 vs $14 ÷ 10 (precio por artículo)'], ['$9 × 6 vs $14 × 10', '$9 × 6 vs $14 × 10'], ['Only the totals, $9 vs $14', 'Solo los totales, $9 vs $14']], 1, 'Per-item price = total ÷ quantity: $1.50 vs $1.40.', 'Precio por artículo = total ÷ cantidad: $1.50 vs $1.40.', 2),
          q('algebra-everyday', 'A recipe for 4 uses 300 g of flour. For 6 people you scale by:', 'Una receta para 4 usa 300 g de harina. Para 6 personas escalas por:', [['Adding 2 g', 'Sumar 2 g'], ['300 × (6/4) = 450 g', '300 × (6/4) = 450 g'], ['300 − 6 = 294 g', '300 − 6 = 294 g'], ['Keeping 300 g always', 'Mantener siempre 300 g']], 1, 'Scaling multiplies every amount by 6/4.', 'Escalar multiplica cada cantidad por 6/4.', 2),
          q('algebra-everyday', 'Driving 180 km at 60 km/h, "how long will it take?" becomes:', 'Conducir 180 km a 60 km/h, «¿cuánto tardaré?» se convierte en:', [['180 + 60', '180 + 60'], ['time = 180 ÷ 60 = 3 hours', 'tiempo = 180 ÷ 60 = 3 horas'], ['60 − 180', '60 − 180'], ['180 × 60 hours', '180 × 60 horas']], 1, 'Time = distance ÷ speed: 3 hours.', 'Tiempo = distancia ÷ velocidad: 3 horas.', 2),
          q('algebra-everyday', 'You earn $15/hour and want $300 saved. The sentence "hours × 15 = 300" is algebra acting as:', 'Ganas $15/hora y quieres ahorrar $300. La frase «horas × 15 = 300» es álgebra actuando como:', [['Harder arithmetic homework', 'Tarea de aritmética más difícil'], ['A translation of a real goal into a solvable sentence', 'Una traducción de una meta real a una frase resoluble'], ['A trick with letters', 'Un truco con letras'], ['Something only students use', 'Algo que solo usan los estudiantes']], 1, 'It is your goal, translated: 15h = 300 → h = 20 hours.', 'Es tu meta, traducida: 15h = 300 → h = 20 horas.', 1),
        ],
      }),
      lesson({
        id: '1.1', unitId: 'u1', skill: 'integers-number-line', minutes: 12,
        title: L('Integers & the Number Line', 'Enteros y la recta numérica'),
        objective: L('Place, compare, and find distances between integers.', 'Ubicar, comparar y hallar distancias entre enteros.'),
        teach: [p('Integers are whole numbers and their opposites: …, −3, −2, −1, 0, 1, 2, 3, …. On a number line, numbers increase to the right. A number farther right is greater, even for negatives: −2 > −5 because −2 is closer to zero.', 'Los enteros son los números naturales y sus opuestos: …, −3, −2, −1, 0, 1, 2, 3, …. En la recta numérica, los números aumentan hacia la derecha. Un número más a la derecha es mayor, incluso con negativos: −2 > −5 porque −2 está más cerca de cero.'),
        p('The absolute value |a| is the distance from zero, so it is never negative: |−7| = 7. You use this every day: a bank balance of −$40 means $40 owed — the distance from zero is what you must repay.', 'El valor absoluto |a| es la distancia desde cero, por lo que nunca es negativo: |−7| = 7. Lo usas a diario: un saldo de −$40 significa $40 de deuda; la distancia desde cero es lo que debes pagar.')],
        example: { title: L('Compare −9 and −4', 'Compara −9 y −4'), steps: [L('Plot both: −9 is farther left than −4.', 'Ubica ambos: −9 está más a la izquierda que −4.'), L('Farther right means greater, so −4 is greater.', 'Más a la derecha significa mayor, así que −4 es mayor.')], answer: L('−4 > −9', '−4 > −9') },
        callout: L('Real world: −9°C is colder than −4°C. "More negative" means smaller, not bigger.', 'Mundo real: −9 °C es más frío que −4 °C. «Más negativo» significa menor, no mayor.'),
        interactive: { kind: 'numberline', goal: L('Click a tick on the number line to place the marker on −4. Then place it on the negative-side point whose distance from zero is 6.', 'Haz clic en una marca de la recta para colocar el marcador en −4. Luego colócalo en el punto del lado negativo cuya distancia desde cero es 6.'), hint: L('Distance from zero ignores the sign.', 'La distancia desde cero ignora el signo.'), params: { mode: 'place2', target: -4, target2: -6, min: -10, max: 10 } },
        quiz: [
          q('integers-number-line', 'Which is greater: −3 or −8?', '¿Cuál es mayor: −3 o −8?', [['−3', '−3'], ['−8', '−8'], ['They are equal', 'Son iguales'], ['Cannot tell', 'No se puede saber']], 0, '−3 is farther right on the number line.', '−3 está más a la derecha en la recta numérica.'),
          q('integers-number-line', 'What is |−12|?', '¿Cuánto es |−12|?', [['−12', '−12'], ['0', '0'], ['12', '12'], ['6', '6']], 2, 'Absolute value is distance from zero: 12.', 'El valor absoluto es la distancia desde cero: 12.'),
          q('integers-number-line', 'A balance of −$25 means:', 'Un saldo de −$25 significa:', [['You have $25', 'Tienes $25'], ['You owe $25', 'Debes $25'], ['Zero', 'Cero'], ['$50', '$50']], 1, 'Negative balance = amount owed.', 'Saldo negativo = cantidad adeudada.'),
          q('integers-number-line', 'Which list is in increasing order?', '¿Qué lista está en orden creciente?', [['2, −1, −5', '2, −1, −5'], ['−5, −1, 2', '−5, −1, 2'], ['−1, −5, 2', '−1, −5, 2'], ['2, −5, −1', '2, −5, −1']], 1, 'Left to right on the number line: −5, −1, 2.', 'De izquierda a derecha: −5, −1, 2.', 2),
          q('integers-number-line', 'The distance between −2 and 3 is:', 'La distancia entre −2 y 3 es:', [['1', '1'], ['−5', '−5'], ['5', '5'], ['6', '6']], 2, 'From −2 to 0 is 2, plus 3 more = 5.', 'De −2 a 0 hay 2, más 3 = 5.', 2),
        ],
      }),
      lesson({
        id: '1.2', unitId: 'u1', skill: 'order-of-operations', minutes: 12,
        title: L('Order of Operations', 'Orden de operaciones'),
        objective: L('Evaluate expressions in the correct order (PEMDAS).', 'Evaluar expresiones en el orden correcto (PEMDAS).'),
        teach: [p('Everyone must compute the same answer, so we agree on an order: Parentheses first, then Exponents, then Multiplication/Division left-to-right, then Addition/Subtraction left-to-right — PEMDAS.', 'Todos deben obtener la misma respuesta, así que acordamos un orden: Paréntesis, Exponentes, Multiplicación/División de izquierda a derecha y Suma/Resta de izquierda a derecha: PEMDAS.'),
        p('Multiplication and division have equal rank — work left to right. Splitting a restaurant bill, a spreadsheet formula, and a recipe scaled for guests all silently depend on this order.', 'La multiplicación y la división tienen igual rango: se trabaja de izquierda a derecha. Dividir la cuenta de un restaurante, una fórmula de hoja de cálculo y escalar una receta dependen de este orden.')],
        example: { title: L('Evaluate 3 + 4 × 2²', 'Evalúa 3 + 4 × 2²'), steps: [L('Exponent: 2² = 4 → 3 + 4 × 4', 'Exponente: 2² = 4 → 3 + 4 × 4'), L('Multiply: 4 × 4 = 16 → 3 + 16', 'Multiplica: 4 × 4 = 16 → 3 + 16'), L('Add: 19', 'Suma: 19')], answer: L('19', '19') },
        callout: L('Trap: 3 + 4 × 2 is 11, not 14. Multiplication happens before addition.', 'Trampa: 3 + 4 × 2 es 11, no 14. La multiplicación va antes que la suma.'),
        interactive: { kind: 'steps', goal: L('Evaluate 3 + 4 × 2² one step at a time. Before each step, choose what to do next — the expression rewrites itself so you can see why the order matters.', 'Evalúa 3 + 4 × 2² paso a paso. Antes de cada paso, elige qué hacer a continuación: la expresión se reescribe para que veas por qué importa el orden.'), hint: L('Precise language helps: say "evaluate the exponent", not "do the little number". Exponents and multiplication come before addition.', 'El lenguaje preciso ayuda: di «evalúa el exponente», no «haz el numerito». Exponentes y multiplicación van antes que la suma.'), params: { example: ORDER[0] } },
        examples: ORDER, figure: ORDER_FIGURE,
        quiz: [
          q('order-of-operations', 'Evaluate: 5 + 3 × 4', 'Evalúa: 5 + 3 × 4', [['32', '32'], ['17', '17'], ['20', '20'], ['12', '12']], 1, 'Multiply first: 3×4=12, then 5+12=17.', 'Primero multiplica: 3×4=12, luego 5+12=17.'),
          q('order-of-operations', 'Evaluate: (5 + 3) × 4', 'Evalúa: (5 + 3) × 4', [['17', '17'], ['32', '32'], ['27', '27'], ['20', '20']], 1, 'Parentheses first: 8×4=32.', 'Paréntesis primero: 8×4=32.'),
          q('order-of-operations', 'Evaluate: 2 × 3²', 'Evalúa: 2 × 3²', [['36', '36'], ['18', '18'], ['12', '12'], ['9', '9']], 1, 'Exponent first: 3²=9, then 2×9=18.', 'Exponente primero: 3²=9, luego 2×9=18.', 2),
          q('order-of-operations', 'Evaluate: 20 ÷ 5 × 2', 'Evalúa: 20 ÷ 5 × 2', [['2', '2'], ['10', '10'], ['8', '8'], ['4', '4']], 2, 'Left to right: 20÷5=4, then 4×2=8.', 'De izquierda a derecha: 20÷5=4, luego 4×2=8.', 2),
          q('order-of-operations', 'Evaluate: 10 − 2(3 + 1)', 'Evalúa: 10 − 2(3 + 1)', [['32', '32'], ['2', '2'], ['16', '16'], ['8', '8']], 1, 'Parentheses: 4; 2×4=8; 10−8=2.', 'Paréntesis: 4; 2×4=8; 10−8=2.', 3),
        ],
      }),
      lesson({
        id: '1.3', unitId: 'u1', skill: 'variables-expressions', minutes: 14,
        title: L('Variables & Expressions', 'Variables y expresiones'),
        objective: L('Write and evaluate expressions with variables.', 'Escribir y evaluar expresiones con variables.'),
        teach: [p('A variable is a placeholder for a number that can change, written as a letter like x. An expression such as 50 + 0.10g models a phone plan: $50 base plus $0.10 per gigabyte g.', 'Una variable es un marcador para un número que puede cambiar, escrito con una letra como x. Una expresión como 50 + 0.10g modela un plan telefónico: $50 base más $0.10 por gigabyte g.'),
        p('To evaluate, substitute the value and compute: if g = 20, the cost is 50 + 0.10(20) = $52. Writing 3x means 3 × x — the multiplication sign disappears next to a variable.', 'Para evaluar, sustituye el valor y calcula: si g = 20, el costo es 50 + 0.10(20) = $52. Escribir 3x significa 3 × x: el signo de multiplicación desaparece junto a una variable.')],
        example: { title: L('Cost for g = 30 GB', 'Costo para g = 30 GB'), steps: [L('Substitute: 50 + 0.10(30)', 'Sustituye: 50 + 0.10(30)'), L('Multiply: 0.10 × 30 = 3', 'Multiplica: 0.10 × 30 = 3'), L('Add: 50 + 3 = 53', 'Suma: 50 + 3 = 53')], answer: L('$53', '$53') },
        callout: L('Key idea: an expression describes a recipe; substituting ingredients (numbers) gives a result.', 'Idea clave: una expresión describe una receta; sustituir los ingredientes (números) da un resultado.'),
        interactive: { kind: 'machine', goal: L('Predict the output before the machine reveals it. After three correct predictions, name the rule the machine is using.', 'Predice la salida antes de que la máquina la revele. Tras tres predicciones correctas, nombra la regla que usa la máquina.'), hint: L('Compare each input with its output. What changes?', 'Compara cada entrada con su salida. ¿Qué cambia?'), params: { rule: '3x+2', a: 3, b: 2 } },
        quiz: [
          q('variables-expressions', 'Evaluate 4x when x = 5:', 'Evalúa 4x cuando x = 5:', [['9', '9'], ['20', '20'], ['45', '45'], ['1', '1']], 1, '4 × 5 = 20.', '4 × 5 = 20.'),
          q('variables-expressions', 'Evaluate x + 7 when x = −3:', 'Evalúa x + 7 cuando x = −3:', [['4', '4'], ['10', '10'], ['−4', '−4'], ['−10', '−10']], 0, '−3 + 7 = 4.', '−3 + 7 = 4.'),
          q('variables-expressions', 'A taxi charges $3 plus $2 per mile m. Expression?', 'Un taxi cobra $3 más $2 por milla m. ¿Expresión?', [['3m + 2', '3m + 2'], ['2m + 3', '2m + 3'], ['5m', '5m'], ['2m − 3', '2m − 3']], 1, 'Per-mile cost times miles, plus flat fee.', 'Costo por milla por millas, más tarifa fija.', 2),
          q('variables-expressions', 'Evaluate 2x² when x = 3:', 'Evalúa 2x² cuando x = 3:', [['36', '36'], ['18', '18'], ['12', '12'], ['6', '6']], 1, 'x²=9, then 2×9=18.', 'x²=9, luego 2×9=18.', 2),
          q('variables-expressions', 'Evaluate (x − 4)/2 when x = 10:', 'Evalúa (x − 4)/2 cuando x = 10:', [['3', '3'], ['7', '7'], ['2', '2'], ['5', '5']], 0, '(10−4)/2 = 6/2 = 3.', '(10−4)/2 = 6/2 = 3.', 3),
        ],
      }),
      lesson({
        id: '1.4', unitId: 'u1', skill: 'like-terms-distributive', minutes: 14,
        title: L('Like Terms & Distributive Property', 'Términos semejantes y propiedad distributiva'),
        objective: L('Combine like terms and distribute a factor over a sum.', 'Combinar términos semejantes y distribuir un factor sobre una suma.'),
        teach: [p('Like terms share the same variable and exponent: 3x and 5x combine to 8x, but 3x and 3x² do not combine. Think of x as "apples": 3 apples + 5 apples = 8 apples.', 'Los términos semejantes comparten variable y exponente: 3x y 5x se combinan en 8x, pero 3x y 3x² no. Piensa en x como «manzanas»: 3 + 5 = 8 manzanas.'),
        p('The distributive property spreads a multiplier: a(b + c) = ab + ac. Buying 4 packs at ($3 + $2) each costs 4·3 + 4·2 — the same total, itemized.', 'La propiedad distributiva reparte un multiplicador: a(b + c) = ab + ac. Comprar 4 paquetes a ($3 + $2) cada uno cuesta 4·3 + 4·2: el mismo total, desglosado.')],
        example: { title: L('Simplify 3(x + 4) + 2x', 'Simplifica 3(x + 4) + 2x'), steps: [L('Distribute: 3x + 12 + 2x', 'Distribuye: 3x + 12 + 2x'), L('Combine like terms: 3x + 2x = 5x', 'Combina: 3x + 2x = 5x')], answer: L('5x + 12', '5x + 12') },
        callout: L('Trap: 2(x + 5) is 2x + 10, not 2x + 5. The factor multiplies every term inside.', 'Trampa: 2(x + 5) es 2x + 10, no 2x + 5. El factor multiplica cada término interior.'),
        interactive: { kind: 'tiles', goal: L('Use algebra tiles to build 3(x + 2) and count the tiles to find the simplified form.', 'Usa fichas algebraicas para construir 3(x + 2) y cuenta las fichas para simplificar.'), hint: L('Three groups, each with one x-tile and two unit tiles.', 'Tres grupos, cada uno con una ficha x y dos unidades.'), params: { mode: 'build', xt: 3, ut: 6, groups: 3 } },
        quiz: [
          q('like-terms-distributive', 'Simplify: 4x + 3x', 'Simplifica: 4x + 3x', [['7x', '7x'], ['12x', '12x'], ['7x²', '7x²'], ['x', 'x']], 0, 'Like terms add: 7x.', 'Términos semejantes se suman: 7x.'),
          q('like-terms-distributive', 'Simplify: 2(x + 6)', 'Simplifica: 2(x + 6)', [['2x + 6', '2x + 6'], ['2x + 12', '2x + 12'], ['x + 12', 'x + 12'], ['12x', '12x']], 1, 'Distribute 2 to both terms.', 'Distribuye el 2 a ambos términos.'),
          q('like-terms-distributive', 'Simplify: 5x + 2 − 3x + 4', 'Simplifica: 5x + 2 − 3x + 4', [['2x + 6', '2x + 6'], ['8x + 6', '8x + 6'], ['2x − 2', '2x − 2'], ['6x + 2', '6x + 2']], 0, '5x−3x=2x; 2+4=6.', '5x−3x=2x; 2+4=6.', 2),
          q('like-terms-distributive', 'Which terms are like terms with 7y?', '¿Qué términos son semejantes a 7y?', [['7y²', '7y²'], ['−2y', '−2y'], ['7', '7'], ['7x', '7x']], 1, 'Same variable and exponent: −2y.', 'Misma variable y exponente: −2y.', 2),
          q('like-terms-distributive', 'Simplify: −3(2x − 5)', 'Simplifica: −3(2x − 5)', [['−6x − 15', '−6x − 15'], ['−6x + 15', '−6x + 15'], ['6x + 15', '6x + 15'], ['−6x + 5', '−6x + 5']], 1, '−3·2x=−6x; −3·(−5)=+15.', '−3·2x=−6x; −3·(−5)=+15.', 3),
        ],
      }),
    ],
  },
]
