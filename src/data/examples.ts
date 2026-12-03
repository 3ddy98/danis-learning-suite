import { L, type LText } from '../types'

export interface ExStep { title: LText; math: string; why: LText }
export interface ExtraExample { title: LText; steps: ExStep[] }
const S = (en: string, es: string, math: string, whyEn: string, whyEs: string): ExStep => ({ title: L(en, es), math, why: L(whyEn, whyEs) })
const E = (en: string, es: string, steps: ExStep[]): ExtraExample => ({ title: L(en, es), steps })

/** Examples 2 and 3 for every lesson (Example 1 is the lesson's own worked example).
 *  Each step: a title naming the operation, the math state after it, and WHY it is valid. */
export const EXTRA_EXAMPLES: Record<string, ExtraExample[]> = {
  '0.1': [
    E('Example: splitting rent', 'Ejemplo: dividir la renta', [
      S('The problem', 'El problema', 'Rent $900, 3 roommates, equal shares', 'Name the real situation before any symbols.', 'Nombra la situación real antes de cualquier símbolo.'),
      S('Name the unknown', 'Nombra la incógnita', 'x = what each roommate pays', 'x is only a name for "what I do not know yet".', 'x es solo el nombre de «lo que aún no sé».'),
      S('Translate the sentence', 'Traduce la frase', '3x = 900', '"Three equal shares make the total" becomes 3 copies of x.', '«Tres partes iguales forman el total» se convierte en 3 copias de x.'),
      S('Solve & answer', 'Resuelve y responde', 'x = 900 ÷ 3 = $300 each', 'Divide because three equal groups make the whole.', 'Divide porque tres grupos iguales forman el todo.'),
    ]),
    E('Example: will the budget hold?', 'Ejemplo: ¿alcanza el presupuesto?', [
      S('The problem', 'El problema', 'Budget $60; headphones cost $45 + $8 case', 'Start from the everyday question: does it fit?', 'Empieza por la pregunta cotidiana: ¿cabe?'),
      S('Translate "total at most 60"', 'Traduce «total como máximo 60»', '45 + 8 ≤ 60', '"At most" is the budget language you already use; ≤ writes it.', '«Como máximo» es el lenguaje de presupuesto que ya usas; ≤ lo escribe.'),
      S('Evaluate the left side', 'Evalúa el lado izquierdo', '53 ≤ 60 ✓', '53 does not pass the limit, so the plan fits.', '53 no supera el límite, así que el plan cabe.'),
    ]),
  ],
  '1.1': [
    E('Example: temperatures', 'Ejemplo: temperaturas', [
      S('The problem', 'El problema', 'Which is colder: −12° or −7°?', 'Colder means farther left on the line — smaller, for negatives.', 'Más frío significa más a la izquierda: menor, para negativos.'),
      S('Place both on the line', 'Ubica ambos en la recta', '−12 ←····→ −7', '−12 sits farther left than −7.', '−12 está más a la izquierda que −7.'),
      S('Conclude', 'Concluye', '−12 < −7, so −12° is colder', 'Farther right is greater; the leftmost is the smaller (colder) one.', 'Más a la derecha es mayor; el más a la izquierda es el menor (más frío).'),
    ]),
    E('Example: debt vs savings', 'Ejemplo: deuda vs ahorros', [
      S('The problem', 'El problema', 'Balance A: −$30. Balance B: $10. Who owes?', 'A negative balance is money owed; its absolute value is the amount.', 'Un saldo negativo es dinero adeudado; su valor absoluto es la cantidad.'),
      S('Distance from zero', 'Distancia desde cero', '|−30| = $30 owed', 'Distance ignores the sign: 30 units from zero.', 'La distancia ignora el signo: 30 unidades desde cero.'),
      S('Compare', 'Compara', '−30 < 10', 'Any negative balance sits left of any positive one.', 'Todo saldo negativo está a la izquierda de cualquiera positivo.'),
    ]),
  ],
  '1.2': [
    E('Example: 2 + 3 × 4²', 'Ejemplo: 2 + 3 × 4²', [
      S('The problem', 'El problema', '2 + 3 × 4²', 'First, scan the structure before touching numbers.', 'Primero observa la estructura antes de tocar números.'),
      S('Evaluate the exponent', 'Evalúa el exponente', '2 + 3 × 16', 'Exponents outrank multiplication and addition.', 'Los exponentes superan a la multiplicación y la suma.'),
      S('Multiply', 'Multiplica', '2 + 48', 'Multiplication comes before addition.', 'La multiplicación va antes que la suma.'),
      S('Add', 'Suma', '= 50', 'Only addition remains.', 'Solo queda la suma.'),
    ]),
    E('Example: the classic trap', 'Ejemplo: la trampa clásica', [
      S('The problem', 'El problema', '6 + 2 × 5', 'It invites you to add first, left to right.', 'Invita a sumar primero, de izquierda a derecha.'),
      S('Resist and multiply first', 'Resiste y multiplica primero', '6 + 10', 'Multiplication has higher rank than addition, wherever it sits.', 'La multiplicación tiene mayor rango que la suma, esté donde esté.'),
      S('Add', 'Suma', '= 16 (not 40)', 'Adding first would have given 40 — a different, wrong sentence.', 'Sumar primero habría dado 40: una frase distinta y errónea.'),
    ]),
  ],
  '1.3': [
    E('Example: a taxi fare', 'Ejemplo: una tarifa de taxi', [
      S('The situation', 'La situación', '$3 pickup + $2 per mile', 'Separate the flat part from the per-unit part.', 'Separa la parte fija de la parte por unidad.'),
      S('Write the expression', 'Escribe la expresión', 'cost = 3 + 2m', 'm names the unknown miles; 2m means 2 × m.', 'm nombra las millas desconocidas; 2m significa 2 × m.'),
      S('Evaluate for 7 miles', 'Evalúa para 7 millas', '3 + 2(7) = 3 + 14 = $17', 'Substitute, multiply, then add.', 'Sustituye, multiplica y luego suma.'),
    ]),
    E('Example: temperature conversion feel', 'Ejemplo: sensación de conversión', [
      S('The expression', 'La expresión', '2x − 5, with x = 10', 'A variable is a placeholder waiting for its value.', 'Una variable es un marcador que espera su valor.'),
      S('Substitute the value', 'Sustituye el valor', '2(10) − 5', 'Replace every x with 10, in parentheses.', 'Reemplaza cada x por 10, entre paréntesis.'),
      S('Evaluate', 'Evalúa', '20 − 5 = 15', 'Multiply before subtracting.', 'Multiplica antes de restar.'),
    ]),
  ],
  '1.4': [
    E('Example: simplify 4(x + 3) + x', 'Ejemplo: simplifica 4(x + 3) + x', [
      S('The problem', 'El problema', '4(x + 3) + x', 'Parentheses mean a multiplier is waiting outside.', 'Los paréntesis significan un multiplicador esperando fuera.'),
      S('Distribute to every term', 'Distribuye a cada término', '4x + 12 + x', 'The 4 multiplies both x and 3 — no term is skipped.', 'El 4 multiplica tanto a x como a 3: ningún término se salta.'),
      S('Combine like terms', 'Combina términos semejantes', '5x + 12', '4x and x are the same kind of term; 12 stands alone.', '4x y x son el mismo tipo de término; 12 queda solo.'),
    ]),
    E('Example: a negative distributor', 'Ejemplo: un distribuidor negativo', [
      S('The problem', 'El problema', '−2(x − 4)', 'The factor is negative, so signs will flip.', 'El factor es negativo, así que los signos cambiarán.'),
      S('Multiply term by term', 'Multiplica término a término', '−2x + 8', '−2 · x = −2x and −2 · (−4) = +8: negative times negative is positive.', '−2 · x = −2x y −2 · (−4) = +8: negativo por negativo es positivo.'),
    ]),
  ],
  '2.1': [
    E('Example: x − 9 = 4', 'Ejemplo: x − 9 = 4', [
      S('The problem', 'El problema', 'x − 9 = 4', 'Something was subtracted from x; undo it.', 'Algo se restó de x; deshazlo.'),
      S('Add 9 to both sides', 'Suma 9 en ambos lados', 'x = 13', 'Adding the same to both sides keeps the balance level.', 'Sumar lo mismo en ambos lados mantiene la balanza nivelada.'),
      S('Check by substituting', 'Comprueba sustituyendo', '13 − 9 = 4 ✓', 'The value must satisfy the original equation.', 'El valor debe cumplir la ecuación original.'),
    ]),
    E('Example: 6x = 42', 'Ejemplo: 6x = 42', [
      S('The problem', 'El problema', '6x = 42', 'Six equal groups total 42.', 'Seis grupos iguales suman 42.'),
      S('Divide both sides by 6', 'Divide ambos lados entre 6', 'x = 7', 'Division undoes the multiplication, on both sides equally.', 'La división deshace la multiplicación, igual en ambos lados.'),
      S('Check', 'Comprueba', '6(7) = 42 ✓', 'Substitution confirms it.', 'La sustitución lo confirma.'),
    ]),
  ],
  '2.2': [
    E('Example: 4x − 3 = 17', 'Ejemplo: 4x − 3 = 17', [
      S('The problem', 'El problema', '4x − 3 = 17', 'x wears two layers: ×4 and −3. Unwrap in reverse.', 'x lleva dos capas: ×4 y −3. Desenvuelve en reversa.'),
      S('Add 3 to both sides', 'Suma 3 en ambos lados', '4x = 20', 'Undo the subtraction first (reverse PEMDAS).', 'Deshaz primero la resta (PEMDAS inverso).'),
      S('Divide both sides by 4', 'Divide ambos lados entre 4', 'x = 5', 'Now undo the multiplication.', 'Ahora deshaz la multiplicación.'),
      S('Check', 'Comprueba', '4(5) − 3 = 17 ✓', 'Substitute back into the original.', 'Sustituye de vuelta en la original.'),
    ]),
    E('Example: x/3 + 2 = 8', 'Ejemplo: x/3 + 2 = 8', [
      S('The problem', 'El problema', 'x/3 + 2 = 8', 'Layers here: ÷3 then +2.', 'Las capas aquí: ÷3 y luego +2.'),
      S('Subtract 2 from both sides', 'Resta 2 en ambos lados', 'x/3 = 6', 'Remove the added layer first.', 'Quita primero la capa sumada.'),
      S('Multiply both sides by 3', 'Multiplica ambos lados por 3', 'x = 18', 'Multiplication undoes the division.', 'La multiplicación deshace la división.'),
    ]),
  ],
  '2.3': [
    E('Example: 7x + 2 = 4x + 14', 'Ejemplo: 7x + 2 = 4x + 14', [
      S('The problem', 'El problema', '7x + 2 = 4x + 14', 'Variables appear on both sides; gather them onto one side first.', 'Las variables aparecen en ambos lados; reúnelas primero en uno solo.'),
      S('Subtract 4x from both sides', 'Resta 4x en ambos lados', '3x + 2 = 14', '4x leaves the right side; 7x − 4x = 3x remains.', '4x sale del lado derecho; queda 7x − 4x = 3x.'),
      S('Subtract 2 from both sides', 'Resta 2 en ambos lados', '3x = 12', 'Now it is a familiar two-step shape.', 'Ahora tiene la forma familiar de dos pasos.'),
      S('Divide both sides by 3', 'Divide ambos lados entre 3', 'x = 4', 'One x, alone.', 'Una x, sola.'),
    ]),
    E('Example: 3(x + 2) = 21', 'Ejemplo: 3(x + 2) = 21', [
      S('The problem', 'El problema', '3(x + 2) = 21', 'Parentheses group x + 2 as one quantity, tripled.', 'Los paréntesis agrupan x + 2 como una cantidad, triplicada.'),
      S('Distribute the 3', 'Distribuye el 3', '3x + 6 = 21', 'Every term inside gets the factor.', 'Cada término interior recibe el factor.'),
      S('Subtract 6, then divide by 3', 'Resta 6 y luego divide entre 3', '3x = 15 → x = 5', 'Finish as a two-step equation.', 'Termina como una ecuación de dos pasos.'),
    ]),
  ],
  '2.4': [
    E('Example: a savings goal', 'Ejemplo: una meta de ahorro', [
      S('The situation', 'La situación', 'You have $45 saved and add $15/week toward $180.', 'Name the unknown: weeks needed.', 'Nombra la incógnita: semanas necesarias.'),
      S('Translate', 'Traduce', '45 + 15w = 180', 'Start amount plus weekly additions reaches the goal.', 'Cantidad inicial más aportes semanales alcanza la meta.'),
      S('Solve', 'Resuelve', '15w = 135 → w = 9 weeks', 'Subtract the head start, then divide.', 'Resta la ventaja inicial y luego divide.'),
    ]),
    E('Example: ages', 'Ejemplo: edades', [
      S('The situation', 'La situación', 'Ana is twice as old as Ben; together they are 36.', 'Two unknowns collapse into one: Ben = x, Ana = 2x.', 'Dos incógnitas se reducen a una: Ben = x, Ana = 2x.'),
      S('Translate "together"', 'Traduce «juntos»', 'x + 2x = 36', '"Together" means add.', '«Juntos» significa sumar.'),
      S('Solve & answer', 'Resuelve y responde', '3x = 36 → Ben 12, Ana 24', 'Answer both people, in words.', 'Responde por ambas personas, con palabras.'),
    ]),
  ],
  '3.1': [
    E('Example: graph x ≤ −2', 'Ejemplo: grafica x ≤ −2', [
      S('Read the symbol', 'Lee el símbolo', 'x ≤ −2', '≤ means "or equal to", so the endpoint belongs.', '≤ significa «o igual a», así que el extremo pertenece.'),
      S('Mark the endpoint', 'Marca el extremo', 'closed circle at −2', 'Included values get a closed circle.', 'Los valores incluidos llevan círculo cerrado.'),
      S('Shade the solutions', 'Sombrea las soluciones', 'shade left from −2', 'Smaller numbers live to the left.', 'Los números menores viven a la izquierda.'),
    ]),
    E('Example: at the speed limit', 'Ejemplo: en el límite de velocidad', [
      S('The situation', 'La situación', 'Speed limit 50: legal speeds s?', 'A limit is a maximum, not an exact value.', 'Un límite es un máximo, no un valor exacto.'),
      S('Translate', 'Traduce', 's ≤ 50', 'Every legal speed is 50 or below.', 'Toda velocidad legal es 50 o menos.'),
      S('Test values', 'Prueba valores', '50 ✓ legal, 55 ✗ not', 'Testing a value means substituting it into the inequality to see if it holds.', 'Probar un valor significa sustituirlo en la desigualdad para ver si se cumple.'),
    ]),
  ],
  '3.2': [
    E('Example: −3x ≥ 12', 'Ejemplo: −3x ≥ 12', [
      S('The problem', 'El problema', '−3x ≥ 12', 'x is multiplied by a negative — the flip is coming.', 'x está multiplicada por un negativo: viene la inversión.'),
      S('Divide by −3 and flip', 'Divide entre −3 e invierte', 'x ≤ −4', 'Negatives reverse order, so ≥ turns into ≤.', 'Los negativos invierten el orden, así que ≥ se convierte en ≤.'),
      S('Check a test value', 'Comprueba con un valor', 'x = −5: −3(−5) = 15 ≥ 12 ✓', 'A solution must make the original true.', 'Una solución debe hacer verdadera la original.'),
    ]),
    E('Example: x/4 − 1 > 2', 'Ejemplo: x/4 − 1 > 2', [
      S('The problem', 'El problema', 'x/4 − 1 > 2', 'No negative multiplier, so no flip this time.', 'No hay multiplicador negativo, así que no hay inversión.'),
      S('Add 1 to both sides', 'Suma 1 en ambos lados', 'x/4 > 3', 'Undo the subtraction first.', 'Deshaz primero la resta.'),
      S('Multiply both sides by 4', 'Multiplica ambos lados por 4', 'x > 12', 'Positive multiplier: direction stays.', 'Multiplicador positivo: la dirección se mantiene.'),
    ]),
  ],
  '3.3': [
    E('Example: 0 < x + 4 ≤ 9', 'Ejemplo: 0 < x + 4 ≤ 9', [
      S('The problem', 'El problema', '0 < x + 4 ≤ 9', 'One x lives in the middle of three parts.', 'Una x vive en el centro de tres partes.'),
      S('Subtract 4 everywhere', 'Resta 4 en todas partes', '−4 < x ≤ 5', 'Whatever touches the middle touches both ends, equally.', 'Lo que toca el centro toca ambos extremos, igual.'),
      S('Read the interval', 'Lee el intervalo', 'open at −4, closed at 5', 'x must satisfy both ends at the same time.', 'x debe cumplir ambos extremos a la vez.'),
    ]),
    E('Example: a healthy range', 'Ejemplo: un rango saludable', [
      S('The situation', 'La situación', 'Fasting glucose G: 70 ≤ G ≤ 99', 'Ranges are compound inequalities from real life.', 'Los rangos son desigualdades compuestas de la vida real.'),
      S('Test 105', 'Prueba 105', '105 ≤ 99 is false → outside', 'Failing either end puts a value outside.', 'Fallar cualquiera de los extremos pone el valor fuera.'),
    ]),
  ],
  '3.4': [
    E('Example: tickets on a budget', 'Ejemplo: entradas con presupuesto', [
      S('The situation', 'La situación', 'Tickets $15 each, at most $90 to spend.', 't = number of tickets, the unknown count.', 't = número de entradas, la cantidad desconocida.'),
      S('Translate "at most"', 'Traduce «como máximo»', '15t ≤ 90', 'Spending may reach 90 but never pass it.', 'El gasto puede llegar a 90 pero nunca pasarlo.'),
      S('Solve & interpret', 'Resuelve e interpreta', 't ≤ 6 → at most 6 tickets', 'The answer is a limit, stated in words.', 'La respuesta es un límite, dicha con palabras.'),
    ]),
    E('Example: minimum savings', 'Ejemplo: ahorro mínimo', [
      S('The situation', 'La situación', 'Save at least $500, putting away $40/week.', '"At least" points the other way: ≥.', '«Al menos» apunta al otro lado: ≥.'),
      S('Translate & solve', 'Traduce y resuelve', '40w ≥ 500 → w ≥ 12.5', 'The math may give a fraction…', 'El cálculo puede dar una fracción…'),
      S('Interpret upward', 'Interpreta hacia arriba', '13 weeks (whole weeks round up)', '…but for minimums in whole units, round up, never down.', '…pero para mínimos en unidades enteras, redondea hacia arriba, nunca hacia abajo.'),
    ]),
  ],
  '4.1': [
    E('Example: plot (4, −3)', 'Ejemplo: ubica (4, −3)', [
      S('Start at the origin', 'Empieza en el origen', '(0, 0)', 'Every plotted point starts from the origin (0, 0).', 'Todo punto que ubicas parte desde el origen (0, 0).'),
      S('Move along x', 'Muévete en x', 'right 4', 'Positive x moves right.', 'x positiva mueve a la derecha.'),
      S('Then move along y', 'Luego muévete en y', 'down 3 → (4, −3)', 'Negative y moves down. x always goes first.', 'y negativa mueve hacia abajo. x siempre va primero.'),
    ]),
    E('Example: read a point', 'Ejemplo: lee un punto', [
      S('A point sits at left 3, up 1', 'Un punto está 3 a la izquierda, 1 arriba', 'x = −3, y = 1', 'Left is negative x; up is positive y.', 'Izquierda es x negativa; arriba es y positiva.'),
      S('Write the pair in order', 'Escribe el par en orden', '(−3, 1)', 'The pair is always (x, y) — order is part of the meaning.', 'El par siempre es (x, y): el orden es parte del significado.'),
    ]),
  ],
  '4.2': [
    E('Example: slope through (0, 1) and (2, 7)', 'Ejemplo: pendiente por (0, 1) y (2, 7)', [
      S('The formula', 'La fórmula', 'm = (y₂ − y₁)/(x₂ − x₁)', 'Rise over run, read off two points.', 'Subida entre avance, leída de dos puntos.'),
      S('Substitute in the same order', 'Sustituye en el mismo orden', 'm = (7 − 1)/(2 − 0)', 'Top and bottom must walk the same direction.', 'Arriba y abajo deben caminar en la misma dirección.'),
      S('Simplify', 'Simplifica', 'm = 6/2 = 3', 'Each step right climbs 3.', 'Cada paso a la derecha sube 3.'),
    ]),
    E('Example: a falling line', 'Ejemplo: una recta que baja', [
      S('Two points', 'Dos puntos', '(0, 6) and (3, 0)', 'y shrinks as x grows.', 'y decrece cuando x crece.'),
      S('Compute the slope', 'Calcula la pendiente', 'm = (0 − 6)/(3 − 0) = −2', 'A negative rise is a fall.', 'Una subida negativa es una caída.'),
    ]),
  ],
  '4.3': [
    E('Example: graph y = −x + 4', 'Ejemplo: grafica y = −x + 4', [
      S('Read m and b', 'Lee m y b', 'm = −1, b = 4', '−x hides a coefficient of −1.', '−x esconde un coeficiente de −1.'),
      S('Start at b', 'Empieza en b', '(0, 4)', 'The line is born on the y-axis.', 'La recta nace en el eje y.'),
      S('Step by the slope', 'Avanza según la pendiente', 'right 1, down 1 → (1, 3) → (2, 2)', 'Negative slope steps downward.', 'La pendiente negativa avanza hacia abajo.'),
    ]),
    E('Example: read a line\'s equation', 'Ejemplo: lee la ecuación de una recta', [
      S('Find where it crosses y', 'Halla dónde cruza y', 'crosses at (0, −2) → b = −2', 'The crossing point hands you b directly.', 'El punto de cruce te entrega b directamente.'),
      S('Count rise over run', 'Cuenta subida entre avance', 'up 1 per right 2 → m = 1/2', 'Slope is a rate you can count on the grid.', 'La pendiente es una tasa que puedes contar en la cuadrícula.'),
      S('Assemble', 'Arma la ecuación', 'y = (1/2)x − 2', 'm and b drop into their slots.', 'm y b caen en sus lugares.'),
    ]),
  ],
  '4.4': [
    E('Example: a delivery fee table', 'Ejemplo: una tabla de entrega', [
      S('The table', 'La tabla', '(0, $5), (1, $9), (2, $13)', 'Look for the repeating change first.', 'Busca primero el cambio que se repite.'),
      S('Rate = jump per step', 'Tasa = salto por paso', '+4 per order → m = 4', 'Constant jumps mean a straight line.', 'Saltos constantes significan una recta.'),
      S('Start at x = 0', 'Empieza en x = 0', 'b = 5 → y = 4x + 5', 'The base fee is the value before anything ships.', 'La tarifa base es el valor antes de enviar nada.'),
    ]),
    E('Example: two points only', 'Ejemplo: solo dos puntos', [
      S('The points', 'Los puntos', '(1, 7) and (3, 13)', 'No x = 0 row is given this time, so solve for b after finding m.', 'Esta vez no hay fila x = 0, así que despeja b después de hallar m.'),
      S('Slope first', 'Primero la pendiente', 'm = (13 − 7)/(3 − 1) = 3', 'Slope needs only the two points.', 'La pendiente solo necesita los dos puntos.'),
      S('Substitute a point for b', 'Sustituye un punto para b', '7 = 3(1) + b → b = 4 → y = 3x + 4', 'Feed one known point into y = mx + b and solve for b.', 'Introduce un punto conocido en y = mx + b y resuelve para b.'),
    ]),
  ],
  '5.1': [
    E('Example: y = 2x and y = x + 3', 'Ejemplo: y = 2x e y = x + 3', [
      S('Graph both lines', 'Grafica ambas rectas', 'lines cross at (3, 6)', 'One crossing, one shared solution.', 'Un cruce, una solución compartida.'),
      S('Check the crossing', 'Comprueba el cruce', '6 = 2(3) ✓  and  6 = 3 + 3 ✓', 'A true solution must keep both promises.', 'Una solución verdadera debe cumplir ambas promesas.'),
    ]),
    E('Example: when lines never meet', 'Ejemplo: cuando nunca se encuentran', [
      S('The pair', 'La pareja', 'y = 3x + 1 and y = 3x − 4', 'Same slope, different starts.', 'Misma pendiente, inicios distintos.'),
      S('Conclude', 'Concluye', 'parallel → no solution', 'Parallel tracks never share a point.', 'Las vías paralelas nunca comparten un punto.'),
    ]),
  ],
  '5.2': [
    E('Example: y = 3x − 1, x + y = 11', 'Ejemplo: y = 3x − 1, x + y = 11', [
      S('Spot the isolated variable', 'Detecta la variable despejada', 'y = 3x − 1', 'y is already alone: substitution is invited.', 'y ya está sola: la sustitución está invitada.'),
      S('Substitute', 'Sustituye', 'x + (3x − 1) = 11', 'Parentheses protect the whole expression.', 'Los paréntesis protegen toda la expresión.'),
      S('Solve, then return', 'Resuelve y regresa', '4x = 12 → x = 3 → y = 8', 'Substitute x = 3 back into y = 3x − 1 to find the second coordinate.', 'Sustituye x = 3 de vuelta en y = 3x − 1 para hallar la segunda coordenada.'),
    ]),
    E('Example: x = y + 2, 2x + y = 13', 'Ejemplo: x = y + 2, 2x + y = 13', [
      S('Substitute x', 'Sustituye x', '2(y + 2) + y = 13', 'x is isolated, so it travels into the other equation.', 'x está despejada, así que viaja a la otra ecuación.'),
      S('Distribute & solve', 'Distribuye y resuelve', '3y + 4 = 13 → y = 3', 'Distribute before combining.', 'Distribuye antes de combinar.'),
      S('Return for x', 'Regresa por x', 'x = 3 + 2 = 5', 'Use the simple relation for the last step.', 'Usa la relación simple para el paso final.'),
    ]),
  ],
  '5.3': [
    E('Example: 2x + y = 11, x − y = 4', 'Ejemplo: 2x + y = 11, x − y = 4', [
      S('Align and look', 'Alinea y observa', '+y faces −y', 'Opposites are begging to cancel.', 'Los opuestos piden cancelarse.'),
      S('Add the equations', 'Suma las ecuaciones', '3x = 15', 'y vanishes; one unknown remains.', 'y desaparece; queda una incógnita.'),
      S('Solve & return', 'Resuelve y regresa', 'x = 5 → y = 1', 'Either original equation yields y now.', 'Cualquiera de las ecuaciones originales da y ahora.'),
    ]),
    E('Example: making opposites', 'Ejemplo: crear opuestos', [
      S('The pair', 'La pareja', 'x + y = 6, 2x + 3y = 14', 'No coefficients are opposites yet — multiply one equation to create a pair that adds to zero.', 'Aún no hay coeficientes opuestos: multiplica una ecuación para crear una pareja que sume cero.'),
      S('Multiply the first by −2', 'Multiplica la primera por −2', '−2x − 2y = −12', 'Scaling an equation keeps its solutions.', 'Escalar una ecuación mantiene sus soluciones.'),
      S('Add', 'Suma', 'y = 2 → x = 4', 'Now x cancels cleanly.', 'Ahora x se cancela limpiamente.'),
    ]),
  ],
  '5.4': [
    E('Example: gym memberships', 'Ejemplo: membresías de gimnasio', [
      S('Two offers', 'Dos ofertas', 'A: $40 + $15/mo   B: $100 + $5/mo', 'Fixed fee plus monthly rate, twice.', 'Tarifa fija más mensualidad, dos veces.'),
      S('Set costs equal', 'Iguala los costos', '40 + 15m = 100 + 5m', 'Break-even asks: at how many months do both plans cost the same?', 'El equilibrio pregunta: ¿a los cuántos meses cuestan lo mismo ambos planes?'),
      S('Solve & decide', 'Resuelve y decide', '10m = 60 → m = 6 months', 'Under 6 months A wins; over, B wins.', 'Menos de 6 meses gana A; más, gana B.'),
    ]),
    E('Example: coffees and teas', 'Ejemplo: cafés y tés', [
      S('Two receipts', 'Dos recibos', '2c + t = 13,  c + 2t = 14', 'Two purchases, two unknowns, two equations.', 'Dos compras, dos incógnitas, dos ecuaciones.'),
      S('Add the receipts', 'Suma los recibos', '3c + 3t = 27 → c + t = 9', 'Adding simplified the whole system at once.', 'Sumar simplificó todo el sistema a la vez.'),
      S('Finish', 'Termina', 'c = 4, t = 5', 'A coffee is $4 and a tea is $5 — check both receipts.', 'Un café cuesta $4 y un té $5: comprueba ambos recibos.'),
    ]),
  ],
  '6.1': [
    E('Example: simplify (2³)² and 5⁴ ÷ 5', 'Ejemplo: simplifica (2³)² y 5⁴ ÷ 5', [
      S('Power of a power', 'Potencia de potencia', '(2³)² = 2⁶ = 64', 'Nested exponents multiply: 3 × 2.', 'Los exponentes anidados se multiplican: 3 × 2.'),
      S('Quotient of powers', 'Cociente de potencias', '5⁴ ÷ 5 = 5³ = 125', 'Same base division subtracts: 4 − 1.', 'La división de bases iguales resta: 4 − 1.'),
    ]),
    E('Example: doubling savings feel', 'Ejemplo: sentir el crecimiento', [
      S('Start', 'Inicio', '$50 doubling yearly: ×2, ×2, ×2', 'Repeated multiplication is what exponents compress.', 'La multiplicación repetida es lo que los exponentes comprimen.'),
      S('Compress with an exponent', 'Comprime con un exponente', '50 × 2³ = $400 after 3 years', 'The exponent counts the doublings.', 'El exponente cuenta las duplicaciones.'),
    ]),
  ],
  '6.2': [
    E('Example: (x − 2)(x + 5)', 'Ejemplo: (x − 2)(x + 5)', [
      S('The problem', 'El problema', '(x − 2)(x + 5)', 'Every term in the first binomial multiplies every term in the second.', 'Cada término del primer binomio multiplica a cada término del segundo.'),
      S('Distribute every term', 'Distribuye cada término', 'x² + 5x − 2x − 10', 'Multiply x and −2 across (x + 5), minding the negative sign.', 'Multiplica x y −2 por (x + 5), cuidando el signo negativo.'),
      S('Combine like terms', 'Combina términos semejantes', 'x² + 3x − 10', 'Only the middle pair combines.', 'Solo el par central se combina.'),
    ]),
    E('Example: subtract polynomials', 'Ejemplo: restar polinomios', [
      S('The problem', 'El problema', '(7x + 3) − (4x − 2)', 'The minus sign is a distributor in disguise.', 'El signo menos es un distribuidor disfrazado.'),
      S('Distribute the minus', 'Distribuye el menos', '7x + 3 − 4x + 2', '−( −2 ) becomes +2. This sign is the classic trap.', '−( −2 ) se convierte en +2. Este signo es la trampa clásica.'),
      S('Combine', 'Combina', '3x + 5', 'Like terms together, constants together.', 'Términos semejantes juntos, constantes juntas.'),
    ]),
  ],
  '6.3': [
    E('Example: factor 10x + 15', 'Ejemplo: factoriza 10x + 15', [
      S('Find the GCF', 'Halla el MCD', 'GCF(10x, 15) = 5', 'The largest factor living in both terms.', 'El mayor factor que vive en ambos términos.'),
      S('Divide each term', 'Divide cada término', '5(2x + 3)', 'What remains after removing 5 from each term goes inside.', 'Lo que queda tras quitar 5 a cada término va dentro.'),
      S('Check', 'Comprueba', '5 · 2x + 5 · 3 = 10x + 15 ✓', 'Redistributing must rebuild the original.', 'Redistribuir debe reconstruir el original.'),
    ]),
    E('Example: factor 3x² − 6x', 'Ejemplo: factoriza 3x² − 6x', [
      S('GCF includes variables', 'El MCD incluye variables', 'GCF = 3x', 'Take the lowest power of x that both terms share.', 'Toma la menor potencia de x que comparten ambos términos.'),
      S('Factor it out', 'Extráelo', '3x(x − 2)', 'Each term divided by 3x leaves the inside.', 'Cada término dividido entre 3x deja el interior.'),
    ]),
  ],
  '6.4': [
    E('Example: factor x² − 7x + 12', 'Ejemplo: factoriza x² − 7x + 12', [
      S('Set the puzzle', 'Plantea el rompecabezas', 'need: multiply to 12, add to −7', 'With positive c and negative b, both numbers are negative.', 'Con c positivo y b negativo, ambos números son negativos.'),
      S('Find the pair', 'Halla el par', '−3 × −4 = 12,  −3 + −4 = −7', 'List factor pairs of 12; the sum selects the winner.', 'Enumera pares de factores de 12; la suma elige el ganador.'),
      S('Write & check', 'Escribe y comprueba', '(x − 3)(x − 4)', 'Distribute the two binomials to confirm: x² − 4x − 3x + 12 = x² − 7x + 12 ✓.', 'Distribuye los dos binomios para confirmar: x² − 4x − 3x + 12 = x² − 7x + 12 ✓.'),
    ]),
    E('Example: factor x² + 2x − 15', 'Ejemplo: factoriza x² + 2x − 15', [
      S('Negative c changes the game', 'La c negativa cambia el juego', 'opposite signs; difference is b = 2', 'The pair multiplies to a negative, so signs differ.', 'El par multiplica a negativo, así que los signos difieren.'),
      S('Find the pair', 'Halla el par', '5 × −3 = −15,  5 + −3 = 2', 'The larger-magnitude number takes b\'s sign.', 'El número de mayor magnitud toma el signo de b.'),
      S('Write the factors', 'Escribe los factores', '(x + 5)(x − 3)', 'Expand to check: x² + 2x − 15 ✓.', 'Expande para comprobar: x² + 2x − 15 ✓.'),
    ]),
  ],
}
