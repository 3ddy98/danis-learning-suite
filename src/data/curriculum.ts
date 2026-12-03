import { L, type KeyPoint, type Lesson, type Question, type Unit } from '../types'

let n = 0
const q = (skill: string, en: string, es: string, choices: [string, string][], answer: number, exEn: string, exEs: string, difficulty: 1 | 2 | 3 = 1): Question => ({
  id: `q${++n}`, skill, prompt: L(en, es), choices: choices.map(([a, b]) => L(a, b)), answer, explanation: L(exEn, exEs), difficulty,
})
const p = (en: string, es: string) => L(en, es)
const kp = (len: string, les: string, ten: string, tes: string): KeyPoint => ({ label: L(len, les), text: L(ten, tes) })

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
        teach: [
          p(
            'Think about the past week: you probably split a bill, compared unit prices at the store, adjusted a recipe, estimated travel time, or calculated hours needed to reach a savings goal. In every case you used an unknown, known facts, and a relationship between them. That reasoning is algebra — this course simply teaches you the written language for it.',
            'Piensa en la última semana: probablemente dividiste una cuenta, comparaste precios por unidad, ajustaste una receta, estimaste un viaje o calculaste cuántas horas pagan una meta de ahorro. En cada caso usaste una incógnita, datos conocidos y una relación entre ellos. Ese razonamiento ya es álgebra: este curso solo te enseña cómo escribirlo.'
          ),
          p(
            'Algebra is a direct translation from spoken words to shorthand symbols. Writing a situation down frees your head from juggling numbers, so a few reliable rules can carry out the math for you:',
            'El álgebra es una traducción directa de palabras cotidianas a símbolos breves. Poner una situación por escrito libera tu mente de sostener todos los datos a la vez, y unas pocas reglas confiables hacen el cálculo por ti:'
          ),
          p(
            'Every lesson in this course builds on the same habit: ask "What am I trying to find?" and name that unknown with a letter first. Once you solve, put the answer back into the story to confirm it makes real-world sense.',
            'Cada lección de este curso parte del mismo hábito: pregúntate «¿qué quiero averiguar?» y dale una letra a esa incógnita primero. Al resolver, devuelve tu respuesta a la historia para verificar que tenga sentido en la vida real.'
          ),
        ],
        visuals: [
          { after: 1, graphic: { kind: 'diagram', title: L('Translating a sentence into algebra', 'Traducir una frase al álgebra'), variant: 'translate' } },
          {
            after: 2,
            graphic: {
              kind: 'ladder',
              title: L('Let x = each person\'s share', 'Sea x = lo que paga cada persona'),
              steps: [
                { parts: ['4x', '86'], op: '÷4', note: L('Divide both sides by 4', 'Divide ambos lados entre 4') },
                { parts: ['x', '21.5'], badge: { tone: 'good', text: L('$21.50 each', '$21.50 cada uno') } },
              ],
              check: L('Check in the story: 4 × $21.50 = $86', 'Comprueba en la historia: 4 × $21.50 = $86'),
            },
          },
        ],
        keyPoints: [
          kp('Variable (x)', 'Variable (x)', 'A short label for the one quantity you do not know yet.', 'Una etiqueta corta para la cantidad que aún no conoces.'),
          kp('Equals (=)', 'Igual (=)', 'Translates "is", "makes", or "covers" — both sides name the same amount.', 'Traduce «es», «forma» o «cubre»: ambos lados representan la misma cantidad.'),
          kp('Inequality (≤, ≥)', 'Desigualdad (≤, ≥)', 'Translates limits like "at most $60" (budget) or "at least 8 hours" (goal).', 'Traduce límites como «como máximo $60» (presupuesto) o «al menos 8 horas» (meta).'),
          kp('Sense check', 'Comprobación real', 'Put the final number back into the story to verify it matches every fact.', 'Devuelve el número final a la historia para comprobar que cumple todos los datos.'),
        ],
        watchOut: L(
          'Do not let x stand for a number you already know. In "5 coworkers split a $120 bill", both 5 and $120 are given — x must name the unknown share each person pays, giving 5x = 120 and x = $24.',
          'No uses x para un número que ya conoces. En «5 compañeros dividen una cuenta de $120», tanto 5 como $120 son datos conocidos: x debe nombrar la parte desconocida que paga cada persona, dando 5x = 120 y x = $24.'
        ),
        example: {
          title: L('Translate: "Four friends split an $86 bill equally"', 'Traduce: «Cuatro amigos dividen una cuenta de $86 en partes iguales»'),
          steps: [
            L('Name the unknown: let x = what each friend pays.', 'Nombra la incógnita: sea x = lo que paga cada amigo.'),
            L('Write the relationship: 4x = 86', 'Escribe la relación: 4x = 86'),
            L('Divide both sides by 4: x = 86 ÷ 4 = 21.5', 'Divide ambos lados entre 4: x = 86 ÷ 4 = 21.5'),
          ],
          answer: L('Each friend pays $21.50 — algebra simply wrote down reasoning you already use.', 'Cada amigo paga $21.50: el álgebra solo escribió un razonamiento que ya usas.'),
        },
        callout: L('Symbols are shorthand, not a new way of thinking: x = "the unknown", = means "is", ≤ means "at most". You supply the reasoning; algebra supplies the handwriting.', 'Los símbolos son abreviaturas, no una nueva forma de pensar: x = «la incógnita», = significa «es», ≤ significa «como máximo». Tú aportas el razonamiento; el álgebra aporta la escritura.'),
        interactive: { kind: 'translate', goal: L('The Translation Game: five everyday situations. For each, choose the faithful translation into algebra — name what x means first.', 'El Juego de Traducción: cinco situaciones cotidianas. Para cada una, elige la traducción fiel al álgebra: primero nombra qué significa x.'), hint: L('Ask: what is unknown here? That is x. Then ask: what sentence relates the known facts to it?', 'Pregunta: ¿qué es lo desconocido aquí? Eso es x. Luego: ¿qué frase relaciona los datos conocidos con ello?'), params: {} },
        quiz: [
          q('algebra-everyday', 'In "5 coworkers split a $120 bill equally", what should x mean?', 'En «5 compañeros dividen una cuenta de $120 en partes iguales», ¿qué debe significar x?', [['The total bill', 'La cuenta total'], ['What each person pays', 'Lo que paga cada persona'], ['The number of coworkers', 'El número de compañeros'], ['The tip', 'La propina']], 1, '5 and $120 are already known; x names the unknown: each person\'s share ($24).', '5 y $120 ya se conocen; x nombra la incógnita: lo que paga cada persona ($24).'),
          q('algebra-everyday', 'Translate: "A pack of 6 costs $9; a pack of 10 costs $14. Which is cheaper per item?" Algebra compares:', 'Traduce: «Un paquete de 6 cuesta $9; uno de 10 cuesta $14. ¿Cuál es más barato por artículo?» El álgebra compara:', [['9 + 6 vs 14 + 10', '9 + 6 vs 14 + 10'], ['$9 ÷ 6 vs $14 ÷ 10 (price per item)', '$9 ÷ 6 vs $14 ÷ 10 (precio por artículo)'], ['$9 × 6 vs $14 × 10', '$9 × 6 vs $14 × 10'], ['Only the totals, $9 vs $14', 'Solo los totales, $9 vs $14']], 1, 'Unit price = total ÷ quantity: $9 ÷ 6 = $1.50 per item vs $14 ÷ 10 = $1.40 per item.', 'Precio por artículo = total ÷ cantidad: $9 ÷ 6 = $1.50 frente a $14 ÷ 10 = $1.40.', 2),
          q('algebra-everyday', 'A recipe for 4 uses 300 g of flour. For 6 people you scale by:', 'Una receta para 4 usa 300 g de harina. Para 6 personas escalas por:', [['Adding 2 g', 'Sumar 2 g'], ['300 × (6/4) = 450 g', '300 × (6/4) = 450 g'], ['300 − 6 = 294 g', '300 − 6 = 294 g'], ['Keeping 300 g always', 'Mantener siempre 300 g']], 1, '6 people is 6/4 = 1.5 times as many as 4, so multiply every ingredient by 6/4: 300 × 1.5 = 450 g.', '6 personas es 6/4 = 1.5 veces 4, así que multiplicas cada ingrediente por 6/4: 300 × 1.5 = 450 g.', 2),
          q('algebra-everyday', 'Driving 180 km at 60 km/h, "how long will it take?" becomes:', 'Conducir 180 km a 60 km/h, «¿cuánto tardaré?» se convierte en:', [['180 + 60', '180 + 60'], ['time = 180 ÷ 60 = 3 hours', 'tiempo = 180 ÷ 60 = 3 horas'], ['60 − 180', '60 − 180'], ['180 × 60 hours', '180 × 60 horas']], 1, 'Since 60 × time = 180, dividing gives time = distance ÷ speed = 180 ÷ 60 = 3 hours.', 'Como 60 × tiempo = 180, dividir da tiempo = distancia ÷ velocidad = 180 ÷ 60 = 3 horas.', 2),
          q('algebra-everyday', 'You earn $15/hour and want $300 saved. The sentence "hours × 15 = 300" is algebra acting as:', 'Ganas $15/hora y quieres ahorrar $300. La frase «horas × 15 = 300» es álgebra actuando como:', [['Harder arithmetic homework', 'Tarea de aritmética más difícil'], ['A translation of a real goal into a solvable sentence', 'Una traducción de una meta real a una frase resoluble'], ['A trick with letters', 'Un truco con letras'], ['Something only students use', 'Algo que solo usan los estudiantes']], 1, 'It translates your goal directly into an equation: 15h = 300, which solves to h = 20 hours.', 'Traduce tu meta directamente a una ecuación: 15h = 300, que se resuelve en h = 20 horas.', 1),
        ],
      }),
      lesson({
        id: '1.1', unitId: 'u1', skill: 'integers-number-line', minutes: 12,
        title: L('Integers & the Number Line', 'Enteros y la recta numérica'),
        objective: L('Place, compare, order, and find distances between integers on a number line.', 'Ubicar, comparar, ordenar y hallar distancias entre enteros en la recta numérica.'),
        teach: [
          p(
            'Integers are the whole numbers, zero, and their negative opposites: …, −3, −2, −1, 0, 1, 2, 3, …. Negative numbers measure values below zero — cold temperatures (−9°C), depths below sea level, or money owed (−$40). On a number line, numbers always grow larger from left to right, so −2 > −5 because −2 sits closer to zero.',
            'Los enteros son los números naturales, el cero y sus opuestos negativos: …, −3, −2, −1, 0, 1, 2, 3, …. Los negativos miden valores bajo cero: temperaturas frías (−9 °C), profundidades o dinero adeudado (−$40). En la recta numérica, los números siempre crecen de izquierda a derecha, así que −2 > −5 porque −2 está más cerca del cero.'
          ),
          p(
            'To order a mixed list like 2, −1, −5 from least to greatest, read the line left to right: −5, −1, 2. Pairs like 4 and −4 are opposites — they sit the same distance from 0 on opposite sides and add to zero (4 + (−4) = 0). The absolute value |a| measures distance from zero, ignoring direction, so it is never negative: |−7| = 7 and |7| = 7.',
            'Para ordenar de menor a mayor una lista mixta como 2, −1, −5, lee la recta de izquierda a derecha: −5, −1, 2. Parejas como 4 y −4 son opuestos: están a la misma distancia del 0 en lados contrarios y suman cero (4 + (−4) = 0). El valor absoluto |a| mide la distancia desde cero sin importar la dirección, por lo que nunca es negativo: |−7| = 7 y |7| = 7.'
          ),
          p(
            'The same step-counting idea finds the distance between any two integers. When two numbers sit on opposite sides of zero — like −2 and 3 — walk to 0 first and keep going, adding both distances together:',
            'Esa misma idea de contar pasos halla la distancia entre dos enteros cualesquiera. Cuando dos números están en lados opuestos del cero —como −2 y 3—, camina primero hasta 0 y sigue adelante, sumando ambas distancias:'
          ),
        ],
        visuals: [
          {
            after: 1,
            graphic: {
              kind: 'compare',
              title: L('Position vs distance from zero', 'Posición vs distancia desde cero'),
              cols: [
                {
                  heading: L('Comparing negatives', 'Comparar negativos'),
                  tone: 'accent',
                  steps: [
                    { parts: ['−2', '−5'], rel: '>', badge: { tone: 'good', text: L('−2 is farther right', '−2 está más a la derecha') } },
                    { parts: ['−5, −1, 2'], note: L('Increasing: left to right', 'Creciente: izquierda a derecha') },
                  ],
                },
                {
                  heading: L('Absolute value = distance', 'Valor absoluto = distancia'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['|−7|', '7'], note: L('7 steps from 0', '7 pasos desde 0') },
                    { parts: ['|−40|', '40'], note: L('$40 owed to reach $0', '$40 por pagar para llegar a $0') },
                  ],
                },
              ],
            },
          },
          { after: 2, graphic: { kind: 'numline', title: L('Distance across zero: from −2 to 3', 'Distancia cruzando el cero: de −2 a 3'), variant: 'distance' } },
        ],
        keyPoints: [
          kp('Order on the line', 'Orden en la recta', 'Farther right always means greater: −4 > −9 and 0 > −1.', 'Más a la derecha siempre significa mayor: −4 > −9 y 0 > −1.'),
          kp('Opposites', 'Opuestos', 'Numbers like −6 and 6 sit equally far from 0 and add to 0.', 'Números como −6 y 6 están a igual distancia de 0 y suman 0.'),
          kp('Absolute value |a|', 'Valor absoluto |a|', 'Distance from zero — always positive or zero (|−12| = 12, |12| = 12).', 'Distancia desde cero: siempre positiva o cero (|−12| = 12, |12| = 12).'),
          kp('Distance across zero', 'Distancia cruzando el cero', 'Add the two steps to zero: from −2 to 3 is 2 + 3 = 5.', 'Suma ambos trayectos al cero: de −2 a 3 son 2 + 3 = 5.'),
        ],
        watchOut: L(
          'Do not judge negatives by digit size alone, and never write a negative answer for absolute value. −8 is smaller than −3 (farther left), and |−12| is 12, not −12.',
          'No juzgues los negativos solo por el tamaño de sus cifras, ni escribas un resultado negativo para un valor absoluto. −8 es menor que −3 (más a la izquierda) y |−12| es 12, no −12.'
        ),
        example: {
          title: L('Compare −9 and −4', 'Compara −9 y −4'),
          steps: [
            L('Plot both numbers: −9 sits farther left than −4', 'Ubica ambos números: −9 está más a la izquierda que −4'),
            L('Read left to right: farther right means greater, so −4 > −9', 'Lee de izquierda a derecha: más a la derecha es mayor, así que −4 > −9'),
          ],
          answer: L('−4 > −9', '−4 > −9'),
        },
        callout: L('Think of temperature: −9°C is colder than −4°C. "More negative" means farther left — smaller, not bigger.', 'Piensa en la temperatura: −9 °C es más frío que −4 °C. «Más negativo» significa más a la izquierda: menor, no mayor.'),
        interactive: { kind: 'numberline', goal: L('Click a tick on the number line to place the marker on −4. Then place it on the negative-side point whose distance from zero is 6.', 'Haz clic en una marca de la recta para colocar el marcador en −4. Luego colócalo en el punto del lado negativo cuya distancia desde cero es 6.'), hint: L('Distance from zero ignores the sign.', 'La distancia desde cero ignora el signo.'), params: { mode: 'place2', target: -4, target2: -6, min: -10, max: 10 } },
        quiz: [
          q('integers-number-line', 'Which is greater: −3 or −8?', '¿Cuál es mayor: −3 o −8?', [['−3', '−3'], ['−8', '−8'], ['They are equal', 'Son iguales'], ['Cannot tell', 'No se puede saber']], 0, '−3 sits five steps to the right of −8 on the number line, so −3 > −8.', '−3 está cinco pasos a la derecha de −8 en la recta numérica, así que −3 > −8.'),
          q('integers-number-line', 'What is |−12|?', '¿Cuánto es |−12|?', [['−12', '−12'], ['0', '0'], ['12', '12'], ['6', '6']], 2, 'Absolute value measures distance from zero, which is never negative: |−12| = 12.', 'El valor absoluto mide la distancia desde cero, que nunca es negativa: |−12| = 12.'),
          q('integers-number-line', 'A balance of −$25 means:', 'Un saldo de −$25 significa:', [['You have $25', 'Tienes $25'], ['You owe $25', 'Debes $25'], ['Zero', 'Cero'], ['$50', '$50']], 1, 'A negative bank balance represents money owed below $0: −$25 means $25 owed.', 'Un saldo bancario negativo representa dinero adeudado por debajo de $0: −$25 significa que debes $25.'),
          q('integers-number-line', 'Which list is in increasing order?', '¿Qué lista está en orden creciente?', [['2, −1, −5', '2, −1, −5'], ['−5, −1, 2', '−5, −1, 2'], ['−1, −5, 2', '−1, −5, 2'], ['2, −5, −1', '2, −5, −1']], 1, 'Read left to right on the number line: −5 is leftmost, then −1, then 2.', 'Lee de izquierda a derecha en la recta numérica: −5 está más a la izquierda, luego −1 y luego 2.', 2),
          q('integers-number-line', 'The distance between −2 and 3 is:', 'La distancia entre −2 y 3 es:', [['1', '1'], ['−5', '−5'], ['5', '5'], ['6', '6']], 2, 'Walk across zero: 2 steps from −2 to 0, plus 3 more steps to 3, gives 2 + 3 = 5.', 'Cruza el cero: 2 pasos de −2 a 0, más 3 pasos hasta 3, dan 2 + 3 = 5.', 2),
        ],
      }),
      lesson({
        id: '1.2', unitId: 'u1', skill: 'order-of-operations', minutes: 12,
        title: L('Order of Operations', 'Orden de operaciones'),
        objective: L('Evaluate expressions accurately using the standard order of operations (PEMDAS).', 'Evaluar expresiones con precisión usando el orden estándar de operaciones (PEMDAS).'),
        teach: [
          p(
            'To make sure every person, calculator, and spreadsheet gets the exact same answer from an expression, math uses a four-level order called PEMDAS: Parentheses first, then Exponents, then Multiplication and Division, and finally Addition and Subtraction.',
            'Para que cualquier persona, calculadora u hoja de cálculo obtenga exactamente la misma respuesta, las matemáticas usan un orden de cuatro niveles llamado PEMDAS: primero Paréntesis, luego Exponentes, después Multiplicación y División, y al final Suma y Resta.'
          ),
          p(
            'Notice there are four levels, not six: Multiplication and Division share the exact same rank, and Addition and Subtraction share the same rank. Whenever tied operations appear together, work strictly from left to right:',
            'Fíjate en que son cuatro niveles, no seis: multiplicación y división comparten exactamente el mismo rango, igual que suma y resta. Cuando aparecen juntas operaciones del mismo nivel, opera estrictamente de izquierda a derecha:'
          ),
          p(
            'Parentheses deliberately override the default order to group numbers first, and a number right beside parentheses — like 2(3 + 1) — means multiplication. Scan for parentheses and exponents before computing:',
            'Los paréntesis cambian el orden a propósito para agrupar primero, y un número pegado a un paréntesis —como 2(3 + 1)— significa multiplicar. Recorre primero la expresión buscando paréntesis y exponentes:'
          ),
        ],
        visuals: [
          {
            after: 1,
            graphic: {
              kind: 'compare',
              title: L('Tied rank (× and ÷): work left to right', 'Mismo rango (× y ÷): de izquierda a derecha'),
              cols: [
                {
                  heading: L('Left to right (correct)', 'De izquierda a derecha (correcto)'),
                  tone: 'good',
                  steps: [
                    { parts: ['20 ÷ 5 × 2'], op: '20 ÷ 5 = 4', note: L('Divide first (leftmost)', 'Divide primero (izquierda)') },
                    { parts: ['4 × 2'], op: '4 × 2 = 8' },
                    { parts: ['8'], badge: { tone: 'good', text: L('Correct', 'Correcto') } },
                  ],
                },
                {
                  heading: L('Multiply first (wrong)', 'Multiplicar primero (error)'),
                  tone: 'bad',
                  steps: [
                    { parts: ['20 ÷ 5 × 2'], op: '5 × 2 = 10', note: L('Skipped ÷ on the left', 'Saltó ÷ a la izquierda') },
                    { parts: ['20 ÷ 10'], op: '20 ÷ 10 = 2' },
                    { parts: ['2'], badge: { tone: 'bad', text: L('Wrong order', 'Orden incorrecto') } },
                  ],
                },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('How parentheses and hidden × work', 'Cómo actúan los paréntesis y el × implícito'),
              cols: [
                {
                  heading: L('Without vs with parentheses', 'Sin y con paréntesis'),
                  tone: 'accent',
                  steps: [
                    { parts: ['5 + 3 × 4 = 5 + 12 = 17'], note: L('× before +', '× antes que +') },
                    { parts: ['(5 + 3) × 4 = 8 × 4 = 32'], note: L('( ) first', '( ) primero') },
                  ],
                },
                {
                  heading: L('Implicit × in 10 − 2(3 + 1)', '× implícito en 10 − 2(3 + 1)'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['10 − 2(3 + 1)'], op: '3 + 1 = 4', note: L('Parentheses', 'Paréntesis') },
                    { parts: ['10 − 2(4)'], op: '2 × 4 = 8', note: L('Multiply', 'Multiplica') },
                    { parts: ['10 − 8 = 2'], badge: { tone: 'good', text: L('Answer: 2', 'Respuesta: 2') } },
                  ],
                },
              ],
            },
          },
        ],
        keyPoints: [
          kp('1. Parentheses ( )', '1. Paréntesis ( )', 'Simplify inside grouping symbols first; 2(4) means 2 × 4.', 'Simplifica primero lo agrupado; 2(4) significa 2 × 4.'),
          kp('2. Exponents', '2. Exponentes', 'Evaluate powers before multiplying: 2 × 3² = 2 × 9 = 18.', 'Evalúa potencias antes de multiplicar: 2 × 3² = 2 × 9 = 18.'),
          kp('3. Multiply & divide', '3. Multiplicar y dividir', 'Tied rank — work strictly left to right (20 ÷ 5 × 2 = 8).', 'Mismo rango: trabaja de izquierda a derecha (20 ÷ 5 × 2 = 8).'),
          kp('4. Add & subtract', '4. Sumar y restar', 'Tied rank — work left to right once higher levels are done.', 'Mismo rango: opera de izquierda a derecha al final.'),
        ],
        watchOut: L(
          'Do not treat M in PEMDAS as higher than D, and do not multiply before an exponent. In 20 ÷ 5 × 2, multiplying first gives 2 instead of 8; in 2 × 3², squaring 2 × 3 gives 36 instead of 18.',
          'No pongas la M por encima de la D, ni multipliques antes de un exponente. En 20 ÷ 5 × 2, multiplicar primero da 2 en lugar de 8; en 2 × 3², elevar 2 × 3 al cuadrado da 36 en lugar de 18.'
        ),
        example: {
          title: L('Evaluate 3 + 4 × 2²', 'Evalúa 3 + 4 × 2²'),
          steps: [
            L('Evaluate the exponent: 3 + 4 × 4', 'Evalúa el exponente: 3 + 4 × 4'),
            L('Multiply before adding: 3 + 16', 'Multiplica antes de sumar: 3 + 16'),
            L('Add the remaining terms: 19', 'Suma los términos restantes: 19'),
          ],
          answer: L('19', '19'),
        },
        callout: L('PEMDAS has four levels, not six: parentheses, exponents, then ×/÷ left to right, then +/− left to right.', 'PEMDAS tiene cuatro niveles, no seis: paréntesis, exponentes, luego ×/÷ de izquierda a derecha y por último +/− de izquierda a derecha.'),
        interactive: { kind: 'steps', goal: L('Evaluate 3 + 4 × 2² one step at a time. Before each step, choose what to do next — the expression rewrites itself so you can see why the order matters.', 'Evalúa 3 + 4 × 2² paso a paso. Antes de cada paso, elige qué hacer a continuación: la expresión se reescribe para que veas por qué importa el orden.'), hint: L('Precise language helps: say "evaluate the exponent", not "do the little number". Exponents and multiplication come before addition.', 'El lenguaje preciso ayuda: di «evalúa el exponente», no «haz el numerito». Exponentes y multiplicación van antes que la suma.'), params: { example: ORDER[0] } },
        examples: ORDER, figure: ORDER_FIGURE,
        quiz: [
          q('order-of-operations', 'Evaluate: 5 + 3 × 4', 'Evalúa: 5 + 3 × 4', [['32', '32'], ['17', '17'], ['20', '20'], ['12', '12']], 1, 'Multiply before adding: 3 × 4 = 12, then 5 + 12 = 17.', 'Multiplica antes de sumar: 3 × 4 = 12, luego 5 + 12 = 17.'),
          q('order-of-operations', 'Evaluate: (5 + 3) × 4', 'Evalúa: (5 + 3) × 4', [['17', '17'], ['32', '32'], ['27', '27'], ['20', '20']], 1, 'Parentheses come first: 5 + 3 = 8, then 8 × 4 = 32.', 'Los paréntesis van primero: 5 + 3 = 8, luego 8 × 4 = 32.'),
          q('order-of-operations', 'Evaluate: 2 × 3²', 'Evalúa: 2 × 3²', [['36', '36'], ['18', '18'], ['12', '12'], ['9', '9']], 1, 'Evaluate the exponent first: 3² = 9, then multiply: 2 × 9 = 18.', 'Evalúa primero el exponente: 3² = 9, luego multiplica: 2 × 9 = 18.', 2),
          q('order-of-operations', 'Evaluate: 20 ÷ 5 × 2', 'Evalúa: 20 ÷ 5 × 2', [['2', '2'], ['10', '10'], ['8', '8'], ['4', '4']], 2, 'Division and multiplication tie, so work left to right: 20 ÷ 5 = 4, then 4 × 2 = 8.', 'División y multiplicación empatan, así que se opera de izquierda a derecha: 20 ÷ 5 = 4, luego 4 × 2 = 8.', 2),
          q('order-of-operations', 'Evaluate: 10 − 2(3 + 1)', 'Evalúa: 10 − 2(3 + 1)', [['32', '32'], ['2', '2'], ['16', '16'], ['8', '8']], 1, 'Parentheses first: 3 + 1 = 4. Multiply next: 2 × 4 = 8. Subtract last: 10 − 8 = 2.', 'Paréntesis primero: 3 + 1 = 4. Luego multiplica: 2 × 4 = 8. Al final resta: 10 − 8 = 2.', 3),
        ],
      }),
      lesson({
        id: '1.3', unitId: 'u1', skill: 'variables-expressions', minutes: 14,
        title: L('Variables & Expressions', 'Variables y expresiones'),
        objective: L('Write algebraic expressions from real situations and evaluate them by substituting values.', 'Escribir expresiones algebraicas desde situaciones reales y evaluarlas sustituyendo valores.'),
        teach: [
          p(
            'A variable is a letter — such as x, g, or m — standing for a number that can change. An algebraic expression combines numbers, variables, and operations into a reusable rule: a phone plan charging $50 base plus $0.10 per gigabyte g is 50 + 0.10g. With no = sign, an expression is evaluated by substituting a value:',
            'Una variable es una letra —como x, g o m— que representa un número cambiante. Una expresión algebraica combina números, variables y operaciones en una regla reutilizable: un plan con $50 base más $0.10 por gigabyte g es 50 + 0.10g. Sin signo =, una expresión se evalúa sustituyendo un valor:'
          ),
          p(
            'Each piece of 50 + 0.10g has a name: 50 is a constant (the fixed part that never changes), and 0.10 is the coefficient multiplying g (the per-unit rate). Writing a number beside a variable — like 3x — means multiplication (3 × x), and a lone letter like x has an invisible coefficient of 1.',
            'Cada pieza de 50 + 0.10g tiene nombre: 50 es una constante (la parte fija que no cambia) y 0.10 es el coeficiente que multiplica a g (la tasa por unidad). Escribir un número pegado a una variable —como 3x— significa multiplicar (3 × x), y una letra sola como x lleva un coeficiente invisible de 1.'
          ),
          p(
            'When substituting, wrap the value in parentheses and follow PEMDAS carefully — especially with negative inputs, exponents on variables, and fraction bars that group the numerator:',
            'Al sustituir, encierra el valor entre paréntesis y sigue PEMDAS con cuidado, sobre todo con valores negativos, exponentes sobre la variable y barras de fracción que agrupan el numerador:'
          ),
        ],
        visuals: [
          {
            after: 0,
            graphic: {
              kind: 'ladder',
              title: L('Evaluate 50 + 0.10g when g = 20', 'Evalúa 50 + 0.10g cuando g = 20'),
              steps: [
                { parts: ['50 + 0.10g'], op: 'g = 20', note: L('Substitute 20 in parentheses', 'Sustituye 20 entre paréntesis') },
                { parts: ['50 + 0.10(20)'], op: '0.10 × 20 = 2', note: L('Multiply before adding', 'Multiplica antes de sumar') },
                { parts: ['50 + 2 = 52'], badge: { tone: 'good', text: L('$52 total', '$52 en total') } },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('Three substitution cases to master', 'Tres casos de sustitución clave'),
              cols: [
                {
                  heading: L('Exponent on x: 2x², x = 3', 'Exponente en x: 2x², x = 3'),
                  tone: 'accent',
                  steps: [
                    { parts: ['2(3)²'], op: '3² = 9', note: L('Square x first', 'Eleva x primero') },
                    { parts: ['2(9) = 18'], badge: { tone: 'good', text: L('Not 6² = 36', 'No 6² = 36') } },
                  ],
                },
                {
                  heading: L('Fraction bar: (x − 4)/2, x = 10', 'Fracción: (x − 4)/2, x = 10'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['(10 − 4)/2'], op: '10 − 4 = 6', note: L('Numerator first', 'Numerador primero') },
                    { parts: ['6/2 = 3'], badge: { tone: 'good', text: L('Answer: 3', 'Respuesta: 3') } },
                  ],
                },
              ],
            },
          },
        ],
        keyPoints: [
          kp('Constant vs coefficient', 'Constante vs coeficiente', 'In a taxi fare 2m + 3, 3 is the flat fee (constant) and 2 is the per-mile rate (coefficient).', 'En una tarifa de taxi 2m + 3, 3 es la tarifa fija (constante) y 2 es el precio por milla (coeficiente).'),
          kp('Side-by-side means multiply', 'Junto significa multiplicar', '4x means 4 × x, so when x = 5, 4x = 4(5) = 20.', '4x significa 4 × x, así que cuando x = 5, 4x = 4(5) = 20.'),
          kp('Negative inputs', 'Entradas negativas', 'Keep the sign: for x + 7 when x = −3, compute (−3) + 7 = 4.', 'Conserva el signo: en x + 7 cuando x = −3, calcula (−3) + 7 = 4.'),
          kp('Fraction bars group', 'La barra agrupa', 'In (x − 4)/2, simplify the numerator before dividing by 2.', 'En (x − 4)/2, simplifica el numerador antes de dividir entre 2.'),
        ],
        watchOut: L(
          'Do not glue digits together when substituting, and do not square the coefficient in 2x². For x = 5, 4x is 4 × 5 = 20 (never 45). For x = 3, 2x² is 2 × 9 = 18 (not (2 × 3)² = 36).',
          'No pegues las cifras al sustituir, ni eleves al cuadrado el coeficiente en 2x². Para x = 5, 4x es 4 × 5 = 20 (nunca 45). Para x = 3, 2x² es 2 × 9 = 18 (no (2 × 3)² = 36).'
        ),
        example: {
          title: L('Cost for g = 30 GB', 'Costo para g = 30 GB'),
          steps: [
            L('Substitute 30 for g: 50 + 0.10(30)', 'Sustituye g por 30: 50 + 0.10(30)'),
            L('Multiply first: 50 + 3', 'Multiplica primero: 50 + 3'),
            L('Add the constant: 53', 'Suma la constante: 53'),
          ],
          answer: L('$53', '$53'),
        },
        callout: L('An expression is a recipe with a blank slot; substituting a number into that slot and following PEMDAS produces one exact value.', 'Una expresión es una receta con un espacio en blanco; sustituir un número en ese lugar y seguir PEMDAS produce un valor exacto.'),
        interactive: { kind: 'machine', goal: L('Predict the output before the machine reveals it. After three correct predictions, name the rule the machine is using.', 'Predice la salida antes de que la máquina la revele. Tras tres predicciones correctas, nombra la regla que usa la máquina.'), hint: L('Compare each input with its output. What changes?', 'Compara cada entrada con su salida. ¿Qué cambia?'), params: { rule: '3x+2', a: 3, b: 2 } },
        quiz: [
          q('variables-expressions', 'Evaluate 4x when x = 5:', 'Evalúa 4x cuando x = 5:', [['9', '9'], ['20', '20'], ['45', '45'], ['1', '1']], 1, '4x means 4 × x, so substituting 5 gives 4(5) = 20.', '4x significa 4 × x, así que al sustituir 5 se obtiene 4(5) = 20.'),
          q('variables-expressions', 'Evaluate x + 7 when x = −3:', 'Evalúa x + 7 cuando x = −3:', [['4', '4'], ['10', '10'], ['−4', '−4'], ['−10', '−10']], 0, 'Substitute −3 for x: −3 + 7 = 4 (start at −3 and move 7 steps right).', 'Sustituye x por −3: −3 + 7 = 4 (parte de −3 y avanza 7 pasos a la derecha).'),
          q('variables-expressions', 'A taxi charges $3 plus $2 per mile m. Expression?', 'Un taxi cobra $3 más $2 por milla m. ¿Expresión?', [['3m + 2', '3m + 2'], ['2m + 3', '2m + 3'], ['5m', '5m'], ['2m − 3', '2m − 3']], 1, 'The per-mile rate ($2) multiplies miles m, and the flat fee ($3) stands alone: 2m + 3.', 'La tarifa por milla ($2) multiplica a las millas m, y la tarifa fija ($3) queda sola: 2m + 3.', 2),
          q('variables-expressions', 'Evaluate 2x² when x = 3:', 'Evalúa 2x² cuando x = 3:', [['36', '36'], ['18', '18'], ['12', '12'], ['6', '6']], 1, 'The exponent applies only to x: 3² = 9, then 2 × 9 = 18.', 'El exponente aplica solo a x: 3² = 9, luego 2 × 9 = 18.', 2),
          q('variables-expressions', 'Evaluate (x − 4)/2 when x = 10:', 'Evalúa (x − 4)/2 cuando x = 10:', [['3', '3'], ['7', '7'], ['2', '2'], ['5', '5']], 0, 'Evaluate the numerator first: 10 − 4 = 6, then divide by 2: 6 ÷ 2 = 3.', 'Evalúa primero el numerador: 10 − 4 = 6, luego divide entre 2: 6 ÷ 2 = 3.', 3),
        ],
      }),
      lesson({
        id: '1.4', unitId: 'u1', skill: 'like-terms-distributive', minutes: 14,
        title: L('Like Terms & Distributive Property', 'Términos semejantes y propiedad distributiva'),
        objective: L('Simplify expressions by combining like terms and applying the distributive property.', 'Simplificar expresiones combinando términos semejantes y aplicando la propiedad distributiva.'),
        teach: [
          p(
            'Two terms are like terms only when they share the exact same variable raised to the exact same exponent. Because 3x and 5x count the same kind of quantity, they combine into 8x — whereas 3x and 3x² (length vs area) or 7y and 7x (different variables) stay separate. Remember that a lone x means 1x.',
            'Dos términos son semejantes solo cuando comparten exactamente la misma variable elevada al mismo exponente. Como 3x y 5x cuentan el mismo tipo de cantidad, se combinan en 8x; en cambio, 3x y 3x² (longitud frente a área) o 7y y 7x (variables distintas) quedan separados. Recuerda que una x sola vale 1x.'
          ),
          p(
            'When simplifying a longer expression, keep the sign in front of each term attached to it, group matching terms together, and add their coefficients:',
            'Al simplificar una expresión más larga, conserva pegado el signo que va delante de cada término, agrupa los términos semejantes y suma sus coeficientes:'
          ),
          p(
            'The distributive property, a(b + c) = ab + ac, removes parentheses by multiplying the factor outside into EVERY term inside. When the outside factor is negative, its minus sign multiplies into every term too — flipping each sign:',
            'La propiedad distributiva, a(b + c) = ab + ac, elimina los paréntesis multiplicando el factor de afuera por CADA término interior. Cuando el factor exterior es negativo, su signo menos también multiplica a cada término e invierte los signos:'
          ),
        ],
        visuals: [
          {
            after: 1,
            graphic: {
              kind: 'ladder',
              title: L('Combine like terms with their signs', 'Combina términos semejantes con su signo'),
              steps: [
                { parts: ['5x + 2 − 3x + 4'], op: '(5x − 3x) + (2 + 4)', note: L('Group x-terms and constants with their signs', 'Agrupa términos x y constantes con su signo') },
                { parts: ['(5x − 3x) + (2 + 4)'], op: '5 − 3 = 2,  2 + 4 = 6', note: L('Combine matching coefficients', 'Combina coeficientes semejantes') },
                { parts: ['2x + 6'], badge: { tone: 'good', text: L('Simplified', 'Simplificado') } },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'arcs',
              title: L('Distributing a negative factor: −3(2x − 5)', 'Distribuir un factor negativo: −3(2x − 5)'),
              factor: '−3',
              terms: ['2x', '− 5'],
              products: ['−3 · 2x', '−3 · (−5)'],
              result: '−6x + 15',
              caption: L('Negative × negative = positive: −3 · (−5) = +15. Always distribute first, then combine like terms.', 'Negativo × negativo = positivo: −3 · (−5) = +15. Distribuye siempre primero y luego combina semejantes.'),
            },
          },
        ],
        keyPoints: [
          kp('Like terms test', 'Prueba de términos semejantes', 'Match both variable and exponent: 7y and −2y combine; 7y, 7y², 7x, and 7 stay separate.', 'Coinciden variable y exponente: 7y y −2y se combinan; 7y, 7y², 7x y 7 quedan separados.'),
          kp('Signs travel with terms', 'Cada término lleva su signo', 'In 5x + 2 − 3x + 4, the minus belongs to 3x, giving 2x + 6.', 'En 5x + 2 − 3x + 4, el menos pertenece a 3x, lo que da 2x + 6.'),
          kp('Distribute to every term', 'Distribuye a cada término', 'a(b + c) = ab + ac — multiply every term inside, never skip the second (2(x + 6) = 2x + 12).', 'a(b + c) = ab + ac: multiplica cada término interior, nunca saltes el segundo (2(x + 6) = 2x + 12).'),
          kp('Distribute, then combine', 'Distribuye y luego combina', 'Open parentheses first, then gather any like terms that appear.', 'Abre primero los paréntesis y luego reúne los términos semejantes que aparezcan.'),
        ],
        watchOut: L(
          'Two classic traps: forgetting to multiply the second term (2(x + 5) is 2x + 10, not 2x + 5) and missing a double negative (−3(2x − 5) is −6x + 15, not −6x − 15).',
          'Dos trampas clásicas: olvidar multiplicar el segundo término (2(x + 5) es 2x + 10, no 2x + 5) y fallar el doble negativo (−3(2x − 5) es −6x + 15, no −6x − 15).'
        ),
        example: {
          title: L('Simplify 3(x + 4) + 2x', 'Simplifica 3(x + 4) + 2x'),
          steps: [
            L('Distribute 3 to both terms: 3x + 12 + 2x', 'Distribuye el 3 a ambos términos: 3x + 12 + 2x'),
            L('Combine like terms (3x + 2x): 5x + 12', 'Combina términos semejantes (3x + 2x): 5x + 12'),
          ],
          answer: L('5x + 12', '5x + 12'),
        },
        callout: L('Distribute first to open parentheses, then group terms that share the exact same variable and exponent.', 'Distribuye primero para abrir los paréntesis y luego agrupa los términos que compartan exactamente la misma variable y exponente.'),
        interactive: { kind: 'tiles', goal: L('Use algebra tiles to build 3(x + 2) and count the tiles to find the simplified form.', 'Usa fichas algebraicas para construir 3(x + 2) y cuenta las fichas para simplificar.'), hint: L('Three groups, each with one x-tile and two unit tiles.', 'Tres grupos, cada uno con una ficha x y dos unidades.'), params: { mode: 'build', xt: 3, ut: 6, groups: 3 } },
        quiz: [
          q('like-terms-distributive', 'Simplify: 4x + 3x', 'Simplifica: 4x + 3x', [['7x', '7x'], ['12x', '12x'], ['7x²', '7x²'], ['x', 'x']], 0, 'Both terms have x to the first power, so add coefficients: 4 + 3 = 7, keeping x unchanged (7x).', 'Ambos términos tienen x con exponente 1, así que suma los coeficientes: 4 + 3 = 7, manteniendo x igual (7x).'),
          q('like-terms-distributive', 'Simplify: 2(x + 6)', 'Simplifica: 2(x + 6)', [['2x + 6', '2x + 6'], ['2x + 12', '2x + 12'], ['x + 12', 'x + 12'], ['12x', '12x']], 1, 'Distribute 2 to both terms inside: 2 · x + 2 · 6 = 2x + 12.', 'Distribuye el 2 a ambos términos: 2 · x + 2 · 6 = 2x + 12.'),
          q('like-terms-distributive', 'Simplify: 5x + 2 − 3x + 4', 'Simplifica: 5x + 2 − 3x + 4', [['2x + 6', '2x + 6'], ['8x + 6', '8x + 6'], ['2x − 2', '2x − 2'], ['6x + 2', '6x + 2']], 0, 'Group like terms with their signs: (5x − 3x) + (2 + 4) = 2x + 6.', 'Agrupa términos semejantes con sus signos: (5x − 3x) + (2 + 4) = 2x + 6.', 2),
          q('like-terms-distributive', 'Which terms are like terms with 7y?', '¿Qué términos son semejantes a 7y?', [['7y²', '7y²'], ['−2y', '−2y'], ['7', '7'], ['7x', '7x']], 1, 'Like terms must share the exact same variable and exponent; only −2y matches y to the first power.', 'Los términos semejantes deben compartir exactamente la misma variable y exponente; solo −2y coincide con y.', 2),
          q('like-terms-distributive', 'Simplify: −3(2x − 5)', 'Simplifica: −3(2x − 5)', [['−6x − 15', '−6x − 15'], ['−6x + 15', '−6x + 15'], ['6x + 15', '6x + 15'], ['−6x + 5', '−6x + 5']], 1, 'Distribute −3 to each term: −3 · 2x = −6x and −3 · (−5) = +15, giving −6x + 15.', 'Distribuye −3 a cada término: −3 · 2x = −6x y −3 · (−5) = +15, lo que da −6x + 15.', 3),
        ],
      }),
    ],
  },
]
