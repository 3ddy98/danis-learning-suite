import { L } from '../../../types'
import type { RadioStudyGuide } from './types'

export const GUIDES_TECH_2: RadioStudyGuide[] = [
  /* ========================================================================
   * T6 — ELECTRONIC AND ELECTRICAL COMPONENTS (4 exam questions)
   * ======================================================================== */
  {
    subelementId: 'T6',
    poolId: 'technician',
    minutes: 11,
    overview: L(
      'Every transceiver, power supply, and antenna tuner is built from a small toolkit of electronic parts wired together in recognizable patterns. Master how resistors, capacitors, inductors, diodes, and transistors behave—and learn to read official schematics T-1, T-2, and T-3—so circuits stop looking like mysteries and start making immediate sense on the bench and exam.',
      'Todo transceptor, fuente de alimentación y acoplador de antena se construye con un conjunto pequeño de componentes electrónicos conectados en patrones reconocibles. Domina cómo funcionan resistores, capacitores, inductores, diodos y transistores—y aprende a leer los esquemas oficiales T-1, T-2 y T-3—para que los circuitos dejen de parecer un misterio en el taller y en el examen.'
    ),
    sections: [
      {
        groups: ['T6A'],
        title: L(
          'Passive Components, Switches, and Batteries',
          'Componentes pasivos, interruptores y baterías'
        ),
        body: [
          L(
            'Three fundamental passive parts shape electrical energy inside every radio. A resistor opposes the flow of current in a DC circuit, converting excess electrical energy into heat; a variable three-terminal resistor called a potentiometer lets you adjust resistance continuously and is commonly used as an audio volume control. A capacitor consists of two conductive surfaces separated by an insulator (dielectric) and stores energy in an electric field. An inductor is typically wound as a coil of wire and stores energy in a magnetic field—opposite energy fields, complementary behavior in AC and RF circuits.',
            'Tres componentes pasivos fundamentales moldean la energía eléctrica dentro de toda radio. Un resistor se opone al flujo de corriente en un circuito de DC y convierte la energía sobrante en calor; un resistor variable de tres terminales llamado potenciómetro controla la resistencia de forma continua y suele usarse como control de volumen. Un capacitor consta de dos superficies conductoras separadas por un aislante (dieléctrico) y almacena energía en un campo eléctrico. Un inductor suele construirse como una bobina de alambre y almacena energía en un campo magnético: campos opuestos con comportamiento complementario en circuitos de AC y RF.'
          ),
          L(
            'Switches and batteries control and supply station power. Switches are named by poles (how many independent circuits move together) and throws (how many contact positions each pole can connect to): an SPST (single-pole single-throw) switch simply opens or closes one circuit (see component 3 in Figure T-2), while an SPDT (single-pole double-throw) switch routes a single circuit between one of two other circuits. Fuses protect wiring by melting open during an overload. For portable power, know battery chemistries: nickel-metal hydride (NiMH), nickel-cadmium (NiCd), lithium-ion, and lead-acid are all rechargeable, whereas classic carbon-zinc batteries are non-rechargeable single-use cells.',
            'Los interruptores y las baterías controlan y suministran la energía de la estación. Los interruptores se nombran por polos (cuántos circuitos independientes se mueven juntos) y tiros (cuántas posiciones de contacto tiene cada polo): un interruptor SPST (un polo, un tiro) simplemente abre o cierra un circuito (ver componente 3 en la Figura T-2), mientras que un SPDT (un polo, dos tiros) conmuta un solo circuito entre uno de otros dos circuitos. Los fusibles protegen el cableado fundiéndose ante una sobrecarga. En energía portátil, distingue las químicas de baterías: níquel-hidruro metálico (NiMH), níquel-cadmio (NiCd), ion de litio y plomo-ácido son recargables, mientras que las baterías clásicas de carbón-zinc no son recargables.'
          ),
        ],
        table: {
          title: L(
            'Core Passive Components & Power Parts',
            'Componentes pasivos básicos y alimentación'
          ),
          headers: [
            L('Component', 'Componente'),
            L('Construction / Mechanism', 'Construcción / Mecanismo'),
            L('Key Function / Field', 'Función clave / Campo'),
            L('Typical Radio Use', 'Uso típico en radio'),
          ],
          rows: [
            [
              L('Resistor', 'Resistor'),
              L('Resistive carbon, film, or wire element', 'Elemento resistivo de carbón, película o alambre'),
              L('Opposes DC current flow', 'Se opone al flujo de corriente DC'),
              L('Biasing, current limiting', 'Polarización y limitación de corriente'),
            ],
            [
              L('Potentiometer', 'Potenciómetro'),
              L('Resistive track with sliding wiper', 'Pista resistiva con cursor deslizante'),
              L('Controls variable resistance', 'Controla la resistencia variable'),
              L('Adjustable volume control', 'Control de volumen ajustable'),
            ],
            [
              L('Capacitor', 'Capacitor'),
              L('Conductive surfaces + insulator', 'Superficies conductoras + aislante'),
              L('Stores energy in an electric field', 'Almacena energía en campo eléctrico'),
              L('Power filtering, RF tuning', 'Filtrado de fuente, sintonía de RF'),
            ],
            [
              L('Inductor', 'Inductor'),
              L('Coil of wire (air or magnetic core)', 'Bobina de alambre (núcleo de aire o magnético)'),
              L('Stores energy in a magnetic field', 'Almacena energía en campo magnético'),
              L('RF chokes, tuned circuits', 'Choques de RF, circuitos sintonizados'),
            ],
            [
              L('SPST / SPDT switch', 'Interruptor SPST / SPDT'),
              L('Mechanical contacts (1 pole, 1 or 2 throws)', 'Contactos mecánicos (1 polo, 1 o 2 tiros)'),
              L('Opens/closes 1 circuit or routes between 2', 'Abre/cierra 1 circuito o conmuta entre 2'),
              L('Power switch, antenna selector', 'Interruptor de encendido, selector de antena'),
            ],
            [
              L('Rechargeable vs. primary', 'Recargable vs. primaria'),
              L('NiMH, NiCd, Li-ion, lead-acid vs. carbon-zinc', 'NiMH, NiCd, ion-litio, plomo-ácido vs. carbón-zinc'),
              L('Reversible vs. single-use chemistry', 'Química reversible vs. un solo uso'),
              L('HT packs & backup vs. disposable cells', 'Baterías de portátil y respaldo vs. pilas desechables'),
            ],
          ],
        },
      },
      {
        groups: ['T6B'],
        title: L(
          'Semiconductors: Diodes, Transistors, and Gain',
          'Semiconductores: diodos, transistores y ganancia'
        ),
        body: [
          L(
            'Semiconductor ("solid-state") devices control current electronically without moving parts. The simplest is the diode, a two-region junction with two electrodes—anode (+) and cathode (−)—that acts as a one-way valve allowing current to flow in only one direction. On cylindrical diode packages, the cathode lead is commonly marked with a printed stripe. Every conducting diode drops a small forward voltage across its junction, and that forward voltage drop is lower in some diode types than in others (for example, ≈ 0.2–0.3 V for Schottky or germanium versus ≈ 0.7 V for standard silicon). A light-emitting diode (LED) emits light when forward current flows through it.',
            'Los dispositivos semiconductores (de «estado sólido») controlan la corriente electrónicamente sin partes móviles. El más sencillo es el diodo, una unión de dos regiones con dos electrodos—ánodo (+) y cátodo (−)—que actúa como una válvula unidireccional permitiendo el paso de corriente en un solo sentido. En encapsulados cilíndricos, el terminal del cátodo suele marcarse con una franja impresa. Todo diodo en conducción presenta una pequeña caída de voltaje directo, y esa caída es menor en unos tipos de diodos que en otros (por ejemplo, ≈ 0.2–0.3 V en Schottky o germanio frente a ≈ 0.7 V en silicio estándar). Un diodo emisor de luz (LED) emite luz cuando circula corriente directa por él.'
          ),
          L(
            'A transistor can consist of three regions of semiconductor material and lets a tiny input signal control a much larger current—meaning it can act both as a fast electronic switch and as an amplifier that provides power gain. Two major transistor families appear on the exam: a bipolar junction transistor (BJT) has emitter, base, and collector electrodes, while a Field-Effect Transistor (FET) has gate, drain, and source electrodes. In amplifiers, the term gain describes the ratio of output signal to input signal—and it can refer to voltage gain, current gain, or power gain (all three are valid definitions of amplifier gain).',
            'Un transistor puede constar de tres regiones de material semiconductor y permite que una señal de entrada diminuta controle una corriente mucho mayor, por lo que funciona tanto como interruptor electrónico rápido como amplificador capaz de brindar ganancia de potencia. Dos grandes familias aparecen en el examen: el transistor de unión bipolar (BJT) tiene electrodos llamados emisor, base y colector, mientras que el transistor de efecto de campo (FET) tiene compuerta (gate), drenaje (drain) y fuente (source). En amplificadores, el término ganancia expresa la relación entre la señal de salida y la de entrada, y aplica al voltaje, la corriente o la potencia (las tres definiciones son correctas).'
          ),
        ],
        table: {
          title: L('Semiconductor Quick Reference', 'Referencia rápida de semiconductores'),
          headers: [
            L('Device', 'Dispositivo'),
            L('Electrodes', 'Electrodos'),
            L('Core Behavior', 'Comportamiento clave'),
            L('Exam Clues', 'Claves del examen'),
          ],
          rows: [
            [
              L('Diode', 'Diodo'),
              L('Anode, cathode', 'Ánodo, cátodo'),
              L('One-way current flow', 'Corriente en un solo sentido'),
              L('Cathode marked with stripe; forward drop varies by type', 'Cátodo marcado con franja; caída directa varía por tipo'),
            ],
            [
              L('LED', 'LED'),
              L('Anode, cathode', 'Ánodo, cátodo'),
              L('Emits light with forward current', 'Emite luz con corriente directa'),
              L('Common visual indicator', 'Indicador visual común'),
            ],
            [
              L('BJT transistor', 'Transistor BJT'),
              L('Emitter, base, collector', 'Emisor, base, colector'),
              L('3 semiconductor regions; switch or amplifier', '3 regiones semiconductoras; interruptor o amplificador'),
              L('Provides power gain; arrow on emitter', 'Proporciona ganancia de potencia; flecha en el emisor'),
            ],
            [
              L('FET transistor', 'Transistor FET'),
              L('Gate, drain, source', 'Compuerta (gate), drenaje (drain), fuente (source)'),
              L('Electric field controls channel current', 'Un campo eléctrico controla la corriente del canal'),
              L('FET = Field Effect Transistor', 'FET = Transistor de Efecto de Campo'),
            ],
          ],
        },
      },
      {
        groups: ['T6C'],
        title: L(
          'Schematics & Figure T-1: Transistor Driver Circuit',
          'Esquemas y Figura T-1: Circuito controlador con transistor'
        ),
        body: [
          L(
            'An electrical diagram drawn with standard component symbols is called a schematic. Think of a schematic as a subway map rather than an aerial photograph: it accurately represents component connections—how current flows from terminal to terminal—not physical component shapes, board dimensions, or exact wire lengths. Once you recognize a dozen standard symbols, you can trace signal and power paths through any radio manual.',
            'Un diagrama eléctrico dibujado con símbolos normalizados de componentes se llama esquema (schematic). Piensa en un esquema como en un mapa del metro y no como una fotografía aérea: representa con precisión las conexiones entre componentes—cómo fluye la corriente de terminal en terminal—y no la apariencia física de las piezas ni las longitudes reales de los cables. En cuanto reconoces una docena de símbolos estándar, puedes seguir las rutas de señal y alimentación en cualquier manual de radio.'
          ),
          L(
            'Figure T-1 shows a classic NPN transistor switching circuit that turns an indicator lamp on and off from a low-current control input. Applying a small positive voltage through base resistor (1) into the base of transistor (2) allows a larger current from battery (4) to flow through lamp (3) and down to the common ground return (5). Notice the outward-pointing arrow on the transistor emitter—the hallmark of an NPN bipolar transistor controlling current flow.',
            'La Figura T-1 muestra un circuito clásico de conmutación con transistor NPN que enciende y apaga una lámpara indicadora desde una entrada de control de baja corriente. Al aplicar un pequeño voltaje positivo a través del resistor de base (1) hacia la base del transistor (2), se permite que una corriente mayor procedente de la batería (4) pase por la lámpara (3) hasta el retorno común de tierra (5). Observa la flecha saliente en el emisor del transistor: es el rasgo distintivo de un transistor bipolar NPN que controla el flujo de corriente.'
          ),
        ],
        figure: {
          id: 'T-1',
          caption: L(
            'Figure T-1 — Simple NPN transistor switching circuit driving an indicator lamp.',
            'Figura T-1 — Circuito sencillo de conmutación con transistor NPN que acciona una lámpara indicadora.'
          ),
          callouts: [
            L(
              '1 — Resistor (zigzag line): limits base current entering the transistor.',
              '1 — Resistor (línea en zigzag): limita la corriente de base que entra al transistor.'
            ),
            L(
              '2 — NPN bipolar junction transistor (circle with base bar, collector, and outward emitter arrow): controls the flow of current through the lamp.',
              '2 — Transistor de unión bipolar NPN (círculo con barra de base, colector y flecha saliente en el emisor): controla el flujo de corriente por la lámpara.'
            ),
            L(
              '3 — Lamp (filament loop inside a bulb dome): visual load lit when the transistor conducts.',
              '3 — Lámpara (filamento dentro de una bombilla): carga visual que se ilumina cuando conduce el transistor.'
            ),
            L(
              '4 — Battery (alternating long positive and short thick negative plates): supplies DC electrical energy.',
              '4 — Batería (placas largas positivas y cortas gruesas negativas alternadas): suministra energía eléctrica de DC.'
            ),
            L(
              '5 — Chassis/circuit ground symbol (three slanted lines): common return reference shared by the input, emitter, and battery negative terminal.',
              '5 — Símbolo de tierra de chasis/circuito (tres líneas inclinadas): referencia común de retorno compartida por la entrada, el emisor y el negativo de la batería.'
            ),
          ],
        },
      },
      {
        groups: ['T6C'],
        title: L(
          'Schematic Walkthrough — Figure T-2: Regulated DC Power Supply',
          'Recorrido esquemático — Figura T-2: Fuente de DC regulada'
        ),
        body: [
          L(
            'Figure T-2 traces a complete linear DC power supply from the wall outlet on the left to the regulated DC output on the right. Follow the energy step by step: AC mains enter at plug (1), pass through protective fuse (2) and an SPST power switch (3), and enter the primary winding of iron-core transformer (4), which steps 120 V AC down to a safer lower AC voltage. Half-wave rectifier diode (5) blocks the negative half-cycles to produce pulsating DC, and filter capacitor (6) smooths those pulses into steadier DC.',
            'La Figura T-2 sigue una fuente de alimentación lineal de DC completa desde el tomacorriente a la izquierda hasta la salida regulada a la derecha. Sigue la energía paso a paso: la red de AC entra por la clavija (1), atraviesa el fusible de protección (2) y un interruptor de encendido SPST (3), y llega al devanado primario del transformador de núcleo de hierro (4), que reduce los 120 V AC a un voltaje de AC más bajo y seguro. El diodo rectificador de media onda (5) bloquea los semiciclos negativos para generar DC pulsante, y el capacitor de filtro (6) suaviza esos pulsos en una DC más estable.'
          ),
          L(
            'On the right side of the supply, fixed resistor (7) limits current through power-on LED (8)—spot the two tiny arrows pointing away from the diode symbol to signify emitted light. Finally, adjustable variable resistor (9) and Zener diode (10) work together to regulate the output voltage. Knowing the story of the whole circuit makes every single numbered symbol in Figure T-2 effortless to identify on exam day.',
            'En la parte derecha de la fuente, el resistor fijo (7) limita la corriente a través del LED indicador de encendido (8): fíjate en las dos flechitas salientes del símbolo del diodo que representan la luz emitida. Por último, el resistor variable ajustable (9) y el diodo Zener (10) trabajan juntos para regular el voltaje de salida. Comprender la función del circuito completo hace que identificar cada símbolo numerado de la Figura T-2 sea inmediato el día del examen.'
          ),
        ],
        figure: {
          id: 'T-2',
          caption: L(
            'Figure T-2 — Half-wave rectified, filtered, and Zener-regulated DC power supply.',
            'Figura T-2 — Fuente de alimentación de DC con rectificación de media onda, filtrado y regulación por diodo Zener.'
          ),
          callouts: [
            L(
              '1 — AC power input plug/connector: brings alternating current from the mains.',
              '1 — Conector/clavija de entrada de AC: introduce la corriente alterna de la red.'
            ),
            L(
              '2 — Fuse: melts open to disconnect mains power during an overload.',
              '2 — Fusible: se funde para desconectar la alimentación ante una sobrecarga.'
            ),
            L(
              '3 — Single-pole single-throw (SPST) switch: opens or closes the single primary AC circuit.',
              '3 — Interruptor de un polo y un tiro (SPST): abre o cierra el circuito primario único de AC.'
            ),
            L(
              '4 — Transformer (two coils separated by two parallel core lines): steps AC voltage down via magnetic coupling.',
              '4 — Transformador (dos bobinas separadas por dos líneas paralelas de núcleo): reduce el voltaje de AC por acoplamiento magnético.'
            ),
            L(
              '5 — Rectifier diode: passes current in only one direction to convert AC into pulsating DC.',
              '5 — Diodo rectificador: conduce en un solo sentido para convertir AC en DC pulsante.'
            ),
            L(
              '6 — Fixed capacitor (straight plate paired with curved plate): filters and smooths pulsating DC.',
              '6 — Capacitor fijo (placa recta frente a placa curva): filtra y suaviza la DC pulsante.'
            ),
            L(
              '7 — Fixed resistor: limits forward current so the indicator LED does not burn out.',
              '7 — Resistor fijo: limita la corriente directa para que el LED indicador no se queme.'
            ),
            L(
              '8 — Light-emitting diode (LED, diode with outward light arrows): visual power-on indicator.',
              '8 — Diodo emisor de luz (LED, diodo con flechas salientes de luz): indicador visual de encendido.'
            ),
            L(
              '9 — Variable resistor (resistor with adjustable wiper arrow): sets voltage/current into the regulator stage.',
              '9 — Resistor variable (resistor con flecha de cursor ajustable): ajusta la corriente/voltaje hacia la etapa reguladora.'
            ),
            L(
              '10 — Zener diode (bent cathode wings): clamps and regulates the output DC voltage.',
              '10 — Diodo Zener (cátodo con extremos doblados): fija y regula el voltaje de DC de salida.'
            ),
          ],
        },
      },
      {
        groups: ['T6C'],
        title: L(
          'Schematic Walkthrough — Figure T-3: T-Network Antenna Matching Circuit',
          'Recorrido esquemático — Figura T-3: Red de acoplamiento en T para antena'
        ),
        body: [
          L(
            'Figure T-3 illustrates a classic T-network antenna tuner (impedance matcher) between an RF transmitter input and an antenna. In schematic notation, a diagonal arrow slashing across a component—or a movable tap arrow sliding along a coil—always signals that the part is adjustable (variable). Here, two series variable capacitors straddle a shunt variable inductor connected to ground, forming the letter "T" that gives this popular RF matching circuit its name.',
            'La Figura T-3 ilustra un acoplador de antena clásico en red T (adaptador de impedancia) entre una entrada de RF y una antena. En la notación esquemática, una flecha diagonal que atraviesa un componente—o una flecha de derivación móvil a lo largo de una bobina—indica siempre que la pieza es ajustable (variable). Aquí, dos capacitores variables en serie flanquean a un inductor variable en derivación conectado a tierra, formando la letra «T» que da nombre a este popular circuito de adaptación de RF.'
          ),
          L(
            'Pay special attention to the two exam targets in Figure T-3: component (3) is the looped coil with a sliding tap arrow—a variable inductor—and component (4) is the inverted triangle with a vertical stem down the middle, the universal schematic symbol for an antenna. Do not confuse the triangular antenna symbol at the top right with the three-slanted-lines ground symbol at the bottom!',
            'Presta especial atención a los dos elementos más evaluados en la Figura T-3: el componente (3) es la bobina con flecha de derivación deslizable—un inductor variable—y el componente (4) es el triángulo invertido con una línea vertical al centro, el símbolo esquemático universal de una antena. ¡No confundas el símbolo triangular de antena arriba a la derecha con el símbolo de tierra de tres rayas inclinadas en la parte inferior!'
          ),
        ],
        figure: {
          id: 'T-3',
          caption: L(
            'Figure T-3 — T-network RF matching circuit (antenna tuner) with variable capacitors and variable inductor.',
            'Figura T-3 — Circuito de adaptación de RF en red T (acoplador de antena) con capacitores variables e inductor variable.'
          ),
          callouts: [
            L(
              '1 — RF/AC input terminal (small sine-wave symbol): receives RF signal from the transceiver or feed line.',
              '1 — Terminal de entrada de RF/AC (pequeño símbolo de onda senoidal): recibe la señal de RF desde el transceptor o la línea.'
            ),
            L(
              '2 — Variable capacitor (two parallel plates crossed by a diagonal arrow): adjusts input capacitive reactance.',
              '2 — Capacitor variable (dos placas paralelas cruzadas por una flecha diagonal): ajusta la reactancia capacitiva de entrada.'
            ),
            L(
              '3 — Variable inductor (coil of loops with sliding tap arrow to ground): adjusts inductance to match impedance.',
              '3 — Inductor variable (bobina con flecha de toma deslizable a tierra): ajusta la inductancia para adaptar la impedancia.'
            ),
            L(
              '4 — Antenna (inverted triangle bisected by vertical mast line): radiates the matched RF energy.',
              '4 — Antena (triángulo invertido partido por la línea vertical del mástil): irradia la energía de RF adaptada.'
            ),
          ],
        },
      },
      {
        groups: ['T6D'],
        title: L(
          'Component Functions, Resonant Circuits, and Shielding',
          'Funciones de componentes, circuitos resonantes y blindaje'
        ),
        body: [
          L(
            'Beyond individual symbols, know what functional blocks do inside a station. A transformer changes 120 V AC mains power to a lower (or different) AC voltage using magnetic induction, a rectifier converts AC into varying (pulsating) DC, and a voltage regulator holds a power supply’s output voltage steady despite load or line variations. A relay is an electrically-controlled switch (energizing a coil pulls mechanical contacts open or closed), a meter displays an electrical quantity as a numeric value, an LED serves as a visual indicator, and an integrated circuit (IC) combines multiple semiconductors and other parts into a single tiny package. As seen in Figure T-1, transistor component 2’s job is to control the flow of current.',
            'Más allá de los símbolos individuales, conoce qué hacen los bloques funcionales dentro de una estación. Un transformador convierte la energía de red de 120 V AC en un voltaje de AC más bajo (o distinto) mediante inducción magnética, un rectificador convierte AC en DC variable (pulsante) y un regulador mantiene estable el voltaje de salida de una fuente pese a cambios de carga o de red. Un relé es un interruptor controlado eléctricamente (energizar una bobina acciona contactos mecánicos), un medidor muestra una magnitud eléctrica como valor numérico, un LED actúa como indicador visual y un circuito integrado (IC) reúne varios semiconductores y otros componentes en un solo encapsulado. Como en la Figura T-1, la función del transistor (componente 2) es controlar el flujo de corriente.'
          ),
          L(
            'Two RF-specific concepts round out T6D. First, combining an inductor and a capacitor in series or parallel forms a resonant (tuned) circuit: at one particular resonant frequency, energy sloshes smoothly back and forth between the inductor’s magnetic field and the capacitor’s electric field, letting radios select a single desired frequency and reject others. Second, shielded wire wraps a conductive braid or foil around inner conductors to prevent coupling of unwanted signals either into or out of the wire—vital for microphone leads, audio patches, and sensitive RF lines.',
            'Dos conceptos clave de RF completan T6D. Primero, combinar un inductor y un capacitor en serie o en paralelo forma un circuito resonante (sintonizado): a una frecuencia de resonancia específica, la energía oscila suavemente entre el campo magnético del inductor y el campo eléctrico del capacitor, permitiendo a las radios seleccionar una frecuencia deseada y rechazar las demás. Segundo, el cable blindado envuelve los conductores internos con una malla o lámina conductora para evitar el acoplamiento de señales no deseadas hacia o desde el cable, algo esencial en cables de micrófono, audio y líneas sensibles de RF.'
          ),
        ],
        table: {
          title: L('Functional Blocks at a Glance (T6D)', 'Bloques funcionales clave (T6D)'),
          headers: [
            L('Device / Circuit', 'Dispositivo / Circuito'),
            L('Primary Function', 'Función principal'),
            L('Quick Memory Hook', 'Ayuda de memoria'),
          ],
          rows: [
            [
              L('Transformer', 'Transformador'),
              L('Changes 120 V AC to a lower AC voltage', 'Cambia 120 V AC a un voltaje de AC más bajo'),
              L('AC-to-AC only (never DC)', 'Solo AC a AC (nunca DC)'),
            ],
            [
              L('Rectifier', 'Rectificador'),
              L('Converts AC into varying (pulsating) DC', 'Convierte AC en DC variable (pulsante)'),
              L('Built from one-way diodes', 'Construido con diodos unidireccionales'),
            ],
            [
              L('Voltage regulator', 'Regulador de voltaje'),
              L('Controls power supply output voltage', 'Controla el voltaje de salida de la fuente'),
              L('Locks DC output steady', 'Mantiene firme la salida de DC'),
            ],
            [
              L('Relay', 'Relé'),
              L('Electrically-controlled switch', 'Interruptor controlado eléctricamente'),
              L('Small coil switches big load', 'Una bobina pequeña conmuta una carga grande'),
            ],
            [
              L('Resonant / tuned circuit', 'Circuito resonante / sintonizado'),
              L('Inductor + capacitor in series or parallel', 'Inductor + capacitor en serie o en paralelo'),
              L('L + C selects one frequency', 'L + C selecciona una frecuencia'),
            ],
            [
              L('Integrated circuit (IC)', 'Circuito integrado (IC)'),
              L('Combines several semiconductors & parts in one package', 'Combina varios semiconductores y piezas en un encapsulado'),
              L('Whole circuit on one chip', 'Todo un circuito en un chip'),
            ],
            [
              L('Shielded wire', 'Cable blindado'),
              L('Prevents coupling of unwanted signals to/from wire', 'Evita el acoplamiento de señales indeseadas al/desde el cable'),
              L('Blocks RFI in both directions', 'Bloquea RFI en ambos sentidos'),
            ],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('Electric vs. magnetic fields', 'Campo eléctrico vs. magnético'),
        text: L(
          'Capacitors (two conductive plates + insulator) store energy in an electric field; inductors (coils of wire) store energy in a magnetic field.',
          'Los capacitores (dos placas conductoras + aislante) almacenan energía en un campo eléctrico; los inductores (bobinas) la almacenan en un campo magnético.'
        ),
      },
      {
        label: L('Transistor electrodes', 'Electrodos de transistores'),
        text: L(
          'BJTs use Emitter, Base, Collector; FETs (Field-Effect Transistors) use Gate, Drain, Source. Both can switch and provide power gain.',
          'Los BJT usan Emisor, Base y Colector; los FET (transistores de efecto de campo) usan Compuerta, Drenaje y Fuente. Ambos conmutan y brindan ganancia de potencia.'
        ),
      },
      {
        label: L('Diode polarity & drop', 'Polaridad y caída del diodo'),
        text: L(
          'Diodes conduct one way between anode and cathode (marked with a stripe); forward voltage drop varies by diode type, and forward current lights an LED.',
          'Los diodos conducen en un solo sentido entre ánodo y cátodo (marcado con una franja); la caída directa varía según el tipo y la corriente directa enciende un LED.'
        ),
      },
      {
        label: L('Schematics show connections', 'Los esquemas muestran conexiones'),
        text: L(
          'A schematic accurately depicts component connections using standard symbols—never physical component appearance or exact wire lengths.',
          'Un esquema representa con precisión las conexiones entre componentes mediante símbolos estándar, nunca su apariencia física ni las longitudes de cables.'
        ),
      },
      {
        label: L('Tuned circuit = L + C', 'Circuito sintonizado = L + C'),
        text: L(
          'Combine an inductor and a capacitor in series or parallel to build a resonant (tuned) circuit; add shielding to stop unwanted signal coupling.',
          'Combina un inductor y un capacitor en serie o en paralelo para formar un circuito resonante (sintonizado); usa blindaje para evitar acoplamientos indeseados.'
        ),
      },
    ],
    watchOut: L(
      'Three traps catch unprepared test-takers in T6. First, do not swap capacitor and inductor fields: remember C-E (Capacitor = Electric field) and I-M (Inductor = Magnetic field). Second, when asked which battery chemistry is NOT rechargeable, pick carbon-zinc—nickel-cadmium, NiMH, lithium-ion, and lead-acid are all rechargeable. Third, on Figure T-2 and Figure T-3, check for arrows: arrows pointing outward from a diode mean LED (T-2 #8), a wiper arrow on a resistor or coil means variable resistor (T-2 #9) or variable inductor (T-3 #3), and the inverted triangle with a center stem is an antenna (T-3 #4), not ground.',
      'Tres trampas atrapan a los despistados en T6. Primero, no inviertas los campos del capacitor e inductor: recuerda C-E (Capacitor = campo Eléctrico) e I-M (Inductor = campo Magnético). Segundo, cuando te pregunten qué química de batería NO es recargable, elige carbón-zinc: níquel-cadmio, NiMH, ion de litio y plomo-ácido son todas recargables. Tercero, en las Figuras T-2 y T-3 fíjate en las flechas: flechas saliendo de un diodo indican LED (T-2 #8), una flecha de cursor en resistor o bobina indica resistor variable (T-2 #9) o inductor variable (T-3 #3), y el triángulo invertido con eje central es una antena (T-3 #4), no tierra.'
    ),
    callout: L(
      'C stores Electric, L stores Magnetic, L + C resonates, and arrows on schematics mean light (LED) or adjustability (variable).',
      'C almacena campo Eléctrico, L almacena campo Magnético, L + C resuena, y las flechas en esquemas indican luz (LED) o ajuste (variable).'
    ),
  },

  /* ========================================================================
   * T7 — PRACTICAL CIRCUITS (4 exam questions)
   * ======================================================================== */
  {
    subelementId: 'T7',
    poolId: 'technician',
    minutes: 10,
    overview: L(
      'Knowing individual parts is step one; step two is knowing how full radio stages work together and how to diagnose problems cleanly. In T7 you will trace transceiver building blocks, solve real-world distortion and RFI complaints, measure SWR with dummy loads and analyzers, and use multimeters and soldering irons safely.',
      'Conocer las piezas individuales es el primer paso; el segundo es entender cómo cooperan las etapas completas de una radio y cómo diagnosticar fallas con criterio. En T7 recorrerás los bloques de un transceptor, resolverás quejas reales de distorsión e interferencia (RFI), medirás SWR con cargas fantasma y analizadores, y usarás multímetros y soldadores con seguridad.'
    ),
    sections: [
      {
        groups: ['T7A'],
        title: L(
          'Station Equipment and Core Radio Circuit Concepts',
          'Equipos de estación y conceptos básicos de circuitos de radio'
        ),
        body: [
          L(
            'A modern amateur transceiver combines a receiver and a transmitter in a single chassis. Two key benchmarks define receiver performance: sensitivity is the ability to detect the presence of a very weak signal, while selectivity is the ability to discriminate between multiple closely spaced signals. Inside the radio, an oscillator generates a signal at a specific frequency, and the Variable Frequency Oscillator (VFO) lets you set the receive and transmit frequency. A mixer combines two frequencies to convert a signal from one frequency to another, and modulation combines speech or data with an RF carrier signal.',
            'Un transceptor de radioaficionado moderno combina receptor y transmisor en un solo chasis. Dos métricas clave definen el rendimiento del receptor: sensibilidad es la capacidad de detectar la presencia de una señal débil, mientras que selectividad es la capacidad de discriminar entre múltiples señales cercanas. Dentro de la radio, un oscilador genera una señal a una frecuencia específica, y el Oscilador de Frecuencia Variable (VFO) fija la frecuencia de recepción y transmisión. Un mezclador combina dos frecuencias para convertir una señal de una frecuencia a otra, y la modulación combina voz o datos con una portadora de RF.'
          ),
          L(
            'External controls and add-ons expand a transceiver’s reach. Grounding the transceiver’s Push-To-Talk (PTT) input switches the radio from receive to transmit. To boost transmit output, connect an RF power amplifier to the transceiver’s output; if a VHF power amplifier includes an SSB / CW-FM switch, that switch sets the amplifier’s internal bias and switching timing for proper operation in the selected mode (it does not convert your transmitter’s mode!). Finally, a transverter converts both the RF input and output of a transceiver to another band—for example, allowing an HF transceiver to operate on 2 meters or microwave bands.',
            'Los controles y accesorios externos amplían el alcance del transceptor. Poner a tierra la entrada Push-To-Talk (PTT) conmuta el transceptor de recepción a transmisión. Para aumentar la potencia de salida se añade un amplificador de potencia de RF a la salida del transceptor; si un amplificador de VHF tiene un interruptor SSB / CW-FM, ese selector configura la polarización y la conmutación interna del amplificador para operar correctamente en el modo elegido (¡no cambia el modo emitido por tu transmisor!). Por último, un transverter convierte tanto la entrada como la salida de RF de un transceptor hacia otra banda, por ejemplo para operar en 2 metros o microondas desde un equipo de HF.'
          ),
        ],
        table: {
          title: L('Essential Radio Stages & Terminology', 'Etapas y terminología esencial de radio'),
          headers: [
            L('Circuit / Term', 'Circuito / Término'),
            L('What It Does', 'Qué hace'),
            L('Quick Distinction', 'Distinción rápida'),
          ],
          rows: [
            [
              L('Sensitivity', 'Sensibilidad'),
              L('Detects presence of weak signals', 'Detecta la presencia de señales débiles'),
              L('Hearing faint signals', 'Escuchar señales tenues'),
            ],
            [
              L('Selectivity', 'Selectividad'),
              L('Discriminates between multiple signals', 'Discrimina entre múltiples señales'),
              L('Separating adjacent stations', 'Separar estaciones adyacentes'),
            ],
            [
              L('Oscillator / VFO', 'Oscilador / VFO'),
              L('Generates a frequency / tunes RX & TX frequency', 'Genera una frecuencia / ajusta frecuencia RX y TX'),
              L('VFO = tuning dial circuit', 'VFO = circuito de sintonía'),
            ],
            [
              L('Mixer', 'Mezclador'),
              L('Converts a signal from one frequency to another', 'Convierte una señal de una frecuencia a otra'),
              L('Shifts frequency inside a radio', 'Desplaza frecuencia dentro de la radio'),
            ],
            [
              L('Transverter', 'Transverter'),
              L('Converts transceiver RF input/output to another band', 'Convierte entrada/salida RF del transceptor a otra banda'),
              L('Moves whole rig to a new band', 'Lleva todo el equipo a otra banda'),
            ],
            [
              L('PTT input', 'Entrada PTT'),
              L('Switches RX → TX when grounded', 'Conmuta RX → TX al conectarse a tierra'),
              L('Active-low ground closure', 'Activación por cierre a tierra'),
            ],
          ],
        },
      },
      {
        groups: ['T7B'],
        title: L(
          'Troubleshooting Distortion, Overload, and RFI',
          'Solución de problemas de distorsión, sobrecarga y RFI'
        ),
        body: [
          L(
            'When another operator tells you your FM handheld or mobile is over-deviating, the quickest cure is simply to talk farther away from the microphone. More generally, distorted or unintelligible audio through an FM repeater can result from speaking too loudly or too close to the mic, transmitting slightly off frequency, or operating from a bad location (multipath/weak path). If RF energy from your own transmitter creeps back along the mic cord and distorts your voice, snapping a clip-on ferrite choke onto the microphone cable stops that RF feedback. And if a solid-state transceiver suddenly puts out low RF power, suspect high SWR triggering automatic foldback protection.',
            'Cuando otro operador te avisa que tu portátil o móvil de FM está sobre-desviando, la solución inmediata es hablar más lejos del micrófono. En general, un audio distorsionado o ininteligible a través de un repetidor de FM puede deberse a hablar demasiado fuerte o muy cerca del micrófono, transmitir ligeramente fuera de frecuencia o estar en una mala ubicación. Si la RF de tu propio transmisor regresa por el cable del micrófono y distorsiona tu voz, colocar un choque de ferrita a presión en el cable del micrófono elimina esa realimentación de RF. Y si un transceptor de estado sólido entrega poca potencia de RF, sospecha de una SWR alta que activó la protección automática.'
          ),
          L(
            'Radio frequency interference (RFI) can stem from fundamental overload, harmonics, or spurious emissions. When a consumer AM or FM broadcast radio picks up your clean amateur signal, the usual culprit is fundamental overload: the consumer receiver cannot reject strong signals outside its broadcast band, so the fix is blocking your amateur signal with a filter at the affected receiver’s antenna input. Conversely, if a nearby commercial FM station overloads your 2-meter transceiver, install a band-reject (notch) filter tuned to block the FM broadcast band. For non-fiber-optic cable TV interference, the first step is making sure every TV coaxial connector is properly installed and tight.',
            'La interferencia de radiofrecuencia (RFI) puede originarse por sobrecarga fundamental, armónicos o emisiones espurias. Cuando una radio comercial de AM o FM capta tu transmisión limpia de radioaficionado, la causa habitual es la sobrecarga fundamental: el receptor doméstico no rechaza señales fuertes fuera de su banda, así que la solución es bloquear la señal de aficionado con un filtro en la entrada de antena del receptor afectado. A la inversa, si una emisora comercial de FM cercana interfiere con tu transceptor de 2 metros, instala un filtro rechaza-banda. En interferencias a TV por cable no óptico, el primer paso es verificar que todos los conectores coaxiales de TV estén bien instalados.'
          ),
          L(
            'Good neighbor relations solve RFI faster than arguments. If a neighbor reports interference to their radio or TV, first verify that your own station is operating cleanly and does not interfere with your own radio or TV tuned to the same channel. If a noisy device in a neighbor’s house causes harmful interference to your station, handle all three steps together: verify your own station meets good amateur practice, work cooperatively with the neighbor to identify the offending device, and politely inform them that FCC rules prohibit using devices that cause harmful interference.',
            'Las buenas relaciones vecinales resuelven la RFI más rápido que las discusiones. Si un vecino reporta interferencia en su radio o TV, primero asegúrate de que tu estación funcione correctamente y no interfiera con tu propia radio o televisor sintonizado en el mismo canal. Si un aparato en casa de un vecino causa interferencia perjudicial a tu estación, aplica los tres pasos: verifica que tu estación cumpla buenas prácticas de aficionado, colabora con el vecino para identificar el dispositivo problemático e infórmale cortésmente que las normas de la FCC prohíben usar dispositivos que causen interferencia.'
          ),
        ],
        table: {
          title: L('RFI & Transmitter Troubleshooting Matrix', 'Matriz de diagnóstico de RFI y transmisión'),
          headers: [
            L('Symptom', 'Síntoma'),
            L('Likely Cause', 'Causa probable'),
            L('Correct Remedy', 'Solución correcta'),
          ],
          rows: [
            [
              L('FM over-deviation', 'Sobre-desviación en FM'),
              L('Audio level too high into mic', 'Nivel de audio demasiado alto en el micrófono'),
              L('Talk farther away from the microphone', 'Hablar más lejos del micrófono'),
            ],
            [
              L('Distorted voice / RF feedback', 'Voz distorsionada / realimentación RF'),
              L('Transmitted RF entering mic cord', 'RF transmitida entrando por el cable del mic'),
              L('Add clip-on ferrite choke on mic cable', 'Poner choque de ferrita en el cable del mic'),
            ],
            [
              L('Low RF power output', 'Baja potencia de salida de RF'),
              L('High SWR triggering foldback', 'SWR alta activando reducción de potencia'),
              L('Check antenna & feed line match', 'Revisar adaptación de antena y línea'),
            ],
            [
              L('Broadcast radio hears your signal', 'Radio comercial escucha tu señal'),
              L('Receiver lacks out-of-band rejection', 'Receptor incapaz de rechazar señales fuera de banda'),
              L('Filter amateur signal at affected receiver input', 'Filtrar señal de aficionado en entrada del receptor afectado'),
            ],
            [
              L('Commercial FM bothers 2 m rig', 'FM comercial interfiere equipo de 2 m'),
              L('Strong nearby 88–108 MHz signal', 'Señal cercana intensa de 88–108 MHz'),
              L('Install a band-reject filter', 'Instalar un filtro rechaza-banda'),
            ],
            [
              L('Cable TV interference (non-fiber)', 'Interferencia en TV por cable (no fibra)'),
              L('Leaky or loose coax shield', 'Blindaje coaxial flojo o con fugas'),
              L('Verify all TV coax connectors are properly installed', 'Verificar que todos los conectores coaxiales estén bien instalados'),
            ],
          ],
        },
      },
      {
        groups: ['T7C'],
        title: L(
          'Dummy Loads, SWR Measurement, and Coax Care',
          'Cargas fantasma, medición de SWR y cuidado del coaxial'
        ),
        body: [
          L(
            'Always test transmitters responsibly off the air using a dummy load—typically a 50 Ω non-inductive resistor mounted on a heat sink—whose primary purpose is to absorb RF energy and prevent transmitting signals over the air while making tests. When testing an actual antenna, an antenna analyzer shows whether the antenna is resonant at your desired operating frequency, while an SWR meter or directional wattmeter measures Standing Wave Ratio (SWR) by comparing forward and reflected power.',
            'Prueba siempre tus transmisores fuera del aire usando una carga fantasma—típicamente un resistor no inductivo de 50 Ω montado sobre un disipador de calor—cuyo propósito principal es absorber la energía de RF y evitar transmitir señales al aire durante las pruebas. Al probar una antena real, un analizador de antenas determina si es resonante en la frecuencia deseada, mientras que un medidor de SWR o vatímetro direccional mide la relación de ondas estacionarias (SWR) comparando la potencia directa y la reflejada.'
          ),
          L(
            'An SWR reading of 1:1 indicates a perfect impedance match between antenna and feed line; a reading like 4:1 reveals a significant impedance mismatch. Most solid-state transmitters automatically reduce output power when SWR climbs too high to protect the RF output amplifier transistors from excessive voltage or current stress. Remember that any power lost inside a feed line does not vanish—it is converted into heat. To minimize losses and failures, choose foam-dielectric coax (less loss per foot than solid-dielectric coax), keep moisture out (moisture contamination is a major cause of coax failure), and use a UV-resistant outer jacket because ultraviolet sunlight degrades jackets and lets water seep inside.',
            'Una lectura de SWR de 1:1 indica una adaptación de impedancia perfecta entre la antena y la línea de alimentación; una lectura de 4:1 revela una desadaptación importante. La mayoría de los transmisores de estado sólido reducen automáticamente su potencia cuando la SWR sube demasiado para proteger los transistores del amplificador final de RF. Recuerda que toda potencia perdida en la línea de alimentación se convierte en calor. Para minimizar pérdidas y fallas, elige coaxial de dieléctrico de espuma (menor pérdida por pie que el dieléctrico sólido), evita la contaminación por humedad (causa frecuente de falla en coaxiales) y usa cubierta exterior resistente a los rayos UV, ya que la luz ultravioleta daña la cubierta y permite que entre agua.'
          ),
        ],
      },
      {
        groups: ['T7D'],
        title: L(
          'Multimeters, Basic Measurements, and Soldering',
          'Multímetros, mediciones básicas y soldadura'
        ),
        body: [
          L(
            'A handheld multimeter combines the functions of a voltmeter (measuring electric potential, i.e. voltage), an ohmmeter (measuring resistance), and usually an ammeter (measuring electric current). Connection geometry is critical: connect a voltmeter in parallel across the component whose voltage you are checking, but connect an ammeter in series so circuit current flows through the meter. An ohmmeter determines resistance by applying a small internal current and measuring the resulting voltage across the part.',
            'Un multímetro portátil combina las funciones de un voltímetro (mide potencial eléctrico o voltaje), un óhmetro (mide resistencia) y normalmente un amperímetro (mide corriente eléctrica). La forma de conexión es crítica: el voltímetro se conecta en paralelo a través del componente cuyo voltaje mides, mientras que el amperímetro se conecta en serie para que la corriente del circuito pase por el medidor. Un óhmetro mide resistencia aplicando una pequeña corriente interna y midiendo el voltaje resultante en la pieza.'
          ),
          L(
            'Because an ohmmeter supplies its own test current, always verify that the circuit is completely unpowered before measuring in-circuit resistance—attempting to measure live voltage while the meter is set to resistance can damage the multimeter! Interestingly, touching ohmmeter leads across a large, discharged capacitor produces a steadily increasing resistance reading over time: at first the empty capacitor draws charging current (low apparent resistance), and as it charges toward the meter’s test voltage, current tapers toward zero (very high resistance). Finally, for reliable electronics assembly, never use acid-core solder (its corrosive flux destroys electrical joints; use rosin-core), and inspect tin-lead solder joints for a smooth, shiny finish—a rough or lumpy surface signals a cold solder joint that must be reheated.',
            'Como el óhmetro suministra su propia corriente de prueba, asegúrate siempre de que el circuito no esté energizado antes de medir resistencia en circuito: intentar medir voltaje con el multímetro en la escala de resistencia puede dañar el instrumento. Un dato muy útil: al conectar un óhmetro a través de un capacitor grande y descargado, la lectura muestra una resistencia creciente con el tiempo, porque al inicio el capacitor absorbe corriente de carga (resistencia baja) y al cargarse la corriente disminuye hacia cero (resistencia muy alta). Por último, en electrónica nunca uses soldadura con núcleo de ácido (su fundente corrosivo arruina las uniones; usa núcleo de resina), e inspecciona las uniones de estaño-plomo: una superficie rugosa o grumosa delata una soldadura fría que debe rehacerse.'
          ),
        ],
        table: {
          title: L('Multimeter Connection & Bench Safety Guide', 'Guía de conexión del multímetro y taller'),
          headers: [
            L('Quantity', 'Magnitud'),
            L('Instrument', 'Instrumento'),
            L('How to Connect', 'Cómo conectar'),
            L('Key Bench Rule', 'Regla clave de taller'),
          ],
          rows: [
            [
              L('Electric potential (V)', 'Potencial eléctrico (V)'),
              L('Voltmeter', 'Voltímetro'),
              L('In parallel across component', 'En paralelo al componente'),
              L('Match range & lead rating to voltage', 'Adecuar rango y aislamiento al voltaje'),
            ],
            [
              L('Electric current (A)', 'Corriente eléctrica (A)'),
              L('Ammeter', 'Amperímetro'),
              L('In series with circuit path', 'En serie con la trayectoria'),
              L('Never connect across a power source directly', 'Nunca conectar directo entre polos de fuente'),
            ],
            [
              L('Resistance (Ω)', 'Resistencia (Ω)'),
              L('Ohmmeter', 'Óhmetro'),
              L('Across unpowered part', 'Sobre componente sin energía'),
              L('Power OFF first; voltage on Ω damages meter', 'Apagar primero; voltaje en Ω daña el medidor'),
            ],
            [
              L('Large discharged capacitor', 'Capacitor grande descargado'),
              L('Ohmmeter', 'Óhmetro'),
              L('Across capacitor leads', 'Entre terminales del capacitor'),
              L('Reading shows increasing resistance with time', 'La lectura muestra resistencia creciente con el tiempo'),
            ],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('Sensitivity vs. selectivity', 'Sensibilidad vs. selectividad'),
        text: L(
          'Sensitivity detects weak signals; selectivity separates closely spaced signals. VFO tunes frequency; mixer shifts frequency; transverter shifts bands.',
          'La sensibilidad detecta señales débiles; la selectividad separa señales cercanas. El VFO sintoniza; el mezclador desplaza frecuencias; el transverter cambia de banda.'
        ),
      },
      {
        label: L('Filter at the victim receiver', 'Filtrar en el receptor afectado'),
        text: L(
          'Broadcast AM/FM interference is usually receiver overload: block the amateur signal at the affected receiver’s antenna input. Use a band-reject filter on 2 m against nearby FM stations.',
          'La interferencia a radios AM/FM suele ser sobrecarga del receptor: bloquea la señal de aficionado en su entrada de antena. En 2 m contra FM comercial usa un filtro rechaza-banda.'
        ),
      },
      {
        label: L('SWR & dummy loads', 'SWR y cargas fantasma'),
        text: L(
          'A dummy load (50 Ω non-inductive resistor on a heat sink) keeps test transmissions off the air; 1:1 SWR is perfect, 4:1 is a mismatch, and high SWR causes solid-state power foldback.',
          'Una carga fantasma (resistor no inductivo de 50 Ω en disipador) evita emitir al aire; SWR 1:1 es perfecta, 4:1 es desadaptación y la SWR alta reduce potencia para proteger transistores.'
        ),
      },
      {
        label: L('Voltmeter parallel, ammeter series', 'Voltímetro paralelo, amperímetro serie'),
        text: L(
          'Always power off a circuit before using an ohmmeter; measuring voltage on the resistance setting can damage a multimeter.',
          'Apaga siempre el circuito antes de usar el óhmetro; medir voltaje en el ajuste de resistencia puede dañar el multímetro.'
        ),
      },
      {
        label: L('Soldering rule', 'Regla de soldadura'),
        text: L(
          'Never use acid-core solder on electronics; a rough or lumpy tin-lead joint is a cold solder joint.',
          'Nunca uses soldadura con núcleo de ácido en electrónica; una unión de estaño-plomo rugosa o grumosa es una soldadura fría.'
        ),
      },
    ],
    watchOut: L(
      'Watch out for three classic T7 traps. First, the SSB / CW-FM switch on a VHF amplifier does NOT change your radio’s modulation mode—it simply sets the amplifier for proper operation in that mode. Second, for non-fiber cable TV interference, do NOT jump straight to buying a filter: the first step is making sure all TV coaxial connectors are properly installed. Third, remember that an ohmmeter across a large discharged capacitor shows INCREASING resistance with time (not zero or decreasing) as the capacitor charges up.',
      'Cuidado con tres trampas clásicas de T7. Primero, el interruptor SSB / CW-FM de un amplificador de VHF NO cambia el modo de modulación de tu radio: solo configura el amplificador para operar adecuadamente en ese modo. Segundo, ante interferencia en TV por cable no óptico, NO empieces comprando un filtro: el primer paso es revisar que todos los conectores coaxiales estén bien instalados. Tercero, recuerda que un óhmetro sobre un capacitor grande descargado muestra resistencia CRECIENTE con el tiempo (no cero ni decreciente) conforme se carga.'
    ),
    callout: L(
      'Voltmeter in parallel, ammeter in series, power off for ohms—and always check connectors and SWR before blaming the radio.',
      'Voltímetro en paralelo, amperímetro en serie, sin energía para ohmios—y revisa siempre conectores y SWR antes de culpar a la radio.'
    ),
  },

  /* ========================================================================
   * T8 — SIGNALS AND EMISSIONS (4 exam questions)
   * ======================================================================== */
  {
    subelementId: 'T8',
    poolId: 'technician',
    minutes: 10,
    overview: L(
      'Different radio tasks call for very different waveforms: a razor-thin CW signal slices through noise, SSB stretches weak voices across continents, FM delivers crisp repeater audio, and digital modes decode messages buried beneath static. T8 covers modulation bandwidths, amateur satellite operations, fox hunting, internet linking, and modern digital modes like APRS, DMR, and FT8.',
      'Cada tarea de radio exige una forma de onda distinta: una señal de CW ultraestrecha atraviesa el ruido, SSB lleva voces débiles a gran distancia, FM ofrece audio nítido en repetidores y los modos digitales decodifican mensajes bajo la estática. T8 abarca anchos de banda, operación satelital, radiogoniometría, enlaces por internet y modos digitales modernos como APRS, DMR y FT8.'
    ),
    sections: [
      {
        groups: ['T8A'],
        title: L(
          'Modulation Characteristics, Bandwidths, and Sideband Choice',
          'Características de modulación, anchos de banda y selección de banda lateral'
        ),
        body: [
          L(
            'Every modulation method trades bandwidth against audio quality and weak-signal reach. Single Sideband (SSB) is a form of amplitude modulation (AM) that strips away the carrier and one duplicate sideband, concentrating all transmitter power into a narrow ≈ 3 kHz slice. Because SSB uses far narrower bandwidth than FM and puts power directly into speech intelligence, SSB is the preferred voice mode for long-distance weak-signal contacts on VHF and UHF—and by convention, Upper Sideband (USB) is normally used on 10-meter HF, VHF, and UHF.',
            'Cada método de modulación equilibra ancho de banda, calidad de audio y alcance con señales débiles. La Banda Lateral Única (SSB) es una forma de modulación de amplitud (AM) que suprime la portadora y una banda lateral duplicada, concentrando toda la potencia en una franja estrecha de ≈ 3 kHz. Al tener un ancho de banda mucho menor que FM y concentrar la potencia en la voz útil, SSB es el modo de voz preferido para contactos de larga distancia (señal débil) en VHF y UHF; por convención, se usa Banda Lateral Superior (USB) en 10 metros HF, VHF y UHF.'
          ),
          L(
            'Frequency Modulation (FM) or Phase Modulation (PM) is standard for VHF/UHF voice repeaters and VHF packet radio because it resists amplitude noise cleanly. However, FM voice on VHF repeaters occupies roughly 10 to 15 kHz of bandwidth, and FM suffers from a key disadvantage compared to SSB: due to the capture effect, only one signal can be received at a time (a stronger station completely masks a weaker one instead of letting you hear both). At the extreme ends of the bandwidth spectrum, CW (Morse code) has the narrowest bandwidth of all at only ≈ 150 Hz, while analog AM fast-scan TV spans a massive ≈ 6 MHz.',
            'La Modulación de Frecuencia (FM) o de Fase (PM) es estándar en repetidores de voz VHF/UHF y radio por paquetes (packet) en VHF por su gran inmunidad al ruido de amplitud. Sin embargo, la voz en FM en repetidores de VHF ocupa entre 10 y 15 kHz de ancho de banda y tiene una desventaja clave frente a SSB: debido al efecto de captura, solo se puede recibir una señal a la vez (la más fuerte tapa totalmente a la débil). En los extremos del espectro, CW (código Morse) tiene el ancho de banda más estrecho con apenas ≈ 150 Hz, mientras que la TV analógica de barrido rápido (AM fast-scan TV) ocupa unos enormes ≈ 6 MHz.'
          ),
        ],
        table: {
          title: L('Modulation Modes & Approximate Bandwidths', 'Modos de modulación y anchos de banda aproximados'),
          headers: [
            L('Mode', 'Modo'),
            L('Modulation Family', 'Familia de modulación'),
            L('Approx. Bandwidth', 'Ancho de banda aprox.'),
            L('Primary Technician Use', 'Uso principal Technician'),
          ],
          rows: [
            [
              L('CW (Morse code)', 'CW (código Morse)'),
              L('On-off keyed carrier', 'Portadora conmutada'),
              L('150 Hz (narrowest)', '150 Hz (el más estrecho)'),
              L('Weak-signal, ultra-narrow contacts', 'Contactos de señal débil ultraestrechos'),
            ],
            [
              L('SSB voice', 'Voz SSB'),
              L('Amplitude modulation (suppressed carrier)', 'Modulación de amplitud (portadora suprimida)'),
              L('3 kHz', '3 kHz'),
              L('Weak-signal VHF/UHF & 10 m (USB)', 'Señal débil VHF/UHF y 10 m (USB)'),
            ],
            [
              L('FM / PM voice', 'Voz FM / PM'),
              L('Angle modulation (FM or PM)', 'Modulación angular (FM o PM)'),
              L('10 to 15 kHz', '10 a 15 kHz'),
              L('VHF/UHF repeaters, VHF packet', 'Repetidores VHF/UHF, packet en VHF'),
            ],
            [
              L('AM fast-scan TV', 'TV AM de barrido rápido'),
              L('Wideband AM video + audio', 'Video AM de banda ancha + audio'),
              L('6 MHz', '6 MHz'),
              L('Analog NTSC amateur television', 'Televisión analógica NTSC de aficionado'),
            ],
          ],
        },
      },
      {
        groups: ['T8B'],
        title: L(
          'Amateur Satellite Operations',
          'Operación con satélites de radioaficionados'
        ),
        body: [
          L(
            'Technician licensees can work amateur radio satellites orbiting Earth using SSB, FM, and CW/data modes! Most amateur satellites fly in Low Earth Orbit (LEO), completing an orbit in roughly 100 minutes and zooming overhead in brief 10- to 15-minute passes. Because the spacecraft races past your station at kilometers per second, you experience Doppler shift—an observed change in signal frequency caused by relative motion between the satellite and your Earth station—as well as spin fading, periodic dips in signal strength caused by rotation of the satellite and its antennas. Satellite mode labels list Uplink/Downlink bands: U/V mode means your uplink transmits on 70 cm (UHF) and the satellite’s downlink transmits on 2 meters (VHF).',
            'Los radioaficionados con licencia Technician pueden operar satélites en órbita usando SSB, FM y CW/datos. La mayoría de los satélites de aficionados vuelan en Órbita Terrestre Baja (LEO), con un período orbital cercano a 100 minutos y pasos breves de 10 a 15 minutos. Como la nave cruza velozmente sobre tu estación, aparece el efecto Doppler—un cambio observado en la frecuencia causado por el movimiento relativo entre el satélite y la estación terrestre—y el desvanecimiento por giro (spin fading), causado por la rotación del satélite y sus antenas. Las letras de modo indican Subida/Bajada (Uplink/Downlink): el modo U/V significa subida en 70 cm (UHF) y bajada en 2 metros (VHF).'
          ),
          L(
            'To aim and tune accurately, satellite tracking programs take Keplerian elements (orbital data) as input and output ground-track maps, pass start/maximum-altitude/end times with azimuth and elevation, and Doppler-corrected frequencies. Many satellites transmit a beacon—a signal carrying telemetry about the health and status of the satellite—which anyone (licensed or not) is legally permitted to receive. Good satellite etiquette demands strict uplink power control: using excessive Effective Radiated Power (ERP) blocks access by other users. When using a linear transponder satellite, adjust your uplink power until your own signal heard on the downlink matches the strength of the satellite’s beacon.',
            'Para apuntar y sintonizar con precisión, los programas de seguimiento satelital reciben elementos keplerianos (datos orbitales) y generan mapas de trayectoria en tiempo real, horarios/acimut/elevación del inicio, máxima altura y fin de cada paso, y frecuencias aparentes con corrección Doppler. Muchos satélites emiten una baliza (beacon) con telemetría sobre la salud y el estado del satélite, que cualquier persona (tenga o no licencia) puede recibir libremente. La etiqueta satelital exige disciplina de potencia: usar demasiada potencia radiada efectiva (ERP) en la subida bloquea el acceso a otros usuarios. En un satélite con transpondedor lineal, ajusta tu potencia de subida hasta que tu señal en la bajada tenga aproximadamente la misma intensidad que la baliza.'
          ),
        ],
        table: {
          title: L('Satellite Operations Quick Reference', 'Referencia rápida de operación satelital'),
          headers: [
            L('Term / Rule', 'Término / Regla'),
            L('Meaning / Practice', 'Significado / Práctica'),
          ],
          rows: [
            [
              L('LEO', 'LEO'),
              L('Low Earth Orbit — orbital period ≈ 100 minutes', 'Órbita Terrestre Baja — período orbital ≈ 100 minutos'),
            ],
            [
              L('U/V mode', 'Modo U/V'),
              L('Uplink on 70 cm (UHF), downlink on 2 m (VHF)', 'Subida en 70 cm (UHF), bajada en 2 m (VHF)'),
            ],
            [
              L('Keplerian elements', 'Elementos keplerianos'),
              L('Orbital inputs fed into satellite tracking software', 'Datos orbitales introducidos en programas de seguimiento'),
            ],
            [
              L('Doppler shift', 'Efecto Doppler'),
              L('Frequency change from relative motion of satellite & station', 'Cambio de frecuencia por movimiento relativo entre satélite y estación'),
            ],
            [
              L('Spin fading', 'Desvanecimiento por giro'),
              L('Signal fading from rotation of satellite and its antennas', 'Desvanecimiento causado por la rotación del satélite y sus antenas'),
            ],
            [
              L('Beacon / Telemetry', 'Baliza / Telemetría'),
              L('Status & health data; anyone is permitted to receive it', 'Datos de salud y estado; cualquiera tiene permiso para recibirla'),
            ],
            [
              L('Linear uplink power', 'Potencia en transpondedor lineal'),
              L('Match your downlink strength to the beacon; excess ERP blocks others', 'Iguala tu señal de bajada a la baliza; exceso de ERP bloquea a otros'),
            ],
          ],
        },
      },
      {
        groups: ['T8C'],
        title: L(
          'Direction Finding, Contesting, Grids, and Internet Linking',
          'Radiogoniometría, concursos, cuadrículas y enlaces por internet'
        ),
        body: [
          L(
            'Amateur radio offers dozens of specialized activities beyond casual ragchews. Radio Direction Finding (RDF) is the technique used to locate sources of noise interference, jamming, or hidden transmitters ("fox hunts"), and a directional antenna (such as a handheld Yagi or tape-measure beam) is an essential tool for pinning down a transmitter’s bearing. Contesting challenges operators to contact as many stations as possible within a set time window; good contest operating practice is sending only the minimum information required for proper identification and the contest exchange. On VHF/UHF contests and satellite passes, operators routinely swap a grid locator—a compact letter-number designator (such as FN20 or DM13) assigned to a geographic location.',
            'La radioafición ofrece muchas actividades especializadas más allá de las charlas cotidianas. La radiogoniometría (RDF) se usa para localizar fuentes de ruido, interferencia intencional o transmisores ocultos («cacería del zorro»), y una antena direccional es una herramienta esencial para hallar el rumbo de la señal. Los concursos (contesting) consisten en contactar tantas estaciones como sea posible en un período definido; la buena práctica es enviar solo la información mínima necesaria para identificarse correctamente y completar el intercambio del concurso. En concursos de VHF/UHF y satélites se suele intercambiar un localizador de cuadrícula (grid locator): un código de letras y números asignado a una ubicación geográfica.'
          ),
          L(
            'Repeaters and radios also link worldwide via Voice Over Internet Protocol (VoIP)—delivering voice communications over the internet using digital techniques—through an amateur station called a gateway that connects RF stations to the internet. Two linked systems appear on the exam. The Internet Radio Linking Project (IRLP) connects amateur radio systems such as repeaters over the internet, and operators access IRLP nodes over the air by sending Dual-Tone Multi-Frequency (DTMF) keypad tones. EchoLink goes one step further: it enables a licensed amateur to transmit through a repeater without using a radio to initiate the transmission (using a computer or smartphone app), provided you first register your call sign and supply proof of license.',
            'Los repetidores y equipos también se enlazan globalmente mediante Voz sobre Protocolo de Internet (VoIP)—transmisión digital de voz a través de internet—usando una estación de aficionado llamada pasarela (gateway) que conecta otras estaciones a internet. Dos sistemas aparecen en el examen. El Internet Radio Linking Project (IRLP) conecta sistemas de radioaficionados como repetidores a través de internet, y se accede a los nodos IRLP por aire mediante tonos de teclado DTMF (doble tono multifrecuencia). EchoLink va un paso más allá: permite a un radioaficionado transmitir a través de un repetidor sin usar una radio para iniciar la transmisión (desde computadora o celular), siempre que antes registres tu indicativo y acredites tu licencia.'
          ),
        ],
      },
      {
        groups: ['T8D'],
        title: L(
          'Non-Voice, Image, and Digital Communications',
          'Comunicaciones no vocales, de imagen y digitales'
        ),
        body: [
          L(
            'Beyond voice, Technicians operate CW (another name for Morse code), analog fast-scan color TV using the NTSC standard, and a rich ecosystem of digital modes including packet radio, IEEE 802.11, and FT8. In packet radio, data travels in structured frames containing a header (with the destination station’s call sign), a checksum (for error detection), and Automatic Repeat Request (ARQ)—an error-correction method where the receiving station detects corrupted packets and requests retransmission. Many HF and VHF data modes use PSK (Phase Shift Keying), encoding bits by shifting the carrier’s phase.',
            'Más allá de la voz, los radioaficionados Technician operan CW (otro nombre para la transmisión en código Morse), televisión analógica a color de barrido rápido bajo el estándar NTSC y un amplio ecosistema de modos digitales como packet radio, IEEE 802.11 y FT8. En packet radio, los datos viajan en tramas que incluyen una cabecera con el indicativo de la estación destinataria, una suma de verificación (checksum) para detectar errores y Solicitud de Repetición Automática (ARQ), un método de corrección en el que el receptor detecta errores y pide la retransmisión. Muchos modos de datos usan PSK (Modulación por Desplazamiento de Fase), codificando bits al cambiar la fase de la portadora.'
          ),
          L(
            'Four modern digital systems are high-yield exam topics. APRS (Automatic Packet Reporting System) delivers real-time tactical digital communications paired with a map showing station locations, carrying GPS position data, text messages, and weather telemetry. DMR (Digital Mobile Radio) time-multiplexes two digital voice signals simultaneously onto a single narrow 12.5 kHz repeater channel. FT8—part of the WSJT-X software suite, which also supports Earth-Moon-Earth (EME), weak-signal propagation beacons, and meteor scatter—excels at low signal-to-noise (ultra-weak-signal) contacts. Finally, amateur radio mesh networks (such as Broadband-Hamnet / AREDN) build high-speed amateur data links using commercial Wi-Fi equipment loaded with modified firmware.',
            'Cuatro sistemas digitales modernos son clave en el examen. APRS (Sistema Automático de Reporte de Paquetes) ofrece comunicaciones digitales tácticas en tiempo real vinculadas a un mapa con ubicaciones de estaciones, transmitiendo posición GPS, mensajes de texto y datos meteorológicos. DMR (Radio Móvil Digital) multiplexa en el tiempo dos señales digitales de voz dentro de un único canal de repetidor de 12.5 kHz. FT8—parte de la suite de software WSJT-X, que también soporta rebote lunar (EME), balizas de propagación de señal débil y dispersión meteórica—destaca en operación con muy baja relación señal-ruido. Por último, las redes en malla de radioaficionados (Broadband-Hamnet / AREDN) crean enlaces de datos usando equipos comerciales Wi-Fi con firmware modificado.'
          ),
        ],
        table: {
          title: L('Digital & Non-Voice Modes Summary (T8D)', 'Resumen de modos digitales y no vocales (T8D)'),
          headers: [
            L('Mode / Acronym', 'Modo / Sigla'),
            L('What It Means / How It Works', 'Qué significa / Cómo funciona'),
            L('Signature Application', 'Aplicación característica'),
          ],
          rows: [
            [
              L('CW / NTSC', 'CW / NTSC'),
              L('Morse code / Analog fast-scan color TV', 'Código Morse / TV analógica a color de barrido rápido'),
              L('Ultra-narrow keying / Amateur television', 'Manipulación ultraestrecha / TV de aficionado'),
            ],
            [
              L('Packet & ARQ', 'Packet y ARQ'),
              L('Header + checksum + retransmit on error', 'Cabecera + checksum + retransmisión por error'),
              L('Error-free digital data messaging', 'Mensajería digital libre de errores'),
            ],
            [
              L('PSK', 'PSK'),
              L('Phase Shift Keying', 'Modulación por Desplazamiento de Fase'),
              L('Narrowband keyboard-to-keyboard digital', 'Texto digital de banda estrecha'),
            ],
            [
              L('APRS', 'APRS'),
              L('GPS position, text, and weather on live maps', 'Posición GPS, texto y clima en mapas en vivo'),
              L('Real-time tactical digital tracking', 'Seguimiento digital táctico en tiempo real'),
            ],
            [
              L('DMR', 'DMR'),
              L('Time-multiplexes 2 voice channels in 12.5 kHz', 'Multiplexa en tiempo 2 voces en 12.5 kHz'),
              L('Spectrum-efficient digital VHF/UHF repeaters', 'Repetidores digitales VHF/UHF eficientes'),
            ],
            [
              L('FT8 & WSJT-X', 'FT8 y WSJT-X'),
              L('Low signal-to-noise digital suite', 'Suite digital de baja relación señal-ruido'),
              L('Weak-signal DX, EME, meteor scatter, beacons', 'DX señal débil, EME, dispersión meteórica, balizas'),
            ],
            [
              L('Mesh network', 'Red en malla'),
              L('Commercial Wi-Fi gear with modified firmware', 'Equipos Wi-Fi comerciales con firmware modificado'),
              L('High-speed amateur broadband data', 'Datos de banda ancha para radioaficionados'),
            ],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('Bandwidth ladder', 'Escalera de ancho de banda'),
        text: L(
          'Memorize from narrowest to widest: CW ≈ 150 Hz → SSB ≈ 3 kHz → VHF FM repeater ≈ 10–15 kHz → AM fast-scan TV ≈ 6 MHz.',
          'Memoriza de menor a mayor: CW ≈ 150 Hz → SSB ≈ 3 kHz → FM de repetidor VHF ≈ 10–15 kHz → TV AM de barrido rápido ≈ 6 MHz.'
        ),
      },
      {
        label: L('SSB is AM; USB on 10 m & up', 'SSB es AM; USB en 10 m y superior'),
        text: L(
          'Single sideband is a form of amplitude modulation used for weak-signal VHF/UHF voice, with USB standard on 10 m, VHF, and UHF.',
          'La banda lateral única es una forma de AM usada para voz de señal débil en VHF/UHF, con USB como estándar en 10 m, VHF y UHF.'
        ),
      },
      {
        label: L('Satellite etiquette & U/V', 'Etiqueta satelital y U/V'),
        text: L(
          'U/V = 70 cm uplink / 2 m downlink; LEO ≈ 100-minute orbit; match linear downlink to the beacon so excess ERP never blocks others.',
          'U/V = subida 70 cm / bajada 2 m; LEO ≈ órbita de 100 min; iguala tu bajada lineal a la baliza para que el exceso de ERP no bloquee a otros.'
        ),
      },
      {
        label: L('IRLP vs. EchoLink', 'IRLP vs. EchoLink'),
        text: L(
          'IRLP links repeaters via internet and uses over-the-air DTMF tones; EchoLink lets registered, license-verified hams transmit via a repeater without starting on a radio.',
          'IRLP enlaza repetidores por internet y usa tonos DTMF por aire; EchoLink permite a radioaficionados registrados y verificados transmitir vía repetidor sin iniciar con una radio.'
        ),
      },
      {
        label: L('DMR & FT8 signatures', 'Rasgos de DMR y FT8'),
        text: L(
          'DMR fits 2 time-multiplexed digital voice signals in 12.5 kHz; FT8 (in WSJT-X) decodes extremely low signal-to-noise weak signals.',
          'DMR aloja 2 señales de voz digitales multiplexadas en tiempo en 12.5 kHz; FT8 (en WSJT-X) decodifica señales muy débiles con baja relación señal-ruido.'
        ),
      },
    ],
    watchOut: L(
      'Three T8 details trip up sharp test-takers. First, satellite mode letters are always Uplink/Downlink—so U/V means uplink on 70 cm (UHF) and downlink on 2 meters (VHF), NOT the other way around. Second, EchoLink (not IRLP, DMR, or D-STAR) is the protocol that lets you initiate a transmission through a repeater without using a radio, after registering and proving your license. Third, NTSC is an ANALOG fast-scan color TV standard (not a digital compression or encryption format), and SSB is a form of AMPLITUDE modulation (not FM).',
      'Tres detalles de T8 engañan incluso a buenos estudiantes. Primero, las letras de modo satelital siempre son Subida/Bajada: así, U/V significa subida en 70 cm (UHF) y bajada en 2 metros (VHF), NO al revés. Segundo, EchoLink (no IRLP, DMR ni D-STAR) es el protocolo que permite iniciar una transmisión por un repetidor sin usar una radio, tras registrarte y acreditar tu licencia. Tercero, NTSC es un estándar ANALÓGICO de TV a color de barrido rápido (no un esquema digital ni de cifrado), y SSB es una forma de modulación de AMPLITUD (no FM).'
    ),
    callout: L(
      '150 Hz CW, 3 kHz SSB, 10–15 kHz FM, 6 MHz TV—and always match your satellite downlink to the beacon.',
      '150 Hz CW, 3 kHz SSB, 10–15 kHz FM, 6 MHz TV—e iguala siempre tu señal de bajada satelital con la baliza.'
    ),
  },

  /* ========================================================================
   * T9 — ANTENNAS AND FEED LINES (2 exam questions)
   * ======================================================================== */
  {
    subelementId: 'T9',
    poolId: 'technician',
    minutes: 7,
    overview: L(
      'Even the best transceiver cannot overcome a poor antenna or waterlogged coax. T9 teaches how antenna length, polarization, loading, and directional gain shape your radiated signal—and how to choose low-loss feed lines, antenna tuners, and properly weatherproofed RF connectors so every watt reaches the air.',
      'Ni el mejor transceptor puede compensar una mala antena o un coaxial lleno de agua. T9 enseña cómo la longitud de la antena, la polarización, la carga inductiva y la ganancia direccional moldean tu señal radiada, y cómo elegir líneas de alimentación de baja pérdida, acopladores y conectores de RF bien impermeabilizados para que cada vatio llegue al aire.'
    ),
    sections: [
      {
        groups: ['T9A'],
        title: L(
          'Antennas: Polarization, Resonance, Gain, and Mobile Designs',
          'Antenas: polarización, resonancia, ganancia y diseños móviles'
        ),
        body: [
          L(
            'An antenna’s polarization is defined by the orientation of its electric field—vertical rods radiate vertically polarized waves (standard for FM repeaters), while horizontal wires radiate horizontally polarized waves (preferred for weak-signal SSB/CW). Because wavelength shrinks as frequency rises, shortening a dipole increases its resonant frequency (and lengthening lowers it). On the 2-meter band (λ ≈ 78 inches), a 19-inch vertical whip is widely used because it is a resonant quarter-wave (λ/4) antenna. A classic half-wave dipole radiates its strongest signal broadside (perpendicular) to the wire, with deep nulls off the wire ends.',
            'La polarización de una antena se define por la orientación de su campo eléctrico: las varillas verticales irradian ondas de polarización vertical (estándar en repetidores FM), mientras que los hilos horizontales irradian polarización horizontal (preferida en SSB/CW de señal débil). Como la longitud de onda disminuye al subir la frecuencia, acortar un dipolo aumenta su frecuencia de resonancia (y alargarlo la baja). En la banda de 2 metros (λ ≈ 78 pulgadas), una varilla vertical de 19 pulgadas se usa mucho porque es una antena resonante de cuarto de onda (λ/4). Un dipolo de media onda clásico irradia con mayor fuerza de costado (perpendicular al hilo), con nulos en sus extremos.'
          ),
          L(
            'Antenna gain does not create extra power out of thin air; it is the increase in signal strength in a specified direction compared to a reference antenna (such as an isotropic radiator or dipole), achieved by focusing energy where you want it. A beam antenna concentrates signals in one direction, and among common designs (isotropic, J-pole, 5/8-wave vertical, and Yagi), a Yagi offers the greatest gain. On vehicles, a 5/8-wavelength VHF/UHF whip provides more gain than a 1/4-wave whip by flattening radiation closer to the horizon. When physical space is tight, antenna loading electrically lengthens a short antenna by inserting inductors into the radiating elements; however, a handheld’s short flexible "rubber duck" antenna trades size for low efficiency compared to a full-sized quarter-wave, and using a handheld inside a car without an external antenna further weakens signals due to the vehicle body’s shielding effect.',
            'La ganancia de una antena no crea potencia de la nada: es el aumento de intensidad de señal en una dirección específica respecto a una antena de referencia (como una isotrópica o un dipolo), concentrando la energía hacia donde la necesitas. Una antena direccional (beam) concentra las señales en una dirección y, entre los diseños habituales (isotrópica, J-pole, vertical de 5/8 de onda y Yagi), la Yagi ofrece la mayor ganancia. En vehículos, una varilla de 5/8 de onda en VHF/UHF tiene más ganancia que una de 1/4 de onda al dirigir la radiación más cerca del horizonte. Cuando falta espacio físico, la carga de antena alarga eléctricamente una antena corta insertando inductores en sus elementos radiantes; sin embargo, la antena flexible corta de un portátil tiene baja eficiencia comparada con una de cuarto de onda completa, y usar un portátil dentro de un vehículo sin antena externa reduce aún más la señal por el efecto de blindaje de la carrocería.'
          ),
        ],
        table: {
          title: L('Common Amateur Antennas Compared', 'Comparación de antenas comunes de radioaficionado'),
          headers: [
            L('Antenna Type', 'Tipo de antena'),
            L('Radiation / Geometry', 'Radiación / Geometría'),
            L('Key Advantage or Drawback', 'Ventaja o desventaja clave'),
          ],
          rows: [
            [
              L('Half-wave dipole', 'Dipolo de media onda'),
              L('Strongest broadside to the wire', 'Más fuerte perpendicular (de costado) al hilo'),
              L('Simple reference; shorten to raise frequency', 'Referencia simple; acortar sube la frecuencia'),
            ],
            [
              L('1/4-wave vertical (19 in on 2 m)', 'Vertical 1/4 de onda (19" en 2 m)'),
              L('Omnidirectional, vertical polarization', 'Omnidireccional, polarización vertical'),
              L('Resonant 1/4-wave standard for 2 m', 'Cuarto de onda resonante estándar en 2 m'),
            ],
            [
              L('5/8-wave mobile whip', 'Varilla móvil 5/8 de onda'),
              L('Omnidirectional, lower horizon angle', 'Omnidireccional, ángulo más bajo al horizonte'),
              L('More gain than a 1/4-wave vertical', 'Mayor ganancia que una vertical de 1/4 de onda'),
            ],
            [
              L('Yagi (beam antenna)', 'Yagi (antena direccional)'),
              L('Concentrates signal in one direction', 'Concentra la señal en una dirección'),
              L('Greatest gain among common exam choices', 'Mayor ganancia entre las opciones del examen'),
            ],
            [
              L('Inductively loaded / HT rubber duck', 'Cargada con inductor / flexible de portátil'),
              L('Electrically lengthened with coils', 'Alargada eléctricamente con bobinas'),
              L('Compact, but low efficiency vs. full 1/4-wave', 'Compacta, pero baja eficiencia vs. 1/4 de onda'),
            ],
          ],
        },
      },
      {
        groups: ['T9B'],
        title: L(
          'Feed Lines, SWR, Antenna Tuners, and RF Connectors',
          'Líneas de alimentación, SWR, acopladores y conectores de RF'
        ),
        body: [
          L(
            'Coaxial cable with a characteristic impedance of 50 Ω is the most common amateur feed line because its self-shielded structure makes it easy to use and requires few special installation considerations compared to open-wire line. Every coaxial cable has attenuation, and as signal frequency increases, coaxial loss increases. Multiple factors add loss in a coax run: water intrusion into connectors, high SWR, and chaining multiple connectors in the line. Cable size and construction matter too: thicker RG-213 has less loss at a given frequency than thin RG-58, while air-insulated hardline offers the lowest loss of all standard amateur feed lines.',
            'El cable coaxial con una impedancia característica de 50 Ω es la línea de alimentación más usada en radioafición porque su estructura autoblindada lo hace fácil de usar y requiere pocas consideraciones especiales de instalación frente a las líneas abiertas. Todo cable coaxial presenta atenuación y, al aumentar la frecuencia de la señal, la pérdida aumenta. Varios factores añaden pérdidas: la entrada de agua en conectores, la SWR alta y tener múltiples conectores en la línea. El grosor y el diseño también importan: el cable RG-213, más grueso, tiene menos pérdida a una frecuencia dada que el RG-58, mientras que la línea rígida aislada por aire (air-insulated hardline) ofrece las pérdidas más bajas de todas.'
          ),
          L(
            'Standing Wave Ratio (SWR) measures how well a load (antenna) is matched to a transmission line. If your SWR meter suddenly jumps erratically while transmitting or moving cables, suspect a loose connection in the antenna or feed line. An antenna tuner (antenna coupler) does not physically alter the antenna, but it matches the antenna system’s impedance to the transceiver’s output impedance so the transmitter can safely deliver full power. Finally, pick the right connector for the band: PL-259 connectors are workhorses at HF and VHF, whereas Type N connectors maintain tight 50 Ω geometry and are the most suitable RF connector above 400 MHz (UHF and microwaves). Regardless of whether you use PL-259, BNC, or Type N outdoors, every outdoor connector must be carefully taped and sealed for weather protection.',
            'La relación de ondas estacionarias (SWR) mide qué tan bien está adaptada una carga (antena) a una línea de transmisión. Si el medidor de SWR salta de forma errática, sospecha de una conexión floja en la antena o la línea de alimentación. Un acoplador de antena (antenna tuner) adapta la impedancia del sistema de antena a la impedancia de salida del transceptor para que este entregue potencia con seguridad. Por último, elige el conector adecuado para la banda: los PL-259 se usan habitualmente en HF y VHF, mientras que los conectores Tipo N mantienen una impedancia precisa y son los más adecuados por encima de 400 MHz (UHF y microondas). Tanto si usas PL-259, BNC como Tipo N en exteriores, todos deben encintarse y sellarse cuidadosamente contra la intemperie.'
          ),
        ],
        table: {
          title: L('Feed Lines & RF Connectors Quick Guide', 'Guía rápida de líneas de alimentación y conectores'),
          headers: [
            L('Item', 'Elemento'),
            L('Best Frequency / Spec', 'Mejor frecuencia / Especificación'),
            L('Key Exam Fact', 'Dato clave del examen'),
          ],
          rows: [
            [
              L('Standard amateur coax', 'Coaxial estándar de aficionado'),
              L('50 Ω impedance', 'Impedancia de 50 Ω'),
              L('Easy to install; loss rises with frequency', 'Fácil de instalar; la pérdida sube con la frecuencia'),
            ],
            [
              L('RG-58 vs. RG-213', 'RG-58 vs. RG-213'),
              L('Thin vs. thick 50 Ω coax', 'Coaxial de 50 Ω delgado vs. grueso'),
              L('RG-213 has less loss at a given frequency', 'RG-213 tiene menos pérdida a la misma frecuencia'),
            ],
            [
              L('Air-insulated hardline', 'Línea rígida aislada por aire'),
              L('VHF/UHF/microwave runs', 'Tendidos en VHF/UHF/microondas'),
              L('Lowest loss feed line choice', 'Opción de línea con menor pérdida'),
            ],
            [
              L('PL-259 ("UHF") connector', 'Conector PL-259 («UHF»)'),
              L('HF and VHF', 'HF y VHF'),
              L('Common on HF/VHF; NOT watertight by itself', 'Común en HF/VHF; NO es hermético por sí solo'),
            ],
            [
              L('Type N connector', 'Conector Tipo N'),
              L('Above 400 MHz (UHF+)', 'Por encima de 400 MHz (UHF+)'),
              L('Best RF connector > 400 MHz; still weatherproof outdoors', 'Mejor conector > 400 MHz; igual debe sellarse afuera'),
            ],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('Electric field = polarization', 'Campo eléctrico = polarización'),
        text: L(
          'Antenna polarization follows the orientation of the electric field; half-wave dipoles radiate strongest broadside to the wire.',
          'La polarización de la antena sigue la orientación del campo eléctrico; los dipolos de media onda irradian con mayor fuerza de costado al hilo.'
        ),
      },
      {
        label: L('Shorten to raise frequency', 'Acortar para subir frecuencia'),
        text: L(
          'Shortening a dipole raises its resonant frequency; 19 inches is a resonant quarter-wave vertical on 2 meters.',
          'Acortar un dipolo eleva su frecuencia de resonancia; 19 pulgadas forman una vertical resonante de cuarto de onda en 2 metros.'
        ),
      },
      {
        label: L('Gain & efficiency hierarchy', 'Jerarquía de ganancia y eficiencia'),
        text: L(
          'Yagi beams give the highest gain; 5/8-wave whips beat 1/4-wave whips in gain; short flexible HT antennas suffer low efficiency, and car bodies shield indoor HTs.',
          'Las Yagi ofrecen la mayor ganancia; las varillas de 5/8 superan a las de 1/4 en ganancia; las antenas cortas de portátil tienen baja eficiencia y los autos blindan la señal.'
        ),
      },
      {
        label: L('Feed line loss & connectors', 'Pérdida en líneas y conectores'),
        text: L(
          'Coax loss increases with frequency, high SWR, water intrusion, and extra connectors. RG-213 beats RG-58; air-insulated hardline has the lowest loss; Type N excels above 400 MHz.',
          'La pérdida sube con la frecuencia, SWR alta, humedad y conectores extra. RG-213 supera a RG-58; la línea rígida con aire pierde menos; el Tipo N destaca arriba de 400 MHz.'
        ),
      },
    ],
    watchOut: L(
      'Don’t fall for two notorious T9 misconceptions! First, despite its nickname "UHF connector," the PL-259 is actually standard for HF and VHF—above 400 MHz, Type N is the right answer, and ALL outdoor connectors (PL-259, BNC, AND Type N) still need careful weatherproofing tape. Second, erratic SWR readings are caused by a loose connection in the antenna or feed line, and an antenna tuner matches the antenna system impedance to the transceiver’s output impedance (it does not repair a broken antenna).',
      '¡No caigas en dos confusiones famosas de T9! Primero, pese a su apodo de «conector UHF», el PL-259 se usa habitualmente en HF y VHF: por encima de 400 MHz la respuesta correcta es Tipo N, y TODOS los conectores exteriores (PL-259, BNC y Tipo N) deben encintarse contra la intemperie. Segundo, una SWR errática se debe a una conexión floja en la antena o línea, y un acoplador de antena adapta la impedancia del sistema de antena a la salida del transceptor (no repara una antena dañada).'
    ),
    callout: L(
      'Shorten to raise frequency, seal every outdoor connector, use Type N above 400 MHz, and remember coax loss rises with frequency.',
      'Acorta para subir frecuencia, sella todo conector exterior, usa Tipo N sobre 400 MHz y recuerda que la pérdida coaxial crece con la frecuencia.'
    ),
  },

  /* ========================================================================
   * T0 — SAFETY (3 exam questions)
   * ======================================================================== */
  {
    subelementId: 'T0',
    poolId: 'technician',
    minutes: 9,
    overview: L(
      'No contact is ever worth an injury. T0 equips you to protect yourself, your family, and your neighbors from every real hazard in amateur radio: AC mains shock, stored capacitor charge, high-current batteries, overhead power lines during tower work, lightning surges, and FCC RF radiation exposure limits.',
      'Ningún contacto vale una lesión. T0 te prepara para protegerte a ti, a tu familia y a tus vecinos frente a todos los peligros reales de la radioafición: descargas de red AC, carga residual en capacitores, baterías de alta corriente, líneas eléctricas al instalar torres, rayos y límites de exposición a RF de la FCC.'
    ),
    sections: [
      {
        groups: ['T0A'],
        title: L(
          'Power Circuits, Shock Prevention, Batteries, and Lightning Protection',
          'Circuitos de potencia, prevención de descargas, baterías y protección contra rayos'
        ),
        body: [
          L(
            'Electrical current flowing through the human body threatens health in three ways at once: it heats body tissue, disrupts the electrical functions of cells (including the heart), and triggers involuntary muscle contractions. In U.S. three-wire 120 V AC cables, black insulation identifies the hot conductor (white is neutral, green/bare is ground). A fuse or circuit breaker removes power during an overload and must be installed in series with the hot conductor only—and never replace a 5 A fuse with a 20 A fuse, because excessive current could overheat wiring and cause a fire.',
            'La corriente eléctrica que atraviesa el cuerpo humano amenaza la salud de tres maneras simultáneas: calienta los tejidos, altera las funciones eléctricas de las células (incluido el corazón) y provoca contracciones musculares involuntarias. En cables estadounidenses de 120 V AC de tres hilos, el aislamiento negro identifica el conductor vivo o fase (hot; blanco es neutro y verde/desnudo es tierra). Un fusible o disyuntor interrumpe la energía ante una sobrecarga y debe instalarse en serie únicamente con el conductor vivo; nunca reemplaces un fusible de 5 A por uno de 20 A, porque el exceso de corriente puede provocar un incendio.'
          ),
          L(
            'Defend your shack against shock with layered habits: use three-wire grounded cords and plugs on all AC-powered gear, tie all AC equipment to a common safety ground, and verify that high-voltage DC filter capacitors are completely discharged before working inside—charge stored in filter capacitors can deliver a lethal shock even immediately after you flip the power switch off! When measuring high voltages, confirm both the voltmeter and its test leads are rated for that voltage. Treat 12 V storage batteries with equal respect: without internal protection circuitry, shorting their terminals can cause severe burns, fire, or an explosion, and rapidly charging or discharging an unprotected battery risks overheating or out-gassing (such as explosive hydrogen). Finally, mount coaxial lightning arresters on a grounded panel near where feed lines enter the building, and bond all external ground rods together with heavy wire or conductive strap.',
            'Protege tu estación contra descargas con medidas en capas: usa cables y clavijas de tres hilos con tierra en todo equipo de AC, conecta todos los equipos de AC a una tierra de seguridad común y verifica que los capacitores de filtro de alto voltaje de DC estén totalmente descargados antes de abrir un equipo, ya que la carga almacenada en ellos sigue siendo peligrosa justo después de apagarlo. Al medir altos voltajes, asegúrate de que tanto el voltímetro como sus puntas estén clasificados para ese voltaje. Trata las baterías de 12 V con el mismo respeto: sin protección interna, cortocircuitar sus bornes puede causar quemaduras, incendio o explosión, y cargarlas o descargarlas demasiado rápido puede provocar sobrecalentamiento o emisión de gases. Por último, instala descargadores de rayos coaxiales en un panel puesto a tierra cerca de donde las líneas entran al edificio, y une todas las varillas de tierra externas con alambre grueso o fleje conductor.'
          ),
        ],
        table: {
          title: L('Station Electrical & Battery Safety Checklist', 'Lista de seguridad eléctrica y de baterías'),
          headers: [
            L('Hazard Area', 'Área de riesgo'),
            L('Required Safety Rule', 'Regla de seguridad obligatoria'),
            L('Why It Matters', 'Por qué importa'),
          ],
          rows: [
            [
              L('120 V AC wiring', 'Cableado 120 V AC'),
              L('Black = Hot; fuse in series with hot only', 'Negro = Fase (Hot); fusible solo en serie con fase'),
              L('Cuts live voltage cleanly on overload', 'Corta la fase limpiamente ante sobrecarga'),
            ],
            [
              L('Fuse replacement', 'Reemplazo de fusible'),
              L('Never swap 5 A for 20 A', 'Nunca cambiar 5 A por 20 A'),
              L('Excessive current can start a fire', 'La corriente excesiva puede causar un incendio'),
            ],
            [
              L('Power supply turned OFF', 'Fuente recién apagada'),
              L('Discharge high-voltage filter capacitors first', 'Descargar primero capacitores de filtro HV'),
              L('Stored charge remains a shock hazard', 'La carga almacenada sigue siendo mortal'),
            ],
            [
              L('Unprotected 12 V battery', 'Batería de 12 V sin protección'),
              L('Prevent shorts & excessive charge/discharge rate', 'Evitar cortocircuitos y cargas/descargas bruscas'),
              L('Prevents burns, fire, explosion, overheating/out-gassing', 'Evita quemaduras, fuego, explosión, gases y calor'),
            ],
            [
              L('Lightning arresters & rods', 'Descargadores y varillas'),
              L('Mount at building entry panel; bond all rods together', 'Instalar en panel de entrada; unir todas las varillas'),
              L('Keeps grounds at one potential during strikes', 'Mantiene las tierras al mismo potencial ante rayos'),
            ],
          ],
        },
      },
      {
        groups: ['T0B'],
        title: L(
          'Antenna and Tower Safety',
          'Seguridad en antenas y torres'
        ),
        body: [
          L(
            'Overhead electrical lines are the single deadliest hazard when raising antennas or towers. Always look up and stay well clear of overhead power wires, never attach an antenna to a utility pole (where it could contact high-voltage lines), and maintain a strict minimum clearance: place every antenna far enough away that even if the entire structure falls, no part of it can come within 10 feet of the power wires.',
            'Las líneas eléctricas aéreas son el peligro más mortal al levantar antenas o torres. Mira siempre hacia arriba y mantente lejos de cables eléctricos aéreos, nunca fijes una antena a un poste de servicios públicos (podría tocar líneas de alto voltaje) y respeta la distancia mínima de seguridad: instala la antena lo bastante lejos para que, si llegara a caer, ninguna parte pueda quedar a menos de 10 pies (≈ 3 m) de los cables eléctricos.'
          ),
          L(
            'Tower climbing and mechanical rigging require zero shortcuts. Never climb a tower without a helper or observer on the ground—under no circumstances is solo climbing safe. Every climber must have proper climbing safety training, wear an approved climbing harness, and stay tied off to the tower at all times. Never climb a crank-up tower unless it is fully retracted or mechanical safety locking devices are engaged, and thread safety wire through guy-line turnbuckles so vibration cannot loosen them. For lightning protection, tower grounding conductors must be short and direct with no sharp bends, using separate eight-foot ground rods for each tower leg bonded to the tower and to each other—and remember that local electrical codes (not FCC Part 97) establish grounding requirements for amateur towers and antennas.',
            'Escalar torres y tensar vientos no admite atajos. Nunca escales una torre sin un ayudante u observador en tierra: bajo ninguna circunstancia es seguro subir solo. Todo escalador debe tener capacitación adecuada, usar un arnés de escalada aprobado y permanecer sujeto a la torre en todo momento. Nunca escales una torre telescópica (crank-up) a menos que esté retraída o con dispositivos mecánicos de bloqueo de seguridad instalados, y pasa alambre de seguridad por los tensores (turnbuckles) de los vientos para evitar que la vibración los afloje. Para protección contra rayos, los conductores de tierra deben ser cortos, directos y sin dobleces bruscos, usando varillas de tierra separadas de ocho pies por cada pata de la torre unidas entre sí y a la torre; además, recuerda que los códigos eléctricos locales (no la Parte 97 de la FCC) establecen los requisitos de puesta a tierra.'
          ),
        ],
      },
      {
        groups: ['T0C'],
        title: L(
          'RF Radiation Exposure, MPE Limits, and Station Compliance',
          'Exposición a radiación de RF, límites MPE y cumplimiento de la estación'
        ),
        body: [
          L(
            'Radio signals are non-ionizing radiation: unlike radioactivity or X-rays (ionizing radiation), RF photons do not carry enough energy to cause chemical changes in cells and damage DNA. The primary biological effect of strong RF fields is tissue heating, and touching a live transmitting antenna can also inflict a painful RF burn to the skin. Because the human body acts somewhat like a lossy antenna and absorbs more RF energy at some frequencies than at others (peaking near whole-body resonance in the VHF range), FCC Maximum Permissible Exposure (MPE) limits vary with frequency—meaning the 50 MHz (6-meter) band has the lowest (strictest) MPE limit among 3.5 MHz, 50 MHz, 440 MHz, and 1296 MHz.',
            'Las señales de radio son radiación no ionizante: a diferencia de la radiactividad o los rayos X (radiación ionizante), la RF no tiene energía suficiente para provocar cambios químicos en las células ni dañar el ADN. El efecto biológico principal de campos intensos de RF es el calentamiento tisular, y tocar una antena mientras se transmite puede causar una quemadura de RF en la piel. Como el cuerpo humano absorbe más energía de RF en unas frecuencias que en otras (con su pico cerca de la resonancia corporal en VHF), los límites de Exposición Máxima Permisible (MPE) de la FCC varían con la frecuencia: entre 3.5 MHz, 50 MHz, 440 MHz y 1296 MHz, la banda de 50 MHz (6 metros) tiene el límite MPE más bajo (estricto).'
          ),
          L(
            'FCC exposure rules distinguish two environments: controlled environments (where people such as the operator or informed household members know about RF exposure and can control it, averaged over 6 minutes) and uncontrolled environments (general public or neighbors with no awareness or control, stricter limits averaged over 30 minutes). Exposure near an antenna depends on frequency and power level, distance from the antenna, and the antenna’s radiation pattern—so relocating antennas farther from occupied areas is a direct way to reduce RF exposure. Duty cycle—the percentage of time a transmitter is actually transmitting during the averaging period—matters because it determines average exposure: cutting duty cycle from 100% to 50% doubles (increases by a factor of 2) the allowable power density!',
            'Las normas de la FCC distinguen dos entornos: controlados (donde personas como el operador o su familia conocen la exposición y pueden controlarla, promediada en 6 minutos) y no controlados (público general o vecinos sin control ni aviso, con límites más estrictos promediados en 30 minutos). La exposición cerca de una antena depende de la frecuencia y potencia del campo, la distancia a la persona y el patrón de radiación de la antena; por ello, reubicar las antenas más lejos reduce directamente la exposición. El ciclo de trabajo (duty cycle)—el porcentaje de tiempo que el transmisor emite durante el período de promedio—importa porque determina la exposición promedio: reducir el ciclo de trabajo del 100% al 50% duplica (aumenta por un factor de 2) la densidad de potencia permisible.'
          ),
          L(
            'The station licensee is legally responsible for ensuring that no person is exposed to RF energy above FCC limits. You can evaluate compliance using any of three accepted methods: calculations based on FCC OET Bulletin 65, computer modeling, or direct field-strength measurement with calibrated equipment. Once evaluated, stay compliant over the long term by re-evaluating your station whenever any item in the transmitter or antenna system is changed (new rig, amplifier, feed line, antenna type, or mounting height).',
            'El titular de la licencia de la estación es el responsable legal de garantizar que nadie quede expuesto a energía de RF por encima de los límites de la FCC. Puedes evaluar el cumplimiento mediante cualquiera de tres métodos aceptados: cálculos basados en el Boletín OET 65 de la FCC, modelado por computadora o medición directa de intensidad de campo con equipo calibrado. Para mantener el cumplimiento en el tiempo, vuelve a evaluar la estación cada vez que cambies cualquier elemento del transmisor o del sistema de antena (nuevo equipo, amplificador, línea, antena o altura).'
          ),
        ],
        table: {
          title: L('FCC RF Safety & Exposure Compliance Reference', 'Referencia de seguridad de RF y cumplimiento FCC'),
          headers: [
            L('RF Safety Concept', 'Concepto de seguridad RF'),
            L('Exact Exam Rule / Effect', 'Regla exacta / Efecto'),
            L('Practical Takeaway', 'Aplicación práctica'),
          ],
          rows: [
            [
              L('RF radiation type', 'Tipo de radiación RF'),
              L('Non-ionizing (cannot alter cell chemistry/DNA)', 'No ionizante (no daña ADN ni química celular)'),
              L('Thermal hazard + skin RF burn if touching live antenna', 'Riesgo térmico + quemadura RF al tocar antena activa'),
            ],
            [
              L('Controlled vs. Uncontrolled', 'Controlado vs. No controlado'),
              L('Aware/controlled (6 min avg) vs. public (30 min avg)', 'Consciente/controlado (prom. 6 min) vs. público (30 min)'),
              L('Uncontrolled public limits are stricter', 'Los límites públicos no controlados son más estrictos'),
            ],
            [
              L('Frequency dependence', 'Dependencia de frecuencia'),
              L('Human body absorbs more RF at some frequencies', 'El cuerpo absorbe más RF en ciertas frecuencias'),
              L('50 MHz has lowest (strictest) MPE among exam bands', '50 MHz tiene el MPE más bajo (estricto) del examen'),
            ],
            [
              L('Duty cycle (100% → 50%)', 'Ciclo de trabajo (100% → 50%)'),
              L('% time transmitting; 100% → 50% allows 2× power density', '% tiempo transmitiendo; 100% → 50% permite 2× densidad'),
              L('Lower duty cycle reduces average exposure', 'Menor ciclo de trabajo baja la exposición promedio'),
            ],
            [
              L('Compliance & re-evaluation', 'Cumplimiento y reevaluación'),
              L('OET-65 calc, computer model, or calibrated measurement', 'Cálculo OET-65, modelo por computadora o medición calibrada'),
              L('Licensee responsible; re-evaluate after any TX/antenna change', 'Titular responsable; reevaluar tras cualquier cambio en TX/antena'),
            ],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('Black = Hot; fuse hot only', 'Negro = Fase; fusible solo en fase'),
        text: L(
          'In US 120 V AC wiring, black is hot; install fuses/breakers in series with the hot conductor only, and never oversize a fuse.',
          'En cableado de 120 V AC en EE. UU., el negro es fase (hot); instala fusibles/disyuntores solo en serie con la fase y nunca aumentes el amperaje del fusible.'
        ),
      },
      {
        label: L('Stored energy kills silently', 'La energía almacenada mata en silencio'),
        text: L(
          'Always discharge high-voltage filter capacitors after switching power off, and keep unprotected 12 V battery terminals safe from shorts or rapid charge/discharge.',
          'Descarga siempre los capacitores de filtro de alto voltaje tras apagar, y protege las baterías de 12 V sin protección contra cortocircuitos o cargas/descargas bruscas.'
        ),
      },
      {
        label: L('Power lines & tower rules', 'Líneas eléctricas y torres'),
        text: L(
          'Maintain ≥ 10 ft clearance even if an antenna falls, never climb without an observer, lock/retract crank-ups, and use 8-ft rods per leg per local electrical codes.',
          'Mantén ≥ 10 pies incluso si la antena cae, nunca escales sin observador, bloquea/retrae torres telescópicas y usa varillas de 8 pies por pata según códigos eléctricos locales.'
        ),
      },
      {
        label: L('50 MHz MPE & 2× duty cycle', 'MPE en 50 MHz y 2× por ciclo de trabajo'),
        text: L(
          'RF is non-ionizing, 50 MHz has the strictest MPE among exam bands, and dropping duty cycle from 100% to 50% doubles allowable power density.',
          'La RF es no ionizante, 50 MHz tiene el MPE más estricto entre las bandas del examen y bajar el ciclo de trabajo de 100% a 50% duplica la densidad de potencia permisible.'
        ),
      },
      {
        label: L('Licensee compliance duty', 'Deber de cumplimiento del titular'),
        text: L(
          'The station licensee is responsible for RF safety using OET-65, modeling, or calibrated measurement, and must re-evaluate after any transmitter or antenna change.',
          'El titular de la licencia responde por la seguridad RF mediante OET-65, modelado o medición calibrada, y debe reevaluar tras cualquier cambio en transmisor o antena.'
        ),
      },
    ],
    watchOut: L(
      'Three T0 questions love sneaky distractors. First, grounding requirements for amateur towers and antennas are established by LOCAL ELECTRICAL CODES—not FCC Part 97! Second, cutting duty cycle from 100% to 50% INCREASES allowable power density by a factor of 2 (it does not cut allowable power in half—transmitting half as often lets you run twice the power density for the same average exposure). Third, the minimum power-line spacing is not a fixed distance from the base: it is enough distance so that if the antenna falls, NO PART can come within 10 feet of the power wires.',
      'Tres preguntas de T0 tienen distractores astutos. Primero, los requisitos de puesta a tierra para torres y antenas los establecen los CÓDIGOS ELÉCTRICOS LOCALES, ¡no la Parte 97 de la FCC! Segundo, reducir el ciclo de trabajo del 100% al 50% AUMENTA la densidad de potencia permisible por un factor de 2 (no la reduce a la mitad: transmitir la mitad del tiempo permite el doble de densidad para la misma exposición promedio). Tercero, la distancia mínima a cables eléctricos exige que, si la antena cae, NINGUNA PARTE pueda acercarse a menos de 10 pies de los cables.'
    ),
    callout: L(
      'Discharge capacitors, fuse the black hot wire only, stay 10 ft clear of fallen power lines, and re-evaluate RF safety after any change.',
      'Descarga capacitores, pon fusible solo en la fase negra, mantén 10 pies ante caídas cerca de cables y reevalúa la seguridad RF tras cada cambio.'
    ),
  },
]
