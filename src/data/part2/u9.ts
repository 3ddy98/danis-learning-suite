// Unit 9: lessons 9.x. Spec: docs/NEXT-COURSE-PLAN.md section 5; format: docs/AUTHORING.md.
import { L, type Question, type Unit } from '../../types'
import type { Rand } from '../../assessmentLogic'
import { quiz } from './kit'
import { int, nonZero, n, par, make } from '../practiceKit'

export const U9: Unit = {
  id: 'u9',
  title: L('Exponents, Radicals & Exponential Functions', 'Exponentes, radicales y funciones exponenciales'),
  summary: L('Zero and negative exponents, scientific notation, radicals, exponential growth and decay, and geometric sequences.', 'Exponentes cero y negativos, notación científica, radicales, crecimiento y decaimiento exponencial, y sucesiones geométricas.'),
  lessons: [
    {
      id: '9.1', unitId: 'u9', skill: 'zero-negative-exponents', minutes: 14,
      title: L('Zero & Negative Exponents, Scientific Notation', 'Exponentes cero y negativos; notación científica'),
      objective: L('Use x⁰ = 1 and x⁻ⁿ = 1/xⁿ, and write very large and very small numbers in scientific notation.', 'Usar x⁰ = 1 y x⁻ⁿ = 1/xⁿ, y escribir números muy grandes y muy pequeños en notación científica.'),
      teach: [
        L('Follow the pattern down: 2³ = 8, 2² = 4, 2¹ = 2. Each time the exponent drops by 1, the value halves, so the pattern carries on: 2⁰ = 1, 2⁻¹ = 1/2 and 2⁻² = 1/4. The same happens with any nonzero base, so 10⁰ = 1 too. A negative exponent means "one over", not a negative number: x⁻ⁿ = 1/xⁿ. The exponent rules still work: x⁵ · x⁻² = x³, because 5 + (−2) = 3.',
          'Sigue el patrón hacia abajo: 2³ = 8, 2² = 4, 2¹ = 2. Cada vez que el exponente baja 1, el valor se reduce a la mitad, así que el patrón continúa: 2⁰ = 1, 2⁻¹ = 1/2 y 2⁻² = 1/4. Lo mismo ocurre con cualquier base distinta de cero, así que también 10⁰ = 1. Un exponente negativo significa «uno entre», no un número negativo: x⁻ⁿ = 1/xⁿ. Las reglas de los exponentes siguen valiendo: x⁵ · x⁻² = x³, porque 5 + (−2) = 3.'),
        L('Scientific notation writes a number as a × 10ⁿ, with 1 ≤ a < 10. Large numbers get positive powers: 4,500,000 is 4.5 × 10⁶. Small numbers get negative powers: 0.00072 = 7.2 × 10⁻⁴, because the decimal point moves 4 places to the right to reach 7.2. To multiply, multiply the front numbers and add the powers: (3 × 10⁴)(2 × 10⁵) = 6 × 10⁹. This is how science writes scale: the Earth is about 1.5 × 10⁸ km from the Sun, and a typical cell is about 1 × 10⁻⁵ m across.',
          'La notación científica escribe un número como a × 10ⁿ, con 1 ≤ a < 10. Los números grandes llevan potencias positivas: 4,500,000 es 4.5 × 10⁶. Los pequeños llevan potencias negativas: 0.00072 = 7.2 × 10⁻⁴, porque el punto decimal se mueve 4 lugares a la derecha hasta llegar a 7.2. Para multiplicar, multiplica los números de delante y suma las potencias: (3 × 10⁴)(2 × 10⁵) = 6 × 10⁹. Así se expresan las escalas en ciencia: la Tierra está a unos 1.5 × 10⁸ km del Sol, y una célula típica mide alrededor de 1 × 10⁻⁵ m.'),
      ],
      callout: L('5⁻² = 1/25, not −25: a negative exponent means one over. And any nonzero number to the power 0 is 1.', '5⁻² = 1/25, no −25: un exponente negativo significa «uno entre». Y cualquier número distinto de cero elevado a 0 es 1.'),
      interactive: {
        kind: 'machine',
        goal: L('Run the power machine with base 2. Predict each output as the exponent counts down 3, 2, 1, 0, −1, −2, and find out what 2⁰ and 2⁻² have to be.', 'Usa la máquina de potencias con base 2. Predice cada salida mientras el exponente baja 3, 2, 1, 0, −1, −2, y descubre cuánto tienen que valer 2⁰ y 2⁻².'),
        hint: L('Each step down divides by 2. Keep halving after 2¹ = 2.', 'Cada paso hacia abajo divide entre 2. Sigue dividiendo a la mitad después de 2¹ = 2.'),
        params: { mode: 'power', base: 2, from: 3, to: -2 },
      },
      quiz: quiz('9.1', 'zero-negative-exponents', [
        { q: ['What is 7⁰?', '¿Cuánto vale 7⁰?'], choices: ['1', '0', '7', '70'], answer: 0,
          why: ['Any nonzero number to the power 0 is 1. Going down the pattern 7² = 49, 7¹ = 7 divides by 7 each time, so 7⁰ = 7 ÷ 7 = 1. It is not 0, and it is not 7.',
            'Cualquier número distinto de cero elevado a 0 es 1. Al bajar por el patrón 7² = 49, 7¹ = 7 se divide entre 7 cada vez, así que 7⁰ = 7 ÷ 7 = 1. No es 0, ni tampoco 7.'] },
        { q: ['What is 3⁻²?', '¿Cuánto vale 3⁻²?'], choices: ['−9', '1/9', '−6', '9'], answer: 1,
          why: ['A negative exponent means one over: 3⁻² = 1 ÷ 3² = 1/9. The answer is a small positive number, not −9 or −6.',
            'Un exponente negativo significa «uno entre»: 3⁻² = 1 ÷ 3² = 1/9. El resultado es un número positivo pequeño, no −9 ni −6.'] },
        { q: ['Simplify x⁶ · x⁻⁴.', 'Simplifica x⁶ · x⁻⁴.'], choices: ['x¹⁰', 'x⁻²⁴', 'x²', '1/x²'], answer: 2,
          why: ['Same base, multiplying: add the exponents. 6 + (−4) = 2, so x⁶ · x⁻⁴ = x². Multiplying the exponents (x⁻²⁴) is the rule for a power of a power, not for a product.',
            'Misma base y multiplicación: se suman los exponentes. 6 + (−4) = 2, así que x⁶ · x⁻⁴ = x². Multiplicar los exponentes (x⁻²⁴) es la regla de una potencia de una potencia, no la de un producto.'] },
        { q: ['Write 0.0035 in scientific notation.', 'Escribe 0.0035 en notación científica.'], choices: ['3.5 × 10³', '35 × 10⁻⁴', '3.5 × 10⁻⁴', '3.5 × 10⁻³'], answer: 3,
          why: ['Move the decimal point 3 places to the right to get 3.5, a number between 1 and 10. The original number is less than 1, so the power is negative: 0.0035 = 3.5 × 10⁻³. 35 × 10⁻⁴ has the right value, but 35 is not between 1 and 10.',
            'Mueve el punto decimal 3 lugares a la derecha para obtener 3.5, un número entre 1 y 10. El número original es menor que 1, así que la potencia es negativa: 0.0035 = 3.5 × 10⁻³. 35 × 10⁻⁴ vale lo mismo, pero 35 no está entre 1 y 10.'] },
        { q: ['Multiply: (2 × 10³)(3 × 10⁴)', 'Multiplica: (2 × 10³)(3 × 10⁴)'], choices: ['6 × 10⁷', '6 × 10¹²', '5 × 10⁷', '5 × 10¹²'], answer: 0,
          why: ['Multiply the front numbers, 2 × 3 = 6, and add the powers of 10, 3 + 4 = 7: the product is 6 × 10⁷. The front numbers are multiplied, not added, and the exponents are added, not multiplied.',
            'Multiplica los números de delante, 2 × 3 = 6, y suma las potencias de 10, 3 + 4 = 7: el producto es 6 × 10⁷. Los números de delante se multiplican, no se suman, y los exponentes se suman, no se multiplican.'] },
      ]),
    },
    {
      id: '9.2', unitId: 'u9', skill: 'radicals', minutes: 14,
      title: L('Square Roots & Radicals', 'Raíces cuadradas y radicales'),
      objective: L('Find square roots, estimate irrational ones and simplify radicals such as √50.', 'Hallar raíces cuadradas, estimar las irracionales y simplificar radicales como √50.'),
      teach: [
        L('√49 = 7 because 7² = 49: a square root undoes squaring. The perfect squares 1, 4, 9, 16, 25, 36, … have whole-number roots, but most numbers do not. √20 lies between 4 and 5, because 16 < 20 < 25, and it is about 4.47. It is irrational: its decimals never end and never repeat. A square rug with an area of 20 m² has sides √20 m long, a little under 4.5 m.',
          '√49 = 7 porque 7² = 49: la raíz cuadrada es la operación inversa de elevar al cuadrado. Los cuadrados perfectos 1, 4, 9, 16, 25, 36, … tienen raíces enteras, pero la mayoría de los números no. √20 está entre 4 y 5, porque 16 < 20 < 25, y vale aproximadamente 4.47. Es irracional: sus decimales nunca terminan ni se repiten. Una alfombra cuadrada de 20 m² tiene lados de √20 m, algo menos de 4.5 m.'),
        L('To simplify a radical, split off the largest perfect-square factor: √50 = √(25·2) = √25·√2 = 5√2. This works because √x·√y = √(xy). Like radicals combine the way like terms do: 3√2 + 4√2 = 7√2. But √2 + √3 does not simplify, just as x + y does not. A square root is also a power: √x is x to the power 1/2.',
          'Para simplificar un radical, separa el mayor factor que sea un cuadrado perfecto: √50 = √(25·2) = √25·√2 = 5√2. Funciona porque √x·√y = √(xy). Los radicales semejantes se combinan como los términos semejantes: 3√2 + 4√2 = 7√2. Pero √2 + √3 no se simplifica, como tampoco x + y. Una raíz cuadrada también es una potencia: √x es x elevado a 1/2.'),
      ],
      callout: L('√(x + y) ≠ √x + √y. For example, √(9 + 16) = √25 = 5, not 3 + 4 = 7.', '√(x + y) ≠ √x + √y. Por ejemplo, √(9 + 16) = √25 = 5, no 3 + 4 = 7.'),
      interactive: {
        kind: 'tiles',
        goal: L('You have 20 unit tiles. Build the largest square you can, and see what the tiles left over tell you about √20.', 'Tienes 20 fichas unidad. Construye el mayor cuadrado posible y mira qué te dicen las fichas que sobran sobre √20.'),
        hint: L('A 4 × 4 square uses 16 tiles and leaves 4; a 5 × 5 square would need 25. So √20 is between 4 and 5.', 'Un cuadrado de 4 × 4 usa 16 fichas y sobran 4; uno de 5 × 5 necesitaría 25. Así que √20 está entre 4 y 5.'),
        params: { mode: 'square', n: 20 },
      },
      quiz: quiz('9.2', 'radicals', [
        { q: ['What is √81?', '¿Cuánto vale √81?'], choices: ['40.5', '9', '6561', '3'], answer: 1,
          why: ['9² = 81, so √81 = 9. A square root asks which number times itself gives 81: it is not half of 81, and it is not 81².',
            '9² = 81, así que √81 = 9. La raíz cuadrada pregunta qué número multiplicado por sí mismo da 81: no es la mitad de 81, ni tampoco 81².'] },
        { q: ['Between which two whole numbers does √40 lie?', '¿Entre qué dos números enteros está √40?'], choices: [['5 and 6', '5 y 6'], ['6 and 7', '6 y 7'], ['7 and 8', '7 y 8'], ['20 and 21', '20 y 21']], answer: 1,
          why: ['6² = 36 and 7² = 49. Since 36 < 40 < 49, √40 lies between 6 and 7 (it is about 6.32).',
            '6² = 36 y 7² = 49. Como 36 < 40 < 49, √40 está entre 6 y 7 (vale aproximadamente 6.32).'] },
        { q: ['Simplify √48.', 'Simplifica √48.'], choices: ['2√12', '16√3', '4√3', '6√2'], answer: 2,
          why: ['The largest perfect square that divides 48 is 16: √48 = √(16·3) = √16·√3 = 4√3. 2√12 has the same value but is not finished, because 12 still contains the square 4.',
            'El mayor cuadrado perfecto que divide a 48 es 16: √48 = √(16·3) = √16·√3 = 4√3. 2√12 vale lo mismo pero no está terminado, porque 12 todavía contiene el cuadrado 4.'] },
        { q: ['Simplify 5√2 + 3√2.', 'Simplifica 5√2 + 3√2.'], choices: ['8√4', '15√2', '8', '8√2'], answer: 3,
          why: ['5√2 and 3√2 are like radicals, so add the numbers in front, just as 5x + 3x = 8x: 5√2 + 3√2 = 8√2. The √2 stays as it is: it is not added to give √4, and it does not disappear.',
            '5√2 y 3√2 son radicales semejantes, así que se suman los números de delante, igual que 5x + 3x = 8x: 5√2 + 3√2 = 8√2. El √2 se queda como está: no se suma para dar √4, ni desaparece.'] },
        { q: ['What is √(36 + 64)?', '¿Cuánto vale √(36 + 64)?'], choices: ['10', '14', '50', '100'], answer: 0,
          why: ['Add inside the root first: 36 + 64 = 100, and √100 = 10. Taking the roots one by one gives 6 + 8 = 14, which is wrong, because √(x + y) ≠ √x + √y.',
            'Primero suma dentro de la raíz: 36 + 64 = 100, y √100 = 10. Sacar las raíces por separado da 6 + 8 = 14, que es un error, porque √(x + y) ≠ √x + √y.'] },
      ]),
    },
    {
      id: '9.3', unitId: 'u9', skill: 'exponential-functions', minutes: 15,
      title: L('Exponential Growth & Decay', 'Crecimiento y decaimiento exponencial'),
      objective: L('Model growth and decay with y = a·bˣ, reading a and b from a situation or a table.', 'Modelar el crecimiento y el decaimiento con y = a·bˣ, leyendo a y b en una situación o en una tabla.'),
      teach: [
        L('Linear change adds the same amount at each step; exponential change multiplies by the same factor. In y = a·bˣ, a is the starting amount (the value when x = 0) and b is the factor applied at each step. When b > 1 the quantity grows, and when 0 < b < 1 it decays. A culture of 500 bacteria that doubles every hour follows y = 500·2ˣ, with x in hours: 500, 1000, 2000, 4000, …',
          'El cambio lineal suma la misma cantidad en cada paso; el cambio exponencial multiplica por el mismo factor. En y = a·bˣ, a es la cantidad inicial (el valor cuando x = 0) y b es el factor que se aplica en cada paso. Si b > 1, la cantidad crece; si 0 < b < 1, decae. Un cultivo de 500 bacterias que se duplica cada hora sigue y = 500·2ˣ, con x en horas: 500, 1000, 2000, 4000, …'),
        L('Percentages become factors. Growing 3% a year keeps the whole 100% and adds 3%, so b = 1.03. Losing 20% a year keeps 80%, so b = 0.80. A $20,000 car that loses 15% of its value each year is worth V = 20000·0.85ᵗ after t years. In a table, divide each output by the one before: if the ratio is always the same, the pattern is exponential, and that ratio is b.',
          'Los porcentajes se convierten en factores. Crecer un 3% al año conserva el 100% y añade un 3%, así que b = 1.03. Perder un 20% al año conserva el 80%, así que b = 0.80. Un auto de $20,000 que pierde el 15% de su valor cada año vale V = 20000·0.85ᵗ al cabo de t años. En una tabla, divide cada salida entre la anterior: si el cociente es siempre el mismo, el patrón es exponencial, y ese cociente es b.'),
      ],
      callout: L('A 20% decrease means multiplying by 0.80, not by 0.20.', 'Una disminución del 20% significa multiplicar por 0.80, no por 0.20.'),
      interactive: {
        kind: 'graph',
        goal: L('Use the a and b sliders to make y = a·bˣ pass through every marked data point.', 'Usa los controles a y b para que y = a·bˣ pase por todos los puntos marcados.'),
        hint: L('Read a where the curve meets the y-axis, at x = 0. Then divide one point\'s y by the y of the point before it to find b.', 'Lee a donde la curva corta el eje y, en x = 0. Luego divide la y de un punto entre la y del punto anterior para hallar b.'),
        params: { mode: 'curve', target: { type: 'exp', a: 2, b: 1.5 }, start: { type: 'exp', a: 1, b: 2 }, sliders: ['a', 'b'] },
      },
      quiz: quiz('9.3', 'exponential-functions', [
        { q: ['In y = 300·2ˣ, what is the starting amount?', 'En y = 300·2ˣ, ¿cuál es la cantidad inicial?'], choices: ['2', '300', '600', '1'], answer: 1,
          why: ['The starting amount is the value when x = 0: y = 300·2⁰ = 300·1 = 300. The 2 is the factor applied at each step, and 600 is the value after one step.',
            'La cantidad inicial es el valor cuando x = 0: y = 300·2⁰ = 300·1 = 300. El 2 es el factor que se aplica en cada paso, y 600 es el valor tras un paso.'] },
        { q: ['A town\'s population grows 6% a year. What is the yearly growth factor b?', 'La población de un pueblo crece un 6% al año. ¿Cuál es el factor de crecimiento anual b?'], choices: ['0.06', '6', '1.06', '0.94'], answer: 2,
          why: ['Each year the town keeps 100% of its population and gains 6% more: 100% + 6% = 106%, so b = 1.06. 0.06 is only the part that is added, and 0.94 would be a 6% loss.',
            'Cada año el pueblo conserva el 100% de su población y gana un 6% más: 100% + 6% = 106%, así que b = 1.06. 0.06 es solo la parte que se añade, y 0.94 sería una pérdida del 6%.'] },
        { q: ['A table gives y = 4, 12, 36, 108 for x = 0, 1, 2, 3. Which equation fits it?', 'Una tabla da y = 4, 12, 36, 108 para x = 0, 1, 2, 3. ¿Qué ecuación le corresponde?'], choices: ['y = 3·4ˣ', 'y = 4 + 8x', 'y = 4·8ˣ', 'y = 4·3ˣ'], answer: 3,
          why: ['Each y is 3 times the one before (12 ÷ 4 = 3, 36 ÷ 12 = 3, 108 ÷ 36 = 3), so b = 3. When x = 0, y = 4, so a = 4: y = 4·3ˣ. The jumps 8, 24, 72 are not equal, so the pattern is not linear.',
            'Cada y es 3 veces la anterior (12 ÷ 4 = 3, 36 ÷ 12 = 3, 108 ÷ 36 = 3), así que b = 3. Cuando x = 0, y = 4, así que a = 4: y = 4·3ˣ. Los saltos 8, 24, 72 no son iguales, así que el patrón no es lineal.'] },
        { q: ['A culture of 1000 bacteria doubles every hour. How many bacteria are there after 3 hours?', 'Un cultivo de 1000 bacterias se duplica cada hora. ¿Cuántas bacterias hay al cabo de 3 horas?'], choices: ['6000', '8000', '4000', '9000'], answer: 1,
          why: ['Doubling three times multiplies by 2 three times: 1000·2³ = 1000·8 = 8000. It is not 1000 × 2 × 3 = 6000: the number of hours goes in the exponent.',
            'Duplicar tres veces es multiplicar por 2 tres veces: 1000·2³ = 1000·8 = 8000. No es 1000 × 2 × 3 = 6000: el número de horas va en el exponente.'] },
        { q: ['A $400 phone loses 25% of its value each year. What is it worth after 2 years?', 'Un teléfono de $400 pierde el 25% de su valor cada año. ¿Cuánto vale al cabo de 2 años?'], choices: ['$200', '$225', '$25', '$300'], answer: 1,
          why: ['Losing 25% keeps 75%, so the factor is 0.75: 400·0.75² = 400·0.5625 = $225. Taking a flat 50% off gives $200, but the second 25% comes off the lower value of $300, not off $400.',
            'Perder un 25% conserva el 75%, así que el factor es 0.75: 400·0.75² = 400·0.5625 = $225. Quitar un 50% de golpe da $200, pero el segundo 25% se descuenta de los $300 que ya vale, no de $400.'] },
      ]),
    },
    {
      id: '9.4', unitId: 'u9', skill: 'linear-vs-exponential', minutes: 14,
      title: L('Geometric Sequences: Linear vs Exponential', 'Sucesiones geométricas: lineal frente a exponencial'),
      objective: L('Find terms of a geometric sequence and tell linear change from exponential change in tables, graphs and words.', 'Hallar términos de una sucesión geométrica y distinguir el cambio lineal del exponencial en tablas, gráficas y enunciados.'),
      teach: [
        L('A geometric sequence multiplies by the same number, the common ratio r, to get each new term: 3, 6, 12, 24, … has r = 2. To jump straight to term n, multiply the first term by r once for every step after it: aₙ = a₁·rⁿ⁻¹. So the tenth term of 3, 6, 12, … is 3·2⁹ = 1536. Compare an arithmetic sequence, which adds the same difference d each time: 3, 5, 7, 9, …',
          'Una sucesión geométrica multiplica por el mismo número, la razón común r, para obtener cada término nuevo: 3, 6, 12, 24, … tiene r = 2. Para saltar directamente al término n, multiplica el primer término por r una vez por cada paso que hay después de él: aₙ = a₁·rⁿ⁻¹. Así, el décimo término de 3, 6, 12, … es 3·2⁹ = 1536. Compárala con una sucesión aritmética, que suma la misma diferencia d cada vez: 3, 5, 7, 9, …'),
        L('Exponential growth starts slowly, then runs away. Put a penny aside on day 1 and double it every day: on day 30 you have 0.01·2²⁹ = $5,368,709.12, while a steady $100 a day would only reach $3,000. However large a linear rate is, exponential growth overtakes it in the end. To tell them apart, look at the changes: a constant difference means linear, and a constant ratio means exponential.',
          'El crecimiento exponencial empieza despacio y luego se dispara. Aparta un centavo el día 1 y duplícalo cada día: el día 30 tienes 0.01·2²⁹ = $5,368,709.12, mientras que $100 fijos al día solo llegarían a $3,000. Por grande que sea un ritmo lineal, el crecimiento exponencial acaba superándolo. Para distinguirlos, mira los cambios: una diferencia constante indica un patrón lineal, y un cociente constante, uno exponencial.'),
      ],
      callout: L('Exponential growth starts slowly, then overtakes every linear pattern.', 'El crecimiento exponencial empieza despacio y luego supera a cualquier patrón lineal.'),
      interactive: {
        kind: 'machine',
        goal: L('The machine starts at 3 and multiplies by 2 at each step. Predict the next terms and watch how quickly they grow compared with adding.', 'La máquina empieza en 3 y multiplica por 2 en cada paso. Predice los términos siguientes y observa lo rápido que crecen en comparación con sumar.'),
        hint: L('Multiply the last term by 2: 3, 6, 12, 24, …', 'Multiplica el último término por 2: 3, 6, 12, 24, …'),
        params: { mode: 'sequence', kind: 'geom', a1: 3, r: 2 },
      },
      quiz: quiz('9.4', 'linear-vs-exponential', [
        { q: ['What is the common ratio of 4, 12, 36, …?', '¿Cuál es la razón común de 4, 12, 36, …?'], choices: ['8', '3', '4', '1/3'], answer: 1,
          why: ['Divide a term by the one before it: 12 ÷ 4 = 3 and 36 ÷ 12 = 3, so r = 3. The difference 12 − 4 = 8 is not constant (36 − 12 = 24), and dividing the other way round gives 1/3.',
            'Divide un término entre el anterior: 12 ÷ 4 = 3 y 36 ÷ 12 = 3, así que r = 3. La diferencia 12 − 4 = 8 no es constante (36 − 12 = 24), y dividir al revés da 1/3.'] },
        { q: ['What is the next term of 80, 40, 20, …?', '¿Cuál es el siguiente término de 80, 40, 20, …?'], choices: ['0', '5', '10', '−20'], answer: 2,
          why: ['Each term is half of the one before (r = 1/2), so the next term is 20 ÷ 2 = 10. The differences, −40 and −20, are not constant, so subtracting a fixed amount does not continue the pattern.',
            'Cada término es la mitad del anterior (r = 1/2), así que el siguiente es 20 ÷ 2 = 10. Las diferencias, −40 y −20, no son constantes, así que restar una cantidad fija no continúa el patrón.'] },
        { q: ['A geometric sequence has a₁ = 2 and r = 3. What is a₅?', 'Una sucesión geométrica tiene a₁ = 2 y r = 3. ¿Cuánto vale a₅?'], choices: ['486', '14', '162', '30'], answer: 2,
          why: ['From a₁ to a₅ there are 4 steps, so multiply by 3 four times: a₅ = 2·3⁴ = 2·81 = 162. Using 3⁵ counts one step too many, and adding 3 each time would be an arithmetic sequence.',
            'De a₁ a a₅ hay 4 pasos, así que multiplica por 3 cuatro veces: a₅ = 2·3⁴ = 2·81 = 162. Usar 3⁵ cuenta un paso de más, y sumar 3 cada vez sería una sucesión aritmética.'] },
        { q: ['Each list gives y for x = 0, 1, 2, 3. Which one shows exponential change?', 'Cada lista da y para x = 0, 1, 2, 3. ¿Cuál muestra un cambio exponencial?'], choices: ['5, 10, 15, 20', '5, 10, 20, 40', '5, 7, 11, 17', '40, 30, 20, 10'], answer: 1,
          why: ['In 5, 10, 20, 40 every y is 2 times the one before: a constant ratio, so the change is exponential. 5, 10, 15, 20 and 40, 30, 20, 10 change by a constant difference, so they are linear. 5, 7, 11, 17 speeds up, but its ratios are not constant.',
            'En 5, 10, 20, 40 cada y es el doble de la anterior: un cociente constante, así que el cambio es exponencial. 5, 10, 15, 20 y 40, 30, 20, 10 cambian con una diferencia constante, así que son lineales. 5, 7, 11, 17 se acelera, pero sus cocientes no son constantes.'] },
        { q: ['Plan A starts at $1,000 and adds $100 a month. Plan B starts at $10 and doubles every month. Which is larger after 10 months?', 'El plan A empieza con $1,000 y suma $100 al mes. El plan B empieza con $10 y se duplica cada mes. ¿Cuál es mayor al cabo de 10 meses?'],
          choices: [['Plan A: $2,000 against $200', 'El plan A: $2,000 frente a $200'], ['Plan A: $2,000 against $110', 'El plan A: $2,000 frente a $110'], ['Plan B: $10,240 against $2,000', 'El plan B: $10,240 frente a $2,000'], ['Plan A: $2,000 against $1,024', 'El plan A: $2,000 frente a $1,024']], answer: 2,
          why: ['Plan A adds: 1000 + 100·10 = $2,000. Plan B multiplies by 2 ten times: 10·2¹⁰ = 10·1024 = $10,240. Plan B starts 100 times smaller and still ends up far ahead.',
            'El plan A suma: 1000 + 100·10 = $2,000. El plan B multiplica por 2 diez veces: 10·2¹⁰ = 10·1024 = $10,240. El plan B empieza 100 veces más pequeño y aun así termina muy por delante.'] },
      ]),
    },
  ],
}

