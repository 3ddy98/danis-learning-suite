// Unit 10: lessons 10.x. Spec: docs/NEXT-COURSE-PLAN.md section 5; format: docs/AUTHORING.md.
import { L, type Question, type Unit } from '../../types'
import type { Rand } from '../../assessmentLogic'
import { quiz } from './kit'
import { int, nonZero, n, term, par, gcd, make } from '../practiceKit'

export const U10: Unit = {
  id: 'u10',
  title: L('Factoring, Complete', 'Factorización completa'),
  summary: L('Special products, factoring ax² + bx + c, difference of squares and a strategy for factoring completely.', 'Productos notables, factorizar ax² + bx + c, diferencia de cuadrados y una estrategia para factorizar por completo.'),
  lessons: [
    {
      id: '10.1', unitId: 'u10', skill: 'special-products', minutes: 12,
      title: L('Special Products', 'Productos notables'),
      objective: L('Expand (a + b)², (a − b)² and (a + b)(a − b) on sight.', 'Desarrollar (a + b)², (a − b)² y (a + b)(a − b) a simple vista.'),
      teach: [
        L('(x + 3)² means (x + 3)(x + 3), so every term multiplies every term: x² + 3x + 3x + 9 = x² + 6x + 9, not x² + 9. The area model shows why: a square with sides x + 3 splits into an x² square, a 3 by 3 square worth 9, and two rectangles of 3x each. Those two rectangles make the middle term, 6x.',
          '(x + 3)² significa (x + 3)(x + 3), así que cada término multiplica a cada término: x² + 3x + 3x + 9 = x² + 6x + 9, no x² + 9. El modelo de área muestra por qué: un cuadrado de lado x + 3 se divide en un cuadrado x², un cuadrado de 3 por 3 que vale 9 y dos rectángulos de 3x cada uno. Esos dos rectángulos forman el término central, 6x.'),
        L('Three patterns come up so often that they are worth knowing on sight: (a + b)² = a² + 2ab + b², (a − b)² = a² − 2ab + b², and (a + b)(a − b) = a² − b², where the middle terms cancel. They also make mental arithmetic quick: 21 × 19 = (20 + 1)(20 − 1), which is 400 − 1 = 399.',
          'Hay tres patrones tan frecuentes que conviene reconocerlos a simple vista: (a + b)² = a² + 2ab + b², (a − b)² = a² − 2ab + b², y (a + b)(a − b) = a² − b², donde los términos centrales se cancelan. También agilizan el cálculo mental: 21 × 19 = (20 + 1)(20 − 1), que es 400 − 1 = 399.'),
      ],
      callout: L('(x + 5)² ≠ x² + 25. The middle term, 10x, is the one everyone forgets.', '(x + 5)² ≠ x² + 25. El término central, 10x, es el que todo el mundo olvida.'),
      interactive: {
        kind: 'tiles',
        goal: L('Build (x + 3)² as a square of tiles, then count the two middle strips of x-tiles.', 'Construye (x + 3)² como un cuadrado de fichas y cuenta las dos franjas centrales de fichas x.'),
        hint: L('One x² tile, two strips of 3 x-tiles and 9 unit tiles: x² + 6x + 9.', 'Una ficha x², dos franjas de 3 fichas x y 9 fichas unidad: x² + 6x + 9.'),
        params: { mode: 'area', f1: [1, 3], f2: [1, 3], ask: 'product' },
      },
      quiz: quiz('10.1', 'special-products', [
        { q: ['Expand (x + 4)².', 'Desarrolla (x + 4)².'], choices: ['x² + 16', 'x² + 8x + 16', 'x² + 4x + 16', 'x² + 8x + 8'], answer: 1,
          why: ['(x + 4)² = x² + 2·4·x + 4², which is x² + 8x + 16. The two middle rectangles give 4x + 4x = 8x, and the last term is 4² = 16.',
            '(x + 4)² = x² + 2·4·x + 4², que es x² + 8x + 16. Los dos rectángulos centrales dan 4x + 4x = 8x, y el último término es 4² = 16.'] },
        { q: ['Expand (x − 6)².', 'Desarrolla (x − 6)².'], choices: ['x² − 12x + 36', 'x² − 36', 'x² + 12x + 36', 'x² − 12x − 36'], answer: 0,
          why: ['(x − 6)² = x² − 2·6·x + 6², which is x² − 12x + 36. The middle term keeps the minus sign, and the last term is (−6)² = +36.',
            '(x − 6)² = x² − 2·6·x + 6², que es x² − 12x + 36. El término central conserva el signo menos, y el último término es (−6)² = +36.'] },
        { q: ['Expand (x + 9)(x − 9).', 'Desarrolla (x + 9)(x − 9).'], choices: ['x² + 81', 'x² − 18x − 81', 'x² − 81', 'x² − 18'], answer: 2,
          why: ['The middle terms −9x and +9x cancel, leaving x² − 9² = x² − 81. A sum times a difference always gives a difference of squares.',
            'Los términos centrales −9x y +9x se cancelan, y queda x² − 9² = x² − 81. Una suma por una diferencia siempre da una diferencia de cuadrados.'] },
        { q: ['Expand (3x + 1)².', 'Desarrolla (3x + 1)².'], choices: ['3x² + 6x + 1', '9x² + 1', '9x² + 3x + 1', '9x² + 6x + 1'], answer: 3,
          why: ['Here the two terms are 3x and 1: (3x)² = 9x², the middle term is 2·3x·1 = 6x, and 1² = 1. So (3x + 1)² = 9x² + 6x + 1. The 3 is squared too.',
            'Aquí los dos términos son 3x y 1: (3x)² = 9x², el término central es 2·3x·1 = 6x, y 1² = 1. Así que (3x + 1)² = 9x² + 6x + 1. El 3 también se eleva al cuadrado.'] },
        { q: ['A concert hall has 52 rows of 48 seats. Use a difference of squares to find the number of seats.', 'Una sala de conciertos tiene 52 filas de 48 butacas. Usa una diferencia de cuadrados para hallar el número de butacas.'], choices: ['2500', '2496', '2504', '2484'], answer: 1,
          why: ['52 × 48 = (50 + 2)(50 − 2), which is 50² − 2² = 2500 − 4 = 2496. The square that is subtracted is 2², from the distance to 50, not 4².',
            '52 × 48 = (50 + 2)(50 − 2), que es 50² − 2² = 2500 − 4 = 2496. El cuadrado que se resta es 2², la distancia hasta 50, no 4².'] },
      ]),
    },
    {
      id: '10.2', unitId: 'u10', skill: 'factor-ax2', minutes: 16,
      title: L('Factoring ax² + bx + c', 'Factorizar ax² + bx + c'),
      objective: L('Factor trinomials whose leading coefficient is not 1, using the AC (grouping) method.', 'Factorizar trinomios cuyo coeficiente principal no es 1, con el método AC (por agrupación).'),
      teach: [
        L('To factor 2x² + 7x + 3, multiply the first and last coefficients: a·c = 2·3 = 6. Look for two numbers whose product is 6 and whose sum is the middle coefficient, 7: they are 6 and 1. Use them to split the middle term: 2x² + 7x + 3 = 2x² + 6x + x + 3. Now there are four terms, ready to group.',
          'Para factorizar 2x² + 7x + 3, multiplica el primer coeficiente por el último: a·c = 2·3 = 6. Busca dos números cuyo producto sea 6 y cuya suma sea el coeficiente central, 7: son 6 y 1. Úsalos para separar el término central en dos: 2x² + 7x + 3 = 2x² + 6x + x + 3. Ahora hay cuatro términos, listos para agrupar.'),
        L('Group the terms in pairs and take out each pair\'s common factor: 2x(x + 3) + 1(x + 3). Both groups share (x + 3), so 2x² + 7x + 3 = (2x + 1)(x + 3). Always take out a GCF first: 4x² + 14x + 6 = 2(2x² + 7x + 3), which is 2(2x + 1)(x + 3). Then check by expanding: (2x + 1)(x + 3) = 2x² + 6x + x + 3, which is 2x² + 7x + 3 ✓.',
          'Agrupa los términos de dos en dos y saca el factor común de cada par: 2x(x + 3) + 1(x + 3). Los dos grupos comparten (x + 3), así que 2x² + 7x + 3 = (2x + 1)(x + 3). Saca siempre primero el MCD: 4x² + 14x + 6 = 2(2x² + 7x + 3), que es 2(2x + 1)(x + 3). Después comprueba desarrollando: (2x + 1)(x + 3) = 2x² + 6x + x + 3, que es 2x² + 7x + 3 ✓.'),
      ],
      callout: L('Take out the GCF before anything else. It keeps the numbers small.', 'Saca el MCD antes que nada: así los números se quedan pequeños.'),
      interactive: {
        kind: 'tiles',
        goal: L('Arrange 2 x²-tiles, 7 x-tiles and 3 unit tiles into a rectangle, then read its side lengths.', 'Ordena 2 fichas x², 7 fichas x y 3 fichas unidad en un rectángulo y lee la longitud de sus lados.'),
        hint: L('Keep the two x² tiles together along one side and put the 3 unit tiles in the opposite corner. The x-tiles fill the gaps.', 'Pon las dos fichas x² juntas a lo largo de un lado y las 3 fichas unidad en la esquina opuesta. Las fichas x llenan los huecos.'),
        params: { mode: 'area', f1: [2, 1], f2: [1, 3], ask: 'factors' },
      },
      quiz: quiz('10.2', 'factor-ax2', [
        { q: ['For 2x² + 7x + 3, what is a·c?', 'Para 2x² + 7x + 3, ¿cuánto vale a·c?'], choices: ['7', '6', '21', '14'], answer: 1,
          why: ['a is the coefficient of x² and c is the constant term: a·c = 2·3 = 6. Next you would look for two numbers with product 6 and sum 7, which are 6 and 1.',
            'a es el coeficiente de x² y c es el término constante: a·c = 2·3 = 6. Después buscarías dos números con producto 6 y suma 7, que son 6 y 1.'] },
        { q: ['Factor 2x² + 5x + 2.', 'Factoriza 2x² + 5x + 2.'], choices: ['(2x + 1)(x + 2)', '(2x + 2)(x + 1)', '(2x + 1)(2x + 2)', '(x + 1)(x + 2)'], answer: 0,
          why: ['a·c = 4, and 4 and 1 have product 4 and sum 5. Split the middle term, 2x² + 4x + x + 2, and group: 2x(x + 2) + 1(x + 2) = (2x + 1)(x + 2). Check: 2x² + 4x + x + 2 = 2x² + 5x + 2 ✓. (2x + 2)(x + 1) gets the ends right but gives 4x in the middle.',
            'a·c = 4, y 4 y 1 tienen producto 4 y suma 5. Separa el término central, 2x² + 4x + x + 2, y agrupa: 2x(x + 2) + 1(x + 2) = (2x + 1)(x + 2). Comprobación: 2x² + 4x + x + 2 = 2x² + 5x + 2 ✓. (2x + 2)(x + 1) acierta los extremos pero da 4x en el centro.'] },
        { q: ['Factor 3x² + 7x + 2.', 'Factoriza 3x² + 7x + 2.'], choices: ['(3x + 2)(x + 1)', '(3x + 1)(x + 2)', '(3x − 1)(x − 2)', '(3x + 2)(x + 2)'], answer: 1,
          why: ['a·c = 6, and 6 and 1 have product 6 and sum 7. Split the middle term, 3x² + 6x + x + 2, and group: 3x(x + 2) + 1(x + 2) = (3x + 1)(x + 2). Check: 3x² + 6x + x + 2 = 3x² + 7x + 2 ✓. Swapping the 1 and the 2 gives 5x in the middle instead.',
            'a·c = 6, y 6 y 1 tienen producto 6 y suma 7. Separa el término central, 3x² + 6x + x + 2, y agrupa: 3x(x + 2) + 1(x + 2) = (3x + 1)(x + 2). Comprobación: 3x² + 6x + x + 2 = 3x² + 7x + 2 ✓. Si intercambias el 1 y el 2, el centro sale 5x.'] },
        { q: ['Factor 2x² − x − 6.', 'Factoriza 2x² − x − 6.'], choices: ['(2x − 3)(x + 2)', '(2x + 2)(x − 3)', '(2x − 3)(x − 2)', '(2x + 3)(x − 2)'], answer: 3,
          why: ['a·c = −12. The pair with product −12 and sum −1 is −4 and 3. Split the middle term, 2x² − 4x + 3x − 6, and group: 2x(x − 2) + 3(x − 2) = (2x + 3)(x − 2). Check: 2x² − 4x + 3x − 6 = 2x² − x − 6 ✓. With the signs swapped, the middle comes out +x.',
            'a·c = −12. El par con producto −12 y suma −1 es −4 y 3. Separa el término central, 2x² − 4x + 3x − 6, y agrupa: 2x(x − 2) + 3(x − 2) = (2x + 3)(x − 2). Comprobación: 2x² − 4x + 3x − 6 = 2x² − x − 6 ✓. Con los signos intercambiados, el centro sale +x.'] },
        { q: ['Factor completely: 6x² + 12x + 6', 'Factoriza por completo: 6x² + 12x + 6'], choices: ['6(x² + 2x + 1)', '(6x + 6)(x + 1)', '6(x + 1)²', '(6x + 1)(x + 6)'], answer: 2,
          why: ['Take out the GCF 6 first: 6(x² + 2x + 1). The trinomial is a perfect square, (x + 1)², so 6x² + 12x + 6 = 6(x + 1)². 6(x² + 2x + 1) and (6x + 6)(x + 1) are equal to it but not finished: each still has a part that factors.',
            'Saca primero el MCD 6: 6(x² + 2x + 1). El trinomio es un cuadrado perfecto, (x + 1)², así que 6x² + 12x + 6 = 6(x + 1)². 6(x² + 2x + 1) y (6x + 6)(x + 1) valen lo mismo pero no están terminados: aún tienen una parte que se puede factorizar.'] },
      ]),
    },
    {
      id: '10.3', unitId: 'u10', skill: 'factor-special', minutes: 14,
      title: L('Difference of Squares & Perfect-Square Trinomials', 'Diferencia de cuadrados y trinomios cuadrados perfectos'),
      objective: L('Recognise and factor a² − b² and a² ± 2ab + b².', 'Reconocer y factorizar a² − b² y a² ± 2ab + b².'),
      teach: [
        L('Factoring a special product is the last lesson run backwards. x² − 49 = (x + 7)(x − 7), because when you expand (x + 7)(x − 7) the middle terms cancel. So look for two perfect squares with a minus sign between them: x² and 49 = 7². A sum of squares is different: x² + 49 does not factor into binomials with real numbers.',
          'Factorizar un producto notable es la lección anterior al revés. x² − 49 = (x + 7)(x − 7), porque al desarrollar (x + 7)(x − 7) los términos centrales se cancelan. Así que busca dos cuadrados perfectos con un signo menos entre ellos: x² y 49 = 7². Una suma de cuadrados es distinta: x² + 49 no se factoriza en binomios con números reales.'),
        L('A trinomial is a perfect square when its first and last terms are squares and its middle term is twice the product of their roots. In x² + 10x + 25 the roots are x and 5, and 2·x·5 = 10x, so x² + 10x + 25 = (x + 5)². In 9x² − 12x + 4 the roots are 3x and 2, and 2·3x·2 = 12x, so 9x² − 12x + 4 = (3x − 2)². Squares can carry a coefficient too: 4x² − 25 = (2x)² − 5², so it factors as (2x + 5)(2x − 5).',
          'Un trinomio es un cuadrado perfecto cuando su primer y su último término son cuadrados y el término central es el doble del producto de sus raíces. En x² + 10x + 25 las raíces son x y 5, y 2·x·5 = 10x, así que x² + 10x + 25 = (x + 5)². En 9x² − 12x + 4 las raíces son 3x y 2, y 2·3x·2 = 12x, así que 9x² − 12x + 4 = (3x − 2)². Los cuadrados también pueden llevar un coeficiente: 4x² − 25 = (2x)² − 5², así que se factoriza como (2x + 5)(2x − 5).'),
      ],
      callout: L('A sum of squares such as x² + 9 does not factor.', 'Una suma de cuadrados como x² + 9 no se factoriza.'),
      interactive: {
        kind: 'tiles',
        goal: L('Cut a 3 × 3 corner out of an x × x square, then slide the L-shape that is left into a rectangle and read its sides.', 'Recorta una esquina de 3 × 3 de un cuadrado de x × x, desliza la L que queda hasta formar un rectángulo y lee sus lados.'),
        hint: L('One side grows by 3 and the other shrinks by 3, so x² − 9 = (x + 3)(x − 3).', 'Un lado crece 3 y el otro se acorta 3, así que x² − 9 = (x + 3)(x − 3).'),
        params: { mode: 'difference', n: 3 },
      },
      quiz: quiz('10.3', 'factor-special', [
        { q: ['Factor x² − 25.', 'Factoriza x² − 25.'], choices: ['(x − 5)²', '(x + 5)(x − 5)', '(x + 5)²', '(x − 25)(x + 1)'], answer: 1,
          why: ['x² and 25 = 5² are squares with a minus sign between them, so x² − 25 = (x + 5)(x − 5). Check: x² − 5x + 5x − 25 = x² − 25 ✓. (x − 5)² would give a middle term of −10x.',
            'x² y 25 = 5² son cuadrados con un signo menos entre ellos, así que x² − 25 = (x + 5)(x − 5). Comprobación: x² − 5x + 5x − 25 = x² − 25 ✓. (x − 5)² daría un término central de −10x.'] },
        { q: ['Factor x² + 6x + 9.', 'Factoriza x² + 6x + 9.'], choices: ['(x + 3)²', '(x + 3)(x − 3)', '(x + 9)(x + 1)', '(x + 6)(x + 3)'], answer: 0,
          why: ['x² and 9 = 3² are squares, and the middle term is 2·x·3 = 6x, so x² + 6x + 9 = (x + 3)². (x + 3)(x − 3) is x² − 9, and (x + 9)(x + 1) has the right product but a middle term of 10x.',
            'x² y 9 = 3² son cuadrados, y el término central es 2·x·3 = 6x, así que x² + 6x + 9 = (x + 3)². (x + 3)(x − 3) es x² − 9, y (x + 9)(x + 1) tiene el producto correcto pero un término central de 10x.'] },
        { q: ['Factor 4x² − 1.', 'Factoriza 4x² − 1.'], choices: ['(4x + 1)(4x − 1)', '(2x − 1)²', '(2x + 1)(2x − 1)', '4(x + 1)(x − 1)'], answer: 2,
          why: ['4x² = (2x)² and 1 = 1², so 4x² − 1 = (2x + 1)(2x − 1). Using 4x as the root gives 16x², and 4 is not a factor of both terms, so it cannot come out as a GCF.',
            '4x² = (2x)² y 1 = 1², así que 4x² − 1 = (2x + 1)(2x − 1). Usar 4x como raíz da 16x², y 4 no divide a los dos términos, así que no puede salir como MCD.'] },
        { q: ['Which of these does not factor into binomials?', '¿Cuál de estos no se factoriza en binomios?'], choices: ['x² − 16', 'x² + 8x + 16', 'x² + 16', 'x² − 8x + 16'], answer: 2,
          why: ['x² + 16 is a sum of squares: no two numbers multiply to +16 and add to 0, so it does not factor. The others are (x + 4)(x − 4), (x + 4)² and (x − 4)².',
            'x² + 16 es una suma de cuadrados: no hay dos números que multiplicados den +16 y sumados den 0, así que no se factoriza. Los otros son (x + 4)(x − 4), (x + 4)² y (x − 4)².'] },
        { q: ['Factor 25x² − 20x + 4.', 'Factoriza 25x² − 20x + 4.'], choices: ['(5x + 2)²', '(5x + 2)(5x − 2)', '(5x − 4)(5x − 1)', '(5x − 2)²'], answer: 3,
          why: ['25x² = (5x)² and 4 = 2², and the middle term is 2·5x·2 = 20x with a minus sign, so 25x² − 20x + 4 = (5x − 2)². (5x + 2)² has +20x, and (5x + 2)(5x − 2) has no middle term at all.',
            '25x² = (5x)² y 4 = 2², y el término central es 2·5x·2 = 20x con signo menos, así que 25x² − 20x + 4 = (5x − 2)². (5x + 2)² tiene +20x, y (5x + 2)(5x − 2) no tiene término central.'] },
      ]),
    },
    {
      id: '10.4', unitId: 'u10', skill: 'factor-strategy', minutes: 15,
      title: L('Factoring Completely: a Strategy', 'Factorizar por completo: una estrategia'),
      objective: L('Choose the right method and factor polynomials completely.', 'Elegir el método adecuado y factorizar polinomios por completo.'),
      teach: [
        L('Work through the same checklist every time. (1) Take out the GCF. (2) Count the terms. With two terms, is it a difference of squares? With three, is it a perfect square? If not, use x² + bx + c or the AC method. (3) Look at each factor again: does it factor further? (4) Expand to check.',
          'Sigue la misma lista cada vez. (1) Saca el MCD. (2) Cuenta los términos. Con dos términos, ¿es una diferencia de cuadrados? Con tres, ¿es un cuadrado perfecto? Si no, usa x² + bx + c o el método AC. (3) Revisa cada factor: ¿se puede factorizar más? (4) Desarrolla para comprobar.'),
        L('For example, 3x² − 27 = 3(x² − 9), which is 3(x + 3)(x − 3). And 2x³ + 10x² + 12x = 2x(x² + 5x + 6), which is 2x(x + 2)(x + 3). In both, taking out the GCF first turned a hard problem into a familiar one. Choosing the method yourself, in mixed practice, is what makes factoring stick.',
          'Por ejemplo, 3x² − 27 = 3(x² − 9), que es 3(x + 3)(x − 3). Y 2x³ + 10x² + 12x = 2x(x² + 5x + 6), que es 2x(x + 2)(x + 3). En los dos casos, sacar primero el MCD convirtió un problema difícil en uno conocido. Elegir tú el método, con ejercicios mezclados, es lo que hace que factorizar se vuelva automático.'),
      ],
      callout: L('You are done only when no factor can be factored again.', 'Solo has terminado cuando ningún factor se puede factorizar más.'),
      interactive: {
        kind: 'steps',
        goal: L('Factor 3x³ − 12x completely. At each stage, choose the next move: take out the GCF, use a difference of squares, use the trinomial method, or stop.', 'Factoriza 3x³ − 12x por completo. En cada etapa, elige el siguiente paso: sacar el MCD, usar la diferencia de cuadrados, usar el método del trinomio o parar.'),
        hint: L('Start with the GCF. Then count the terms of what is left inside the parentheses.', 'Empieza por el MCD. Después cuenta los términos de lo que queda dentro del paréntesis.'),
        params: {
          example: {
            title: L('Factor 3x³ − 12x completely', 'Factoriza 3x³ − 12x por completo'),
            start: '3x³ − 12x',
            steps: [
              { op: 'factor', do: L('Take out the GCF, 3x', 'Saca el MCD, 3x'), focus: '3x³ − 12x', math: '3x(x² − 4)',
                why: L('Both terms share 3 and x, and what is left is smaller and easier to recognise.', 'Los dos términos comparten 3 y x, y lo que queda es más pequeño y fácil de reconocer.'),
                alts: [
                  { do: L('Use a difference of squares', 'Usar la diferencia de cuadrados'), why: L('3x³ and 12x are not perfect squares. Take out the GCF first.', '3x³ y 12x no son cuadrados perfectos. Saca primero el MCD.') },
                  { do: L('Stop: it is factored', 'Parar: ya está factorizado'), why: L('Both terms still share the factor 3x.', 'Los dos términos aún comparten el factor 3x.') },
                ] },
              { op: 'factor', do: L('Factor x² − 4 as a difference of squares', 'Factoriza x² − 4 como diferencia de cuadrados'), focus: 'x² − 4', parts: ['3x', 'x² − 4'], math: '3x(x + 2)(x − 2)',
                why: L('x² and 4 = 2² are squares with a minus sign between them.', 'x² y 4 = 2² son cuadrados con un signo menos entre ellos.'),
                alts: [
                  { do: L('Use the trinomial (AC) method', 'Usar el método del trinomio (AC)'), why: L('x² − 4 has two terms, not three.', 'x² − 4 tiene dos términos, no tres.') },
                  { do: L('Stop: it is factored', 'Parar: ya está factorizado'), why: L('x² − 4 is a difference of squares, so it still factors.', 'x² − 4 es una diferencia de cuadrados, así que aún se factoriza.') },
                ] },
              { op: 'check', do: L('Stop: it is factored completely', 'Parar: está factorizado por completo'), math: '3x(x + 2)(x − 2)',
                why: L('3x, x + 2 and x − 2 cannot be factored any further.', '3x, x + 2 y x − 2 no se pueden factorizar más.'),
                alts: [
                  { do: L('Take out another GCF', 'Sacar otro MCD'), why: L('The factors x + 2 and x − 2 share nothing but 1.', 'Los factores x + 2 y x − 2 no comparten nada salvo el 1.') },
                  { do: L('Use a difference of squares again', 'Usar otra vez la diferencia de cuadrados'), why: L('x + 2 and x − 2 have no squared term left to split.', 'x + 2 y x − 2 ya no tienen ningún término al cuadrado que separar.') },
                ] },
            ],
            check: { math: '3x(x + 2)(x − 2) = 3x³ − 12x', why: L('Expanding gives back the polynomial you started with.', 'Al desarrollar vuelve el polinomio del principio.') },
            answer: L('3x(x + 2)(x − 2)', '3x(x + 2)(x − 2)'),
          },
        },
      },
      quiz: quiz('10.4', 'factor-strategy', [
        { q: ['When you factor any polynomial, what should you look for first?', 'Al factorizar cualquier polinomio, ¿qué debes buscar primero?'],
          choices: [['A difference of squares', 'Una diferencia de cuadrados'], ['A greatest common factor (GCF)', 'Un máximo común divisor (MCD)'], ['Two numbers with product c and sum b', 'Dos números con producto c y suma b'], ['A way to expand it', 'Una forma de desarrollarlo']], answer: 1,
          why: ['Look for a GCF first. Taking it out makes every later step smaller, and starting with a pattern or the AC method can leave a common factor behind.',
            'Busca primero un MCD. Sacarlo hace más pequeños todos los pasos siguientes, y empezar con un patrón o con el método AC puede dejar atrás un factor común.'] },
        { q: ['Factor completely: 2x² − 8', 'Factoriza por completo: 2x² − 8'], choices: ['2(x² − 4)', '(2x + 4)(x − 2)', '2(x + 2)(x − 2)', '2(x − 2)²'], answer: 2,
          why: ['The GCF is 2: 2(x² − 4). Then x² − 4 is a difference of squares, so 2x² − 8 = 2(x + 2)(x − 2). 2(x² − 4) is correct but not finished.',
            'El MCD es 2: 2(x² − 4). Después x² − 4 es una diferencia de cuadrados, así que 2x² − 8 = 2(x + 2)(x − 2). 2(x² − 4) es correcto pero no está terminado.'] },
        { q: ['Factor completely: 3x² + 15x + 18', 'Factoriza por completo: 3x² + 15x + 18'], choices: ['3(x + 2)(x + 3)', '3(x² + 5x + 6)', '(3x + 6)(x + 3)', '3(x + 1)(x + 6)'], answer: 0,
          why: ['The GCF is 3: 3(x² + 5x + 6). Then 2 and 3 multiply to 6 and add to 5, so 3x² + 15x + 18 = 3(x + 2)(x + 3). In (3x + 6)(x + 3) the factor 3x + 6 still contains a 3.',
            'El MCD es 3: 3(x² + 5x + 6). Después 2 y 3 multiplicados dan 6 y sumados dan 5, así que 3x² + 15x + 18 = 3(x + 2)(x + 3). En (3x + 6)(x + 3) el factor 3x + 6 aún contiene un 3.'] },
        { q: ['Factor completely: x³ − 9x', 'Factoriza por completo: x³ − 9x'], choices: ['x(x² − 9)', 'x(x + 3)(x − 3)', '(x + 3)(x − 3)', 'x(x − 3)²'], answer: 1,
          why: ['The GCF is x: x(x² − 9). Then x² − 9 is a difference of squares, so x³ − 9x = x(x + 3)(x − 3). Dropping the x would lose a factor.',
            'El MCD es x: x(x² − 9). Después x² − 9 es una diferencia de cuadrados, así que x³ − 9x = x(x + 3)(x − 3). Si quitas la x, pierdes un factor.'] },
        { q: ['Factor completely: 4x² − 4x − 24', 'Factoriza por completo: 4x² − 4x − 24'], choices: ['4(x + 3)(x − 2)', '(4x − 12)(x + 2)', '4(x² − x − 6)', '4(x − 3)(x + 2)'], answer: 3,
          why: ['The GCF is 4: 4(x² − x − 6). Then −3 and 2 multiply to −6 and add to −1, so 4x² − 4x − 24 = 4(x − 3)(x + 2). Check: 4(x² + 2x − 3x − 6) = 4x² − 4x − 24 ✓. Swapping the signs gives +4x in the middle.',
            'El MCD es 4: 4(x² − x − 6). Después −3 y 2 multiplicados dan −6 y sumados dan −1, así que 4x² − 4x − 24 = 4(x − 3)(x + 2). Comprobación: 4(x² + 2x − 3x − 6) = 4x² − 4x − 24 ✓. Si intercambias los signos, el centro sale +4x.'] },
      ]),
    },
  ],
}

