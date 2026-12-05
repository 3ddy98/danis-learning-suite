import { L, type HistoryNote } from '../../types'
import { HISTORY_SAT_MATH } from './sat-math/index'

const note = (
  era: [string, string],
  title: [string, string],
  figure: [string, string],
  story: [string, string],
  term: [string, string],
  roots: [string, string],
  funFact: [string, string],
): HistoryNote => ({
  era: L(...era),
  title: L(...title),
  figure: L(...figure),
  story: L(...story),
  wordOrigin: { term: L(...term), roots: L(...roots) },
  funFact: L(...funFact),
})

/** Historical context, mathematicians, Greek & Latin word roots, and fun facts keyed by lesson id (0.1–12.5). */
export const HISTORY: Record<string, HistoryNote> = {
  /* ---------- Part 1: Units 0–6 ---------- */
  '0.1': note(
    ['Baghdad · c. 820 CE', 'Bagdad · c. 820 d. C.'],
    ['How Balancing Equations Gave Algebra Its Name', 'Cómo el equilibrio dio nombre al álgebra'],
    ['Al-Khwarizmi', 'Al-Juarismi'],
    [
      'At Baghdad’s House of Wisdom, Muhammad ibn Musa al-Khwarizmi wrote the first systematic textbook on solving equations for trade, land measurement, and inheritance. When his Arabic book reached Europe in Latin translation, the title word al-jabr (“restoring broken parts”) became Latin algebra—and the Latinized form of his own name, Algoritmi, gave us the word algorithm.',
      'En la Casa de la Sabiduría de Bagdad, Muhammad ibn Musa al-Juarismi escribió el primer tratado sistemático sobre ecuaciones aplicadas al comercio, tierras y herencias. Al traducirse al latín en Europa, la palabra árabe al-jabr («restaurar partes rotas») pasó a ser algebra, y la forma latina de su nombre, Algoritmi, originó la palabra algoritmo.',
    ],
    ['Algebra', 'Álgebra'],
    ['Arabic al-jabr via Medieval Latin algebra — “reunion of broken parts”', 'Del árabe al-jabr vía latín medieval algebra: «reunión de partes rotas»'],
    [
      'In medieval Spain, an algebrista was not only a mathematician—it was also the everyday word for a bone-setter who reunited broken bones!',
      'En la España medieval, un algebrista no solo era alguien que resolvía ecuaciones: ¡también era el oficio del curandero que componía huesos rotos!',
    ],
  ),
  '1.1': note(
    ['India · 628 CE & England · 1685', 'India · 628 d. C. e Inglaterra · 1685'],
    ['From “Fortunes and Debts” to the Number Line', 'De «fortunas y deudas» a la recta numérica'],
    ['Brahmagupta & John Wallis', 'Brahmagupta y John Wallis'],
    [
      'Indian mathematician Brahmagupta wrote the earliest clear arithmetic rules for zero and negative numbers, calling positive numbers “fortunes” and negatives “debts.” Over a thousand years later, English mathematician John Wallis pictured those numbers as steps left and right along a straight line—creating the number line you use today.',
      'El matemático indio Brahmagupta escribió las primeras reglas claras para el cero y los números negativos, llamando «fortunas» a los positivos y «deudas» a los negativos. Más de mil años después, el inglés John Wallis los representó como pasos a izquierda y derecha sobre una línea: la recta numérica actual.',
    ],
    ['Integer', 'Entero'],
    ['Latin integer — “whole, untouched” (same root as integrity)', 'Del latín integer: «íntegro, intacto» (misma raíz que integridad)'],
    [
      'European scholars resisted negative numbers so stubbornly that as late as the 1500s they still called them numeri absurdi—“absurd numbers”!',
      'En Europa hubo tanta resistencia a los números negativos que todavía en el siglo XVI los llamaban numeri absurdi: ¡«números absurdos»!',
    ],
  ),
  '1.2': note(
    ['Europe · 1500s–1600s', 'Europa · siglos XVI–XVII'],
    ['Before Parentheses: Chains Over Numbers', 'Antes del paréntesis: cadenas sobre los números'],
    ['François Viète & early printers', 'François Viète y primeros impresores'],
    [
      'Modern order of operations grew gradually as printers needed compact formulas that fit neatly on one line of type. Before curved parentheses became standard in the 1600s, algebraists grouped terms by drawing a long horizontal bar—called a vinculum—across the top of an expression, a habit that still survives in fraction bars and the roof of √.',
      'La jerarquía de operaciones se consolidó cuando las imprentas necesitaron fórmulas compactas en una sola línea. Antes de que los paréntesis curvos se generalizaran en el siglo XVII, se agrupaban términos trazando una barra horizontal encima —un vinculum—, costumbre que sobrevive en la barra de fracción y el techo de √.',
    ],
    ['Parenthesis', 'Paréntesis'],
    ['Greek para (“beside”) + en (“in”) + thesis (“placing”) — “set in beside”', 'Del griego para («junto a») + en («dentro») + thesis («colocar»)'],
    [
      'The Latin word vinculum literally means “chain” or “bond”—so a fraction bar is really a chain binding the top and bottom together before you divide!',
      'La palabra latina vinculum significa «cadena» o «vínculo»: ¡así que la barra de una fracción es una cadena que ata numerador y denominador antes de dividir!',
    ],
  ),
  '1.3': note(
    ['Alexandria · c. 250 CE & France · 1637', 'Alejandría · c. 250 d. C. y Francia · 1637'],
    ['How “x” Became the Mystery Letter', 'Cómo «x» se convirtió en la letra misteriosa'],
    ['Diophantus & René Descartes', 'Diofanto y René Descartes'],
    [
      'In Roman-era Alexandria, Greek mathematician Diophantus invented the first shorthand symbol for an unknown number, calling it simply ho arithmos (“the number”). Fourteen centuries later, René Descartes settled on letters near the start of the alphabet (a, b, c) for known constants and letters at the end (x, y, z) for unknowns.',
      'En la Alejandría de época romana, el griego Diofanto creó el primer símbolo abreviado para una cantidad desconocida y la llamó ho arithmos («el número»). Catorce siglos después, René Descartes fijó las primeras letras (a, b, c) para constantes conocidas y las últimas (x, y, z) para incógnitas.',
    ],
    ['Variable & Constant', 'Variable y constante'],
    ['Latin variabilis (“changeable”) and constans (“standing firm”)', 'Del latín variabilis («cambiable») y constans («que se mantiene firme»)'],
    [
      'An ancient Greek anthology preserves a riddle said to be on Diophantus’s tombstone—setting up a linear equation from the clues reveals he lived to age 84!',
      'Una antigua antología griega conserva un acertijo atribuido a la lápida de Diofanto: al plantear una ecuación lineal con sus pistas, ¡se descubre que vivió 84 años!',
    ],
  ),
  '1.4': note(
    ['Alexandria · c. 300 BCE', 'Alejandría · c. 300 a. C.'],
    ['Euclid’s Cut-Up Rectangles', 'Los rectángulos recortados de Euclides'],
    ['Euclid of Alexandria', 'Euclides de Alejandría'],
    [
      'Long before letters stood for numbers, Greek geometer Euclid proved the distributive property a(b + c) = ab + ac in Book II of his Elements by slicing a single rectangle of height a and width b + c into two smaller rectangles of areas ab and ac. Seeing area proved the rule worked for every positive length at once.',
      'Mucho antes de usar letras para números, el geómetra griego Euclides demostró la propiedad distributiva a(b + c) = ab + ac en el Libro II de sus Elementos cortando un rectángulo de altura a y base b + c en dos rectángulos de áreas ab y ac. El área probaba la regla para toda longitud positiva.',
    ],
    ['Coefficient & Distribute', 'Coeficiente y distribuir'],
    ['Latin co- + efficere (“work together”, coined by Viète) & distribuere (“deal out”)', 'Del latín co- + efficere («obrar juntos», acuñado por Viète) y distribuere («repartir»)'],
    [
      'Euclid’s Elements remained the world’s standard mathematics textbook for over 2,000 years—printed in more than a thousand editions since 1482!',
      'Los Elementos de Euclides fueron el manual de matemáticas de referencia durante más de 2,000 años, ¡con más de mil ediciones impresas desde 1482!',
    ],
  ),
  '2.1': note(
    ['London · 1557', 'Londres · 1557'],
    ['Why the Equals Sign Has Two Parallel Bars', 'Por qué el signo igual tiene dos barras paralelas'],
    ['Robert Recorde', 'Robert Recorde'],
    [
      'Before 1557, European scholars wrote out Latin phrases like aequalis est (“is equal to”) over and over. Welsh physician and mathematician Robert Recorde grew tired of repeating the words in his textbook The Whetstone of Witte and introduced the = sign—two parallel lines of identical length, “bicause noe 2 thynges can be moare equalle.”',
      'Antes de 1557, en Europa se escribían una y otra vez frases en latín como aequalis est («es igual a»). El médico y matemático galés Robert Recorde se cansó de repetirlo en su libro The Whetstone of Witte e inventó el signo =: dos líneas paralelas de igual longitud porque «ningunas dos cosas pueden ser más iguales».',
    ],
    ['Equation', 'Ecuación'],
    ['Latin aequatio (“an equalizing”), from aequus (“level, even”)', 'Del latín aequatio («igualación»), de aequus («nivelado, parejo»)'],
    [
      'Recorde’s original printed = sign was nearly five times longer than today’s—it looked almost like a miniature pair of railroad tracks!',
      'El primer signo = impreso por Recorde era casi cinco veces más largo que el actual: ¡parecía un pequeño tramo de vías de tren!',
    ],
  ),
  '2.2': note(
    ['Ancient Egypt · c. 1650 BCE', 'Antiguo Egipto · c. 1650 a. C.'],
    ['Solving “Heap” Puzzles on Papyrus', 'Resolver problemas de «montón» en papiro'],
    ['Ahmes (Rhind Papyrus)', 'Ahmes (Papiro de Rhind)'],
    [
      'More than 3,600 years ago, Egyptian scribe Ahmes copied dozens of two-step linear puzzles onto the Rhind Papyrus, calling the unknown quantity aha (“heap”). Without inverse-operation algebra, scribes guessed a convenient test number, saw how far off the total landed, and scaled their guess proportionally—a trick called false position.',
      'Hace más de 3,600 años, el escriba egipcio Ahmes copió decenas de problemas lineales de dos pasos en el Papiro de Rhind y llamó aha («montón») a la incógnita. Sin operaciones inversas simbólicas, probaban un número cómodo, veían cuánto se alejaba el total y ajustaban proporcionalmente: el método de falsa posición.',
    ],
    ['Inverse', 'Inverso'],
    ['Latin inversus — “turned upside down or backward”', 'Del latín inversus: «vuelto al revés o hacia atrás»'],
    [
      'The Rhind Papyrus is over 5 metres long and opens with a grand title: “Accurate reckoning for inquiring into all things, and the knowledge of all obscure secrets.”',
      'El Papiro de Rhind mide más de 5 metros y abre con un título ambicioso: «Cálculo exacto para indagar en todas las cosas y conocer todos los secretos oscuros».',
    ],
  ),
  '2.3': note(
    ['Baghdad · c. 820 CE', 'Bagdad · c. 820 d. C.'],
    ['Al-Muqabala: Canceling Matching Terms Across “=”', 'Al-muqabala: cancelar términos iguales a ambos lados'],
    ['Al-Khwarizmi', 'Al-Juarismi'],
    [
      'Al-Khwarizmi paired two fundamental moves in his book’s title. Al-jabr (“restoration”) added a subtracted term to both sides, while al-muqabala (“balancing” or “confrontation”) subtracted identical variable or number terms from both sides—the exact move you make when x appears on both sides of an equation.',
      'Al-Juarismi unió dos movimientos esenciales en el título de su obra. Al-jabr («restauración») sumaba un término restado a ambos lados, mientras que al-muqabala («equilibrio» o «oposición») restaba términos iguales de ambos lados: exactamente lo que haces cuando x aparece en los dos lados.',
    ],
    ['Identity', 'Identidad'],
    ['Late Latin identitas (“sameness”, from idem “the same”) — true for every x', 'Del latín tardío identitas («mismidad», de idem «lo mismo»): cierta para todo x'],
    [
      'For centuries, mathematicians wrote out entire multi-step equations in full prose sentences without a single symbol—historians call that era rhetorical algebra.',
      'Durante siglos, las ecuaciones de varios pasos se escribían enteras con palabras y sin un solo símbolo: los historiadores llaman a esa etapa álgebra retórica.',
    ],
  ),
  '2.4': note(
    ['France · 1591', 'Francia · 1591'],
    ['The Royal Code-Breaker Who Made Words Symbolic', 'El descifrador real que volvió simbólicas las palabras'],
    ['François Viète', 'François Viète'],
    [
      'French lawyer and mathematician François Viète showed in 1591 that translating a word problem into letters turned one isolated puzzle into a blueprint for solving thousands of similar problems at once. He used vowels for unknowns and consonants for given quantities, launching modern symbolic algebra.',
      'El abogado y matemático francés François Viète demostró en 1591 que traducir un problema verbal a letras convertía un acertijo aislado en una plantilla capaz de resolver miles de problemas parecidos a la vez. Usó vocales para incógnitas y consonantes para datos, inaugurando el álgebra simbólica.',
    ],
    ['Problem', 'Problema'],
    ['Greek problema — “something thrown forward” as a challenge to face', 'Del griego problema: «algo lanzado hacia delante» como reto por resolver'],
    [
      'Working for King Henry IV, Viète cracked a 500-symbol Spanish military cipher so fast that King Philip II complained to the Pope that France was using sorcery!',
      'Al servicio de Enrique IV, Viète descifró un código militar español de 500 símbolos tan rápido que Felipe II se quejó al Papa alegando que Francia usaba brujería.',
    ],
  ),
  '3.1': note(
    ['England · 1631', 'Inglaterra · 1631'],
    ['The Astronomer Who Printed “<” and “>”', 'El astrónomo que imprimió «<» y «>»'],
    ['Thomas Harriot', 'Thomas Harriot'],
    [
      'The sleek inequality symbols < and > first appeared in print in 1631 inside English mathematician Thomas Harriot’s posthumous algebra book Artis Analyticae Praxis. Before Harriot, authors had to spell out Latin phrases like major est (“is greater than”) or minor est (“is less than”) inside every comparison.',
      'Los símbolos < y > aparecieron impresos por primera vez en 1631 en el tratado póstumo de álgebra Artis Analyticae Praxis del inglés Thomas Harriot. Antes de Harriot, había que escribir en latín frases como major est («es mayor que») o minor est («es menor que») en cada comparación.',
    ],
    ['Inequality', 'Desigualdad'],
    ['Latin in- (“not”) + aequalis (“equal”)', 'Del latín in- («no») + aequalis («igual»)'],
    [
      'Harriot was also a pioneer telescope astronomer—his detailed ink sketch of the Moon from July 1609 actually predates Galileo’s published drawings by four months!',
      'Harriot fue además pionero del telescopio: su dibujo detallado de la Luna de julio de 1609 es cuatro meses anterior a las famosas láminas publicadas por Galileo.',
    ],
  ),
  '3.2': note(
    ['Greece · c. 300 BCE & France · 1734', 'Grecia · c. 300 a. C. y Francia · 1734'],
    ['Adding the Bar to “≤” and Mirroring Order', 'La barra de «≤» y el espejo del orden'],
    ['Euclid & Pierre Bouguer', 'Euclides y Pierre Bouguer'],
    [
      'Euclid’s Common Notions already stated that adding equals to unequals preserves which side is larger, while French hydrographer Pierre Bouguer added the equality bar underneath to create ≤ and ≥ in 1734. Once negative numbers gained a mirror-symmetric number line, multiplying by −1 clearly reversed every left-right order.',
      'Las Nociones Comunes de Euclides ya decían que sumar iguales a desiguales mantiene el orden, y en 1734 el francés Pierre Bouguer añadió la barra inferior para crear ≤ y ≥. Al representar los negativos como espejo de los positivos, multiplicar por −1 mostró visualmente por qué invierte el orden.',
    ],
    ['Symmetry', 'Simetría'],
    ['Greek symmetria (“measured together”, from syn- + metron)', 'Del griego symmetria («medido en conjunto», de syn- + metron)'],
    [
      'Bouguer did not invent ≤ and ≥ in an abstract study—he introduced them in a 1734 paper measuring how brightly starlight shines compared to a candle!',
      'Bouguer no creó ≤ y ≥ en un tratado abstracto: ¡los presentó en un artículo de 1734 donde medía el brillo de la luz solar frente a una vela!',
    ],
  ),
  '3.3': note(
    ['England · 1840s–1850s', 'Inglaterra · décadas de 1840–1850'],
    ['Turning “AND” and “OR” Into Algebra', 'Convertir «Y» y «O» en álgebra'],
    ['George Boole & Augustus De Morgan', 'George Boole y Augustus De Morgan'],
    [
      'A compound inequality like −2 < x ≤ 5 secretly hides the logical word AND—both bounds must hold at the same time. In Victorian England, George Boole and Augustus De Morgan turned logical connectors like AND, OR, and NOT into formal algebraic rules, laying the blueprint for modern digital circuits.',
      'Una desigualdad compuesta como −2 < x ≤ 5 esconde la palabra lógica Y: ambos límites deben cumplirse a la vez. En la Inglaterra victoriana, George Boole y Augustus De Morgan convirtieron Y, O y NO en reglas algebraicas formales que hoy sustentan toda la electrónica digital.',
    ],
    ['Interval', 'Intervalo'],
    ['Latin intervallum — “space between walls”, from inter (“between”) + vallum (“rampart”)', 'Del latín intervallum: «espacio entre murallas», de inter («entre») + vallum («empalizada»)'],
    [
      'Every online price filter (“between $20 and $50”) evaluates the exact same compound-inequality logic as −2 < x ≤ 5 millions of times a second!',
      'Cada filtro de precios en internet («entre $20 y $50») evalúa exactamente la misma lógica de desigualdad compuesta que −2 < x ≤ 5 millones de veces por segundo.',
    ],
  ),
  '3.4': note(
    ['USSR · 1939 & USA · 1947', 'URSS · 1939 y EE. UU. · 1947'],
    ['When “At Most” and “At Least” Won a Nobel Prize', 'Cuando «como mucho» y «al menos» ganaron un Nobel'],
    ['Leonid Kantorovich & George Dantzig', 'Leonid Kantoróvich y George Dantzig'],
    [
      'Real-world budgets and schedules rarely demand exact equality—they set limits like “at most 40 hours” or “at least $500.” Leonid Kantorovich and George Dantzig turned systems of such inequality limits into linear programming, a mathematical toolkit now used to plan shipping routes, hospital shifts, and harvests.',
      'Los presupuestos y horarios reales casi nunca exigen igualdad exacta, sino límites como «como mucho 40 horas» o «al menos $500». Leonid Kantoróvich y George Dantzig transformaron esas desigualdades en la programación lineal, clave hoy para organizar rutas de envío, turnos médicos y cosechas.',
    ],
    ['Constraint', 'Restricción'],
    ['Latin constringere — “to draw tight together”', 'Del latín restringere / constringere: «ceñir o apretar límites»'],
    [
      'As a PhD student, George Dantzig walked in late, copied two famous unsolved problems off the board thinking they were homework, and handed in solutions to both!',
      'Siendo estudiante de doctorado, George Dantzig llegó tarde, copió dos famosos problemas sin resolver creyendo que eran tarea ¡y entregó la solución de ambos!',
    ],
  ),
  '4.1': note(
    ['France · 1630s', 'Francia · década de 1630'],
    ['The Marriage of Geometry and Algebra', 'El matrimonio entre la geometría y el álgebra'],
    ['René Descartes & Pierre de Fermat', 'René Descartes y Pierre de Fermat'],
    [
      'Independently in the 1630s, René Descartes and Pierre de Fermat discovered that giving every point on a flat plane an ordered pair (x, y) let equations draw shapes—and let geometric curves become algebra problems. The grid is called the Cartesian plane after Descartes’s Latinized name, Cartesius.',
      'De forma independiente en la década de 1630, René Descartes y Pierre de Fermat descubrieron que asignar a cada punto un par ordenado (x, y) permitía que las ecuaciones dibujaran figuras y que la geometría se resolviera con álgebra. El plano cartesiano lleva su nombre en latín: Cartesius.',
    ],
    ['Quadrant & Origin', 'Cuadrante y origen'],
    ['Latin quadrans (“a fourth part”) and origo (“beginning, source”)', 'Del latín quadrans («cuarta parte») y origo («principio, nacimiento»)'],
    [
      'The popular story that Descartes invented coordinates watching a fly walk across his bedroom ceiling is probably a myth—he actually developed them to crack ancient Greek curve puzzles!',
      'La famosa historia de que Descartes inventó las coordenadas mirando una mosca en el techo probablemente es leyenda: en realidad las creó para resolver antiguos problemas griegos de curvas.',
    ],
  ),
  '4.2': note(
    ['France · c. 1350 & Italy · 1638', 'Francia · c. 1350 e Italia · 1638'],
    ['Graphing Motion Three Centuries Before Descartes', 'Graficar el movimiento tres siglos antes de Descartes'],
    ['Nicole Oresme & Galileo Galilei', 'Nicolás Oresme y Galileo Galilei'],
    [
      'Almost 300 years before Descartes published coordinate geometry, French bishop and scholar Nicole Oresme sketched early graphs plotting how speed changes over time. He saw that a constant rate of change produces a straight line with steady steepness—the same idea Galileo later used to describe falling objects.',
      'Casi 300 años antes de Descartes, el erudito francés Nicolás Oresme dibujó gráficas pioneras de cómo cambia la velocidad con el tiempo. Observó que una tasa de cambio constante forma una recta de inclinación fija, la misma idea que Galileo usó después para estudiar la caída de los cuerpos.',
    ],
    ['Gradient (Slope)', 'Pendiente'],
    ['Latin pendere (“to hang or slant”); its science twin gradient comes from gradi (“to step”)', 'Del latín pendere («inclinarse, colgar»); su término hermano gradiente viene de gradi («dar pasos»)'],
    [
      'Why is slope called m? Many books guess French monter (“to climb”), yet math historians have searched Descartes and Euler and found no proof—the origin of m remains a genuine mystery!',
      '¿Por qué se usa m para la pendiente? Muchos citan el francés monter («subir»), pero los historiadores no hallan prueba en Descartes ni en Euler: ¡el origen de la m sigue siendo un misterio!',
    ],
  ),
  '4.3': note(
    ['Milan & Bologna · 1748', 'Milán y Bolonia · 1748'],
    ['Teaching Lines in Everyday Language', 'Enseñar rectas en un idioma para todos'],
    ['Maria Gaetana Agnesi', 'Maria Gaetana Agnesi'],
    [
      'In 1748, Italian mathematician Maria Gaetana Agnesi published Analytical Institutions, one of the clearest early textbooks connecting linear and curved equations to their graphs. Defying tradition, she wrote it in everyday Italian rather than scholarly Latin so younger learners—including her own brothers—could read it directly.',
      'En 1748, la matemática italiana Maria Gaetana Agnesi publicó Instituciones analíticas, uno de los manuales más claros de su época al conectar ecuaciones con gráficas. Rompiendo la costumbre, lo escribió en italiano corriente en vez de latín académico para que jóvenes estudiantes pudieran leerlo sin barreras.',
    ],
    ['Intercept', 'Intercepto'],
    ['Latin intercipere — “to catch between, cut across”', 'Del latín intercipere: «cortar el paso, atravesar»'],
    [
      'Impressed by her book, Pope Benedict XIV appointed Agnesi to the mathematics chair at the University of Bologna in 1750—making her one of the first women university math professors.',
      'Impresionado por su obra, el papa Benedicto XIV nombró a Agnesi catedrática de matemáticas en la Universidad de Bolonia en 1750, una de las primeras mujeres en ocupar una cátedra universitaria.',
    ],
  ),
  '4.4': note(
    ['Prague · 1609', 'Praga · 1609'],
    ['Turning Raw Tables of Data Into Exact Rules', 'Convertir tablas de datos en leyes exactas'],
    ['Johannes Kepler', 'Johannes Kepler'],
    [
      'Astronomer Tycho Brahe spent decades filling notebooks with raw numerical observations of Mars in the night sky. Johannes Kepler inherited those tables and labored for years to find the exact algebraic rules hidden inside the numbers—proving that messy measurements can reveal crisp mathematical laws.',
      'El astrónomo Tycho Brahe pasó décadas llenando cuadernos con observaciones numéricas de Marte. Johannes Kepler heredó esas tablas y trabajó años hasta descubrir las leyes algebraicas exactas escondidas en los datos, demostrando que las mediciones revelan reglas matemáticas precisas.',
    ],
    ['Data', 'Datos'],
    ['Latin data — “things given” (plural of datum, “a given fact”)', 'Del latín data: «cosas dadas» (plural de datum, «lo dado»)'],
    [
      'A tiny disagreement of just 8 arcminutes—about a quarter of the full Moon’s width—convinced Kepler to discard circular orbits and discover that planets move in ellipses!',
      'Una diferencia minúscula de apenas 8 minutos de arco —un cuarto del ancho de la Luna llena— convenció a Kepler de descartar las órbitas circulares y descubrir que los planetas siguen elipses.',
    ],
  ),
  '5.1': note(
    ['Alexandria · c. 355–415 CE', 'Alejandría · c. 355–415 d. C.'],
    ['Where Lines Meet in Ancient Alexandria', 'Donde se cruzan las rectas en Alejandría'],
    ['Hypatia of Alexandria', 'Hipatia de Alejandría'],
    [
      'As one of the earliest well-documented women mathematicians, Hypatia taught and edited commentaries on Diophantus’s algebra and Apollonius’s geometry in Alexandria. Her work linked geometric intersections with algebraic equations—the same bridge you use when reading a system’s solution at the crossing point of two lines.',
      'Una de las primeras matemáticas documentadas de la historia, Hipatia enseñó y editó comentarios sobre el álgebra de Diofanto y la geometría de Apolonio en Alejandría. Su labor unió intersecciones geométricas con ecuaciones algebraicas, el mismo puente que usas al leer la solución de un sistema en el cruce de dos rectas.',
    ],
    ['System & Parallel', 'Sistema y paralelas'],
    ['Greek systema (“whole made of parts”) and parallelos (“beside one another”)', 'Del griego systema («conjunto formado por partes») y parallelos («una junto a otra»)'],
    [
      'On a flat plane, parallel lines never intersect—yet in projective geometry (the math behind Renaissance perspective art), parallel lines meet at a single “point at infinity” on the horizon!',
      'En un plano euclidiano dos paralelas nunca se cruzan, pero en geometría proyectiva —la matemática de la perspectiva en pintura— ¡se encuentran en un único «punto del infinito» en el horizonte!',
    ],
  ),
  '5.2': note(
    ['Cambridge · 1707', 'Cambridge · 1707'],
    ['Newton’s Anonymous Algebra Handbook', 'El manual anónimo de álgebra de Newton'],
    ['Isaac Newton', 'Isaac Newton'],
    [
      'Before inventing calculus became his legend, Isaac Newton spent years lecturing on algebra at Cambridge. His published lecture notes, Arithmetica Universalis, organized the method of solving simultaneous equations by isolating one variable and substituting that equivalent expression into another equation.',
      'Mucho antes de ser célebre por el cálculo, Isaac Newton impartió durante años clases de álgebra en Cambridge. Sus apuntes publicados, Arithmetica Universalis, sistematizaron el método de despejar una variable y sustituir su expresión equivalente en otra ecuación.',
    ],
    ['Substitute', 'Sustituir'],
    ['Latin substituere — “to place under or in place of” (sub + statuere)', 'Del latín substituere: «colocar en lugar de» (sub + statuere)'],
    [
      'Newton originally let Arithmetica Universalis go to print without his name on the cover because he felt his classroom notes were too rough—yet it shaped algebra courses for a century!',
      'Newton dejó imprimir Arithmetica Universalis sin su nombre en la portada porque juzgaba demasiado sencillos sus apuntes de clase, ¡y sin embargo marcó la enseñanza del álgebra durante un siglo!',
    ],
  ),
  '5.3': note(
    ['Han Dynasty China · c. 200 BCE–100 CE', 'China de la dinastía Han · c. 200 a. C.–100 d. C.'],
    ['Eliminating Variables With Bamboo Counting Rods', 'Eliminar variables con varillas de bambú'],
    ['Nine Chapters on the Mathematical Art', 'Los nueve capítulos del arte matemático'],
    [
      'Over 1,700 years before Carl Friedrich Gauss popularized elimination in Europe, Chapter 8 of China’s Nine Chapters on the Mathematical Art solved systems of up to five grain-harvest equations by aligning coefficients in columns and subtracting scaled rows to eliminate variables one by one.',
      'Más de 1,700 años antes de que Carl Friedrich Gauss difundiera la eliminación en Europa, el capítulo 8 de Los nueve capítulos del arte matemático resolvía sistemas de hasta cinco ecuaciones de cosechas alineando coeficientes en columnas y restando filas escaladas para eliminar variables una a una.',
    ],
    ['Eliminate', 'Eliminar'],
    ['Latin eliminare — “to push across the threshold” (e- “out” + limen “threshold”)', 'Del latín eliminare: «sacar más allá del umbral» (e- «fuera» + limen «umbral»)'],
    [
      'Chinese mathematicians used red bamboo rods for positive numbers and black rods for negative numbers on their counting boards—centuries before Europe even accepted negatives!',
      'En esos tableros de cálculo chinos se usaban varillas de bambú rojas para los positivos y negras para los negativos, ¡siglos antes de que Europa aceptara los números negativos!',
    ],
  ),
  '5.4': note(
    ['Japan · 1683 & Switzerland · 1750', 'Japón · 1683 y Suiza · 1750'],
    ['Two Continents, One Breakthrough on Systems', 'Dos continentes, un mismo hallazgo sobre sistemas'],
    ['Seki Takakazu & Gabriel Cramer', 'Seki Takakazu y Gabriel Cramer'],
    [
      'Real problems about prices, mixtures, and intersecting curves drove mathematicians across the globe to streamline solving systems. Working completely apart, Japanese master Seki Takakazu (1683) and Swiss mathematician Gabriel Cramer (1750) both built systematic determinant formulas to solve simultaneous linear equations at once.',
      'Problemas reales de precios, mezclas y curvas llevaron a matemáticos de todo el mundo a agilizar los sistemas. Trabajando sin conocerse, el maestro japonés Seki Takakazu (1683) y el suizo Gabriel Cramer (1750) idearon fórmulas con determinantes para resolver sistemas lineales de golpe.',
    ],
    ['Simultaneous', 'Simultáneo'],
    ['Latin simul — “at the same time, together”', 'Del latín simul: «al mismo tiempo, juntos»'],
    [
      'During Edo-period Japan’s isolation, Seki Takakazu discovered determinants nearly 70 years before Cramer—and also computed π accurately to 10 decimal places!',
      'Durante el aislamiento del Japón del periodo Edo, Seki Takakazu descubrió los determinantes casi 70 años antes que Cramer, ¡y además calculó π con 10 decimales exactos!',
    ],
  ),
  '6.1': note(
    ['France · 1484 & 1637', 'Francia · 1484 y 1637'],
    ['How Superscripts Replaced “xxxx”', 'Cómo los superíndices reemplazaron a «xxxx»'],
    ['Nicolas Chuquet & René Descartes', 'Nicolas Chuquet y René Descartes'],
    [
      'Before exponent notation existed, algebraists wrote out repeated letters like xxxx or used medieval words like zensus (“square”) and cubus (“cube”). French physician Nicolas Chuquet tried raised numbers in 1484, and René Descartes popularized our crisp modern superscripts x³, x⁴, x⁵ in 1637.',
      'Antes de los exponentes, se escribían letras repetidas como xxxx o palabras medievales como zensus («cuadrado») y cubus («cubo»). El médico francés Nicolas Chuquet ensayó números elevados en 1484, y René Descartes popularizó en 1637 los superíndices modernos x³, x⁴, x⁵.',
    ],
    ['Exponent', 'Exponente'],
    ['Coined by Michael Stifel (1544) from Latin exponere — “to set out in view”', 'Acuñado por Michael Stifel (1544) del latín exponere: «poner a la vista»'],
    [
      'Oddly, Descartes wrote x³ and x⁴ with superscripts yet still preferred writing xx instead of x²—because printers needed the exact same width for both!',
      'Curiosamente, Descartes escribía x³ y x⁴ con superíndice, pero seguía escribiendo xx en vez de x² porque a los impresores les ocupaba casi lo mismo.',
    ],
  ),
  '6.2': note(
    ['Persia · c. 1070 & France · 1591', 'Persia · c. 1070 y Francia · 1591'],
    ['The Poet Who Mapped Polynomials', 'El poeta que clasificó los polinomios'],
    ['Omar Khayyam', 'Omar Jayam'],
    [
      'Famous today for the Rubaiyat poems, Persian mathematician and astronomer Omar Khayyam wrote a landmark Treatise on Demonstration of Problems of Algebra classifying polynomial equations up to degree 3. Centuries later, European notation united terms of every degree into the clean polynomial arithmetic you practice here.',
      'Famoso hoy por los poemas del Rubaiyat, el matemático y astrónomo persa Omar Jayam escribió un tratado histórico que clasificaba ecuaciones polinómicas hasta el grado 3. Siglos después, la notación europea unificó términos de cualquier grado en la aritmética polinómica actual.',
    ],
    ['Polynomial', 'Polinomio'],
    ['Greek poly- (“many”) + Latin nomen (“name, term”); degree comes from Latin gradus (“step”)', 'Híbrido del griego poly- («muchos») + latín nomen («término»); grado viene del latín gradus («escalón»)'],
    [
      'Khayyam also led the reform of the Persian solar calendar in 1079—making it slightly more accurate per year than the Gregorian calendar introduced in Europe 500 years later!',
      'Jayam dirigió además la reforma del calendario solar persa en 1079, ¡logrando incluso algo más de precisión anual que el calendario gregoriano adoptado en Europa 500 años después!',
    ],
  ),
  '6.3': note(
    ['Alexandria · c. 300 BCE', 'Alejandría · c. 300 a. C.'],
    ['The Oldest Algorithm Still Running Today', 'El algoritmo más antiguo que aún usamos hoy'],
    ['Euclid of Alexandria', 'Euclides de Alejandría'],
    [
      'In Book VII of the Elements, Euclid recorded a simple repeated-division recipe for finding the greatest common factor of any two whole numbers. That same idea—pulling out the largest shared divisor—is step one whenever you factor an algebraic polynomial.',
      'En el Libro VII de los Elementos, Euclides describió un procedimiento rápido de divisiones repetidas para hallar el máximo común divisor de dos enteros. Esa misma idea —extraer el mayor divisor compartido— es el primer paso cada vez que factorizas un polinomio.',
    ],
    ['Factor', 'Factor'],
    ['Latin factor — “doer, maker” (from facere “to make”), the pieces that build a product', 'Del latín factor: «hacedor, creador» (de facere «hacer»), las piezas que forman un producto'],
    [
      'Euclid’s 2,300-year-old greatest common factor algorithm is still executed billions of times every day inside modern internet security and encryption!',
      '¡El algoritmo de Euclides de hace 2,300 años para el máximo común divisor sigue ejecutándose miles de millones de veces al día en la seguridad y el cifrado de internet!',
    ],
  ),
  '6.4': note(
    ['England · 1631 & France · 1590s', 'Inglaterra · 1631 y Francia · década de 1590'],
    ['The Secret Link Between Roots and Coefficients', 'El vínculo oculto entre raíces y coeficientes'],
    ['Thomas Harriot & François Viète', 'Thomas Harriot y François Viète'],
    [
      'By multiplying out linear factors like (x − a)(x − b) = x² − (a + b)x + ab, Thomas Harriot and François Viète discovered that a trinomial’s constant term is the product of its numbers and the middle coefficient is their sum—the exact sum-and-product rule that cracks x² + bx + c.',
      'Al multiplicar factores lineales como (x − a)(x − b) = x² − (a + b)x + ab, Thomas Harriot y François Viète descubrieron que la constante del trinomio es el producto de los números y el coeficiente central es su suma: exactamente la regla que factoriza x² + bx + c.',
    ],
    ['Trinomial', 'Trinomio'],
    ['Latin tri- (“three”) + nomen (“name, term”)', 'Del latín tri- («tres») + nomen («nombre, término»)'],
    [
      'Viète’s sum-and-product relations work for polynomials of EVERY degree—not just quadratics—and are still called Vieta’s formulas in math competitions worldwide!',
      'Las relaciones de suma y producto de Viète valen para polinomios de CUALQUIER grado, no solo cuadráticos, y aún se llaman fórmulas de Vieta en todo el mundo.',
    ],
  ),

  /* ---------- Part 2: Units 7–12 ---------- */
  '7.1': note(
    ['Germany · 1673 & 1837', 'Alemania · 1673 y 1837'],
    ['From Smooth Curves to “One Input, One Output”', 'De curvas suaves a «una entrada, una salida»'],
    ['Leibniz & Dirichlet', 'Leibniz y Dirichlet'],
    [
      'Gottfried Wilhelm Leibniz coined the word function in 1673 to describe geometric lengths tied to a curve. Later, in 1837, Peter Gustav Lejeune Dirichlet freed the concept from needing a single formula—defining a function simply as any rule matching every input with exactly one definite output.',
      'Gottfried Wilhelm Leibniz acuñó el término función en 1673 para describir longitudes ligadas a una curva. Más tarde, en 1837, Peter Gustav Lejeune Dirichlet liberó la idea de necesitar una sola fórmula: definió función como cualquier regla que asigna a cada entrada exactamente una salida.',
    ],
    ['Function', 'Función'],
    ['Latin functio — “performance, execution” (from fungi “to perform a task”)', 'Del latín functio: «cumplimiento, desempeño» (de fungi «ejecutar una tarea»)'],
    [
      'Dirichlet stunned mathematicians who thought every function had to be drawn smoothly by inventing a function that outputs 1 for every fraction and 0 for every irrational number!',
      'Dirichlet asombró a quienes creían que toda función debía dibujarse de un trazo al inventar una función que devuelve 1 en cada fracción y 0 en cada número irracional.',
    ],
  ),
  '7.2': note(
    ['St. Petersburg · 1734', 'San Petersburgo · 1734'],
    ['The Man Who Invented f(x) — and Half Our Math Symbols', 'Quien inventó f(x) y la mitad de nuestros símbolos'],
    ['Leonhard Euler', 'Leonhard Euler'],
    [
      'Swiss mathematician Leonhard Euler introduced the compact notation f(x) in 1734 so readers could see both the rule’s name and its input at a glance. Euler was the master designer of mathematical language—he also popularized π for circle ratios, Σ for sums, and e for continuous growth.',
      'El matemático suizo Leonhard Euler introdujo la notación f(x) en 1734 para mostrar de un vistazo el nombre de la regla y su entrada. Euler fue el gran diseñador del lenguaje matemático: también popularizó π para el círculo, Σ para sumas y e para el crecimiento continuo.',
    ],
    ['Notation', 'Notación'],
    ['Latin notatio — “a marking down” (from nota “mark, sign”)', 'Del latín notatio: «acción de señalar o marcar» (de nota «marca, signo»)'],
    [
      'Even after going completely blind in his later years, Euler dictated hundreds of new research papers from memory—his collected works fill more than 80 volumes!',
      'Incluso tras quedar totalmente ciego en sus últimos años, Euler dictó de memoria cientos de artículos originales: ¡sus obras completas llenan más de 80 volúmenes!',
    ],
  ),
  '7.3': note(
    ['France · 1740s', 'Francia · década de 1740'],
    ['Setting Realistic Boundaries on Nature’s Equations', 'Poner límites reales a las ecuaciones de la naturaleza'],
    ['Émilie du Châtelet', 'Émilie du Châtelet'],
    [
      'While translating Isaac Newton’s Principia into French and writing extensive mathematical commentary, physicist and mathematician Émilie du Châtelet emphasized how physical measurements restrict which inputs and outputs make sense—just as real situations shrink a function’s domain and range.',
      'Al traducir los Principia de Isaac Newton al francés y añadir extensos comentarios matemáticos, la física y matemática Émilie du Châtelet mostró cómo las magnitudes reales restringen qué entradas y salidas tienen sentido, igual que el contexto limita el dominio y el rango.',
    ],
    ['Domain', 'Dominio'],
    ['Latin dominium — “territory, property”, the home territory of allowed inputs', 'Del latín dominium: «territorio, propiedad», el terreno propio de las entradas válidas'],
    [
      'Du Châtelet’s 1759 translation and commentary of Newton’s Principia was so accurate that it remains the standard French edition more than 260 years later!',
      'La traducción y los comentarios de Du Châtelet de 1759 fueron tan precisos que, más de 260 años después, ¡siguen siendo la edición francesa de referencia de Newton!',
    ],
  ),
  '7.4': note(
    ['Braunschweig, Germany · c. 1785', 'Brunswick, Alemania · c. 1785'],
    ['Eight-Year-Old Gauss Outsmarts Busywork', 'Gauss a los ocho años supera un castigo escolar'],
    ['Carl Friedrich Gauss', 'Carl Friedrich Gauss'],
    [
      'According to a famous story, a schoolteacher tried to keep young Carl Friedrich Gauss busy by asking the class to add every whole number from 1 to 100. Spotting the constant step d = 1, Gauss paired the ends—1 + 100 = 101, 2 + 99 = 101—counted 50 pairs, and handed in 5050 in moments.',
      'Cuenta una célebre anécdota que un maestro pidió a la clase sumar del 1 al 100 para ganar tiempo. Al ver el paso constante d = 1, el niño Carl Friedrich Gauss emparejó los extremos —1 + 100 = 101, 2 + 99 = 101—, contó 50 parejas y entregó 5050 en segundos.',
    ],
    ['Arithmetic & Sequence', 'Aritmética y sucesión'],
    ['Greek arithmos (“number”) and Latin sequentia (“a following”)', 'Del griego arithmos («número») y del latín sequentia («seguimiento, serie»)'],
    [
      'Gauss’s end-pairing shortcut works on ANY arithmetic sequence, because as one end rises by d each step, the opposite end drops by the exact same d!',
      'El truco de emparejar extremos funciona en CUALQUIER sucesión aritmética, porque mientras un extremo sube d en cada paso, el otro baja exactamente la misma cantidad d.',
    ],
  ),
  '8.1': note(
    ['NASA Langley, USA · 1950s–1960s', 'NASA Langley, EE. UU. · años 1950–1960'],
    ['Rearranging Formulas to Launch Astronauts', 'Despejar fórmulas para llevar astronautas al espacio'],
    ['Katherine Johnson', 'Katherine Johnson'],
    [
      'At NASA, mathematician Katherine Johnson solved and rearranged orbital formulas for Project Mercury and Apollo 11—isolating whichever variable engineers needed next, from launch angles to splashdown coordinates. Rearranging a formula once let her team reuse it rapidly as mission conditions shifted.',
      'En la NASA, la matemática Katherine Johnson despejó y resolvió fórmulas orbitales para los proyectos Mercury y Apolo 11, aislando la variable necesaria en cada momento, desde ángulos de lanzamiento hasta coordenadas de amerizaje. Despejar una vez permitía reutilizar el cálculo al instante.',
    ],
    ['Formula', 'Fórmula'],
    ['Latin formula — “a small shape or mold” (diminutive of forma)', 'Del latín formula: «pequeño molde o regla» (diminutivo de forma)'],
    [
      'Before his historic 1962 orbital flight, astronaut John Glenn refused to launch until Katherine Johnson personally verified the new IBM computer’s trajectory numbers by hand!',
      'Antes de su histórico vuelo orbital en 1962, el astronauta John Glenn pidió que Katherine Johnson comprobara a mano los cálculos de la nueva computadora IBM antes de despegar.',
    ],
  ),
  '8.2': note(
    ['Rome & France · Ancient to 1800s', 'Roma y Francia · Antigüedad al siglo XIX'],
    ['One Straight Line, Three Useful Disguises', 'Una misma recta, tres disfraces útiles'],
    ['Roman builders & René Descartes', 'Constructores romanos y René Descartes'],
    [
      'Once Descartes linked lines to equations, mathematicians noticed that one line can be written in point-slope, slope-intercept, or standard form depending on which clue is already known. Each form keeps the exact same points on the grid while spotlighting a different geometric feature.',
      'Cuando Descartes unió rectas y ecuaciones, los matemáticos vieron que una misma recta puede escribirse en forma punto-pendiente, pendiente-intercepto o estándar según el dato disponible. Cada forma conserva exactamente los mismos puntos mientras destaca un rasgo distinto.',
    ],
    ['Linear', 'Lineal'],
    ['Latin linearis — from linea, originally a taut linen thread used by Roman builders', 'Del latín linearis, de linea: originalmente un hilo tenso de lino usado en la construcción romana'],
    [
      'Carpenters still snap a chalk-coated string today to mark a straight cut—using the exact same taut-thread principle that gave us the Latin word linea!',
      'Los carpinteros todavía tensan hoy un cordel con tiza para trazar líneas rectas: ¡el mismo principio del hilo de lino que originó la palabra latina linea!',
    ],
  ),
  '8.3': note(
    ['France · 1806 & Germany · 1841', 'Francia · 1806 y Alemania · 1841'],
    ['How Distance Got Its Vertical Bars “|x|”', 'Cómo la distancia obtuvo sus barras «|x|»'],
    ['Jean-Robert Argand & Karl Weierstrass', 'Jean-Robert Argand y Karl Weierstrass'],
    [
      'In 1806, Parisian bookkeeper and amateur mathematician Jean-Robert Argand introduced the idea of a number’s size ignoring its direction. Thirty-five years later, German mathematician Karl Weierstrass invented the sleek vertical bars |x| in 1841 so distance and tolerance inequalities could be written effortlessly.',
      'En 1806, el contable y matemático autodidacta parisino Jean-Robert Argand propuso medir el tamaño de un número sin importar su dirección. Treinta y cinco años después, el alemán Karl Weierstrass creó las barras verticales |x| en 1841 para escribir distancias y tolerancias con claridad.',
    ],
    ['Absolute', 'Absoluto'],
    ['Latin absolutus — “set free, detached”, meaning size detached from its + or − sign', 'Del latín absolutus: «suelto, desligado», es decir, el tamaño libre de su signo + o −'],
    [
      'Quality-control engineers write precision specs like |w − 500| ≤ 5 every day—from filling medicine capsules safely to machining aircraft bolts within fractions of a millimetre!',
      'En ingeniería de calidad se usan a diario tolerancias como |w − 500| ≤ 5, desde dosificar medicamentos con seguridad hasta fabricar pernos de avión con precisión milimétrica.',
    ],
  ),
  '8.4': note(
    ['Paris · 1826', 'París · 1826'],
    ['Carving Out Feasible Regions Before Computers', 'Recortar regiones válidas antes de las computadoras'],
    ['Joseph Fourier', 'Joseph Fourier'],
    [
      'Famed for analyzing heat flow and sound waves, French mathematician Joseph Fourier also published an early 1826 study of systems of linear inequalities. He visualized each inequality slicing a plane in half, leaving a shaded overlap region where every condition holds simultaneously.',
      'Célebre por estudiar el calor y las ondas sonoras, el matemático francés Joseph Fourier publicó en 1826 un estudio pionero sobre sistemas de desigualdades lineales. Imaginó cada desigualdad dividiendo el plano en dos, dejando una zona común donde se cumplen todas las condiciones.',
    ],
    ['Feasible', 'Factible'],
    ['Old French faisable via Latin facere (“to do”) — the region of plans that can be done', 'Del francés antiguo faisable vía latín facere («hacer»): la región de planes realizables'],
    [
      'Airlines and delivery networks routinely solve systems with tens of thousands of overlapping linear inequalities at once to match crews, gates, and fuel limits!',
      'Aerolíneas y redes de mensajería resuelven a diario sistemas con decenas de miles de desigualdades lineales simultáneas para cuadrar tripulaciones, rutas y combustible.',
    ],
  ),
  '8.5': note(
    ['Paris · 1805 & Göttingen · 1809', 'París · 1805 y Gotinga · 1809'],
    ['Using Residuals to Rediscover a Lost Dwarf Planet', 'Usar residuos para redescubrir un planeta enano'],
    ['Legendre & Gauss', 'Legendre y Gauss'],
    [
      'In 1801, astronomers spotted the tiny world Ceres for a few weeks before it vanished behind the Sun. To predict where it would reappear from noisy measurements, Adrien-Marie Legendre (1805) and Carl Friedrich Gauss (1809) balanced the data by minimizing squared residuals—giving birth to the mathematical line of best fit.',
      'En 1801 los astrónomos avistaron el pequeño astro Ceres unas semanas antes de perderlo tras el Sol. Para predecir dónde reaparecería a partir de datos imprecisos, Adrien-Marie Legendre (1805) y Carl Friedrich Gauss (1809) equilibraron los puntos minimizando los residuos al cuadrado, dando origen al ajuste lineal.',
    ],
    ['Residual', 'Residuo'],
    ['Latin residuum — “that which is left over”, the vertical gap between actual and predicted', 'Del latín residuum: «lo que sobra o queda», la brecha vertical entre lo real y lo predicho'],
    [
      'Gauss’s predictions were so sharp that astronomers aimed their telescopes right where his equations pointed—and found Ceres again on the very first clear night!',
      'Las predicciones de Gauss fueron tan finas que los astrónomos apuntaron justo donde indicaban sus ecuaciones ¡y reencontraron a Ceres en la primera noche despejada!',
    ],
  ),
  '9.1': note(
    ['Syracuse · c. 220 BCE & Oxford · 1655', 'Siracusa · c. 220 a. C. y Oxford · 1655'],
    ['Counting Every Grain of Sand in the Universe', 'Contar todos los granos de arena del universo'],
    ['Archimedes & John Wallis', 'Arquímedes y John Wallis'],
    [
      'To prove numbers never run out, Greek genius Archimedes wrote The Sand Reckoner, inventing a compact power-of-10 system—an ancient ancestor of scientific notation—to bound how many grains of sand could fill the cosmos. Centuries later, John Wallis extended exponent patterns cleanly to x⁰ = 1 and x⁻ⁿ = 1/xⁿ.',
      'Para demostrar que los números no se agotan, el griego Arquímedes escribió El contador de arena, creando un sistema de potencias de 10 —precursor de la notación científica— para acotar cuántos granos de arena llenarían el cosmos. Siglos después, John Wallis formalizó x⁰ = 1 y x⁻ⁿ = 1/xⁿ.',
    ],
    ['Reciprocal', 'Recíproco'],
    ['Latin reciprocus — “moving backward and forward”, flipping a fraction upside down', 'Del latín reciprocus: «que va y vuelve», invirtiendo numerador y denominador'],
    [
      'Archimedes estimated the cosmos could hold at most 10⁶³ grains of sand—remarkably close in scale to modern physicists’ estimate of roughly 10⁸⁰ atoms in the observable universe!',
      'Arquímedes calculó un límite de 10⁶³ granos de arena en el cosmos, ¡una escala sorprendentemente cercana a los aproximadamente 10⁸⁰ átomos que la física moderna estima en el universo observable!',
    ],
  ),
  '9.2': note(
    ['Ancient Greece · c. 500 BCE & Germany · 1525', 'Antigua Grecia · c. 500 a. C. y Alemania · 1525'],
    ['The Diagonal That Broke Fractions — and the Birth of “√”', 'La diagonal que rompió las fracciones y el origen de «√»'],
    ['Hippasus & Christoff Rudolff', 'Hípaso y Christoff Rudolff'],
    [
      'Pythagorean scholars believed every length could be written as a ratio of whole numbers—until Hippasus showed that √2, the diagonal of a 1 × 1 square, is irrational and can never be written as an exact fraction. Over 2,000 years later, German algebraist Christoff Rudolff introduced the modern √ mark in 1525 from a stylized lowercase r.',
      'Los pitagóricos creían que toda longitud era una fracción de enteros, hasta que Hípaso demostró que √2 —la diagonal de un cuadrado de 1 × 1— es irracional y nunca es una fracción exacta. Más de 2,000 años después, el alemán Christoff Rudolff introdujo el símbolo √ en 1525 a partir de una r minúscula.',
    ],
    ['Radical & Root', 'Radical y raíz'],
    ['Latin radix (“root”, same root as radish!), translating Arabic jadhr — the base a square grows from', 'Del latín radix («raíz», ¡misma raíz que rábano!), traducción del árabe jadhr: la base de la que brota un cuadrado'],
    [
      'Ancient legend claims the Pythagoreans were so unsettled by irrational numbers like √2 that they tried to swear members to secrecy about the discovery!',
      'Cuenta la leyenda antigua que los pitagóricos quedaron tan desconcertados ante los números irracionales como √2 que intentaron mantener el hallazgo en secreto.',
    ],
  ),
  '9.3': note(
    ['Switzerland · 1683 & USA · 1949', 'Suiza · 1683 y EE. UU. · 1949'],
    ['From Compound Interest to Dating Ancient Fossils', 'Del interés compuesto a fechar fósiles antiguos'],
    ['Jacob Bernoulli & Willard Libby', 'Jacob Bernoulli y Willard Libby'],
    [
      'In 1683, Swiss mathematician Jacob Bernoulli analyzed how money grows when interest compounds by a fixed percentage each step—revealing exponential growth y = a·bˣ. In 1949, chemist Willard Libby flipped the same rule into exponential decay to invent radiocarbon dating for ancient bones, wood, and scrolls.',
      'En 1683, el matemático suizo Jacob Bernoulli estudió cómo crece el dinero cuando el interés se multiplica por un porcentaje fijo en cada periodo: el crecimiento exponencial y = a·bˣ. En 1949, el químico Willard Libby aplicó el mismo patrón al decaimiento exponencial para inventar la datación por carbono-14.',
    ],
    ['Decay', 'Decaimiento'],
    ['Latin decadere — “to fall down from” (de- “down” + cadere “to fall”)', 'Del latín decadere: «caer hacia abajo» (de- «abajo» + cadere «caer»)'],
    [
      'Every 5,730 years, half of the carbon-14 inside an ancient wooden artifact decays—meaning archaeologists date papyri and mammoth bones with the exact same y = a·0.5ˣ rule!',
      'Cada 5,730 años desaparece la mitad del carbono-14 de un objeto antiguo: ¡los arqueólogos fechan papiros y fósiles con exactamente la misma regla y = a·0.5ˣ!',
    ],
  ),
  '9.4': note(
    ['India & Persia · recorded 1256 CE', 'India y Persia · registrado en 1256 d. C.'],
    ['The Chessboard Legend That Broke a Kingdom’s Granary', 'La leyenda del ajedrez que vació los graneros de un rey'],
    ['Ibn Khallikan (Chessboard Legend)', 'Ibn Jallikán (Leyenda del ajedrez)'],
    [
      'A classic tale recorded by scholar Ibn Khallikan tells of a sage who asked a ruler for 1 grain of wheat on square 1 of a chessboard, 2 on square 2, 4 on square 3—doubling across all 64 squares. The ruler thought it a modest reward until his accountants calculated 2⁶⁴ − 1, showing how fast geometric doubling outruns any linear payment.',
      'Un célebre relato recogido por Ibn Jallikán narra que un sabio pidió a un rey 1 grano de trigo en la casilla 1 de un tablero de ajedrez, 2 en la 2, 4 en la 3, duplicando hasta la casilla 64. El rey creyó que era poco hasta que calcularon 2⁶⁴ − 1: el poder imparable de duplicar frente a sumar.',
    ],
    ['Geometric', 'Geométrica'],
    ['Greek geometria (“measuring the earth”) — multiplying by a ratio scales shapes proportionally', 'Del griego geometria («medir la tierra»): multiplicar por una razón escala figuras en proporción'],
    [
      'Just the 64th square alone requires 2⁶³ grains—more than 9 quintillion grains of wheat, exceeding hundreds of years of global harvests combined!',
      '¡Solo la casilla 64 exige 2⁶³ granos: más de 9 trillones de granos de trigo, por encima de cientos de cosechas mundiales juntas!',
    ],
  ),
  '10.1': note(
    ['Babylon · c. 1800 BCE & Greece · c. 300 BCE', 'Babilonia · c. 1800 a. C. y Grecia · c. 300 a. C.'],
    ['Four-Thousand-Year-Old Mental Math Shortcuts', 'Atajos de cálculo mental de hace cuatro mil años'],
    ['Babylonian scribes & Euclid', 'Escribas babilonios y Euclides'],
    [
      'Euclid proved (a + b)² = a² + 2ab + b² in Book II of his Elements by drawing the exact four-piece square you see in this lesson—two squares plus two equal ab rectangles. Even earlier, Babylonian clay tablets used the difference-of-squares rule (a + b)(a − b) = a² − b² to multiply large numbers using a table of squares.',
      'Euclides demostró (a + b)² = a² + 2ab + b² en el Libro II de los Elementos dibujando el mismo cuadrado en cuatro piezas de esta lección: dos cuadrados y dos rectángulos iguales ab. Aún antes, tablillas babilonias usaban (a + b)(a − b) = a² − b² para multiplicar números grandes con una tabla de cuadrados.',
    ],
    ['Binomial', 'Binomio'],
    ['Latin bi- (“two”) + nomen (“name, term”)', 'Del latín bi- («dos») + nomen («nombre, término»)'],
    [
      'Because Babylonian tablets listed squares up to 59², turning 52 × 48 into 50² − 2² = 2500 − 4 = 2496 let scribes multiply without memorizing giant multiplication tables!',
      'Como las tablillas babilonias listaban cuadrados hasta 59², convertir 52 × 48 en 50² − 2² = 2500 − 4 = 2496 permitía multiplicar sin memorizar tablas gigantes.',
    ],
  ),
  '10.2': note(
    ['France · 1637', 'Francia · 1637'],
    ['Why “Quadratic” Means Four, Not Two', 'Por qué «cuadrática» viene de cuatro y no de dos'],
    ['René Descartes', 'René Descartes'],
    [
      'In La Géométrie (1637), René Descartes showed that factoring a polynomial into linear pieces reveals its roots immediately—linking the area of a tiled rectangle to the solutions of an equation. Even when a ≠ 1 in ax² + bx + c, splitting the middle term simply reconstructs the four tiles of that rectangle.',
      'En La Géométrie (1637), René Descartes demostró que factorizar un polinomio en piezas lineales revela sus raíces al instante, uniendo el área de un rectángulo con las soluciones de una ecuación. Incluso cuando a ≠ 1 en ax² + bx + c, dividir el término central reconstruye las cuatro piezas de ese rectángulo.',
    ],
    ['Quadratic', 'Cuadrática'],
    ['Latin quadratus (“made square”), from quattuor (“four”) — because a square has 4 sides!', 'Del latín quadratus («hecho cuadrado»), de quattuor («cuatro»): ¡porque un cuadrado tiene 4 lados!'],
    [
      'Students often wonder why degree 2 is called “quadratic” instead of “bi-something”: it is because x² measures the area of a four-sided square (Latin quadrum)!',
      'Muchos se preguntan por qué el grado 2 se llama «cuadrático»: viene de que x² mide el área de un cuadrado de cuatro lados (en latín, quadrum).',
    ],
  ),
  '10.3': note(
    ['Toulouse, France · 1643', 'Toulouse, Francia · 1643'],
    ['Fermat’s Clever Factoring Machine', 'La ingeniosa máquina de factorizar de Fermat'],
    ['Pierre de Fermat', 'Pierre de Fermat'],
    [
      'French magistrate and mathematician Pierre de Fermat realized in 1643 that the difference-of-squares pattern a² − b² = (a + b)(a − b) does more than factor algebra—it cracks giant whole numbers too! Express an odd number as a difference of two squares, and its factors fall out immediately.',
      'El jurista y matemático francés Pierre de Fermat vio en 1643 que la diferencia de cuadrados a² − b² = (a + b)(a − b) no solo factoriza polinomios: ¡también rompe números enteros gigantes! Basta expresar un número impar como diferencia de dos cuadrados para hallar sus factores al instante.',
    ],
    ['Perfect (Square)', 'Cuadrado perfecto'],
    ['Latin perfectus — “thoroughly made, complete” (per- + facere)', 'Del latín perfectus: «completamente terminado» (per- + facere)'],
    [
      'Modern supercomputer factoring algorithms—used to test the strength of online banking encryption—still build directly on Fermat’s 1643 difference-of-squares trick!',
      '¡Los algoritmos modernos con los que se prueba la seguridad del cifrado bancario siguen basándose directamente en el truco de diferencia de cuadrados de Fermat de 1643!',
    ],
  ),
  '10.4': note(
    ['Göttingen & Bryn Mawr · 1921', 'Gotinga y Bryn Mawr · 1921'],
    ['The Architect of Modern Factorization', 'La arquitecta de la factorización moderna'],
    ['Emmy Noether', 'Emmy Noether'],
    [
      'When you factor a polynomial completely until no piece breaks down further, you rely on a deep property called unique factorization. German-born mathematician Emmy Noether transformed algebra in the 1920s by studying the abstract structures (“rings”) where complete factorization works—creating the language of modern algebra.',
      'Cuando factorizas un polinomio por completo hasta que ninguna pieza se divide más, aplicas una propiedad profunda: la factorización única. En los años 1920, la matemática Emmy Noether revolucionó el álgebra al estudiar las estructuras abstractas («anillos») donde esto se cumple, creando el álgebra moderna.',
    ],
    ['Strategy', 'Estrategia'],
    ['Greek strategia — “the art of planning moves in order” (from strategos “general”)', 'Del griego strategia: «el arte de planear los movimientos en orden»'],
    [
      'Albert Einstein praised Emmy Noether as “the most significant creative mathematical genius thus far produced since the higher education of women began.”',
      'Albert Einstein describió a Emmy Noether como «el genio matemático creativo más importante surgido desde que comenzó la educación superior de las mujeres».',
    ],
  ),
  '11.1': note(
    ['Perga & Alexandria · c. 200 BCE', 'Perge y Alejandría · c. 200 a. C.'],
    ['How Slicing a Cone Named the Parabola', 'Cómo cortar un cono dio nombre a la parábola'],
    ['Apollonius of Perga', 'Apolonio de Perge'],
    [
      'Nearly 2,000 years before coordinate graphs existed, Greek geometer Apollonius of Perga sliced cones with flat planes and discovered three famous curves: the ellipse, hyperbola, and parabola. Using pure geometry, he already knew the parabola’s axis of symmetry and its turning point, the vertex.',
      'Casi 2,000 años antes de que existieran las gráficas de coordenadas, el geómetra griego Apolonio de Perge cortó conos con planos y descubrió tres curvas célebres: elipse, hipérbola y parábola. Solo con geometría ya conocía el eje de simetría y el vértice de la parábola.',
    ],
    ['Parabola', 'Parábola'],
    ['Greek parabole — “a placing side by side” or “throwing” (same root as parable!)', 'Del griego parabole: «comparación» o «lanzamiento» (¡misma raíz que parábola literaria!)'],
    [
      'Every satellite dish and car headlight uses Apollonius’s parabola: any parallel beam hitting the curved mirror bounces straight to one exact focus point!',
      'Cada antena parabólica y faro de automóvil aprovecha la curva de Apolonio: ¡todo rayo paralelo que golpea el espejo parabólico rebota directo a un único foco!',
    ],
  ),
  '11.2': note(
    ['Erlangen, Germany · 1872', 'Erlangen, Alemania · 1872'],
    ['Seeing Every Shape Through Shifts and Stretches', 'Ver cada figura mediante traslaciones y estiramientos'],
    ['Felix Klein', 'Felix Klein'],
    [
      'In his famous 1872 Erlangen Program, German mathematician Felix Klein proposed studying geometry through the transformations—shifts, reflections, and stretches—that move one figure onto another. That exact perspective explains vertex form: every parabola y = a(x − h)² + k is simply y = x² shifted, stretched, or flipped.',
      'En su célebre Programa de Erlangen de 1872, el matemático alemán Felix Klein propuso estudiar la geometría a partir de las transformaciones —traslaciones, reflexiones y estiramientos— que llevan una figura a otra. Así funciona la forma de vértice: toda parábola y = a(x − h)² + k es y = x² movida, estirada o invertida.',
    ],
    ['Vertex & Transform', 'Vértice y transformar'],
    ['Latin vertex (“whirlpool, peak, turning point”, from vertere “to turn”) & trans- + formare', 'Del latín vertex («remolino, cima, punto de giro», de vertere «girar») y trans- + formare'],
    [
      'Because any parabola can be shifted and scaled to match y = x² exactly, all parabolas are geometrically similar—just like all circles are zoomed copies of one circle!',
      'Como toda parábola puede moverse y escalarse hasta coincidir con y = x², ¡todas las parábolas son geométricamente semejantes, igual que todos los círculos!',
    ],
  ),
  '11.3': note(
    ['England · 1631 & Germany · 1799', 'Inglaterra · 1631 y Alemania · 1799'],
    ['Why Setting Equations to Zero Changed Everything', 'Por qué igualar a cero lo cambió todo'],
    ['Thomas Harriot & Carl Friedrich Gauss', 'Thomas Harriot y Carl Friedrich Gauss'],
    [
      'Early algebraists avoided putting 0 on one side of an equation, keeping positive terms on both sides instead. Thomas Harriot popularized moving every term to one side so the equation equals 0—unlocking the zero product property—and at age 22, Gauss proved the Fundamental Theorem of Algebra linking degree to roots.',
      'Los primeros algebristas evitaban dejar un 0 en un lado y preferían términos positivos en ambos. Thomas Harriot popularizó reunir todo en un lado igualado a 0 —desbloqueando la propiedad del producto cero—, y a los 22 años Gauss demostró el Teorema Fundamental del Álgebra que une grado y raíces.',
    ],
    ['Zero', 'Cero'],
    ['Sanskrit shunya (“void”) → Arabic sifr (“empty”) → Medieval Latin zephirum → zero', 'Del sánscrito shunya («vacío») → árabe sifr → latín medieval zephirum → cero'],
    [
      'The Arabic word sifr gave English TWO words: zero AND cipher (secret code)—because medieval Europeans found a symbol representing “nothing” so mysterious!',
      'La palabra árabe sifr originó DOS palabras hermanas: cero y cifra, ¡porque en la Europa medieval un símbolo para representar «la nada» resultaba casi un código secreto!',
    ],
  ),
  '11.4': note(
    ['Italy · 1638 & France · 1629', 'Italia · 1638 y Francia · 1629'],
    ['Cannonballs, Peaks, and the Birth of Optimization', 'Proyectiles, cimas y el nacimiento de la optimización'],
    ['Galileo Galilei & Pierre de Fermat', 'Galileo Galilei y Pierre de Fermat'],
    [
      'In 1638, Galileo proved that an object thrown through the air follows a parabola whose highest point sits exactly halfway between launch and landing. Around the same time, Pierre de Fermat invented an algebraic method to pinpoint exact maxima and minima of curves—planting the seeds of calculus.',
      'En 1638, Galileo demostró que un objeto lanzado al aire describe una parábola cuya cima queda justo a mitad de camino entre la salida y la caída. Por las mismas fechas, Pierre de Fermat ideó un método algebraico para localizar máximos y mínimos exactos, sembrando el nacimiento del cálculo.',
    ],
    ['Maximum & Minimum', 'Máximo y mínimo'],
    ['Latin superlatives maximum (“the greatest”, from magnus) and minimum (“the least”)', 'Superlativos latinos: maximum («el mayor», de magnus) y minimum («el menor»)'],
    [
      'Before Galileo’s proof, Renaissance artillery manuals actually drew cannonball paths as a straight diagonal line up followed by a sudden straight vertical drop!',
      'Antes de Galileo, los manuales renacentistas de artillería dibujaban las trayectorias como una recta diagonal hacia arriba seguida de una caída vertical en seco.',
    ],
  ),
  '12.1': note(
    ['Mesopotamia · c. 1800 BCE & England · 1631', 'Mesopotamia · c. 1800 a. C. e Inglaterra · 1631'],
    ['A Four-Thousand-Year-Old Palm-Sized Square Root', 'Una raíz cuadrada en la palma de la mano hace 4,000 años'],
    ['Babylonian scribes & William Oughtred', 'Escribas babilonios y William Oughtred'],
    [
      'Nearly 4,000 years ago, a Babylonian student etched a square with its diagonal onto clay tablet YBC 7289 and computed √2 accurate to six decimal places (1.414213) in base 60. Much later, English mathematician William Oughtred introduced the ± symbol in 1631 so both positive and negative roots fit in one stroke.',
      'Hace casi 4,000 años, un estudiante babilonio grabó un cuadrado con su diagonal en la tablilla de arcilla YBC 7289 y calculó √2 con seis decimales exactos (1.414213) en base 60. Mucho después, el inglés William Oughtred creó el símbolo ± en 1631 para escribir las dos raíces opuestas de una vez.',
    ],
    ['Plus-Minus (±)', 'Más-menos (±)'],
    ['Latin plus (“more”) and minus (“less”), joined into ± by William Oughtred in 1631', 'Del latín plus («más») y minus («menos»), unidos en el signo ± por William Oughtred en 1631'],
    [
      'Clay tablet YBC 7289 is small enough to rest in the palm of one hand—and is preserved today in Yale University’s Babylonian Collection!',
      'La tablilla de arcilla YBC 7289 es tan pequeña que cabe en la palma de una mano, ¡y hoy se conserva en la Colección Babilonia de la Universidad de Yale!',
    ],
  ),
  '12.2': note(
    ['Baghdad · c. 820 CE', 'Bagdad · c. 820 d. C.'],
    ['Literally Completing a Geometric Square', 'Completar literalmente un cuadrado geométrico'],
    ['Al-Khwarizmi', 'Al-Juarismi'],
    [
      'When al-Khwarizmi solved x² + 10x = 39 in Baghdad, he did not memorize an abstract formula—he literally drew an x-by-x square, placed two 5-by-x strips along its sides, and dropped a 5 × 5 = 25 corner square into the gap to complete (x + 5)² = 64. That geometric picture is the exact tile model in this lesson!',
      'Cuando al-Juarismi resolvió x² + 10x = 39 en Bagdad, no memorizó una fórmula: dibujó literalmente un cuadrado de x por x, colocó dos tiras de 5 por x a los lados y encajó una esquina de 5 × 5 = 25 en el hueco para completar (x + 5)² = 64. ¡Es el mismo modelo de fichas de esta lección!',
    ],
    ['Complete', 'Completar'],
    ['Latin completus — “filled up”, naming the literal corner square that fills the gap', 'Del latín completus: «llenado por entero», por la esquina literal que llena el hueco'],
    [
      'From (x + 5)² = 64, al-Khwarizmi found x = 3 and stopped—ignoring x = −13 because in his geometric drawing a square’s side length had to be positive!',
      'A partir de (x + 5)² = 64, al-Juarismi halló x = 3 y se detuvo: descartó x = −13 porque en su dibujo geométrico el lado de un cuadrado tenía que ser positivo.',
    ],
  ),
  '12.3': note(
    ['India · 628–1150 CE & England · 1851', 'India · 628–1150 d. C. e Inglaterra · 1851'],
    ['A Thousand-Year Path to the Quadratic Formula', 'Un camino de mil años hacia la fórmula cuadrática'],
    ['Brahmagupta, Bhaskara II & J. J. Sylvester', 'Brahmagupta, Bhaskara II y J. J. Sylvester'],
    [
      'In 628 CE, Brahmagupta wrote the earliest general recipe for solving ax² + bx = c in verse, and Bhaskara II later noted that positive numbers carry two square roots. In 1851, English mathematician James Joseph Sylvester coined the name discriminant for b² − 4ac because it sorts equations by how many roots they have.',
      'En el año 628, Brahmagupta escribió en verso la primera regla general para resolver ax² + bx = c, y Bhaskara II señaló después que los positivos tienen dos raíces cuadradas. En 1851, el inglés James Joseph Sylvester bautizó a b² − 4ac como discriminante porque separa las ecuaciones según cuántas raíces tienen.',
    ],
    ['Discriminant', 'Discriminante'],
    ['Latin discriminare — “to divide, tell apart”, sorting the 2, 1, and 0 root cases', 'Del latín discriminare: «distinguir, separar», pues separa los casos de 2, 1 y 0 raíces'],
    [
      'Sylvester loved coining vivid Latin math names—besides discriminant, he also invented the word matrix (Latin for “womb”, a place where arrays of numbers grow)!',
      'A Sylvester le apasionaba acuñar términos matemáticos del latín: además de discriminante, ¡también inventó la palabra matriz (en latín, lugar donde nacen los números)!',
    ],
  ),
  '12.4': note(
    ['Norway · 1824 & Paris · 1832', 'Noruega · 1824 y París · 1832'],
    ['Why There Is No “Quintic Formula” Beyond Degree 4', 'Por qué no existe una fórmula general desde el grado 5'],
    ['Niels Henrik Abel & Évariste Galois', 'Niels Henrik Abel y Évariste Galois'],
    [
      'After algebraists mastered formulas for degree 2 (quadratics), degree 3 (cubics), and degree 4 (quartics), they spent 300 years hunting for a universal radical formula for degree 5. Young geniuses Niels Henrik Abel and Évariste Galois shocked the math world by proving no such general formula can exist—showing why choosing the right method matters.',
      'Tras dominar fórmulas para grado 2, 3 y 4, los matemáticos buscaron durante 300 años una fórmula universal con radicales para grado 5. Dos jóvenes genios, Niels Henrik Abel y Évariste Galois, probaron que no existe tal fórmula general, mostrando por qué elegir bien el método es esencial.',
    ],
    ['Method', 'Método'],
    ['Greek methodos — “a way of traveling, pursuit” (meta- + hodos “road, path”)', 'Del griego methodos: «camino a seguir, búsqueda» (meta- + hodos «camino»)'],
    [
      'Évariste Galois wrote down the outline of his groundbreaking theory of equations the night before dying in a duel at age 20, scribbling “I have no time” in the margins!',
      'Évariste Galois redactó el esbozo de su revolucionaria teoría de ecuaciones la noche antes de morir en un duelo a los 20 años, escribiendo «no tengo tiempo» en los márgenes.',
    ],
  ),
  '12.5': note(
    ['London · 1820s–1843', 'Londres · años 1820–1843'],
    ['The Brass Engine Powered by Constant Differences', 'La máquina de latón movida por diferencias constantes'],
    ['Charles Babbage & Ada Lovelace', 'Charles Babbage y Ada Lovelace'],
    [
      'In 1822, Charles Babbage designed the mechanical Difference Engine to print error-free mathematical tables using one simple algebra secret: constant differences (Δy and Δ²y)! His collaborator Ada Lovelace wrote the first published computer algorithm in 1843 and foresaw machines manipulating algebra symbols, not just numbers.',
      'En 1822, Charles Babbage diseñó la Máquina Diferencial mecánica para imprimir tablas exactas usando un secreto algebraico sencillo: ¡las diferencias constantes (Δy y Δ²y)! Su colaboradora Ada Lovelace escribió en 1843 el primer algoritmo informático publicado y previó máquinas capaces de manipular símbolos algebraicos.',
    ],
    ['Model', 'Modelo'],
    ['Latin modulus — “a small measure or standard”, a pattern capturing how a quantity changes', 'Del latín modulus: «pequeña medida o patrón» que capta cómo cambia una cantidad'],
    [
      'Because a quadratic’s second difference Δ²y is constant, Babbage’s brass Difference Engine computed values of x² + bx + c using ONLY addition gears—no multiplication required!',
      'Como la segunda diferencia Δ²y de una cuadrática es constante, ¡la máquina de latón de Babbage calculaba x² + bx + c usando SOLO engranajes de suma, sin multiplicar!',
    ],
  ),
  ...HISTORY_SAT_MATH,
}
