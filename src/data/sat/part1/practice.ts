// Endless practice generators for Algebra I · Part 1 (Units 1–6 numeric skills not already in src/data/practice.ts).
import type { Question } from '../../../types'
import type { Rand } from '../../../assessmentLogic'
import { int, n, term, par, coef, make, undo } from '../practiceKit'

const pick = <T>(rand: Rand, xs: readonly T[]): T => xs[int(rand, 0, xs.length - 1)]

// Bounded O(1) non-zero integer picker (no while loop).
const nz = (rand: Rand, lo: number, hi: number): number => {
  const negCount = lo < 0 ? Math.min(0, hi + 1) - lo : 0
  const posCount = hi > 0 ? hi - Math.max(0, lo - 1) : 0
  const k = int(rand, 0, negCount + posCount - 1)
  return k < negCount ? lo + k : Math.max(1, lo) + (k - negCount)
}

const vTerm = (k: number, v: string): string =>
  k === 1 ? ` + ${v}` : k === -1 ? ` − ${v}` : k > 0 ? ` + ${k}${v}` : ` − ${-k}${v}`

const evalLin = (m: number, x: number, b: number): string => {
  if (m === 1) return b === 0 ? n(x) : `${n(x)}${term(b)} = ${n(x + b)}`
  if (m === -1) {
    if (x >= 0) return b === 0 ? n(-x) : `${n(-x)}${term(b)} = ${n(-x + b)}`
    return b === 0 ? `−(${n(x)}) = ${n(-x)}` : `−(${n(x)})${term(b)} = ${n(-x)}${term(b)} = ${n(-x + b)}`
  }
  return b === 0 ? `${n(m)}(${n(x)}) = ${n(m * x)}` : `${n(m)}(${n(x)})${term(b)} = ${n(m * x)}${term(b)} = ${n(m * x + b)}`
}

const SUP_DIG = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const sup = (v: number): string => [...String(v)].map(c => SUP_DIG[Number(c)]).join('')

const FLIP: Record<string, string> = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }

// 1.1 Integers & the Number Line: signed addition, signed subtraction, or distance |a − b|.
function integersNumberLine(rand: Rand = Math.random): Question {
  const s = 'integers-number-line'
  switch (int(rand, 0, 2)) {
    case 0: {
      const d = int(rand, 2, 20), lo = int(rand, -15, 12 - Math.min(d, 12)), hi = lo + d
      const [a, b] = int(rand, 0, 1) ? [lo, hi] : [hi, lo]
      return make(s, [
        `Find the distance between ${n(a)} and ${n(b)} on the number line.`,
        `Halla la distancia entre ${n(a)} y ${n(b)} en la recta numérica.`,
      ], n(d), [
        `Distance is |${n(a)} − ${par(b)}| = |${n(a - b)}| = ${d}.`,
        `La distancia es |${n(a)} − ${par(b)}| = |${n(a - b)}| = ${d}.`,
      ])
    }
    case 1: {
      const a = nz(rand, -15, 15)
      const b = a > 0 ? -int(rand, 1, 15) : nz(rand, -15, 15)
      const ans = a + b, steps = Math.abs(b)
      const uEn = steps === 1 ? 'unit' : 'units', uEs = steps === 1 ? 'unidad' : 'unidades'
      return make(s, [
        `Compute ${n(a)} + ${par(b)}.`,
        `Calcula ${n(a)} + ${par(b)}.`,
      ], n(ans), [
        `Start at ${n(a)} and move ${steps} ${uEn} ${b > 0 ? 'right' : 'left'}: ${n(a)} + ${par(b)} = ${n(ans)}.`,
        `Empieza en ${n(a)} y muévete ${steps} ${uEs} a la ${b > 0 ? 'derecha' : 'izquierda'}: ${n(a)} + ${par(b)} = ${n(ans)}.`,
      ])
    }
    default: {
      const a = int(rand, -15, 15)
      const b = a >= 0 ? pick(rand, [-12, -10, -9, -8, -7, -6, -5, -4, -3, -2, -1, a + 2, a + 4, a + 6]) : nz(rand, -15, 15)
      const ans = a - b
      const uEn = b === 1 ? 'unit' : 'units', uEs = b === 1 ? 'unidad' : 'unidades'
      return make(s, [
        `Compute ${n(a)} − ${par(b)}.`,
        `Calcula ${n(a)} − ${par(b)}.`,
      ], n(ans), b < 0
        ? [
          `Subtracting ${n(b)} is the same as adding ${-b}: ${n(a)} − ${par(b)} = ${n(a)} + ${-b} = ${n(ans)}.`,
          `Restar ${n(b)} equivale a sumar ${-b}: ${n(a)} − ${par(b)} = ${n(a)} + ${-b} = ${n(ans)}.`,
        ]
        : [
          `Start at ${n(a)} and move ${b} ${uEn} left: ${n(a)} − ${b} = ${n(ans)}.`,
          `Empieza en ${n(a)} y muévete ${b} ${uEs} a la izquierda: ${n(a)} − ${b} = ${n(ans)}.`,
        ])
    }
  }
}

