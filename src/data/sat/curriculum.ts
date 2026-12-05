import { L, type KeyPoint, type Lesson, type Question, type Unit } from '../../types'

let n = 0
const q = (skill: string, en: string, es: string, choices: [string, string][], answer: number, exEn: string, exEs: string, difficulty: 1 | 2 | 3 = 1): Question => ({
  id: `q${++n}`, skill, prompt: L(en, es), choices: choices.map(([a, b]) => L(a, b)), answer, explanation: L(exEn, exEs), difficulty,
})
const p = (en: string, es: string) => L(en, es)
const kp = (len: string, les: string, ten: string, tes: string): KeyPoint => ({ label: L(len, les), text: L(ten, tes) })

function lesson(partial: Omit<Lesson, 'quiz'> & { quiz: Question[] }): Lesson { return partial }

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
            'Think about the past week: you likely split an $86 bill among 4 friends, compared unit prices, scaled a recipe, or counted hours to save $300. Arithmetic crunches known numbers directly (86 ÷ 4 = 21.50). Algebra extends that exact reasoning by naming the missing quantity with a letter like x, turning the story into a compact equation such as 4x = 86 that reliable rules solve cleanly.',
            'Piensa en la última semana: quizá dividiste una cuenta de $86 entre 4 amigos, comparaste precios por unidad, ajustaste una receta o calculaste horas para ahorrar $300. La aritmética opera datos conocidos (86 ÷ 4 = 21.50). El álgebra extiende ese mismo razonamiento nombrando la incógnita con una letra como x, convirtiendo la historia en una ecuación compacta como 4x = 86 que reglas confiables resuelven.'
          ),
          p(
            'Know whether you are writing an expression or an equation. An expression — like 2x + 15 for a $15 base fee plus $2 per item — has no = sign; you evaluate or simplify it, never solve it. An equation — like 4x = 86 — contains = stating two amounts are equal, so you solve for x. Limits like "at most $60" or "at least 8 hours" use inequalities (≤, ≥).',
            'Distingue siempre entre expresión y ecuación. Una expresión —como 2x + 15 para una base de $15 más $2 por artículo— no tiene signo =; se evalúa o simplifica, no se resuelve. Una ecuación —como 4x = 86— lleva = para afirmar que dos cantidades son iguales, así que despejas x. Límites como «como máximo $60» o «al menos 8 horas» usan desigualdades (≤, ≥).'
          ),
          p(
            'On multi-step word phrases, watch for SAT order traps. Phrases like "less than" reverse the written order: "5 less than twice x" starts with twice x and subtracts 5, giving 2x − 5, not 5 − 2x (at x = 10, 2(10) − 5 = 15, while 5 − 2(10) = −15). Grouping words matter too: "twice the sum of x and 5" writes 2(x + 5). Name the unknown first, then verify your answer in the story.',
            'En frases de varios pasos, vigila las trampas de orden del SAT. Giros como «menos que» invierten el orden escrito: «5 menos que el doble de x» parte del doble de x y resta 5, dando 2x − 5, no 5 − 2x (en x = 10, 2(10) − 5 = 15, mientras que 5 − 2(10) = −15). Agrupar importa: «el doble de la suma de x y 5» es 2(x + 5). Nombra la incógnita primero y verifica tu respuesta en la historia.'
          ),
        ],
        visuals: [
          { after: 0, graphic: { kind: 'diagram', title: L('Translating a sentence into algebra', 'Traducir una frase al álgebra'), variant: 'translate' } },
          {
            after: 1,
            graphic: {
              kind: 'compare',
              title: L('Expression (no =) vs. Equation (has =)', 'Expresión (sin =) vs. Ecuación (con =)'),
              cols: [
                {
                  heading: L('Expression: evaluate', 'Expresión: evalúa'),
                  tone: 'accent',
                  steps: [
                    { parts: ['2x + 15'], op: 'x = 6', note: L('No = sign: plug in a value', 'Sin signo =: sustituye un valor') },
                    { parts: ['2(6) + 15 = 27'], badge: { tone: 'good', text: L('Value: 27', 'Valor: 27') } },
                  ],
                  footer: L('Phrases are evaluated or simplified.', 'Las expresiones se evalúan o simplifican.'),
                },
                {
                  heading: L('Equation: solve for x', 'Ecuación: despeja x'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['4x', '86'], op: '÷4', note: L('Divide both sides by 4', 'Divide ambos lados entre 4') },
                    { parts: ['x', '21.5'], badge: { tone: 'good', text: L('$21.50 each', '$21.50 cada uno') } },
                  ],
                  footer: L('Check: 4 × $21.50 = $86', 'Comprobación: 4 × $21.50 = $86'),
                },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('SAT word-order trap: "5 less than twice x"', 'Trampa de orden del SAT: «5 menos que el doble de x»'),
              cols: [
                {
                  heading: L('Correct order: 2x − 5', 'Orden correcto: 2x − 5'),
                  tone: 'good',
                  steps: [
                    { parts: ['2x − 5'], op: 'x = 10', note: L('Start with twice x, take 5 away', 'Parte del doble de x y quita 5') },
                    { parts: ['2(10) − 5 = 15'], badge: { tone: 'good', text: L('5 less than 20 is 15', '5 menos que 20 es 15') } },
                  ],
                },
                {
                  heading: L('Reversed trap: 5 − 2x', 'Orden invertido: 5 − 2x'),
                  tone: 'bad',
                  steps: [
                    { parts: ['5 − 2x'], op: 'x = 10', note: L('Copied word order literally', 'Copió el orden literal') },
                    { parts: ['5 − 2(10) = −15'], badge: { tone: 'bad', text: L('Wrong sign and value', 'Signo y valor erróneos') } },
                  ],
                },
              ],
            },
          },
        ],
        keyPoints: [
          kp('Variable (x)', 'Variable (x)', 'A letter label for the one unknown quantity — never assign x to a number already given in the story.', 'Una letra para la cantidad desconocida; nunca asignes x a un número ya dado en la historia.'),
          kp('Expression vs. equation', 'Expresión vs. ecuación', 'Expressions (2x + 15) have no = sign and are evaluated or simplified; equations (4x = 86) contain = and are solved.', 'Las expresiones (2x + 15) no llevan = y se evalúan o simplifican; las ecuaciones (4x = 86) llevan = y se resuelven.'),
          kp('Reversal & grouping cues', 'Giros de orden y agrupación', '"5 less than twice x" reverses to 2x − 5 (not 5 − 2x); "twice the sum of x and 5" groups as 2(x + 5).', '«5 menos que el doble de x» se invierte a 2x − 5 (no 5 − 2x); «el doble de la suma de x y 5» se agrupa como 2(x + 5).'),
          kp('Inequalities & sense check', 'Desigualdades y verificación', 'Use ≤ for "at most" and ≥ for "at least", then plug your answer back into the story to verify every fact.', 'Usa ≤ para «como máximo» y ≥ para «al menos», y devuelve tu resultado a la historia para verificar cada dato.'),
        ],
        watchOut: L(
          'Avoid two classic traps: assigning x to a known number, or translating "less than" in literal order. In "5 coworkers split a $120 bill", x is each share (5x = 120, x = $24). And "5 less than twice x" is 2x − 5, not 5 − 2x — at x = 10, 2(10) − 5 = 15, while 5 − 2(10) = −15.',
          'Evita dos trampas clásicas: usar x para un dato conocido o traducir «menos que» en orden literal. En «5 compañeros dividen una cuenta de $120», x es cada parte (5x = 120, x = $24). Y «5 menos que el doble de x» es 2x − 5, no 5 − 2x: en x = 10, 2(10) − 5 = 15, mientras que 5 − 2(10) = −15.'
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
        callout: L('Name the unknown x, know whether you have an expression or an equation (=), and watch phrase reversals like "less than".', 'Nombra la incógnita x, distingue expresión de ecuación (=) y vigila los giros de orden como «menos que».'),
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
            'Integers include whole numbers, zero, and negative opposites (…, −2, −1, 0, 1, 2, …) for temperatures (−9°C) or debts (−$40). Values grow left to right, so −2 > −5 and −5, −1, 2 runs least to greatest. Opposites like 4 and −4 sum to 0. Absolute value |a| is distance from 0, never negative (|−7| = 7), and |a − b| gives the distance between a and b: |3 − (−2)| = 5.',
            'Los enteros abarcan naturales, cero y opuestos negativos (…, −2, −1, 0, 1, 2, …) para temperaturas (−9 °C) o deudas (−$40). Crecen de izquierda a derecha, así que −2 > −5 y −5, −1, 2 va de menor a mayor. Opuestos como 4 y −4 suman 0. El valor absoluto |a| mide distancia desde 0, nunca negativa (|−7| = 7), y |a − b| da la distancia entre a y b: |3 − (−2)| = 5.'
          ),
          p(
            'Picture signed addition on the line: adding a positive moves right (−4 + 7 = 3); adding a negative moves left (−6 + (−2) = −8). Rewrite every subtraction as adding the opposite: a − b = a + (−b). Subtracting a negative flips direction into addition, so 5 − (−3) = 5 + 3 = 8 and −2 − (−6) = 4, turning |3 − (−2)| into |3 + 2| = 5.',
            'Imagina la suma con signo en la recta: sumar un positivo mueve a la derecha (−4 + 7 = 3) y un negativo a la izquierda (−6 + (−2) = −8). Reescribe toda resta como sumar el opuesto: a − b = a + (−b). Restar un negativo invierte el sentido y suma: 5 − (−3) = 5 + 3 = 8 y −2 − (−6) = 4, pasando |3 − (−2)| a |3 + 2| = 5.'
          ),
          p(
            'For multiplication and division, separate magnitude and sign. Matching signs give positive results, such as (−6)(−4) = 24 and −18 ÷ (−3) = 6; opposite signs give negative, like (−6)(4) = −24. Across nonzero factors, count the negatives: an even count gives positive, as in (−2)(−3) = 6, while an odd count gives negative, as in (−2)(−3)(−4) = −24.',
            'Al multiplicar o dividir, separa tamaño y signo. Signos iguales dan positivo, como (−6)(−4) = 24 y −18 ÷ (−3) = 6; signos opuestos dan negativo, como (−6)(4) = −24. En factores no nulos, cuenta los negativos: una cantidad par da positivo, como (−2)(−3) = 6, y una impar da negativo, como (−2)(−3)(−4) = −24.'
          ),
        ],
        visuals: [
          { after: 0, graphic: { kind: 'numline', title: L('Distance across zero: |3 − (−2)| = 5', 'Distancia cruzando el cero: |3 − (−2)| = 5'), variant: 'distance' } },
          {
            after: 1,
            graphic: {
              kind: 'compare',
              title: L('Adding & subtracting signed numbers', 'Sumar y restar números con signo'),
              cols: [
                {
                  heading: L('Subtract a negative → add', 'Restar un negativo → sumar'),
                  tone: 'accent',
                  steps: [
                    { parts: ['5 − (−3)'], op: '−(−3) → +3', note: L('Subtracting a negative moves right', 'Restar un negativo avanza a la derecha') },
                    { parts: ['5 + 3'], op: '5 + 3 = 8' },
                    { parts: ['8'], badge: { tone: 'good', text: L('Opposite of −3 is +3', 'El opuesto de −3 es +3') } },
                  ],
                },
                {
                  heading: L('Negative minus positive', 'Negativo menos positivo'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['−6 − 2'], op: '−2 → +(−2)', note: L('Start at −6, move 2 left', 'Parte de −6 y mueve 2 a la izquierda') },
                    { parts: ['−6 + (−2)'], op: '−6 + (−2) = −8' },
                    { parts: ['−8'], badge: { tone: 'info', text: L('Farther left on the line', 'Más a la izquierda en la recta') } },
                  ],
                },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('Sign rules: even vs. odd count of negatives', 'Reglas de signos: cantidad par vs. impar de negativos'),
              cols: [
                {
                  heading: L('Even count → positive', 'Cantidad par → positivo'),
                  tone: 'good',
                  steps: [
                    { parts: ['(−2)(−3)', '6'], note: L('2 negatives → positive', '2 negativos → positivo') },
                    { parts: ['−18 ÷ (−3)', '6'], note: L('Same signs → positive', 'Signos iguales → positivo') },
                  ],
                  footer: L('Pairs of minus signs cancel out.', 'Las parejas de signos menos se cancelan.'),
                },
                {
                  heading: L('Odd count → negative', 'Cantidad impar → negativo'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['(−6)(4)', '−24'], note: L('1 negative → negative', '1 negativo → negativo') },
                    { parts: ['(−2)(−3)(−4)', '−24'], note: L('3 negatives → negative', '3 negativos → negativo') },
                  ],
                  footer: L('One unpaired minus stays negative.', 'Un signo menos sin pareja deja negativo.'),
                },
              ],
            },
          },
        ],
        keyPoints: [
          kp('Order & opposites', 'Orden y opuestos', 'Farther right on the number line always means greater (−4 > −9); opposites like −6 and 6 sit equally far from 0 and sum to 0.', 'Más a la derecha en la recta siempre significa mayor (−4 > −9); opuestos como −6 y 6 equidistan de 0 y suman 0.'),
          kp('Absolute value & distance', 'Valor absoluto y distancia', '|a| is distance from 0 (never negative: |−12| = 12), and |a − b| gives the distance between a and b (|3 − (−2)| = 5).', '|a| es la distancia desde 0 (nunca negativa: |−12| = 12), y |a − b| da la distancia entre a y b (|3 − (−2)| = 5).'),
          kp('Subtracting a negative', 'Restar un negativo', 'Rewrite subtraction as adding the opposite: a − (−b) = a + b, so 5 − (−3) = 5 + 3 = 8.', 'Reescribe la resta como sumar el opuesto: a − (−b) = a + b, así que 5 − (−3) = 5 + 3 = 8.'),
          kp('Even vs. odd negatives', 'Negativos pares vs. impares', 'In multiplication or division, an even count of negative factors gives positive and an odd count gives negative.', 'Al multiplicar o dividir, una cantidad par de factores negativos da positivo y una cantidad impar da negativo.'),
        ],
        watchOut: L(
          'Do not judge negatives by digit size alone, write a negative absolute value, or drop a double minus. −8 is smaller than −3 (farther left), |−12| is 12 (not −12), and 5 − (−3) equals 5 + 3 = 8 (not 5 − 3 = 2).',
          'No juzgues los negativos solo por el tamaño de sus cifras, ni escribas un valor absoluto negativo ni ignores un doble menos. −8 es menor que −3 (más a la izquierda), |−12| es 12 (no −12) y 5 − (−3) vale 5 + 3 = 8 (no 5 − 3 = 2).'
        ),
        example: {
          title: L('Compare −9 and −4', 'Compara −9 y −4'),
          steps: [
            L('Plot both numbers: −9 sits farther left than −4', 'Ubica ambos números: −9 está más a la izquierda que −4'),
            L('Read left to right: farther right means greater, so −4 > −9', 'Lee de izquierda a derecha: más a la derecha es mayor, así que −4 > −9'),
          ],
          answer: L('−4 > −9', '−4 > −9'),
        },
        callout: L('Farther right means greater, |a − b| measures positive distance, subtracting a negative adds, and even negative counts turn positive.', 'Más a la derecha es mayor, |a − b| mide distancia positiva, restar un negativo suma y negativos pares dan positivo.'),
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
            'So every person and calculator reaches the same answer, math follows four priority levels called PEMDAS: Grouping, Exponents, Multiplication and Division together, then Addition and Subtraction together. There are four ranks, not six — multiplication does not outrank division, nor addition subtraction. Work tied ranks left to right: 20 ÷ 5 × 2 gives 4 × 2 = 8 (not 2), and 12 − 5 + 3 gives 7 + 3 = 10 (not 4).',
            'Para que toda persona y calculadora llegue al mismo resultado, las matemáticas siguen cuatro niveles llamados PEMDAS: agrupación, exponentes, multiplicación y división juntas, y luego suma y resta juntas. Son cuatro rangos, no seis: multiplicar no vence a dividir ni sumar a restar. Opera empates de izquierda a derecha: 20 ÷ 5 × 2 da 4 × 2 = 8 (no 2), y 12 − 5 + 3 da 7 + 3 = 10 (no 4).'
          ),
          p(
            'Grouping covers visible parentheses plus invisible grouping symbols tested on the SAT. A fraction bar groups numerator and denominator separately: in (12 + 8)/(7 − 2), compute 20 and 5 before dividing (20 ÷ 5 = 4). A square root groups everything underneath: √(9 + 16) adds first to give √25 = 5, never √9 + √16 = 7. Also, a number beside parentheses multiplies, as in 10 − 2(3 + 1) = 2.',
            'La agrupación incluye paréntesis visibles y símbolos invisibles del SAT. Una barra de fracción agrupa numerador y denominador: en (12 + 8)/(7 − 2), calcula 20 y 5 antes de dividir (20 ÷ 5 = 4). Una raíz cuadrada agrupa lo interior: √(9 + 16) suma primero y da √25 = 5, nunca √9 + √16 = 7. Además, un número junto a un paréntesis multiplica, como 10 − 2(3 + 1) = 2.'
          ),
          p(
            'Exponents bind only to the base directly beneath them — never to a coefficient or leading minus sign unless parentheses include it. That drives a classic SAT trap: −3² means −(3²) = −9, whereas (−3)² squares the negative sign too, giving (−3)(−3) = 9. Similarly, 2 × 3² squares 3 first (2 × 9 = 18) instead of squaring 2 × 3.',
            'Un exponente afecta solo a su base inmediata, nunca a un coeficiente ni a un signo menos inicial sin paréntesis. Esto crea una trampa clásica del SAT: −3² significa −(3²) = −9, mientras que (−3)² incluye el signo y da (−3)(−3) = 9. Igual, 2 × 3² eleva primero el 3 (2 × 9 = 18) en vez de elevar 2 × 3.'
          ),
        ],
        visuals: [
          {
            after: 0,
            graphic: {
              kind: 'compare',
              title: L('Tied ranks (×/÷ and +/−): work left to right', 'Mismo rango (×/÷ y +/−): de izquierda a derecha'),
              cols: [
                {
                  heading: L('Left to right (correct)', 'De izquierda a derecha (correcto)'),
                  tone: 'good',
                  steps: [
                    { parts: ['20 ÷ 5 × 2'], op: '20 ÷ 5 = 4', note: L('Divide first (leftmost)', 'Divide primero (izquierda)') },
                    { parts: ['4 × 2'], op: '4 × 2 = 8' },
                    { parts: ['8'], badge: { tone: 'good', text: L('Also: 12 − 5 + 3 = 10', 'También: 12 − 5 + 3 = 10') } },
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
            after: 1,
            graphic: {
              kind: 'compare',
              title: L('Invisible grouping: fraction bars & square roots', 'Agrupación invisible: fracciones y raíces'),
              cols: [
                {
                  heading: L('Fraction bar: (12 + 8)/(7 − 2)', 'Barra de fracción: (12 + 8)/(7 − 2)'),
                  tone: 'accent',
                  steps: [
                    { parts: ['(12 + 8)/(7 − 2)'], op: '12 + 8 = 20,  7 − 2 = 5', note: L('Top and bottom first', 'Numerador y denominador primero') },
                    { parts: ['20/5'], op: '20 ÷ 5 = 4' },
                    { parts: ['4'], badge: { tone: 'good', text: L('Divide last', 'Divide al final') } },
                  ],
                },
                {
                  heading: L('Square root: √(9 + 16)', 'Raíz cuadrada: √(9 + 16)'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['√(9 + 16)'], op: '9 + 16 = 25', note: L('Add under the root first', 'Suma primero dentro de la raíz') },
                    { parts: ['√25'], op: '√25 = 5' },
                    { parts: ['5'], badge: { tone: 'good', text: L('Not √9 + √16 = 7', 'No √9 + √16 = 7') } },
                  ],
                },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('SAT exponent-sign trap: −3² vs. (−3)²', 'Trampa del signo con exponentes: −3² vs. (−3)²'),
              cols: [
                {
                  heading: L('Without parentheses: −3²', 'Sin paréntesis: −3²'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['−3²'], op: '−(3²)', note: L('Exponent hits only 3', 'El exponente solo afecta al 3') },
                    { parts: ['−(3 × 3)'], op: '3 × 3 = 9' },
                    { parts: ['−9'], badge: { tone: 'info', text: L('Negative result', 'Resultado negativo') } },
                  ],
                },
                {
                  heading: L('With parentheses: (−3)²', 'Con paréntesis: (−3)²'),
                  tone: 'accent',
                  steps: [
                    { parts: ['(−3)²'], op: '(−3) × (−3)', note: L('Parentheses include the minus', 'El paréntesis incluye el signo') },
                    { parts: ['(−3) × (−3)'], op: '(−3)(−3) = 9' },
                    { parts: ['9'], badge: { tone: 'good', text: L('Positive result', 'Resultado positivo') } },
                  ],
                },
              ],
            },
          },
        ],
        keyPoints: [
          kp('1. Visible & hidden grouping', '1. Agrupación visible e invisible', 'Simplify inside parentheses, fraction numerators and denominators ((12 + 8)/(7 − 2) = 4), and roots (√(9 + 16) = 5) first.', 'Simplifica primero paréntesis, numerador y denominador en fracciones ((12 + 8)/(7 − 2) = 4) y raíces (√(9 + 16) = 5).'),
          kp('2. Exponents bind tightly', '2. Alcance del exponente', 'Powers hit only the immediate base: 2 × 3² = 18 and −3² = −9, while (−3)² = 9.', 'La potencia afecta solo a la base inmediata: 2 × 3² = 18 y −3² = −9, mientras que (−3)² = 9.'),
          kp('3. Multiply & divide left to right', '3. Multiplicar y dividir de izquierda a derecha', 'Tied priority rank — work left to right (20 ÷ 5 × 2 = 8, not 2).', 'Mismo nivel de prioridad: opera de izquierda a derecha (20 ÷ 5 × 2 = 8, no 2).'),
          kp('4. Add & subtract left to right', '4. Sumar y restar de izquierda a derecha', 'Tied priority rank — finish left to right at the end (12 − 5 + 3 = 10, not 4).', 'Mismo nivel de prioridad: termina de izquierda a derecha al final (12 − 5 + 3 = 10, no 4).'),
        ],
        watchOut: L(
          'Watch out for two major SAT traps: multiplying before a leftmost division, and squaring an ungrouped minus sign. In 20 ÷ 5 × 2, multiplying first gives 2 instead of 8; and −3² equals −(3²) = −9, whereas only (−3)² equals 9.',
          'Cuidado con dos grandes trampas del SAT: multiplicar antes de una división a la izquierda y elevar un menos sin paréntesis. En 20 ÷ 5 × 2, multiplicar primero da 2 en lugar de 8; y −3² vale −(3²) = −9, mientras que solo (−3)² vale 9.'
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
        callout: L('PEMDAS has four ranks: grouping (including fraction bars and roots), exponents on their exact base, ×/÷ left to right, then +/−.', 'PEMDAS tiene cuatro niveles: agrupación (con fracciones y raíces), exponentes sobre su base exacta, ×/÷ de izquierda a derecha y luego +/−.'),
        interactive: { kind: 'steps', goal: L('Evaluate 3 + 4 × 2² one step at a time. Before each step, choose what to do next — the expression rewrites itself so you can see why the order matters.', 'Evalúa 3 + 4 × 2² paso a paso. Antes de cada paso, elige qué hacer a continuación: la expresión se reescribe para que veas por qué importa el orden.'), hint: L('Precise language helps: say "evaluate the exponent", not "do the little number". Exponents and multiplication come before addition.', 'El lenguaje preciso ayuda: di «evalúa el exponente», no «haz el numerito». Exponentes y multiplicación van antes que la suma.'), params: { target: 19, a: 3, b: 4, c: 2 } },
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
            'A variable like x, g, or m represents a changing number, and an algebraic expression writes a reusable rule without = — like 50 + 0.10g for a $50 plan plus $0.10 per gigabyte. Expressions split into terms separated by + or −. In 3x² − 4x + 7, the three terms are 3x² (coefficient 3), −4x (coefficient −4, sign attached), and constant 7; lone x has coefficient 1.',
            'Una variable como x, g o m representa un valor cambiante, y una expresión forma una regla reutilizable sin =, como 50 + 0.10g para un plan de $50 más $0.10 por gigabyte. Las expresiones se dividen en términos separados por + o −. En 3x² − 4x + 7 hay tres términos: 3x² (coeficiente 3), −4x (coeficiente −4 con signo) y constante 7; x sola tiene coeficiente 1.'
          ),
          p(
            'To evaluate, substitute each value inside protective parentheses and follow PEMDAS. Parentheses prevent gluing digits (at x = 5, 4x = 4(5) = 20, never 45) and guard negative signs under powers. For x² − 2x at x = −3, wrapping −3 gives (−3)² − 2(−3) = 9 + 6 = 15, while dropping parentheses turns (−3)² into −3² = −9, giving −3. Square x before multiplying (2(3)² = 18) and finish numerators first ((10 − 4)/2 = 3).',
            'Para evaluar, sustituye cada valor entre paréntesis protectores y sigue PEMDAS. Los paréntesis evitan pegar cifras (en x = 5, 4x = 4(5) = 20, nunca 45) y protegen signos bajo potencias. En x² − 2x para x = −3, envolver −3 da (−3)² − 2(−3) = 9 + 6 = 15; quitar paréntesis cambia (−3)² por −3² = −9, dando −3. Eleva x antes de multiplicar (2(3)² = 18) y resuelve primero el numerador ((10 − 4)/2 = 3).'
          ),
          p(
            'Equivalent expressions yield identical outputs for every valid input. On the SAT, plugging in a test value like x = 2 — avoiding 0 and 1, where traps often collide — checks equivalence fast. At x = 2, both 3(x + 4) and 3x + 12 equal 18 (3(6) = 18 and 6 + 12 = 18), while wrong choice 3x + 4 gives 10 and is eliminated immediately.',
            'Dos expresiones equivalentes producen salidas idénticas para toda entrada válida. En el SAT, probar x = 2 —evitando 0 y 1, donde las trampas suelen coincidir— comprueba equivalencias rápido. En x = 2, tanto 3(x + 4) como 3x + 12 valen 18 (3(6) = 18 y 6 + 12 = 18), mientras que la opción falsa 3x + 4 da 10 y se descarta al instante.'
          ),
        ],
        visuals: [
          {
            after: 0,
            graphic: {
              kind: 'scene',
              title: L('Anatomy of 3x² − 4x + 7: terms, coefficients, constants', 'Anatomía de 3x² − 4x + 7: términos, coeficientes y constantes'),
              frames: [
                {
                  scene: {
                    kind: 'table',
                    head: [L('Term', 'Término'), L('Coefficient', 'Coeficiente'), L('Variable part', 'Parte variable')],
                    rows: [['3x²', '3', 'x²'], ['−4x', '−4', 'x'], ['7', '—', L('Constant', 'Constante')]],
                    focus: { row: 0 },
                  },
                  caption: L('First term 3x²: coefficient 3 multiplies x².', 'Primer término 3x²: el coeficiente 3 multiplica a x².'),
                },
                {
                  scene: {
                    kind: 'table',
                    head: [L('Term', 'Término'), L('Coefficient', 'Coeficiente'), L('Variable part', 'Parte variable')],
                    rows: [['3x²', '3', 'x²'], ['−4x', '−4', 'x'], ['7', '—', L('Constant', 'Constante')]],
                    focus: { row: 1 },
                  },
                  caption: L('Second term −4x: the minus sign belongs to coefficient −4.', 'Segundo término −4x: el signo menos pertenece al coeficiente −4.'),
                },
                {
                  scene: {
                    kind: 'table',
                    head: [L('Term', 'Término'), L('Coefficient', 'Coeficiente'), L('Variable part', 'Parte variable')],
                    rows: [['3x²', '3', 'x²'], ['−4x', '−4', 'x'], ['7', '—', L('Constant', 'Constante')]],
                    focus: { row: 2 },
                  },
                  caption: L('Third term 7: no variable, so 7 is the constant term.', 'Tercer término 7: sin variable, así que 7 es el término constante.'),
                },
              ],
            },
          },
          {
            after: 1,
            graphic: {
              kind: 'compare',
              title: L('Protective parentheses: evaluate x² − 2x at x = −3', 'Paréntesis protectores: evalúa x² − 2x en x = −3'),
              cols: [
                {
                  heading: L('With parentheses (correct)', 'Con paréntesis (correcto)'),
                  tone: 'good',
                  steps: [
                    { parts: ['(−3)² − 2(−3)'], op: '(−3)² = 9,  −2(−3) = +6', note: L('Wrap −3 in parentheses', 'Envuelve −3 entre paréntesis') },
                    { parts: ['9 + 6'], op: '9 + 6 = 15' },
                    { parts: ['15'], badge: { tone: 'good', text: L('Exact value: 15', 'Valor exacto: 15') } },
                  ],
                },
                {
                  heading: L('Dropped parentheses (wrong)', 'Sin paréntesis (error)'),
                  tone: 'bad',
                  steps: [
                    { parts: ['−3² − 2(−3)'], op: '−3² = −9', note: L('Only 3 got squared', 'Solo se elevó el 3') },
                    { parts: ['−9 + 6'], op: '−9 + 6 = −3' },
                    { parts: ['−3'], badge: { tone: 'bad', text: L('Sign error', 'Error de signo') } },
                  ],
                },
              ],
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'compare',
              title: L('Test-value check at x = 2: match 3(x + 4)', 'Prueba con x = 2: verifica 3(x + 4)'),
              cols: [
                {
                  heading: L('Equivalent: 3x + 12', 'Equivalente: 3x + 12'),
                  tone: 'good',
                  steps: [
                    { parts: ['3(2 + 4) = 18'], note: L('Original at x = 2', 'Original en x = 2') },
                    { parts: ['3(2) + 12 = 18'], badge: { tone: 'good', text: L('Match: equivalent', 'Coinciden: equivalentes') } },
                  ],
                },
                {
                  heading: L('Trap: 3x + 4', 'Trampa: 3x + 4'),
                  tone: 'bad',
                  steps: [
                    { parts: ['3(2 + 4) = 18'], note: L('Original at x = 2', 'Original en x = 2') },
                    { parts: ['3(2) + 4 = 10'], badge: { tone: 'bad', text: L('10 ≠ 18: eliminate', '10 ≠ 18: descarta') } },
                  ],
                },
              ],
            },
          },
        ],
        keyPoints: [
          kp('Terms, coefficients & constants', 'Términos, coeficientes y constantes', 'In 3x² − 4x + 7, coefficients are 3 and −4 (sign attached) and 7 is constant; in taxi fare 2m + 3, 2 is the rate and 3 is the flat fee.', 'En 3x² − 4x + 7, los coeficientes son 3 y −4 (con signo) y 7 es constante; en la tarifa 2m + 3, 2 es la tasa y 3 la cuota fija.'),
          kp('Protective parentheses', 'Paréntesis protectores', 'Wrap substituted values in ( ), especially negatives: at x = −3, x² − 2x becomes (−3)² − 2(−3) = 9 + 6 = 15.', 'Envuelve el valor sustituido en ( ), sobre todo si es negativo: en x = −3, x² − 2x da (−3)² − 2(−3) = 9 + 6 = 15.'),
          kp('Powers & fraction bars', 'Potencias y fracciones', 'For x = 3, 2x² = 2(9) = 18 (square x first); for x = 10, (x − 4)/2 = 6/2 = 3 (numerator first).', 'Para x = 3, 2x² = 2(9) = 18 (eleva x primero); para x = 10, (x − 4)/2 = 6/2 = 3 (numerador primero).'),
          kp('Test-value check (x = 2)', 'Prueba con valor (x = 2)', 'Plug x = 2 into two expressions to verify equivalence or eliminate wrong SAT choices quickly — avoid 0 and 1.', 'Sustituye x = 2 en dos expresiones para comprobar equivalencia o descartar opciones falsas del SAT; evita 0 y 1.'),
        ],
        watchOut: L(
          'Never glue digits together or drop parentheses around negatives. At x = 5, 4x is 4(5) = 20 (never 45). At x = −3, x² − 2x is (−3)² − 2(−3) = 9 + 6 = 15 — dropping parentheses gives −3² − 2(−3) = −9 + 6 = −3 instead. At x = 3, 2x² is 2(9) = 18, not 36.',
          'Nunca pegues cifras ni quites paréntesis a valores negativos. En x = 5, 4x es 4(5) = 20 (nunca 45). En x = −3, x² − 2x es (−3)² − 2(−3) = 9 + 6 = 15: quitar paréntesis da −3² − 2(−3) = −9 + 6 = −3 por error. En x = 3, 2x² es 2(9) = 18, no 36.'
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
        callout: L('Wrap substituted values in parentheses, follow PEMDAS, and test x = 2 to confirm two expressions are truly equivalent.', 'Envuelve los valores sustituidos entre paréntesis, sigue PEMDAS y prueba x = 2 para confirmar que dos expresiones son equivalentes.'),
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
            'Terms are like terms only when both variable and exponent match. Thus 3x + 5x = 8x (with lone x = 1x), but x and x² are never like terms: x is a length while x² is an area, and at x = 3, x + x² = 3 + 9 = 12 — matching neither 2x = 6 nor 2x² = 18. In 5x + 2 − 3x + 4, keep signs attached: (5x − 3x) + (2 + 4) = 2x + 6.',
            'Dos términos son semejantes solo si coinciden variable y exponente. Así, 3x + 5x = 8x (con x sola = 1x), pero x y x² nunca son semejantes: x mide longitud y x² área, y en x = 3, x + x² = 3 + 9 = 12, sin igualar ni 2x = 6 ni 2x² = 18. En 5x + 2 − 3x + 4, conserva cada signo: (5x − 3x) + (2 + 4) = 2x + 6.'
          ),
          p(
            'The distributive property, a(b + c) = ab + ac, removes parentheses by multiplying the outside factor into every interior term. Master two key SAT negative patterns: a bare minus acts as −1 and flips every sign inside (−(3x − 5) = −3x + 5), and a negative coefficient carries its sign into every product, giving −3(2x − 5) = −6x + 15 and 4x − 2(x − 3) = 4x − 2x + 6 = 2x + 6.',
            'La propiedad distributiva, a(b + c) = ab + ac, quita paréntesis multiplicando el factor exterior por cada término interior. Domina dos patrones negativos clave del SAT: un menos solo actúa como −1 e invierte todos los signos internos (−(3x − 5) = −3x + 5), y un coeficiente negativo lleva su signo a cada producto, dando −3(2x − 5) = −6x + 15 y 4x − 2(x − 3) = 4x − 2x + 6 = 2x + 6.'
          ),
          p(
            'Always distribute before combining: in 4x − 2(x − 3), subtracting 4x − 2 first breaks order of operations because −2 multiplies (x − 3). Verify any simplification with a quick test value such as x = 2: 4(2) − 2(2 − 3) = 8 + 2 = 10, and 2(2) + 6 = 10, confirming zero sign slips.',
            'Distribuye siempre antes de combinar: en 4x − 2(x − 3), restar 4x − 2 primero rompe el orden de operaciones porque −2 multiplica a (x − 3). Comprueba cada simplificación con un valor rápido como x = 2: 4(2) − 2(2 − 3) = 8 + 2 = 10, y 2(2) + 6 = 10, confirmando cero errores de signo.'
          ),
        ],
        visuals: [
          {
            after: 0,
            graphic: {
              kind: 'compare',
              title: L('Like terms combine; different powers stay separate', 'Los semejantes se combinan; potencias distintas se separan'),
              cols: [
                {
                  heading: L('Combine with signs attached', 'Combina conservando signos'),
                  tone: 'good',
                  steps: [
                    { parts: ['5x + 2 − 3x + 4'], op: '(5x − 3x) + (2 + 4)', note: L('Minus stays with 3x', 'El menos va con 3x') },
                    { parts: ['2x + 6'], badge: { tone: 'good', text: L('Same power of x', 'Misma potencia de x') } },
                  ],
                },
                {
                  heading: L('Why x and x² are NOT like terms', 'Por qué x y x² NO son semejantes'),
                  tone: 'accent2',
                  steps: [
                    { parts: ['x + x²'], op: 'x = 3', note: L('Different exponents: 1 vs. 2', 'Exponentes distintos: 1 vs. 2') },
                    { parts: ['3 + 9 = 12'], badge: { tone: 'info', text: L('Neither 2(3) = 6 nor 2(9) = 18', 'Ni 2(3) = 6 ni 2(9) = 18') } },
                  ],
                },
              ],
            },
          },
          {
            after: 1,
            graphic: {
              kind: 'arcs',
              title: L('Distributing a negative factor: −3(2x − 5)', 'Distribuir un factor negativo: −3(2x − 5)'),
              factor: '−3',
              terms: ['2x', '− 5'],
              products: ['−3 · 2x', '−3 · (−5)'],
              result: '−6x + 15',
              caption: L('Negative × negative = positive: −3 · (−5) = +15. A bare minus works like −1: −(3x − 5) = −3x + 5.', 'Negativo × negativo = positivo: −3 · (−5) = +15. Un menos solo actúa como −1: −(3x − 5) = −3x + 5.'),
            },
          },
          {
            after: 2,
            graphic: {
              kind: 'ladder',
              title: L('Distribute −2 first, then check with x = 2', 'Distribuye −2 primero y comprueba con x = 2'),
              steps: [
                { parts: ['4x − 2(x − 3)'], op: '−2 · x,  −2 · (−3)', note: L('Distribute −2 to both terms inside', 'Distribuye −2 a ambos términos interiores') },
                { parts: ['4x − 2x + 6'], op: '4x − 2x = 2x', note: L('Combine like x-terms', 'Combina los términos en x') },
                { parts: ['2x + 6'], badge: { tone: 'good', text: L('Simplified', 'Simplificado') } },
              ],
              check: L('Test x = 2: 4(2) − 2(2 − 3) = 8 + 2 = 10, and 2(2) + 6 = 10', 'Prueba x = 2: 4(2) − 2(2 − 3) = 8 + 2 = 10, y 2(2) + 6 = 10'),
            },
          },
        ],
        keyPoints: [
          kp('Exact variable & exponent', 'Variable y exponente exactos', 'Like terms match both letter and power: 7y and −2y combine; x and x², or 7y and 7x, stay separate.', 'Los semejantes comparten letra y exponente: 7y y −2y se combinan; x y x², o 7y y 7x, quedan separados.'),
          kp('Signs travel with terms', 'Cada término lleva su signo', 'In 5x + 2 − 3x + 4, the minus stays with 3x, giving (5x − 3x) + (2 + 4) = 2x + 6.', 'En 5x + 2 − 3x + 4, el menos pertenece a 3x, dando (5x − 3x) + (2 + 4) = 2x + 6.'),
          kp('Distribute negatives fully', 'Distribuye negativos por completo', 'Multiply every interior term by the outside factor: −(3x − 5) = −3x + 5, −3(2x − 5) = −6x + 15, and 4x − 2(x − 3) = 2x + 6.', 'Multiplica cada término interior por el factor exterior: −(3x − 5) = −3x + 5, −3(2x − 5) = −6x + 15 y 4x − 2(x − 3) = 2x + 6.'),
          kp('Verify with x = 2', 'Comprueba con x = 2', 'Substitute x = 2 into original and simplified forms — equal outputs catch distribution sign slips right away.', 'Sustituye x = 2 en la forma original y la simplificada: valores iguales detectan errores de signo al instante.'),
        ],
        watchOut: L(
          'Never skip the second term or miss a double negative when distributing. In −(3x − 5), changing only the first sign gives −3x − 5 instead of −3x + 5; in 4x − 2(x − 3), −2 · (−3) = +6 gives 4x − 2x + 6 = 2x + 6 (not 2x − 6).',
          'Nunca omitas el segundo término ni falles un doble negativo al distribuir. En −(3x − 5), cambiar solo el primer signo da −3x − 5 en lugar de −3x + 5; en 4x − 2(x − 3), −2 · (−3) = +6 da 4x − 2x + 6 = 2x + 6 (no 2x − 6).'
        ),
        example: {
          title: L('Simplify 3(x + 4) + 2x', 'Simplifica 3(x + 4) + 2x'),
          steps: [
            L('Distribute 3 to both terms: 3x + 12 + 2x', 'Distribuye el 3 a ambos términos: 3x + 12 + 2x'),
            L('Combine like terms (3x + 2x): 5x + 12', 'Combina términos semejantes (3x + 2x): 5x + 12'),
          ],
          answer: L('5x + 12', '5x + 12'),
        },
        callout: L('Distribute every outside factor — negative signs included — before combining matching powers, then verify with x = 2.', 'Distribuye cada factor exterior —incluidos los signos menos— antes de combinar potencias iguales, y verifica con x = 2.'),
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
