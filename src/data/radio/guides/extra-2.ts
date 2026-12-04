import { L } from '../../../types'
import type { RadioStudyGuide } from './types'

export const GUIDES_EXTRA_2: RadioStudyGuide[] = [
  /* =========================================================================
     E6 — CIRCUIT COMPONENTS
     ========================================================================= */
  {
    subelementId: 'E6',
    poolId: 'extra',
    minutes: 12,
    overview: L(
      'Amateur Extra moves inside the silicon, ferrite, and optics that power modern transceivers. You will connect semiconductor physics to real RF behavior—reading FET, diode, and logic schematics, selecting magnetic cores and MMIC packages for VHF through microwave frequencies, and isolating high-voltage controls with optoelectronics.',
      'El nivel Amateur Extra entra en el silicio, la ferrita y la óptica que impulsan los transceptores modernos. Conectarás la física de semiconductores con el comportamiento real en RF: leer esquemas de FET, diodos y compuertas lógicas, elegir núcleos magnéticos y encapsulados MMIC desde VHF hasta microondas, y aislar controles de alto voltaje con optoelectrónica.',
    ),
    sections: [
      {
        groups: ['E6A'],
        title: L(
          'Semiconductor Physics, BJTs, and Field-Effect Transistors',
          'Física de semiconductores, BJT y transistores de efecto de campo',
        ),
        body: [
          L(
            'Pure semiconductor crystals become useful when doped with trace impurities: N-type material contains excess free electrons (donor atoms), whereas P-type material is doped with acceptor impurities that create mobile positive charge vacancies called holes. At a PN junction, reverse bias pulls electrons in the N-region and holes in the P-region away from the boundary, widening the insulating depletion region so current cannot flow. While silicon dominates audio and HF circuits, gallium arsenide (GaAs) is prized in microwave circuits because its crystal lattice lets electrons move much faster.',
            'Los cristales semiconductores puros cobran utilidad al doparse con impurezas: el material tipo N contiene exceso de electrones libres (átomos donadores), mientras que el tipo P se dopa con impurezas aceptoras que añaden huecos móviles. En una unión PN, la polarización inversa separa los electrones del lado N y los huecos del lado P, ensanchando la zona de agotamiento aislante e impidiendo la conducción. Aunque el silicio domina en audio y HF, el arseniuro de galio (GaAs) se utiliza en circuitos de microondas gracias a su mayor rapidez de portadores.',
          ),
          L(
            'A silicon NPN bipolar junction transistor (BJT) turns on when its base-to-emitter junction is forward biased to about 0.6 V–0.7 V. Its small-signal current gain, beta (β), is the ratio of collector-current change to base-current change (ΔI_C ÷ ΔI_B). At high frequencies, internal junction capacitances reduce gain; the alpha cutoff frequency is where a grounded-base BJT’s current gain falls to 0.7 (−3 dB) of its 1 kHz value.',
            'Un transistor bipolar de unión (BJT) NPN de silicio entra en conducción cuando su voltaje base-emisor alcanza aproximadamente 0.6 V a 0.7 V. Su ganancia de corriente beta (β) es el cambio en la corriente de colector dividido entre el cambio en la corriente de base (ΔI_C ÷ ΔI_B). Al subir la frecuencia, las capacitancias internas reducen la ganancia; la frecuencia de corte alfa es aquella en que la ganancia de corriente en base común cae a 0.7 (−3 dB) de su valor a 1 kHz.',
          ),
          L(
            'Unlike current-driven BJTs, a field-effect transistor (FET) controls channel conduction with an electric field at its gate, giving it a much higher DC input impedance. A depletion-mode FET already conducts current between source and drain with zero gate voltage applied and requires gate bias to pinch conduction off. Because a MOSFET’s razor-thin oxide gate insulation is easily punctured by electrostatic discharge, designers often connect built-in Zener diodes between the gate and the source or drain to clamp static spikes safely.',
            'A diferencia de los BJT controlados por corriente, un transistor de efecto de campo (FET) regula el canal mediante un campo eléctrico en la compuerta, ofreciendo una impedancia de entrada de DC mucho más alta. Un FET en modo de agotamiento ya conduce corriente entre fuente y drenador sin voltaje de compuerta aplicado. Como el finísimo óxido aislante de un MOSFET se daña fácilmente por descargas estáticas, suelen conectarse diodos Zener entre la compuerta y la fuente o el drenador para protegerla de la estática.',
          ),
        ],
        figure: {
          id: 'E6-1',
          caption: L(
            'Figure E6-1 — Official NCVEC FET schematic symbols: arrow pointing inward marks N-channel; arrow pointing outward marks P-channel.',
            'Figura E6-1 — Símbolos esquemáticos oficiales de FET del NCVEC: la flecha hacia adentro indica canal N; hacia afuera indica canal P.',
          ),
          callouts: [
            L(
              'Symbol 1 — P-channel JFET: gate connects directly to the channel bar with the arrow pointing outward (tested in E6A11).',
              'Símbolo 1 — JFET canal P: la compuerta toca directamente la barra del canal con la flecha apuntando hacia afuera (evaluado en E6A11).',
            ),
            L(
              'Symbol 2 — N-channel depletion-mode single-gate MOSFET: insulated gate separated from a solid channel, substrate arrow pointing inward to the channel.',
              'Símbolo 2 — MOSFET de una compuerta canal N en modo agotamiento: compuerta aislada de un canal continuo, con flecha de sustrato hacia adentro.',
            ),
            L(
              'Symbol 3 — P-channel depletion-mode single-gate MOSFET: insulated gate with solid channel and substrate arrow pointing outward.',
              'Símbolo 3 — MOSFET de una compuerta canal P en modo agotamiento: compuerta aislada, canal continuo y flecha de sustrato hacia afuera.',
            ),
            L(
              'Symbol 4 — N-channel dual-gate MOSFET: two insulated gates (G1, G2) with solid channel and inward-pointing N-channel arrow (tested in E6A10).',
              'Símbolo 4 — MOSFET de doble compuerta canal N: dos compuertas aisladas (G1, G2), canal continuo y flecha apuntando hacia adentro (evaluado en E6A10).',
            ),
            L(
              'Symbol 5 — P-channel dual-gate MOSFET: two insulated gates (G1, G2) with outward-pointing P-channel arrow.',
              'Símbolo 5 — MOSFET de doble compuerta canal P: dos compuertas aisladas (G1, G2) y flecha hacia afuera.',
            ),
            L(
              'Symbol 6 — N-channel JFET: gate directly joins the channel with the arrow pointing inward.',
              'Símbolo 6 — JFET canal N: la compuerta se une directamente al canal con la flecha apuntando hacia adentro.',
            ),
          ],
        },
      },
      {
        groups: ['E6B'],
        title: L(
          'Specialized Diodes: Zener, Schottky, Varactor, PIN, LED, and Point-Contact',
          'Diodos especializados: Zener, Schottky, varactor, PIN, LED y punta de contacto',
        ),
        body: [
          L(
            'Not every diode simply rectifies AC. A Zener diode is engineered to operate in reverse breakdown, maintaining a nearly constant voltage drop even as current fluctuates—ideal for voltage references. By contrast, a Schottky (hot-carrier) diode replaces the PN junction with a metal-semiconductor barrier. That structure gives it a lower forward voltage drop than a silicon PN diode (boosting power-supply rectifier efficiency) and virtually zero reverse-recovery charge, making it a staple for VHF/UHF mixers and detectors.',
            'No todos los diodos se limitan a rectificar AC. El diodo Zener trabaja en ruptura inversa manteniendo una caída de voltaje casi constante aunque varíe la corriente, por lo que sirve como referencia estable. En cambio, el diodo Schottky sustituye la unión PN por una unión metal-semiconductor: su menor caída directa mejora la eficiencia en rectificadores de fuentes y su rápida conmutación lo hace ideal como mezclador o detector en VHF/UHF.',
          ),
          L(
            'Other diodes exploit optical, capacitive, or RF-switching physics. In an LED, the semiconductor material’s band gap determines both emitted wavelength and forward voltage drop. A reverse-biased varactor diode acts as a voltage-controlled capacitor because changing reverse bias varies depletion width. A PIN diode sandwiches an intrinsic layer between P and N regions, yielding very low junction capacitance so it works as a clean RF switch whose RF attenuation is smoothly controlled by forward DC bias current. Classic point-contact diodes remain valued as low-capacitance RF detectors. In any junction diode, excessive current destroys the part by driving junction temperature beyond safe limits.',
            'Otros diodos aprovechan propiedades ópticas, capacitivas o de RF. En un LED, la banda prohibida (band gap) del semiconductor determina tanto el color emitido como la caída directa de voltaje. Un diodo varactor en inversa funciona como capacitor controlado por voltaje. Un diodo PIN intercala una capa intrínseca que logra muy baja capacitancia de unión para conmutar RF, regulando su atenuación de RF mediante la corriente directa de polarización DC. Los diodos de punta de contacto se usan como detectores de RF. En cualquier diodo de unión, la corriente excesiva provoca la falla por temperatura excesiva en la unión.',
          ),
        ],
        table: {
          title: L('Specialized Diode Quick Reference', 'Referencia rápida de diodos especializados'),
          headers: [
            L('Diode Type', 'Tipo de diodo'),
            L('Defining Physical Property', 'Propiedad física clave'),
            L('Primary Amateur Application', 'Aplicación principal'),
          ],
          rows: [
            [
              L('Zener', 'Zener'),
              L('Constant reverse voltage drop across varying current', 'Caída inversa constante ante corriente variable'),
              L('Voltage regulator reference', 'Referencia en reguladores de voltaje'),
            ],
            [
              L('Schottky', 'Schottky'),
              L('Metal-semiconductor junction; low forward V drop', 'Unión metal-semiconductor; baja caída directa'),
              L('Efficient rectifiers; VHF/UHF mixers & detectors', 'Rectificadores eficientes; mezcladores/detectores VHF/UHF'),
            ],
            [
              L('Varactor', 'Varactor'),
              L('Reverse-bias voltage varies junction capacitance', 'El voltaje inverso varía la capacitancia de unión'),
              L('Voltage-controlled tuning (VCOs, FM modulators)', 'Sintonía controlada por voltaje (VCO, moduladores FM)'),
            ],
            [
              L('PIN', 'PIN'),
              L('Very low junction capacitance; RF R set by DC bias I', 'Baja capacitancia de unión; R en RF fijada por corriente DC'),
              L('RF T/R switches & variable RF attenuators', 'Conmutadores de RF y atenuadores variables'),
            ],
            [
              L('LED', 'LED'),
              L('Semiconductor band gap sets forward V drop & color', 'La banda prohibida fija la caída directa y el color'),
              L('Indicators & optoisolator emitters', 'Indicadores y emisores de optoaisladores'),
            ],
            [
              L('Point-contact', 'Punta de contacto'),
              L('Tiny contact area, ultra-low junction capacitance', 'Área diminuta con capacitancia mínima'),
              L('High-frequency RF detector', 'Detector de RF'),
            ],
          ],
        },
        figure: {
          id: 'E6-2',
          caption: L(
            'Figure E6-2 — Official NCVEC diode and thyristor schematic symbols: match the cathode bar shape to the device family.',
            'Figura E6-2 — Símbolos esquemáticos oficiales de diodos y tiristores del NCVEC: la forma de la barra de cátodo identifica cada familia.',
          ),
          callouts: [
            L(
              'Symbol 1 — Varactor diode: curved capacitor-like plate next to the cathode represents voltage-variable capacitance.',
              'Símbolo 1 — Diodo varactor: la placa curva junto al cátodo simboliza capacitancia variable por voltaje.',
            ),
            L(
              'Symbol 2 — Bidirectional breakdown (TVS / back-to-back Zener) diode: opposing anodes sharing a Zener-style cathode bar for bilateral clamping.',
              'Símbolo 2 — Diodo supresor bidireccional (TVS / Zener enfrentados): dos diodos opuestos con barra central para recorte bilateral.',
            ),
            L(
              'Symbol 3 — Zener diode: angled wings on the cathode bar resemble the letter “Z”.',
              'Símbolo 3 — Diodo Zener: los extremos doblados de la barra de cátodo forman una “Z”.',
            ),
            L(
              'Symbol 4 — Standard PN junction rectifier diode: plain straight cathode bar.',
              'Símbolo 4 — Diodo rectificador PN estándar: barra de cátodo recta sin adornos.',
            ),
            L(
              'Symbol 5 — Light-emitting diode (LED): two outward arrows depict emitted light.',
              'Símbolo 5 — Diodo emisor de luz (LED): dos flechas hacia afuera representan la luz emitida.',
            ),
            L(
              'Symbol 6 — Schottky diode: squared hooks on the cathode bar form an “S” shape (tested in E6B10).',
              'Símbolo 6 — Diodo Schottky: los ganchos cuadrados en la barra de cátodo forman una “S” (evaluado en E6B10).',
            ),
            L(
              'Symbol 7 — Silicon-controlled rectifier (SCR): enclosed unidirectional diode with a control gate lead.',
              'Símbolo 7 — Rectificador controlado de silicio (SCR): diodo encapsulado con terminal de compuerta.',
            ),
            L(
              'Symbol 8 — Triac: bidirectional gated AC switch built from opposing thyristors.',
              'Símbolo 8 — Triac: interruptor bidireccional de AC con compuerta formado por tiristores opuestos.',
            ),
          ],
        },
      },
      {
        groups: ['E6C'],
        title: L(
          'Digital Logic Families, Comparators, and FPGAs',
          'Familias lógicas digitales, comparadores y FPGA',
        ),
        body: [
          L(
            'Digital systems interface with the analog world through comparators, which flip their output state whenever an input signal crosses a reference threshold voltage. Adding hysteresis (distinct upper and lower switching thresholds, as in a Schmitt trigger) prevents input noise hovering near the threshold from producing rapid, unstable output chatter. On open-circuit inputs or outputs, a pull-up or pull-down resistor tied to the positive or negative supply guarantees a valid default voltage rather than a floating, noise-prone node.',
            'Los sistemas digitales interactúan con el mundo analógico mediante comparadores que cambian su estado de salida cada vez que la entrada cruza el voltaje umbral. Agregar histéresis (umbrales distintos de subida y bajada) evita que el ruido en la entrada provoque salidas inestables. Cuando una entrada o salida queda en circuito abierto, una resistencia pull-up o pull-down conectada a la alimentación positiva o negativa fija un voltaje definido en lugar de dejar el nodo flotando.',
          ),
          L(
            'Among logic families, CMOS draws the lowest power (almost zero static current except during switching) and delivers high noise immunity because its input switching threshold sits near half the power-supply voltage. BiCMOS combines CMOS’s high input impedance with bipolar transistors’ low output impedance for driving heavy loads. Tri-state logic adds a third high-impedance (“disconnected”) output state alongside 0 and 1 so multiple devices can share one data bus without contention. For custom high-speed digital architectures such as SDR engines, engineers configure field-programmable gate arrays (FPGAs) using a hardware description language (HDL) like Verilog or VHDL.',
            'Entre las familias digitales, CMOS presenta el menor consumo de energía y alta inmunidad al ruido porque su umbral de conmutación se sitúa aproximadamente a la mitad del voltaje de alimentación. BiCMOS combina la alta impedancia de entrada de CMOS con la baja impedancia de salida de los transistores bipolares. La lógica tri-estado ofrece salidas 0, 1 y alta impedancia para compartir un bus común. Para implementar lógica rápida a medida (como motores SDR), las matrices de compuertas programables en campo (FPGA) se configuran mediante un lenguaje de descripción de hardware (HDL).',
          ),
        ],
        figure: {
          id: 'E6-3',
          caption: L(
            'Figure E6-3 — Official NCVEC digital logic symbols: a small circle (bubble) at the output always denotes logical inversion.',
            'Figura E6-3 — Símbolos oficiales de compuertas lógicas del NCVEC: un pequeño círculo (burbuja) en la salida siempre indica inversión lógica.',
          ),
          callouts: [
            L(
              'Symbol 1 — AND gate: flat input edge and rounded D-shaped output without an inversion bubble.',
              'Símbolo 1 — Compuerta AND: borde de entrada recto y salida redondeada en forma de D, sin burbuja.',
            ),
            L(
              'Symbol 2 — NAND gate: AND body plus output inversion bubble (tested in E6C08).',
              'Símbolo 2 — Compuerta NAND: cuerpo de AND con burbuja de inversión en la salida (evaluado en E6C08).',
            ),
            L(
              'Symbol 3 — OR gate: curved input edge and pointed output without an inversion bubble.',
              'Símbolo 3 — Compuerta OR: entrada curva y salida puntiaguda sin burbuja.',
            ),
            L(
              'Symbol 4 — NOR gate: OR body plus output inversion bubble (tested in E6C10).',
              'Símbolo 4 — Compuerta NOR: cuerpo de OR con burbuja de inversión en la salida (evaluado en E6C10).',
            ),
            L(
              'Symbol 5 — NOT gate (inverter): triangle buffer with output inversion bubble performing inversion (tested in E6C11).',
              'Símbolo 5 — Compuerta NOT (inversor): triángulo con burbuja en la salida que realiza la inversión (evaluado en E6C11).',
            ),
            L(
              'Symbol 6 — Curved-input amplifier/buffer shape (distractor, not one of the basic inverted logic gates).',
              'Símbolo 6 — Símbolo de amplificador/buffer con entrada curva (distractor, no es una compuerta lógica inversora básica).',
            ),
          ],
        },
      },
      {
        groups: ['E6D'],
        title: L(
          'Piezoelectricity, Quartz Crystals, and Magnetic Cores',
          'Piezoelectricidad, cristales de cuarzo y núcleos magnéticos',
        ),
        body: [
          L(
            'Piezoelectricity is the two-way electromechanical coupling found in materials like quartz: mechanical stress generates an electrical voltage, and conversely an applied voltage mechanically deforms (flexes) the crystal. That mechanical resonance behaves electrically like a razor-sharp tuned circuit. The equivalent circuit of a quartz crystal is a series RLC branch (representing motional mass, elasticity, and damping) wired in parallel with a shunt capacitor representing the metal electrodes and stray holder capacitance.',
            'La piezoelectricidad es la propiedad de ciertos materiales, como el cuarzo, de generar voltaje al sufrir esfuerzo mecánico y deformarse mecánicamente cuando se les aplica un voltaje. Esa vibración mecánica equivale eléctricamente a un circuito sintonizado de Q altísimo: el circuito equivalente de un cristal de cuarzo es una rama RLC serie en paralelo con un capacitor en derivación que representa los electrodos y la capacitancia parásita.',
          ),
          L(
            'For inductors and transformers, the core material’s permeability directly determines the resulting inductance. Power transformers stack thin insulated laminations to break up circulating eddy currents and slash core power losses. At RF, toroidal cores are preferred over straight solenoids because the closed ring confines almost the entire magnetic field inside the core, preventing stray coupling. Ferrite cores have much higher permeability than powdered iron, so they need fewer wire turns for a given inductance, and slip-on ferrite beads act as lossy VHF/UHF parasitic suppressors at HF transistor amplifier input and output leads. Powdered iron, however, offers the highest temperature stability of its magnetic characteristics. Pushing any magnetic core to excessive magnetic flux causes inductor saturation (inductance collapses and distortion spikes), while inserting a conductive non-magnetic core such as brass actually decreases inductance through opposing eddy currents.',
            'En inductores y transformadores, la permeabilidad del núcleo determina la inductancia obtenida. Los núcleos de transformadores se construyen con láminas delgadas para reducir las pérdidas por corrientes parásitas (de Foucault). En RF, los núcleos toroidales superan a los solenoides porque confinan casi todo el campo magnético dentro del propio núcleo. La ferrita requiere menos vueltas que el hierro pulverizado para lograr la misma inductancia, y las cuentas de ferrita se usan como supresores de parásitas VHF/UHF en terminales de amplificadores de transistores en HF. Por su parte, el hierro pulverizado ofrece la mayor estabilidad térmica magnética. El flujo magnético excesivo provoca la saturación del inductor, mientras que insertar un núcleo de latón (brass) disminuye la inductancia.',
          ),
        ],
        table: {
          title: L('Inductor & Transformer Core Comparison', 'Comparación de núcleos de inductores y transformadores'),
          headers: [
            L('Core Type / Material', 'Tipo o material de núcleo'),
            L('Key Magnetic Behavior', 'Comportamiento magnético clave'),
            L('Typical Amateur Role', 'Uso típico en radioafición'),
          ],
          rows: [
            [
              L('Ferrite', 'Ferrita'),
              L('High permeability → fewer turns per µH; lossy at VHF/UHF', 'Alta permeabilidad → menos vueltas por µH; resistiva en VHF/UHF'),
              L('Broadband baluns, chokes, VHF/UHF parasitic beads', 'Balunes banda ancha, choques, cuentas supresoras VHF/UHF'),
            ],
            [
              L('Powdered iron', 'Hierro pulverizado'),
              L('Lower permeability, highest temperature stability, resists saturation', 'Menor permeabilidad, máxima estabilidad térmica, resiste saturación'),
              L('Resonant RF tank coils & bandpass filters', 'Bobinas resonantes de RF y filtros pasabanda'),
            ],
            [
              L('Laminated iron/steel', 'Acero laminado'),
              L('Thin insulated layers interrupt eddy currents', 'Láminas aisladas interrumpen corrientes parásitas'),
              L('50/60 Hz power transformers & audio chokes', 'Transformadores de alimentación 50/60 Hz y choques de audio'),
            ],
            [
              L('Brass slug', 'Núcleo de latón'),
              L('Conductive non-magnetic; eddy currents reduce net flux → lowers L', 'Conductor no magnético; reduce el flujo neto → baja L'),
              L('Fine-tuning VHF coils downward in inductance', 'Ajuste fino hacia abajo de bobinas VHF'),
            ],
            [
              L('Toroid geometry', 'Geometría toroidal'),
              L('Self-shielding; confines magnetic field inside the core', 'Autoblindado; confina el campo magnético dentro del núcleo'),
              L('Compact, low-coupling HF/VHF inductors', 'Inductores compactos de bajo acoplamiento'),
            ],
          ],
        },
      },
      {
        groups: ['E6E'],
        title: L(
          'RF Semiconductors, MMICs, and Surface-Mount Packaging',
          'Semiconductores de RF, MMIC y encapsulados de montaje superficial',
        ),
        body: [
          L(
            'As frequencies climb into UHF and microwaves, carrier transit speed and tiny package parasitics decide whether an amplifier works at all. Gallium arsenide (GaAs) outperforms silicon at UHF and higher because of its higher electron mobility, while gallium nitride (GaN) supports the highest operating frequencies (and power densities) in Monolithic Microwave Integrated Circuits (MMICs). A well-designed low-noise UHF preamplifier achieves a noise figure around 0.5 dB.',
            'Al subir a UHF y microondas, la velocidad de los portadores y los efectos parásitos del encapsulado definen el desempeño. El arseniuro de galio (GaAs) sobresale en UHF y frecuencias superiores por su mayor movilidad de electrones, mientras que el nitruro de galio (GaN) soporta las frecuencias de operación más altas en circuitos integrados monolíticos de microondas (MMIC). Un preamplificador UHF de bajo ruido típico logra una figura de ruido de alrededor de 0.5 dB.',
          ),
          L(
            'MMICs are hugely popular from VHF through microwaves because a single tiny block provides controlled gain, a low noise figure, and a constant input and output impedance—most commonly 50 Ω—across a wide frequency span. On a PCB, MMICs are interconnected with controlled-impedance microstrip transmission lines, and the most common MMIC types receive their DC operating power through a bias resistor and/or RF choke connected directly to the amplifier’s output lead. At frequencies above HF, surface-mount technology (SMT) outperforms through-hole packages such as dual in-line packages (DIP, which have two rows of pins on opposite sides) because DIP’s excessive lead length adds crippling inductance. SMT gives smaller circuit area, shorter board traces, and far less parasitic inductance and capacitance.',
            'Los MMIC son muy populares desde VHF hasta microondas porque entregan ganancia controlada, baja figura de ruido e impedancia constante de entrada y salida—habitualmente de 50 Ω—en todo su rango especificado. Suelen conectarse mediante líneas microstrip y los tipos más comunes reciben su alimentación DC a través de una resistencia y/o choque de RF conectado al terminal de salida del amplificador. Por encima de HF, el montaje superficial (SMT) presenta los menores efectos parásitos frente a los encapsulados de inserción como DIP (dos filas de pines en lados opuestos), cuya excesiva longitud de terminales impide usarlos en UHF o superior. SMT brinda menor área de circuito, pistas más cortas y menor inductancia y capacitancia parásitas.',
          ),
        ],
      },
      {
        groups: ['E6F'],
        title: L(
          'Electro-Optical Technology, Optoisolators, and Solar Cells',
          'Tecnología electroóptica, optoaisladores y celdas solares',
        ),
        body: [
          L(
            'Electro-optical components convert directly between photons and electrical behavior. Photoconductive devices, built most commonly from crystalline semiconductors, drop in resistance when light strikes them and frees charge carriers. The photovoltaic effect goes a step further by converting light directly into electrical energy: electrons absorb photon energy and are swept across a junction. Power-generating photovoltaic cells are most commonly made of silicon, producing an open-circuit voltage of roughly 0.5 V when fully illuminated; cell efficiency expresses the relative fraction of incident light converted to electrical current.',
            'Los dispositivos electroópticos vinculan directamente la luz con parámetros eléctricos. Los materiales fotoconductores—fabricados por lo general con semiconductores cristalinos—disminuyen su resistencia cuando reciben luz. El efecto fotovoltaico convierte la luz directamente en energía eléctrica: los electrones absorben la energía de los fotones. Las celdas fotovoltaicas de potencia usan mayoritariamente silicio, generan aproximadamente 0.5 V en circuito abierto a plena iluminación, y su eficiencia expresa la fracción relativa de luz convertida en corriente.',
          ),
          L(
            'Light beams also provide frictionless sensing and high-voltage safety isolation. An optical shaft encoder—the mechanism behind most modern transceiver tuning knobs—detects rotation by interrupting a light source with a patterned wheel. An optoisolator (optocoupler), most commonly pairing an LED and a phototransistor inside one opaque package, transmits control signals across a beam of light. Pairing an optoisolator with a solid-state relay (which uses semiconductors to perform an electromechanical relay’s switching job) provides vital electrical isolation between low-voltage microcontroller circuits and hazardous 120 VAC mains circuits.',
            'Los haces de luz también permiten detección sin desgaste y aislamiento eléctrico seguro. Un codificador óptico de eje (como el del dial de sintonía) detecta la rotación interrumpiendo una fuente de luz con una rueda con ranuras o patrón. Un optoaislador u optoacoplador—cuya configuración más común combina un LED y un fototransistor—transmite órdenes por luz. Usado junto a un relé de estado sólido (semiconductores que cumplen la función de un relé electromecánico), el optoaislador aísla eléctricamente el circuito de control del circuito conmutado de 120 VAC.',
          ),
        ],
      },
    ],
    keyPoints: [
      {
        label: L('FET Arrow & Gate Rule', 'Regla de flecha y compuerta en FET'),
        text: L(
          'In Figure E6-1, arrow pointing inward = N-channel (2, 4, 6); arrow pointing outward = P-channel (1, 3, 5). Gate touching channel = JFET; insulated gap = MOSFET.',
          'En la Figura E6-1, flecha hacia adentro = canal N (2, 4, 6); hacia afuera = canal P (1, 3, 5). Compuerta unida al canal = JFET; separada = MOSFET.',
        ),
      },
      {
        label: L('Diode Quick Signatures', 'Identificación rápida de diodos'),
        text: L(
          'Zener = constant V drop (Z-bar #3); Schottky = metal-semiconductor, low V_F, VHF/UHF mixer (S-bar #6); Varactor = voltage-variable C (#1); PIN = low C_j RF switch controlled by DC bias I.',
          'Zener = caída V constante (barra Z #3); Schottky = metal-semiconductor, baja V_F, mezclador VHF/UHF (barra S #6); Varactor = C variable por voltaje (#1); PIN = conmutador RF de baja C_j controlado por corriente DC.',
        ),
      },
      {
        label: L('Logic & Comparator Stability', 'Lógica y estabilidad en comparadores'),
        text: L(
          'CMOS uses the least power and has a ½ V_DD switching threshold for high noise immunity; hysteresis stops comparator chatter; Figure E6-3: #2 NAND, #4 NOR, #5 NOT.',
          'CMOS consume menos energía y tiene umbral en ½ V_DD para alta inmunidad al ruido; la histéresis evita salidas inestables; Figura E6-3: #2 NAND, #4 NOR, #5 NOT.',
        ),
      },
      {
        label: L('Core Tradeoffs', 'Compromisos de núcleos magnéticos'),
        text: L(
          'Ferrite needs fewer turns and suppresses VHF/UHF parasitics; powdered iron has the highest temperature stability; toroids confine flux; brass reduces L; excessive flux causes saturation.',
          'La ferrita requiere menos vueltas y suprime parásitas VHF/UHF; el hierro pulverizado tiene la máxima estabilidad térmica; el toroide confina el flujo; el latón reduce L; el flujo excesivo satura el núcleo.',
        ),
      },
      {
        label: L('UHF/Microwave Packaging & Optics', 'Encapsulados UHF/microondas y óptica'),
        text: L(
          'GaN reaches the highest MMIC frequencies; MMICs are 50 Ω, microstrip-fed, DC-biased via the output lead; SMT beats DIP above HF; silicon PV cells yield ≈ 0.5 V open circuit.',
          'GaN alcanza las mayores frecuencias en MMIC; los MMIC son de 50 Ω, con microstrip y polarización DC por la salida; SMT supera a DIP sobre HF; una celda PV de silicio da ≈ 0.5 V en circuito abierto.',
        ),
      },
    ],
    watchOut: L(
      'Three classic E6 traps catch hurried test-takers: (1) confusing ferrite (higher permeability, fewer turns) with powdered iron (highest temperature stability); (2) mixing up GaAs (higher electron mobility for microwave circuits) and GaN (highest operating frequency in MMICs); and (3) misreading Figure E6-1 arrows—always remember the arrow points toward the N-type material, so inward = N-channel and outward = P-channel.',
      'Tres trampas clásicas de E6 atrapan a quienes responden con prisa: (1) confundir ferrita (mayor permeabilidad, menos vueltas) con hierro pulverizado (mayor estabilidad térmica); (2) mezclar GaAs (mayor movilidad de electrones en microondas) con GaN (frecuencia más alta en MMIC); y (3) invertir las flechas de la Figura E6-1—la flecha siempre apunta al material N, así que hacia adentro = canal N y hacia afuera = canal P.',
    ),
    callout: L(
      'Decode schematics by physics: arrow direction shows channel type, cathode bends identify diode function, bubbles invert logic, and core choice balances permeability against stability.',
      'Lee los esquemas desde la física: la flecha revela el canal, el cátodo identifica el diodo, las burbujas invierten lógica y el núcleo equilibra permeabilidad y estabilidad.',
    ),
  },

  /* =========================================================================
     E7 — PRACTICAL CIRCUITS
     ========================================================================= */
  {
    subelementId: 'E7',
    poolId: 'extra',
    minutes: 15,
    overview: L(
      'Sub-element E7 connects individual components into complete working radio blocks—the largest circuit section on the Extra exam. You will analyze logic dividers, amplifier classes, RF filters, linear and switching power supplies, modulators, SDR/DSP engines, op-amp gain circuits, and PLL/DDS frequency synthesizers.',
      'El subelemento E7 ensambla componentes individuales en bloques completos de radio: la sección de circuitos más extensa del examen Extra. Analizarás divisores lógicos, clases de amplificadores, filtros RF, fuentes lineales y conmutadas, moduladores, motores SDR/DSP, amplificadores operacionales y sintetizadores PLL y DDS.',
    ),
    sections: [
      {
        groups: ['E7A'],
        title: L(
          'Digital Logic Operations, Flip-Flops, and Multivibrators',
          'Operaciones lógicas digitales, flip-flops y multivibradores',
        ),
        body: [
          L(
            'In positive logic, a high voltage represents binary 1 and a low voltage represents 0. A truth table maps every possible input combination to its resulting output. Mastering three tested gate rules prevents quick-reading mistakes: an OR gate outputs 1 if any input is 1; a NAND gate outputs 0 only when all inputs are 1; and a two-input exclusive NOR (XNOR) gate outputs 0 when one and only one input is 1 (meaning it outputs 1 whenever both inputs match).',
            'En lógica positiva, el voltaje alto representa un 1 lógico y el voltaje bajo un 0. Una tabla de verdad enumera todas las combinaciones de entrada y sus salidas correspondientes. Tres reglas clave aparecen en el examen: una compuerta OR entrega 1 si alguna entrada es 1; una NAND entrega 0 solo cuando todas las entradas son 1; y una NOR exclusiva (XNOR) de dos entradas entrega 0 cuando una y solo una entrada es 1 (entrega 1 cuando ambas coinciden).',
          ),
          L(
            'Adding feedback creates timing and memory elements called multivibrators. A flip-flop is bistable—it latches stably in either 0 or 1 until triggered—and toggling on each clock edge lets one flip-flop divide a pulse train’s frequency by 2. Cascading N flip-flops divides by 2^N, so dividing by 16 (2^4) takes 4 flip-flops; a decade counter uses feedback to deliver 1 output pulse for every 10 input pulses. A monostable multivibrator (“one-shot”) flips temporarily to an alternate state for a fixed duration before returning, whereas an astable multivibrator has no stable state and continuously alternates between two states without any external clock.',
            'Al añadir realimentación surgen los multivibradores. Un flip-flop es biestable—permanece estable en 0 o en 1 hasta recibir disparo—y divide la frecuencia de un tren de pulsos por 2. Conectar N flip-flops en cascada divide por 2^N, de modo que dividir por 16 (2^4) exige 4 flip-flops; un contador de décadas entrega un pulso de salida por cada 10 pulsos de entrada. Un multivibrador monoestable cambia temporalmente al estado alterno durante un tiempo fijado, mientras que un astable alterna continuamente entre dos estados sin señal de reloj externa.',
          ),
        ],
        table: {
          title: L('Digital Gates & Multivibrators Summary', 'Resumen de compuertas y multivibradores'),
          headers: [
            L('Element', 'Elemento'),
            L('Core Behavior / Rule', 'Regla o comportamiento clave'),
            L('Exam Anchor', 'Dato de examen'),
          ],
          rows: [
            [
              L('OR gate', 'Compuerta OR'),
              L('Output = 1 if any input is 1', 'Salida = 1 si cualquier entrada es 1'),
              L('Only 0 when all inputs are 0', 'Solo da 0 si todas son 0'),
            ],
            [
              L('NAND gate', 'Compuerta NAND'),
              L('Output = 0 only if all inputs are 1', 'Salida = 0 solo si todas las entradas son 1'),
              L('Inverted AND (Fig. E6-3 #2)', 'AND invertida (Fig. E6-3 #2)'),
            ],
            [
              L('2-input XNOR', 'XNOR de 2 entradas'),
              L('Output = 0 if exactly one input is 1', 'Salida = 0 si exactamente una entrada es 1'),
              L('Equality detector (1 when A = B)', 'Detector de igualdad (1 si A = B)'),
            ],
            [
              L('Flip-flop (Bistable)', 'Flip-flop (Biestable)'),
              L('Two stable states; divides frequency by 2', 'Dos estados estables; divide frecuencia por 2'),
              L('4 flip-flops divide by 2⁴ = 16', '4 flip-flops dividen por 2⁴ = 16'),
            ],
            [
              L('Decade counter', 'Contador de décadas'),
              L('1 output pulse per 10 input pulses', '1 pulso de salida por cada 10 de entrada'),
              L('Divide-by-10 frequency scaler', 'Divisor de frecuencia por 10'),
            ],
            [
              L('Monostable / Astable', 'Monoestable / Astable'),
              L('Mono: timed temporary pulse; Astable: free-running', 'Mono: pulso temporal; Astable: oscilador continuo'),
              L('Astable needs no external clock', 'El astable no requiere reloj externo'),
            ],
          ],
        },
      },
      {
        groups: ['E7B'],
        title: L(
          'Amplifier Classes, Circuit Topologies, and Stability',
          'Clases de amplificadores, topologías y estabilidad',
        ),
        body: [
          L(
            'An amplifier’s operating class defines how much of the input cycle its active device conducts, trading linearity against efficiency. A Class A common-emitter amplifier biases its operating point roughly halfway between saturation and cutoff so it conducts across the full 360° with minimal distortion. In a push-pull Class AB stage, each transistor or tube conducts for more than 180° but less than 360°, eliminating crossover distortion while staying linear enough for SSB. Never amplify SSB phone with a Class C stage (which conducts for less than 180°): clipping the voice envelope causes severe signal distortion and excessive bandwidth (splatter).',
            'La clase de un amplificador define durante qué fracción del ciclo conduce el elemento activo, equilibrando linealidad y eficiencia. Un amplificador emisor común Clase A fija su punto de operación aproximadamente a mitad de camino entre saturación y corte, conduciendo los 360° con baja distorsión. En un amplificador push-pull Clase AB, cada elemento conduce más de 180° y menos de 360°, siendo lineal para SSB. Usar Clase C para amplificar fonía SSB produce grave distorsión de la señal y un ancho de banda excesivo.',
          ),
          L(
            'Class D (and related switching) amplifiers achieve dramatic efficiency because the active device spends nearly all its time fully saturated (minimum voltage drop) or completely cut off (zero current), minimizing internal heat dissipation. Because switching produces square-like waveforms rich in harmonics, every RF switching amplifier requires an output filter to strip harmonic content before the antenna. Among single-device topologies, an emitter follower (common collector) delivers in-phase input and output signals with high input impedance, while a grounded-grid vacuum-tube amplifier is noted for its low input impedance. To stop unwanted self-oscillation in an RF power amplifier, install parasitic suppressors and/or neutralize the stage.',
            'Un amplificador Clase D utiliza conmutación para lograr altísima eficiencia porque el dispositivo permanece casi todo el tiempo en saturación o en corte, disipando muy poco calor; por ello todo amplificador RF conmutado exige un filtro de salida que elimine los armónicos. Entre configuraciones básicas, el seguidor de emisor (colector común) mantiene las señales de entrada y salida en fase, mientras que el amplificador de rejilla a tierra se caracteriza por su baja impedancia de entrada. Para evitar oscilaciones indeseadas en un amplificador de potencia RF se instalan supresores de parásitas y/o se neutraliza la etapa.',
          ),
        ],
        table: {
          title: L('Amplifier Classes Comparison', 'Comparación de clases de amplificadores'),
          headers: [
            L('Class', 'Clase'),
            L('Conduction / Mode', 'Conducción / Modo'),
            L('Efficiency & Linearity', 'Eficiencia y linealidad'),
            L('Typical Amateur Use', 'Uso típico en radioafición'),
          ],
          rows: [
            [
              L('Class A', 'Clase A'),
              L('360°; biased halfway between saturation & cutoff', '360°; polarizado a mitad entre saturación y corte'),
              L('Lowest efficiency; highest linearity', 'Menor eficiencia; máxima linealidad'),
              L('Small-signal RF/AF preamps & drivers', 'Preamplificadores y excitadores de señal débil'),
            ],
            [
              L('Class AB', 'Clase AB'),
              L('> 180° and < 360° per push-pull element', '> 180° y < 360° por elemento en push-pull'),
              L('Moderate-high efficiency; linear', 'Eficiencia media-alta; lineal'),
              L('SSB & AM linear power amplifiers', 'Amplificadores lineales de SSB y AM'),
            ],
            [
              L('Class B', 'Clase B'),
              L('180° per push-pull element (cutoff bias)', '180° por elemento en push-pull (al corte)'),
              L('Higher efficiency; linear in push-pull', 'Alta eficiencia; lineal en push-pull'),
              L('Grounded-grid linear HF PAs & push-pull audio', 'Lineales HF de rejilla a tierra y audio push-pull'),
            ],
            [
              L('Class C', 'Clase C'),
              L('< 180° (biased well past cutoff)', '< 180° (polarizado más allá del corte)'),
              L('High efficiency; nonlinear (distorts SSB)', 'Alta eficiencia; no lineal (distorsiona SSB)'),
              L('CW and FM constant-envelope RF PAs', 'Etapas RF de envolvente constante (CW, FM)'),
            ],
            [
              L('Class D / E', 'Clase D / E'),
              L('Switching: saturation or cutoff most of time', 'Conmutación: en saturación o corte casi siempre'),
              L('Highest efficiency; needs harmonic filter', 'Máxima eficiencia; exige filtro de armónicos'),
              L('High-efficiency audio & RF switching PAs', 'Amplificadores conmutados de audio y RF'),
            ],
          ],
        },
        figure: {
          id: 'E7-1',
          caption: L(
            'Figure E7-1 — Official NCVEC common-emitter NPN transistor amplifier with voltage-divider bias and emitter self-bias.',
            'Figura E7-1 — Amplificador NPN en emisor común oficial del NCVEC con polarización por divisor de voltaje y autopolarización de emisor.',
          ),
          callouts: [
            L(
              'Circuit topology — Common-emitter NPN BJT amplifier: input drives the base, output is taken from the collector, and the emitter is AC-grounded (tested in E7B12).',
              'Topología — Amplificador BJT NPN en emisor común: la entrada ataca la base, la salida se toma del colector y el emisor va a masa en AC (evaluado en E7B12).',
            ),
            L(
              'R1 & R2 — Voltage-divider bias network setting a stable DC base voltage independent of transistor β variations (tested in E7B10).',
              'R1 y R2 — Divisor de voltaje de polarización que fija un voltaje DC estable en la base (evaluado en E7B10).',
            ),
            L(
              'R3 — Emitter resistor providing DC self-bias (thermal stabilization via negative DC feedback) (tested in E7B11).',
              'R3 — Resistencia de emisor que provee autopolarización DC (estabilización térmica) (evaluado en E7B11).',
            ),
            L(
              'C1 & C2 — Input and output AC coupling capacitors blocking DC bias from upstream and downstream stages.',
              'C1 y C2 — Capacitores de acoplamiento AC que bloquean el voltaje DC hacia las etapas vecinas.',
            ),
            L(
              'C3 — Emitter bypass capacitor shunting AC around R3 to ground so AC gain stays high.',
              'C3 — Capacitor de desacoplo de emisor que deriva la señal AC a masa manteniendo alta la ganancia.',
            ),
            L(
              'Collector resistor (top right) — Converts collector current swings into amplified output voltage.',
              'Resistencia de colector (arriba a la derecha) — Convierte las variaciones de corriente de colector en voltaje de salida.',
            ),
          ],
        },
      },
      {
        groups: ['E7C'],
        title: L(
          'RF Filters and Impedance-Matching Networks',
          'Filtros de RF y redes de adaptación de impedancia',
        ),
        body: [
          L(
            'An impedance-matching network turns a complex load into a pure target resistance by doing two simultaneous jobs: cancelling the reactive part of the impedance and transforming the resistive part to the desired value. A classic low-pass Pi-network places one shunt capacitor from input to ground, a second shunt capacitor from output to ground, and a series inductor between input and output. Adding an extra series inductor at the output creates a Pi-L network, prized in tube linear amplifiers for greater harmonic suppression. Reversing the roles in a T-network—two series capacitors with a shunt inductor to ground—produces a high-pass response.',
            'Una red de adaptación convierte una impedancia compleja en resistiva pura cancelando la parte reactiva y transformando la parte resistiva al valor deseado. Una red Pi pasabajos conecta un capacitor de entrada a masa, otro de salida a masa y un inductor en serie entre entrada y salida. Agregar un inductor adicional en serie a la salida forma una red Pi-L que brinda mayor supresión de armónicos. Por el contrario, una red T con capacitores en serie y un inductor en derivación a masa tiene respuesta pasaaltos.',
          ),
          L(
            'Filter families trade passband flatness against steepness of cutoff, quantified by shape factor—the ratio of stopband width to passband width that measures a filter’s ability to reject signals in adjacent channels. A Chebyshev filter achieves a sharp cutoff at the cost of ripple in the passband, whereas an elliptical (Cauer) filter produces an even steeper cutoff accompanied by one or more deep notches in the stopband. Physically, receiver IF selectivity for low-level signals relies on crystal lattice filters built from quartz crystals; VHF/UHF transceivers frequently use compact helical filters as bandpass or notch stages; and high-power 2-meter repeater duplexers require massive, ultra-high-Q cavity filters.',
            'Las familias de filtros intercambian planicidad en la banda pasante por rapidez de corte, medida mediante el factor de forma, que indica la capacidad de rechazar canales adyacentes. Un filtro Chebyshev ofrece un corte pronunciado con rizado en la banda pasante; un filtro elíptico alcanza un corte extremadamente abrupto con una o más muescas (notches) en la banda de rechazo. En la práctica, un filtro de celosía de cristal usa cristales de cuarzo para señales de bajo nivel; los transceptores VHF/UHF emplean filtros helicoidales como pasabanda o muesca; y un duplexor de repetidor de 2 metros utiliza filtros de cavidad de Q altísimo.',
          ),
        ],
        table: {
          title: L('RF Filters & Matching Networks Reference', 'Referencia de filtros RF y redes de adaptación'),
          headers: [
            L('Network / Filter', 'Red o filtro'),
            L('Topology / Signature', 'Topología o rasgo distintivo'),
            L('Primary Benefit / Role', 'Ventaja o función principal'),
          ],
          rows: [
            [
              L('Low-pass Pi-network', 'Red Pi pasabajos'),
              L('Shunt C (in) — Series L — Shunt C (out)', 'C derivación (ent.) — L serie — C derivación (sal.)'),
              L('Matches PA to load & attenuates harmonics', 'Adapta PA a la carga y atenúa armónicos'),
            ],
            [
              L('Pi-L network', 'Red Pi-L'),
              L('Pi-network + additional output series L', 'Red Pi + inductor serie adicional en salida'),
              L('Greater harmonic suppression', 'Mayor supresión de armónicos'),
            ],
            [
              L('High-pass T-network', 'Red T pasaaltos'),
              L('Series C — Shunt L — Series C', 'C serie — L derivación — C serie'),
              L('Passes high frequencies, blocks low ones', 'Pasa altas frecuencias y bloquea bajas'),
            ],
            [
              L('Chebyshev', 'Chebyshev'),
              L('Passband ripple + sharp cutoff', 'Rizado en banda pasante + corte agudo'),
              L('Steeper transition than Butterworth', 'Transición más aguda que Butterworth'),
            ],
            [
              L('Elliptical (Cauer)', 'Elíptico (Cauer)'),
              L('Extremely sharp cutoff + stopband notches', 'Corte muy abrupto + muescas en banda rechazada'),
              L('Maximum adjacent-channel rejection', 'Máximo rechazo a frecuencias vecinas'),
            ],
            [
              L('Crystal lattice / Helical / Cavity', 'Cristal / Helicoidal / Cavidad'),
              L('Quartz (IF) / Shielded coil (VHF-UHF) / Resonant chamber (2 m)', 'Cuarzo (FI) / Bobina blindada (VHF-UHF) / Cavidad (2 m)'),
              L('Low-level IF / VHF-UHF front-end / Repeater duplexer', 'FI bajo nivel / Frontal VHF-UHF / Duplexor de repetidor'),
            ],
          ],
        },
      },
      {
        groups: ['E7D'],
        title: L(
          'Power Supplies, Voltage Regulators, and Battery Runtime',
          'Fuentes de alimentación, reguladores de voltaje y baterías',
        ),
        body: [
          L(
            'A linear electronic voltage regulator holds its output steady by continuously varying the conduction of a control element (such as a pass transistor) against a stable voltage reference—typically a Zener diode. Common three-terminal regulator ICs are series regulators; by contrast, a shunt regulator regulates by drawing variable current in parallel to load the unregulated source. Every linear regulator requires a minimum input-to-output voltage margin called its dropout voltage, and a series linear regulator dissipates heat equal to the voltage difference times output current: P_diss = (V_in − V_out) × I_out.',
            'Un regulador lineal de voltaje mantiene constante la salida variando continuamente la conducción de un elemento de control frente a una referencia estable, normalmente un diodo Zener. Los reguladores integrados de tres terminales son reguladores serie; en cambio, un regulador en derivación (shunt) opera cargando la fuente no regulada. Todo regulador lineal requiere una diferencia mínima entrada-salida llamada voltaje de caída (dropout), y la potencia disipada en un regulador lineal serie es (V_ent − V_sal) × I_sal.',
          ),
          L(
            'A switchmode voltage regulator instead varies the duty cycle of high-frequency pulses fed into an LC output filter. Because its high-frequency inverter design uses far smaller transformers and filter parts for the same power rating, a switching supply is lighter and less expensive than an equivalent linear supply. In high-voltage linear supplies, connecting equal-value resistors across series-wired filter capacitors accomplishes three goals at once: equalizing voltage across each capacitor, discharging stored energy after turn-off, and providing a minimum load; a step-start circuit adds temporary series resistance at power-on so filter capacitors charge gradually without blowing fuses or rectifier diodes. For off-grid stations, an inverter converts a solar panel’s DC output into AC, and battery operating time equals capacity in amp-hours divided by average current draw (t = Ah ÷ I_avg).',
            'Un regulador conmutado varía el ciclo de trabajo de pulsos enviados a un filtro; gracias a su inversor de alta frecuencia utiliza transformadores y filtros mucho más pequeños, logrando fuentes más livianas y económicas. En fuentes de alto voltaje, colocar resistencias de igual valor en paralelo con capacitores conectados en serie iguala el voltaje entre ellos, los descarga al apagar y provee una carga mínima; un circuito de arranque escalonado (step-start) permite que los capacitores se carguen gradualmente. En sistemas solares, el inversor convierte DC en AC, y el tiempo operativo de una batería se calcula dividiendo su capacidad en amperios-hora entre la corriente promedio.',
          ),
        ],
        figure: {
          id: 'E7-2',
          caption: L(
            'Figure E7-2 — Official NCVEC series linear voltage regulator stepping +25 V unregulated DC down to +12 V regulated DC.',
            'Figura E7-2 — Regulador lineal de voltaje en serie oficial del NCVEC que regula de +25 V sin regular a +12 V regulados.',
          ),
          callouts: [
            L(
              'Circuit type — Series linear voltage regulator dropping +25 V input to +12 V output (tested in E7D08).',
              'Tipo de circuito — Regulador lineal de voltaje en serie que reduce +25 V de entrada a +12 V regulados (evaluado en E7D08).',
            ),
            L(
              'Q1 — Series-pass NPN transistor controlling current to keep the +12 V output voltage constant (tested in E7D06).',
              'Q1 — Transistor de paso en serie que controla la corriente para mantener constante el voltaje de salida (evaluado en E7D06).',
            ),
            L(
              'D1 — Reverse-biased Zener diode establishing the stable reference voltage at Q1’s base.',
              'D1 — Diodo Zener polarizado en inversa que fija el voltaje de referencia estable en la base de Q1.',
            ),
            L(
              'C2 (4000 µF) — Bypasses rectifier output ripple around D1 so Q1’s base reference stays quiet and rock-steady (tested in E7D07).',
              'C2 (4000 µF) — Deriva el rizado de la salida del rectificador alrededor de D1 para estabilizar la referencia (evaluado en E7D07).',
            ),
            L(
              'C1 (4000 µF) & R1 — Main input filter capacitor smoothing raw rectifier DC, and bias resistor feeding D1 and Q1’s base.',
              'C1 (4000 µF) y R1 — Capacitor principal de filtrado de entrada y resistencia de polarización para D1 y la base de Q1.',
            ),
            L(
              'C3 (0.01 µF) & R2 — High-frequency output bypass capacitor and minimum-load bleeder resistor on the +12 V rail.',
              'C3 (0.01 µF) y R2 — Capacitor de desacoplo de alta frecuencia y resistencia de carga mínima/descarga en la salida de +12 V.',
            ),
          ],
        },
      },
      {
        groups: ['E7E'],
        title: L(
          'Modulators, Mixers, and Detectors',
          'Moduladores, mezcladores y detectores',
        ),
        body: [
          L(
            'Before modulation places information onto an RF carrier, the message occupies its baseband—the original frequency range of voice or data. To build a single-sideband (SSB) phone signal, a balanced modulator mixes audio with a carrier while suppressing the carrier itself, and a narrow filter then removes the unwanted sideband. To generate FM or PM directly, a reactance modulator varies a capacitance (typically a varactor) across a local oscillator tuned circuit so audio shifts frequency or phase. FM voice transmitters add a pre-emphasis network that boosts higher audio frequencies to improve signal-to-noise ratio, and FM receivers apply matching de-emphasis for compatibility with phase-modulated transmitters (which naturally boost highs at 6 dB/octave).',
            'Antes de modular una portadora de RF, la señal de mensaje ocupa su banda base (baseband). Para generar fonía SSB se emplea un modulador balanceado seguido de un filtro que suprime la banda lateral no deseada. Para generar FM o PM se usa un modulador de reactancia que varía una capacitancia sobre un oscilador local. Los transmisores de fonía FM añaden una red de preénfasis que realza los agudos de audio, mientras los receptores aplican deénfasis para mantener compatibilidad con transmisores de modulación de fase (PM).',
          ),
          L(
            'Frequency conversion relies on a mixer, whose principal output products are the two input frequencies together with their sum and difference frequencies (f₁, f₂, f₁ + f₂, and |f₁ − f₂|). Overdriving a mixer with excessively strong input signals pushes it beyond its intended nonlinear range and generates unwanted spurious mixer products. At the end of the receiver chain, demodulation matches the emission mode: a diode envelope detector recovers AM by rectifying and filtering the RF envelope, a frequency discriminator detects FM, and a product detector mixes an SSB signal with a beat-frequency oscillator (BFO) to restore intelligible audio.',
            'La conversión de frecuencia usa un mezclador, en cuya salida aparecen principalmente las dos frecuencias de entrada junto con su suma y su diferencia (f₁, f₂, f₁ + f₂ y |f₁ − f₂|). Si los niveles de entrada al mezclador son demasiado altos se generan productos espurios indeseados. Para demodular, cada modo requiere su detector: el detector de envolvente a diodo recupera AM rectificando y filtrando la RF, el discriminador de frecuencia detecta FM y el detector de producto demodula señales SSB.',
          ),
        ],
        table: {
          title: L('Modulation, Mixing & Demodulation Stages', 'Etapas de modulación, mezcla y demodulación'),
          headers: [
            L('Circuit Block', 'Bloque de circuito'),
            L('Operating Principle', 'Principio de funcionamiento'),
            L('Mode / Function', 'Modo o función'),
          ],
          rows: [
            [
              L('Balanced modulator + filter', 'Modulador balanceado + filtro'),
              L('Suppresses carrier, filters one sideband', 'Suprime portadora y filtra una banda lateral'),
              L('SSB generation', 'Generación de SSB'),
            ],
            [
              L('Reactance modulator', 'Modulador de reactancia'),
              L('Audio varies LO capacitance (varactor)', 'El audio varía una capacitancia en el OL'),
              L('Direct FM or PM generation', 'Generación de FM o PM'),
            ],
            [
              L('Mixer', 'Mezclador'),
              L('Outputs f₁, f₂, f₁ + f₂, |f₁ − f₂|', 'Entrega f₁, f₂, f₁ + f₂ y |f₁ − f₂|'),
              L('Frequency translation (overdrive → spurs)', 'Conversión de frecuencia (sobrecarga → espurios)'),
            ],
            [
              L('Diode envelope detector', 'Detector de envolvente a diodo'),
              L('Rectification and low-pass filtering of RF', 'Rectificación y filtrado de la señal RF'),
              L('AM demodulation', 'Demodulación de AM'),
            ],
            [
              L('Frequency discriminator', 'Discriminador de frecuencia'),
              L('Converts frequency deviation to voltage', 'Convierte desviación de frecuencia en voltaje'),
              L('FM detection', 'Detección de FM'),
            ],
            [
              L('Product detector', 'Detector de producto'),
              L('Mixes IF signal with local BFO carrier', 'Mezcla la FI con un BFO local'),
              L('SSB / CW demodulation', 'Demodulación de SSB y CW'),
            ],
          ],
        },
      },
      {
        groups: ['E7F'],
        title: L(
          'Software-Defined Radio (SDR) and Digital Signal Processing (DSP)',
          'Radio definida por software (SDR) y procesamiento digital de señales (DSP)',
        ),
        body: [
          L(
            'A direct-sampling software-defined radio (SDR) routes incoming RF straight into a high-speed analog-to-digital converter (ADC) without first mixing it with a local oscillator. By the Nyquist sampling theorem, accurately reproducing an analog signal requires sampling at least twice the highest frequency component; consequently, the ADC’s sample rate determines a direct-sampling SDR’s maximum receive bandwidth. In the absence of atmospheric or thermal noise, the receiver’s minimum detectable signal level is set by the ADC’s reference voltage and sample width in bits. Each extra bit doubles resolution: sampling a 1 V range with 1 mV resolution demands 1,000 distinct steps, and since 2⁹ = 512 is too small while 2¹⁰ = 1,024 ≥ 1,000, the minimum word width is 10 bits.',
            'Una radio definida por software (SDR) de muestreo directo digitaliza la RF entrante directamente con un ADC sin mezclarla antes con un oscilador local. Para reproducir fielmente una señal analógica debe muestrearse al menos al doble de su componente de mayor frecuencia (criterio de Nyquist), por lo que la frecuencia de muestreo del ADC define el ancho de banda máximo de recepción. Sin ruido térmico ni atmosférico, el nivel mínimo detectable queda fijado por el voltaje de referencia y el ancho de muestra en bits. Por ejemplo, muestrear 1 V con resolución de 1 mV exige 1,000 niveles: como 2⁹ = 512 no alcanza y 2¹⁰ = 1,024 sí, se requieren al menos 10 bits.',
          ),
          L(
            'Once digitized, math replaces bulky analog hardware. A Fast Fourier Transform (FFT) converts time-domain samples into the frequency domain for spectrum scopes and filtering. Decimation reduces the effective sample rate by discarding samples, but requires an anti-aliasing filter beforehand to remove high-frequency components that would otherwise fold down and reappear as false lower-frequency signals. Inside DSP filters, taps provide incremental signal delays, and adding more taps yields a sharper filter cutoff. Finite Impulse Response (FIR) filters are prized because they can delay all frequency components equally (linear phase). For voice operations, an adaptive audio filter tracks and removes steady noise from received SSB, while DSP transmits SSB by combining I/Q signals in a quadrature (90°) phase relationship using a Hilbert-transform filter.',
            'Una vez digitalizada la señal, la matemática reemplaza al hardware analógico. La Transformada Rápida de Fourier (FFT) convierte señales del dominio del tiempo al dominio de la frecuencia. La decimación reduce la frecuencia de muestreo efectiva eliminando muestras, pero exige un filtro antialiasing previo para suprimir componentes de alta frecuencia que de otro modo reaparecerían como frecuencias bajas falsas. En filtros DSP, las derivaciones (taps) aportan retardos incrementales y más taps crean un corte más abrupto; los filtros de Respuesta al Impulso Finita (FIR) pueden retardar por igual todas las frecuencias. En SSB, un filtro adaptativo elimina ruido en recepción, mientras un filtro de transformada de Hilbert combina señales en cuadratura para generar SSB.',
          ),
        ],
      },
      {
        groups: ['E7G'],
        title: L(
          'Operational Amplifiers and Active Audio Filters',
          'Amplificadores operacionales y filtros activos de audio',
        ),
        body: [
          L(
            'An operational amplifier (op-amp) is a high-gain, direct-coupled differential amplifier featuring very high input impedance and very low output impedance. An ideal op-amp’s open-loop gain would never vary with frequency, but real op-amps roll off internally; their gain-bandwidth product specifies the frequency at which open-loop gain drops to unity (1). Real devices also exhibit a tiny input offset voltage—the small differential input voltage needed to bring the open-loop output voltage to exactly zero. When building active op-amp audio filters, restricting both stage gain and Q prevents unwanted ringing and audio instability.',
            'Un amplificador operacional (op-amp) es un amplificador diferencial de alta ganancia acoplado directamente, con impedancia de entrada muy alta e impedancia de salida muy baja. Aunque en un op-amp ideal la ganancia no variaría con la frecuencia, en uno real el producto ganancia-ancho de banda indica la frecuencia donde la ganancia en lazo abierto cae a uno. El voltaje de desplazamiento (offset) de entrada es el voltaje diferencial necesario para llevar la salida en lazo abierto a cero. En filtros activos de audio con op-amp, restringir tanto la ganancia como el factor Q evita oscilaciones (ringing) e inestabilidad.',
          ),
          L(
            'Negative feedback trades huge open-loop gain for precision closed-loop behavior set solely by two resistors. In the inverting amplifier of Figure E7-3, voltage gain is A_v = −R_F ÷ R1 (the minus sign reflects 180° phase inversion, and absolute gain is |A_v| = R_F ÷ R1). Practice the exact Extra-pool arithmetic: R1 = 10 Ω and R_F = 470 Ω yields |A_v| = 470 ÷ 10 = 47; R1 = 1,000 Ω, R_F = 10,000 Ω, and V_in = +0.23 V DC yields V_out = −10 × 0.23 = −2.3 V; R1 = 1,800 Ω and R_F = 68 kΩ gives 68,000 ÷ 1,800 ≈ 38; and R1 = 3,300 Ω with R_F = 47 kΩ gives 47,000 ÷ 3,300 ≈ 14. Placing a capacitor in parallel across R_F shunts high-frequency feedback, cutting gain as frequency rises and turning Figure E7-3 into a low-pass filter.',
            'La realimentación negativa convierte la enorme ganancia abierta en una ganancia precisa fijada por dos resistencias. En el amplificador inversor de la Figura E7-3, la ganancia es A_v = −R_F ÷ R1 (el signo menos indica inversión de 180° y la ganancia absoluta es |A_v| = R_F ÷ R1). Revisa los cálculos típicos del examen: con R1 = 10 Ω y R_F = 470 Ω la ganancia es 47; con R1 = 1,000 Ω, R_F = 10,000 Ω y 0.23 V DC a la entrada, la salida es −2.3 V; con 1,800 Ω y 68 kΩ la ganancia absoluta es 38; con 3,300 Ω y 47 kΩ es 14. Si se añade un capacitor en paralelo con R_F, la ganancia cae al subir la frecuencia y el circuito actúa como filtro pasabajos.',
          ),
        ],
        figure: {
          id: 'E7-3',
          caption: L(
            'Figure E7-3 — Official NCVEC inverting operational amplifier: closed-loop gain A_v = −R_F ÷ R1.',
            'Figura E7-3 — Amplificador operacional inversor oficial del NCVEC: ganancia en lazo cerrado A_v = −R_F ÷ R1.',
          ),
          callouts: [
            L(
              'R1 — Input resistor feeding the inverting (−) input terminal; sets input impedance and gain denominator.',
              'R1 — Resistencia de entrada hacia el terminal inversor (−); fija la impedancia de entrada y el denominador de la ganancia.',
            ),
            L(
              'R_F — Negative-feedback resistor from output to the inverting (−) node; adding a capacitor across R_F creates a low-pass filter (tested in E7G02).',
              'R_F — Resistencia de realimentación negativa desde la salida al nodo inversor (−); un capacitor en paralelo con R_F forma un filtro pasabajos (evaluado en E7G02).',
            ),
            L(
              'Non-inverting (+) terminal — Tied directly to ground, holding the (−) junction at a virtual ground.',
              'Terminal no inversor (+) — Conectado a masa, manteniendo el nodo (−) como tierra virtual.',
            ),
            L(
              'Gain formula — A_v = −R_F ÷ R1: yields 47 (470/10), −2.3 V out (−10 × 0.23 V), 38 (68k/1.8k), and 14 (47k/3.3k) (tested in E7G07, E7G09–E7G11).',
              'Fórmula de ganancia — A_v = −R_F ÷ R1: da 47 (470/10), −2.3 V de salida (−10 × 0.23 V), 38 (68k/1.8k) y 14 (47k/3.3k) (evaluado en E7G07 y E7G09–E7G11).',
            ),
          ],
        },
      },
      {
        groups: ['E7H'],
        title: L(
          'Oscillators, Phase-Locked Loops, and Direct Digital Synthesizers',
          'Osciladores, lazos de fase cerrada (PLL) y sintetizadores digitales directos (DDS)',
        ),
        body: [
          L(
            'Three classic RF oscillators dominate amateur circuits: Colpitts (positive feedback via a capacitive voltage divider), Hartley (positive feedback via a tapped inductor), and Pierce (positive feedback through a quartz crystal). To keep a crystal oscillator right on the manufacturer’s stamped frequency, you must provide its specified parallel load capacitance. Thermal frequency drift is minimized with zero-temperature-coefficient NP0 (C0G) capacitors, while microphonics—frequency shifts caused by mechanical vibration—are curbed by mechanically isolating the oscillator assembly from its enclosure.',
            'Tres osciladores clásicos dominan los circuitos de radioafición: Colpitts (realimentación positiva mediante divisor capacitivo), Hartley (inductor con derivación) y Pierce (realimentación positiva a través de un cristal de cuarzo). Para que un cristal oscile en la frecuencia especificada por el fabricante debe recibir la capacitancia paralela especificada. La deriva térmica se reduce con capacitores NP0, mientras que los efectos microfónicos—cambios de frecuencia por vibración mecánica—se atenúan aislando mecánicamente el oscilador de su gabinete.',
          ),
          L(
            'Modern rigs generate rock-solid frequencies with synthesizers. A phase-locked loop (PLL) is an electronic servo loop pairing a phase detector, low-pass filter, voltage-controlled oscillator (VCO), and stable reference oscillator; it serves both for frequency synthesis and for FM demodulation. A direct digital synthesizer (DDS) builds waveforms numerically using a phase accumulator, a lookup table storing waveform amplitude values, a digital-to-analog converter (DAC), and a low-pass anti-alias filter; its primary spectral impurities are spurious signals at discrete frequencies. For demanding microwave work, ultra-stable oscillators rely on GPS signal references, rubidium-stabilized references, or temperature-controlled high-Q dielectric resonators.',
            'Los equipos modernos emplean sintetizadores de alta precisión. Un lazo de fase cerrada (PLL) es un servomecanismo electrónico compuesto por detector de fase, filtro pasabajos, oscilador controlado por voltaje (VCO) y oscilador de referencia estable, útil tanto para síntesis de frecuencia como para demodulación de FM. Un sintetizador digital directo (DDS) usa un acumulador de fase, una tabla de consulta con valores de amplitud de la onda deseada, un DAC y un filtro pasabajos antialiasing; sus impurezas espectrales principales son señales espurias en frecuencias discretas. En microondas se logra estabilidad extrema mediante referencia GPS, oscilador de rubidio o resonador dieléctrico de alto Q con control térmico.',
          ),
        ],
        table: {
          title: L('Oscillators & Synthesizers Quick Reference', 'Referencia rápida de osciladores y sintetizadores'),
          headers: [
            L('Circuit Type', 'Tipo de circuito'),
            L('Key Building Blocks / Feedback', 'Bloques clave o realimentación'),
            L('Exam Takeaway', 'Clave para el examen'),
          ],
          rows: [
            [
              L('Colpitts / Hartley / Pierce', 'Colpitts / Hartley / Pierce'),
              L('Capacitive divider / Tapped L / Quartz crystal', 'Divisor capacitivo / Bobina con toma / Cristal'),
              L('Three common RF oscillators', 'Los tres osciladores comunes'),
            ],
            [
              L('Crystal stability', 'Estabilidad de cristal'),
              L('Specified parallel C + NP0 caps + mech. isolation', 'C paralela especificada + caps NP0 + aislamiento mec.'),
              L('Hits spec freq; cuts thermal drift & microphonics', 'Frecuencia exacta; menos deriva y microfonía'),
            ],
            [
              L('PLL', 'PLL'),
              L('Phase detector + LPF + VCO + stable reference', 'Detector de fase + LPF + VCO + referencia estable'),
              L('Frequency synthesis & FM demodulation', 'Síntesis de frecuencia y demodulación FM'),
            ],
            [
              L('DDS', 'DDS'),
              L('Phase accumulator + amplitude LUT + DAC + LPF', 'Acumulador fase + tabla amplitud + DAC + LPF'),
              L('Major impurity: discrete spurious signals', 'Impureza principal: espurios en frecuencias discretas'),
            ],
            [
              L('Microwave reference', 'Referencia de microondas'),
              L('GPS, rubidium, or temp-controlled high-Q dielectric', 'GPS, rubidio o resonador dieléctrico controlado'),
              L('All three stabilize microwave rigs', 'Las tres técnicas estabilizan microondas'),
            ],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('Flip-Flop Frequency Division', 'División con flip-flops'),
        text: L(
          'One bistable flip-flop divides by 2; N cascaded divide by 2^N (4 flip-flops ÷ 16); a decade counter outputs 1 pulse per 10 inputs.',
          'Un flip-flop biestable divide por 2; N en cascada dividen por 2^N (4 flip-flops ÷ 16); un contador de décadas da 1 pulso cada 10.',
        ),
      },
      {
        label: L('Class AB vs C vs D', 'Clases AB, C y D'),
        text: L(
          'Push-pull Class AB conducts > 180° and < 360°; Class C distorts SSB and widens bandwidth; Class D switching spends time in saturation/cutoff and needs an output harmonic filter.',
          'Clase AB push-pull conduce > 180° y < 360°; Clase C distorsiona SSB; Clase D conmuta entre saturación y corte y requiere filtro de armónicos.',
        ),
      },
      {
        label: L('Linear vs Switching Power', 'Fuentes lineales vs conmutadas'),
        text: L(
          'Linear dissipation = (V_in − V_out) × I_out; Figure E7-2 Q1 controls current while C2 bypasses ripple around Zener D1; switchers vary duty cycle at high frequency for smaller parts.',
          'Disipación lineal = (V_ent − V_sal) × I_sal; en Fig. E7-2 Q1 regula la corriente y C2 deriva el rizado alrededor de D1; las conmutadas varían el ciclo de trabajo en alta frecuencia.',
        ),
      },
      {
        label: L('SDR & DSP Core Rules', 'Reglas clave de SDR y DSP'),
        text: L(
          'Nyquist ≥ 2× f_max; 1 V / 1 mV needs 10 bits; FFT moves time → frequency; decimators need anti-aliasing filters; FIR gives uniform delay; more taps = sharper filter; Hilbert + quadrature makes SSB.',
          'Nyquist ≥ 2× f_máx; 1 V / 1 mV exige 10 bits; FFT pasa de tiempo a frecuencia; la decimación exige antialiasing; FIR da retardo uniforme; más taps = corte más agudo; Hilbert + cuadratura genera SSB.',
        ),
      },
      {
        label: L('Inverting Op-Amp Math', 'Cálculo del op-amp inversor'),
        text: L(
          'Figure E7-3 gain A_v = −R_F ÷ R1 (Watch the minus sign on DC output questions like −2.3 V!). A capacitor across R_F makes a low-pass filter.',
          'En Fig. E7-3, A_v = −R_F ÷ R1 (atención al signo negativo en salida DC como −2.3 V). Un capacitor en paralelo con R_F crea un pasabajos.',
        ),
      },
      {
        label: L('PLL vs DDS Architecture', 'Arquitectura PLL vs DDS'),
        text: L(
          'PLL = phase detector + LPF + VCO + reference (synthesis & FM demod). DDS = phase accumulator + amplitude lookup table + DAC + LPF (discrete spurious outputs).',
          'PLL = detector de fase + LPF + VCO + referencia (síntesis y demodulación FM). DDS = acumulador + tabla de amplitud + DAC + LPF (espurios discretos).',
        ),
      },
    ],
    watchOut: L(
      'Watch three high-frequency E7 pitfalls: (1) On Figure E7-3, E7G09 gives +0.23 V DC input and asks for output voltage—remember the inverting minus sign (−2.3 V, not +2.3 V!), whereas E7G10/E7G11 ask for absolute voltage gain (positive); (2) on Figure E7-1, R1/R2 are voltage-divider bias while R3 is self-bias—do not swap them; and (3) do not confuse Chebyshev (passband ripple) with Elliptical (sharpest cutoff plus stopband notches).',
      'Atento a tres trampas frecuentes en E7: (1) en la Figura E7-3, E7G09 aplica +0.23 V DC y pide el voltaje de salida—no olvides el signo negativo (−2.3 V, no +2.3 V), mientras E7G10/E7G11 piden ganancia absoluta positiva; (2) en la Figura E7-1, R1/R2 forman la polarización por divisor de voltaje y R3 da autopolarización—no los intercambies; y (3) no confundas Chebyshev (rizado en banda pasante) con elíptico (corte extremo y muescas en banda rechazada).',
    ),
    callout: L(
      'Every circuit block follows one guiding principle: bias sets linearity, feedback sets gain and stability, and sampling math governs digital radio.',
      'Cada bloque sigue un principio rector: la polarización fija la linealidad, la realimentación fija ganancia y estabilidad, y el muestreo gobierna la radio digital.',
    ),
  },

  /* =========================================================================
     E8 — SIGNALS AND EMISSIONS
     ========================================================================= */
  {
    subelementId: 'E8',
    poolId: 'extra',
    minutes: 10,
    overview: L(
      'Clean, spectrum-efficient signals separate skilled Extra operators from splatter-prone stations. Here you will master Fourier waveform decomposition, true-RMS and SSB PEP-to-average power, FM modulation index and deviation ratio, digital symbol rates and bandwidth formulas, error correction, and spread-spectrum modulation.',
      'Las señales limpias y eficientes en espectro distinguen a los operadores Extra expertos. Aquí dominarás la descomposición de Fourier, mediciones true-RMS y relación PEP-promedio en SSB, índice de modulación y razón de desviación en FM, velocidad de símbolos y fórmulas de ancho de banda digital, corrección de errores y espectro ensanchado.',
    ),
    sections: [
      {
        groups: ['E8A'],
        title: L(
          'Fourier Analysis, True-RMS, PEP-to-Average Power, and ADCs',
          'Análisis de Fourier, true-RMS, potencia PEP a promedio y ADC',
        ),
        body: [
          L(
            'A signal can be viewed in the time domain—amplitude plotted at different instants—or in the frequency domain. Fourier analysis proves that any periodic non-sinusoidal waveform is a sum of sine waves; specifically, a square wave equals a fundamental sine wave plus its odd harmonics (3f, 5f, 7f…). When measuring AC voltage on complex or distorted waves, a true-RMS calculating meter is essential because it accurately computes RMS voltage for both sinusoidal and non-sinusoidal signals. For an unprocessed SSB phone transmission, speech characteristics alone set the approximate PEP-to-average power ratio to about 2.5 to 1.',
            'Una señal puede observarse en el dominio del tiempo—amplitud en distintos instantes—o en el de la frecuencia. El análisis de Fourier demuestra que una onda cuadrada está formada por una onda senoidal fundamental y sus armónicos impares. Al medir voltajes AC no senoidales, un multímetro de verdadero valor eficaz (true-RMS) ofrece la ventaja de medir correctamente tanto señales senoidales como no senoidales. En una señal de fonía SSB sin procesamiento, las características de la voz determinan una relación aproximada de potencia PEP a potencia promedio de 2.5 a 1.',
          ),
          L(
            'Analog-to-digital converters (ADCs) turn analog signals into binary integers: an 8-bit ADC encodes 2⁸ = 256 distinct input levels. Common architectures include successive approximation (precision general-purpose) and direct (flash) conversion, whose very high speed makes it ideal for digitizing high RF frequencies in software-defined radios. Adding dither—a small amount of random noise at the ADC input—breaks up correlated rounding errors and reduces quantization noise. ADC linearity quality is quantified by Total Harmonic Distortion (THD), and on the reverse path, a low-pass filter at a DAC’s output strips away spurious sampling artifacts.',
            'Los convertidores analógico-digitales (ADC) codifican voltajes en niveles binarios: un ADC de 8 bits representa 2⁸ = 256 niveles. Existen arquitecturas como aproximación sucesiva y conversión directa o flash, cuya altísima velocidad permite digitalizar altas frecuencias en SDR. El “dither” añade una pequeña cantidad de ruido en la entrada del ADC para reducir el ruido de cuantización. La calidad de un ADC se evalúa con la distorsión armónica total (THD), y a la salida de un DAC un filtro pasabajos elimina los artefactos espurios de muestreo.',
          ),
        ],
      },
      {
        groups: ['E8B'],
        title: L(
          'FM/PM Modulation Index, Deviation Ratio, and Multiplexing',
          'Índice de modulación FM/PM, razón de desviación y multiplexación',
        ),
        body: [
          L(
            'In frequency modulation, the modulation index (m) equals the ratio of carrier frequency deviation to the modulating signal frequency: m = Δf ÷ f_m. Thus a ±3,000 Hz deviation at a 1,000 Hz tone gives m = 3,000 ÷ 1,000 = 3, and ±6 kHz deviation at 2 kHz likewise gives m = 6 ÷ 2 = 3. In phase modulation (PM), notice that modulation index does not depend on the RF carrier frequency. Deviation ratio is a special case of modulation index calculated at the system extremes—maximum carrier frequency deviation divided by the highest audio modulating frequency: ±5 kHz ÷ 3 kHz = 1.67, and ±7.5 kHz ÷ 3.5 kHz = 2.14.',
            'En FM, el índice de modulación (m) es la razón entre la desviación de frecuencia y la frecuencia de la señal moduladora: m = Δf ÷ f_m. Así, una desviación de ±3,000 Hz con 1,000 Hz da m = 3, y ±6 kHz con 2 kHz también da m = 3. En modulación de fase (PM), el índice de modulación no depende de la frecuencia de la portadora RF. La razón de desviación divide la máxima desviación de la portadora entre la máxima frecuencia moduladora de audio: ±5 kHz ÷ 3 kHz = 1.67, y ±7.5 kHz ÷ 3.5 kHz = 2.14.',
          ),
          L(
            'To pack multiple data streams over one channel, systems use multiplexing. Frequency-division multiplexing (FDM) slices the transmitted signal into separate frequency bands, each carrying a different stream. Digital time-division multiplexing (TDM) lets two or more signals share discrete, repeating time slots. Modern amateur digital modes go a step further with Orthogonal Frequency-Division Multiplexing (OFDM), a digital modulation technique that spaces multiple narrow subcarriers at mathematically orthogonal frequencies specifically chosen to avoid intersymbol interference (ISI).',
            'Para enviar múltiples flujos simultáneos se emplea multiplexación. La multiplexación por división de frecuencia (FDM) divide la señal transmitida en bandas separadas, cada una con un flujo distinto. La multiplexación digital por división de tiempo (TDM) asigna ranuras de tiempo discretas compartidas entre dos o más señales. Los modos digitales modernos usan multiplexación por división de frecuencias ortogonales (OFDM), una técnica digital con subportadoras espaciadas en frecuencias elegidas para evitar la interferencia entre símbolos (ISI).',
          ),
        ],
        table: {
          title: L('FM/PM Ratios & Multiplexing Quick Reference', 'Referencia rápida de relaciones FM/PM y multiplexación'),
          headers: [
            L('Concept', 'Concepto'),
            L('Formula / Mechanism', 'Fórmula o mecanismo'),
            L('Pool Worked Example / Rule', 'Ejemplo o regla del banco'),
          ],
          rows: [
            [
              L('FM Modulation Index (m)', 'Índice de modulación FM (m)'),
              L('m = Δf ÷ f_m', 'm = Δf ÷ f_m'),
              L('3 kHz / 1 kHz = 3; 6 kHz / 2 kHz = 3', '3 kHz / 1 kHz = 3; 6 kHz / 2 kHz = 3'),
            ],
            [
              L('PM Modulation Index', 'Índice de modulación PM'),
              L('Proportional to phase swing only', 'Depende solo del cambio de fase'),
              L('Independent of RF carrier frequency', 'No depende de la frecuencia de portadora RF'),
            ],
            [
              L('Deviation Ratio (D)', 'Razón de desviación (D)'),
              L('D = Δf_max ÷ f_m(max)', 'D = Δf_máx ÷ f_m(máx)'),
              L('5 / 3 = 1.67; 7.5 / 3.5 = 2.14', '5 / 3 = 1.67; 7.5 / 3.5 = 2.14'),
            ],
            [
              L('FDM / TDM', 'FDM / TDM'),
              L('Separate frequency bands / Discrete time slots', 'Bandas separadas / Ranuras de tiempo'),
              L('Classic channel-sharing methods', 'Métodos clásicos para compartir canal'),
            ],
            [
              L('OFDM', 'OFDM'),
              L('Orthogonal subcarriers prevent ISI', 'Subportadoras ortogonales evitan ISI'),
              L('Used in amateur digital modes', 'Usada en modos digitales de radioafición'),
            ],
          ],
        },
      },
      {
        groups: ['E8C'],
        title: L(
          'Digital Modulation, Bandwidth, Error Correction, and Mesh Networks',
          'Modulación digital, ancho de banda, corrección de errores y redes en malla',
        ),
        body: [
          L(
            'In any digital mode, symbol rate is the rate at which the transmitted waveform changes to convey information—it is identical to baud. You can raise data rate (bits per second) without widening bandwidth by adopting a more efficient digital code that packs multiple bits into each symbol. Quadrature Amplitude Modulation (QAM) does this by amplitude-modulating two carriers of the same frequency spaced 90° out of phase; a constellation diagram displays all possible phase and amplitude states for each QAM or QPSK symbol. Switching a PSK signal’s phase at the RF zero crossing and shaping PSK31 transitions with sinusoidal data pulses both keep transmitted bandwidth tight.',
            'En transmisiones digitales, la velocidad de símbolos es el ritmo al que cambia la forma de onda para llevar información y coincide exactamente con los baudios (baud). Para aumentar la tasa de datos sin ampliar el ancho de banda se utiliza un código digital más eficiente. La Modulación de Amplitud en Cuadratura (QAM) modula en amplitud dos portadoras de igual frecuencia desfasadas 90°; el diagrama de constelación muestra los posibles estados de fase y amplitud de cada símbolo en QAM o QPSK. Cambiar la fase de PSK en el cruce por cero de la RF y usar pulsos de datos senoidales en PSK31 minimizan el ancho de banda.',
          ),
          L(
            'Know three exact Extra bandwidth benchmarks: CW bandwidth depends on keying speed and shape factor (rise and fall time), roughly 4 × WPM, so 13-WPM Morse occupies about 52 Hz; an FT8 signal occupies 50 Hz; and an FSK/ASCII FM transmission follows BW = Baud + (1.2 × Frequency Shift), so 9,600 baud with a 4,800 Hz shift occupies 9,600 + (1.2 × 4,800) = 15,360 Hz = 15.36 kHz. For robust data handling, Gray code allows only one bit to change between sequential values (minimizing multi-bit errors), and ARQ (Automatic Repeat Request) achieves error correction by requesting retransmission whenever errors are detected. In amateur microwave mesh networks, each node carries an Internet Protocol (IP) address and self-assembles using discovery and link-establishment protocols.',
            'Domina tres cifras exactas de ancho de banda: en CW depende de la velocidad y del factor de forma (tiempos de subida y bajada), aproximadamente 4 × PPM, así que 13 PPM ocupan unos 52 Hz; una señal FT8 ocupa 50 Hz; y una transmisión FM ASCII de 9,600 baudios con desplazamiento de 4,800 Hz sigue BW = Baudios + (1.2 × Desplazamiento) = 9,600 + 5,760 = 15.36 kHz. En codificación, el código Gray cambia un solo bit entre valores consecutivos y ARQ corrige errores solicitando retransmisión al detectar fallos. En una red en malla (mesh), los nodos tienen direcciones de Protocolo de Internet (IP) y se enlazan mediante protocolos de descubrimiento y establecimiento de enlaces.',
          ),
        ],
        table: {
          title: L('Digital Bandwidths & Protocol Quick Reference', 'Referencia rápida de anchos de banda digitales y protocolos'),
          headers: [
            L('Mode / Technique', 'Modo o técnica'),
            L('Rule / Formula', 'Regla o fórmula'),
            L('Exact Exam Value / Fact', 'Valor o dato exacto'),
          ],
          rows: [
            [
              L('International Morse (CW)', 'Código Morse (CW)'),
              L('BW ≈ 4 × WPM (speed + rise/fall shaping)', 'BW ≈ 4 × PPM (velocidad + flancos)'),
              L('13 WPM ≈ 52 Hz', '13 PPM ≈ 52 Hz'),
            ],
            [
              L('FT8', 'FT8'),
              L('8-GFSK weak-signal digital mode', 'Modo digital de señal débil 8-GFSK'),
              L('50 Hz bandwidth', 'Ancho de banda de 50 Hz'),
            ],
            [
              L('ASCII FM / FSK', 'ASCII FM / FSK'),
              L('BW = Baud + (1.2 × Shift)', 'BW = Baudios + (1.2 × Desplazamiento)'),
              L('9,600 baud, 4,800 Hz shift = 15.36 kHz', '9,600 baudios, 4,800 Hz = 15.36 kHz'),
            ],
            [
              L('PSK31 / QAM', 'PSK31 / QAM'),
              L('Sinusoidal pulses, zero-crossing shift / 90° I&Q', 'Pulsos senoidales, cruce por cero / I y Q a 90°'),
              L('Constellation shows phase & amplitude states', 'Constelación muestra fase y amplitud'),
            ],
            [
              L('Gray code / ARQ', 'Código Gray / ARQ'),
              L('1 bit changes per step / Request re-TX on error', '1 bit cambia por paso / Pide retransmisión'),
              L('Error minimization & error correction', 'Minimización y corrección de errores'),
            ],
            [
              L('Mesh network', 'Red en malla (mesh)'),
              L('IP addresses + discovery & link protocols', 'Direcciones IP + protocolos de descubrimiento'),
              L('Self-forming amateur data network', 'Red de datos autoorganizada'),
            ],
          ],
        },
      },
      {
        groups: ['E8D'],
        title: L(
          'Keying Defects, AFSK/PSK Cleanliness, Codes, and Spread Spectrum',
          'Defectos de manipulación, limpieza AFSK/PSK, códigos y espectro ensanchado',
        ),
        body: [
          L(
            'Clean transmitter keying protects neighboring frequencies. On CW, an extremely short rise or fall time creates abrupt transitions packed with high-frequency sidebands heard as key clicks; the standard remedy is to increase the keying waveform’s rise and fall times. On sound-card modes like AFSK and PSK31, overmodulation most commonly stems from excessive transmit audio drive levels pushing the transmitter’s ALC or audio chain into clipping. That distortion is measured as Intermodulation Distortion (IMD); an acceptable maximum IMD level for a clean idling PSK signal is −30 dB or better.',
            'Una transmisión limpia protege los canales vecinos. En CW, tiempos de subida o bajada demasiado cortos generan clics de manipulación (key clicks), que se corrigen aumentando esos tiempos de subida y bajada. En modos AFSK, la sobremodulación suele deberse a niveles excesivos de audio en transmisión, lo cual se evalúa midiendo la distorsión por intermodulación (IMD); el nivel máximo aceptable de IMD para una señal PSK en reposo es de −30 dB.',
          ),
          L(
            'Character coding also shapes digital efficiency. Legacy Baudot code uses only 5 data bits per character and relies on two special letters/figures shift codes to reach numbers and punctuation. ASCII uses 7 or 8 bits per character with no letters/figures shift codes, allowing both uppercase and lowercase text, and can include parity bits so receivers can detect some types of bit errors. At VHF and higher, amateur spread-spectrum transmissions resist interference because signals not following the matching spreading algorithm are suppressed in the receiver: Direct Sequence (DSSS) phase-shifts an RF carrier with a high-speed binary bit stream, whereas Frequency Hopping (FHSS) rapidly steps the carrier across frequencies following a pseudorandom sequence.',
            'La codificación de caracteres también marca diferencias claras. El código Baudot usa 5 bits de datos por carácter y dos caracteres especiales de cambio entre letras y figuras, mientras que ASCII emplea 7 u 8 bits sin códigos de cambio, permitiendo transmitir tanto mayúsculas como minúsculas y añadir bits de paridad para detectar ciertos errores. En espectro ensanchado, las señales recibidas resisten interferencias porque toda señal que no use el algoritmo de ensanchamiento queda suprimida en el receptor: en secuencia directa (DSSS) un flujo binario rápido desplaza la fase de la portadora RF, mientras que en salto de frecuencia (FHSS) la frecuencia transmitida varía rápidamente según una secuencia seudoaleatoria.',
          ),
        ],
      },
    ],
    keyPoints: [
      {
        label: L('Fourier, True-RMS & SSB Power', 'Fourier, true-RMS y potencia SSB'),
        text: L(
          'A square wave = sine + odd harmonics (Fourier); true-RMS works on non-sinusoidal waves; unprocessed SSB PEP-to-average power ≈ 2.5:1 (set by speech).',
          'Onda cuadrada = senoidal + armónicos impares (Fourier); true-RMS mide ondas no senoidales; SSB sin procesar tiene PEP/promedio ≈ 2.5:1.',
        ),
      },
      {
        label: L('FM Ratios Made Effortless', 'Razones de FM sin esfuerzo'),
        text: L(
          'Modulation index m = Δf ÷ f_m (3 kHz/1 kHz = 3; 6 kHz/2 kHz = 3); deviation ratio D = Δf_max ÷ f_m(max) (5/3 = 1.67; 7.5/3.5 = 2.14); PM index ignores carrier frequency.',
          'Índice m = Δf ÷ f_m (3/1 = 3; 6/2 = 3); razón de desviación D = Δf_máx ÷ f_m(máx) (5/3 = 1.67; 7.5/3.5 = 2.14); el índice PM no depende de la portadora.',
        ),
      },
      {
        label: L('Three Bandwidth Numbers to Lock In', 'Tres anchos de banda clave'),
        text: L(
          '13-WPM CW ≈ 52 Hz; FT8 = 50 Hz; 9,600-baud / 4,800-Hz shift ASCII FM = 9,600 + 1.2 × 4,800 = 15.36 kHz.',
          'CW a 13 PPM ≈ 52 Hz; FT8 = 50 Hz; ASCII FM 9,600 baudios / 4,800 Hz = 9,600 + 1.2 × 4,800 = 15.36 kHz.',
        ),
      },
      {
        label: L('Clean Keying & Digital Distortion', 'Manipulación limpia y distorsión digital'),
        text: L(
          'Fix CW key clicks by increasing rise/fall time; AFSK overmodulation comes from excessive TX audio, measured by IMD; idling PSK IMD should be −30 dB or better.',
          'Los clics de CW se corrigen aumentando tiempos de subida/bajada; la sobremodulación AFSK proviene de audio excesivo y se mide con IMD (≤ −30 dB en PSK en reposo).',
        ),
      },
      {
        label: L('Spread Spectrum Pair', 'Los dos tipos de espectro ensanchado'),
        text: L(
          'Direct Sequence shifts carrier phase with a high-speed bit stream; Frequency Hopping shifts frequency pseudorandomly; non-matching signals are suppressed in the receiver.',
          'Secuencia directa desplaza fase con flujo binario rápido; salto de frecuencia cambia de frecuencia seudoaleatoriamente; señales ajenas se suprimen en recepción.',
        ),
      },
    ],
    watchOut: L(
      'Three subtle E8 distractors trip up prepared candidates: (1) symbol rate and baud are the exact same quantity—do not confuse baud with bits per second when multilevel modulation like QAM is used; (2) for the 4,800-Hz shift, 9,600-baud ASCII FM bandwidth question (E8C07), multiply the shift by 1.2 and add the baud rate (5,760 + 9,600 = 15.36 kHz); and (3) Baudot uses 5 bits plus letters/figures shifts, whereas ASCII uses 7 or 8 bits with no shift codes.',
      'Tres detalles sutiles en E8 suelen confundir: (1) velocidad de símbolos y baudios son exactamente lo mismo—no los confundas con bits por segundo en modulaciones multinivel como QAM; (2) en el cálculo de ancho de banda ASCII FM (E8C07), multiplica el desplazamiento por 1.2 y suma los baudios (5,760 + 9,600 = 15.36 kHz); y (3) Baudot usa 5 bits más códigos de cambio letras/figuras, mientras ASCII usa 7 u 8 bits sin códigos de cambio.',
    ),
    callout: L(
      'Gentle waveform edges, proper audio drive, and orthogonal coding let you push more bits through less spectrum with zero interference.',
      'Flancos suaves, nivel de audio correcto y codificación ortogonal permiten transmitir más información en menos espectro y sin interferir.',
    ),
  },

  /* =========================================================================
     E9 — ANTENNAS AND TRANSMISSION LINES
     ========================================================================= */
  {
    subelementId: 'E9',
    poolId: 'extra',
    minutes: 15,
    overview: L(
      'Subelement E9 turns antenna folklore into RF engineering—eight questions on the Extra exam come straight from this chapter. You will calculate ERP/EIRP, read official azimuth, elevation, and Smith charts, design phased vertical arrays and Yagi matching networks, analyze transmission-line stubs, and optimize low-band receiving and DF antennas.',
      'El subelemento E9 convierte la práctica de antenas en ingeniería de RF y aporta ocho preguntas al examen Extra. Calcularás ERP y EIRP, leerás diagramas oficiales de acimut, elevación y cartas de Smith, diseñarás arreglos en fase y redes de adaptación para Yagi, analizarás stubs de transmisión y optimizarás antenas receptoras y de radiogoniometría.',
    ),
    sections: [
      {
        groups: ['E9A'],
        title: L(
          'Antenna Gain, Efficiency, Fresnel Zones, and ERP/EIRP',
          'Ganancia, eficiencia, zonas de Fresnel y cálculo de ERP/EIRP',
        ),
        body: [
          L(
            'Antenna gain is measured either against an isotropic radiator—a hypothetical lossless point source radiating equally in all directions (dBi)—or against a half-wave dipole (dBd). Because a free-space half-wave dipole has 2.15 dB gain over isotropic, convert by subtracting 2.15: an antenna with 6 dBi gain has 6 − 2.15 = 3.85 dBd. Effective Radiated Power (ERP) accounts for every gain and loss between transmitter and dipole-referenced antenna (dBd), while EIRP uses isotropic gain (dBi). Sum the dB values first, then multiply power by 10^(net dB ÷ 10): e.g., 150 W with −2 dB coax, −2.2 dB duplexer, and +7 dBd gain nets +2.8 dB → 150 × 10^0.28 = 286 W ERP.',
            'La ganancia de antena se expresa respecto a un radiador isotrópico—antena hipotética sin pérdidas que irradia igual en todas direcciones (dBi)—o respecto a un dipolo de media onda (dBd). Como un dipolo tiene 2.15 dB de ganancia sobre el isotrópico, 6 dBi equivalen a 6 − 2.15 = 3.85 dBd. La Potencia Radiada Efectiva (ERP) incluye todas las ganancias y pérdidas referidas al dipolo (dBd), mientras la EIRP se refiere al isotrópico (dBi). Suma primero los dB netos y multiplica la potencia por 10^(dB netos ÷ 10): por ejemplo, 150 W con −2 dB de línea, −2.2 dB de duplexor y +7 dBd dan +2.8 dB netos → 150 × 10^0.28 = 286 W ERP.',
          ),
          L(
            'Antenna efficiency equals radiation resistance divided by total resistance (R_rad ÷ [R_rad + R_loss]). Feed-point impedance varies with antenna height above ground, and ground reflections around an antenna can boost signal strength in certain directions—an effect called ground gain. For a ground-mounted HF quarter-wave vertical, soil conductivity governs ground losses, so installing a ground radial system dramatically improves efficiency. On line-of-sight links, the radius of the first Fresnel zone shrinks as wavelength shortens, meaning the highest band (such as 5.8 GHz) has the smallest first Fresnel zone.',
            'La eficiencia de antena es la resistencia de radiación dividida entre la resistencia total (R_rad ÷ R_total). La altura de la antena modifica su impedancia en el punto de alimentación, y las reflexiones en el suelo pueden reforzar la señal en ciertas direcciones, lo que se llama ganancia de tierra (ground gain). En una vertical de cuarto de onda montada en suelo en HF, la conductividad del suelo determina las pérdidas y un sistema de radiales mejora la eficiencia. En enlaces directos, la primera zona de Fresnel se estrecha a mayor frecuencia, por lo que 5.8 GHz tiene la primera zona de Fresnel más pequeña.',
          ),
        ],
        table: {
          title: L('ERP & EIRP Worked Pool Calculations', 'Cálculos de ERP y EIRP del banco de examen'),
          headers: [
            L('TX Power', 'Potencia TX'),
            L('Losses & Antenna Gain', 'Pérdidas y ganancia'),
            L('Net dB & Factor', 'dB netos y factor'),
            L('Result', 'Resultado'),
          ],
          rows: [
            [
              L('150 W', '150 W'),
              L('−2 dB line, −2.2 dB dup, +7 dBd', '−2 dB línea, −2.2 dB dup, +7 dBd'),
              L('+2.8 dB (× 1.905)', '+2.8 dB (× 1.905)'),
              L('286 W ERP', '286 W ERP'),
            ],
            [
              L('200 W', '200 W'),
              L('−4 dB line, −3.2 dB dup, −0.8 dB circ, +10 dBd', '−4 línea, −3.2 dup, −0.8 circ, +10 dBd'),
              L('+2.0 dB (× 1.585)', '+2.0 dB (× 1.585)'),
              L('317 W ERP', '317 W ERP'),
            ],
            [
              L('200 W', '200 W'),
              L('−2 dB line, −2.8 dB dup, −1.2 dB circ, +7 dBi', '−2 línea, −2.8 dup, −1.2 circ, +7 dBi'),
              L('+1.0 dB (× 1.259)', '+1.0 dB (× 1.259)'),
              L('252 W EIRP', '252 W EIRP'),
            ],
          ],
        },
      },
      {
        groups: ['E9B'],
        title: L(
          'Azimuth Radiation Patterns, Beamwidth, and Far Field',
          'Patrones de radiación en acimut, ancho de haz y campo lejano',
        ),
        body: [
          L(
            'A directional antenna does not create extra energy—a lossless gain antenna and an isotropic radiator driven by the same transmitter power radiate the exact same total power. Gain comes purely from focusing that power into a main lobe while reducing radiation in other directions. Measurements of radiation patterns are only valid in the far field, defined as the region far enough from the antenna that the shape of the radiation pattern no longer varies with distance.',
            'Una antena directiva no crea energía adicional: una antena sin pérdidas con ganancia y un radiador isotrópico excitados con la misma potencia irradian exactamente la misma potencia total; la ganancia surge únicamente de concentrar esa energía en un lóbulo principal. Los patrones de radiación se miden en el campo lejano (far field), la región donde la forma del patrón ya no varía con la distancia.',
          ),
          L(
            'An azimuth polar plot maps horizontal gain around 360°, normalized so the outer perimeter equals 0 dB at the main-lobe peak (0°). Three figures of merit are read directly off Figure E9-1: the 3 dB (half-power) beamwidth is the angular span between the two −3 dB crossings on either side of the main lobe; the front-to-back (F/B) ratio compares 0° peak response against the rear lobe at 180°; and the front-to-side (F/S) ratio compares 0° against the side lobes at ±90°.',
            'Un gráfico polar de acimut muestra la ganancia horizontal en 360°, normalizado con 0 dB en el círculo exterior sobre el pico principal (0°). De la Figura E9-1 se leen directamente tres parámetros: el ancho de haz a 3 dB (media potencia) entre los dos cruces de −3 dB del lóbulo principal, la relación frente-espalda (F/B) comparando 0° con 180°, y la relación frente-costado (F/S) comparando 0° con ±90°.',
          ),
        ],
        figure: {
          id: 'E9-1',
          caption: L(
            'Figure E9-1 — Official NCVEC free-space azimuth radiation pattern (radial grid in 15° steps; concentric rings at 0, −3, −6, −12, −24 dB).',
            'Figura E9-1 — Patrón oficial de radiación en acimut en espacio libre del NCVEC (divisiones cada 15°; anillos en 0, −3, −6, −12 y −24 dB).',
          ),
          callouts: [
            L(
              '3 dB beamwidth (E9B01) — Main lobe crosses the −3 dB ring at roughly +25° and −25°, giving a total beamwidth of 50°.',
              'Ancho de haz a 3 dB (E9B01) — El lóbulo principal cruza el anillo de −3 dB en +25° y −25°, dando 50° totales.',
            ),
            L(
              'Front-to-back ratio (E9B02) — At 180°, the rear lobe peaks halfway between the −12 dB and −24 dB rings, yielding 18 dB.',
              'Relación frente-espalda (E9B02) — A 180°, el lóbulo trasero alcanza la mitad entre −12 dB y −24 dB, es decir, 18 dB.',
            ),
            L(
              'Front-to-side ratio (E9B03) — At +90° and −90°, the side lobes peak just inside the −12 dB ring at −14 dB, giving 14 dB.',
              'Relación frente-costado (E9B03) — A +90° y −90°, los lóbulos laterales llegan justo dentro de −12 dB en −14 dB, es decir, 14 dB.',
            ),
          ],
        },
      },
      {
        groups: ['E9B'],
        title: L(
          'Elevation Patterns Over Real Ground and Antenna Modeling',
          'Patrones de elevación sobre suelo real y modelado de antenas',
        ),
        body: [
          L(
            'Whereas an azimuth plot shows compass bearings, an elevation pattern slices vertically through the sky from the forward horizon (0°), straight overhead to the zenith (90°), and down to the rear horizon (180°). Over real ground, direct waves interfere constructively and destructively with ground-reflected waves, carving the smooth free-space pattern into distinct stacked elevation lobes. For DX work, the elevation angle of peak response (takeoff angle) of the lowest main lobe dictates how far each ionospheric hop reaches.',
            'Mientras el patrón de acimut muestra direcciones de brújula, un patrón de elevación corta verticalmente el cielo desde el horizonte frontal (0°) hasta el cenit (90°) y el horizonte trasero (180°). Sobre suelo real, las ondas directas y reflejadas interfieren dividiendo el patrón en lóbulos de elevación apilados; el ángulo de elevación de máxima respuesta del lóbulo más bajo determina el alcance en DX.',
          ),
          L(
            'Before cutting aluminum or stringing wire, amateurs simulate antennas with software built on the Method of Moments (such as NEC/EZNEC). Method of Moments models each wire as a series of short straight segments, each assumed to carry a uniform value of current, and solves Maxwell’s equations for mutual coupling among all segments. Keeping mesh density fine enough is critical: decreasing segmentation below 10 segments per half-wavelength causes the computed feed-point impedance to become inaccurate.',
            'Antes de construir una antena, los radioaficionados la simulan mediante el Método de Momentos (como en NEC/EZNEC), que modela cada alambre como una serie de segmentos cortos con corriente uniforme en cada segmento. La densidad de segmentación es crítica: usar menos de 10 segmentos por media longitud de onda hace que la impedancia calculada en el punto de alimentación sea incorrecta.',
          ),
        ],
        figure: {
          id: 'E9-2',
          caption: L(
            'Figure E9-2 — Official NCVEC elevation radiation pattern over real ground (semicircle 0°–180° in 15° steps; rings at 0, −10, −20, −30, −40 dB).',
            'Figura E9-2 — Patrón oficial de radiación en elevación sobre suelo real del NCVEC (semicírculo 0°–180° cada 15°; anillos en 0, −10, −20, −30 y −40 dB).',
          ),
          callouts: [
            L(
              'Pattern type (E9B05) — Semicircle labeled “Over Real Ground” from 0° horizon through 90° zenith to 180° identifies an elevation pattern.',
              'Tipo de patrón (E9B05) — Semicírculo rotulado “Over Real Ground” de 0° a 180° pasando por 90° indica un patrón de elevación.',
            ),
            L(
              'Peak elevation angle (E9B06) — The lowest, strongest lobe touches the 0 dB outer ring halfway between 0° and the first 15° radial line, at 7.5°.',
              'Ángulo de máxima respuesta (E9B06) — El lóbulo más bajo toca el anillo de 0 dB a mitad de camino entre 0° y la primera línea de 15°, es decir, 7.5°.',
            ),
            L(
              'Front-to-back ratio (E9B04) — Comparing the 0 dB forward lobe at 7.5° with the corresponding rear lobe near 172.5° (just outside the −30 dB ring at −28 dB) gives 28 dB.',
              'Relación frente-espalda (E9B04) — Comparar el pico frontal de 0 dB con el lóbulo trasero correspondiente cerca de −28 dB (justo fuera del anillo de −30 dB) arroja 28 dB.',
            ),
          ],
        },
      },
      {
        groups: ['E9C'],
        title: L(
          'Phased Vertical Arrays, Wire Antennas, and Ground Effects',
          'Arreglos verticales en fase, antenas de hilo y efectos del suelo',
        ),
        body: [
          L(
            'Two quarter-wave verticals let you electronically steer beams without a tower. Spaced 1/2 λ apart and fed in phase (0°), they cancel along the axis and reinforce perpendicularly, creating a figure-eight broadside to the array axis. Spaced 1/2 λ apart and fed 180° out of phase, reinforcement flips to a figure-eight along the array axis (end-fire). Spaced 1/4 λ apart and fed 90° out of phase, signals cancel in one direction and add in the opposite, forming a unidirectional cardioid pattern.',
            'Dos verticales de 1/4 λ permiten orientar lóbulos electrónicamente. Separadas 1/2 λ y alimentadas en fase (0°), forman un ocho perpendicular (broadside) al eje del arreglo; separadas 1/2 λ y alimentadas 180° fuera de fase, forman un ocho alineado a lo largo del eje del arreglo; y separadas 1/4 λ con 90° de desfase producen un patrón cardioide unidireccional.',
          ),
          L(
            'Classic wire antennas tailor impedance and lobes by geometry. A folded dipole adds a second parallel wire joining both ends of a half-wave dipole, multiplying feed impedance by 4 to roughly 300 Ω. An off-center-fed dipole (OCFD) shifts the feed point away from center to achieve a similar feed-point impedance across multiple bands. A G5RV center-feeds a wire through a specific length of open-wire line into a balun and coax; a Zepp is an end-fed half-wave dipole; and an extended double Zepp is a center-fed 1.25 λ dipole. Lengthening an unterminated long wire adds extra lobes whose major lobes align increasingly with the wire’s axis, while adding a terminating resistor turns a long-wire or rhombic from bidirectional to unidirectional. Finally, ground environment shapes takeoff angles: mounting a vertical over seawater instead of soil boosts low-angle radiation; raising a horizontal antenna lowers the takeoff angle of its lowest lobe; and placing a horizontal antenna over a long slope lowers the main lobe’s takeoff angle in the downhill direction.',
            'Las antenas de hilo adaptan impedancia y directividad por geometría. Un dipolo plegado añade un hilo paralelo uniendo ambos extremos de un dipolo de media onda, elevando la impedancia a unos 300 Ω. Un dipolo alimentado fuera del centro (OCFD) busca impedancias similares en varias bandas. La G5RV alimenta un hilo en el centro mediante un tramo específico de línea abierta conectado a un balun y coaxial; una Zepp es un dipolo de media onda alimentado por un extremo; y una doble Zepp extendida es un dipolo de 1.25 λ alimentado al centro. Al alargar un hilo largo sin terminar aparecen más lóbulos cada vez más alineados con el hilo, y añadir una resistencia terminal cambia un hilo largo o rómbica de bidireccional a unidireccional. Respecto al terreno: una vertical sobre agua de mar aumenta la radiación en ángulos bajos; elevar una antena horizontal reduce el ángulo de disparo del lóbulo más bajo; y montar una horizontal sobre una pendiente larga reduce el ángulo de disparo en dirección cuesta abajo.',
          ),
        ],
        table: {
          title: L('Phased Arrays & Specialty Wire Antennas', 'Arreglos en fase y antenas de hilo especiales'),
          headers: [
            L('Antenna / Array', 'Antena o arreglo'),
            L('Geometry & Feed', 'Geometría y alimentación'),
            L('Pattern / Impedance Result', 'Patrón o impedancia resultante'),
          ],
          rows: [
            [
              L('2 × ¼λ verticals (½λ, 0°)', '2 verticales ¼λ (½λ, 0°)'),
              L('Spaced ½λ, fed in phase', 'Separadas ½λ, en fase'),
              L('Figure-eight broadside to axis', 'Ocho perpendicular (broadside) al eje'),
            ],
            [
              L('2 × ¼λ verticals (½λ, 180°)', '2 verticales ¼λ (½λ, 180°)'),
              L('Spaced ½λ, 180° out of phase', 'Separadas ½λ, 180° fuera de fase'),
              L('Figure-eight along array axis', 'Ocho a lo largo del eje del arreglo'),
            ],
            [
              L('2 × ¼λ verticals (¼λ, 90°)', '2 verticales ¼λ (¼λ, 90°)'),
              L('Spaced ¼λ, 90° out of phase', 'Separadas ¼λ, 90° de desfase'),
              L('Unidirectional cardioid', 'Cardioide unidireccional'),
            ],
            [
              L('Folded dipole', 'Dipolo plegado'),
              L('½λ dipole + parallel wire tying ends', 'Dipolo ½λ + hilo paralelo en extremos'),
              L('≈ 300 Ω center feed-point Z', 'Impedancia central ≈ 300 Ω'),
            ],
            [
              L('Zepp / Ext. Double Zepp', 'Zepp / Doble Zepp ext.'),
              L('End-fed ½λ / Center-fed 1.25λ', '½λ por extremo / 1.25λ al centro'),
              L('Classic high-gain wire radiators', 'Radiadores clásicos de hilo'),
            ],
            [
              L('OCFD / G5RV', 'OCFD / G5RV'),
              L('Off-center feed / Specific open-wire + balun + coax', 'Fuera del centro / Línea abierta + balun + coaxial'),
              L('Multiband Z consistency / Multiband HF wire', 'Impedancia similar multibanda / Hilo multibanda'),
            ],
          ],
        },
      },
      {
        groups: ['E9D'],
        title: L(
          'Yagis, Parabolic Reflectors, and Electrically Short Antennas',
          'Yagis, reflectores parabólicos y antenas eléctricamente cortas',
        ),
        body: [
          L(
            'A Yagi-Uda beam uses a driven element roughly 1/2 λ long flanked by parasitic elements made slightly longer (reflector) or shorter (director) than resonance specifically to control the phase shift of re-radiated RF currents. In a normal-spaced two-element Yagi, designers choose a reflector rather than a director because a reflector provides higher gain. To produce circular polarization for satellite or EME paths, mount two linearly polarized Yagis on the same axis, perpendicular to each other with driven elements at the same point on the boom, and feed them 90° out of phase. For an ideal parabolic dish, gain scales with (diameter ÷ λ)², so doubling the operating frequency multiplies power gain by 4—an increase of 6 dB.',
            'Una antena Yagi emplea un elemento excitado de aproximadamente 1/2 λ acompañado de elementos parásitos más largos (reflector) o más cortos (director) que la resonancia para controlar el desfase de las corrientes reradiadas. En una Yagi de dos elementos con espaciado normal suele usarse reflector en vez de director porque entrega mayor ganancia. Para generar polarización circular se montan dos Yagis perpendiculares sobre el mismo eje, con sus elementos excitados en el mismo punto del botalón y alimentadas con 90° de desfase. En un reflector parabólico ideal, duplicar la frecuencia de operación cuadruplica la ganancia de potencia, aumentando 6 dB.',
          ),
          L(
            'Mobile whips and compact HF verticals are often electrically shorter than 1/4 λ. Below resonance, a base-fed whip’s radiation resistance decreases while strong capacitive reactance appears. A series loading coil restores resonance by cancelling that capacitive reactance, and must have a high reactance-to-resistance ratio (high Q) to maximize efficiency. Placing the loading coil near the center of the vertical radiator is more efficient than base loading (raising current along the lower half), and top loading (capacitance hat) likewise improves radiation efficiency. The unavoidable physics trade-off: both adding loading coils and increasing an antenna’s Q decrease its usable SWR bandwidth.',
            'Las antenas móviles y verticales compactas suelen ser eléctricamente más cortas que 1/4 λ. Por debajo de resonancia, la resistencia de radiación de un látigo alimentado en la base disminuye y aparece reactancia capacitiva. Una bobina de carga resuena la antena cancelando esa reactancia capacitiva, y requiere una alta relación reactancia/resistencia para maximizar eficiencia. La ubicación más eficiente de la bobina es cerca del centro del radiador vertical, y la carga capacitiva en la punta (top loading) también mejora la eficiencia de radiación. Sin embargo, tanto añadir bobinas de carga como aumentar el factor Q de la antena reducen el ancho de banda de SWR.',
          ),
        ],
      },
      {
        groups: ['E9E'],
        title: L(
          'Impedance-Matching Systems, Phasing Lines, and Power Dividers',
          'Sistemas de adaptación de impedancia, líneas de fase y divisores de potencia',
        ),
        body: [
          L(
            'When a load impedance differs from transmission-line characteristic impedance, their interaction is described by the reflection coefficient (Γ). Practical antenna matches eliminate reflection cleanly without wasting power. A gamma match connects coax shield directly to the grounded center of a driven element (or is used to shunt-feed a grounded tower at its base) and taps the center conductor a fraction of a wavelength off-center through a series capacitor that cancels the match rod’s unwanted inductive reactance. By contrast, a beta (hairpin) match requires the driven element to be insulated from the boom and shortened slightly below 1/2 λ so its feed-point impedance is capacitive; the parallel hairpin inductor then cancels that capacitance and steps impedance up to 50 Ω.',
            'La interacción entre carga y línea de transmisión se describe mediante el coeficiente de reflexión (Γ). Un adaptador gamma conecta la malla del coaxial al centro a masa de la antena (y también sirve para alimentar en derivación una torre aterrizada en su base) y lleva el conductor central a una fracción de longitud de onda hacia un lado a través de un capacitor en serie que cancela la reactancia inductiva indeseada. En cambio, un adaptador beta o de horquilla (hairpin) exige aislar el elemento excitado del botalón y hacerlo ligeramente más corto de 1/2 λ (impedancia capacitiva) para que la horquilla inductiva la compense.',
          ),
          L(
            'Transmission lines themselves double as matching transformers and combiners. A stub match connects a short length of transmission line in parallel with the feed line at or near the feed point. A quarter-wave Q-section transforms Z_L to Z_0 using a line impedance of Z_Q = √(Z_0 × Z_L): matching a 100 Ω feed point to 50 Ω coax calls for √(50 × 100) ≈ 70.7 Ω, making standard 75 Ω coax ideal. To split power equally between two 50 Ω loads while maintaining a 50 Ω input impedance (and isolating the outputs), use a Wilkinson divider. Finally, connecting multiple driven elements through carefully cut phasing lines lets you shape and steer the antenna’s radiation pattern.',
            'Las propias líneas de transmisión sirven para adaptar y combinar. Un adaptador stub conecta un tramo corto de línea en paralelo cerca del punto de alimentación. Una sección Q de cuarto de onda transforma Z_L en Z_0 mediante Z_Q = √(Z_0 × Z_L): para adaptar 100 Ω a 50 Ω se necesita √(50 × 100) ≈ 70.7 Ω, por lo que sirve cable de 75 Ω. Un divisor Wilkinson divide la potencia en partes iguales entre dos cargas de 50 Ω manteniendo una impedancia de entrada de 50 Ω. Por último, interconectar varios elementos excitados mediante líneas de fase permite controlar el patrón de radiación.',
          ),
        ],
        table: {
          title: L('Antenna Matching Systems & Dividers', 'Sistemas de adaptación y divisores de antena'),
          headers: [
            L('System', 'Sistema'),
            L('Mechanical / Electrical Requirement', 'Requisito mecánico o eléctrico'),
            L('Key Function / Value', 'Función o valor clave'),
          ],
          rows: [
            [
              L('Gamma match', 'Adaptador gamma'),
              L('Shield to center/boom; inner off-center + series C', 'Malla al centro; vivo desplazado + C serie'),
              L('Series C cancels inductive X; shunt-feeds grounded tower', 'C serie cancela X inductiva; alimenta torre a tierra'),
            ],
            [
              L('Beta / Hairpin match', 'Adaptador beta / horquilla'),
              L('Driven element insulated from boom & capacitive (< ½λ)', 'Elemento aislado del botalón y capacitivo (< ½λ)'),
              L('Shunt L cancels capacitive X & steps R up to 50 Ω', 'L en paralelo cancela X capacitiva y eleva R a 50 Ω'),
            ],
            [
              L('Stub match', 'Adaptador stub'),
              L('Short line in parallel at/near feed point', 'Tramo corto en paralelo en el punto de alimentación'),
              L('Cancels reactance via stub susceptance', 'Cancela reactancia mediante susceptancia del stub'),
            ],
            [
              L('¼λ Q-section', 'Sección Q de ¼λ'),
              L('Z_Q = √(Z_0 × Z_L)', 'Z_Q = √(Z_0 × Z_L)'),
              L('100 Ω → 50 Ω uses 75 Ω line (√5,000 ≈ 70.7 Ω)', '100 Ω → 50 Ω usa línea de 75 Ω'),
            ],
            [
              L('Wilkinson divider', 'Divisor Wilkinson'),
              L('Quarter-wave branches + isolation resistor', 'Ramas de ¼λ + resistencia de aislamiento'),
              L('Splits equally to two 50 Ω loads, 50 Ω input', 'Divide igual entre dos cargas 50 Ω con entrada 50 Ω'),
            ],
          ],
        },
      },
      {
        groups: ['E9F'],
        title: L(
          'Transmission Lines, Velocity Factor, and Stub Impedances',
          'Líneas de transmisión, factor de velocidad e impedancias de stubs',
        ),
        body: [
          L(
            'Electromagnetic waves slow down inside dielectrics compared to vacuum or air. Velocity factor (VF) is the ratio of wave velocity in the line to the speed of light in vacuum (v ÷ c), governed primarily by the insulating dielectric material. Because waves travel more slowly in coax than in air, a cable’s electrical length is longer than its physical length (so a physical half-wave piece of coax is shorter than a free-space half-wave). In contrast, an air-insulated parallel-conductor line has VF ≈ 1.0: at 14.10 MHz, one electrical half-wavelength is roughly 150 ÷ 14.10 ≈ 10.6 meters. Parallel-conductor line also offers lower loss than plastic-dielectric coax. Comparing foam-dielectric coax against solid-dielectric coax of equal size, foam brings three major differences: lower loss per unit length, higher velocity factor, and lower safe maximum operating voltage. On microwave PCBs, microstrip—precision printed conductors over a ground plane—provides constant-impedance interconnects.',
            'Las ondas electromagnéticas viajan más lento dentro de un dieléctrico que en el aire o el vacío. El factor de velocidad (VF) es la velocidad de la onda en la línea dividida entre la velocidad de la luz en el vacío, y depende sobre todo del material dieléctrico aislante. Como las ondas son más lentas en el coaxial que en el aire, su longitud eléctrica es mayor que su longitud física. En una línea paralela aislada por aire (VF ≈ 1), media longitud de onda eléctrica a 14.10 MHz mide aproximadamente 10.6 metros, y además ofrece menos pérdidas que el coaxial con dieléctrico plástico. Comparado con el coaxial de dieléctrico sólido, el coaxial de espuma (foam) presenta menor voltaje máximo seguro, menor pérdida por unidad de longitud y mayor factor de velocidad. En microondas, el microstrip—pistas impresas de precisión sobre un plano de tierra—proporciona interconexiones de impedancia constante.',
          ),
          L(
            'Quarter-wave, half-wave, and eighth-wave line sections transform opens and shorts into predictable impedances or pure reactances. A 1/2 λ section repeats its termination: shorted at the far end, it looks like a very low impedance at the generator. A 1/4 λ section inverts its termination: shorted at the far end, it presents a very high impedance, whereas open at the far end, it presents a very low impedance. At 1/8 λ, a shorted stub acts as a pure inductive reactance (+jZ_0) and an open stub acts as a pure capacitive reactance (−jZ_0).',
            'Los tramos de línea de 1/8 λ, 1/4 λ y 1/2 λ transforman abiertos y cortos en impedancias o reactancias puras muy útiles. Un tramo de 1/2 λ repite la terminación: en cortocircuito en el extremo lejano presenta impedancia muy baja. Un tramo de 1/4 λ invierte la terminación: en cortocircuito presenta impedancia muy alta, y en circuito abierto presenta impedancia muy baja. Con 1/8 λ, una línea en cortocircuito presenta reactancia inductiva y una línea abierta presenta reactancia capacitiva.',
          ),
        ],
        table: {
          title: L('Transmission-Line Stub Input Impedances', 'Impedancia de entrada de stubs de línea de transmisión'),
          headers: [
            L('Electrical Length', 'Longitud eléctrica'),
            L('Shorted Far End', 'Extremo lejano en corto'),
            L('Open Far End', 'Extremo lejano abierto'),
          ],
          rows: [
            [
              L('1/8 λ (45°)', '1/8 λ (45°)'),
              L('Inductive reactance (+jZ_0)', 'Reactancia inductiva (+jZ_0)'),
              L('Capacitive reactance (−jZ_0)', 'Reactancia capacitiva (−jZ_0)'),
            ],
            [
              L('1/4 λ (90°)', '1/4 λ (90°)'),
              L('Very high impedance (parallel resonant)', 'Impedancia muy alta (resonancia paralela)'),
              L('Very low impedance (series resonant)', 'Impedancia muy baja (resonancia serie)'),
            ],
            [
              L('1/2 λ (180°)', '1/2 λ (180°)'),
              L('Very low impedance (repeats short)', 'Impedancia muy baja (repite el corto)'),
              L('Very high impedance (repeats open)', 'Impedancia muy alta (repite el abierto)'),
            ],
          ],
        },
      },
      {
        groups: ['E9G'],
        title: L('The Smith Chart', 'La carta de Smith'),
        body: [
          L(
            'The Smith chart is a graphical calculator for complex transmission-line math—used to compute impedance and SWR along transmission lines and to determine the exact length and position of an impedance-matching stub. Its coordinate system consists of two orthogonal families: circles of constant resistance and arcs of constant reactance. To make one printed chart work for 50 Ω, 75 Ω, or 300 Ω lines alike, you normalize the chart simply by reassigning the prime center’s impedance value (1.0 + j0 = Z_0).',
            'La carta de Smith es una calculadora gráfica para líneas de transmisión que permite determinar impedancia y SWR a lo largo de la línea, así como la longitud y posición de un stub de adaptación. Su sistema de coordenadas se compone de dos familias: círculos de resistencia constante y arcos de reactancia constante. La carta se normaliza reasignando el valor de impedancia del centro principal (1.0 + j0 = Z_0) para adaptarse a cualquier línea (50 Ω, 75 Ω o 300 Ω).',
          ),
          L(
            'Reading the geometry of Figure E9-3 is straightforward once you spot three landmarks. First, the only straight line on the chart is the horizontal resistance axis, running from 0 Ω (short) on the far left through the 1.0 prime center to ∞ (open) on the far right. Second, the large outer perimeter circle where all reactance arcs terminate is the reactance axis (pure reactance, R = 0), with inductive (+jX) arcs in the upper half and capacitive (−jX) arcs in the lower half. Third, when designing matching networks, engineers draw a third family—constant-SWR circles centered on the prime center—and read line travel off the outer wavelength scales calibrated in fractions of transmission-line electrical wavelength (one full circle = 0.5 λ).',
            'Leer la Figura E9-3 resulta sencillo identificando tres referencias. Primero, la única línea recta del gráfico es el eje horizontal de resistencia, desde 0 a la izquierda hasta ∞ a la derecha pasando por el centro principal 1.0. Segundo, el gran círculo exterior donde terminan todos los arcos de reactancia es el eje de reactancia (R = 0), con reactancias inductivas (+jX) arriba y capacitivas (−jX) abajo. Tercero, durante el diseño de redes de adaptación se añade una tercera familia—círculos de SWR constante centrados en 1.0—y las distancias se leen en las escalas de longitud de onda calibradas en fracciones de longitud de onda eléctrica de la línea.',
          ),
        ],
        table: {
          title: L('Smith Chart Coordinate Anatomy', 'Anatomía de coordenadas de la carta de Smith'),
          headers: [
            L('Chart Feature', 'Elemento de la carta'),
            L('Visual Location', 'Ubicación visual'),
            L('What It Represents', 'Qué representa'),
          ],
          rows: [
            [
              L('Resistance axis', 'Eje de resistencia'),
              L('Only straight horizontal line', 'Única línea recta horizontal'),
              L('Pure resistance (0 left → 1.0 center → ∞ right)', 'Resistencia pura (0 izq. → 1.0 centro → ∞ der.)'),
            ],
            [
              L('Reactance axis', 'Eje de reactancia'),
              L('Large outer perimeter circle', 'Gran círculo exterior'),
              L('Pure reactance where all reactance arcs end', 'Reactancia pura donde terminan los arcos'),
            ],
            [
              L('Resistance circles', 'Círculos de resistencia'),
              L('Full circles tangent at right (∞)', 'Círculos completos tangentes en ∞'),
              L('Points of constant resistance R', 'Puntos de resistencia constante R'),
            ],
            [
              L('Reactance arcs', 'Arcos de reactancia'),
              L('Curved arcs above (+jX) & below (−jX)', 'Arcos arriba (+jX) y abajo (−jX)'),
              L('Points of constant reactance X', 'Puntos de reactancia constante X'),
            ],
            [
              L('Constant-SWR circles', 'Círculos de SWR constante'),
              L('Added circles centered on prime center', 'Círculos añadidos centrados en 1.0'),
              L('Impedance locus along a lossless line', 'Trayectoria de impedancia en línea sin pérdidas'),
            ],
          ],
        },
        figure: {
          id: 'E9-3',
          caption: L(
            'Figure E9-3 — Official NCVEC normalized Smith chart showing constant-resistance circles, constant-reactance arcs, the horizontal resistance axis, and outer reactance axis.',
            'Figura E9-3 — Carta de Smith normalizada oficial del NCVEC con círculos de resistencia constante, arcos de reactancia constante, eje de resistencia y eje exterior de reactancia.',
          ),
          callouts: [
            L(
              'Horizontal straight line (E9G07) — The resistance axis, the only straight line on the Smith chart (0 at left, 1.0 prime center, ∞ at right).',
              'Línea recta horizontal (E9G07) — El eje de resistencia, única línea recta de la carta (0 a la izquierda, centro 1.0, ∞ a la derecha).',
            ),
            L(
              'Large outer perimeter circle (E9G06) — The reactance axis where all constant-reactance arcs terminate (0.2, 0.5, 1.0, 2.0, 5.0).',
              'Gran círculo exterior (E9G06) — El eje de reactancia donde terminan todos los arcos de reactancia constante.',
            ),
            L(
              'Prime center (1.0) — Normalized reference impedance (Z_0); reassign its value to normalize the chart for any line impedance.',
              'Centro principal (1.0) — Impedancia de referencia normalizada (Z_0); se reasigna para adaptar la carta a cualquier línea.',
            ),
            L(
              'Upper vs lower arcs — Constant-reactance arcs: inductive (+jX) in the upper half, capacitive (−jX) in the lower half.',
              'Arcos superiores e inferiores — Arcos de reactancia constante: inductivos (+jX) en la mitad superior y capacitivos (−jX) en la inferior.',
            ),
          ],
        },
      },
      {
        groups: ['E9H'],
        title: L(
          'Low-Band Receiving Antennas and Radio Direction Finding (RDF)',
          'Antenas receptoras de bandas bajas y radiogoniometría (RDF)',
        ),
        body: [
          L(
            'On 160 and 80 meters, external atmospheric noise is so intense that receiver directivity matters far more than antenna efficiency or losses—a quiet directional antenna with −15 dB gain still pulls weak DX out of the static better than a loud omnidirectional vertical. Engineers score receiving antennas by Receiving Directivity Factor (RDF): peak antenna gain compared to its average gain over the entire hemisphere around and above the antenna. The classic low-band DX receiving wire is the Beverage antenna, which should be at least one wavelength long. A termination resistor at its far end absorbs signals arriving from the reverse direction; choosing the right terminating resistance is confirmed by seeing minimum variation in SWR across the desired frequency range.',
            'En 160 y 80 metros, el ruido atmosférico es tan alto que la directividad importa mucho más que las pérdidas de la antena. El Factor de Directividad en Recepción (RDF) compara la ganancia máxima con la ganancia promedio sobre el hemisferio alrededor y encima de la antena. La clásica antena receptora Beverage debe medir al menos una longitud de onda; su resistencia terminal absorbe las señales procedentes de la dirección contraria, y su valor correcto se identifica por lograr la mínima variación de SWR en el rango de frecuencias deseado.',
          ),
          L(
            'Compact loops shine for both low-band reception and radio direction finding (RDF). A single-turn terminated loop such as a pennant antenna generates a cardioid pattern—prized in direction finding because it offers a single, sharp null rather than an ambiguous opposite pair. By contrast, an unterminated small wire loop has a bidirectional null pattern (180° ambiguity); combining it with a sense antenna resolves the ambiguity by modifying the pattern to leave a null in only one direction. Surrounding a small DF loop with an electrostatic shield eliminates unbalanced capacitive coupling to its surroundings, markedly improving null depth. To boost the output voltage of a multiple-turn receiving loop, increase the number of turns and/or the area enclosed by the loop.',
            'Las antenas de cuadro (loop) destacan tanto en bandas bajas como en radiogoniometría (RDF). Un lazo terminado de una vuelta como la antena pennant produce un patrón cardioide, muy útil en DF por ofrecer una sola nula definida. En cambio, un pequeño cuadro sin terminar tiene un patrón con nulas bidireccionales; añadir una antena de sentido (sense antenna) modifica el patrón para dejar una nula en una única dirección. Colocar un blindaje electrostático alrededor de un cuadro pequeño elimina el acoplamiento capacitivo desbalanceado con el entorno y profundiza sus nulas. En un cuadro receptor de varias vueltas, el voltaje de salida aumenta incrementando el número de vueltas y/o el área encerrada.',
          ),
        ],
      },
    ],
    keyPoints: [
      {
        label: L('dBi ↔ dBd & ERP/EIRP', 'dBi ↔ dBd y ERP/EIRP'),
        text: L(
          'dBd = dBi − 2.15 (6 dBi = 3.85 dBd). Sum dB gains/losses first, then P × 10^(dB/10): 286 W ERP, 317 W ERP, and 252 W EIRP.',
          'dBd = dBi − 2.15 (6 dBi = 3.85 dBd). Suma dB primero y calcula P × 10^(dB/10): 286 W ERP, 317 W ERP y 252 W EIRP.',
        ),
      },
      {
        label: L('Official Patterns E9-1 & E9-2', 'Patrones oficiales E9-1 y E9-2'),
        text: L(
          'Fig. E9-1 (azimuth): 50° 3-dB beamwidth, 18 dB F/B, 14 dB F/S. Fig. E9-2 (elevation): 7.5° peak angle, 28 dB F/B. Modeling: Method of Moments needs ≥ 10 segments per ½λ.',
          'Fig. E9-1 (acimut): ancho de haz 50°, F/B 18 dB, F/S 14 dB. Fig. E9-2 (elevación): pico a 7.5°, F/B 28 dB. Método de Momentos exige ≥ 10 segmentos por ½λ.',
        ),
      },
      {
        label: L('Phased Verticals & Matching', 'Verticales en fase y adaptación'),
        text: L(
          '½λ/0° = broadside fig-8; ½λ/180° = end-fire fig-8; ¼λ/90° = cardioid. Gamma uses series C (grounded boom/tower); Beta/hairpin needs insulated capacitive element; Q-section Z_Q = √(Z_0×Z_L) → 75 Ω.',
          '½λ/0° = ocho broadside; ½λ/180° = ocho en eje; ¼λ/90° = cardioide. Gamma usa C serie; beta/horquilla exige elemento aislado y capacitivo; sección Q = √(Z_0×Z_L) → 75 Ω.',
        ),
      },
      {
        label: L('Stub Impedance Table', 'Impedancias de stubs'),
        text: L(
          '½λ repeats load (short → low Z); ¼λ inverts load (short → high Z, open → low Z); ⅛λ shorted = inductive X, ⅛λ open = capacitive X.',
          '½λ repite carga (corto → baja Z); ¼λ invierte (corto → alta Z, abierto → baja Z); ⅛λ corto = X inductiva, abierto = X capacitiva.',
        ),
      },
      {
        label: L('Smith Chart Landmarks (E9-3)', 'Referencias de carta de Smith (E9-3)'),
        text: L(
          'Only straight line = resistance axis; outer circle = reactance axis; arcs = constant reactance; added circles = constant SWR; wavelength scales in fractions of electrical λ.',
          'Única recta = eje de resistencia; círculo exterior = eje de reactancia; arcos = reactancia constante; círculos añadidos = SWR constante; escala en fracciones de λ eléctrica.',
        ),
      },
      {
        label: L('Low-Band RX & DF Loops', 'Recepción en bandas bajas y cuadros DF'),
        text: L(
          '160/80 m prioritizes directivity over efficiency; Beverage ≥ 1λ with reverse-absorbing termination; pennant = cardioid single null; electrostatic shield deepens small-loop nulls.',
          'En 160/80 m prima la directividad; Beverage ≥ 1λ absorbe señales traseras; pennant = cardioide con una nula; el blindaje electrostático profundiza nulas.',
        ),
      },
    ],
    watchOut: L(
      'Three E9 mix-ups cost easy points: (1) On Figure E9-2, the first radial mark above 0° is 15°, so the main lobe peaking halfway to that mark is 7.5°—not 15° or 25°; (2) on Figure E9-3, the outer circle is the reactance axis while the horizontal straight line is the resistance axis (easy to flip under exam stress!); and (3) a lossless gain antenna radiates the exact same total power as an isotropic radiator—gain redistributes power, never multiplies it.',
      'Tres confusiones en E9 restan puntos fáciles: (1) en la Figura E9-2, la primera línea radial sobre 0° es 15°, por lo que el pico a mitad de camino está en 7.5°; (2) en la Figura E9-3, el círculo exterior es el eje de reactancia y la recta horizontal es el eje de resistencia—no los inviertas; y (3) una antena con ganancia sin pérdidas irradia exactamente la misma potencia total que un radiador isotrópico.',
    ),
    callout: L(
      'Gain reshapes radiated power, lines rotate impedance around SWR circles, and careful phasing turns simple wires into steerable beams.',
      'La ganancia redistribuye potencia, las líneas rotan impedancias en círculos de SWR y el desfase convierte simples hilos en antenas directivas.',
    ),
  },

  /* =========================================================================
     E0 — SAFETY
     ========================================================================= */
  {
    subelementId: 'E0',
    poolId: 'extra',
    minutes: 6,
    overview: L(
      'Higher power, microwave dishes, and tall towers bring real physical hazards. Subelement E0 covers the updated FCC RF exposure evaluation rules (post-May 2021), human absorption metrics (SAR and MPE), lightning ground rods, and strict 100% tie-off tower-climbing practices.',
      'Mayor potencia, platos de microondas y torres altas conllevan riesgos físicos reales. El subelemento E0 abarca las reglas vigentes de evaluación de exposición a RF de la FCC (posteriores a mayo de 2021), las métricas de absorción humana (SAR y MPE), puesta a tierra contra rayos y prácticas estrictas de escalada con anclaje del 100%.',
    ),
    sections: [
      {
        groups: ['E0A'],
        title: L(
          'RF Exposure Evaluations, SAR, Grounding, and Tower Climbing Safety',
          'Evaluaciones de exposición a RF, SAR, puesta a tierra y seguridad en torres',
        ),
        refs: ['97.13(c)'],
        body: [
          L(
            'Under the updated FCC RF exposure rules in §97.13(c), blanket power-based exemptions are gone: an amateur station (such as one operating on 80 meters) must always undergo an RF exposure evaluation—only hand-held transceivers sold before May 3, 2021 remain exempt. When assessing RF fields reaching a neighbor’s home, you must verify that signals stay below the stricter uncontrolled Maximum Permissible Exposure (MPE) limits. On shared sites with multiple simultaneous transmitters, every operator and licensee whose transmitter contributes 5% or more of its own MPE limit in an area where the total MPE is exceeded shares responsibility for mitigating the over-exposure.',
            'Según las normas vigentes de la FCC (§97.13(c)), ya no existen exenciones generales por potencia: toda estación de radioaficionado (por ejemplo, en 80 metros) debe someterse siempre a una evaluación de exposición a RF, quedando exentos únicamente los transceptores portátiles vendidos antes del 3 de mayo de 2021. Al evaluar los niveles de RF en la casa de un vecino debes garantizar que permanezcan por debajo de los límites de Exposición Máxima Permisible (MPE) para entornos no controlados. En sitios con múltiples transmisores simultáneos, cada transmisor que genere el 5% o más de su límite MPE en zonas donde se supere el límite total comparte la responsabilidad de mitigar la sobreexposición.',
          ),
          L(
            'Biological interaction varies with frequency. Specific Absorption Rate (SAR) measures the rate at which RF energy is absorbed by the human body. FCC human-body MPE limits are most restrictive between 30 MHz and 300 MHz—where whole-body resonance peaks. Below 300 MHz, the FCC enforces separate electric (E) and magnetic (H) field limits for three combined reasons: the body reacts to both E and H fields, ground reflections and scattering cause field strength to vary sharply with location, and E-field and H-field intensity peaks can occur at different spots. At microwave frequencies, the primary RF hazard arises because the high-gain antennas commonly used focus beams into high localized exposure levels.',
            'La interacción biológica depende de la frecuencia. La Tasa de Absorción Específica (SAR) mide la rapidez con la que el cuerpo absorbe energía de RF. Los límites MPE de la FCC son más restrictivos entre 30 y 300 MHz por resonancia del cuerpo entero. Por debajo de 300 MHz existen límites separados para campo eléctrico (E) y magnético (H) porque el cuerpo responde a ambos, las reflexiones y dispersión del suelo hacen variar la intensidad según la ubicación, y los picos de campo E y H pueden producirse en sitios distintos. En microondas, el principal riesgo surge porque las antenas de alta ganancia generan niveles elevados de exposición.',
          ),
          L(
            'Physical station protection completes Extra safety. The primary function of an external earth connection or ground rod is lightning charge dissipation—not fixing a poor antenna counterpoise. Up on an antenna tower, “100% tie-off” requires keeping at least one lanyard attached to the tower at all times while climbing or transitioning. Always clip climbing lanyards to the structural tower legs (never weak cross-bracing or coax), and anchor a shock-absorbing lanyard above the climber’s head level so any slip arrests with the shortest possible free-fall distance.',
            'La protección física completa la seguridad del nivel Extra. La función principal de una conexión externa a tierra o varilla de puesta a tierra es la disipación de cargas de rayos. Al trabajar en torres, el principio de “100% tie-off” exige mantener al menos una eslinga enganchada a la torre en todo momento. Las eslingas deben fijarse siempre a las patas estructurales de la torre (nunca a diagonales delgadas ni a cables), y una eslinga con absorbedor de impacto debe anclarse por encima del nivel de la cabeza del escalador para reducir al mínimo la caída libre.',
          ),
        ],
        table: {
          title: L('Extra Class Safety Benchmarks', 'Parámetros clave de seguridad Amateur Extra'),
          headers: [
            L('Safety Rule / Parameter', 'Regla o parámetro de seguridad'),
            L('Exact Requirement / Value', 'Requisito o valor exacto'),
          ],
          rows: [
            [
              L('RF exposure evaluation (e.g., 80 m)', 'Evaluación de exposición a RF (ej. 80 m)'),
              L('Must always be performed', 'Debe realizarse siempre'),
            ],
            [
              L('Exempt equipment', 'Equipos exentos'),
              L('Hand-held transceivers sold before May 3, 2021', 'Portátiles vendidos antes del 3 de mayo de 2021'),
            ],
            [
              L('Neighbor’s home limit', 'Límite en vivienda de un vecino'),
              L('Below uncontrolled MPE limits', 'Debajo de límites MPE no controlados'),
            ],
            [
              L('Most restrictive human MPE range', 'Rango MPE más restrictivo'),
              L('30 – 300 MHz', '30 – 300 MHz'),
            ],
            [
              L('Multi-transmitter site mitigation', 'Mitigación en sitio multitransmisor'),
              L('Each TX contributing ≥ 5% of its MPE limit', 'Cada TX que aporta ≥ 5% de su límite MPE'),
            ],
            [
              L('SAR / Ground rod', 'SAR / Varilla a tierra'),
              L('Rate RF energy absorbed by body / Lightning charge dissipation', 'Tasa de absorción de energía RF / Disipación de rayos'),
            ],
            [
              L('100% tie-off & lanyard anchoring', 'Anclaje 100% y fijación de eslingas'),
              L('≥ 1 lanyard attached at all times; on tower legs; shock lanyard above head', '≥ 1 eslinga siempre sujeta; en patas de torre; absorbedora sobre la cabeza'),
            ],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('Always Evaluate RF Exposure', 'Evaluar siempre la exposición a RF'),
        text: L(
          'Power-based exemptions ended: always perform an RF exposure evaluation for amateur stations; only handhelds sold before May 3, 2021 are exempt.',
          'Terminaron las exenciones por potencia: evalúa siempre tu estación; solo los portátiles vendidos antes del 3 de mayo de 2021 están exentos.',
        ),
      },
      {
        label: L('30–300 MHz & Separate E/H Limits', '30–300 MHz y límites E/H separados'),
        text: L(
          'MPE limits are strictest at 30–300 MHz; below 300 MHz, E and H are evaluated separately because both affect the body, reflections vary fields locally, and E/H peaks differ in location.',
          'Los límites MPE son más estrictos entre 30 y 300 MHz; debajo de 300 MHz se separan E y H porque ambos afectan al cuerpo, las reflexiones varían los campos y sus picos no coinciden.',
        ),
      },
      {
        label: L('Neighbor & Multi-TX Rules', 'Reglas para vecinos y sitios compartidos'),
        text: L(
          'Keep neighbors under uncontrolled MPE limits; on multi-TX sites, every transmitter ≥ 5% of its MPE limit shares mitigation duty.',
          'Mantén a los vecinos bajo límites MPE no controlados; en sitios compartidos, cada transmisor con ≥ 5% de su límite MPE comparte la mitigación.',
        ),
      },
      {
        label: L('SAR & Microwave Beams', 'SAR y haces de microondas'),
        text: L(
          'SAR measures the rate RF energy is absorbed by body tissue; microwave danger comes from high-gain antennas concentrating RF fields.',
          'SAR mide la rapidez de absorción de energía RF en el cuerpo; en microondas el peligro proviene de antenas de alta ganancia.',
        ),
      },
      {
        label: L('Lightning Ground & 100% Tie-Off', 'Tierra contra rayos y 100% tie-off'),
        text: L(
          'Ground rods primarily dissipate lightning charge; 100% tie-off keeps ≥ 1 lanyard clipped to tower legs at all times, with shock-absorbing lanyards anchored above head level.',
          'La varilla a tierra disipa cargas de rayos; el 100% tie-off mantiene ≥ 1 eslinga en las patas de la torre siempre, y la eslinga con absorbedor por encima de la cabeza.',
        ),
      },
    ],
    watchOut: L(
      'Do not rely on pre-2021 study guides that cite 50 W or 500 W RF exposure exemptions on 80 meters—the 2024–2028 Extra pool explicitly tests that an evaluation must always be performed. Also keep tower lanyard attachment points straight: attach lanyards to tower legs (never cross-braces), and anchor shock-absorbing lanyards above head level, not at waist height.',
      'No te fíes de guías anteriores a 2021 que hablaban de exenciones de 50 W o 500 W en 80 metros: el banco Extra 2024–2028 exige explícitamente realizar siempre la evaluación. Además, recuerda el anclaje correcto en torres: las eslingas van a las patas de la torre y la eslinga con absorbedor de impacto se fija por encima del nivel de la cabeza, nunca a la cintura.',
    ),
    callout: L(
      'Evaluate every transmitter, respect concentrated RF beams, ground for lightning, and never unclip both lanyards on a tower.',
      'Evalúa cada transmisor, respeta los haces concentrados de RF, conecta a tierra contra rayos y nunca sueltes ambas eslingas en una torre.',
    ),
  },
]