// 1.3 Variables & Expressions: evaluate ax + b or ax² + b at a signed integer x.
function variablesExpressions(rand: Rand = Math.random): Question {
  const s = 'variables-expressions'
  if (int(rand, 0, 1) === 0) {
    const a = pick(rand, [-7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8])
    const b = nz(rand, -12, 12), x = nz(rand, -6, 6), ans = a * x + b
    const expr = `${coef(a)}x${term(b)}`
    return make(s, [
      `Find the value of ${expr} when x = ${n(x)}.`,
      `Halla el valor de ${expr} cuando x = ${n(x)}.`,
    ], n(ans), [
      `Substitute x = ${n(x)}: ${evalLin(a, x, b)}.`,
      `Sustituye x = ${n(x)}: ${evalLin(a, x, b)}.`,
    ])
  }
  const a = pick(rand, [-4, -3, -2, 1, 2, 3, 4, 5])
  const b = nz(rand, -15, 15), x = nz(rand, -5, 5), sq = x * x, prod = a * sq, ans = prod + b
  const expr = `${coef(a)}x²${term(b)}`
  return make(s, [
    `Find the value of ${expr} when x = ${n(x)}.`,
    `Halla el valor de ${expr} cuando x = ${n(x)}.`,
  ], n(ans), a === 1
    ? [
      `Square x first: ${par(x)}² = ${sq}. Then combine: ${sq}${term(b)} = ${n(ans)}.`,
      `Eleva x al cuadrado primero: ${par(x)}² = ${sq}. Luego combina: ${sq}${term(b)} = ${n(ans)}.`,
    ]
    : [
      `Square x first: ${par(x)}² = ${sq}. Multiply by ${n(a)}: ${n(a)}(${sq}) = ${n(prod)}. Then combine: ${n(prod)}${term(b)} = ${n(ans)}.`,
      `Eleva x al cuadrado primero: ${par(x)}² = ${sq}. Multiplica por ${n(a)}: ${n(a)}(${sq}) = ${n(prod)}. Luego combina: ${n(prod)}${term(b)} = ${n(ans)}.`,
    ])
}

// 2.4 Equations from Word Problems: fixed fee + per-unit rate = total -> exact integer count.
const EQ_WORD_CTX: readonly {
  fixed: [number, number]
  rate: [number, number]
  ask: (fixed: number, rate: number, total: number) => [string, string]
}[] = [
  {
    fixed: [15, 60], rate: [8, 25],
    ask: (f, r, t) => [
      `A gym charges a $${f} sign-up fee plus $${r} per month. If the total cost is $${t}, how many months did the membership last?`,
      `Un gimnasio cobra $${f} de inscripción más $${r} al mes. Si el costo total es $${t}, ¿cuántos meses duró la membresía?`,
    ],
  },
  {
    fixed: [25, 80], rate: [15, 45],
    ask: (f, r, t) => [
      `A repair service charges a $${f} visit fee plus $${r} per hour. If the final bill is $${t}, how many hours did the job take?`,
      `Un servicio técnico cobra $${f} por la visita más $${r} por hora. Si la factura final es $${t}, ¿cuántas horas duró el trabajo?`,
    ],
  },
  {
    fixed: [10, 50], rate: [4, 18],
    ask: (f, r, t) => [
      `A print shop charges a $${f} setup fee plus $${r} per poster. If an order costs $${t}, how many posters were printed?`,
      `Una imprenta cobra $${f} de preparación más $${r} por cartel. Si un pedido cuesta $${t}, ¿cuántos carteles se imprimieron?`,
    ],
  },
  {
    fixed: [12, 40], rate: [5, 16],
    ask: (f, r, t) => [
      `A kayak rental charges a $${f} deposit plus $${r} per hour. If the total paid is $${t}, how many hours was the kayak rented?`,
      `Un alquiler de kayak cobra $${f} de depósito más $${r} por hora. Si el total pagado es $${t}, ¿cuántas horas se alquiló el kayak?`,
    ],
  },
]

function equationWordProblems(rand: Rand = Math.random): Question {
  const ctx = pick(rand, EQ_WORD_CTX)
  const fixed = int(rand, ctx.fixed[0], ctx.fixed[1])
  const rate = int(rand, ctx.rate[0], ctx.rate[1])
  const x = int(rand, 3, 18), diff = rate * x, total = fixed + diff
  return make('equation-word-problems', ctx.ask(fixed, rate, total), n(x), [
    `Model the total as ${fixed} + ${rate}x = ${total}. Subtract ${fixed} from both sides: ${rate}x = ${diff}. Divide by ${rate}: x = ${diff} ÷ ${rate} = ${x}.`,
    `Modela el total como ${fixed} + ${rate}x = ${total}. Resta ${fixed} en ambos lados: ${rate}x = ${diff}. Divide entre ${rate}: x = ${diff} ÷ ${rate} = ${x}.`,
  ])
}

// 3.1 Graphing Inequalities: smallest or greatest integer satisfying x > c, x ≥ c, x < c, or x ≤ c.
function graphInequalities(rand: Rand = Math.random): Question {
  const s = 'graph-inequalities', c = int(rand, -20, 20)
  switch (int(rand, 0, 3)) {
    case 0: {
      const ans = c + 1
      return make(s, [
        `Find the smallest integer that satisfies x > ${n(c)}.`,
        `Halla el menor entero que cumple x > ${n(c)}.`,
      ], n(ans), [
        `Strict > excludes ${n(c)} itself (open circle), so the smallest integer greater than ${n(c)} is ${n(c)} + 1 = ${n(ans)}.`,
        `El símbolo estricto > excluye al propio ${n(c)} (círculo abierto), así que el menor entero mayor que ${n(c)} es ${n(c)} + 1 = ${n(ans)}.`,
      ])
    }
    case 1:
      return make(s, [
        `Find the smallest integer that satisfies x ≥ ${n(c)}.`,
        `Halla el menor entero que cumple x ≥ ${n(c)}.`,
      ], n(c), [
        `Inclusive ≥ includes the boundary (closed circle), so ${n(c)} itself is the smallest integer satisfying x ≥ ${n(c)}.`,
        `El símbolo inclusivo ≥ incluye el extremo (círculo cerrado), así que el propio ${n(c)} es el menor entero que cumple x ≥ ${n(c)}.`,
      ])
    case 2: {
      const ans = c - 1
      return make(s, [
        `Find the greatest integer that satisfies x < ${n(c)}.`,
        `Halla el mayor entero que cumple x < ${n(c)}.`,
      ], n(ans), [
        `Strict < excludes ${n(c)} itself (open circle), so the greatest integer less than ${n(c)} is ${n(c)} − 1 = ${n(ans)}.`,
        `El símbolo estricto < excluye al propio ${n(c)} (círculo abierto), así que el mayor entero menor que ${n(c)} es ${n(c)} − 1 = ${n(ans)}.`,
      ])
    }
    default:
      return make(s, [
        `Find the greatest integer that satisfies x ≤ ${n(c)}.`,
        `Halla el mayor entero que cumple x ≤ ${n(c)}.`,
      ], n(c), [
        `Inclusive ≤ includes the boundary (closed circle), so ${n(c)} itself is the greatest integer satisfying x ≤ ${n(c)}.`,
        `El símbolo inclusivo ≤ incluye el extremo (círculo cerrado), así que el propio ${n(c)} es el mayor entero que cumple x ≤ ${n(c)}.`,
      ])
  }
}