/* ---------- Practice generators: each asks for one missing number in an identity ---------- */

const POW = ['', 'x', 'x²', 'x³']
/** A polynomial from its coefficients, highest power first: poly([2, −1, −6]) = '2x² − x − 6'. */
const poly = (cs: number[]) => cs.map((c, i) => ({ c, p: cs.length - 1 - i })).filter(t => t.c).map((t, i) => {
  const body = `${Math.abs(t.c) === 1 && t.p ? '' : Math.abs(t.c)}${POW[t.p]}`
  return (t.c < 0 ? (i ? ' − ' : '−') : i ? ' + ' : '') + body
}).join('')
// An x-term after other terms: ' + 6x', ' − x'.
const xt = (v: number) => (v ? `${v < 0 ? ' − ' : ' + '}${Math.abs(v) === 1 ? '' : Math.abs(v)}x` : '')
const px = (p: number) => (p === 1 ? 'x' : `${p}x`)
const find = (k: string, eq: string): [string, string] => [`Find ${k}: ${eq}`, `Halla ${k}: ${eq}`]

function specialProducts(rand: Rand = Math.random): Question {
  const s = 'special-products'
  switch (int(rand, 0, 3)) {
    case 0: {
      const k = nonZero(rand, -9, 9), sq = `(x${term(k)})²`, full = `x²${xt(2 * k)} + ${k * k}`
      return int(rand, 0, 1)
        ? make(s, find('b', `${sq} = x² + bx + ${k * k}`), n(2 * k), [
          `${sq} = x² + 2·${par(k)}·x + ${par(k)}², which is ${full}, so b = ${n(2 * k)}.`, `${sq} = x² + 2·${par(k)}·x + ${par(k)}², que es ${full}, así que b = ${n(2 * k)}.`])
        : make(s, find('c', `${sq} = x²${xt(2 * k)} + c`), n(k * k), [
          `${sq} = ${full}: the last term is ${par(k)}² = ${k * k}, so c = ${k * k}.`, `${sq} = ${full}: el último término es ${par(k)}² = ${k * k}, así que c = ${k * k}.`])
    }
    case 1: {
      const p = int(rand, 2, 5), k = nonZero(rand, -5, 5), b = 2 * p * k
      return make(s, find('b', `(${p}x${term(k)})² = ${p * p}x² + bx + ${k * k}`), n(b), [
        `The middle term is twice the product of ${p}x and ${n(k)}: 2·${p}x·${par(k)} = ${n(b)}x, so b = ${n(b)}.`,
        `El término central es el doble del producto de ${p}x y ${n(k)}: 2·${p}x·${par(k)} = ${n(b)}x, así que b = ${n(b)}.`])
    }
    case 2: {
      const p = [1, 1, 2, 3][int(rand, 0, 3)], k = int(rand, 2, 9), lead = p === 1 ? 'x²' : `${p * p}x²`
      return make(s, find('c', `(${px(p)} + ${k})(${px(p)} − ${k}) = ${lead} − c`), n(k * k), [
        `The middle terms −${px(p * k)} and +${px(p * k)} cancel, leaving ${lead} − ${k}² = ${lead} − ${k * k}. So c = ${k * k}.`,
        `Los términos centrales −${px(p * k)} y +${px(p * k)} se cancelan, y queda ${lead} − ${k}² = ${lead} − ${k * k}. Así que c = ${k * k}.`])
    }
    default: {
      const m = 10 * int(rand, 2, 9), d = int(rand, 1, 4), v = m * m - d * d
      const a = `${m + d} × ${m - d} = (${m} + ${d})(${m} − ${d})`, b = `${m}² − ${d}² = ${m * m} − ${d * d} = ${v}`
      return make(s, [`Use a difference of squares to work out ${m + d} × ${m - d}.`, `Usa una diferencia de cuadrados para calcular ${m + d} × ${m - d}.`], n(v), [`${a}, which is ${b}.`, `${a}, que es ${b}.`])
    }
  }
}

