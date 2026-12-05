import { L, type Lesson, type Txt } from '../../../types'
import type { Part1Lesson } from './index'

/* Part 1 units 0–2 in the new format: worked examples, figure and game config, laid over the curriculum files by id
   (see index.ts). Lesson text, Learn step and quiz stay in the curriculum files. The examples convert each lesson's
   worked example plus its two extras from examples.ts; 1.2 and 2.2 were the wave 1 pilots. */

type Scene = NonNullable<Lesson['figure']>['scene']
type Bar = Extract<Scene, { kind: 'bar' }>
type Part = Bar['bars'][number]['parts'][number]
const bal = (left: Txt[], right: Txt[], more: Partial<Extract<Scene, { kind: 'balance' }>> = {}): Scene => ({ kind: 'balance', left, right, ...more })
const bar = (parts: Part[], total?: Bar['total'], more: Partial<Bar> = {}): Scene => ({ kind: 'bar', bars: [{ parts }], ...(total && { total }), ...more })
const times = <T,>(n: number, p: T): T[] => Array.from({ length: n }, () => p)
/** A machine as a flow: the input, each operation, the output; `values` are what each box holds so far. */
const machine = (labels: Txt[], values: string[] = [], focus?: number): Scene =>
  ({ kind: 'flow', nodes: labels.map((label, i) => (values[i] === undefined ? { label } : { label, value: values[i] })), ...(focus !== undefined && { focus }) })