/* ---------- Practice generators: typed answers, single numbers ---------- */

const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' }
const SUB: Record<string, string> = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' }
const sup = (v: number) => [...String(v)].map(c => SUP[c]).join('')
const sub = (v: number) => [...String(v)].map(c => SUB[c]).join('')
const pick = <T>(rand: Rand, xs: T[]) => xs[int(rand, 0, xs.length - 1)]
const find = (k: string, eq: string): [string, string] => [`Find ${k}: ${eq}`, `Halla ${k}: ${eq}`]

function exponents(rand: Rand = Math.random): Question {
  const s = 'zero-negative-exponents'
  switch (int(rand, 0, 5)) {
    case 0: {
      const k = int(rand, 2, 9), b = int(rand, 2, 12)
      return make(s, [`What is ${k} × ${b}⁰?`, `¿Cuánto vale ${k} × ${b}⁰?`], n(k), [
        `Any nonzero number to the power 0 is 1, so ${k} × ${b}⁰ = ${k} × 1 = ${k}.`,
        `Cualquier número distinto de cero elevado a 0 es 1, así que ${k} × ${b}⁰ = ${k} × 1 = ${k}.`])
    }
    case 1: {
      const b = int(rand, 2, 5), e = int(rand, 1, b === 2 ? 4 : b === 3 ? 3 : 2), d = b ** e
      const line = e > 1 ? `${b}⁻${sup(e)} = 1 ÷ ${b}${sup(e)} = 1/${d}` : `${b}⁻¹ = 1/${d}`
      return make(s, [`What is ${b}⁻${sup(e)}?`, `¿Cuánto vale ${b}⁻${sup(e)}?`], `1/${d}`, [
        `A negative exponent means one over: ${line}.`, `Un exponente negativo significa «uno entre»: ${line}.`])
    }
    case 2: {
      const a = int(rand, 2, 9), b = -int(rand, 1, 9), v = a + b
      return make(s, find('n', `x${sup(a)} · x${sup(b)} = xⁿ`), n(v), [
        `Multiplying powers of the same base adds the exponents: ${a} + ${par(b)} = ${n(v)}, so n = ${n(v)}.`,
        `Al multiplicar potencias de la misma base se suman los exponentes: ${a} + ${par(b)} = ${n(v)}, así que n = ${n(v)}.`])
    }
    case 3: {
      const m = `${int(rand, 1, 9)}.${int(rand, 1, 9)}`, p = -int(rand, 2, 6)
      const dec = `0.${'0'.repeat(-p - 1)}${m.replace('.', '')}`
      return make(s, find('n', `${dec} = ${m} × 10ⁿ`), n(p), [
        `Move the decimal point ${-p} places to the right to reach ${m}, a number between 1 and 10. The number is less than 1, so the power is negative: n = ${n(p)}.`,
        `Mueve el punto decimal ${-p} lugares a la derecha hasta llegar a ${m}, un número entre 1 y 10. El número es menor que 1, así que la potencia es negativa: n = ${n(p)}.`])
    }
    case 4: {
      const f1 = int(rand, 2, 4), f2 = int(rand, 1, Math.floor(9 / f1)), e1 = int(rand, 2, 8), e2 = nonZero(rand, -5, 8), v = e1 + e2
      return make(s, find('n', `(${f1} × 10${sup(e1)})(${f2} × 10${sup(e2)}) = ${f1 * f2} × 10ⁿ`), n(v), [
        `Multiply the front numbers, ${f1} × ${f2} = ${f1 * f2}, and add the powers of 10: ${e1} + ${par(e2)} = ${n(v)}. So n = ${n(v)}.`,
        `Multiplica los números de delante, ${f1} × ${f2} = ${f1 * f2}, y suma las potencias de 10: ${e1} + ${par(e2)} = ${n(v)}. Así que n = ${n(v)}.`])
    }
    default: {
      const d1 = int(rand, 1, 9), d2 = int(rand, 1, 9), e = int(rand, 2, 4), v = `${d1}${d2}${'0'.repeat(e - 1)}`
      return make(s, [`Write ${d1}.${d2} × 10${sup(e)} as an ordinary number.`, `Escribe ${d1}.${d2} × 10${sup(e)} como un número sin potencias.`], v, [
        `10${sup(e)} = ${10 ** e}, so ${d1}.${d2} × 10${sup(e)} = ${v}: the decimal point moves ${e} places to the right.`,
        `10${sup(e)} = ${10 ** e}, así que ${d1}.${d2} × 10${sup(e)} = ${v}: el punto decimal se mueve ${e} lugares a la derecha.`])
    }
  }
}