// 3.2 Solving Inequalities (the Sign Flip): boundary value k or extreme integer of ax + b < c (with negative a cases).
function solveInequalities(rand: Rand = Math.random): Question {
  const s = 'solve-inequalities'
  const a = pick(rand, [-6, -5, -4, -3, -2, 2, 3, 4, 5, 6])
  const k = int(rand, -10, 10), b = nz(rand, -15, 15), c = a * k + b, rhs = a * k
  const rel = pick(rand, ['<', '≤', '>', '≥'])
  const finalRel = a < 0 ? FLIP[rel] : rel
  const ineq = `${coef(a)}x${term(b)} ${rel} ${n(c)}`
  const [uEn, uEs] = undo(b)
  const stepEn = a < 0
    ? `${uEn}: ${coef(a)}x ${rel} ${n(rhs)}. Divide both sides by ${n(a)} and flip the sign: x ${finalRel} ${n(k)}.`
    : `${uEn}: ${coef(a)}x ${rel} ${n(rhs)}. Divide both sides by ${a} (sign stays the same): x ${finalRel} ${n(k)}.`
  const stepEs = a < 0
    ? `${uEs}: ${coef(a)}x ${rel} ${n(rhs)}. Divide ambos lados entre ${n(a)} e invierte el signo: x ${finalRel} ${n(k)}.`
    : `${uEs}: ${coef(a)}x ${rel} ${n(rhs)}. Divide ambos lados entre ${a} (el signo no cambia): x ${finalRel} ${n(k)}.`

  if (int(rand, 0, 1) === 0) {
    return make(s, [
      `The inequality ${ineq} simplifies to x ${finalRel} k. Find k.`,
      `La desigualdad ${ineq} se simplifica a x ${finalRel} k. Halla k.`,
    ], n(k), [
      `${stepEn} So k = ${n(k)}.`,
      `${stepEs} Así que k = ${n(k)}.`,
    ])
  }

  const isLower = finalRel === '>' || finalRel === '≥'
  const strict = finalRel === '>' || finalRel === '<'
  const ans = strict ? (isLower ? k + 1 : k - 1) : k
  const tailEn = strict
    ? ` Since ${n(k)} is excluded, the ${isLower ? 'smallest' : 'greatest'} integer is ${n(k)} ${isLower ? '+' : '−'} 1 = ${n(ans)}.`
    : ` Since ${n(k)} is included, the ${isLower ? 'smallest' : 'greatest'} integer is ${n(ans)}.`
  const tailEs = strict
    ? ` Como ${n(k)} queda excluido, el ${isLower ? 'menor' : 'mayor'} entero es ${n(k)} ${isLower ? '+' : '−'} 1 = ${n(ans)}.`
    : ` Como ${n(k)} está incluido, el ${isLower ? 'menor' : 'mayor'} entero es ${n(ans)}.`
  return make(s, [
    `Find the ${isLower ? 'smallest' : 'greatest'} integer x that satisfies ${ineq}.`,
    `Halla el ${isLower ? 'menor' : 'mayor'} entero x que cumple ${ineq}.`,
  ], n(ans), [stepEn + tailEn, stepEs + tailEs])
}

// 3.3 Compound Inequalities: count of integers or endpoint of a clean three-part inequality a ≤ mx + b ≤ c.
function compoundInequalities(rand: Rand = Math.random): Question {
  const s = 'compound-inequalities'
  const lo = int(rand, -6, 4), span = int(rand, 3, 9), hi = lo + span
  const m = int(rand, 2, 5), b = nz(rand, -10, 10)
  const left = m * lo + b, right = m * hi + b
  const u3En = b > 0 ? `Subtract ${b} from all three parts` : `Add ${-b} to all three parts`
  const u3Es = b > 0 ? `Resta ${b} en las tres partes` : `Suma ${-b} en las tres partes`

  if (int(rand, 0, 1) === 0) {
    const r1 = pick(rand, ['≤', '<']), r2 = pick(rand, ['≤', '<'])
    const first = r1 === '≤' ? lo : lo + 1, last = r2 === '≤' ? hi : hi - 1, count = last - first + 1
    const ineq = `${n(left)} ${r1} ${m}x${term(b)} ${r2} ${n(right)}`
    return make(s, [
      `How many integers x satisfy ${ineq}?`,
      `¿Cuántos enteros x cumplen ${ineq}?`,
    ], n(count), [
      `${u3En}: ${n(m * lo)} ${r1} ${m}x ${r2} ${n(m * hi)}. Divide all three parts by ${m}: ${n(lo)} ${r1} x ${r2} ${n(hi)}. Counting from ${n(first)} to ${n(last)} gives ${n(last)} − ${par(first)} + 1 = ${count}.`,
      `${u3Es}: ${n(m * lo)} ${r1} ${m}x ${r2} ${n(m * hi)}. Divide las tres partes entre ${m}: ${n(lo)} ${r1} x ${r2} ${n(hi)}. Contar desde ${n(first)} hasta ${n(last)} da ${n(last)} − ${par(first)} + 1 = ${count}.`,
    ])
  }

  const askUpper = int(rand, 0, 1) === 1, ans = askUpper ? hi : lo, target = askUpper ? 'q' : 'p'
  const ineq = `${n(left)} ≤ ${m}x${term(b)} ≤ ${n(right)}`
  return make(s, [
    `Rewrite ${ineq} in the form p ≤ x ≤ q. Find ${target}.`,
    `Reescribe ${ineq} en la forma p ≤ x ≤ q. Halla ${target}.`,
  ], n(ans), [
    `${u3En}: ${n(m * lo)} ≤ ${m}x ≤ ${n(m * hi)}. Divide all three parts by ${m}: ${n(lo)} ≤ x ≤ ${n(hi)}, so ${target} = ${n(ans)}.`,
    `${u3Es}: ${n(m * lo)} ≤ ${m}x ≤ ${n(m * hi)}. Divide las tres partes entre ${m}: ${n(lo)} ≤ x ≤ ${n(hi)}, así que ${target} = ${n(ans)}.`,
  ])
}

