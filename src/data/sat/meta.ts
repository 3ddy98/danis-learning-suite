// Lightweight SAT Math unit/lesson catalog manifest + per-course dynamic chunk loaders.
// Exact parity with full SAT units is enforced automatically by tests/modules.test.mjs.
import type { LText, Unit } from '../../types'

export interface LessonMeta {
  id: string
  unitId: string
  title: LText
  objective: LText
  minutes: number
  skill: string
}

export interface UnitMeta {
  id: string
  title: LText
  summary: LText
  lessons: LessonMeta[]
}

export const SAT_UNIT_META: Record<string, UnitMeta[]> = {
  "algebra-1": [
    {
      "id": "u1",
      "title": {
        "en": "Foundations: Numbers & Expressions",
        "es": "Fundamentos: números y expresiones"
      },
      "summary": {
        "en": "Integers, order of operations, variables, and combining terms.",
        "es": "Enteros, orden de operaciones, variables y combinación de términos."
      },
      "lessons": [
        {
          "id": "0.1",
          "unitId": "u1",
          "title": {
            "en": "Introduction: You Already Use Algebra Every Day",
            "es": "Introducción: ya usas álgebra todos los días"
          },
          "objective": {
            "en": "See algebra as a language for translating real situations — not as homework or harder arithmetic.",
            "es": "Ver el álgebra como un lenguaje para traducir situaciones reales, no como tarea ni aritmética más difícil."
          },
          "minutes": 10,
          "skill": "algebra-everyday"
        },
        {
          "id": "1.1",
          "unitId": "u1",
          "title": {
            "en": "Integers & the Number Line",
            "es": "Enteros y la recta numérica"
          },
          "objective": {
            "en": "Place, compare, order, and find distances between integers on a number line.",
            "es": "Ubicar, comparar, ordenar y hallar distancias entre enteros en la recta numérica."
          },
          "minutes": 12,
          "skill": "integers-number-line"
        },
        {
          "id": "1.2",
          "unitId": "u1",
          "title": {
            "en": "Order of Operations",
            "es": "Orden de operaciones"
          },
          "objective": {
            "en": "Evaluate expressions accurately using the standard order of operations (PEMDAS).",
            "es": "Evaluar expresiones con precisión usando el orden estándar de operaciones (PEMDAS)."
          },
          "minutes": 12,
          "skill": "order-of-operations"
        },
        {
          "id": "1.3",
          "unitId": "u1",
          "title": {
            "en": "Variables & Expressions",
            "es": "Variables y expresiones"
          },
          "objective": {
            "en": "Write algebraic expressions from real situations and evaluate them by substituting values.",
            "es": "Escribir expresiones algebraicas desde situaciones reales y evaluarlas sustituyendo valores."
          },
          "minutes": 14,
          "skill": "variables-expressions"
        },
        {
          "id": "1.4",
          "unitId": "u1",
          "title": {
            "en": "Like Terms & Distributive Property",
            "es": "Términos semejantes y propiedad distributiva"
          },
          "objective": {
            "en": "Simplify expressions by combining like terms and applying the distributive property.",
            "es": "Simplificar expresiones combinando términos semejantes y aplicando la propiedad distributiva."
          },
          "minutes": 14,
          "skill": "like-terms-distributive"
        }
      ]
    },
    {
      "id": "u2",
      "title": {
        "en": "Solving Linear Equations",
        "es": "Resolver ecuaciones lineales"
      },
      "summary": {
        "en": "One-step, two-step, multi-step equations and word problems.",
        "es": "Ecuaciones de uno, dos y varios pasos y problemas verbales."
      },
      "lessons": [
        {
          "id": "2.1",
          "unitId": "u2",
          "title": {
            "en": "One-Step Equations",
            "es": "Ecuaciones de un paso"
          },
          "objective": {
            "en": "Solve one-step equations with addition, subtraction, multiplication, or division using inverse operations.",
            "es": "Resolver ecuaciones de un paso con suma, resta, multiplicación o división mediante operaciones inversas."
          },
          "minutes": 12,
          "skill": "one-step-equations"
        },
        {
          "id": "2.2",
          "unitId": "u2",
          "title": {
            "en": "Two-Step Equations",
            "es": "Ecuaciones de dos pasos"
          },
          "objective": {
            "en": "Solve two-step equations like ax + b = c and x/a + b = c by undoing operations in reverse order.",
            "es": "Resolver ecuaciones de dos pasos como ax + b = c y x/a + b = c deshaciendo operaciones en orden inverso."
          },
          "minutes": 14,
          "skill": "two-step-equations"
        },
        {
          "id": "2.3",
          "unitId": "u2",
          "title": {
            "en": "Multi-Step & Variables on Both Sides",
            "es": "Varios pasos y variables en ambos lados"
          },
          "objective": {
            "en": "Simplify both sides, gather variable terms onto one side, solve multi-step equations, and recognize special cases.",
            "es": "Simplificar ambos lados, reunir términos con variable en un lado, resolver ecuaciones de varios pasos y reconocer casos especiales."
          },
          "minutes": 16,
          "skill": "multi-step-equations"
        },
        {
          "id": "2.4",
          "unitId": "u2",
          "title": {
            "en": "Equations from Word Problems",
            "es": "Ecuaciones desde problemas verbales"
          },
          "objective": {
            "en": "Translate real-world descriptions into linear equations, solve them, and state answers with units.",
            "es": "Traducir situaciones reales a ecuaciones lineales, resolverlas y expresar la respuesta con unidades."
          },
          "minutes": 15,
          "skill": "equation-word-problems"
        }
      ]
    },
    {
      "id": "u3",
      "title": {
        "en": "Inequalities",
        "es": "Desigualdades"
      },
      "summary": {
        "en": "Graphing, solving, and applying inequalities.",
        "es": "Graficar, resolver y aplicar desigualdades."
      },
      "lessons": [
        {
          "id": "3.1",
          "unitId": "u3",
          "title": {
            "en": "Graphing Inequalities",
            "es": "Graficar desigualdades"
          },
          "objective": {
            "en": "Read, translate, and graph inequalities on a number line with open and closed endpoints.",
            "es": "Leer, traducir y graficar desigualdades en la recta numérica con extremos abiertos y cerrados."
          },
          "minutes": 12,
          "skill": "graph-inequalities"
        },
        {
          "id": "3.2",
          "unitId": "u3",
          "title": {
            "en": "Solving Inequalities (the Sign Flip)",
            "es": "Resolver desigualdades (el cambio de signo)"
          },
          "objective": {
            "en": "Solve one- and two-step inequalities and flip the inequality sign whenever multiplying or dividing by a negative.",
            "es": "Resolver desigualdades de uno y dos pasos invirtiendo el signo al multiplicar o dividir por un negativo."
          },
          "minutes": 14,
          "skill": "solve-inequalities"
        },
        {
          "id": "3.3",
          "unitId": "u3",
          "title": {
            "en": "Compound Inequalities",
            "es": "Desigualdades compuestas"
          },
          "objective": {
            "en": "Read, solve, and graph \"and\" and \"or\" compound inequalities, including special cases.",
            "es": "Leer, resolver y graficar desigualdades compuestas con «y» y con «o», incluidos casos especiales."
          },
          "minutes": 14,
          "skill": "compound-inequalities"
        },
        {
          "id": "3.4",
          "unitId": "u3",
          "title": {
            "en": "Inequality Word Problems",
            "es": "Problemas verbales con desigualdades"
          },
          "objective": {
            "en": "Translate real-world limits and goals into inequalities, solve them, and round appropriately in context.",
            "es": "Traducir límites y metas reales a desigualdades, resolverlas y redondear adecuadamente según el contexto."
          },
          "minutes": 14,
          "skill": "inequality-word-problems"
        }
      ]
    },
    {
      "id": "u4",
      "title": {
        "en": "Graphing & Linear Functions",
        "es": "Graficar y funciones lineales"
      },
      "summary": {
        "en": "Coordinate plane, slope, slope-intercept form, writing equations.",
        "es": "Plano coordenado, pendiente, forma pendiente-intercepto, escribir ecuaciones."
      },
      "lessons": [
        {
          "id": "4.1",
          "unitId": "u4",
          "title": {
            "en": "The Coordinate Plane & Plotting",
            "es": "El plano coordenado y ubicar puntos"
          },
          "objective": {
            "en": "Plot and read ordered pairs (x, y) across all four quadrants and axes, reflect points across axes, and find midpoints.",
            "es": "Ubicar y leer pares ordenados (x, y) en los cuatro cuadrantes y ejes, reflejar puntos sobre los ejes y hallar puntos medios."
          },
          "minutes": 14,
          "skill": "coordinate-plane"
        },
        {
          "id": "4.2",
          "unitId": "u4",
          "title": {
            "en": "Slope",
            "es": "Pendiente"
          },
          "objective": {
            "en": "Calculate slope from two points, distinguish all four slope types, and identify parallel and perpendicular slopes.",
            "es": "Calcular la pendiente entre dos puntos, distinguir los cuatro tipos de pendiente e identificar pendientes paralelas y perpendiculares."
          },
          "minutes": 14,
          "skill": "slope"
        },
        {
          "id": "4.3",
          "unitId": "u4",
          "title": {
            "en": "Slope-Intercept Form y = mx + b",
            "es": "Forma pendiente-intercepto y = mx + b"
          },
          "objective": {
            "en": "Read, graph, and interpret m and b in y = mx + b, convert standard form Ax + By = C, and test whether a point lies on a line.",
            "es": "Leer, graficar e interpretar m y b en y = mx + b, convertir la forma general Ax + By = C y comprobar si un punto pertenece a una recta."
          },
          "minutes": 14,
          "skill": "slope-intercept"
        },
        {
          "id": "4.4",
          "unitId": "u4",
          "title": {
            "en": "Writing Equations from Data",
            "es": "Escribir ecuaciones desde datos"
          },
          "objective": {
            "en": "Write y = mx + b from tables with any Δx, from two points, or parallel/perpendicular to a given line through a point.",
            "es": "Escribir y = mx + b desde tablas con cualquier Δx, desde dos puntos, o paralela/perpendicular a una recta dada por un punto."
          },
          "minutes": 14,
          "skill": "writing-equations"
        }
      ]
    },
    {
      "id": "u5",
      "title": {
        "en": "Systems of Equations",
        "es": "Sistemas de ecuaciones"
      },
      "summary": {
        "en": "Graphing, substitution, elimination, and real-world systems.",
        "es": "Graficación, sustitución, eliminación y sistemas reales."
      },
      "lessons": [
        {
          "id": "5.1",
          "unitId": "u5",
          "title": {
            "en": "Solving by Graphing",
            "es": "Resolver graficando"
          },
          "objective": {
            "en": "Find a system's solution as the intersection of two lines, classify all three geometric cases, and apply the standard-form parameter test.",
            "es": "Hallar la solución de un sistema como intersección de dos rectas, clasificar los tres casos geométricos y aplicar la prueba de parámetros en forma general."
          },
          "minutes": 14,
          "skill": "systems-graphing"
        },
        {
          "id": "5.2",
          "unitId": "u5",
          "title": {
            "en": "Substitution",
            "es": "Sustitución"
          },
          "objective": {
            "en": "Solve systems by substituting isolated variables or matching expressions in parentheses, and interpret special algebraic outcomes.",
            "es": "Resolver sistemas sustituyendo variables despejadas o expresiones equivalentes entre paréntesis, e interpretar los casos especiales."
          },
          "minutes": 14,
          "skill": "substitution"
        },
        {
          "id": "5.3",
          "unitId": "u5",
          "title": {
            "en": "Elimination",
            "es": "Eliminación"
          },
          "objective": {
            "en": "Solve aligned systems by scaling and adding or subtracting equations, and use direct combination shortcuts for SAT target expressions.",
            "es": "Resolver sistemas alineados multiplicando y sumando o restando ecuaciones, y usar atajos directos para expresiones objetivo del SAT."
          },
          "minutes": 14,
          "skill": "elimination"
        },
        {
          "id": "5.4",
          "unitId": "u5",
          "title": {
            "en": "Systems Word Problems",
            "es": "Problemas verbales con sistemas"
          },
          "objective": {
            "en": "Translate break-even plans, count-and-value problems, and mixture totals into systems, solve cleanly, and verify what the question asks.",
            "es": "Traducir comparaciones de equilibrio, problemas de cantidad-valor y mezclas a sistemas, resolver con precisión y verificar qué pregunta el enunciado."
          },
          "minutes": 14,
          "skill": "systems-word-problems"
        }
      ]
    },
    {
      "id": "u6",
      "title": {
        "en": "Exponents & Factoring Intro",
        "es": "Exponentes e introducción a la factorización"
      },
      "summary": {
        "en": "Exponent rules, polynomials, GCF and simple trinomial factoring.",
        "es": "Reglas de exponentes, polinomios, MCD y trinomios simples."
      },
      "lessons": [
        {
          "id": "6.1",
          "unitId": "u6",
          "title": {
            "en": "Exponent Rules",
            "es": "Reglas de exponentes"
          },
          "objective": {
            "en": "Apply all core positive-integer exponent laws, rewrite matching bases, handle negative bases accurately, and model compound growth.",
            "es": "Aplicar las leyes básicas de exponentes enteros positivos, reescribir bases comunes, manejar bases negativas con precisión y modelar crecimiento compuesto."
          },
          "minutes": 14,
          "skill": "exponent-rules"
        },
        {
          "id": "6.2",
          "unitId": "u6",
          "title": {
            "en": "Polynomials: Add, Subtract, Multiply",
            "es": "Polinomios: sumar, restar, multiplicar"
          },
          "objective": {
            "en": "Write polynomials in standard form, add and subtract by distributing signs, and multiply binomials while avoiding the (a + b)² trap.",
            "es": "Escribir polinomios en forma estándar, sumar y restar distribuyendo signos y multiplicar binomios evitando la trampa de (a + b)²."
          },
          "minutes": 14,
          "skill": "polynomials"
        },
        {
          "id": "6.3",
          "unitId": "u6",
          "title": {
            "en": "Factoring Out the GCF",
            "es": "Factorizar el MCD"
          },
          "objective": {
            "en": "Extract the numeric and variable GCF across all terms, preserve + 1 placeholders, and factor out negative leading terms cleanly.",
            "es": "Extraer el MCD numérico y de variables en todos los términos, conservar el + 1 y factorizar términos iniciales negativos con precisión."
          },
          "minutes": 14,
          "skill": "factor-gcf"
        },
        {
          "id": "6.4",
          "unitId": "u6",
          "title": {
            "en": "Factoring Simple Trinomials",
            "es": "Factorizar trinomios simples"
          },
          "objective": {
            "en": "Factor simple trinomials x² + bx + c across all four sign patterns after checking for any GCF, and verify by expanding.",
            "es": "Factorizar trinomios simples x² + bx + c en los cuatro patrones de signos tras revisar cualquier MCD, y comprobar expandiendo."
          },
          "minutes": 14,
          "skill": "factor-trinomials"
        }
      ]
    }
  ],
  "algebra-1-part-2": [
    {
      "id": "u7",
      "title": {
        "en": "Functions",
        "es": "Funciones"
      },
      "summary": {
        "en": "Relations, function notation, domain and range, and arithmetic sequences.",
        "es": "Relaciones, notación de funciones, dominio y rango, y sucesiones aritméticas."
      },
      "lessons": [
        {
          "id": "7.1",
          "unitId": "u7",
          "title": {
            "en": "What Is a Function?",
            "es": "¿Qué es una función?"
          },
          "objective": {
            "en": "Decide whether a relation is a function from a list of pairs, a table, a graph or a rule.",
            "es": "Decidir si una relación es una función a partir de una lista de pares, una tabla, una gráfica o una regla."
          },
          "minutes": 12,
          "skill": "functions-intro"
        },
        {
          "id": "7.2",
          "unitId": "u7",
          "title": {
            "en": "Function Notation",
            "es": "Notación de funciones"
          },
          "objective": {
            "en": "Read, evaluate and solve with f(x), and say what it means in context.",
            "es": "Leer, evaluar y resolver con f(x), y explicar qué significa en contexto."
          },
          "minutes": 12,
          "skill": "function-notation"
        },
        {
          "id": "7.3",
          "unitId": "u7",
          "title": {
            "en": "Domain, Range & Reading Graphs",
            "es": "Dominio, rango y lectura de gráficas"
          },
          "objective": {
            "en": "Find domain and range from a graph, a table or a situation, and read a graph's main features.",
            "es": "Hallar el dominio y el rango a partir de una gráfica, una tabla o una situación, y leer los rasgos principales de una gráfica."
          },
          "minutes": 14,
          "skill": "domain-range"
        },
        {
          "id": "7.4",
          "unitId": "u7",
          "title": {
            "en": "Arithmetic Sequences",
            "es": "Sucesiones aritméticas"
          },
          "objective": {
            "en": "Recognise arithmetic sequences, continue them and write the nth-term rule.",
            "es": "Reconocer sucesiones aritméticas, continuarlas y escribir la regla del término n-ésimo."
          },
          "minutes": 14,
          "skill": "arithmetic-sequences"
        }
      ]
    },
    {
      "id": "u8",
      "title": {
        "en": "Linear Models, Deeper",
        "es": "Modelos lineales a fondo"
      },
      "summary": {
        "en": "Rearranging formulas, other forms of a line, absolute value, systems of inequalities and lines of best fit.",
        "es": "Despejar fórmulas, otras formas de la recta, valor absoluto, sistemas de desigualdades y rectas de mejor ajuste."
      },
      "lessons": [
        {
          "id": "8.1",
          "unitId": "u8",
          "title": {
            "en": "Rearranging Formulas",
            "es": "Despejar fórmulas"
          },
          "objective": {
            "en": "Solve a formula for any one of its letters with the same inverse steps as an equation.",
            "es": "Despejar cualquier letra de una fórmula con los mismos pasos inversos que en una ecuación."
          },
          "minutes": 14,
          "skill": "literal-equations"
        },
        {
          "id": "8.2",
          "unitId": "u8",
          "title": {
            "en": "Point-Slope & Standard Form",
            "es": "Formas punto-pendiente y estándar"
          },
          "objective": {
            "en": "Write a line from a point and a slope, and move between slope-intercept, point-slope and standard form.",
            "es": "Escribir una recta a partir de un punto y una pendiente, y pasar entre las formas pendiente-intercepto, punto-pendiente y estándar."
          },
          "minutes": 14,
          "skill": "forms-of-lines"
        },
        {
          "id": "8.3",
          "unitId": "u8",
          "title": {
            "en": "Absolute Value: Equations & Graphs",
            "es": "Valor absoluto: ecuaciones y gráficas"
          },
          "objective": {
            "en": "Solve |x − c| = d, write tolerances as absolute value inequalities, and read the V graph.",
            "es": "Resolver |x − c| = d, escribir tolerancias como desigualdades con valor absoluto y leer la gráfica en V."
          },
          "minutes": 14,
          "skill": "absolute-value"
        },
        {
          "id": "8.4",
          "unitId": "u8",
          "title": {
            "en": "Systems of Linear Inequalities",
            "es": "Sistemas de desigualdades lineales"
          },
          "objective": {
            "en": "Graph a linear inequality as a half-plane and find the region that satisfies two at once.",
            "es": "Graficar una desigualdad lineal como un semiplano y hallar la región que cumple dos a la vez."
          },
          "minutes": 14,
          "skill": "systems-inequalities"
        },
        {
          "id": "8.5",
          "unitId": "u8",
          "title": {
            "en": "Lines of Best Fit",
            "es": "Rectas de mejor ajuste"
          },
          "objective": {
            "en": "Fit a line to data points, use it to predict, and find how far a point sits from the line.",
            "es": "Ajustar una recta a unos datos, usarla para predecir y hallar a qué distancia queda un punto de la recta."
          },
          "minutes": 15,
          "skill": "line-of-best-fit"
        }
      ]
    },
    {
      "id": "u9",
      "title": {
        "en": "Exponents, Radicals & Exponential Functions",
        "es": "Exponentes, radicales y funciones exponenciales"
      },
      "summary": {
        "en": "Zero and negative exponents, scientific notation, radicals, exponential growth and decay, and geometric sequences.",
        "es": "Exponentes cero y negativos, notación científica, radicales, crecimiento y decaimiento exponencial, y sucesiones geométricas."
      },
      "lessons": [
        {
          "id": "9.1",
          "unitId": "u9",
          "title": {
            "en": "Zero & Negative Exponents, Scientific Notation",
            "es": "Exponentes cero y negativos; notación científica"
          },
          "objective": {
            "en": "Use x⁰ = 1 and x⁻ⁿ = 1/xⁿ, and write very large and very small numbers in scientific notation.",
            "es": "Usar x⁰ = 1 y x⁻ⁿ = 1/xⁿ, y escribir números muy grandes y muy pequeños en notación científica."
          },
          "minutes": 14,
          "skill": "zero-negative-exponents"
        },
        {
          "id": "9.2",
          "unitId": "u9",
          "title": {
            "en": "Square Roots & Radicals",
            "es": "Raíces cuadradas y radicales"
          },
          "objective": {
            "en": "Find square roots, estimate irrational ones and simplify radicals such as √50.",
            "es": "Hallar raíces cuadradas, estimar las irracionales y simplificar radicales como √50."
          },
          "minutes": 14,
          "skill": "radicals"
        },
        {
          "id": "9.3",
          "unitId": "u9",
          "title": {
            "en": "Exponential Growth & Decay",
            "es": "Crecimiento y decaimiento exponencial"
          },
          "objective": {
            "en": "Model growth and decay with y = a·bˣ, reading a and b from a situation or a table.",
            "es": "Modelar el crecimiento y el decaimiento con y = a·bˣ, leyendo a y b en una situación o en una tabla."
          },
          "minutes": 15,
          "skill": "exponential-functions"
        },
        {
          "id": "9.4",
          "unitId": "u9",
          "title": {
            "en": "Geometric Sequences: Linear vs Exponential",
            "es": "Sucesiones geométricas: lineal frente a exponencial"
          },
          "objective": {
            "en": "Find terms of a geometric sequence and tell linear change from exponential change in tables, graphs and words.",
            "es": "Hallar términos de una sucesión geométrica y distinguir el cambio lineal del exponencial en tablas, gráficas y enunciados."
          },
          "minutes": 14,
          "skill": "linear-vs-exponential"
        }
      ]
    },
    {
      "id": "u10",
      "title": {
        "en": "Factoring, Complete",
        "es": "Factorización completa"
      },
      "summary": {
        "en": "Special products, factoring ax² + bx + c, difference of squares and a strategy for factoring completely.",
        "es": "Productos notables, factorizar ax² + bx + c, diferencia de cuadrados y una estrategia para factorizar por completo."
      },
      "lessons": [
        {
          "id": "10.1",
          "unitId": "u10",
          "title": {
            "en": "Special Products",
            "es": "Productos notables"
          },
          "objective": {
            "en": "Expand (a + b)², (a − b)² and (a + b)(a − b) on sight.",
            "es": "Desarrollar (a + b)², (a − b)² y (a + b)(a − b) a simple vista."
          },
          "minutes": 12,
          "skill": "special-products"
        },
        {
          "id": "10.2",
          "unitId": "u10",
          "title": {
            "en": "Factoring ax² + bx + c",
            "es": "Factorizar ax² + bx + c"
          },
          "objective": {
            "en": "Factor trinomials whose leading coefficient is not 1, using the AC (grouping) method.",
            "es": "Factorizar trinomios cuyo coeficiente principal no es 1, con el método AC (por agrupación)."
          },
          "minutes": 16,
          "skill": "factor-ax2"
        },
        {
          "id": "10.3",
          "unitId": "u10",
          "title": {
            "en": "Difference of Squares & Perfect-Square Trinomials",
            "es": "Diferencia de cuadrados y trinomios cuadrados perfectos"
          },
          "objective": {
            "en": "Recognise and factor a² − b² and a² ± 2ab + b².",
            "es": "Reconocer y factorizar a² − b² y a² ± 2ab + b²."
          },
          "minutes": 14,
          "skill": "factor-special"
        },
        {
          "id": "10.4",
          "unitId": "u10",
          "title": {
            "en": "Factoring Completely: a Strategy",
            "es": "Factorizar por completo: una estrategia"
          },
          "objective": {
            "en": "Choose the right method and factor polynomials completely.",
            "es": "Elegir el método adecuado y factorizar polinomios por completo."
          },
          "minutes": 15,
          "skill": "factor-strategy"
        }
      ]
    },
    {
      "id": "u11",
      "title": {
        "en": "Quadratic Functions",
        "es": "Funciones cuadráticas"
      },
      "summary": {
        "en": "Parabolas, vertex form, zeros by factoring, and maximum and minimum problems.",
        "es": "Parábolas, forma de vértice, ceros por factorización, y problemas de máximos y mínimos."
      },
      "lessons": [
        {
          "id": "11.1",
          "unitId": "u11",
          "title": {
            "en": "Parabolas & Their Features",
            "es": "La parábola y sus elementos"
          },
          "objective": {
            "en": "Identify a parabola’s vertex, axis of symmetry, zeros, y-intercept and direction.",
            "es": "Identificar el vértice, el eje de simetría, los ceros, la intersección con el eje y y la dirección de una parábola."
          },
          "minutes": 14,
          "skill": "quadratic-graphs"
        },
        {
          "id": "11.2",
          "unitId": "u11",
          "title": {
            "en": "Vertex Form & Transformations",
            "es": "Forma de vértice y transformaciones"
          },
          "objective": {
            "en": "Read and use y = a(x − h)² + k, and describe shifts, stretches and reflections.",
            "es": "Leer y usar y = a(x − h)² + k, y describir traslaciones, estiramientos y reflexiones."
          },
          "minutes": 14,
          "skill": "vertex-form"
        },
        {
          "id": "11.3",
          "unitId": "u11",
          "title": {
            "en": "Zeros: Solving by Factoring",
            "es": "Ceros: resolver factorizando"
          },
          "objective": {
            "en": "Solve quadratic equations by factoring with the zero product property, and connect the solutions to x-intercepts.",
            "es": "Resolver ecuaciones cuadráticas factorizando con la propiedad del producto cero, y relacionar las soluciones con los cortes con el eje x."
          },
          "minutes": 14,
          "skill": "solve-by-factoring"
        },
        {
          "id": "11.4",
          "unitId": "u11",
          "title": {
            "en": "Maximum & Minimum Problems",
            "es": "Problemas de máximos y mínimos"
          },
          "objective": {
            "en": "Use the vertex to find the highest or lowest value in a situation.",
            "es": "Usar el vértice para hallar el valor más alto o más bajo en una situación."
          },
          "minutes": 15,
          "skill": "quadratic-optimization"
        }
      ]
    },
    {
      "id": "u12",
      "title": {
        "en": "Solving Quadratic Equations",
        "es": "Ecuaciones cuadráticas"
      },
      "summary": {
        "en": "Square roots, completing the square, the quadratic formula, choosing a method, and choosing a model.",
        "es": "Raíces cuadradas, completar el cuadrado, la fórmula cuadrática, elegir un método y elegir un modelo."
      },
      "lessons": [
        {
          "id": "12.1",
          "unitId": "u12",
          "title": {
            "en": "Solving with Square Roots",
            "es": "Resolver con raíces cuadradas"
          },
          "objective": {
            "en": "Solve ax² + c = d and a(x − h)² = k by taking square roots.",
            "es": "Resolver ax² + c = d y a(x − h)² = k sacando raíces cuadradas."
          },
          "minutes": 12,
          "skill": "solve-square-roots"
        },
        {
          "id": "12.2",
          "unitId": "u12",
          "title": {
            "en": "Completing the Square",
            "es": "Completar el cuadrado"
          },
          "objective": {
            "en": "Rewrite x² + bx + c in vertex form, and solve equations by completing the square.",
            "es": "Reescribir x² + bx + c en forma de vértice y resolver ecuaciones completando el cuadrado."
          },
          "minutes": 16,
          "skill": "completing-square"
        },
        {
          "id": "12.3",
          "unitId": "u12",
          "title": {
            "en": "The Quadratic Formula & the Discriminant",
            "es": "La fórmula cuadrática y el discriminante"
          },
          "objective": {
            "en": "Solve any quadratic with the quadratic formula, and use the discriminant to count the solutions.",
            "es": "Resolver cualquier cuadrática con la fórmula cuadrática y usar el discriminante para contar las soluciones."
          },
          "minutes": 16,
          "skill": "quadratic-formula"
        },
        {
          "id": "12.4",
          "unitId": "u12",
          "title": {
            "en": "Choosing a Method",
            "es": "Elegir un método"
          },
          "objective": {
            "en": "Pick the quickest way to solve a quadratic: square roots, factoring, completing the square or the formula.",
            "es": "Elegir el camino más rápido para resolver una cuadrática: raíces cuadradas, factorización, completar el cuadrado o la fórmula."
          },
          "minutes": 14,
          "skill": "quadratic-methods"
        },
        {
          "id": "12.5",
          "unitId": "u12",
          "title": {
            "en": "Linear, Exponential or Quadratic?",
            "es": "¿Lineal, exponencial o cuadrática?"
          },
          "objective": {
            "en": "Decide which family fits a table, graph or situation, and use it to predict.",
            "es": "Decidir qué familia se ajusta a una tabla, una gráfica o una situación, y usarla para predecir."
          },
          "minutes": 15,
          "skill": "choose-model"
        }
      ]
    }
  ],
  "sat-advanced-math-2": [
    {
      "id": "u13",
      "title": {
        "en": "Polynomials & Equivalent Expressions",
        "es": "Polinomios y expresiones equivalentes"
      },
      "summary": {
        "en": "Higher-degree polynomial operations, zeros and multiplicity, the Remainder and Factor Theorems, and isolating variables in nonlinear formulas.",
        "es": "Operaciones con polinomios de grado superior, ceros y multiplicidad, teoremas del resto y del factor, y despeje en fórmulas no lineales."
      },
      "lessons": [
        {
          "id": "13.1",
          "unitId": "u13",
          "title": {
            "en": "Higher-Degree Polynomials & Equivalent Expressions",
            "es": "Polinomios de grado superior y expresiones equivalentes"
          },
          "objective": {
            "en": "Add, subtract, and multiply higher-degree polynomials, and match coefficients in equivalent SAT expressions.",
            "es": "Sumar, restar y multiplicar polinomios de grado superior e igualar coeficientes en expresiones equivalentes del SAT."
          },
          "minutes": 14,
          "skill": "poly-equivalent-forms"
        },
        {
          "id": "13.2",
          "unitId": "u13",
          "title": {
            "en": "Polynomial Zeros, Multiplicity & End Behavior",
            "es": "Ceros de polinomios, multiplicidad y comportamiento en los extremos"
          },
          "objective": {
            "en": "Read zeros, multiplicities, x-intercept behavior, and end behavior from factored polynomials and graphs.",
            "es": "Leer ceros, multiplicidades, cortes con el eje x y comportamiento en los extremos en polinomios factorizados y gráficas."
          },
          "minutes": 14,
          "skill": "poly-zeros-graphs"
        },
        {
          "id": "13.3",
          "unitId": "u13",
          "title": {
            "en": "Polynomial Division, Remainder & Factor Theorems",
            "es": "División polinómica y teoremas del resto y del factor"
          },
          "objective": {
            "en": "Divide polynomials into quotient-plus-remainder form and apply the Remainder and Factor Theorems to solve SAT parameter problems.",
            "es": "Dividir polinomios en forma de cociente más resto y aplicar los teoremas del resto y del factor en problemas del SAT."
          },
          "minutes": 15,
          "skill": "remainder-factor-theorem"
        },
        {
          "id": "13.4",
          "unitId": "u13",
          "title": {
            "en": "Isolating Variables in Nonlinear Formulas",
            "es": "Despeje de variables en fórmulas no lineales"
          },
          "objective": {
            "en": "Rearrange physics, geometry, and finance formulas containing powers, roots, fractions, or repeated variables.",
            "es": "Despejar variables en fórmulas de física, geometría y finanzas con potencias, raíces, fracciones o variables repetidas."
          },
          "minutes": 15,
          "skill": "isolating-nonlinear-formulas"
        }
      ]
    },
    {
      "id": "u14",
      "title": {
        "en": "Rational & Radical Equations",
        "es": "Ecuaciones racionales y con radicales"
      },
      "summary": {
        "en": "Simplifying rational expressions, solving rational and radical equations, catching extraneous roots, and mastering fractional exponents.",
        "es": "Simplificar expresiones racionales, resolver ecuaciones racionales y radicales, detectar soluciones extrañas y dominar exponentes fraccionarios."
      },
      "lessons": [
        {
          "id": "14.1",
          "unitId": "u14",
          "title": {
            "en": "Simplifying & Combining Rational Expressions",
            "es": "Simplificar y combinar expresiones racionales"
          },
          "objective": {
            "en": "Factor and simplify rational expressions, identify excluded values, and combine fractions over a common denominator.",
            "es": "Factorizar y simplificar expresiones racionales, hallar valores excluidos y combinar fracciones con denominador común."
          },
          "minutes": 14,
          "skill": "rational-expressions"
        },
        {
          "id": "14.2",
          "unitId": "u14",
          "title": {
            "en": "Solving Rational Equations & Excluded Values",
            "es": "Resolver ecuaciones racionales y valores excluidos"
          },
          "objective": {
            "en": "Clear denominators using cross-multiplication or the LCD and reject any extraneous root that makes a denominator zero.",
            "es": "Eliminar denominadores multiplicando en cruz o por el MCD y descartar cualquier raíz extraña que anule un denominador."
          },
          "minutes": 14,
          "skill": "rational-equations"
        },
        {
          "id": "14.3",
          "unitId": "u14",
          "title": {
            "en": "Solving Radical Equations & Extraneous Roots",
            "es": "Resolver ecuaciones con radicales y raíces extrañas"
          },
          "objective": {
            "en": "Isolate radicals, square both sides cleanly, and test every candidate in the original equation to catch extraneous roots.",
            "es": "Aislar radicales, elevar ambos lados al cuadrado y probar cada candidato en la ecuación original para detectar raíces extrañas."
          },
          "minutes": 14,
          "skill": "radical-equations"
        },
        {
          "id": "14.4",
          "unitId": "u14",
          "title": {
            "en": "Fractional Exponents & Radical–Power Conversions",
            "es": "Exponentes fraccionarios y conversiones con radicales"
          },
          "objective": {
            "en": "Convert between radicals and fractional exponents, evaluate fractional powers root-first, and simplify products using exponent laws.",
            "es": "Convertir entre radicales y exponentes fraccionarios, evaluar potencias fraccionarias sacando primero la raíz y simplificar con leyes de exponentes."
          },
          "minutes": 14,
          "skill": "rational-exponents"
        }
      ]
    },
    {
      "id": "u15",
      "title": {
        "en": "Nonlinear Systems & Function Transformations",
        "es": "Sistemas no lineales y transformaciones"
      },
      "summary": {
        "en": "Solving line–parabola and line–circle systems, graphing function shifts and stretches, and decoding constants in SAT nonlinear models.",
        "es": "Resolver sistemas recta-parábola y recta-círculo, graficar traslaciones y estiramientos, e interpretar constantes en modelos no lineales del SAT."
      },
      "lessons": [
        {
          "id": "15.1",
          "unitId": "u15",
          "title": {
            "en": "Line–Parabola Systems & Discriminant Intersections",
            "es": "Sistemas recta-parábola y cortes con el discriminante"
          },
          "objective": {
            "en": "Solve linear–quadratic systems by substitution and use the discriminant to count line–parabola intersections.",
            "es": "Resolver sistemas lineal-cuadráticos por sustitución y usar el discriminante para contar cortes entre recta y parábola."
          },
          "minutes": 14,
          "skill": "linear-quadratic-systems"
        },
        {
          "id": "15.2",
          "unitId": "u15",
          "title": {
            "en": "Nonlinear Systems With Circles & Substitution Shortcuts",
            "es": "Sistemas no lineales con círculos y atajos de sustitución"
          },
          "objective": {
            "en": "Solve line–circle systems by substitution and evaluate target expressions directly using algebraic identities.",
            "es": "Resolver sistemas recta-círculo por sustitución y hallar expresiones objetivo directamente con identidades algebraicas."
          },
          "minutes": 14,
          "skill": "circle-line-systems"
        },
        {
          "id": "15.3",
          "unitId": "u15",
          "title": {
            "en": "Shifts, Reflections & Stretches of Functions",
            "es": "Traslaciones, reflexiones y estiramientos de funciones"
          },
          "objective": {
            "en": "Predict graphs, equations, and transformed coordinates under shifts, reflections, and vertical scaling of any function f(x).",
            "es": "Predecir gráficas, ecuaciones y coordenadas transformadas bajo traslaciones, reflexiones y escalados verticales de cualquier función f(x)."
          },
          "minutes": 14,
          "skill": "function-transformations"
        },
        {
          "id": "15.4",
          "unitId": "u15",
          "title": {
            "en": "Interpreting Constants & Equivalent Forms",
            "es": "Interpretar constantes y formas equivalentes"
          },
          "objective": {
            "en": "Match equivalent quadratic and exponential forms to the vertex, intercepts, or growth period each constant displays.",
            "es": "Relacionar formas cuadráticas y exponenciales equivalentes con el vértice, los cortes o el periodo de crecimiento que muestra cada constante."
          },
          "minutes": 15,
          "skill": "nonlinear-constants"
        }
      ]
    }
  ],
  "sat-problem-solving-data": [
    {
      "id": "u16",
      "title": {
        "en": "Ratios, Rates, Units & Percentages",
        "es": "Razones, tasas, unidades y porcentajes"
      },
      "summary": {
        "en": "Proportional reasoning and scale drawings, multi-step unit conversions, percent increase and decrease, and successive compound percentages.",
        "es": "Razonamiento proporcional y escalas, conversiones de unidades en varios pasos, aumentos y descuentos porcentuales, y porcentajes sucesivos compuestos."
      },
      "lessons": [
        {
          "id": "16.1",
          "unitId": "u16",
          "title": {
            "en": "Ratios, Rates, Scale Drawings & Proportions",
            "es": "Razones, tasas, dibujos a escala y proporciones"
          },
          "objective": {
            "en": "Solve part-to-part and part-to-whole ratio problems, unit rates, and scale-drawing length and area conversions.",
            "es": "Resolver problemas de razones parte-parte y parte-todo, tasas unitarias y conversiones de longitud y área en dibujos a escala."
          },
          "minutes": 14,
          "skill": "ratios-proportions"
        },
        {
          "id": "16.2",
          "unitId": "u16",
          "title": {
            "en": "Multi-Step Dimensional Analysis & Density",
            "es": "Análisis dimensional en varios pasos y densidad"
          },
          "objective": {
            "en": "Convert compound rates, squared or cubed units, and density measures using chained conversion factors.",
            "es": "Convertir tasas compuestas, unidades cuadradas o cúbicas y medidas de densidad usando factores de conversión encadenados."
          },
          "minutes": 14,
          "skill": "unit-conversions"
        },
        {
          "id": "16.3",
          "unitId": "u16",
          "title": {
            "en": "Percent Increase, Decrease, Markups & Reverse Percents",
            "es": "Aumento porcentual, descuento, recargos y porcentajes inversos"
          },
          "objective": {
            "en": "Apply percent multipliers, compute percent change, and recover original values from post-change amounts.",
            "es": "Aplicar multiplicadores porcentuales, calcular cambios porcentuales y recuperar valores originales tras un cambio."
          },
          "minutes": 14,
          "skill": "percent-change"
        },
        {
          "id": "16.4",
          "unitId": "u16",
          "title": {
            "en": "Successive Percent Changes & Compound Interest",
            "es": "Cambios porcentuales sucesivos e interés compuesto"
          },
          "objective": {
            "en": "Chain consecutive percent multipliers and evaluate compound interest models across annual and sub-annual periods.",
            "es": "Encadenar multiplicadores porcentuales consecutivos y evaluar modelos de interés compuesto en períodos anuales y subanuales."
          },
          "minutes": 15,
          "skill": "compound-percentages"
        }
      ]
    },
    {
      "id": "u17",
      "title": {
        "en": "Distributions, Scatterplots & Models",
        "es": "Distribuciones, dispersión y modelos"
      },
      "summary": {
        "en": "Mean, median, and outlier effects; comparing range, IQR, and standard deviation; reading scatterplots, residuals, and fitting linear or nonlinear models.",
        "es": "Media, mediana y efecto de valores atípicos; comparar rango, RIC y desviación estándar; interpretar dispersión, residuos y modelos lineales o no lineales."
      },
      "lessons": [
        {
          "id": "17.1",
          "unitId": "u17",
          "title": {
            "en": "Mean, Median, Mode & Outliers",
            "es": "Media, mediana, moda y valores atípicos"
          },
          "objective": {
            "en": "Compute the mean, median, and mode, solve for a missing value, and predict how outliers shift center.",
            "es": "Calcular la media, la mediana y la moda, hallar un dato faltante y predecir cómo desplazan el centro los valores atípicos."
          },
          "minutes": 13,
          "skill": "center-median-mean"
        },
        {
          "id": "17.2",
          "unitId": "u17",
          "title": {
            "en": "Range, IQR & Standard Deviation",
            "es": "Rango, RIC y desviación estándar"
          },
          "objective": {
            "en": "Compute range and interquartile range (IQR), read box plots, and compare standard deviations visually without formulas.",
            "es": "Calcular el rango y el rango intercuartílico (RIC), leer diagramas de caja y comparar desviaciones estándar visualmente sin fórmulas."
          },
          "minutes": 14,
          "skill": "spread-standard-deviation"
        },
        {
          "id": "17.3",
          "unitId": "u17",
          "title": {
            "en": "Scatterplots, Best-Fit Lines & Residuals",
            "es": "Dispersión, rectas de ajuste y residuos"
          },
          "objective": {
            "en": "Interpret scatterplot correlation, use a line of best fit to predict values, and calculate residuals.",
            "es": "Interpretar la correlación en gráficas de dispersión, usar una recta de mejor ajuste para predecir y calcular residuos."
          },
          "minutes": 14,
          "skill": "scatterplots-residuals"
        },
        {
          "id": "17.4",
          "unitId": "u17",
          "title": {
            "en": "Linear, Quadratic & Exponential Models",
            "es": "Modelos lineales, cuadráticos y exponenciales"
          },
          "objective": {
            "en": "Distinguish linear, quadratic, and exponential scatterplot trends, choose the matching model, and avoid extrapolation traps.",
            "es": "Distinguir tendencias lineales, cuadráticas y exponenciales en gráficas de dispersión, elegir el modelo adecuado y evitar trampas de extrapolación."
          },
          "minutes": 15,
          "skill": "nonlinear-data-models"
        }
      ]
    },
    {
      "id": "u18",
      "title": {
        "en": "Probability & Statistical Inference",
        "es": "Probabilidad e inferencia estadística"
      },
      "summary": {
        "en": "Basic and complementary probability, two-way tables and conditional probability, random sampling and margin of error, and observational studies vs. experiments.",
        "es": "Probabilidad básica y complementaria, tablas de doble entrada y probabilidad condicional, muestreo aleatorio y margen de error, y estudios observacionales frente a experimentos."
      },
      "lessons": [
        {
          "id": "18.1",
          "unitId": "u18",
          "title": {
            "en": "Theoretical, Empirical & Complementary Probability",
            "es": "Probabilidad teórica, empírica y complementaria"
          },
          "objective": {
            "en": "Calculate theoretical, empirical, complementary, and overlapping union probabilities from counts, ratios, and data tables.",
            "es": "Calcula probabilidades teóricas, empíricas, complementarias y de unión con solapamiento a partir de conteos, razones y tablas de datos."
          },
          "minutes": 13,
          "skill": "probability-basics"
        },
        {
          "id": "18.2",
          "unitId": "u18",
          "title": {
            "en": "Two-Way Tables & Conditional Probability",
            "es": "Tablas de doble entrada y probabilidad condicional"
          },
          "objective": {
            "en": "Compute joint, marginal, and conditional probabilities from two-way frequency tables by identifying the correct restricted denominator.",
            "es": "Calcula probabilidades conjuntas, marginales y condicionales en tablas de doble entrada identificando el denominador restringido correcto."
          },
          "minutes": 14,
          "skill": "conditional-two-way"
        },
        {
          "id": "18.3",
          "unitId": "u18",
          "title": {
            "en": "Random Samples, Population Estimates & Margin of Error",
            "es": "Muestras aleatorias, estimaciones poblacionales y margen de error"
          },
          "objective": {
            "en": "Estimate population totals from random samples, construct plausible intervals using margin of error, and identify representative sampling designs.",
            "es": "Estima totales poblacionales a partir de muestras aleatorias, construye intervalos plausibles con el margen de error e identifica diseños de muestreo representativos."
          },
          "minutes": 13,
          "skill": "sampling-margin-error"
        },
        {
          "id": "18.4",
          "unitId": "u18",
          "title": {
            "en": "Observational Studies vs. Experiments (Association vs. Causation)",
            "es": "Estudios observacionales frente a experimentos (asociación vs. causalidad)"
          },
          "objective": {
            "en": "Distinguish observational studies from randomized experiments and determine when results support generalization, association, or cause-and-effect claims.",
            "es": "Distingue estudios observacionales de experimentos aleatorizados y determina cuándo los resultados respaldan generalización, asociación o causalidad."
          },
          "minutes": 13,
          "skill": "studies-vs-experiments"
        }
      ]
    }
  ],
  "sat-geometry-trig": [
    {
      "id": "u19",
      "title": {
        "en": "Lines, Angles, Triangles & Similarity",
        "es": "Rectas, ángulos, triángulos y semejanza"
      },
      "summary": {
        "en": "Parallel lines and transversals, triangle angle theorems, similar and congruent triangles, and Pythagorean & special right triangles.",
        "es": "Rectas paralelas y transversales, teoremas de ángulos en triángulos, triángulos semejantes y congruentes, y Pitágoras con triángulos rectángulos especiales."
      },
      "lessons": [
        {
          "id": "19.1",
          "unitId": "u19",
          "title": {
            "en": "Vertical, Supplementary & Parallel-Line Angles",
            "es": "Ángulos opuestos, suplementarios y en rectas paralelas"
          },
          "objective": {
            "en": "Find unknown angles using complementary, supplementary, vertical, and parallel-line transversal relationships.",
            "es": "Hallar ángulos desconocidos usando relaciones de ángulos complementarios, suplementarios, opuestos por el vértice y paralelas con transversal."
          },
          "minutes": 13,
          "skill": "angles-parallel-lines"
        },
        {
          "id": "19.2",
          "unitId": "u19",
          "title": {
            "en": "Triangle Angle Sum, Exterior Angles & Isosceles Triangles",
            "es": "Suma de ángulos, ángulo exterior y triángulos isósceles"
          },
          "objective": {
            "en": "Compute missing interior and exterior angles using triangle angle sums, isosceles symmetry, and the Triangle Inequality.",
            "es": "Calcular ángulos interiores y exteriores usando la suma de ángulos del triángulo, la simetría isósceles y la desigualdad triangular."
          },
          "minutes": 13,
          "skill": "triangle-theorems"
        },
        {
          "id": "19.3",
          "unitId": "u19",
          "title": {
            "en": "Similar & Congruent Triangles (Scale Ratios)",
            "es": "Triángulos semejantes y congruentes (razones de escala)"
          },
          "objective": {
            "en": "Prove triangles congruent or similar and use scale factor k and area factor k² to find unknown sides and areas.",
            "es": "Demostrar congruencia o semejanza de triángulos y usar los factores k y k² para hallar lados y áreas desconocidos."
          },
          "minutes": 14,
          "skill": "similar-congruent-triangles"
        },
        {
          "id": "19.4",
          "unitId": "u19",
          "title": {
            "en": "Pythagorean Theorem & Special Right Triangles",
            "es": "Teorema de Pitágoras y triángulos rectángulos especiales"
          },
          "objective": {
            "en": "Solve right triangles and coordinate distances using a² + b² = c², Pythagorean triples, and 45°–45°–90° / 30°–60°–90° ratios.",
            "es": "Resolver triángulos rectángulos y distancias en el plano usando a² + b² = c², ternas pitagóricas y razones 45°–45°–90° y 30°–60°–90°."
          },
          "minutes": 15,
          "skill": "pythagorean-special-triangles"
        }
      ]
    },
    {
      "id": "u20",
      "title": {
        "en": "Right-Triangle Trigonometry & Radians",
        "es": "Trigonometría en triángulos rectángulos y radianes"
      },
      "summary": {
        "en": "Sine, cosine, and tangent ratios, complementary angle identities, converting degrees and radians, and multi-step SAT trigonometry problems.",
        "es": "Razones seno, coseno y tangente, identidades de ángulos complementarios, conversión entre grados y radianes, y problemas de trigonometría estilo SAT."
      },
      "lessons": [
        {
          "id": "20.1",
          "unitId": "u20",
          "title": {
            "en": "Right-Triangle Ratios: sin, cos & tan",
            "es": "Razones en triángulos rectángulos: sin, cos y tan"
          },
          "objective": {
            "en": "Compute sine, cosine, and tangent ratios from a right triangle and use them to solve for unknown side lengths.",
            "es": "Calcula las razones seno, coseno y tangente en un triángulo rectángulo y úsalas para hallar lados desconocidos."
          },
          "minutes": 13,
          "skill": "soh-cah-toa"
        },
        {
          "id": "20.2",
          "unitId": "u20",
          "title": {
            "en": "Complementary Angles & Similar-Triangle Trig",
            "es": "Ángulos complementarios y trigonometría en triángulos semejantes"
          },
          "objective": {
            "en": "Apply the complementary angle identity sin(A) = cos(B) and triangle similarity to solve SAT trigonometry equations rapidly.",
            "es": "Aplica la identidad de ángulos complementarios sin(A) = cos(B) y la semejanza de triángulos para resolver ecuaciones trigonométricas estilo SAT."
          },
          "minutes": 13,
          "skill": "complementary-trig"
        },
        {
          "id": "20.3",
          "unitId": "u20",
          "title": {
            "en": "Radians, Degrees & Reference Angles",
            "es": "Radianes, grados y ángulos de referencia"
          },
          "objective": {
            "en": "Convert fluently between degrees and radians, recall key π-fraction benchmarks, and determine coterminal and reference angles.",
            "es": "Convierte con soltura entre grados y radianes, recuerda fracciones clave de π y determina ángulos coterminales y de referencia."
          },
          "minutes": 14,
          "skill": "radians-degrees"
        },
        {
          "id": "20.4",
          "unitId": "u20",
          "title": {
            "en": "Multi-Step SAT Trig & Special-Angle Values",
            "es": "Trigonometría SAT de varios pasos y ángulos notables"
          },
          "objective": {
            "en": "Combine the Pythagorean trig identity, special-angle values, and joined right triangles to solve Module 2 SAT trigonometry problems.",
            "es": "Combina la identidad pitagórica, los valores de ángulos notables y triángulos rectángulos unidos para resolver problemas SAT del Módulo 2."
          },
          "minutes": 15,
          "skill": "trig-sat-applications"
        }
      ]
    },
    {
      "id": "u21",
      "title": {
        "en": "Coordinate Circles, Arcs, Area & 3D Volume",
        "es": "Círculos en el plano, arcos, áreas y volumen 3D"
      },
      "summary": {
        "en": "Circle equations in the coordinate plane, completing the square for center and radius, central/inscribed angles and sectors, and 2D area & 3D volume scaling.",
        "es": "Ecuaciones del círculo en el plano, completar el cuadrado para centro y radio, ángulos centrales/inscritos y sectores, y áreas 2D y volúmenes 3D."
      },
      "lessons": [
        {
          "id": "21.1",
          "unitId": "u21",
          "title": {
            "en": "Circles in the Coordinate Plane",
            "es": "Círculos en el plano de coordenadas"
          },
          "objective": {
            "en": "Write and interpret standard circle equations, read centers and radii cleanly, and test point positions.",
            "es": "Escribir e interpretar ecuaciones estándar de círculos, leer centros y radios con precisión y probar posiciones de puntos."
          },
          "minutes": 13,
          "skill": "circle-equations"
        },
        {
          "id": "21.2",
          "unitId": "u21",
          "title": {
            "en": "Completing the Square for Circles",
            "es": "Completar el cuadrado para círculos"
          },
          "objective": {
            "en": "Convert general-form circle equations to standard form by completing the square twice to find center and radius.",
            "es": "Convertir ecuaciones generales de círculos a forma estándar completando el cuadrado dos veces para hallar centro y radio."
          },
          "minutes": 14,
          "skill": "circle-complete-square"
        },
        {
          "id": "21.3",
          "unitId": "u21",
          "title": {
            "en": "Central & Inscribed Angles, Arc Length & Sector Area",
            "es": "Ángulos centrales e inscritos, longitud de arco y área de sector"
          },
          "objective": {
            "en": "Calculate arc lengths, sector areas, and circle angles in degrees or radians using circle proportions and angle theorems.",
            "es": "Calcular longitudes de arco, áreas de sectores y ángulos en círculos en grados o radianes usando proporciones y teoremas de ángulos."
          },
          "minutes": 14,
          "skill": "arcs-sectors-angles"
        },
        {
          "id": "21.4",
          "unitId": "u21",
          "title": {
            "en": "2D Area, 3D Volume & Dimension Scaling",
            "es": "Área 2D, volumen 3D y escalado de dimensiones"
          },
          "objective": {
            "en": "Calculate 2D areas and 3D volumes, solve backwards for missing dimensions, and apply k² area and k³ volume scaling laws.",
            "es": "Calcular áreas 2D y volúmenes 3D, despejar dimensiones faltantes y aplicar las leyes de escala k² en área y k³ en volumen."
          },
          "minutes": 15,
          "skill": "area-volume-3d"
        }
      ]
    }
  ]
}

const unitCache = new Map<string, Promise<Unit[]>>()
/** Lazily loads only the single requested SAT course chunk (5 independent chunks). */
export function loadSatTopicUnits(topicId: string): Promise<Unit[]> {
  const cached = unitCache.get(topicId)
  if (cached) return cached
  const p: Promise<Unit[]> = topicId === 'algebra-1'
    ? import('./part1Loader').then(m => m.UNITS_PART1)
    : topicId === 'algebra-1-part-2'
      ? import('./part2/index').then(m => m.UNITS_7_12)
      : topicId === 'sat-advanced-math-2'
        ? import('./sat-math/advMath').then(m => m.UNITS_ADV_MATH_2)
        : topicId === 'sat-problem-solving-data'
          ? import('./sat-math/psda').then(m => m.UNITS_PSDA)
          : topicId === 'sat-geometry-trig'
            ? import('./sat-math/geoTrig').then(m => m.UNITS_GEO_TRIG)
            : Promise.resolve([])
  unitCache.set(topicId, p)
  return p
}