function radicals(rand: Rand = Math.random): Question {
  const s = 'radicals'
  switch (int(rand, 0, 4)) {
    case 0: {
      const k = int(rand, 2, 15)
      return make(s, [`What is √${k * k}?`, `¿Cuánto vale √${k * k}?`], n(k), [`${k}² = ${k * k}, so √${k * k} = ${k}.`, `${k}² = ${k * k}, así que √${k * k} = ${k}.`])
    }
    case 1: {
      // m has no square factor, so k² is the largest perfect square in k²m
      const k = int(rand, 2, 9), m = pick(rand, [2, 3, 5, 6, 7, 10]), N = k * k * m
      return make(s, find('k', `√${N} = k√${m}`), n(k), [
        `The largest perfect square that divides ${N} is ${k * k}: √${N} = √${k * k}·√${m} = ${k}√${m}, so k = ${k}.`,
        `El mayor cuadrado perfecto que divide a ${N} es ${k * k}: √${N} = √${k * k}·√${m} = ${k}√${m}, así que k = ${k}.`])
    }
    case 2: {
      let N = 0
      while (!N || Number.isInteger(Math.sqrt(N))) N = int(rand, 2, 150)
      const r = Math.floor(Math.sqrt(N)), lo = r * r, hi = (r + 1) ** 2
      return make(s, [`√${N} lies between two consecutive whole numbers. Find n: n < √${N} < n + 1`, `√${N} está entre dos números enteros consecutivos. Halla n: n < √${N} < n + 1`], n(r), [
        `${r}² = ${lo} and ${r + 1}² = ${hi}. Since ${lo} < ${N} < ${hi}, √${N} lies between ${r} and ${r + 1}, so n = ${r}.`,
        `${r}² = ${lo} y ${r + 1}² = ${hi}. Como ${lo} < ${N} < ${hi}, √${N} está entre ${r} y ${r + 1}, así que n = ${r}.`])
    }
    case 3: {
      const m = pick(rand, [2, 3, 5, 6, 7]), p = int(rand, 2, 9), q = int(rand, 1, p - 1), plus = int(rand, 0, 1) === 1
      const v = plus ? p + q : p - q, op = plus ? '+' : '−', qs = q === 1 ? '' : q
      return make(s, find('k', `${p}√${m} ${op} ${qs}√${m} = k√${m}`), n(v), [
        `${p}√${m} and ${qs}√${m} are like radicals, so combine the numbers in front: ${p} ${op} ${q} = ${v}. So k = ${v}.`,
        `${p}√${m} y ${qs}√${m} son radicales semejantes, así que combina los números de delante: ${p} ${op} ${q} = ${v}. Así que k = ${v}.`])
    }
    default: {
      const [a, b, c] = pick(rand, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20]])
      return make(s, [`What is √(${a * a} + ${b * b})?`, `¿Cuánto vale √(${a * a} + ${b * b})?`], n(c), [
        `Add inside the root first: ${a * a} + ${b * b} = ${c * c}, and √${c * c} = ${c}. Taking the roots one by one would give ${a} + ${b} = ${a + b}, which is wrong.`,
        `Primero suma dentro de la raíz: ${a * a} + ${b * b} = ${c * c}, y √${c * c} = ${c}. Sacar las raíces por separado daría ${a} + ${b} = ${a + b}, que es un error.`])
    }
  }
}