// 3.4 Inequality Word Problems: maximum whole items within a budget $L, or minimum items to reach at least $L.
function inequalityWordProblems(rand: Rand = Math.random): Question {
  const s = 'inequality-word-problems'
  if (int(rand, 0, 1) === 0) {
    const price = int(rand, 4, 15), ans = int(rand, 3, 14), rem = int(rand, 1, price - 1)
    const hasFee = int(rand, 0, 1) === 1, fee = hasFee ? int(rand, 10, 40) : 0
    const avail = price * ans + rem, limit = fee + avail
    if (hasFee) {
      return make(s, [
        `You have a $${limit} budget. Shipping is $${fee} and each book costs $${price}. What is the maximum number of whole books you can buy?`,
        `Tienes un presupuesto de $${limit}. El envío cuesta $${fee} y cada libro cuesta $${price}. ¿Cuál es el número máximo de libros enteros que puedes comprar?`,
      ], n(ans), [
        `Model as ${fee} + ${price}x ≤ ${limit}. Subtract ${fee}: ${price}x ≤ ${avail}. Since ${price} × ${ans} = ${price * ans} ≤ ${avail} and ${price} × ${ans + 1} = ${price * (ans + 1)} > ${avail}, round down to ${ans}.`,
        `Modela como ${fee} + ${price}x ≤ ${limit}. Resta ${fee}: ${price}x ≤ ${avail}. Como ${price} × ${ans} = ${price * ans} ≤ ${avail} y ${price} × ${ans + 1} = ${price * (ans + 1)} > ${avail}, redondea hacia abajo a ${ans}.`,
      ])
    }
    return make(s, [
      `You have at most $${limit} to spend on snacks that cost $${price} each. What is the maximum number of whole snacks you can buy?`,
      `Tienes como máximo $${limit} para gastar en meriendas que cuestan $${price} cada una. ¿Cuál es el número máximo de meriendas enteras que puedes comprar?`,
    ], n(ans), [
      `Model as ${price}x ≤ ${limit}. Since ${price} × ${ans} = ${price * ans} ≤ ${limit} and ${price} × ${ans + 1} = ${price * (ans + 1)} > ${limit}, round down to ${ans}.`,
      `Modela como ${price}x ≤ ${limit}. Como ${price} × ${ans} = ${price * ans} ≤ ${limit} y ${price} × ${ans + 1} = ${price * (ans + 1)} > ${limit}, redondea hacia abajo a ${ans}.`,
    ])
  }

  const rate = int(rand, 6, 30), ans = int(rand, 4, 15), shortBy = int(rand, 1, rate - 1)
  const hasStart = int(rand, 0, 1) === 1, start = hasStart ? int(rand, 20, 80) : 0
  const need = rate * (ans - 1) + shortBy, goal = start + need
  if (hasStart) {
    return make(s, [
      `You already have $${start} saved and add $${rate} each week. What is the minimum number of full weeks needed to have at least $${goal}?`,
      `Ya tienes $${start} ahorrados y sumas $${rate} cada semana. ¿Cuál es el número mínimo de semanas completas necesarias para tener al menos $${goal}?`,
    ], n(ans), [
      `Model as ${start} + ${rate}w ≥ ${goal}. Subtract ${start}: ${rate}w ≥ ${need}. Since ${rate} × ${ans - 1} = ${rate * (ans - 1)} < ${need} and ${rate} × ${ans} = ${rate * ans} ≥ ${need}, round up to ${ans}.`,
      `Modela como ${start} + ${rate}w ≥ ${goal}. Resta ${start}: ${rate}w ≥ ${need}. Como ${rate} × ${ans - 1} = ${rate * (ans - 1)} < ${need} y ${rate} × ${ans} = ${rate * ans} ≥ ${need}, redondea hacia arriba a ${ans}.`,
    ])
  }
  return make(s, [
    `A club sells tickets for $${rate} each and needs to raise at least $${goal}. What is the minimum number of tickets they must sell?`,
    `Un club vende entradas a $${rate} cada una y necesita recaudar al menos $${goal}. ¿Cuál es el número mínimo de entradas que debe vender?`,
  ], n(ans), [
    `Model as ${rate}t ≥ ${goal}. Since ${rate} × ${ans - 1} = ${rate * (ans - 1)} < ${goal} and ${rate} × ${ans} = ${rate * ans} ≥ ${goal}, round up to ${ans}.`,
    `Modela como ${rate}t ≥ ${goal}. Como ${rate} × ${ans - 1} = ${rate * (ans - 1)} < ${goal} y ${rate} × ${ans} = ${rate * ans} ≥ ${goal}, redondea hacia arriba a ${ans}.`,
  ])
}