function factorAx2(rand: Rand = Math.random): Question {
  const a = [2, 3, 5][int(rand, 0, 2)]
  let c = 0, d = 0
  // (ax + c)(x + d) with no common factor and a nonzero middle term
  while (!c || gcd(a, Math.abs(c)) !== 1 || a * d + c === 0) { c = nonZero(rand, -5, 5); d = nonZero(rand, -6, 6) }
  const tri = poly([a, a * d + c, c * d]), expand = `(${a}x${term(c)})(x${term(d)}) = ${a}x²${xt(a * d)}${xt(c)}${term(c * d)}`
  const check = [`${expand}, which is ${tri} ✓`, `${expand}, que es ${tri} ✓`]
  return int(rand, 0, 1)
    ? make('factor-ax2', find('k', `${tri} = (${a}x${term(c)})(x + k)`), n(d), [
      `The constant terms multiply to ${n(c * d)}: ${n(c)} × k = ${n(c * d)}, so k = ${n(d)}. Check: ${check[0]}.`,
      `Los términos constantes multiplicados dan ${n(c * d)}: ${n(c)} × k = ${n(c * d)}, así que k = ${n(d)}. Comprobación: ${check[1]}.`])
    : make('factor-ax2', find('k', `${tri} = (${a}x + k)(x${term(d)})`), n(c), [
      `The constant terms multiply to ${n(c * d)}: k × ${par(d)} = ${n(c * d)}, so k = ${n(c)}. Check: ${check[0]}.`,
      `Los términos constantes multiplicados dan ${n(c * d)}: k × ${par(d)} = ${n(c * d)}, así que k = ${n(c)}. Comprobación: ${check[1]}.`])
}