const GROW: Record<number, [string, string]> = { 2: ['doubles', 'se duplica'], 3: ['triples', 'se triplica'] }
// Each context: prompt with start a, growth word w and t steps, plus the step unit for the explanation.
const CONTEXTS: { say: (a: number, w: [string, string], t: number) => [string, string]; unit: [string, string] }[] = [
  { say: (a, w, t) => [`A culture of ${a} bacteria ${w[0]} every hour. How many bacteria are there after ${t} hours?`, `Un cultivo de ${a} bacterias ${w[1]} cada hora. ¿Cuántas bacterias hay al cabo de ${t} horas?`], unit: ['hour', 'hora'] },
  { say: (a, w, t) => [`A video has ${a} views, and the number of views ${w[0]} every day. How many views does it have ${t} days later?`, `Un video tiene ${a} visualizaciones, y esa cifra ${w[1]} cada día. ¿Cuántas visualizaciones tiene ${t} días después?`], unit: ['day', 'día'] },
  { say: (a, w, t) => [`A patch of algae covers ${a} cm² of a pond, and its area ${w[0]} every week. What area does it cover, in cm², after ${t} weeks?`, `Una mancha de algas cubre ${a} cm² de un estanque, y su área ${w[1]} cada semana. ¿Qué área cubre, en cm², al cabo de ${t} semanas?`], unit: ['week', 'semana'] },
]