// 4.1 Coordinate Plane: horizontal/vertical distance or integer midpoint x/y coordinate.
function coordinatePlane(rand: Rand = Math.random): Question {
  const s = 'coordinate-plane'
  switch (int(rand, 0, 2)) {
    case 0: {
      const y = int(rand, -8, 8), lo = int(rand, -10, 5), d = int(rand, 2, 15), hi = lo + d
      const [x1, x2] = int(rand, 0, 1) ? [lo, hi] : [hi, lo]
      return make(s, [
        `Find the distance between the points (${n(x1)}, ${n(y)}) and (${n(x2)}, ${n(y)}).`,
        `Halla la distancia entre los puntos (${n(x1)}, ${n(y)}) y (${n(x2)}, ${n(y)}).`,
      ], n(d), [
        `Both points share y = ${n(y)}, so find the horizontal distance: |${n(x2)} − ${par(x1)}| = |${n(x2 - x1)}| = ${d}.`,
        `Ambos puntos comparten y = ${n(y)}, así que halla la distancia horizontal: |${n(x2)} − ${par(x1)}| = |${n(x2 - x1)}| = ${d}.`,
      ])
    }
    case 1: {
      const x = int(rand, -8, 8), lo = int(rand, -10, 5), d = int(rand, 2, 15), hi = lo + d
      const [y1, y2] = int(rand, 0, 1) ? [lo, hi] : [hi, lo]
      return make(s, [
        `Find the distance between the points (${n(x)}, ${n(y1)}) and (${n(x)}, ${n(y2)}).`,
        `Halla la distancia entre los puntos (${n(x)}, ${n(y1)}) y (${n(x)}, ${n(y2)}).`,
      ], n(d), [
        `Both points share x = ${n(x)}, so find the vertical distance: |${n(y2)} − ${par(y1)}| = |${n(y2 - y1)}| = ${d}.`,
        `Ambos puntos comparten x = ${n(x)}, así que halla la distancia vertical: |${n(y2)} − ${par(y1)}| = |${n(y2 - y1)}| = ${d}.`,
      ])
    }
    default: {
      const mx = int(rand, -6, 6), my = int(rand, -6, 6), dx = nz(rand, -6, 6), dy = nz(rand, -6, 6)
      const x1 = mx - dx, x2 = mx + dx, y1 = my - dy, y2 = my + dy
      const askX = int(rand, 0, 1) === 1, axis = askX ? 'x' : 'y'
      const v1 = askX ? x1 : y1, v2 = askX ? x2 : y2, ans = askX ? mx : my
      return make(s, [
        `Find the ${axis}-coordinate of the midpoint between (${n(x1)}, ${n(y1)}) and (${n(x2)}, ${n(y2)}).`,
        `Halla la coordenada ${axis} del punto medio entre (${n(x1)}, ${n(y1)}) y (${n(x2)}, ${n(y2)}).`,
      ], n(ans), [
        `Average the ${axis}-coordinates: (${n(v1)} + ${par(v2)}) ÷ 2 = ${n(v1 + v2)} ÷ 2 = ${n(ans)}.`,
        `Promedia las coordenadas ${axis}: (${n(v1)} + ${par(v2)}) ÷ 2 = ${n(v1 + v2)} ÷ 2 = ${n(ans)}.`,
      ])
    }
  }
}

// 4.3 Slope-Intercept Form: given y = mx + b, find y at x = k, the y-intercept, or the x-intercept.
function slopeIntercept(rand: Rand = Math.random): Question {
  const s = 'slope-intercept'
  switch (int(rand, 0, 2)) {
    case 0: {
      const m = nz(rand, -6, 6), b = nz(rand, -12, 12), k = nz(rand, -5, 6), y = m * k + b
      const line = `y = ${coef(m)}x${term(b)}`, step = evalLin(m, k, b)
      return make(s, [
        `For the line ${line}, find y when x = ${n(k)}.`,
        `Para la recta ${line}, halla y cuando x = ${n(k)}.`,
      ], n(y), [
        `Substitute x = ${n(k)}: y = ${step}.`,
        `Sustituye x = ${n(k)}: y = ${step}.`,
      ])
    }
    case 1: {
      const m = nz(rand, -7, 7), b = nz(rand, -15, 15)
      const line = `y = ${coef(m)}x${term(b)}`
      return make(s, [
        `Find the y-intercept of the line ${line}.`,
        `Halla el intercepto en y de la recta ${line}.`,
      ], n(b), [
        `In y = mx + b, setting x = 0 gives the constant term b = ${n(b)}.`,
        `En y = mx + b, poner x = 0 da el término constante b = ${n(b)}.`,
      ])
    }
    default: {
      const m = nz(rand, -5, 5), xInt = nz(rand, -8, 8), b = -m * xInt
      const line = `y = ${coef(m)}x${term(b)}`, [uEn, uEs] = undo(b)
      return make(s, [
        `Find the x-intercept of the line ${line}.`,
        `Halla el intercepto en x de la recta ${line}.`,
      ], n(xInt), m === 1
        ? [
          `Set y = 0: x${term(b)} = 0. ${uEn}: x = ${n(xInt)}.`,
          `Pon y = 0: x${term(b)} = 0. ${uEs}: x = ${n(xInt)}.`,
        ]
        : [
          `Set y = 0: ${coef(m)}x${term(b)} = 0. ${uEn}: ${coef(m)}x = ${n(-b)}. Divide by ${n(m)}: x = ${n(xInt)}.`,
          `Pon y = 0: ${coef(m)}x${term(b)} = 0. ${uEs}: ${coef(m)}x = ${n(-b)}. Divide entre ${n(m)}: x = ${n(xInt)}.`,
        ])
    }
  }
}

// 4.4 Writing Equations: given slope + point or two points (none on y-axis), find the y-intercept b.
function writingEquations(rand: Rand = Math.random): Question {
  const s = 'writing-equations'
  if (int(rand, 0, 1) === 0) {
    const m = nz(rand, -6, 6), b = int(rand, -12, 12), x1 = nz(rand, -6, 6), prod = m * x1, y1 = prod + b
    return make(s, [
      `A line has slope ${n(m)} and passes through (${n(x1)}, ${n(y1)}). Find its y-intercept b.`,
      `Una recta tiene pendiente ${n(m)} y pasa por (${n(x1)}, ${n(y1)}). Halla su intercepto en y, b.`,
    ], n(b), [
      `Substitute m = ${n(m)} and (${n(x1)}, ${n(y1)}) into y = mx + b: ${n(y1)} = ${n(prod)} + b. Solve for b: b = ${n(y1)} − ${par(prod)} = ${n(b)}.`,
      `Sustituye m = ${n(m)} y (${n(x1)}, ${n(y1)}) en y = mx + b: ${n(y1)} = ${n(prod)} + b. Despeja b: b = ${n(y1)} − ${par(prod)} = ${n(b)}.`,
    ])
  }

  const m = nz(rand, -5, 5), b = int(rand, -10, 10), x1 = nz(rand, -5, 4)
  const rawRun = int(rand, 1, 5), run = x1 + rawRun === 0 ? rawRun + 1 : rawRun
  const x2 = x1 + run, y1 = m * x1 + b, y2 = m * x2 + b, rise = y2 - y1, prod = m * x1
  return make(s, [
    `A line passes through (${n(x1)}, ${n(y1)}) and (${n(x2)}, ${n(y2)}). Find its y-intercept b.`,
    `Una recta pasa por (${n(x1)}, ${n(y1)}) y (${n(x2)}, ${n(y2)}). Halla su intercepto en y, b.`,
  ], n(b), [
    `Find the slope first: m = (${n(y2)} − ${par(y1)}) ÷ (${n(x2)} − ${par(x1)}) = ${n(rise)} ÷ ${run} = ${n(m)}. Substitute (${n(x1)}, ${n(y1)}) into y = mx + b: ${n(y1)} = ${n(prod)} + b, so b = ${n(y1)} − ${par(prod)} = ${n(b)}.`,
    `Halla primero la pendiente: m = (${n(y2)} − ${par(y1)}) ÷ (${n(x2)} − ${par(x1)}) = ${n(rise)} ÷ ${run} = ${n(m)}. Sustituye (${n(x1)}, ${n(y1)}) en y = mx + b: ${n(y1)} = ${n(prod)} + b, así que b = ${n(y1)} − ${par(prod)} = ${n(b)}.`,
  ])
}