function factorSpecial(rand: Rand = Math.random): Question {
  const s = 'factor-special', p = [1, 1, 2, 3][int(rand, 0, 3)]
  let k = 1
  while ((p === 1 && k === 1) || gcd(p, k) !== 1) k = int(rand, 1, 9)
  const first = p === 1 ? 'x²' : `${p * p}x² = (${p}x)²`, lead = p === 1 ? 'x²' : `${p * p}x²`
  if (int(rand, 0, 1)) {
    const eq = `${lead} − ${k * k} = (${px(p)} + k)(${px(p)} − k)`
    return make(s, [`Find the positive number k: ${eq}`, `Halla el número positivo k: ${eq}`], n(k), [
      `${first} and ${k * k} = ${k}² are squares with a minus sign between them, so ${lead} − ${k * k} = (${px(p)} + ${k})(${px(p)} − ${k}) and k = ${k}.`,
      `${first} y ${k * k} = ${k}² son cuadrados con un signo menos entre ellos, así que ${lead} − ${k * k} = (${px(p)} + ${k})(${px(p)} − ${k}) y k = ${k}.`])
  }
  const sign = int(rand, 0, 1) ? 1 : -1, op = sign > 0 ? '+' : '−', tri = poly([p * p, 2 * p * k * sign, k * k])
  return make(s, find('k', `${tri} = (${px(p)} ${op} k)²`), n(k), [
    `${first} and ${k * k} = ${k}² are squares, and the middle term is 2·${px(p)}·${k} = ${px(2 * p * k)} with a ${sign > 0 ? 'plus' : 'minus'} sign, so ${tri} = (${px(p)} ${op} ${k})² and k = ${k}.`,
    `${first} y ${k * k} = ${k}² son cuadrados, y el término central es 2·${px(p)}·${k} = ${px(2 * p * k)} con signo ${sign > 0 ? 'más' : 'menos'}, así que ${tri} = (${px(p)} ${op} ${k})² y k = ${k}.`])
}