function exponential(rand: Rand = Math.random): Question {
  const s = 'exponential-functions'
  switch (int(rand, 0, 2)) {
    case 0: {
      const a = int(rand, 2, 9), b = int(rand, 2, 5), x = int(rand, 1, b > 3 ? 3 : 4), y = a * b ** x
      return make(s, [`If y = ${a}·${b}ˣ, what is y when x = ${x}?`, `Si y = ${a}·${b}ˣ, ¿cuánto vale y cuando x = ${x}?`], n(y), [
        `Substitute x = ${x}: y = ${a}·${b}${sup(x)} = ${a}·${b ** x} = ${y}.`, `Sustituye x = ${x}: y = ${a}·${b}${sup(x)} = ${a}·${b ** x} = ${y}.`])
    }
    case 1: {
      const a = pick(rand, [20, 50, 100, 200, 300, 500]), f = int(rand, 2, 3), t = int(rand, 2, f === 2 ? 5 : 4), y = a * f ** t
      const c = pick(rand, CONTEXTS)
      return make(s, c.say(a, GROW[f], t), n(y), [
        `The amount is multiplied by ${f} every ${c.unit[0]}, ${t} times: ${a}·${f}${sup(t)} = ${a}·${f ** t} = ${y}.`,
        `La cantidad se multiplica por ${f} cada ${c.unit[1]}, ${t} veces: ${a}·${f}${sup(t)} = ${a}·${f ** t} = ${y}.`])
    }
    default: {
      const k = int(rand, 3, 25), t = int(rand, 2, 4), a = k * 2 ** t, p = pick(rand, [2, 5, 8, 10])
      return make(s, [`A ${a} g sample of a radioactive substance halves every ${p} days. How many grams are left after ${p * t} days?`, `Una muestra de ${a} g de una sustancia radiactiva se reduce a la mitad cada ${p} días. ¿Cuántos gramos quedan al cabo de ${p * t} días?`], n(k), [
        `${p * t} days is ${t} halvings, one every ${p} days: ${a}·(1/2)${sup(t)} = ${a} ÷ ${2 ** t} = ${k}.`,
        `${p * t} días son ${t} reducciones a la mitad, una cada ${p} días: ${a}·(1/2)${sup(t)} = ${a} ÷ ${2 ** t} = ${k}.`])
    }
  }
}