// 5.1 Systems by Graphing: intersection (x, y) of two lines y = m₁x + b₁ and y = m₂x + b₂.
const SLOPES = [-4, -3, -2, -1, 1, 2, 3, 4] as const

function systemsGraphing(rand: Rand = Math.random): Question {
  const x = int(rand, -6, 6), y = int(rand, -8, 8)
  const m1 = pick(rand, SLOPES), m2 = pick(rand, SLOPES.filter(v => v !== m1))
  const b1 = y - m1 * x, b2 = y - m2 * x
  const line1 = `y = ${coef(m1)}x${term(b1)}`, line2 = `y = ${coef(m2)}x${term(b2)}`
  const [hiM, hiB, loM, loB] = m1 > m2 ? [m1, b1, m2, b2] : [m2, b2, m1, b1]
  const dm = hiM - loM, db = loB - hiB
  const askY = int(rand, 0, 1) === 1, ans = askY ? y : x
  const findXEn = dm === 1
    ? `Combining terms gives x = ${n(x)}.`
    : `Combining terms gives ${dm}x = ${n(db)}, so x = ${n(x)}.`
  const findXEs = dm === 1
    ? `Al reunir términos queda x = ${n(x)}.`
    : `Al reunir términos queda ${dm}x = ${n(db)}, así que x = ${n(x)}.`
  const findYEn = askY ? ` Substitute into the first line: y = ${evalLin(m1, x, b1)}.` : ''
  const findYEs = askY ? ` Sustituye en la primera recta: y = ${evalLin(m1, x, b1)}.` : ''

  return make('systems-graphing', [
    `Two lines, ${line1} and ${line2}, intersect at a point (x, y). Find the ${askY ? 'y' : 'x'}-coordinate of their intersection.`,
    `Dos rectas, ${line1} e ${line2}, se cruzan en un punto (x, y). Halla la coordenada ${askY ? 'y' : 'x'} de su intersección.`,
  ], n(ans), [
    `Set the right sides equal: ${coef(hiM)}x${term(hiB)} = ${coef(loM)}x${term(loB)}. ${findXEn}${findYEn}`,
    `Iguala los lados derechos: ${coef(hiM)}x${term(hiB)} = ${coef(loM)}x${term(loB)}. ${findXEs}${findYEs}`,
  ])
}

// 5.2 Substitution: system with isolated y = ax + b and cx + dy = e -> find x or y.
function substitution(rand: Rand = Math.random): Question {
  const x = int(rand, -6, 6), y = int(rand, -8, 8)
  const a = pick(rand, SLOPES), b = y - a * x, c = pick(rand, SLOPES)
  const d = pick(rand, SLOPES.filter(v => c + v * a !== 0))
  const e = c * x + d * y, k = c + d * a, db = d * b, rhs = e - db
  const eq1 = `y = ${coef(a)}x${term(b)}`, eq2 = `${coef(c)}x${vTerm(d, 'y')} = ${n(e)}`
  const askY = int(rand, 0, 1) === 1, ans = askY ? y : x

  let solveEn: string, solveEs: string
  if (db === 0) {
    solveEn = k === 1
      ? `Substitute ${eq1} into ${eq2}: x = ${n(x)}.`
      : `Substitute ${eq1} into ${eq2}: ${coef(k)}x = ${n(e)}. Divide by ${n(k)}: x = ${n(x)}.`
    solveEs = k === 1
      ? `Sustituye ${eq1} en ${eq2}: x = ${n(x)}.`
      : `Sustituye ${eq1} en ${eq2}: ${coef(k)}x = ${n(e)}. Divide entre ${n(k)}: x = ${n(x)}.`
  } else {
    const [uEn, uEs] = undo(db)
    solveEn = k === 1
      ? `Substitute ${eq1} into ${eq2}: x${term(db)} = ${n(e)}. ${uEn}: x = ${n(x)}.`
      : `Substitute ${eq1} into ${eq2}: ${coef(k)}x${term(db)} = ${n(e)}. ${uEn}: ${coef(k)}x = ${n(rhs)}. Divide by ${n(k)}: x = ${n(x)}.`
    solveEs = k === 1
      ? `Sustituye ${eq1} en ${eq2}: x${term(db)} = ${n(e)}. ${uEs}: x = ${n(x)}.`
      : `Sustituye ${eq1} en ${eq2}: ${coef(k)}x${term(db)} = ${n(e)}. ${uEs}: ${coef(k)}x = ${n(rhs)}. Divide entre ${n(k)}: x = ${n(x)}.`
  }

  const tailEn = askY ? ` Then y = ${evalLin(a, x, b)}.` : ''
  const tailEs = askY ? ` Luego y = ${evalLin(a, x, b)}.` : ''
  return make('substitution', [
    `In the system ${eq1} and ${eq2}, find ${askY ? 'y' : 'x'}.`,
    `En el sistema ${eq1} y ${eq2}, halla ${askY ? 'y' : 'x'}.`,
  ], n(ans), [solveEn + tailEn, solveEs + tailEs])
}