/** GCF first, then a trinomial or a difference of squares: g(x + p)(x + q), times x half the time. */
function completely(rand: Rand = Math.random): Question {
  const g = int(rand, 2, 5), withX = int(rand, 0, 1) === 1, p = nonZero(rand, -6, 6), q = nonZero(rand, -6, 6)
  const inner = [1, p + q, p * q], gf = withX ? `${g}x` : `${g}`, innerS = poly(inner)
  const full = poly([...inner.map(v => v * g), ...(withX ? [0] : [])]), result = `${gf}(x${term(p)})(x${term(q)})`
  const [en, es] = p + q === 0
    ? [`${innerS} is a difference of squares, so you get ${result} and k = ${n(q)}.`, `${innerS} es una diferencia de cuadrados, así que queda ${result} y k = ${n(q)}.`]
    : [`${n(p)} and ${n(q)} multiply to ${n(p * q)} and add to ${n(p + q)}, so you get ${result} and k = ${n(q)}.`, `${n(p)} y ${n(q)} multiplicados dan ${n(p * q)} y sumados dan ${n(p + q)}, así que queda ${result} y k = ${n(q)}.`]
  return make('factor-strategy', find('k', `${full} = ${gf}(x${term(p)})(x + k)`), n(q), [
    `Take out the GCF ${gf}: ${gf}(${innerS}). Then ${en}`, `Saca el MCD ${gf}: ${gf}(${innerS}). Después, ${es}`])
}

// 10.4 mixes its own questions with the 10.1–10.3 kinds.
function factorStrategy(rand: Rand = Math.random): Question {
  const q = [specialProducts, factorAx2, factorSpecial, completely, completely][int(rand, 0, 4)](rand)
  return { ...q, skill: 'factor-strategy' }
}

/** Practice generators for this unit, keyed by lesson skill. */
export const P10: Partial<Record<string, (rand?: Rand) => Question>> = {
  'special-products': specialProducts,
  'factor-ax2': factorAx2,
  'factor-special': factorSpecial,
  'factor-strategy': factorStrategy,
}