function geometric(rand: Rand = Math.random): Question {
  const s = 'linear-vs-exponential', a = int(rand, 1, 9)
  switch (int(rand, 0, 2)) {
    case 0: {
      const r = int(rand, 2, 4), k = int(rand, 4, r === 2 ? 9 : r === 3 ? 7 : 6), v = a * r ** (k - 1), ak = `a${sub(k)}`
      const list = `${a}, ${a * r}, ${a * r * r}, …`
      return make(s, [`Find ${ak} in the geometric sequence ${list}`, `Halla ${ak} en la sucesión geométrica ${list}`], n(v), [
        `The ratio is r = ${a * r} ÷ ${a} = ${r}. From a₁ to ${ak} there are ${k - 1} steps: ${ak} = ${a}·${r}${sup(k - 1)} = ${a}·${r ** (k - 1)} = ${v}.`,
        `La razón es r = ${a * r} ÷ ${a} = ${r}. De a₁ a ${ak} hay ${k - 1} pasos: ${ak} = ${a}·${r}${sup(k - 1)} = ${a}·${r ** (k - 1)} = ${v}.`])
    }
    case 1: {
      const halve = int(rand, 0, 1) === 1, r = int(rand, 2, 3)
      const terms = halve ? [16, 8, 4, 2].map(m => a * m) : [1, r, r * r, r ** 3].map(m => a * m)
      const last = terms[3], next = halve ? a : last * r, list = `${terms.join(', ')}, …`
      return make(s, [`What is the next term of ${list}?`, `¿Cuál es el siguiente término de ${list}?`], n(next), halve
        ? [`Each term is half of the one before (r = 1/2), so the next term is ${last} ÷ 2 = ${next}.`, `Cada término es la mitad del anterior (r = 1/2), así que el siguiente es ${last} ÷ 2 = ${next}.`]
        : [`Each term is ${r} times the one before, so the next term is ${last} × ${r} = ${next}.`, `Cada término es ${r} veces el anterior, así que el siguiente es ${last} × ${r} = ${next}.`])
    }
    default: {
      const r = int(rand, 2, 5), list = `${a}, ${a * r}, ${a * r * r}, …`
      return make(s, [`What is the common ratio of ${list}?`, `¿Cuál es la razón común de ${list}?`], n(r), [
        `Divide a term by the one before: ${a * r} ÷ ${a} = ${r} and ${a * r * r} ÷ ${a * r} = ${r}, so r = ${r}.`,
        `Divide un término entre el anterior: ${a * r} ÷ ${a} = ${r} y ${a * r * r} ÷ ${a * r} = ${r}, así que r = ${r}.`])
    }
  }
}

/** Practice generators for this unit, keyed by lesson skill. */
export const P9: Partial<Record<string, (rand?: Rand) => Question>> = {
  'zero-negative-exponents': exponents,
  radicals,
  'exponential-functions': exponential,
  'linear-vs-exponential': geometric,
}