// 5.3 Elimination: aligned system ax + by = e and cx − by = f -> find x, y, or x + y.
function elimination(rand: Rand = Math.random): Question {
  const x = int(rand, -6, 8), y = int(rand, -6, 8)
  const a = int(rand, 1, 5), c = int(rand, 1, 5), b = int(rand, 1, 5)
  const e = a * x + b * y, f = c * x - b * y
  const eq1 = `${coef(a)}x${vTerm(b, 'y')} = ${n(e)}`, eq2 = `${coef(c)}x${vTerm(-b, 'y')} = ${n(f)}`
  const sumCoef = a + c, sumRhs = e + f, ax = a * x, byVal = e - ax
  const mode = int(rand, 0, 2)
  const target = mode === 0 ? 'x' : mode === 1 ? 'y' : 'x + y'
  const ans = mode === 0 ? x : mode === 1 ? y : x + y

  const step1En = `Add the two equations to eliminate y: ${sumCoef}x = ${n(e)} + ${par(f)} = ${n(sumRhs)}. Divide by ${sumCoef}: x = ${n(x)}.`
  const step1Es = `Suma las dos ecuaciones para eliminar y: ${sumCoef}x = ${n(e)} + ${par(f)} = ${n(sumRhs)}. Divide entre ${sumCoef}: x = ${n(x)}.`
  if (mode === 0) {
    return make('elimination', [
      `In the system ${eq1} and ${eq2}, find x.`,
      `En el sistema ${eq1} y ${eq2}, halla x.`,
    ], n(ans), [step1En, step1Es])
  }

  const step2En = ` Substitute x = ${n(x)} into ${eq1}: ${n(ax)}${vTerm(b, 'y')} = ${n(e)}, so ${coef(b)}y = ${n(e)} − ${par(ax)} = ${n(byVal)}${b > 1 ? `, giving y = ${n(y)}` : ''}.`
  const step2Es = ` Sustituye x = ${n(x)} en ${eq1}: ${n(ax)}${vTerm(b, 'y')} = ${n(e)}, así que ${coef(b)}y = ${n(e)} − ${par(ax)} = ${n(byVal)}${b > 1 ? `, luego y = ${n(y)}` : ''}.`
  const step3En = mode === 2 ? ` Therefore x + y = ${n(x)} + ${par(y)} = ${n(ans)}.` : ''
  const step3Es = mode === 2 ? ` Por tanto x + y = ${n(x)} + ${par(y)} = ${n(ans)}.` : ''
  return make('elimination', [
    `In the system ${eq1} and ${eq2}, find ${target}.`,
    `En el sistema ${eq1} y ${eq2}, halla ${target}.`,
  ], n(ans), [step1En + step2En + step3En, step1Es + step2Es + step3Es])
}

// 5.4 Systems Word Problems: two-item count + total-cost system -> exact integer count.
const SYS_COUNTS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] as const

const SYS_WORD_CTX: readonly {
  p2: [number, number]
  diff: [number, number]
  ask: (count: number, total: number, p1: number, p2: number, first: boolean) => [string, string]
}[] = [
  {
    p2: [6, 12], diff: [3, 10],
    ask: (cnt, tot, p1, p2, first) => [
      `A concert sold ${cnt} tickets for a total of $${tot}. VIP tickets cost $${p1} and regular tickets cost $${p2}. How many ${first ? 'VIP' : 'regular'} tickets were sold?`,
      `Un concierto vendió ${cnt} entradas por un total de $${tot}. Las entradas VIP cuestan $${p1} y las generales cuestan $${p2}. ¿Cuántas entradas ${first ? 'VIP' : 'generales'} se vendieron?`,
    ],
  },
  {
    p2: [3, 7], diff: [2, 6],
    ask: (cnt, tot, p1, p2, first) => [
      `A café sold ${cnt} drinks for a total of $${tot}. Lattes cost $${p1} and teas cost $${p2}. How many ${first ? 'lattes' : 'teas'} were sold?`,
      `Una cafetería vendió ${cnt} bebidas por un total de $${tot}. Los cafés con leche cuestan $${p1} y los tés cuestan $${p2}. ¿Cuántos ${first ? 'cafés con leche' : 'tés'} se vendieron?`,
    ],
  },
  {
    p2: [5, 10], diff: [3, 9],
    ask: (cnt, tot, p1, p2, first) => [
      `A bookstore sold ${cnt} books for a total of $${tot}. Hardcovers cost $${p1} and paperbacks cost $${p2}. How many ${first ? 'hardcovers' : 'paperbacks'} were sold?`,
      `Una librería vendió ${cnt} libros por un total de $${tot}. Los de tapa dura cuestan $${p1} y los de bolsillo cuestan $${p2}. ¿Cuántos libros ${first ? 'de tapa dura' : 'de bolsillo'} se vendieron?`,
    ],
  },
]

function systemsWordProblems(rand: Rand = Math.random): Question {
  const ctx = pick(rand, SYS_WORD_CTX)
  const x = pick(rand, SYS_COUNTS), y = pick(rand, SYS_COUNTS.filter(v => v !== x))
  const p2 = int(rand, ctx.p2[0], ctx.p2[1]), diffP = int(rand, ctx.diff[0], ctx.diff[1]), p1 = p2 + diffP
  const cnt = x + y, tot = p1 * x + p2 * y, base = p2 * cnt, rem = tot - base
  const askFirst = int(rand, 0, 1) === 1, ans = askFirst ? x : y
  const tailEn = askFirst ? '' : ` Then y = ${cnt} − ${x} = ${y}.`
  const tailEs = askFirst ? '' : ` Luego y = ${cnt} − ${x} = ${y}.`
  return make('systems-word-problems', ctx.ask(cnt, tot, p1, p2, askFirst), n(ans), [
    `Let x and y be the two counts: x + y = ${cnt} and ${p1}x + ${p2}y = ${tot}. Substitute y = ${cnt} − x: ${diffP}x + ${base} = ${tot}, so ${diffP}x = ${tot} − ${base} = ${rem} and x = ${x}.${tailEn}`,
    `Sean x e y las dos cantidades: x + y = ${cnt} y ${p1}x + ${p2}y = ${tot}. Sustituye y = ${cnt} − x: ${diffP}x + ${base} = ${tot}, así que ${diffP}x = ${tot} − ${base} = ${rem} y x = ${x}.${tailEs}`,
  ])
}