/* ---------- 0.1 You already use algebra: a bar for the story, the same sentence in symbols ---------- */
const SHARE = (label: string, size: number): Part => ({ label, size, tone: 'accent', unknown: true })
const EVERYDAY: Lesson['examples'] = [
  {
    title: L('Four friends split an $86 bill equally', 'Cuatro amigos dividen una cuenta de $86 a partes iguales'),
    start: '? + ? + ? + ? = 86',
    scene: bar(times(4, SHARE('?', 21.5)), { size: 86, label: '$86' }),
    steps: [
      {
        op: 'rewrite', do: L('Name the unknown: x = what each friend pays', 'Nombra la incógnita: x = lo que paga cada amigo'), focus: '? + ? + ? + ?', math: 'x + x + x + x = 86',
        why: L('x is a short name for the one amount you don\'t know yet. The 4 friends and the $86 are given, so neither is x.', 'x es un nombre corto para la única cantidad que aún no conoces. Los 4 amigos y los $86 son datos, así que ninguno es x.'),
        scene: bar(times(4, SHARE('x', 21.5)), { size: 86, label: '$86' }),
        alts: [
          { do: L('Let x = the $86 bill', 'Sea x = la cuenta de $86'), why: L('The $86 is already known. x names what you don\'t know: one friend\'s share.', 'Los $86 ya se conocen. x nombra lo que no sabes: la parte de un amigo.') },
          { do: L('Let x = the number of friends', 'Sea x = el número de amigos'), why: L('The story says there are 4 friends. x names the share, which is the unknown.', 'La historia dice que son 4 amigos. x nombra la parte, que es la incógnita.') },
        ],
      },
      {
        op: 'combine', do: L('Write the four equal shares as 4x', 'Escribe las cuatro partes iguales como 4x'), focus: 'x + x + x + x', math: '4x = 86',
        why: L('Four copies of the same share is 4 times x, written 4x. "Together that makes $86" becomes = 86.', 'Cuatro copias de la misma parte son 4 por x, y se escribe 4x. «Entre todos hacen $86» se convierte en = 86.'),
        alts: [
          { do: L('Write x + 4 = 86', 'Escribe x + 4 = 86'), why: L('x + 4 is one share plus $4. Four equal shares is 4 times x.', 'x + 4 es una parte más $4. Cuatro partes iguales son 4 por x.') },
          { do: L('Write x⁴ = 86', 'Escribe x⁴ = 86'), why: L('x⁴ means x multiplied by itself 4 times. Four shares added together is 4x.', 'x⁴ significa x multiplicada por sí misma 4 veces. Cuatro partes sumadas juntas son 4x.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 4', 'Divide ambos lados entre 4'), sym: '÷4', focus: '4x', math: 'x = 21.5',
        why: L('Four equal shares make 86, so one share is 86 ÷ 4.', 'Cuatro partes iguales hacen 86, así que una parte es 86 ÷ 4.'),
        scene: bar(times(4, { label: '21.5', size: 21.5 }), { size: 86, label: '$86' }, { label: L('The bar is cut into 4 equal parts of 21.5, which make 86 together.', 'La barra se corta en 4 partes iguales de 21.5, que juntas hacen 86.') }),
        alts: [
          { do: L('Subtract 4 from both sides', 'Resta 4 en ambos lados'), why: L('4x is 4 times x, not 4 plus x: taking away 4 leaves 4x − 4 = 82.', '4x es 4 por x, no 4 más x: quitar 4 deja 4x − 4 = 82.') },
          { do: L('Multiply both sides by 4', 'Multiplica ambos lados por 4'), why: L('That gives 16x = 344, further from one share. Undo × 4 with ÷ 4.', 'Eso da 16x = 344, más lejos de una sola parte. Deshaz el × 4 con ÷ 4.') },
        ],
      },
    ],
    check: { math: '4(21.5) = 86', why: L('Back in the story: four shares of $21.50 are 4 × 21.50 = 86 dollars, the whole bill.', 'De vuelta en la historia: cuatro partes de $21.50 son 4 × 21.50 = 86 dólares, la cuenta entera.') },
    answer: L('Each friend pays $21.50.', 'Cada amigo paga $21.50.'),
  },
  {
    title: L('Three roommates share $900 rent equally', 'Tres compañeros comparten $900 de renta a partes iguales'),
    start: '3 × ? = 900',
    scene: bar(times(3, SHARE('?', 300)), { size: 900, label: '$900' }),
    steps: [
      {
        op: 'rewrite', do: L('Call the share x and write 3 × x as 3x', 'Llama x a la parte y escribe 3 × x como 3x'), focus: '3 × ?', math: '3x = 900',
        why: L('x names the unknown: what each roommate pays. A number written next to a letter means multiply, so 3 × x is 3x.', 'x nombra la incógnita: lo que paga cada compañero. Un número junto a una letra significa multiplicar, así que 3 × x es 3x.'),
        scene: bar(times(3, SHARE('x', 300)), { size: 900, label: '$900' }),
        alts: [
          { do: L('Let x = the $900 rent', 'Sea x = la renta de $900'), why: L('$900 is given in the story. x names what you don\'t know yet: one share.', 'Los $900 vienen en la historia. x nombra lo que aún no sabes: una parte.') },
          { do: L('Write 3 + x = 900', 'Escribe 3 + x = 900'), why: L('Three equal shares is 3 times the share, not 3 plus it.', 'Tres partes iguales son 3 por la parte, no 3 más la parte.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), sym: '÷3', focus: '3x', math: 'x = 300',
        why: L('Three equal shares make 900, so one share is 900 ÷ 3.', 'Tres partes iguales hacen 900, así que una parte es 900 ÷ 3.'),
        scene: bar(times(3, { label: '300', size: 300 }), { size: 900, label: '$900' }),
        alts: [
          { do: L('Subtract 3 from both sides', 'Resta 3 en ambos lados'), why: L('3x is 3 times x. Subtracting 3 gives 3x − 3 = 897, and x is still multiplied by 3.', '3x es 3 por x. Restar 3 da 3x − 3 = 897, y x sigue multiplicada por 3.') },
          { do: L('Multiply both sides by 3', 'Multiplica ambos lados por 3'), why: L('That gives 9x = 2700, further from one share. Undo × 3 with ÷ 3.', 'Eso da 9x = 2700, más lejos de una sola parte. Deshaz × 3 con ÷ 3.') },
        ],
      },
    ],
    check: { math: '3(300) = 900', why: L('Three shares of $300 make $900, the whole rent.', 'Tres partes de $300 hacen $900, la renta entera.') },
    answer: L('Each roommate pays $300.', 'Cada compañero paga $300.'),
  },
  {
    title: L('Headphones cost $45 and a case $8. Does that fit a $60 budget?', 'Unos auriculares cuestan $45 y un estuche $8. ¿Cabe en un presupuesto de $60?'),
    start: '45 + 8',
    scene: bar([{ label: '45', size: 45 }, { label: '8', size: 8 }], undefined, { limit: { size: 60, label: L('budget $60', 'presupuesto $60') } }),
    steps: [
      {
        op: 'rewrite', do: L('Write "the total is at most 60" with ≤', 'Escribe «el total es como máximo 60» con ≤'), focus: '45 + 8', math: '45 + 8 ≤ 60',
        why: L('"At most" allows the total to equal 60 or be less, never more: that is ≤.', '«Como máximo» permite que el total sea 60 o menos, nunca más: eso es ≤.'),
        alts: [
          { do: L('Write 45 + 8 ≥ 60', 'Escribe 45 + 8 ≥ 60'), why: L('≥ means "at least": the total would have to reach 60. A budget is a ceiling, so use ≤.', '≥ significa «al menos»: el total tendría que llegar a 60. Un presupuesto es un techo, así que usa ≤.') },
          { do: L('Write 45 + 8 = 60', 'Escribe 45 + 8 = 60'), why: L('You don\'t have to spend the whole budget. "At most 60" allows less, so use ≤.', 'No hace falta gastar todo el presupuesto. «Como máximo 60» permite menos, así que usa ≤.') },
        ],
      },
      {
        op: 'evaluate', do: L('Add: 45 + 8 = 53', 'Suma: 45 + 8 = 53'), focus: '45 + 8', math: '53 ≤ 60',
        why: L('Work out the total, then compare it with the budget: 53 is less than 60.', 'Calcula el total y compáralo con el presupuesto: 53 es menor que 60.'),
        scene: bar([{ label: '45', size: 45 }, { label: '8', size: 8 }, { label: '7', size: 7, tone: 'muted', unknown: true }], { size: 53, label: '53' },
          { limit: { size: 60, label: L('budget $60', 'presupuesto $60') }, label: L('The bar is 45 + 8 = 53 long and stops before the $60 line, with 7 to spare.', 'La barra mide 45 + 8 = 53 y se detiene antes de la línea de $60, con 7 de margen.') }),
        alts: [
          { do: L('Compare 45 with 60 only', 'Compara solo 45 con 60'), why: L('The case is part of the total too. Leave out the $8 and the comparison says nothing about the real bill.', 'El estuche también forma parte del total. Sin los $8, la comparación no dice nada de la compra real.') },
          { do: L('Subtract: 45 − 8 = 37', 'Resta: 45 − 8 = 37'), why: L('You are buying both items, so their costs add up: 45 + 8 = 53, not 45 − 8.', 'Compras ambos artículos, así que sus costos se suman: 45 + 8 = 53, no 45 − 8.') },
        ],
      },
    ],
    check: { math: '45 + 8 + 7 = 60', why: L('53 is under 60, so the plan fits. The $7 left over makes up the budget exactly: 45 + 8 + 7 = 60.', '53 está por debajo de 60, así que el plan cabe. Los $7 que sobran completan el presupuesto: 45 + 8 + 7 = 60.') },
    answer: L('Yes: $53 is at most $60, with $7 to spare.', 'Sí: $53 es como máximo $60, y sobran $7.'),
  },
]
const EVERYDAY_FIGURE: Lesson['figure'] = {
  scene: { kind: 'flow', nodes: [
    { label: L('The situation', 'La situación'), value: L('Four friends split an $86 bill equally', 'Cuatro amigos dividen una cuenta de $86 a partes iguales') },
    { label: L('Name the unknown', 'Nombra la incógnita'), value: L('x = what each friend pays', 'x = lo que paga cada amigo') },
    { label: L('The same sentence in symbols', 'La misma frase en símbolos'), value: '4x = 86' },
    { label: L('Solve and answer', 'Resuelve y responde'), value: L('x = 21.5, so each pays $21.50', 'x = 21.5, así que cada uno paga $21.50') },
  ] },
  caption: L('Read it top to bottom: the story, the unknown named with a letter, the same sentence in symbols, then the answer taken back to the story.', 'Léelo de arriba abajo: la historia, la incógnita nombrada con una letra, la misma frase en símbolos y la respuesta devuelta a la historia.'),
}
const PHRASES = [
  {
    say: L('Splitting a bill', 'Dividir una cuenta'), build: '5x = 120', unknown: L('what each coworker pays', 'lo que paga cada compañero'),
    parts: [{ text: L('Five coworkers', 'Cinco compañeros'), sym: '5' }, { text: L('each pay the same share,', 'pagan cada uno la misma parte,'), sym: 'x' },
      { text: L('and together that covers', 'y entre todos eso cubre') }, { text: L('the $120 bill.', 'la cuenta de $120.'), sym: '120' }],
  },
  {
    say: L('Comparing prices', 'Comparar precios'), build: '6x = 9', unknown: L('the price of one item', 'el precio de un artículo'),
    parts: [{ text: L('A pack of 6 items,', 'Un paquete de 6 artículos,'), sym: '6' }, { text: L('each at the same price,', 'cada uno al mismo precio,'), sym: 'x' },
      { text: L('costs', 'cuesta') }, { text: L('$9.', '$9.'), sym: '9' }],
  },
  {
    say: L('Scaling a recipe', 'Escalar una receta'), build: 'x = 300 × 6/4', unknown: L('the grams of flour for 6 people', 'los gramos de harina para 6 personas'),
    parts: [{ text: L('The flour for 6 people', 'La harina para 6 personas'), sym: 'x' }, { text: L('is', 'es') },
      { text: L('the 300 g for 4 people', 'los 300 g para 4 personas'), sym: '300' }, { text: L('scaled by 6 for every 4.', 'escalados por 6 de cada 4.'), sym: '× 6/4' }],
  },
  {
    say: L('Saving up', 'Ahorrar'), build: '15x = 300', unknown: L('the hours you need to work', 'las horas que necesitas trabajar'),
    parts: [{ text: L('Earning $15 an hour', 'Ganando $15 por hora'), sym: '15' }, { text: L('for the hours you work', 'durante las horas que trabajes'), sym: 'x' },
      { text: L('should add up to', 'debe sumar') }, { text: L('$300 saved.', '$300 de ahorro.'), sym: '300' }],
  },
]

/* ---------- 1.1 Integers and the number line: positions as hops from 0, distance as a bracket ---------- */
const INTEGERS: Lesson['examples'] = [
  {
    title: L('Compare −9 and −4', 'Compara −9 y −4'),
    start: '−9 ? −4',
    scene: { kind: 'numberline', min: -10, max: 2 },
    steps: [
      {
        op: 'graph', do: L('Hop from 0 to each number', 'Salta desde 0 a cada número'), math: '0 − 9 = −9, 0 − 4 = −4',
        why: L('A minus sign sends you left of 0: −9 is 9 hops left and −4 is 4 hops left.', 'El signo menos te lleva a la izquierda del 0: −9 está 9 saltos a la izquierda y −4, 4 saltos.'),
        scene: { kind: 'numberline', min: -10, max: 2, points: [{ v: -9, label: '−9', tone: 'accent2' }, { v: -4, label: '−4', tone: 'accent2' }], hops: [{ from: 0, to: -9, label: '−9' }, { from: 0, to: -4, label: '−4' }] },
        alts: [
          { do: L('Hop 9 and 4 to the right', 'Salta 9 y 4 a la derecha'), why: L('Right of 0 are the positive numbers 9 and 4. The minus signs send both hops to the left.', 'A la derecha del 0 están los positivos 9 y 4. Los signos menos mandan ambos saltos a la izquierda.') },
          { do: L('Put −9 closer to 0 than −4', 'Pon −9 más cerca del 0 que −4'), why: L('9 is a longer walk from 0 than 4, so −9 sits farther left of 0 than −4.', '9 es un recorrido más largo desde el 0 que 4, así que −9 queda más a la izquierda del 0 que −4.') },
        ],
      },
      {
        op: 'rewrite', do: L('Read left to right: farther right is greater', 'Lee de izquierda a derecha: más a la derecha es mayor'), math: '−4 > −9',
        why: L('Values grow from left to right, and −4 sits 5 to the right of −9.', 'Los valores crecen de izquierda a derecha, y −4 está 5 a la derecha de −9.'),
        scene: { kind: 'numberline', min: -10, max: 2, points: [{ v: -9, label: '−9', tone: 'accent2' }, { v: -4, label: '−4', tone: 'accent2' }], hops: [{ from: -9, to: -4, label: '+5' }] },
        alts: [
          { do: L('Say −9 > −4, because 9 > 4', 'Di −9 > −4, porque 9 > 4'), why: L('9 > 4 compares distances from 0. As positions, −9 is farther left, so it is the smaller number.', '9 > 4 compara distancias al 0. Como posiciones, −9 está más a la izquierda, así que es el número menor.') },
          { do: L('Say −9 = −4, since both are negative', 'Di −9 = −4, ya que ambos son negativos'), why: L('Both are below 0, but they sit at different spots: −4 is 5 units to the right of −9.', 'Ambos están por debajo del 0, pero en lugares distintos: −4 está 5 unidades a la derecha de −9.') },
        ],
      },
    ],
    check: { math: '−9 + 5 = −4', why: L('From −9, a hop of 5 to the right lands on −4, so −4 is the greater number.', 'Desde −9, un salto de 5 a la derecha cae en −4, así que −4 es el número mayor.') },
    answer: L('−4 > −9', '−4 > −9'),
  },
  {
    title: L('Which is colder: −12° or −7°?', '¿Qué es más frío: −12° o −7°?'),
    start: '−12 ? −7',
    scene: { kind: 'numberline', min: -14, max: 2 },
    steps: [
      {
        op: 'graph', do: L('Place both on the line', 'Ubica ambos en la recta'), math: '−12 < −7',
        why: L('−12 sits to the left of −7, and farther left means smaller: colder, for temperatures.', '−12 está a la izquierda de −7, y más a la izquierda significa menor: más frío, en temperaturas.'),
        scene: { kind: 'numberline', min: -14, max: 2, points: [{ v: -12, label: '−12', tone: 'accent2' }, { v: -7, label: '−7', tone: 'accent2' }] },
        alts: [
          { do: L('Compare the digits: 12 > 7, so −12 > −7', 'Compara las cifras: 12 > 7, así que −12 > −7'), why: L('12 > 7 says −12 is farther from 0, not that it is greater. Farther left on the line is smaller.', '12 > 7 dice que −12 está más lejos del 0, no que sea mayor. Más a la izquierda en la recta es menor.') },
          { do: L('Place −12 to the right of −7', 'Ubica −12 a la derecha de −7'), why: L('Counting left from 0 reaches −7 first and −12 is 5 steps farther left, so −12 is colder.', 'Al contar hacia la izquierda desde 0 se llega primero a −7 y −12 está 5 pasos más a la izquierda, así que −12 es más frío.') },
        ],
      },
      {
        op: 'graph', do: L('Count the steps between them', 'Cuenta los pasos entre ellos'), math: '12 − 7 = 5',
        why: L('Both sit left of 0, so the gap is the difference of their distances from 0: 12 − 7 = 5 degrees.', 'Ambos están a la izquierda del 0, así que la separación es la diferencia de sus distancias al 0: 12 − 7 = 5 grados.'),
        scene: { kind: 'numberline', min: -14, max: 2, points: [{ v: -12, label: '−12', tone: 'accent2' }, { v: -7, label: '−7', tone: 'accent2' }], spans: [{ from: -12, to: -7, label: '5' }] },
        alts: [
          { do: L('Add the distances: 12 + 7 = 19', 'Suma las distancias: 12 + 7 = 19'), why: L('Adding distances is for numbers on opposite sides of 0. Both are below 0 here, so subtract: 12 − 7.', 'Sumar distancias sirve para números a lados opuestos del 0. Aquí ambos están bajo 0, así que resta: 12 − 7.') },
          { do: L('Give the distance as −5 degrees', 'Da la distancia como −5 grados'), why: L('Distance between two temperatures is always positive: from −12 to −7 is 5 degrees.', 'La distancia entre dos temperaturas siempre es positiva: de −12 a −7 hay 5 grados.') },
        ],
      },
    ],
    check: { math: '−12 + 5 = −7', why: L('From −12, 5 steps to the right reach −7: −7° is 5 degrees warmer.', 'Desde −12, 5 pasos a la derecha llegan a −7: −7° es 5 grados más cálido.') },
    answer: L('−12° is colder: −12 < −7, by 5 degrees.', '−12° es más frío: −12 < −7, por 5 grados.'),
  },
  {
    title: L('Balance A is −$30 and balance B is $10. Who owes, and who has more?', 'El saldo A es −$30 y el saldo B es $10. ¿Quién debe y quién tiene más?'),
    start: '−30 ? 10',
    scene: { kind: 'numberline', min: -40, max: 20, step: 10 },
    steps: [
      {
        op: 'graph', do: L('Measure A\'s distance from 0', 'Mide la distancia de A al 0'), focus: '−30', math: '|−30| = 30',
        why: L('A negative balance is money owed, and its distance from 0 is the amount: $30.', 'Un saldo negativo es dinero que se debe, y su distancia al 0 es la cantidad: $30.'),
        scene: { kind: 'numberline', min: -40, max: 20, step: 10, points: [{ v: -30, label: '−30', tone: 'accent2' }, { v: 10, label: '10', tone: 'accent2' }], spans: [{ from: -30, to: 0, label: '|−30| = 30' }] },
        alts: [
          { do: L('Write |−30| = −30', 'Escribe |−30| = −30'), why: L('Absolute value is a distance, and a distance is never negative.', 'El valor absoluto es una distancia, y una distancia nunca es negativa.') },
          { do: L('Measure the gap from −30 to 10 instead', 'Mide la separación de −30 a 10 en su lugar'), why: L('40 is the difference between A and B. What A owes is just A\'s distance from 0: |−30| = 30.', '40 es la diferencia entre A y B. Lo que debe A es solo su distancia al 0: |−30| = 30.') },
        ],
      },
      {
        op: 'rewrite', do: L('Compare the positions', 'Compara las posiciones'), math: '−30 < 10',
        why: L('−30 is left of 0 and 10 is right of it, and every negative number is less than every positive one.', '−30 está a la izquierda del 0 y 10 a la derecha, y todo número negativo es menor que cualquier positivo.'),
        scene: { kind: 'numberline', min: -40, max: 20, step: 10, points: [{ v: -30, label: '−30', tone: 'accent2' }, { v: 10, label: '10', tone: 'accent2' }], hops: [{ from: -30, to: 10, label: '+40' }] },
        alts: [
          { do: L('Say −30 > 10, because 30 > 10', 'Di −30 > 10, porque 30 > 10'), why: L('30 > 10 compares the amounts. As balances, −30 is below 0 and 10 is above it.', '30 > 10 compara las cantidades. Como saldos, −30 está bajo 0 y 10 por encima.') },
          { do: L('Find the difference as 30 − 10 = 20', 'Halla la diferencia como 30 − 10 = 20'), why: L('−30 and 10 sit on opposite sides of 0, so the gap adds their distances: 30 + 10 = 40, not 20.', '−30 y 10 están a lados opuestos del 0, así que la separación suma sus distancias: 30 + 10 = 40, no 20.') },
        ],
      },
    ],
    check: { math: '−30 + 40 = 10', why: L('From −30 it takes 30 steps to reach 0 and 10 more to reach 10: across zero, 30 + 10 = 40.', 'Desde −30 hacen falta 30 pasos hasta 0 y 10 más hasta 10: cruzando el cero, 30 + 10 = 40.') },
    answer: L('A owes $30, and −30 < 10.', 'A debe $30, y −30 < 10.'),
  },
]
const INTEGERS_FIGURE: Lesson['figure'] = {
  scene: { kind: 'numberline', min: -8, max: 8, points: [{ v: -7, label: '−7', tone: 'accent2' }, { v: -4, label: '−4' }, { v: 7, label: '7', tone: 'accent2' }],
    spans: [{ from: -7, to: 0, label: '|−7| = 7' }, { from: 0, to: 7, label: '|7| = 7' }] },
  caption: L('Numbers grow from left to right, so −4 > −7. Opposites such as −7 and 7 sit the same distance from 0: |−7| = |7| = 7.', 'Los números crecen de izquierda a derecha, así que −4 > −7. Los opuestos como −7 y 7 están a la misma distancia del 0: |−7| = |7| = 7.'),
}

/* ---------- 1.2 in the new format: the order of operations as a flow, one rule lit per step ---------- */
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
        alts: [
          { do: L('Add: 3 + 4 = 7', 'Suma: 3 + 4 = 7'), why: L('Addition waits while a multiplication is still pending: 7 × 4 would give 28.', 'La suma espera mientras quede una multiplicación: 7 × 4 daría 28.') },
          { do: L('Multiply 4 × 2 = 8 instead', 'Multiplica 4 × 2 = 8 en su lugar'), why: L('2² already became 4 in the first step, so the product is 4 × 4 = 16, not 4 × 2.', '2² ya se convirtió en 4 en el primer paso, así que el producto es 4 × 4 = 16, no 4 × 2.') },
        ],
      },
      {
        op: 'evaluate', do: L('Add: 3 + 16 = 19', 'Suma: 3 + 16 = 19'), focus: '3 + 16', parts: ['3 + 16'], math: '19',
        why: L('Only the addition is left.', 'Solo queda la suma.'),
        scene: pemdas(3, '3 + 16 = 19'),
        alts: [
          { do: L('Stop: the answer is 16', 'Detente: la respuesta es 16'), why: L('16 is only the value of 4 × 2². The 3 in front still has to be added: 3 + 16.', '16 es solo el valor de 4 × 2². Aún hay que sumar el 3 de delante: 3 + 16.') },
          { do: L('Multiply: 3 × 16 = 48', 'Multiplica: 3 × 16 = 48'), why: L('The sign between 3 and 16 is +, not ×, so add them: 3 + 16 = 19.', 'El signo entre 3 y 16 es +, no ×, así que súmalos: 3 + 16 = 19.') },
        ],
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
        alts: [
          { do: L('Add: 2 + 3 = 5', 'Suma: 2 + 3 = 5'), why: L('The multiplication is not done yet; 5 × 16 = 80 is a different calculation.', 'La multiplicación aún no está hecha; 5 × 16 = 80 es otro cálculo.') },
          { do: L('Add: 3 + 16 = 19', 'Suma: 3 + 16 = 19'), why: L('The operation between 3 and 16 is multiplication: 3 × 16 = 48, not 3 + 16.', 'La operación entre 3 y 16 es multiplicación: 3 × 16 = 48, no 3 + 16.') },
        ],
      },
      {
        op: 'evaluate', do: L('Add: 2 + 48 = 50', 'Suma: 2 + 48 = 50'), focus: '2 + 48', math: '50',
        why: L('Only the addition is left.', 'Solo queda la suma.'),
        scene: pemdas(3, '2 + 48 = 50'),
        alts: [
          { do: L('Stop: the answer is 48', 'Detente: la respuesta es 48'), why: L('48 is only the value of 3 × 4². The 2 still has to be added: 2 + 48.', '48 es solo el valor de 3 × 4². Aún hay que sumar el 2: 2 + 48.') },
          { do: L('Multiply: 2 × 48 = 96', 'Multiplica: 2 × 48 = 96'), why: L('The sign in front of 48 is +, not ×, so add: 2 + 48 = 50.', 'El signo delante de 48 es +, no ×, así que suma: 2 + 48 = 50.') },
        ],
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
        alts: [
          { do: L('Add first: 6 + 2 = 8', 'Suma primero: 6 + 2 = 8'), why: L('Left to right only applies within the same rank. Adding first gives 8 × 5 = 40, a different answer.', 'De izquierda a derecha solo vale dentro del mismo rango. Sumar primero da 8 × 5 = 40, otra respuesta.') },
          { do: L('Multiply 6 × 5 = 30 first', 'Multiplica 6 × 5 = 30 primero'), why: L('The × 5 acts only on the 2 next to it, not on the 6: work out 2 × 5 = 10 first.', 'El × 5 actúa solo sobre el 2 que tiene al lado, no sobre el 6: calcula 2 × 5 = 10 primero.') },
        ],
      },
      {
        op: 'evaluate', do: L('Add: 6 + 10 = 16', 'Suma: 6 + 10 = 16'), focus: '6 + 10', math: '16',
        why: L('Only the addition is left.', 'Solo queda la suma.'),
        scene: pemdas(3, '6 + 10 = 16'),
        alts: [
          { do: L('Stop: the answer is 10', 'Detente: la respuesta es 10'), why: L('10 is only the value of 2 × 5. The 6 still has to be added: 6 + 10.', '10 es solo el valor de 2 × 5. Aún hay que sumar el 6: 6 + 10.') },
          { do: L('Multiply: 6 × 10 = 60', 'Multiplica: 6 × 10 = 60'), why: L('The 6 is added to 10, not multiplied: 6 + 10 = 16.', 'El 6 se suma a 10, no se multiplica: 6 + 10 = 16.') },
        ],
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

/* ---------- 1.3 Variables and expressions: the expression as a machine, its values travelling through ---------- */
const PLAN: Txt[] = [L('Gigabytes g', 'Gigabytes g'), '×0.10', '+50', L('Cost in $', 'Costo en $')]
const TAXI: Txt[] = [L('Miles m', 'Millas m'), '×2', '+3', L('Fare in $', 'Tarifa en $')]
const RULE: Txt[] = [L('Input x', 'Entrada x'), '×2', '−5', L('Output', 'Salida')]
const EXPRESSIONS: Lesson['examples'] = [
  {
    title: L('A phone plan costs 50 + 0.10g. Evaluate it for g = 30', 'Un plan de teléfono cuesta 50 + 0.10g. Evalúalo para g = 30'),
    start: '50 + 0.10g',
    scene: machine(PLAN),
    steps: [
      {
        op: 'substitute', do: L('Substitute 30 for g, in parentheses', 'Sustituye g por 30, entre paréntesis'), focus: '0.10g', math: '50 + 0.10(30)',
        why: L('g is the blank slot in the rule. 0.10g means 0.10 × g, and the parentheses keep that multiplication visible.', 'g es el espacio en blanco de la regla. 0.10g significa 0.10 × g, y los paréntesis mantienen visible esa multiplicación.'),
        scene: machine(PLAN, ['30'], 0),
        alts: [
          { do: L('Write 50 + 0.1030', 'Escribe 50 + 0.1030'), why: L('Gluing 30 onto 0.10 makes a different number. 0.10g means 0.10 times g: write 0.10(30).', 'Pegar el 30 al 0.10 forma otro número. 0.10g significa 0.10 por g: escribe 0.10(30).') },
          { do: L('Write 50 + 0.10 + 30', 'Escribe 50 + 0.10 + 30'), why: L('0.10g means 0.10 times g, not 0.10 plus g: use 0.10(30).', '0.10g significa 0.10 por g, no 0.10 más g: usa 0.10(30).') },
        ],
      },
      {
        op: 'evaluate', do: L('Multiply: 0.10 × 30 = 3', 'Multiplica: 0.10 × 30 = 3'), focus: '0.10(30)', math: '50 + 3',
        why: L('Multiplication comes before addition: 30 GB at $0.10 each cost $3.', 'La multiplicación va antes que la suma: 30 GB a $0.10 cada uno cuestan $3.'),
        scene: machine(PLAN, ['30', '3'], 1),
        alts: [
          { do: L('Add first: 50 + 0.10 = 50.10', 'Suma primero: 50 + 0.10 = 50.10'), why: L('The 0.10 belongs to g: it multiplies the 30 before the 50 is added. Adding first gives 50.10 × 30 = 1503.', 'El 0.10 va con g: multiplica al 30 antes de sumar el 50. Sumar primero da 50.10 × 30 = 1503.') },
          { do: L('Multiply 0.10 × 30 = 30', 'Multiplica 0.10 × 30 = 30'), why: L('0.10 is one tenth, not 1: one tenth of 30 is 3, so 0.10 × 30 = 3.', '0.10 es una décima, no 1: una décima de 30 es 3, así que 0.10 × 30 = 3.') },
        ],
      },
      {
        op: 'evaluate', do: L('Add the constant: 50 + 3 = 53', 'Suma la constante: 50 + 3 = 53'), focus: '50 + 3', math: '53',
        why: L('The fixed $50 is charged whatever g is, so it is added last.', 'Los $50 fijos se cobran sea cual sea g, así que se suman al final.'),
        scene: machine(PLAN, ['30', '3', '53', '53'], 3),
        alts: [
          { do: L('Stop: the cost is 3', 'Detente: el costo es 3'), why: L('3 is only the per-gigabyte part. The fixed $50 is charged too: 50 + 3.', '3 es solo la parte por gigabyte. Los $50 fijos también se cobran: 50 + 3.') },
          { do: L('Multiply: 50 × 3 = 150', 'Multiplica: 50 × 3 = 150'), why: L('The base $50 is added to the $3 usage charge: 50 + 3 = 53.', 'La base de $50 se suma al cargo de $3 por uso: 50 + 3 = 53.') },
        ],
      },
    ],
    check: { math: '50 + 0.10(30) = 53', why: L('The base $50 plus 30 GB at $0.10 each ($3) comes to $53.', 'La base de $50 más 30 GB a $0.10 cada uno ($3) suma $53.') },
    answer: L('$53', '$53'),
  },
  {
    title: L('A taxi fare is 2m + 3. Find the fare for 7 miles', 'Una tarifa de taxi es 2m + 3. Halla la tarifa para 7 millas'),
    start: '2m + 3',
    scene: machine(TAXI),
    steps: [
      {
        op: 'substitute', do: L('Substitute 7 for m', 'Sustituye m por 7'), focus: '2m', math: '2(7) + 3',
        why: L('m is the number of miles. 2m means 2 × m, so 7 goes in its place, in parentheses.', 'm es el número de millas. 2m significa 2 × m, así que el 7 va en su lugar, entre paréntesis.'),
        scene: machine(TAXI, ['7'], 0),
        alts: [
          { do: L('Write 27 + 3', 'Escribe 27 + 3'), why: L('2m is 2 times m, not the digits 2 and 7 side by side: 2(7) = 14.', '2m es 2 por m, no los dígitos 2 y 7 juntos: 2(7) = 14.') },
          { do: L('Write 2 + 7 + 3', 'Escribe 2 + 7 + 3'), why: L('2m means 2 times m, not 2 plus m: use parentheses to show 2(7).', '2m significa 2 por m, no 2 más m: usa paréntesis para mostrar 2(7).') },
        ],
      },
      {
        op: 'evaluate', do: L('Multiply: 2 × 7 = 14', 'Multiplica: 2 × 7 = 14'), focus: '2(7)', math: '14 + 3',
        why: L('The per-mile part comes first: 7 miles at $2 a mile is $14.', 'Primero la parte por milla: 7 millas a $2 la milla son $14.'),
        scene: machine(TAXI, ['7', '14'], 1),
        alts: [
          { do: L('Add first: 7 + 3 = 10', 'Suma primero: 7 + 3 = 10'), why: L('2(7) is worked out before the 3 is added. Adding first gives 2 × 10 = 20.', '2(7) se calcula antes de sumar el 3. Sumar primero da 2 × 10 = 20.') },
          { do: L('Multiply the 3 by 2 too: 14 + 6', 'Multiplica también el 3 por 2: 14 + 6'), why: L('Only the 7 is inside the parentheses. The $3 fee is added once, not doubled.', 'Solo el 7 está dentro del paréntesis. La tarifa de $3 se suma una vez, no se duplica.') },
        ],
      },
      {
        op: 'evaluate', do: L('Add the flat fee: 14 + 3 = 17', 'Suma la tarifa fija: 14 + 3 = 17'), focus: '14 + 3', math: '17',
        why: L('The 3 is the constant: the pickup fee, charged once.', 'El 3 es la constante: la bajada de bandera, que se cobra una vez.'),
        scene: machine(TAXI, ['7', '14', '17', '17'], 3),
        alts: [
          { do: L('Stop: the fare is 14', 'Detente: la tarifa es 14'), why: L('14 is only the mileage part. The $3 pickup fee is charged too.', '14 es solo la parte por millas. La bajada de bandera de $3 también se cobra.') },
          { do: L('Subtract the fee: 14 − 3 = 11', 'Resta la tarifa: 14 − 3 = 11'), why: L('The pickup fee adds to the fare, because the rule has + 3: 14 + 3 = 17.', 'La bajada de bandera se suma a la tarifa, porque la regla tiene + 3: 14 + 3 = 17.') },
        ],
      },
    ],
    check: { math: '2(7) + 3 = 17', why: L('7 miles at $2 is $14, plus the $3 fee: $17.', '7 millas a $2 son $14, más la tarifa de $3: $17.') },
    answer: L('$17', '$17'),
  },
  {
    title: L('Evaluate 2x − 5 when x = 10', 'Evalúa 2x − 5 cuando x = 10'),
    start: '2x − 5',
    scene: machine(RULE),
    steps: [
      {
        op: 'substitute', do: L('Substitute 10 for x', 'Sustituye x por 10'), focus: '2x', math: '2(10) − 5',
        why: L('Replace every x with 10, in parentheses, so 2x still reads as 2 times x.', 'Reemplaza cada x por 10, entre paréntesis, para que 2x se siga leyendo como 2 por x.'),
        scene: machine(RULE, ['10'], 0),
        alts: [
          { do: L('Write 210 − 5', 'Escribe 210 − 5'), why: L('2x is 2 times x. With x = 10 that is 2(10) = 20, not 210.', '2x es 2 por x. Con x = 10 eso es 2(10) = 20, no 210.') },
          { do: L('Write 2 + 10 − 5', 'Escribe 2 + 10 − 5'), why: L('2x is 2 times x, not 2 plus x: substitute 10 as 2(10).', '2x es 2 por x, no 2 más x: sustituye 10 como 2(10).') },
        ],
      },
      {
        op: 'evaluate', do: L('Multiply: 2 × 10 = 20', 'Multiplica: 2 × 10 = 20'), focus: '2(10)', math: '20 − 5',
        why: L('Multiply before subtracting.', 'Multiplica antes de restar.'),
        scene: machine(RULE, ['10', '20'], 1),
        alts: [
          { do: L('Subtract first: 10 − 5 = 5', 'Resta primero: 10 − 5 = 5'), why: L('The rule doubles x first, then takes 5 away. Subtracting first gives 2 × 5 = 10.', 'La regla primero duplica x y luego quita 5. Restar primero da 2 × 5 = 10.') },
          { do: L('Multiply the 5 by 2 too: 20 − 10', 'Multiplica también el 5 por 2: 20 − 10'), why: L('The 2 multiplies only the 10 inside the parentheses, leaving − 5 unchanged.', 'El 2 multiplica solo al 10 dentro del paréntesis y deja el − 5 sin cambios.') },
        ],
      },
      {
        op: 'evaluate', do: L('Subtract: 20 − 5 = 15', 'Resta: 20 − 5 = 15'), focus: '20 − 5', math: '15',
        why: L('Only the subtraction is left.', 'Solo queda la resta.'),
        scene: machine(RULE, ['10', '20', '15', '15'], 3),
        alts: [
          { do: L('Add: 20 + 5 = 25', 'Suma: 20 + 5 = 25'), why: L('The rule takes 5 away: the minus sign belongs to the 5.', 'La regla quita 5: el signo menos pertenece al 5.') },
          { do: L('Divide: 20 ÷ 5 = 4', 'Divide: 20 ÷ 5 = 4'), why: L('The symbol before 5 is −, not ÷, so subtract: 20 − 5 = 15.', 'El símbolo antes del 5 es −, no ÷, así que resta: 20 − 5 = 15.') },
        ],
      },
    ],
    check: { math: '2(10) − 5 = 15', why: L('Double 10 is 20, and 20 − 5 = 15.', 'El doble de 10 es 20, y 20 − 5 = 15.') },
    answer: L('15', '15'),
  },
]
const EXPRESSIONS_FIGURE: Lesson['figure'] = {
  scene: machine(PLAN, ['20', '2', '52', '52']),
  caption: L('50 + 0.10g as a machine: put g in at the top, multiply by 0.10, then add the fixed 50. For g = 20 the cost is $52.', '50 + 0.10g como una máquina: mete g arriba, multiplica por 0.10 y suma los 50 fijos. Para g = 20 el costo es $52.'),
}

/* ---------- 1.4 Like terms and the distributive property: algebra tiles ---------- */
const LIKE_TERMS: Lesson['examples'] = [
  {
    title: L('Simplify 3(x + 4) + 2x', 'Simplifica 3(x + 4) + 2x'),
    start: '3(x + 4) + 2x',
    scene: { kind: 'tiles', groups: [{ x: 1, u: 4, label: 'x + 4' }, { x: 1, u: 4, label: 'x + 4' }, { x: 1, u: 4, label: 'x + 4' }, { x: 2, label: '2x' }] },
    steps: [
      {
        op: 'distribute', do: L('Distribute 3 to both terms', 'Distribuye el 3 a ambos términos'), focus: '3(x + 4)', math: '3x + 12 + 2x',
        why: L('3(x + 4) is three groups of x + 4: three x-tiles and three 4s. The factor multiplies every term inside.', '3(x + 4) son tres grupos de x + 4: tres fichas x y tres 4. El factor multiplica cada término de dentro.'),
        scene: { kind: 'tiles', groups: [{ x: 3, label: '3x' }, { u: 12, label: '12' }, { x: 2, label: '2x' }] },
        alts: [
          { do: L('Write 3x + 4 + 2x', 'Escribe 3x + 4 + 2x'), why: L('That multiplies only the x. Each of the three groups holds a 4 too: 3 · 4 = 12.', 'Eso multiplica solo la x. Cada uno de los tres grupos también tiene un 4: 3 · 4 = 12.') },
          { do: L('Combine 4 + 2x = 6x', 'Combina 4 + 2x = 6x'), why: L('4 is units and 2x is x-tiles: different shapes never merge. And the 4 is still inside the brackets.', '4 son unidades y 2x son fichas x: formas distintas nunca se juntan. Y el 4 sigue dentro del paréntesis.') },
        ],
      },
      {
        op: 'rewrite', do: L('Group the like terms together', 'Agrupa los términos semejantes'), focus: '12 + 2x', math: '3x + 2x + 12',
        why: L('Terms can be added in any order, so slide 2x next to 3x. Each term keeps its own sign.', 'Los términos se pueden sumar en cualquier orden, así que pon 2x junto a 3x. Cada término conserva su signo.'),
        scene: { kind: 'tiles', groups: [{ x: 3, label: '3x' }, { x: 2, label: '2x' }, { u: 12, label: '12' }] },
        alts: [
          { do: L('Combine 12 + 2x = 14x', 'Combina 12 + 2x = 14x'), why: L('12 is units and 2x is x-tiles: different kinds of term, so they stay separate.', '12 son unidades y 2x son fichas x: términos de distinto tipo, así que quedan separados.') },
          { do: L('Combine 3x + 12 = 15x', 'Combina 3x + 12 = 15x'), why: L('3x is x-tiles and 12 is unit tiles: only terms with the same variable part combine.', '3x son fichas x y 12 son fichas unidad: solo se combinan términos con la misma parte literal.') },
        ],
      },
      {
        op: 'combine', do: L('Combine like terms: 3x + 2x = 5x', 'Combina términos semejantes: 3x + 2x = 5x'), focus: '3x + 2x', math: '5x + 12',
        why: L('3x and 2x count the same kind of tile, so add the coefficients: 3 + 2 = 5.', '3x y 2x cuentan el mismo tipo de ficha, así que suma los coeficientes: 3 + 2 = 5.'),
        scene: { kind: 'tiles', groups: [{ x: 5, label: '5x' }, { u: 12, label: '12' }], result: '5x + 12' },
        alts: [
          { do: L('Multiply: 3x · 2x = 6x²', 'Multiplica: 3x · 2x = 6x²'), why: L('Like terms are added, not multiplied: three x-tiles and two more make five x-tiles.', 'Los términos semejantes se suman, no se multiplican: tres fichas x y dos más hacen cinco fichas x.') },
          { do: L('Add everything: 17x', 'Suma todo: 17x'), why: L('The 12 is a constant, not an x-term, so it cannot join 5x.', 'El 12 es una constante, no un término en x, así que no puede unirse a 5x.') },
        ],
      },
    ],
    check: { math: '3(2 + 4) + 2(2) = 5(2) + 12', why: L('Test x = 2 in both: 3 × 6 + 4 = 22 and 5 × 2 + 12 = 22. Same value, so the expressions are equal.', 'Prueba x = 2 en ambas: 3 × 6 + 4 = 22 y 5 × 2 + 12 = 22. Mismo valor, así que las expresiones son iguales.') },
    answer: L('5x + 12', '5x + 12'),
  },
  {
    title: L('Simplify 4(x + 3) + x', 'Simplifica 4(x + 3) + x'),
    start: '4(x + 3) + x',
    scene: { kind: 'tiles', groups: [...times(4, { x: 1, u: 3, label: 'x + 3' }), { x: 1, label: 'x' }] },
    steps: [
      {
        op: 'distribute', do: L('Distribute 4 to both terms', 'Distribuye el 4 a ambos términos'), focus: '4(x + 3)', math: '4x + 12 + x',
        why: L('The 4 multiplies both x and 3: four groups give four x-tiles and 4 · 3 = 12 units.', 'El 4 multiplica a x y a 3: cuatro grupos dan cuatro fichas x y 4 · 3 = 12 unidades.'),
        scene: { kind: 'tiles', groups: [{ x: 4, label: '4x' }, { u: 12, label: '12' }, { x: 1, label: 'x' }] },
        alts: [
          { do: L('Write 4x + 3 + x', 'Escribe 4x + 3 + x'), why: L('The 4 multiplies every term inside the brackets, the 3 too: 4 · 3 = 12.', 'El 4 multiplica cada término del paréntesis, también el 3: 4 · 3 = 12.') },
          { do: L('Multiply the outside x by 4 too: 4x + 12 + 4x', 'Multiplica también la x de fuera por 4: 4x + 12 + 4x'), why: L('The 4 multiplies only what is inside the parentheses. The + x outside stays 1x.', 'El 4 multiplica solo lo que está dentro del paréntesis. El + x de fuera sigue siendo 1x.') },
        ],
      },
      {
        op: 'rewrite', do: L('Group the like terms together', 'Agrupa los términos semejantes'), focus: '12 + x', math: '4x + x + 12',
        why: L('Move the lone x next to 4x; the order of added terms does not change the total.', 'Pon la x sola junto a 4x; el orden de los términos sumados no cambia el total.'),
        scene: { kind: 'tiles', groups: [{ x: 4, label: '4x' }, { x: 1, label: 'x' }, { u: 12, label: '12' }] },
        alts: [
          { do: L('Combine 12 + x = 13x', 'Combina 12 + x = 13x'), why: L('12 is a number of units and x is an x-tile: they are not like terms.', '12 es un número de unidades y x es una ficha x: no son términos semejantes.') },
          { do: L('Combine 4x + 12 = 16x', 'Combina 4x + 12 = 16x'), why: L('4x and 12 are unlike terms: keep the x-terms together and leave the constant 12 separate.', '4x y 12 no son semejantes: junta los términos en x y deja aparte la constante 12.') },
        ],
      },
      {
        op: 'combine', do: L('Combine like terms: 4x + x = 5x', 'Combina términos semejantes: 4x + x = 5x'), focus: '4x + x', math: '5x + 12',
        why: L('A lone x means 1x, so the coefficients add: 4 + 1 = 5.', 'Una x sola vale 1x, así que los coeficientes se suman: 4 + 1 = 5.'),
        scene: { kind: 'tiles', groups: [{ x: 5, label: '5x' }, { u: 12, label: '12' }], result: '5x + 12' },
        alts: [
          { do: L('Combine 4x + x = 4x', 'Combina 4x + x = 4x'), why: L('The lone x still counts: it is 1x, one more x-tile. 4 + 1 = 5.', 'La x sola también cuenta: es 1x, una ficha x más. 4 + 1 = 5.') },
          { do: L('Write 4x² + 12', 'Escribe 4x² + 12'), why: L('Adding x-tiles keeps the exponent the same: 4x + 1x = 5x. x² comes from multiplying x · x.', 'Sumar fichas x mantiene el mismo exponente: 4x + 1x = 5x. x² viene de multiplicar x · x.') },
        ],
      },
    ],
    check: { math: '4(2 + 3) + 2 = 5(2) + 12', why: L('Test x = 2: 4 × 5 + 2 = 22 and 5 × 2 + 12 = 22.', 'Prueba x = 2: 4 × 5 + 2 = 22 y 5 × 2 + 12 = 22.') },
    answer: L('5x + 12', '5x + 12'),
  },
  {
    title: L('A negative factor: simplify −2(x − 4)', 'Un factor negativo: simplifica −2(x − 4)'),
    start: '−2(x − 4)',
    scene: { kind: 'tiles', groups: [{ nx: 1, u: 4, label: '−x + 4' }, { nx: 1, u: 4, label: '−x + 4' }],
      label: L('−2(x − 4) is two groups of the opposite of x − 4: in each group the x-tile is negative (red) and the −4 has become 4 positive units.', '−2(x − 4) son dos grupos del opuesto de x − 4: en cada grupo la ficha x es negativa (roja) y el −4 se ha vuelto 4 unidades positivas.') },
    steps: [
      {
        op: 'distribute', do: L('Multiply −2 by each term', 'Multiplica −2 por cada término'), focus: '−2(x − 4)', math: '−2 · x + (−2) · (−4)',
        why: L('The factor outside multiplies every term inside, and the minus in − 4 goes with the 4: the terms are x and −4.', 'El factor de fuera multiplica cada término de dentro, y el menos de − 4 va con el 4: los términos son x y −4.'),
        scene: { kind: 'tiles', groups: [{ nx: 2, label: '−2 · x' }, { u: 8, label: '(−2) · (−4)' }] },
        alts: [
          { do: L('Multiply only the x: −2x − 4', 'Multiplica solo la x: −2x − 4'), why: L('The −2 multiplies every term inside, the −4 too.', 'El −2 multiplica cada término de dentro, también el −4.') },
          { do: L('Drop the minus: use 2(x − 4)', 'Quita el menos: usa 2(x − 4)'), why: L('The factor is −2, not 2: its minus sign multiplies into every term too.', 'El factor es −2, no 2: su signo menos también multiplica cada término.') },
        ],
      },
      {
        op: 'evaluate', do: L('Work out each product with its sign', 'Calcula cada producto con su signo'), focus: '(−2) · (−4)', math: '−2x + 8',
        why: L('−2 · x = −2x, and negative times negative is positive: (−2) · (−4) = +8.', '−2 · x = −2x, y negativo por negativo es positivo: (−2) · (−4) = +8.'),
        scene: { kind: 'tiles', groups: [{ nx: 2, label: '−2x' }, { u: 8, label: '8' }], result: '−2x + 8' },
        alts: [
          { do: L('Write −2x − 8', 'Escribe −2x − 8'), why: L('That misses the double negative: (−2) · (−4) = +8, not −8.', 'Eso olvida el doble negativo: (−2) · (−4) = +8, no −8.') },
          { do: L('Combine −2x + 8 into 6x', 'Combina −2x + 8 en 6x'), why: L('−2x is an x-term and 8 is a constant: unlike terms cannot be combined.', '−2x es un término en x y 8 es una constante: términos que no son semejantes no se pueden combinar.') },
        ],
      },
    ],
    check: { math: '−2(2 − 4) = −2(2) + 8', why: L('Test x = 2: −2 × (−2) = 4 and −4 + 8 = 4, so both forms give the same value.', 'Prueba x = 2: −2 × (−2) = 4 y −4 + 8 = 4, así que ambas formas dan el mismo valor.') },
    answer: L('−2x + 8', '−2x + 8'),
  },
]
const LIKE_TERMS_FIGURE: Lesson['figure'] = {
  scene: { kind: 'tiles', groups: times(3, { x: 1, u: 2, label: 'x + 2' }), result: '3(x + 2) = 3x + 6' },
  caption: L('Three groups of x + 2. The 3 outside multiplies every tile inside each group: 3 x-tiles and 6 units, so 3(x + 2) = 3x + 6.', 'Tres grupos de x + 2. El 3 de fuera multiplica cada ficha de cada grupo: 3 fichas x y 6 unidades, así que 3(x + 2) = 3x + 6.'),
}

/* ---------- 2.1 One-step equations: one inverse move on the balance, then the arithmetic ---------- */
const ONE_STEP: Lesson['examples'] = [
  {
    title: L('Solve x + 7 = 15', 'Resuelve x + 7 = 15'),
    start: 'x + 7 = 15',
    scene: bal(['x', '7'], ['15']),
    steps: [
      {
        op: 'both', do: L('Subtract 7 from both sides', 'Resta 7 en ambos lados'), sym: '−7', focus: '+ 7', math: 'x = 15 − 7',
        why: L('7 was added to x. Taking 7 off both pans removes it (7 − 7 = 0) and keeps the scale level.', 'A x se le sumó 7. Quitar 7 de ambos platillos lo elimina (7 − 7 = 0) y mantiene la balanza nivelada.'),
        scene: bal(['x'], ['8'], { leave: [['7'], ['7']] }),
        alts: [
          { do: L('Add 7 to both sides', 'Suma 7 en ambos lados'), why: L('That gives x + 14 = 22: the 7 doubles instead of disappearing. Undo + 7 with − 7.', 'Eso da x + 14 = 22: el 7 se duplica en vez de desaparecer. Deshaz + 7 con − 7.') },
          { do: L('Subtract 7 from the left side only', 'Resta 7 solo del lado izquierdo'), why: L('Then the sides are no longer equal and the scale tips. Do the same to both sides.', 'Entonces los lados dejan de ser iguales y la balanza se inclina. Haz lo mismo en ambos lados.') },
        ],
      },
      {
        op: 'evaluate', do: L('Work out 15 − 7 = 8', 'Calcula 15 − 7 = 8'), focus: '15 − 7', math: 'x = 8',
        why: L('The right pan held 15, and 7 came off it: 8 is left.', 'El platillo derecho tenía 15 y se le quitaron 7: quedan 8.'),
        alts: [
          { do: L('Work out 15 + 7 = 22', 'Calcula 15 + 7 = 22'), why: L('The 7 came off the right pan, so it is 15 − 7, not 15 + 7.', 'El 7 salió del platillo derecho, así que es 15 − 7, no 15 + 7.') },
          { do: L('Subtract backwards: 7 − 15 = −8', 'Resta al revés: 7 − 15 = −8'), why: L('Order matters in subtraction: 7 came off 15, so 15 − 7 = 8, not −8.', 'El orden importa al restar: se quitó 7 de 15, así que 15 − 7 = 8, no −8.') },
        ],
      },
    ],
    check: { math: '8 + 7 = 15', why: L('Put 8 back in for x: 8 + 7 = 15, the same as the right side.', 'Sustituye x por 8: 8 + 7 = 15, igual que el lado derecho.') },
    answer: L('x = 8', 'x = 8'),
  },
  {
    title: L('Solve x − 9 = 4', 'Resuelve x − 9 = 4'),
    start: 'x − 9 = 4',
    scene: bal(['x', '−9'], ['4']),
    steps: [
      {
        op: 'both', do: L('Add 9 to both sides', 'Suma 9 en ambos lados'), sym: '+9', focus: '− 9', math: 'x = 4 + 9',
        why: L('9 was subtracted from x. Adding 9 undoes it, because −9 + 9 = 0; add the same 9 on the right.', 'A x se le restó 9. Sumar 9 lo deshace, porque −9 + 9 = 0; suma el mismo 9 a la derecha.'),
        scene: bal(['x'], ['13'], { arrive: [['9'], ['9']], leave: [['−9'], []],
          label: L('9 is added to both pans. On the left, −9 and +9 make zero, so x is alone; on the right, 4 + 9 = 13.', 'Se añade 9 a ambos platillos. A la izquierda, −9 y +9 suman cero y x queda sola; a la derecha, 4 + 9 = 13.') }),
        alts: [
          { do: L('Subtract 9 from both sides', 'Resta 9 en ambos lados'), why: L('That gives x − 18 = −5: repeating the operation makes it worse. Undo − 9 with + 9.', 'Eso da x − 18 = −5: repetir la operación lo empeora. Deshaz − 9 con + 9.') },
          { do: L('Add 9 to the left side only', 'Suma 9 solo al lado izquierdo'), why: L('Then the left side grows and the right does not: the scale tips. Add 9 to both.', 'Entonces el lado izquierdo crece y el derecho no: la balanza se inclina. Suma 9 a ambos.') },
        ],
      },
      {
        op: 'evaluate', do: L('Work out 4 + 9 = 13', 'Calcula 4 + 9 = 13'), focus: '4 + 9', math: 'x = 13',
        why: L('Only the arithmetic on the right is left.', 'Solo queda la cuenta de la derecha.'),
        alts: [
          { do: L('Work out 4 − 9 = −5', 'Calcula 4 − 9 = −5'), why: L('9 was added to both sides, so the right side is 4 + 9.', 'Se sumó 9 a ambos lados, así que el lado derecho es 4 + 9.') },
          { do: L('Work out 9 − 4 = 5', 'Calcula 9 − 4 = 5'), why: L('Adding 9 to 4 gives 4 + 9 = 13, not the difference 9 − 4.', 'Sumar 9 a 4 da 4 + 9 = 13, no la diferencia 9 − 4.') },
        ],
      },
    ],
    check: { math: '13 − 9 = 4', why: L('Put 13 back in for x: 13 − 9 = 4, the same as the right side.', 'Sustituye x por 13: 13 − 9 = 4, igual que el lado derecho.') },
    answer: L('x = 13', 'x = 13'),
  },
  {
    title: L('Solve 6x = 42', 'Resuelve 6x = 42'),
    start: '6x = 42',
    scene: bal(['6x'], ['42']),
    steps: [
      {
        op: 'both', do: L('Divide both sides by 6', 'Divide ambos lados entre 6'), sym: '÷6', focus: '6x', math: 'x = 42 ÷ 6',
        why: L('6x is six equal groups of x. Sharing both pans into 6 equal groups leaves one x on the left.', '6x son seis grupos iguales de x. Repartir ambos platillos en 6 grupos iguales deja una x a la izquierda.'),
        scene: bal(['x'], ['7'], { groups: 6 }),
        alts: [
          { do: L('Subtract 6 from both sides', 'Resta 6 en ambos lados'), why: L('6x means 6 times x, not 6 plus x: 6x − 6 = 36 still has x multiplied by 6.', '6x significa 6 por x, no 6 más x: 6x − 6 = 36 sigue teniendo x multiplicada por 6.') },
          { do: L('Multiply both sides by 6', 'Multiplica ambos lados por 6'), why: L('That gives 36x = 252: repeating × makes it worse. Undo × 6 with ÷ 6.', 'Eso da 36x = 252: repetir × lo empeora. Deshaz × 6 con ÷ 6.') },
        ],
      },
      {
        op: 'evaluate', do: L('Work out 42 ÷ 6 = 7', 'Calcula 42 ÷ 6 = 7'), focus: '42 ÷ 6', math: 'x = 7',
        why: L('Each of the 6 groups on the right pan holds 7.', 'Cada uno de los 6 grupos del platillo derecho tiene 7.'),
        alts: [
          { do: L('Work out 42 − 6 = 36', 'Calcula 42 − 6 = 36'), why: L('The move was dividing by 6, so the right side is 42 ÷ 6.', 'El paso fue dividir entre 6, así que el lado derecho es 42 ÷ 6.') },
          { do: L('Work out 42 × 6 = 252', 'Calcula 42 × 6 = 252'), why: L('Both sides were divided by 6, not multiplied, so 42 ÷ 6 = 7.', 'Ambos lados se dividieron entre 6, no se multiplicaron, así que 42 ÷ 6 = 7.') },
        ],
      },
    ],
    check: { math: '6(7) = 42', why: L('Six groups of 7 make 42, the same as the right side.', 'Seis grupos de 7 hacen 42, igual que el lado derecho.') },
    answer: L('x = 7', 'x = 7'),
  },
]
const ONE_STEP_FIGURE: Lesson['figure'] = {
  scene: bal(['x', '7'], ['15']),
  caption: L('Both pans weigh the same. Lift 7 off the left pan and 7 off the right: the scale stays level, and x balances 8.', 'Ambos platillos pesan lo mismo. Quita 7 del platillo izquierdo y 7 del derecho: la balanza sigue nivelada y x equilibra 8.'),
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

/* ---------- 2.3 Variables on both sides: gather the x-blocks on one pan, then two steps ---------- */
const BOTH_SIDES: Lesson['examples'] = [
  {
    title: L('Solve 5x + 3 = 3x + 11', 'Resuelve 5x + 3 = 3x + 11'),
    start: '5x + 3 = 3x + 11',
    scene: bal(['5x', '3'], ['3x', '11']),
    steps: [
      {
        op: 'both', do: L('Subtract 3x from both sides', 'Resta 3x en ambos lados'), sym: '−3x', focus: '3x', math: '2x + 3 = 11',
        why: L('Taking the smaller x-term, 3x, off both pans leaves x on the left only, and 5x − 3x = 2x stays positive.', 'Quitar el término menor en x, 3x, de ambos platillos deja x solo a la izquierda, y 5x − 3x = 2x sigue siendo positivo.'),
        scene: bal(['2x', '3'], ['11'], { leave: [['3x'], ['3x']] }),
        alts: [
          { do: L('Add 3x to both sides', 'Suma 3x en ambos lados'), why: L('That gives 8x + 3 = 6x + 11: x is still on both sides. "Moving 3x over" means subtracting it from both.', 'Eso da 8x + 3 = 6x + 11: x sigue en ambos lados. «Pasar el 3x» significa restarlo de ambos.') },
          { do: L('Subtract 5x from both sides', 'Resta 5x en ambos lados'), why: L('Allowed, but it leaves 3 = −2x + 11, a negative x-term. Taking the smaller 3x keeps it positive.', 'Se puede, pero deja 3 = −2x + 11, un término en x negativo. Quitar el 3x menor lo mantiene positivo.') },
        ],
      },
      {
        op: 'both', do: L('Subtract 3 from both sides', 'Resta 3 en ambos lados'), sym: '−3', focus: '+ 3', math: '2x = 8',
        why: L('Now it is a familiar two-step equation: take the added 3 off both pans first.', 'Ahora es una ecuación conocida de dos pasos: quita primero el 3 sumado de ambos platillos.'),
        scene: bal(['2x'], ['8'], { leave: [['3'], ['3']] }),
        alts: [
          { do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), why: L('Allowed, but it splits the 3 too: x + 3/2 = 11/2. Take the 3 off first.', 'Se puede, pero también parte el 3: x + 3/2 = 11/2. Quita primero el 3.') },
          { do: L('Add 3 to both sides', 'Suma 3 en ambos lados'), why: L('That gives 2x + 6 = 14: the 3 grows. Undo + 3 with − 3.', 'Eso da 2x + 6 = 14: el 3 crece. Deshaz + 3 con − 3.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), sym: '÷2', focus: '2x', math: 'x = 4',
        why: L('2x is two equal groups of x: sharing both pans into 2 leaves one x balancing 4.', '2x son dos grupos iguales de x: repartir ambos platillos en 2 deja una x equilibrando 4.'),
        scene: bal(['x'], ['4'], { groups: 2 }),
        alts: [
          { do: L('Subtract 2 from both sides', 'Resta 2 en ambos lados'), why: L('2x is 2 times x: dividing undoes it, not subtracting.', '2x es 2 por x: lo deshace dividir, no restar.') },
          { do: L('Multiply both sides by 2', 'Multiplica ambos lados por 2'), why: L('That gives 4x = 16, moving further from x on its own. Undo × 2 with ÷ 2.', 'Eso da 4x = 16, alejándote de x sola. Deshaz × 2 con ÷ 2.') },
        ],
      },
    ],
    check: { math: '5(4) + 3 = 3(4) + 11', why: L('Both sides come to 23: 5 × 4 + 3 = 23 and 3 × 4 + 11 = 23.', 'Ambos lados dan 23: 5 × 4 + 3 = 23 y 3 × 4 + 11 = 23.') },
    answer: L('x = 4', 'x = 4'),
  },
  {
    title: L('Solve 7x + 2 = 4x + 14', 'Resuelve 7x + 2 = 4x + 14'),
    start: '7x + 2 = 4x + 14',
    scene: bal(['7x', '2'], ['4x', '14']),
    steps: [
      {
        op: 'both', do: L('Subtract 4x from both sides', 'Resta 4x en ambos lados'), sym: '−4x', focus: '4x', math: '3x + 2 = 14',
        why: L('4x leaves the right pan, and the left keeps 7x − 4x = 3x.', '4x sale del platillo derecho, y a la izquierda quedan 7x − 4x = 3x.'),
        scene: bal(['3x', '2'], ['14'], { leave: [['4x'], ['4x']] }),
        alts: [
          { do: L('Subtract 4x from the right side only', 'Resta 4x solo del lado derecho'), why: L('Then the pans no longer balance. Take 4x off the left pan too.', 'Entonces los platillos ya no se equilibran. Quita 4x también del izquierdo.') },
          { do: L('Subtract 2 from both sides', 'Resta 2 en ambos lados'), why: L('Allowed, but x is still on both sides afterwards. Gather the x-terms first.', 'Se puede, pero x sigue en ambos lados después. Reúne primero los términos en x.') },
        ],
      },
      {
        op: 'both', do: L('Subtract 2 from both sides', 'Resta 2 en ambos lados'), sym: '−2', focus: '+ 2', math: '3x = 12',
        why: L('Now it is the familiar two-step shape: remove the added 2 first.', 'Ahora tiene la forma conocida de dos pasos: quita primero el 2 sumado.'),
        scene: bal(['3x'], ['12'], { leave: [['2'], ['2']] }),
        alts: [
          { do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), why: L('Allowed, but it gives x + 2/3 = 14/3: fractions. Take the 2 off first.', 'Se puede, pero da x + 2/3 = 14/3: fracciones. Quita primero el 2.') },
          { do: L('Add 2 to both sides', 'Suma 2 en ambos lados'), why: L('That gives 3x + 4 = 16: the constant grows instead of clearing. Undo + 2 with − 2.', 'Eso da 3x + 4 = 16: la constante crece en vez de despejarse. Deshaz + 2 con − 2.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), sym: '÷3', focus: '3x', math: 'x = 4',
        why: L('Sharing both pans into 3 equal groups leaves one x, alone.', 'Repartir ambos platillos en 3 grupos iguales deja una x, sola.'),
        scene: bal(['x'], ['4'], { groups: 3 }),
        alts: [
          { do: L('Subtract 3 from both sides', 'Resta 3 en ambos lados'), why: L('3x is 3 times x: undo it by dividing by 3.', '3x es 3 por x: se deshace dividiendo entre 3.') },
          { do: L('Multiply both sides by 3', 'Multiplica ambos lados por 3'), why: L('That gives 9x = 36 instead of isolating x. Undo × 3 with ÷ 3.', 'Eso da 9x = 36 en vez de aislar x. Deshaz × 3 con ÷ 3.') },
        ],
      },
    ],
    check: { math: '7(4) + 2 = 4(4) + 14', why: L('Both sides come to 30: 28 + 2 = 30 and 16 + 14 = 30.', 'Ambos lados dan 30: 28 + 2 = 30 y 16 + 14 = 30.') },
    answer: L('x = 4', 'x = 4'),
  },
  {
    title: L('Solve 3(x + 2) = 21', 'Resuelve 3(x + 2) = 21'),
    start: '3(x + 2) = 21',
    scene: bal(['x + 2', 'x + 2', 'x + 2'], ['21'], { label: L('Balance scale. Left pan: three packages, each x + 2. Right pan: 21. The beam is level.', 'Balanza. Platillo izquierdo: tres paquetes, cada uno x + 2. Platillo derecho: 21. La balanza está nivelada.') }),
    steps: [
      {
        op: 'distribute', do: L('Distribute the 3', 'Distribuye el 3'), focus: '3(x + 2)', math: '3x + 6 = 21',
        why: L('Every term inside gets the factor: 3 · x + 3 · 2. Here 21 also divides by 3, so dividing first would work too.', 'Cada término de dentro recibe el factor: 3 · x + 3 · 2. Aquí 21 también es divisible entre 3, así que dividir primero también funcionaría.'),
        scene: bal(['3x', '6'], ['21'], { label: L('The three packages are opened: three x-blocks and three 2s, which weigh 6 together. The beam stays level.', 'Se abren los tres paquetes: tres bloques x y tres 2, que juntos pesan 6. La balanza sigue nivelada.') }),
        alts: [
          { do: L('Write 3x + 2 = 21', 'Escribe 3x + 2 = 21'), why: L('The 3 multiplies every term in the brackets, the 2 too: 3 · 2 = 6.', 'El 3 multiplica cada término del paréntesis, también el 2: 3 · 2 = 6.') },
          { do: L('Subtract 2 from both sides', 'Resta 2 en ambos lados'), why: L('The 2 is inside the brackets, tripled along with x, so there are three 2s on the left, not one.', 'El 2 está dentro del paréntesis, triplicado junto con x, así que a la izquierda hay tres 2, no uno.') },
        ],
      },
      {
        op: 'both', do: L('Subtract 6 from both sides', 'Resta 6 en ambos lados'), sym: '−6', focus: '+ 6', math: '3x = 15',
        why: L('Finish as a two-step equation: take the 6 off both pans.', 'Termina como una ecuación de dos pasos: quita el 6 de ambos platillos.'),
        scene: bal(['3x'], ['15'], { leave: [['6'], ['6']] }),
        alts: [
          { do: L('Subtract 6 from the left side only', 'Resta 6 solo del lado izquierdo'), why: L('Then the scale tips. Take 6 off the right pan as well: 21 − 6 = 15.', 'Entonces la balanza se inclina. Quita 6 también del platillo derecho: 21 − 6 = 15.') },
          { do: L('Add 6 to both sides', 'Suma 6 en ambos lados'), why: L('That gives 3x + 12 = 27: the 6 doubles instead of clearing. Undo + 6 with − 6.', 'Eso da 3x + 12 = 27: el 6 se duplica en vez de desaparecer. Deshaz + 6 con − 6.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), sym: '÷3', focus: '3x', math: 'x = 5',
        why: L('Three equal groups of x balance 15, so one x balances 5.', 'Tres grupos iguales de x equilibran 15, así que una x equilibra 5.'),
        scene: bal(['x'], ['5'], { groups: 3 }),
        alts: [
          { do: L('Multiply both sides by 3', 'Multiplica ambos lados por 3'), why: L('That gives 9x = 45. Undo × 3 with ÷ 3.', 'Eso da 9x = 45. Deshaz × 3 con ÷ 3.') },
          { do: L('Subtract 3 from both sides', 'Resta 3 en ambos lados'), why: L('3x means 3 times x, not 3 plus x: subtracting 3 leaves 3x − 3 = 12.', '3x significa 3 por x, no 3 más x: restar 3 deja 3x − 3 = 12.') },
        ],
      },
    ],
    check: { math: '3(5 + 2) = 21', why: L('5 + 2 = 7 and 3 × 7 = 21, the same as the right side.', '5 + 2 = 7 y 3 × 7 = 21, igual que el lado derecho.') },
    answer: L('x = 5', 'x = 5'),
  },
]
const BOTH_SIDES_FIGURE: Lesson['figure'] = {
  scene: bal(['5x', '3'], ['3x', '11']),
  caption: L('x-blocks sit on both pans. Take 3x off each pan first, so x is on one side only; then it is a two-step equation, 2x + 3 = 11.', 'Hay bloques x en ambos platillos. Quita primero 3x de cada platillo para que x quede en un solo lado; luego es una ecuación de dos pasos, 2x + 3 = 11.'),
}

/* ---------- 2.4 Equations from word problems: the story as a bar, the equation read from it ---------- */
const WORD_PROBLEMS: Lesson['examples'] = [
  {
    title: L('Twice a number plus 5 is 21. Find the number', 'El doble de un número más 5 es 21. Halla el número'),
    start: '2 × ? + 5 = 21',
    scene: bar([SHARE('?', 8), SHARE('?', 8), { label: '5', size: 5 }], { size: 21, label: '21' }),
    steps: [
      {
        op: 'rewrite', do: L('Name the number x: twice it is 2x', 'Llama x al número: su doble es 2x'), focus: '2 × ?', math: '2x + 5 = 21',
        why: L('Name the unknown first. "Twice a number" is 2 times x, written 2x; "is" becomes =.', 'Nombra primero la incógnita. «El doble de un número» es 2 por x, y se escribe 2x; «es» se convierte en =.'),
        scene: bar([SHARE('x', 8), SHARE('x', 8), { label: '5', size: 5 }], { size: 21, label: '21' }),
        alts: [
          { do: L('Write 2 + x + 5 = 21', 'Escribe 2 + x + 5 = 21'), why: L('"Twice a number" is 2 times it, not 2 plus it.', '«El doble de un número» es 2 por el número, no 2 más el número.') },
          { do: L('Write 2(x + 5) = 21', 'Escribe 2(x + 5) = 21'), why: L('That doubles the 5 as well. The sentence doubles the number, then adds 5.', 'Eso también duplica el 5. La frase duplica el número y luego suma 5.') },
        ],
      },
      {
        op: 'both', do: L('Subtract 5 from both sides', 'Resta 5 en ambos lados'), sym: '−5', focus: '+ 5', math: '2x = 16',
        why: L('Take the 5 off the bar and off the total: the two x parts make 21 − 5 = 16.', 'Quita el 5 de la barra y del total: las dos partes x hacen 21 − 5 = 16.'),
        scene: bar([SHARE('x', 8), SHARE('x', 8)], { size: 16, label: '16' }),
        alts: [
          { do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), why: L('Allowed, but it halves the 5 too: x + 5/2 = 21/2. Take the 5 off first.', 'Se puede, pero también parte el 5: x + 5/2 = 21/2. Quita primero el 5.') },
          { do: L('Add 5 to both sides', 'Suma 5 en ambos lados'), why: L('That gives 2x + 10 = 26. Undo + 5 with − 5.', 'Eso da 2x + 10 = 26. Deshaz + 5 con − 5.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 2', 'Divide ambos lados entre 2'), sym: '÷2', focus: '2x', math: 'x = 8',
        why: L('Two equal parts make 16, so one part is 8.', 'Dos partes iguales hacen 16, así que una parte es 8.'),
        scene: bar([{ label: '8', size: 8 }, { label: '8', size: 8 }], { size: 16, label: '16' }),
        alts: [
          { do: L('Subtract 2 from both sides', 'Resta 2 en ambos lados'), why: L('2x is 2 times x: dividing undoes it, not subtracting.', '2x es 2 por x: lo deshace dividir, no restar.') },
          { do: L('Multiply both sides by 2', 'Multiplica ambos lados por 2'), why: L('That gives 4x = 32 instead of one x. Undo × 2 with ÷ 2.', 'Eso da 4x = 32 en vez de una x. Deshaz × 2 con ÷ 2.') },
        ],
      },
    ],
    check: { math: '2(8) + 5 = 21', why: L('Back in the sentence: twice 8 is 16, and 16 plus 5 is 21.', 'De vuelta en la frase: el doble de 8 es 16, y 16 más 5 es 21.') },
    answer: L('The number is 8.', 'El número es 8.'),
  },
  {
    title: L('You have $45 saved and add $15 a week. How many weeks to reach $180?', 'Tienes $45 ahorrados y añades $15 por semana. ¿Cuántas semanas para llegar a $180?'),
    start: '45 + 15 × ? = 180',
    scene: bar([{ label: '45', size: 45 }, SHARE('15 × ?', 135)], { size: 180, label: '$180' }),
    steps: [
      {
        op: 'rewrite', do: L('Name the weeks w: $15 a week for w weeks is 15w', 'Llama w a las semanas: $15 por semana durante w semanas son 15w'), focus: '15 × ?', math: '45 + 15w = 180',
        why: L('The unknown is the number of weeks. The start amount plus the weekly additions reaches the goal.', 'La incógnita es el número de semanas. La cantidad inicial más los aportes semanales alcanza la meta.'),
        scene: bar([{ label: '45', size: 45 }, SHARE('15w', 135)], { size: 180, label: '$180' }),
        alts: [
          { do: L('Let w = the $180 goal', 'Sea w = la meta de $180'), why: L('$180 is given. The unknown is how many weeks it takes.', 'Los $180 son un dato. La incógnita es cuántas semanas tarda.') },
          { do: L('Write 15 + 45w = 180', 'Escribe 15 + 45w = 180'), why: L('The $15 is added every week, so it multiplies w; the $45 is there once, from the start.', 'Los $15 se añaden cada semana, así que multiplican a w; los $45 están una vez, desde el principio.') },
        ],
      },
      {
        op: 'both', do: L('Subtract 45 from both sides', 'Resta 45 en ambos lados'), sym: '−45', focus: '45', math: '15w = 135',
        why: L('Take the head start off the bar and off the goal: 180 − 45 = 135 still has to be saved.', 'Quita la ventaja inicial de la barra y de la meta: aún hay que ahorrar 180 − 45 = 135.'),
        scene: bar([SHARE('15w', 135)], { size: 135, label: '135' }),
        alts: [
          { do: L('Divide both sides by 15', 'Divide ambos lados entre 15'), why: L('Allowed, but it divides the 45 too: 3 + w = 12. Take the head start off first and the steps stay simple.', 'Se puede, pero también divide el 45: 3 + w = 12. Quita primero la ventaja inicial y los pasos siguen sencillos.') },
          { do: L('Add 45 to both sides', 'Suma 45 en ambos lados'), why: L('The $45 is already saved toward the $180 goal: adding gives 90 + 15w = 225 instead of removing it.', 'Los $45 ya están ahorrados hacia la meta de $180: sumar da 90 + 15w = 225 en vez de quitarlos.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 15', 'Divide ambos lados entre 15'), sym: '÷15', focus: '15w', math: 'w = 9',
        why: L('Cut 135 into blocks of 15: one block per week.', 'Corta 135 en bloques de 15: un bloque por semana.'),
        scene: bar(times(9, { label: '15', size: 15, tone: 'accent' }), { size: 135, label: '135' },
          { label: L('The 135 is cut into 9 blocks of 15, one for each week.', 'Los 135 se cortan en 9 bloques de 15, uno por semana.') }),
        alts: [
          { do: L('Subtract 15 from both sides', 'Resta 15 en ambos lados'), why: L('15w is 15 times w. Subtracting 15 removes only one week\'s saving.', '15w es 15 por w. Restar 15 quita solo el ahorro de una semana.') },
          { do: L('Divide 180 by 15 without subtracting 45', 'Divide 180 entre 15 sin restar 45'), why: L('That gives 12 weeks, ignoring the $45 already saved: only $135 remains to save.', 'Eso da 12 semanas, ignorando los $45 ya ahorrados: solo faltan $135 por ahorrar.') },
        ],
      },
    ],
    check: { math: '45 + 15(9) = 180', why: L('9 weeks at $15 is $135, and 45 + 135 = 180: the goal.', '9 semanas a $15 son $135, y 45 + 135 = 180: la meta.') },
    answer: L('It takes 9 weeks.', 'Se tarda 9 semanas.'),
  },
  {
    title: L('Ana is twice as old as Ben. Together they are 36. How old is each?', 'Ana tiene el doble de edad que Ben. Juntos suman 36. ¿Qué edad tiene cada uno?'),
    start: 'B + A = 36',
    scene: bar([SHARE('B', 12), SHARE('A', 24)], { size: 36, label: '36' },
      { label: L('Bar model. Ben\'s age B and Ana\'s age A together make 36; Ana\'s part is twice as long as Ben\'s.', 'Modelo de barras. La edad de Ben, B, y la de Ana, A, juntas hacen 36; la parte de Ana es el doble de larga que la de Ben.') }),
    steps: [
      {
        op: 'substitute', do: L('Write both ages with one letter: Ben = x, Ana = 2x', 'Escribe ambas edades con una letra: Ben = x, Ana = 2x'), focus: 'B + A', math: 'x + 2x = 36',
        why: L('Ana\'s age is tied to Ben\'s, so one letter is enough: Ben is x and Ana, twice as old, is 2x. "Together" means add.', 'La edad de Ana depende de la de Ben, así que basta una letra: Ben es x y Ana, con el doble, es 2x. «Juntos» significa sumar.'),
        scene: bar([SHARE('x', 12), SHARE('2x', 24)], { size: 36, label: '36' }),
        alts: [
          { do: L('Let Ana = x and Ben = 2x', 'Sea Ana = x y Ben = 2x'), why: L('Ana is the older one: she is twice Ben\'s age, so Ana = 2x and Ben = x.', 'Ana es la mayor: tiene el doble de la edad de Ben, así que Ana = 2x y Ben = x.') },
          { do: L('Keep two letters: B + A = 36', 'Deja dos letras: B + A = 36'), why: L('One equation cannot pin down two free unknowns. Write Ana\'s age using Ben\'s letter.', 'Una ecuación no basta para dos incógnitas libres. Escribe la edad de Ana con la letra de Ben.') },
        ],
      },
      {
        op: 'combine', do: L('Combine like terms: x + 2x = 3x', 'Combina términos semejantes: x + 2x = 3x'), focus: 'x + 2x', math: '3x = 36',
        why: L('A lone x is 1x, so 1 + 2 = 3: together they are three of Ben\'s ages.', 'Una x sola es 1x, así que 1 + 2 = 3: juntos son tres veces la edad de Ben.'),
        scene: bar(times(3, SHARE('x', 12)), { size: 36, label: '36' }),
        alts: [
          { do: L('Combine x + 2x = 2x²', 'Combina x + 2x = 2x²'), why: L('Like terms are added, not multiplied: 1x + 2x = 3x.', 'Los términos semejantes se suman, no se multiplican: 1x + 2x = 3x.') },
          { do: L('Combine x + 2x = 2x', 'Combina x + 2x = 2x'), why: L('The lone x is 1x, not 0x: adding the coefficients gives 1 + 2 = 3, so 3x.', 'La x sola es 1x, no 0x: sumar los coeficientes da 1 + 2 = 3, así que es 3x.') },
        ],
      },
      {
        op: 'both', do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), sym: '÷3', focus: '3x', math: 'x = 12',
        why: L('Three equal parts make 36, so one part, Ben\'s age, is 12.', 'Tres partes iguales hacen 36, así que una parte, la edad de Ben, es 12.'),
        scene: bar(times(3, { label: '12', size: 12 }), { size: 36, label: '36' }),
        alts: [
          { do: L('Stop: Ana is 12', 'Detente: Ana tiene 12'), why: L('x is Ben\'s age. Ana\'s is 2x = 24, so answer for both people.', 'x es la edad de Ben. La de Ana es 2x = 24, así que responde por ambos.') },
          { do: L('Subtract 3 from both sides', 'Resta 3 en ambos lados'), why: L('3x is 3 times x: dividing both sides by 3 finds one x, while subtracting leaves 3x − 3 = 33.', '3x es 3 por x: dividir ambos lados entre 3 halla una x, mientras que restar deja 3x − 3 = 33.') },
        ],
      },
    ],
    check: { math: '12 + 2(12) = 36', why: L('Ben 12 and Ana 24: 24 is twice 12, and 12 + 24 = 36.', 'Ben 12 y Ana 24: 24 es el doble de 12, y 12 + 24 = 36.') },
    answer: L('Ben is 12 and Ana is 24.', 'Ben tiene 12 y Ana 24.'),
  },
]
const WORD_PROBLEMS_FIGURE: Lesson['figure'] = {
  scene: bar([SHARE('x', 8), SHARE('x', 8), { label: '5', size: 5 }], { size: 21, label: '21' }),
  caption: L('Read the bar as the sentence: two equal parts x (twice a number) plus 5 make the whole 21, so 2x + 5 = 21. Take the 5 off and each x is half of 16: 8.', 'Lee la barra como la frase: dos partes iguales x (el doble de un número) más 5 hacen el total 21, así que 2x + 5 = 21. Quita el 5 y cada x es la mitad de 16: 8.'),
}

export const U0_2: Record<string, Part1Lesson> = {
  '0.1': {
    examples: EVERYDAY, figure: EVERYDAY_FIGURE,
    interactive: {
      kind: 'translate',
      goal: L('Turn four everyday sentences into equations. First say what x stands for, then tap each phrase that carries a number or the unknown: its symbol drops into the equation.', 'Convierte cuatro frases cotidianas en ecuaciones. Primero di qué representa x y luego toca cada frase que lleva un número o la incógnita: su símbolo cae en la ecuación.'),
      hint: L('x is always the amount you don\'t know yet. A number the sentence already gives you is never x.', 'x es siempre la cantidad que aún no conoces. Un número que la frase ya te da nunca es x.'),
      params: { scenes: PHRASES },
    },
  },
  '1.1': {
    examples: INTEGERS, figure: INTEGERS_FIGURE,
    interactive: {
      kind: 'numberline',
      goal: L('Start at 0 and hop along the line: to the point 4 from zero on the negative side, then to the point 6 from zero on the positive side, then to its opposite. Each hop is written down as you make it.', 'Empieza en 0 y salta por la recta: al punto que está a 4 del cero en el lado negativo, luego al que está a 6 del cero en el lado positivo y después a su opuesto. Cada salto se anota al hacerlo.'),
      hint: L('Distance from zero ignores the sign; the side tells you the direction. When a hop crosses zero, add the two distances: from −4 to 6 is 4 + 6 = 10.', 'La distancia al cero ignora el signo; el lado te dice la dirección. Si un salto cruza el cero, suma ambas distancias: de −4 a 6 hay 4 + 6 = 10.'),
      params: { mode: 'place', min: -10, max: 10, targets: [-4, 6, -6], distance: true },
    },
  },
  '1.2': {
    examples: ORDER, figure: ORDER_FIGURE,
    interactive: {
      kind: 'steps',
      goal: L('Evaluate 3 + 4 × 2² one step at a time: tap the part of the line to work out first. It turns into its value and the next line drops in, so you can see why the order matters.', 'Evalúa 3 + 4 × 2² paso a paso: toca la parte de la línea que se calcula primero. Se convierte en su valor y aparece la línea siguiente, para que veas por qué importa el orden.'),
      hint: L('Precise language helps: say "evaluate the exponent", not "do the little number". Exponents and multiplication come before addition.', 'El lenguaje preciso ayuda: di «evalúa el exponente», no «haz el numerito». Exponentes y multiplicación van antes que la suma.'),
      params: { example: ORDER[0] },
    },
  },
  '1.3': {
    examples: EXPRESSIONS, figure: EXPRESSIONS_FIGURE,
    interactive: {
      kind: 'machine',
      goal: L('A mystery machine turns each input into an output. Choose an input, type what you think will come out, then run it. After three right predictions, build the machine from the cards, in order, and test it.', 'Una máquina misteriosa convierte cada entrada en una salida. Elige una entrada, escribe qué crees que saldrá y pruébala. Tras tres predicciones correctas, arma la máquina con las tarjetas, en orden, y pruébala.'),
      hint: L('Compare the outputs of two inputs that differ by 1: the jump is what the machine multiplies by. Then look at what is added on.', 'Compara las salidas de dos entradas que se diferencian en 1: el salto es el número por el que multiplica la máquina. Luego mira qué se suma.'),
      params: { mode: 'discover', ops: [['×', 3], ['+', 2]], cards: [['×', 2], ['+', 3], ['−', 2]] },
    },
  },
  '1.4': {
    examples: LIKE_TERMS, figure: LIKE_TERMS_FIGURE,
    interactive: {
      kind: 'tiles',
      goal: L('Build 3(x + 4) + 2x with algebra tiles: make one group of x + 4 from the tray and make 3 copies of it. Then 2 more x-tiles arrive: sort every tile, x-tiles together and units together, to read the simplified form.', 'Construye 3(x + 4) + 2x con fichas algebraicas: forma un grupo de x + 4 con la bandeja y haz 3 copias. Luego llegan 2 fichas x más: ordena todas las fichas, las x juntas y las unidades juntas, para leer la forma simplificada.'),
      hint: L('The 3 multiplies every tile in the brackets: 3 copies of x + 4 make 3x + 12. The extra 2x are like terms with the 3x, so they join the same pile; the 12 stays on its own.', 'El 3 multiplica cada ficha del paréntesis: 3 copias de x + 4 forman 3x + 12. Las 2x extra son términos semejantes con las 3x, así que van al mismo montón; el 12 queda aparte.'),
      params: { mode: 'build', k: 3, x: 1, u: 4, extra: { x: 2 } },
    },
  },
  '2.1': {
    examples: ONE_STEP, figure: ONE_STEP_FIGURE,
    interactive: {
      kind: 'balance',
      goal: L('Free x in x − 3 = 10 on the balance. Whatever you do to one pan, do to the other, then check your answer in the original equation.', 'Libera x en x − 3 = 10 en la balanza. Lo que hagas en un platillo, hazlo en el otro, y luego comprueba tu respuesta en la ecuación original.'),
      hint: L('The −3 is a negative weight, so it can\'t be lifted off. Add +3 to both pans from the tray: −3 and +3 make zero.', 'El −3 es un peso negativo, así que no se puede levantar. Añade +3 a ambos platillos desde la bandeja: −3 y +3 suman cero.'),
      params: { left: ['x', '−3'], right: ['10'] },
    },
  },
  '2.2': {
    examples: TWO_STEP, figure: TWO_STEP_FIGURE,
    interactive: {
      kind: 'balance', goal: L('Isolate x in 3x + 5 = 20 using two inverse steps.', 'Aísla x en 3x + 5 = 20 con dos pasos inversos.'),
      hint: L('First remove the +5, then split into 3 groups.', 'Primero quita el +5, luego divide en 3 grupos.'), params: { left: ['3x', '5'], right: ['20'] },
    },
  },
  '2.3': {
    examples: BOTH_SIDES, figure: BOTH_SIDES_FIGURE,
    interactive: {
      kind: 'balance',
      goal: L('Solve 5x + 3 = 3x + 11 on the balance: take x-blocks off both pans so that x is on one side only, then finish it as a two-step equation and check.', 'Resuelve 5x + 3 = 3x + 11 en la balanza: quita bloques x de ambos platillos para que x quede en un solo lado, termina como una ecuación de dos pasos y comprueba.'),
      hint: L('Take 3x off both pans first: 5x − 3x leaves 2x on the left and no x on the right. Then remove the 3 and split into 2 groups.', 'Quita primero 3x de ambos platillos: 5x − 3x deja 2x a la izquierda y ninguna x a la derecha. Luego quita el 3 y reparte en 2 grupos.'),
      params: { left: ['5x', '3'], right: ['3x', '11'] },
    },
  },
  '2.4': {
    examples: WORD_PROBLEMS, figure: WORD_PROBLEMS_FIGURE,
    interactive: {
      kind: 'budget',
      goal: L('A plumber charges a $30 call-out fee plus $25 an hour, and the bill is $130. Use the bar to solve 30 + 25x = 130 for x, the hours worked.', 'Un plomero cobra $30 por la visita más $25 por hora, y la factura es de $130. Usa la barra para resolver 30 + 25x = 130 y hallar x, las horas trabajadas.'),
      hint: L('Take the fixed $30 off the bar and the total first; then cut what is left into $25 blocks.', 'Quita primero los $30 fijos de la barra y del total; luego corta lo que queda en bloques de $25.'),
      params: { mode: 'equation', fixed: 30, per: 25, total: 130 },
    },
  },
}