// 6.1 Exponent Rules: product rule, power of a power, or quotient rule -> find resulting exponent n.
const EXP_BASES = ['a', 'x', 'b', 'm', 'y'] as const

function exponentRules(rand: Rand = Math.random): Question {
  const s = 'exponent-rules', base = pick(rand, EXP_BASES)
  switch (int(rand, 0, 2)) {
    case 0: {
      const e1 = int(rand, 2, 9), e2 = int(rand, 2, 9), ans = e1 + e2
      return make(s, [
        `Find n: ${base}${sup(e1)} · ${base}${sup(e2)} = ${base}ⁿ.`,
        `Halla n: ${base}${sup(e1)} · ${base}${sup(e2)} = ${base}ⁿ.`,
      ], n(ans), [
        `Multiplying powers with the same base adds the exponents: ${e1} + ${e2} = ${ans}, so n = ${ans}.`,
        `Al multiplicar potencias con la misma base se suman los exponentes: ${e1} + ${e2} = ${ans}, así que n = ${ans}.`,
      ])
    }
    case 1: {
      const e1 = int(rand, 2, 7), e2 = int(rand, 2, 6), ans = e1 * e2
      return make(s, [
        `Find n: (${base}${sup(e1)})${sup(e2)} = ${base}ⁿ.`,
        `Halla n: (${base}${sup(e1)})${sup(e2)} = ${base}ⁿ.`,
      ], n(ans), [
        `Raising a power to a power multiplies the exponents: ${e1} × ${e2} = ${ans}, so n = ${ans}.`,
        `Una potencia de potencia multiplica los exponentes: ${e1} × ${e2} = ${ans}, así que n = ${ans}.`,
      ])
    }
    default: {
      const e2 = int(rand, 1, 8), ans = int(rand, 1, 9), e1 = e2 + ans
      if (e2 === 1) {
        return make(s, [
          `Find n: ${base}${sup(e1)} ÷ ${base} = ${base}ⁿ.`,
          `Halla n: ${base}${sup(e1)} ÷ ${base} = ${base}ⁿ.`,
        ], n(ans), [
          `A bare ${base} has exponent 1. Dividing powers with the same base subtracts the exponents: ${e1} − 1 = ${ans}, so n = ${ans}.`,
          `Un término ${base} sin exponente tiene exponente 1. Al dividir potencias con la misma base se restan los exponentes: ${e1} − 1 = ${ans}, así que n = ${ans}.`,
        ])
      }
      return make(s, [
        `Find n: ${base}${sup(e1)} ÷ ${base}${sup(e2)} = ${base}ⁿ.`,
        `Halla n: ${base}${sup(e1)} ÷ ${base}${sup(e2)} = ${base}ⁿ.`,
      ], n(ans), [
        `Dividing powers with the same base subtracts the exponents: ${e1} − ${e2} = ${ans}, so n = ${ans}.`,
        `Al dividir potencias con la misma base se restan los exponentes: ${e1} − ${e2} = ${ans}, así que n = ${ans}.`,
      ])
    }
  }
}

// 6.3 Factoring Out the GCF: find the greatest common numeric factor (> 1) of Ax² ± Bx or Ax ± B.
const COPRIME_PAIRS: readonly [number, number][] = [
  [1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [2, 5], [2, 7],
  [3, 4], [3, 5], [3, 7], [4, 5], [4, 7], [5, 6], [5, 7],
]

function factorGcf(rand: Rand = Math.random): Question {
  const g = int(rand, 2, 12), [r1, r2] = pick(rand, COPRIME_PAIRS)
  const [p, q] = int(rand, 0, 1) ? [r1, r2] : [r2, r1]
  const A = g * p, B = g * q
  const op = int(rand, 0, 1) ? '+' : '−', quad = int(rand, 0, 1) === 1
  const poly = quad ? `${A}x² ${op} ${B}x` : `${A}x ${op} ${B}`
  const pTerm = p === 1 ? 'x' : `${p}x`
  const factored = quad ? `${g}x(${pTerm} ${op} ${q})` : `${g}(${pTerm} ${op} ${q})`
  return make('factor-gcf', [
    `Find the greatest common numeric factor of the terms in ${poly}.`,
    `Halla el máximo común divisor numérico de los términos de ${poly}.`,
  ], n(g), [
    `Both ${A} and ${B} divide evenly by ${g}: ${A} ÷ ${g} = ${p} and ${B} ÷ ${g} = ${q}. Since ${p} and ${q} share no common factor greater than 1, the numeric GCF is ${g}, and factoring gives ${factored}.`,
    `Tanto ${A} como ${B} se dividen exactamente entre ${g}: ${A} ÷ ${g} = ${p} y ${B} ÷ ${g} = ${q}. Como ${p} y ${q} no comparten ningún factor común mayor que 1, el MCD numérico es ${g}, y al factorizar queda ${factored}.`,
  ])
}

/** Seeded endless-practice generators for the 16 additional numeric Algebra I · Part 1 skills. */
export const PRACTICE_PART1: Record<string, (rand?: Rand) => Question> = {
  'integers-number-line': integersNumberLine,
  'variables-expressions': variablesExpressions,
  'equation-word-problems': equationWordProblems,
  'graph-inequalities': graphInequalities,
  'solve-inequalities': solveInequalities,
  'compound-inequalities': compoundInequalities,
  'inequality-word-problems': inequalityWordProblems,
  'coordinate-plane': coordinatePlane,
  'slope-intercept': slopeIntercept,
  'writing-equations': writingEquations,
  'systems-graphing': systemsGraphing,
  substitution,
  elimination,
  'systems-word-problems': systemsWordProblems,
  'exponent-rules': exponentRules,
  'factor-gcf': factorGcf,
}
