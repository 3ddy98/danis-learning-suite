import { L } from '../../../types'
import type { RadioStudyGuide } from './types'

export const GUIDES_GEN_2: RadioStudyGuide[] = [
  // ===========================================================================
  // G6 — CIRCUIT COMPONENTS (G6A, G6B)
  // ===========================================================================
  {
    subelementId: 'G6',
    poolId: 'general',
    minutes: 6,
    overview: L(
      'Real-world HF and VHF gear relies on components whose behavior changes dramatically with frequency, current, and bias. Here you will master practical ratings for batteries, diodes, passive parts, transistors, vacuum tubes, integrated circuits, ferrite mixes, and RF connectors so you can build, troubleshoot, and upgrade your station with confidence.',
      'Los equipos reales de HF y VHF dependen de componentes cuyo comportamiento cambia drásticamente con la frecuencia, la corriente y la polarización. Aquí dominarás las especificaciones prácticas de baterías, diodos, componentes pasivos, transistores, tubos de vacío, circuitos integrados, núcleos de ferrita y conectores de RF para construir y mantener tu estación con seguridad.',
    ),
    sections: [
      {
        groups: ['G6A'],
        title: L(
          'Batteries, Passive Parts, Semiconductors & Vacuum Tubes',
          'Baterías, componentes pasivos, semiconductores y tubos de vacío',
        ),
        body: [
          L(
            'Portable and emergency HF stations depend heavily on battery chemistry and internal losses. A standard 12-volt lead-acid battery should never be discharged below 10.5 volts if you want maximum service life; deeper discharge accelerates plate sulfation and permanent capacity loss. Across all chemistries, batteries with low internal resistance hold their terminal voltage steady under load, providing the high discharge current required during high-power transmit peaks.',
            'Las estaciones portátiles y de emergencia en HF dependen en gran medida de la química y las pérdidas internas de la batería. Una batería estándar de plomo-ácido de 12 voltios no debe descargarse por debajo de 10.5 voltios para lograr su máxima vida útil; descargarla más acelera la sulfatación y la pérdida permanente de capacidad. En cualquier tecnología, una baja resistencia interna permite entregar altas corrientes de descarga sin caídas severas de tensión al transmitir.',
          ),
          L(
            'At RF, passive components reveal parasitic traits that rarely matter at DC. Wire-wound resistors behave like tiny coils, so their inductance makes RF circuit performance unpredictable and disqualifies them from RF paths. Likewise, every real inductor has stray inter-turn capacitance; operated above its self-resonant frequency (SRF), that capacitance dominates and the inductor becomes capacitive. Among capacitors, electrolytics pack high capacitance into a compact volume for power-supply filtering, whereas low-voltage ceramic capacitors are valued for comparatively low cost in everyday RF bypassing.',
            'En RF, los componentes pasivos muestran efectos parásitos irrelevantes en corriente continua. Las resistencias bobinadas se comportan como pequeñas bobinas cuya inductancia vuelve impredecible el circuito de RF, por lo que no deben usarse allí. Del mismo modo, todo inductor real posee capacitancia parásita entre espiras; por encima de su frecuencia de autorresonancia (SRF), se vuelve capacitivo. Los capacitores electrolíticos ofrecen alta capacitancia en poco volumen para filtrado de fuentes, mientras que los cerámicos de bajo voltaje destacan por su bajo costo comparativo en desacoplo de RF.',
          ),
          L(
            'Active devices control current through junctions, electric fields, or electron beams. A forward-biased silicon junction diode turns on around 0.7 volts, compared to roughly 0.3 volts for a germanium diode. When a bipolar junction transistor (BJT) operates as a digital or relay switch, it toggles cleanly between saturation (fully ON) and cutoff (fully OFF) to minimize wasted heat. In a MOSFET, the gate is separated from the conducting channel by a thin insulating layer, creating ultra-high input impedance. In vacuum-tube amplifiers, the control grid regulates electron flow from cathode to plate, while a screen grid reduces grid-to-plate capacitance to prevent unwanted feedback.',
            'Los dispositivos activos controlan la corriente mediante uniones, campos eléctricos o haces de electrones. Un diodo de unión de silicio en polarización directa conduce alrededor de 0.7 voltios, frente a unos 0.3 voltios en un diodo de germanio. Cuando un transistor bipolar (BJT) trabaja como interruptor, conmuta entre saturación (totalmente encendido) y corte (totalmente apagado) para minimizar el calor disipado. En un MOSFET, la compuerta está separada del canal por una fina capa aislante. En un tubo de vacío, la rejilla de control regula el flujo de electrones entre cátodo y placa, mientras que la rejilla pantalla reduce la capacitancia rejilla-placa para evitar realimentaciones indeseadas.',
          ),
        ],
        table: {
          title: L('Key Component Traits & Thresholds (G6A)', 'Propiedades y umbrales clave de componentes (G6A)'),
          headers: [
            L('Component', 'Componente'),
            L('Exam Spec / Trait', 'Dato / rasgo clave'),
            L('Practical Behavior', 'Comportamiento práctico'),
          ],
          rows: [
            [
              L('12 V lead-acid battery', 'Batería plomo-ácido 12 V'),
              L('Min 10.5 V; low R_int', 'Mín. 10.5 V; baja R_int'),
              L('Protects battery life; delivers high discharge current', 'Protege la vida útil; entrega alta corriente de descarga'),
            ],
            [
              L('Germanium vs. silicon diode', 'Diodo de germanio vs. silicio'),
              L('≈ 0.3 V vs. ≈ 0.7 V', '≈ 0.3 V vs. ≈ 0.7 V'),
              L('Forward conduction threshold voltage', 'Tensión umbral de conducción directa'),
            ],
            [
              L('Electrolytic vs. ceramic cap', 'Electrolítico vs. cerámico'),
              L('High C/volume vs. low cost', 'Alta C/volumen vs. bajo costo'),
              L('Power-supply bulk filtering vs. low-voltage RF bypass', 'Filtrado de fuentes vs. desacoplo económico de RF'),
            ],
            [
              L('Wire-wound resistor / coil > SRF', 'Resistencia bobinada / bobina > SRF'),
              L('Parasitic L / becomes capacitive', 'L parásita / se vuelve capacitiva'),
              L('Avoid wire-wound in RF; coils invert reactance above SRF', 'Evitar bobinadas en RF; la bobina actúa como capacitor sobre SRF'),
            ],
            [
              L('BJT switch / MOSFET', 'BJT interruptor / MOSFET'),
              L('Saturation & cutoff / insulated gate', 'Saturación y corte / compuerta aislada'),
              L('Low switch loss; thin oxide layer separates gate from channel', 'Baja pérdida en conmutación; fina capa aislante en compuerta'),
            ],
            [
              L('Vacuum tube grids', 'Rejillas del tubo de vacío'),
              L('Control grid & screen grid', 'Rejilla de control y de pantalla'),
              L('Control grid regulates current; screen cuts grid-plate C', 'Control regula flujo de electrones; pantalla reduce C rejilla-placa'),
            ],
          ],
        },
      },
      {
        groups: ['G6B'],
        title: L(
          'Integrated Circuits, Displays, Ferrites & RF Connectors',
          'Circuitos integrados, indicadores, ferritas y conectores de RF',
        ),
        body: [
          L(
            'Modern transceivers combine analog, digital, and microwave silicon on compact boards. An integrated circuit operational amplifier (op-amp) is an analog device used for audio filtering, metering, and buffering, whereas CMOS digital logic ICs are prized over older TTL chips for their low power consumption. At UHF and microwave frequencies, a Monolithic Microwave Integrated Circuit (MMIC) packs a complete broadband amplifier onto a single chip. On front panels, every light-emitting diode (LED) must be forward biased to emit light, usually with a series resistor limiting current.',
            'Los transceptores modernos combinan electrónica analógica, digital y de microondas en placas compactas. Un amplificador operacional integrado (op-amp) es un dispositivo analógico usado para filtrado de audio y acondicionamiento, mientras que los circuitos digitales CMOS superan a los TTL clásicos por su bajo consumo de energía. En UHF y microondas, un MMIC (Monolithic Microwave Integrated Circuit) integra una etapa amplificadora de banda ancha en un solo encapsulado. En los paneles frontales, un LED debe estar polarizado directamente para emitir luz.',
          ),
          L(
            'Ferrite materials solve two everyday amateur radio challenges: building compact inductors and choking stray RF. A ferrite core’s performance across different frequencies depends on the composition, or "mix," of magnetic materials formulated into it (such as Mix 31, 43, or 61). Winding wire on a ferrite-core toroid delivers three major benefits at once: large inductance values in small spaces, magnetic properties tailored to a target frequency range, and self-shielding because most of the magnetic field stays contained inside the core. Clamped around coaxial cable, a ferrite bead or core suppresses unwanted common-mode RF current on the outer shield by creating a high impedance in that current’s path.',
            'Los materiales de ferrita resuelven dos retos diarios en radioafición: construir inductores compactos y bloquear corrientes parásitas de RF. El rendimiento de un núcleo de ferrita en distintas frecuencias depende de la composición o «mezcla» (mix) de sus materiales. Enrollar alambre sobre un toroide de ferrita ofrece tres ventajas simultáneas: valores altos de inductancia en poco espacio, propiedades magnéticas optimizadas para un rango de frecuencias específico y autoblindaje, ya que casi todo el campo magnético queda confinado en el núcleo. Alrededor de un cable coaxial, un núcleo o perla de ferrita atenúa la corriente de RF en modo común sobre la malla creando una alta impedancia en su trayectoria.',
          ),
          L(
            'Choosing the right connector preserves low SWR as frequency climbs. A standard 50-ohm BNC bayonet connector operates cleanly with low SWR up to about 4 GHz, while a small threaded SMA connector handles compact handheld, SDR, and microwave links up to several GHz. For outdoor VHF, UHF, and microwave feed lines, the moisture-resistant threaded Type N connector maintains constant impedance up to 10 GHz. Save RCA Phono connectors strictly for low-frequency audio or DC control lines (such as PTT keying or ALC) on the rear panel of a transceiver.',
            'Elegir el conector correcto conserva una SWR baja al subir de frecuencia. Un conector BNC de bayoneta de 50 Ω opera con baja SWR hasta aproximadamente 4 GHz, mientras que el pequeño conector roscado SMA sirve hasta varios GHz en portátiles, SDR y módulos de microondas. Para líneas exteriores en VHF, UHF y microondas, el conector tipo N es resistente a la humedad y útil hasta 10 GHz. Los conectores RCA Phono se reservan para señales de baja frecuencia (audio) o control en corriente continua en el transceptor.',
          ),
        ],
        table: {
          title: L('Connectors, ICs & Ferrites Quick Reference (G6B)', 'Referencia rápida de conectores, CI y ferritas (G6B)'),
          headers: [
            L('Connector / Device', 'Conector / dispositivo'),
            L('Frequency / Class', 'Frecuencia / tipo'),
            L('Signature Feature', 'Característica distintiva'),
          ],
          rows: [
            [
              L('50 Ω BNC', 'BNC de 50 Ω'),
              L('Up to 4 GHz', 'Hasta 4 GHz'),
              L('Quick bayonet lock; low SWR through low microwave', 'Cierre rápido de bayoneta; baja SWR hasta microondas bajas'),
            ],
            [
              L('Type N', 'Tipo N'),
              L('Up to 10 GHz', 'Hasta 10 GHz'),
              L('Threaded, moisture-resistant precision RF connector', 'Conector de RF roscado y resistente a la humedad'),
            ],
            [
              L('SMA', 'SMA'),
              L('Up to several GHz', 'Hasta varios GHz'),
              L('Small threaded RF connector for HTs, SDRs & modules', 'Pequeño conector roscado para portátiles, SDR y módulos'),
            ],
            [
              L('RCA Phono', 'RCA Phono'),
              L('Low frequency / DC', 'Baja frecuencia / DC'),
              L('Audio, PTT keying, and ALC connections to a transceiver', 'Conexiones de audio, PTT y ALC en el transceptor'),
            ],
            [
              L('MMIC / Op-amp / CMOS', 'MMIC / Op-amp / CMOS'),
              L('Microwave / Analog / Digital', 'Microondas / Analógico / Digital'),
              L('Monolithic microwave IC; analog IC; low-power logic vs. TTL', 'CI monolítico de microondas; CI analógico; bajo consumo frente a TTL'),
            ],
            [
              L('Ferrite toroid / choke', 'Toroide / choque de ferrita'),
              L('Set by material "mix"', 'Definido por la «mezcla»'),
              L('High L, self-contained field; adds impedance to common-mode RF', 'Alta L, campo confinado; crea impedancia contra RF en modo común'),
            ],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('Lead-Acid Floor', 'Límite plomo-ácido'),
        text: L(
          'Stop discharging a standard 12 V lead-acid battery at 10.5 V for maximum life; low internal resistance enables high discharge current.',
          'Detén la descarga de una batería de plomo-ácido de 12 V en 10.5 V para máxima vida útil; baja resistencia interna permite alta corriente de descarga.',
        ),
      },
      {
        label: L('Diode Thresholds', 'Umbrales de diodos'),
        text: L(
          'Remember 0.3 V for germanium diodes and 0.7 V for silicon junction diodes; an LED must be forward biased to glow.',
          'Recuerda 0.3 V para diodos de germanio y 0.7 V para diodos de silicio; un LED debe estar polarizado en directa para emitir luz.',
        ),
      },
      {
        label: L('Parasitic RF Traps', 'Trampas parásitas en RF'),
        text: L(
          'Never use wire-wound resistors in RF circuits (parasitic inductance), and remember an inductor turns capacitive above its self-resonant frequency.',
          'No uses resistencias bobinadas en circuitos de RF (inductancia parásita) y recuerda que un inductor se vuelve capacitivo sobre su frecuencia de autorresonancia.',
        ),
      },
      {
        label: L('Switching & Grids', 'Conmutación y rejillas'),
        text: L(
          'A BJT switch operates in saturation and cutoff; a MOSFET has an insulated gate; in a tube, the control grid modulates flow and the screen grid cuts grid-to-plate capacitance.',
          'Un BJT interruptor opera en saturación y corte; el MOSFET tiene compuerta aislada; en un tubo, la rejilla de control regula el flujo y la pantalla reduce la capacitancia rejilla-placa.',
        ),
      },
      {
        label: L('RF Connector Ladder', 'Escala de conectores RF'),
        text: L(
          'RCA Phono = low-frequency/DC, BNC = up to 4 GHz, SMA = small threaded to several GHz, Type N = moisture-resistant up to 10 GHz.',
          'RCA Phono = baja frecuencia/DC, BNC = hasta 4 GHz, SMA = roscado compacto hasta varios GHz, Tipo N = resistente a la humedad hasta 10 GHz.',
        ),
      },
    ],
    watchOut: L(
      'Watch for two frequent exam mix-ups in G6: first, do not swap the 0.3 V germanium and 0.7 V silicon diode forward drops or confuse a MOSFET’s insulated gate with a JFET’s reverse-biased junction. Second, on connectors, remember BNC tops out at 4 GHz while Type N reaches 10 GHz — and a ferrite choke stops common-mode RF on coax by adding series impedance, NOT by shorting the shield to ground.',
      'Evita dos confusiones muy comunes en G6: no intercambies las caídas directas de 0.3 V (germanio) y 0.7 V (silicio) ni confundas la compuerta aislada del MOSFET con una unión polarizada en inversa. En conectores, recuerda que el BNC llega a 4 GHz y el tipo N a 10 GHz; además, una ferrita frena la RF en modo común agregando impedancia en serie, no derivando la malla a tierra.',
    ),
    callout: L(
      'Check parasitic inductance, ferrite mix, and connector ratings — clean RF starts with the right part.',
      'Cuida la inductancia parásita, la mezcla de ferrita y el conector correcto: la RF limpia nace en los componentes.',
    ),
  },

  // ===========================================================================
  // G7 — PRACTICAL CIRCUITS (G7A, G7B, G7C) + FIGURE G7-1
  // ===========================================================================
  {
    subelementId: 'G7',
    poolId: 'general',
    minutes: 8,
    overview: L(
      'This subelement connects individual parts into working radio blocks: AC-to-DC power supplies, schematic reading with Figure G7-1, linear and Class C amplifiers, digital logic, filters, and modern SDR architecture. Understanding how signal energy flows through each stage makes both exam diagrams and real transceiver block manuals intuitive.',
      'Este subelemento une componentes individuales en bloques funcionales de radio: fuentes de alimentación, lectura esquemática con la Figura G7-1, amplificadores lineales y clase C, lógica digital, filtros y arquitectura SDR moderna. Entender el flujo de la señal en cada etapa vuelve intuitivos tanto los diagramas del examen como los manuales de cualquier transceptor.',
    ),
    sections: [
      {
        groups: ['G7A'],
        title: L(
          'Power Supplies & Schematic Symbols (Figure G7-1)',
          'Fuentes de alimentación y símbolos esquemáticos (Figura G7-1)',
        ),
        body: [
          L(
            'Every AC-powered rig relies on rectification and filtering to turn alternating mains power into smooth DC. A half-wave rectifier requires only one diode and conducts during 180° (half) of each AC cycle. A full-wave rectifier converts all 360° of the AC cycle; one classic configuration uses two diodes with a center-tapped transformer (while a four-diode bridge needs no center tap). Connected to a resistive load without filtering, a full-wave rectifier outputs a series of DC pulses at twice the AC input frequency (120 Hz from 60 Hz mains), making smoothing much easier.',
            'Todo equipo alimentado desde la red requiere rectificación y filtrado para convertir la corriente alterna en DC estable. Un rectificador de media onda usa solo un diodo y aprovecha 180° (medio ciclo) de la onda AC. Un rectificador de onda completa convierte los 360° completos; un diseño clásico emplea dos diodos con un transformador de derivación central. Sin filtro sobre una carga resistiva, la salida de onda completa es una serie de pulsos DC al doble de la frecuencia AC de entrada (120 Hz a partir de 60 Hz).',
          ),
          L(
            'To smooth those pulses into quiet DC, power-supply filter networks combine capacitors and inductors (chokes). A bleeder resistor connected across the filter capacitors provides critical safety by discharging stored high voltage once AC power is turned off. Compared to heavy 60 Hz linear supplies, a switchmode power supply (SMPS) operates at high switching frequencies, which allows much smaller, lighter transformers and filter components while keeping efficiency high.',
            'Para alisar esos pulsos en DC limpia, las redes de filtrado combinan capacitores e inductores. Una resistencia de descarga (bleeder) en paralelo con los capacitores de filtro cumple una función vital de seguridad: descarga los capacitores cuando se retira la alimentación. Frente a una fuente lineal pesada, una fuente conmutada (switchmode) opera a alta frecuencia, lo que permite usar transformadores y componentes de filtrado mucho más pequeños y ligeros.',
          ),
          L(
            'Schematic fluency is tested directly on Figure G7-1 — a complete varactor-tuned JFET Hartley oscillator followed by an NPN buffer amplifier. Look closely at the arrow directions and core lines: an N-channel JFET (Symbol 1) has its gate arrow pointing inward, an NPN bipolar transistor (Symbol 2) has its emitter arrow pointing outward, a Zener diode (Symbol 5) shows bent cathode wings clamping the +DC rail, a solid-core transformer (Symbol 6) draws parallel core lines between windings, and a tapped inductor (Symbol 7) taps an intermediate coil turn to provide feedback.',
            'La lectura de esquemas se evalúa directamente en la Figura G7-1: un oscilador Hartley con JFET sintonizado por varactor seguido de un amplificador separador NPN. Observa con atención las flechas y líneas de núcleo: el FET (Símbolo 1) apunta hacia el canal, el transistor NPN (Símbolo 2) apunta hacia afuera en el emisor, el diodo Zener (Símbolo 5) muestra alas dobladas regulando el riel +DC, el transformador de núcleo sólido (Símbolo 6) tiene líneas paralelas entre bobinados y el inductor con derivación (Símbolo 7) extrae una toma intermedia para realimentación.',
          ),
        ],
        table: {
          title: L('Power Supply Rectifiers & Stages (G7A)', 'Rectificadores y etapas de fuentes de poder (G7A)'),
          headers: [
            L('Circuit / Part', 'Circuito / componente'),
            L('Key Structure', 'Estructura clave'),
            L('Output / Role', 'Salida / función'),
          ],
          rows: [
            [
              L('Half-wave rectifier', 'Rectificador de media onda'),
              L('1 diode (180° of AC cycle)', '1 diodo (180° del ciclo AC)'),
              L('Pulsating DC at 1× AC line frequency', 'DC pulsante a 1× la frecuencia de línea AC'),
            ],
            [
              L('Full-wave rectifier', 'Rectificador de onda completa'),
              L('2 diodes + center-tapped transformer (360°)', '2 diodos + transf. con tap central (360°)'),
              L('DC pulses at 2× AC input frequency', 'Pulsos DC al doble de la frecuencia AC de entrada'),
            ],
            [
              L('Filter network', 'Red de filtrado'),
              L('Capacitors and inductors', 'Capacitores e inductores'),
              L('Smooths rectified ripple into steady DC', 'Alisa el rizado rectificado en DC estable'),
            ],
            [
              L('Bleeder resistor', 'Resistencia bleeder (descarga)'),
              L('Resistor across filter capacitors', 'Resistencia en paralelo con los filtros'),
              L('Discharges filter capacitors when power is removed', 'Descarga los capacitores de filtro al apagar la fuente'),
            ],
            [
              L('Switchmode supply (SMPS)', 'Fuente conmutada (SMPS)'),
              L('High-frequency switching stage', 'Etapa de conmutación de alta frecuencia'),
              L('Allows much smaller transformers and filter parts than linear', 'Permite transformadores y filtros mucho más pequeños que una lineal'),
            ],
          ],
        },
        figure: {
          id: 'G7-1',
          caption: L(
            'Official NCVEC Figure G7-1: Varactor-tuned FET Hartley oscillator and NPN RF buffer amplifier. Memorize every tested symbol (1, 2, 5, 6, 7) and recognize the surrounding parts.',
            'Figura oficial NCVEC G7-1: Oscilador Hartley con FET sintonizado por varactor y etapa separadora NPN. Memoriza cada símbolo evaluado (1, 2, 5, 6, 7) y reconoce los demás componentes.',
          ),
          callouts: [
            L(
              'Symbol 1 — Field Effect Transistor (FET, N-channel JFET): core active oscillator stage (gate arrow points inward). [Tested: G7A09]',
              'Símbolo 1 — Transistor de efecto de campo (FET, JFET canal N): etapa activa principal del oscilador (flecha de compuerta hacia adentro). [Evaluado: G7A09]',
            ),
            L(
              'Symbol 2 — NPN junction transistor: RF output/buffer amplifier (emitter arrow points outward, "Not Pointing iN"). [Tested: G7A11]',
              'Símbolo 2 — Transistor de unión NPN: amplificador de salida/separador de RF (flecha del emisor apuntando hacia afuera). [Evaluado: G7A11]',
            ),
            L(
              'Symbol 3 — PN junction diode: clamps/biases the FET gate to ground.',
              'Símbolo 3 — Diodo de unión PN: fija o limita la polarización de compuerta del FET hacia tierra.',
            ),
            L(
              'Symbol 4 — Varactor (variable-capacitance) diode: voltage-controlled tuning capacitor for the oscillator tank.',
              'Símbolo 4 — Diodo varactor (capacitancia variable): ajusta electrónicamente la frecuencia del circuito tanque.',
            ),
            L(
              'Symbol 5 — Zener diode: reverse-biased shunt regulator stabilizing the +DC voltage fed to the oscillator. [Tested: G7A10]',
              'Símbolo 5 — Diodo Zener: regulador en paralelo polarizado en inversa que estabiliza la tensión +DC del oscilador. [Evaluado: G7A10]',
            ),
            L(
              'Symbol 6 — Solid-core transformer: parallel lines between coils denote a magnetic core coupling RF to OUT. [Tested: G7A12]',
              'Símbolo 6 — Transformador de núcleo sólido: las líneas paralelas entre bobinados indican núcleo magnético hacia OUT. [Evaluado: G7A12]',
            ),
            L(
              'Symbol 7 — Tapped inductor: coil with an intermediate tap feeding the FET source to sustain Hartley oscillation. [Tested: G7A13]',
              'Símbolo 7 — Inductor con derivación (tapped): bobina con toma intermedia hacia la fuente del FET para realimentación Hartley. [Evaluado: G7A13]',
            ),
            L(
              'Symbols 8, 9, 10 & 11 — Supporting parts: 8 = supply bypass capacitor; 9 = fixed emitter resistor; 10 = RF coupling capacitor; 11 = tuning potentiometer.',
              'Símbolos 8, 9, 10 y 11 — Componentes auxiliares: 8 = capacitor de desacoplo; 9 = resistencia fija de emisor; 10 = capacitor de acoplamiento; 11 = potenciómetro de sintonía.',
            ),
          ],
        },
      },
      {
        groups: ['G7B'],
        title: L(
          'Amplifier Classes, Oscillators & Digital Logic',
          'Clases de amplificadores, osciladores y lógica digital',
        ),
        body: [
          L(
            'Amplifiers trade linearity against electrical efficiency. A linear amplifier preserves the shape of its input waveform — mandatory for amplitude-varying voice modes like AM and SSB. In a Class A amplifier, the active device conducts 100% of the signal cycle, giving clean linearity at the cost of low efficiency. At the opposite extreme, a Class C amplifier conducts for less than half the cycle and achieves the highest efficiency of standard amplifier classes, but its severe waveform clipping makes it suitable only for constant-envelope modulated modes such as FM (or CW), never AM or SSB.',
            'Los amplificadores equilibran linealidad frente a eficiencia eléctrica. Un amplificador lineal preserva fielmente la forma de onda de entrada, algo indispensable para modos cuya amplitud varía como AM y SSB. En clase A, el dispositivo amplificador conduce durante el 100% del ciclo: excelente linealidad, pero baja eficiencia. En el extremo opuesto, la clase C logra la máxima eficiencia, pero su recorte de forma de onda solo permite amplificar señales moduladas de envolvente constante como FM (o CW), nunca AM ni SSB.',
          ),
          L(
            'To measure how much DC power actually turns into radiated RF instead of heat, calculate RF power amplifier efficiency as RF output power divided by DC input power (Efficiency = P_RF ÷ P_DC). High-gain RF amplifiers can also feed energy back from output to input through internal device capacitance and break into unwanted oscillation; neutralizing an amplifier cancels that internal feedback to eliminate self-oscillations. Conversely, when we intentionally want a steady sine wave, a sine-wave oscillator pairs a frequency-selective filter with an amplifier in a positive feedback loop — and in an LC oscillator, the resonant inductance and capacitance of the tank circuit determine the operating frequency.',
            'Para cuantificar cuánta potencia DC se convierte en RF útil en lugar de calor, la eficiencia de un amplificador de potencia de RF se determina dividiendo la potencia de salida de RF entre la potencia de entrada de DC (P_RF ÷ P_DC). Si una etapa de RF realimenta energía por su capacitancia interna, la neutralización cancela esa realimentación para eliminar autooscilaciones. Por el contrario, cuando deseamos generar una onda senoidal estable, un oscilador combina un filtro y un amplificador en un lazo de realimentación; en un oscilador LC, la inductancia y capacitancia del circuito tanque fijan la frecuencia.',
          ),
          L(
            'Digital building blocks handle frequency control, keyers, and transceiver menus. A two-input AND gate produces a HIGH output only when both inputs are HIGH. Flip-flops linked as a binary counter step through 2ⁿ states for n bits, so a 3-bit binary counter has 2³ = 8 distinct states (000 through 111). Arranged differently, a shift register is a clocked array of flip-flop circuits that passes data one step at a time along the chain — essential for serial-to-parallel conversion and digital timing.',
            'Los bloques digitales gobiernan sintetizadores, manipuladores y menús del equipo. Una compuerta AND de dos entradas produce salida ALTA solo cuando ambas entradas están ALTAS. Un contador binario de n bits recorre 2ⁿ estados, de modo que un contador binario de 3 bits tiene 2³ = 8 estados distintos (de 000 a 111). Un registro de desplazamiento (shift register) es un arreglo sincronizado por reloj que transfiere datos paso a paso a lo largo de la cadena, clave para convertir entre datos serie y paralelo.',
          ),
        ],
        table: {
          title: L('Amplifiers, Oscillators & Logic Summary (G7B)', 'Resumen de amplificadores, osciladores y lógica (G7B)'),
          headers: [
            L('Stage / Block', 'Etapa / bloque'),
            L('Defining Rule', 'Regla definitoria'),
            L('Exam Takeaway', 'Clave de examen'),
          ],
          rows: [
            [
              L('Linear / Class A amp', 'Amplificador lineal / Clase A'),
              L('Preserves waveform; 100% conduction', 'Preserva la onda; conducción 100%'),
              L('Required for SSB & AM; lowest efficiency', 'Obligatorio para SSB y AM; menor eficiencia'),
            ],
            [
              L('Class C amp', 'Amplificador Clase C'),
              L('Highest efficiency (<180° conduction)', 'Máxima eficiencia (<180° de conducción)'),
              L('Appropriate for FM (constant envelope), never SSB', 'Adecuado para FM (envolvente constante), nunca SSB'),
            ],
            [
              L('Efficiency & Neutralization', 'Eficiencia y neutralización'),
              L('P_RF_out ÷ P_DC_in; cancels feedback', 'P_RF_sal ÷ P_DC_ent; cancela realimentación'),
              L('Neutralizing eliminates amplifier self-oscillations', 'Neutralizar elimina las autooscilaciones del amplificador'),
            ],
            [
              L('Sine-wave / LC oscillator', 'Oscilador senoidal / LC'),
              L('Filter + amplifier in feedback loop', 'Filtro + amplificador en lazo de realimentación'),
              L('LC tank inductance & capacitance set frequency', 'La L y C del circuito tanque fijan la frecuencia'),
            ],
            [
              L('AND gate / 3-bit counter / Shift reg.', 'AND / contador 3 bits / reg. despl.'),
              L('Both HIGH / 2³ = 8 states / clocked steps', 'Ambas ALTAS / 2³ = 8 estados / pasos de reloj'),
              L('Core combinational & sequential digital blocks', 'Bloques combinacionales y secuenciales esenciales'),
            ],
          ],
        },
      },
      {
        groups: ['G7C'],
        title: L(
          'Transceiver Architecture, Filters, DDS & Software-Defined Radio',
          'Arquitectura de transceptores, filtros, DDS y radio definida por software',
        ),
        body: [
          L(
            'Tracing a single-sideband (SSB) transceiver reveals how clean voice signals are created and recovered. On transmit, a balanced modulator mixes audio with a carrier while suppressing the carrier itself, outputting double-sideband (DSB) modulated RF; a sharp sideband filter then selects just one sideband (USB or LSB). At the transmitter output, an impedance matching transformer presents the proper impedance to both the final stage and the feed line. On receive, a product detector mixes the SSB intermediate frequency with a local carrier to extract the original audio. Overall receiver sensitivity hinges on three combined factors: input amplifier gain, input amplifier noise figure, and demodulator stage bandwidth.',
            'Seguir la ruta de un transceptor de banda lateral única (SSB) aclara cómo se generan y recuperan señales limpias. En transmisión, un modulador balanceado suprime la portadora y produce RF modulada de doble banda lateral; enseguida, un filtro selecciona una sola banda lateral (USB o LSB). A la salida, un transformador de adaptación de impedancia presenta la impedancia deseada al transmisor y a la línea. En recepción, un detector de producto extrae la señal modulada de SSB. La sensibilidad total del receptor depende de tres parámetros: la ganancia del amplificador de entrada, su figura de ruido y el ancho de banda de la etapa demoduladora.',
          ),
          L(
            'Filter specifications describe how cleanly a radio isolates your desired signal from adjacent QRM. Insertion loss measures unwanted attenuation inside the filter’s passband, whereas ultimate rejection specifies the filter’s maximum ability to block signals far outside the passband. For a low-pass filter, the cutoff frequency is the point above which output power drops below half (−3 dB) of the input power; similarly, a band-pass filter’s bandwidth is measured between its upper and lower half-power (−3 dB) frequencies.',
            'Las especificaciones de un filtro cuantifican qué tan bien separa la señal deseada de la interferencia adyacente. La pérdida de inserción mide la atenuación dentro de la banda de paso, mientras que el rechazo último especifica la máxima capacidad del filtro para atenuar señales fuera de banda. En un filtro pasa-bajos, la frecuencia de corte es aquella por encima de la cual la potencia de salida cae a menos de la mitad (−3 dB) de la entrada; en un filtro pasa-banda, el ancho de banda se mide entre las frecuencias superior e inferior de media potencia (−3 dB).',
          ),
          L(
            'Digital synthesis and software-defined radio (SDR) replace bulky analog coils with math. A direct digital synthesizer (DDS) delivers a continuously variable output frequency with the stability of a crystal oscillator. Digital signal processing (DSP) filters outshine analog filters because software can create a wide range of filter bandwidths and skirt shapes on demand. In a full SDR, software performs filtering, detection, and modulation using two RF paths — In-phase (I) and Quadrature (Q) — offset by exactly 90°. That 90° I-Q architecture lets software generate or demodulate virtually every type of modulation cleanly.',
            'La síntesis digital y la radio definida por software (SDR) reemplazan etapas analógicas rígidas por cálculo digital. Un sintetizador digital directo (DDS) produce una frecuencia variable con la estabilidad de un oscilador de cristal. Un filtro de procesamiento digital de señales (DSP) supera a uno analógico porque permite crear una amplia variedad de anchos de banda y formas de filtro. En un SDR, el software realiza filtrado, detección y modulación mediante señales I y Q desfasadas exactamente 90° entre sí, lo que permite crear todo tipo de modulación con el procesamiento adecuado.',
          ),
        ],
        table: {
          title: L('Transceiver Stages, Filter Metrics & SDR (G7C)', 'Etapas del transceptor, métricas de filtros y SDR (G7C)'),
          headers: [
            L('Stage / Term', 'Etapa / término'),
            L('Function / Definition', 'Función / definición'),
            L('Exam Fact', 'Dato de examen'),
          ],
          rows: [
            [
              L('Balanced modulator + Filter', 'Modulador balanceado + Filtro'),
              L('Produces DSB suppressed carrier → isolates 1 sideband', 'Genera DSB sin portadora → aísla 1 banda lateral'),
              L('Core filter-method SSB generator', 'Generador SSB clásico por método de filtro'),
            ],
            [
              L('Product detector', 'Detector de producto'),
              L('Demodulates SSB / CW in a receiver', 'Demodula SSB / CW en un receptor'),
              L('Extracts audio by reinserting a local carrier', 'Extrae la señal modulada reinsertando portadora'),
            ],
            [
              L('Insertion loss vs. Ultimate rej.', 'Pérdida de inserción vs. Rechazo último'),
              L('Passband attenuation vs. max stopband rejection', 'Atenuación en banda de paso vs. máximo rechazo externo'),
              L('Cutoff / BP bandwidth measured at half-power (−3 dB)', 'Corte y ancho de banda medidos a media potencia (−3 dB)'),
            ],
            [
              L('DDS & DSP filter', 'DDS y filtro DSP'),
              L('Crystal-stable tunable LO / flexible filter shapes', 'Oscilador sintonizable estable / formas de filtro flexibles'),
              L('Replaces fixed hardware LC/crystal constraints', 'Supera limitaciones rígidas de filtros analógicos'),
            ],
            [
              L('SDR & I-Q signals', 'SDR y señales I-Q'),
              L('90° phase difference between I and Q paths', 'Desfase de 90° entre señales I y Q'),
              L('Software handles filtering, detection & all modulations', 'Software realiza filtrado, detección y toda modulación'),
            ],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('Rectifier Angles & Ripple', 'Ángulos y rizado rectificado'),
        text: L(
          'Half-wave uses 1 diode (180°); full-wave uses 2 diodes + center-tapped transformer (360°) and outputs DC pulses at 2× AC frequency.',
          'Media onda usa 1 diodo (180°); onda completa usa 2 diodos y transformador con tap central (360°), generando pulsos DC al doble de la frecuencia AC.',
        ),
      },
      {
        label: L('Figure G7-1 Big Five', 'Los cinco de la Figura G7-1'),
        text: L(
          'Symbol 1 = FET, Symbol 2 = NPN transistor, Symbol 5 = Zener diode, Symbol 6 = solid-core transformer, Symbol 7 = tapped inductor.',
          'Símbolo 1 = FET, Símbolo 2 = transistor NPN, Símbolo 5 = diodo Zener, Símbolo 6 = transformador de núcleo sólido, Símbolo 7 = inductor con derivación.',
        ),
      },
      {
        label: L('Class A vs. Class C', 'Clase A frente a Clase C'),
        text: L(
          'Class A conducts 100% for linear SSB/AM; Class C gives top efficiency for FM only; efficiency = RF output ÷ DC input.',
          'Clase A conduce el 100% para SSB/AM lineal; Clase C logra la mayor eficiencia solo en FM; eficiencia = salida RF ÷ entrada DC.',
        ),
      },
      {
        label: L('Filter Vocabulary', 'Vocabulario de filtros'),
        text: L(
          'Insertion loss = passband loss; cutoff & band-pass bandwidth = half-power (−3 dB) points; ultimate rejection = maximum out-of-band rejection.',
          'Pérdida de inserción = atenuación en banda de paso; corte y ancho de banda = puntos de media potencia (−3 dB); rechazo último = rechazo máximo fuera de banda.',
        ),
      },
      {
        label: L('SDR Quadrature Magic', 'Cuadratura I-Q en SDR'),
        text: L(
          'I and Q RF signals sit 90° apart in phase, letting SDR software perform filtering, detection, and any type of modulation.',
          'Las señales I y Q tienen 90° de desfase, permitiendo que el software SDR realice filtrado, detección y cualquier tipo de modulación.',
        ),
      },
    ],
    watchOut: L(
      'Three G7 traps snag hasty readers: (1) on Figure G7-1, do not confuse Symbol 3 (ordinary diode) or Symbol 4 (varactor diode) with Symbol 5 (Zener diode on the +DC rail); (2) a Class C amplifier can NEVER amplify an SSB or AM voice signal linearly — only constant-envelope FM; and (3) a balanced modulator produces double-sideband RF first — the separate sideband filter is what turns it into SSB.',
      'Tres trampas de G7 engañan con frecuencia: (1) en la Figura G7-1, no confundas el Símbolo 3 (diodo común) ni el Símbolo 4 (varactor) con el Símbolo 5 (diodo Zener en el riel +DC); (2) un amplificador Clase C jamás sirve para voz SSB o AM lineal, solo para FM de envolvente constante; y (3) un modulador balanceado entrega doble banda lateral, siendo el filtro posterior el que extrae una sola banda lateral.',
    ),
    callout: L(
      'Master Figure G7-1, Class A vs. C, half-power filter points, and 90° I-Q SDR blocks.',
      'Domina la Figura G7-1, Clase A vs. C, los puntos de media potencia y los bloques I-Q de 90° en SDR.',
    ),
  },

  // ===========================================================================
  // G8 — SIGNALS AND EMISSIONS (G8A, G8B, G8C)
  // ===========================================================================
  {
    subelementId: 'G8',
    poolId: 'general',
    minutes: 9,
    overview: L(
      'Every contact you make on HF or VHF rides on a modulated RF carrier whose bandwidth, duty cycle, and purity affect everyone on the band. This guide demystifies analog and digital modulation, link budgets, superheterodyne mixing, Carson’s FM bandwidth rule, odd-order intermodulation, and today’s workhorse digital modes like FT8, WSPR, PSK31, and DMR.',
      'Cada comunicado en HF o VHF viaja sobre una portadora de RF modulada cuyo ancho de banda, ciclo de trabajo y limpieza afectan a toda la banda. Esta guía aclara la modulación analógica y digital, el balance de enlace, la mezcla heterodina, el ancho de banda de FM, la intermodulación impar y los modos digitales clave como FT8, WSPR, PSK31 y DMR.',
    ),
    sections: [
      {
        groups: ['G8A'],
        title: L(
          'Modulation Principles, Overmodulation & Link Budgets',
          'Principios de modulación, sobremodulación y balance de enlace',
        ),
        body: [
          L(
            'Every analog modulation scheme alters one property of a carrier wave. Amplitude modulation (AM) varies the instantaneous power level of the RF carrier, and connecting the peaks of those RF cycles traces the modulation envelope. Single sideband (SSB) strips away the carrier and redundant second sideband, giving the narrowest bandwidth of any phone emission. Angle modulation keeps amplitude steady: frequency modulation (FM) changes the instantaneous frequency, while phase modulation (PM) shifts the phase angle — for instance, wiring a reactance modulator to a transmitter RF amplifier stage produces phase modulation.',
            'Cada modulación analógica altera una propiedad de la portadora. La modulación en amplitud (AM) varía el nivel de potencia instantánea de la RF, y al unir los picos de la señal modulada se obtiene la envolvente de modulación. La banda lateral única (SSB) elimina la portadora y una banda lateral, logrando el ancho de banda más angosto entre las emisiones de telefonía. En modulación angular, la FM cambia la frecuencia instantánea y la PM modifica el ángulo de fase; por ejemplo, conectar un modulador de reactancia a una etapa amplificadora de RF produce modulación de fase.',
          ),
          L(
            'Driving a phone transmitter too hard ruins signal quality for neighbors across the band. Overmodulation always causes excessive bandwidth (splatter), while flat-topping on an amplitude-modulated or SSB phone signal describes waveform clipping distortion caused by excessive drive or microphone speech levels. In digital modes, information shifts frequency or phase in crisp steps: direct binary FSK shifts an oscillator’s frequency directly with a digital control signal, FT8 uses 8-tone frequency shift keying (8-FSK), and QPSK encodes pairs of bits using 0°, 90°, 180°, and 270° phase shifts. QPSK31 keeps roughly the same narrow bandwidth as BPSK31 while adding built-in error correction, though unlike BPSK31 it is sideband sensitive.',
            'Sobreexcitar un transmisor de voz arruina la señal y genera interferencia adyacente. La sobremodulación produce un ancho de banda excesivo, mientras que el recorte plano («flat-topping») en una señal modulada en amplitud o SSB es una distorsión causada por exceso de excitación o nivel de audio. En modos digitales, la FSK binaria directa varía directamente la frecuencia de un oscilador mediante una señal digital de control; FT8 usa modulación por desplazamiento de frecuencia de 8 tonos (8-FSK); y QPSK transmite pares de bits mediante desfases de 0°, 90°, 180° y 270°. QPSK31 mantiene un ancho de banda similar al de BPSK31, incorpora corrección de errores y es sensible a la banda lateral.',
          ),
          L(
            'Before putting a VHF/UHF, satellite, or microwave path on the air, engineers check two decibel totals. A link budget is the sum of transmit power and antenna gains minus all system and path losses as seen at the receiver. Link margin is the difference between that resulting received power level and the minimum required signal level at the receiver input — telling you how many dB of fading your link can survive before dropping out.',
            'Antes de activar un enlace VHF/UHF, satelital o de microondas, se calculan dos métricas en decibelios. El balance de enlace (link budget) es la suma de la potencia de transmisión y las ganancias de antena menos las pérdidas totales del sistema vistas en el receptor. El margen de enlace (link margin) es la diferencia entre la potencia recibida y el nivel mínimo de señal requerido a la entrada del receptor, indicando cuántos dB de desvanecimiento tolera la comunicación.',
          ),
        ],
        table: {
          title: L('Analog, Digital Modulation & Link Math (G8A)', 'Modulación analógica, digital y cálculo de enlace (G8A)'),
          headers: [
            L('Mode / Metric', 'Modo / métrica'),
            L('What Varies / Formula', 'Qué varía / fórmula'),
            L('Key Exam Detail', 'Detalle clave del examen'),
          ],
          rows: [
            [
              L('AM & Envelope / SSB', 'AM y envolvente / SSB'),
              L('Instantaneous RF power / 1 sideband', 'Potencia instantánea RF / 1 banda lateral'),
              L('Envelope connects peaks; SSB = narrowest phone BW', 'Envolvente une picos; SSB = telefonía más angosta'),
            ],
            [
              L('FM vs. PM', 'FM frente a PM'),
              L('Instantaneous frequency vs. phase angle', 'Frecuencia instantánea vs. ángulo de fase'),
              L('Reactance modulator on RF amp stage → PM', 'Modulador de reactancia en etapa amplificadora → PM'),
            ],
            [
              L('Direct FSK / FT8', 'FSK directa / FT8'),
              L('Digital control shifts osc. / 8-tone FSK', 'Control digital varía oscilador / FSK de 8 tonos'),
              L('Clean frequency-stepped digital carriers', 'Portadoras digitales por saltos limpios de frecuencia'),
            ],
            [
              L('QPSK / QPSK31', 'QPSK / QPSK31'),
              L('0°, 90°, 180°, 270° (bit pairs)', '0°, 90°, 180°, 270° (pares de bits)'),
              L('Same BW as BPSK31, error correction, sideband sensitive', 'Ancho similar a BPSK31, corrige errores, sensible a banda lateral'),
            ],
            [
              L('Link budget vs. Link margin', 'Balance vs. margen de enlace'),
              L('(P_tx + Gains − Losses) vs. (P_rx − P_min)', '(P_tx + Ganancias − Pérdidas) vs. (P_rx − P_mín)'),
              L('Expected received power vs. fade safety cushion', 'Potencia esperada en receptor vs. colchón contra desvanecimiento'),
            ],
          ],
        },
      },
      {
        groups: ['G8B'],
        title: L(
          'Mixers, FM Multipliers, Bandwidth, Duty Cycle & Intermodulation',
          'Mezcladores, multiplicadores FM, ancho de banda, ciclo de trabajo e intermodulación',
        ),
        body: [
          L(
            'Mixing two RF signals in a nonlinear circuit — a process called heterodyning — generates the sum and difference of the Local Oscillator (LO) and RF input frequencies (f_LO + f_RF and |f_LO − f_RF|). Superheterodyne receivers tune different incoming stations to a fixed intermediate frequency (IF) by varying the local oscillator. Because both f_LO + f_IF and f_LO − f_IF produce the same IF difference, an unwanted station sitting at twice the IF frequency (2 × IF) away from your desired signal can sneak through as an image response unless blocked by front-end filtering.',
            'Mezclar dos señales de RF en un circuito no lineal —proceso llamado heterodinaje— produce la suma y la diferencia de las frecuencias del oscilador local (LO) y de la entrada RF. Los receptores superheterodinos sintonizan distintas frecuencias hacia una frecuencia intermedia (IF) fija variando el oscilador local. Como tanto f_LO + f_IF como f_LO − f_IF generan la misma IF, una señal no deseada situada al doble de la frecuencia IF de la señal deseada puede colarse como respuesta imagen.',
          ),
          L(
            'VHF FM transmitters often start with a stable low-frequency oscillator and pass it through a multiplier stage that generates a harmonic at the final operating frequency. Multiplication scales BOTH carrier frequency and deviation by the same factor N: if a 12.21 MHz reactance-modulated oscillator is multiplied by 12 to reach 146.52 MHz with 5 kHz final deviation, the oscillator deviation is 5,000 Hz ÷ 12 = 416.7 Hz. To find occupied FM phone bandwidth, apply Carson’s Rule: BW ≈ 2 × (deviation + max audio frequency), so 5 kHz deviation and 3 kHz audio occupy 2 × (5 + 3) = 16 kHz.',
            'Muchos transmisores FM de VHF parten de un oscilador de menor frecuencia y usan una etapa multiplicadora que genera un armónico en la frecuencia final. La multiplicación escala tanto la portadora como la desviación por el mismo factor N: de 12.21 MHz a 146.52 MHz el factor es 12, por lo que para 5 kHz finales la desviación del oscilador es 5,000 Hz ÷ 12 = 416.7 Hz. El ancho de banda total en telefonía FM sigue la regla de Carson: BW ≈ 2 × (desviación + frecuencia moduladora), dando 2 × (5 + 3) = 16 kHz.',
          ),
          L(
            'Smart bandwidth and power management protect both reception and hardware. Matching receiver bandwidth to your mode yields the best signal-to-noise ratio (SNR), while higher digital symbol rates always require wider bandwidth. Always check a mode’s duty cycle before transmitting: high-duty-cycle modes (like RTTY, FM, or FT8) run nearly continuous carrier power and can exceed a transmitter’s average power rating if you leave power cranked to 100% PEP. Finally, intermodulation occurs when two signals combine in a nonlinear circuit to create unwanted spurious products; the odd-order products (such as third-order 2F1 − F2 and 2F2 − F1) land closest to the original frequencies, right inside the active passband.',
            'Gestionar bien el ancho de banda y la potencia protege recepción y equipo. Ajustar el ancho de banda del receptor al modo en uso ofrece la mejor relación señal-ruido (SNR), y tasas de símbolos más altas requieren mayor ancho de banda. Conocer el ciclo de trabajo del modo es crucial porque modos de alto ciclo de trabajo pueden exceder la potencia promedio nominal del transmisor. Por último, la intermodulación combina dos señales en un circuito no lineal creando productos espurios; los productos de orden impar (como 2F1 − F2) caen más cerca de las frecuencias originales, justo dentro de la banda útil.',
          ),
        ],
        table: {
          title: L('Frequency Conversion, FM & IMD Formulas (G8B)', 'Fórmulas de conversión, FM e intermodulación (G8B)'),
          headers: [
            L('Concept', 'Concepto'),
            L('Formula / Rule', 'Fórmula / regla'),
            L('Exam Calculation / Result', 'Cálculo / resultado de examen'),
          ],
          rows: [
            [
              L('Heterodyning (mixer)', 'Heterodinaje (mezclador)'),
              L('f_out = f_LO ± f_RF (LO tuned)', 'f_sal = f_LO ± f_RF (LO sintonizado)'),
              L('Image interference lies 2 × IF away from desired signal', 'La respuesta imagen está a 2 × IF de la señal deseada'),
            ],
            [
              L('FM multiplier deviation', 'Desviación en multiplicador FM'),
              L('N = f_out ÷ f_osc; Δf_osc = Δf_out ÷ N', 'N = f_sal ÷ f_osc; Δf_osc = Δf_sal ÷ N'),
              L('146.52 ÷ 12.21 = 12 → 5,000 Hz ÷ 12 = 416.7 Hz', '146.52 ÷ 12.21 = 12 → 5,000 Hz ÷ 12 = 416.7 Hz'),
            ],
            [
              L('FM phone total bandwidth', 'Ancho de banda total FM'),
              L('BW = 2 × (Δf + f_mod)', 'BW = 2 × (Δf + f_mod)'),
              L('2 × (5 kHz + 3 kHz) = 16 kHz', '2 × (5 kHz + 3 kHz) = 16 kHz'),
            ],
            [
              L('Odd-order IMD', 'IMD de orden impar'),
              L('2F1 − F2 and 2F2 − F1 (3rd order)', '2F1 − F2 y 2F2 − F1 (3.er orden)'),
              L('Closest spurious products to the original signals', 'Productos espurios más cercanos a las señales originales'),
            ],
            [
              L('Duty cycle / Symbol rate', 'Ciclo de trabajo / tasa de símbolos'),
              L('High duty → high average heat; ↑ rate → ↑ BW', 'Alto ciclo → calor promedio; ↑ tasa → ↑ BW'),
              L('Match RX bandwidth to mode for best SNR', 'Iguala ancho de banda RX al modo para mejor SNR'),
            ],
          ],
        },
      },
      {
        groups: ['G8C'],
        title: L(
          'HF & VHF Digital Modes, Error Control & Waterfall Diagnostics',
          'Modos digitales HF/VHF, control de errores y diagnóstico en cascada',
        ),
        body: [
          L(
            'General-class HF bands buzz with specialized narrow-band digital modes. WSPR operates as a low-power global beacon specifically designed to map HF propagation. FT8 excels at copying extremely weak signals with very low signal-to-noise ratios; an FT8 report of +3 means the signal-to-noise ratio is equivalent to +3 dB measured in a standard 2.5 kHz receiver bandwidth. Traditional RTTY uses frequency shift keying (FSK) switching between two tones called mark and space, encoding characters with 5-bit Baudot code framed by start and stop bits. PSK31 instead uses Varicode, where common lowercase letters get short bit patterns while uppercase letters use longer sequences and noticeably slow down typing speed.',
            'Las bandas HF de clase General albergan modos digitales especializados muy estrechos. WSPR funciona como baliza de baja potencia para evaluar la propagación en HF. FT8 destaca recibiendo señales con relaciones señal-ruido muy bajas; un reporte FT8 de +3 indica una relación señal-ruido equivalente a +3 dB en un ancho de banda de 2.5 kHz. El RTTY clásico usa FSK alternando dos frecuencias llamadas marca (mark) y espacio (space) mediante el código Baudot de 5 bits con bits de arranque y parada. PSK31 utiliza Varicode, donde las mayúsculas emplean secuencias de bits más largas y ralentizan la transmisión.',
          ),
          L(
            'Reliable data delivery relies on structured frames, error control, and resilient networks. Every packet radio frame begins with a header carrying routing and handling information. In Automatic Repeat Request (ARQ) modes, the receiving station sends a NAK (negative acknowledgement) to request retransmission of a corrupted packet; if repeated retries fail excessively, the connection is dropped. By contrast, Forward Error Correction (FEC) lets receivers fix bit errors on the fly without asking for repeats by transmitting redundant information alongside the data. On microwave mesh networks, dynamic routing ensures that if one node fails, a packet can still reach its destination via an alternate node.',
            'El intercambio fiable de datos se apoya en tramas, control de errores y redes resilientes. En radiopaquete, el encabezado (header) contiene la información de enrutamiento y manejo. En modos ARQ, una respuesta NAK solicita retransmitir el paquete fallido; si los intentos fallan de manera excesiva, la conexión se cierra. En cambio, la corrección de errores hacia adelante (FEC) permite al receptor corregir errores transmitiendo información redundante junto con los datos. En redes mesh de microondas, si un nodo falla, el paquete aún puede alcanzar la estación destino a través de un nodo alternativo.',
          ),
          L(
            'A software waterfall display is your diagnostic window into digital signal health: frequency runs horizontally, signal strength appears as color/brightness intensity, and time scrolls vertically. If you spot one or more faint vertical ghost lines flanking either side of an RTTY or data trace, the station is suffering from overmodulation (audio overdrive generating IMD splatter). Beyond keyboard and weak-signal text modes, VHF and UHF amateurs widely use digital voice networks including DMR, D-STAR, and System Fusion.',
            'La pantalla de cascada (waterfall) es el instrumento clave de diagnóstico digital: la frecuencia es horizontal, la intensidad de señal se muestra como brillo o color y el tiempo corre en vertical. Ver una o más líneas verticales a ambos lados de una señal de datos o RTTY revela sobremodulación. Además de los modos de texto y señal débil, los radioaficionados emplean ampliamente modos de voz digital como DMR, D-STAR y System Fusion.',
          ),
        ],
        table: {
          title: L('Digital Emission Modes & Protocols (G8C)', 'Modos digitales y protocolos (G8C)'),
          headers: [
            L('Mode / Concept', 'Modo / concepto'),
            L('Encoding / Mechanics', 'Codificación / mecanismo'),
            L('Primary Use / Clue', 'Uso principal / pista'),
          ],
          rows: [
            [
              L('FT8', 'FT8'),
              L('8-FSK; SNR referenced to 2.5 kHz BW', '8-FSK; SNR referida a 2.5 kHz de ancho'),
              L('Copies very low SNR weak signals ("+3" = +3 dB in 2.5 kHz)', 'Recibe señales de SNR muy baja («+3» = +3 dB en 2.5 kHz)'),
            ],
            [
              L('WSPR', 'WSPR'),
              L('Ultra-narrow low-power beacon', 'Baliza ultrangosta de baja potencia'),
              L('Assessing worldwide HF propagation paths', 'Evaluación de la propagación mundial en HF'),
            ],
            [
              L('FSK / RTTY', 'FSK / RTTY'),
              L('Mark & space tones; 5-bit Baudot + start/stop', 'Tonos mark y space; Baudot 5 bits + start/stop'),
              L('Classic HF keyboard & contest teleprinter mode', 'Modo clásico de teletipo y concursos en HF'),
            ],
            [
              L('PSK31', 'PSK31'),
              L('Varicode (variable bit length)', 'Varicode (longitud de bits variable)'),
              L('Lowercase is fastest; uppercase slows transmission', 'Minúsculas más rápidas; mayúsculas ralentizan el envío'),
            ],
            [
              L('ARQ vs. FEC', 'ARQ frente a FEC'),
              L('NAK requests retry (drops on max fail) vs. redundant bits', 'NAK pide reenvío (cae tras fallos) vs. bits redundantes'),
              L('Packet header routes frames; mesh reroutes around failed node', 'Encabezado enruta paquetes; mesh desvía ante nodo caído'),
            ],
            [
              L('Waterfall & Digital Voice', 'Cascada y voz digital'),
              L('Horiz = freq, Vert = time, Intensity = strength', 'Horiz = frec., Vert = tiempo, Intensidad = potencia'),
              L('Side vertical lines = overmodulation; DMR, D-STAR, System Fusion', 'Líneas laterales = sobremodulación; DMR, D-STAR, System Fusion'),
            ],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('FM Math Pair', 'Par matemático de FM'),
        text: L(
          'Bandwidth = 2 × (Δf + f_mod) → 2 × (5 + 3) = 16 kHz; multiplier divides oscillator deviation by N → 5,000 Hz ÷ 12 = 416.7 Hz.',
          'Ancho de banda = 2 × (Δf + f_mod) → 2 × (5 + 3) = 16 kHz; el multiplicador divide la desviación del oscilador por N → 5,000 Hz ÷ 12 = 416.7 Hz.',
        ),
      },
      {
        label: L('Mixers & Images', 'Mezcladores e imágenes'),
        text: L(
          'Heterodyning outputs LO ± RF; tuning the LO moves stations into the IF, while image interference sits 2 × IF away.',
          'El heterodinaje entrega LO ± RF; sintonizar el LO traslada señales a la IF, y la respuesta imagen se ubica a 2 × IF.',
        ),
      },
      {
        label: L('Odd-Order IMD', 'IMD de orden impar'),
        text: L(
          'Nonlinear mixing of two signals creates intermodulation; odd-order products like 2F1 − F2 fall closest to the original carriers.',
          'La mezcla no lineal de dos señales causa intermodulación; los productos de orden impar como 2F1 − F2 caen más cerca de las señales originales.',
        ),
      },
      {
        label: L('Clean Signal Hygiene', 'Higiene de señal limpia'),
        text: L(
          'Overmodulation causes excessive bandwidth and vertical side lines on a waterfall; flat-topping comes from excessive drive/speech levels.',
          'La sobremodulación genera ancho de banda excesivo y líneas verticales laterales en la cascada; el recorte plano proviene de exceso de excitación o voz.',
        ),
      },
      {
        label: L('Weak-Signal & Text Modes', 'Modos débiles y de texto'),
        text: L(
          'WSPR = propagation beacon; FT8 = 8-FSK, SNR in 2.5 kHz; Baudot = 5-bit + start/stop; PSK31 = Varicode (avoid ALL CAPS); DMR, D-STAR & System Fusion = digital voice.',
          'WSPR = baliza de propagación; FT8 = 8-FSK, SNR en 2.5 kHz; Baudot = 5 bits + start/stop; PSK31 = Varicode (evita MAYÚSCULAS); DMR, D-STAR y System Fusion = voz digital.',
        ),
      },
    ],
    watchOut: L(
      'Don’t confuse link budget (total received power from TX power + gains − losses) with link margin (how far received power sits ABOVE minimum required sensitivity). Also note that wiring a reactance modulator to an RF AMPLIFIER stage yields phase modulation (PM), and remember that in G8B13, 2F1 − F2 is odd-order (2 + 1 = 3rd order) even though the coefficient 2 looks even!',
      'No confundas balance de enlace (potencia recibida: potencia TX + ganancias − pérdidas) con margen de enlace (cuánto supera la señal recibida al mínimo requerido). Recuerda también que un modulador de reactancia en una etapa amplificadora de RF produce modulación de fase (PM), y que 2F1 − F2 es de orden impar (2 + 1 = 3.er orden) aunque el coeficiente 2 sea par.',
    ),
    callout: L(
      'Keep drive clean, match RX bandwidth to the mode, and check duty cycle before keying digital.',
      'Mantén la excitación limpia, ajusta el ancho de banda RX al modo y revisa el ciclo de trabajo en modos digitales.',
    ),
  },

  // ===========================================================================
  // G9 — ANTENNAS AND FEED LINES (G9A, G9B, G9C, G9D)
  // ===========================================================================
  {
    subelementId: 'G9',
    poolId: 'general',
    minutes: 10,
    overview: L(
      'An average transceiver paired with a smart antenna system outperforms a costly rig on a poor wire every single day. This subelement builds practical mastery of coaxial and ladder-line impedance, SWR calculations and loss illusions, dipole and vertical formulas (468/f and 234/f), Yagi optimization, and specialized antennas from NVIS to Beverages and small loops.',
      'Un transceptor modesto con un buen sistema de antena supera siempre a un equipo costoso con un cable deficiente. Este subelemento construye dominio práctico sobre impedancia de líneas, cálculos y mitos de SWR, fórmulas de dipolos y verticales (468/f y 234/f), optimización de Yagis y antenas especializadas desde NVIS hasta Beverage y lazos pequeños.',
    ),
    sections: [
      {
        groups: ['G9A'],
        title: L(
          'Feed Lines, Characteristic Impedance, Attenuation & SWR',
          'Líneas de transmisión, impedancia característica, atenuación y SWR',
        ),
        body: [
          L(
            'Every transmission line has a characteristic impedance determined by its physical geometry and dielectric. For parallel-conductor line, impedance depends on the center-to-center spacing between conductors and the radius of the conductors; popular low-loss "window line" has a nominal characteristic impedance of 450 ohms. Feed line loss is rated in decibels per 100 feet (dB/100 ft), and coaxial cable attenuation always increases as frequency rises due to skin effect and dielectric heating.',
            'Toda línea de transmisión posee una impedancia característica fijada por su geometría y dieléctrico. En una línea de conductores paralelos, depende de la distancia entre centros y el radio de los conductores; la popular línea tipo «ventana» (window line) tiene una impedancia nominal de 450 ohmios. Las pérdidas se expresan en decibelios por cada 100 pies (dB/100 pies), y la atenuación del cable coaxial aumenta siempre al subir la frecuencia.',
          ),
          L(
            'Standing waves and reflected power occur whenever the antenna’s feed-point impedance differs from the feed line’s characteristic impedance — matching those two impedances prevents standing waves altogether. For a purely resistive load, compute SWR simply by dividing the larger impedance by the smaller: a 50-ohm line feeding a 200-ohm load gives 200 ÷ 50 = 4:1, while a 50-ohm line feeding a 10-ohm load gives 50 ÷ 10 = 5:1. High SWR increases additional power loss inside any lossy transmission line because reflected waves travel back and forth along the cable.',
            'Las ondas estacionarias y la potencia reflejada surgen por una diferencia entre la impedancia característica de la línea y la impedancia en el punto de alimentación de la antena; igualarlas evita las ondas estacionarias. Con una carga resistiva pura, la SWR se calcula dividiendo la impedancia mayor entre la menor: 50 Ω hacia 200 Ω produce 4:1, y 50 Ω hacia 10 Ω produce 5:1. Una SWR alta incrementa las pérdidas totales dentro de cualquier línea con atenuación.',
          ),
          L(
            'Two real-world SWR realities catch many operators off guard. First, adjusting a matching network (antenna tuner) at the transmitter end of a feed line protects the rig by showing it 1:1, yet it does NOT change the SWR on the feed line itself: if the line had a 5:1 SWR, it remains 5:1 on the line! Second, higher transmission line loss artificially lowers the SWR measured at the transmitter input because both the outgoing and reflected waves are weakened along the lossy cable.',
            'Dos realidades prácticas sobre la SWR sorprenden a muchos operadores. Primero, ajustar un sintonizador en el extremo del transmisor para presentar 1:1 al equipo NO altera la SWR en la línea de transmisión: si la línea tenía 5:1, sigue siendo 5:1 sobre la línea. Segundo, una mayor pérdida en la línea reduce engañosamente la SWR medida en la entrada porque tanto la onda directa como la reflejada se atenúan en el recorrido.',
          ),
        ],
        table: {
          title: L('Feed Line & SWR Quick Reference (G9A)', 'Referencia rápida de líneas y SWR (G9A)'),
          headers: [
            L('Parameter / Case', 'Parámetro / caso'),
            L('Value / Formula', 'Valor / fórmula'),
            L('Key Behavior', 'Comportamiento clave'),
          ],
          rows: [
            [
              L('Window line / Parallel line Z₀', 'Línea ventana / Z₀ paralela'),
              L('450 Ω; spacing & conductor radius', '450 Ω; separación y radio del conductor'),
              L('Low-loss balanced feed line', 'Línea balanceada de bajas pérdidas'),
            ],
            [
              L('Coax attenuation', 'Atenuación coaxial'),
              L('Measured in dB / 100 ft', 'Expresada en dB / 100 pies'),
              L('Increases with frequency; high SWR adds extra loss', 'Aumenta con la frecuencia; SWR alta suma pérdidas'),
            ],
            [
              L('Resistive SWR formula', 'Fórmula de SWR resistiva'),
              L('SWR = Z_large ÷ Z_small', 'SWR = Z_mayor ÷ Z_menor'),
              L('50 Ω ↔ 200 Ω = 4:1; 50 Ω ↔ 10 Ω = 5:1', '50 Ω ↔ 200 Ω = 4:1; 50 Ω ↔ 10 Ω = 5:1'),
            ],
            [
              L('Tuner at transmitter end', 'Sintonizador junto al transmisor'),
              L('Rig sees 1:1; feed line stays 5:1', 'Equipo ve 1:1; la línea sigue en 5:1'),
              L('Only matching at the antenna lowers line SWR', 'Solo adaptar en la antena reduce la SWR en la línea'),
            ],
            [
              L('Lossy line SWR illusion', 'Efecto de pérdida sobre SWR'),
              L('Higher line loss → lower input SWR', 'Mayor pérdida → menor SWR medida'),
              L('Attenuated reflection masks poor antenna match', 'La reflexión atenuada disfraza una mala adaptación'),
            ],
          ],
        },
      },
      {
        groups: ['G9B'],
        title: L(
          'Basic Dipole, Monopole & Random-Wire HF Antennas',
          'Antenas dipolo básicas, monopolos y cables aleatorios en HF',
        ),
        body: [
          L(
            'Two classic wire-cutting formulas belong in every General licensee’s mental toolkit. A resonant half-wave dipole’s approximate length in feet is L = 468 ÷ f(MHz): for 14.250 MHz (20 m) that is 468 ÷ 14.25 ≈ 33 feet, and for 3.550 MHz (80 m) it is 468 ÷ 3.55 ≈ 132 feet. A resonant quarter-wave monopole (vertical) uses half that constant, L = 234 ÷ f(MHz): for 28.5 MHz (10 m), 234 ÷ 28.5 ≈ 8 feet.',
            'Dos fórmulas clásicas de corte de alambre son imprescindibles en clase General. La longitud aproximada en pies de un dipolo de media onda es L = 468 ÷ f(MHz): para 14.250 MHz resulta 468 ÷ 14.25 ≈ 33 pies, y para 3.550 MHz resulta 468 ÷ 3.55 ≈ 132 pies. Para un monopolo vertical de cuarto de onda se usa la mitad, L = 234 ÷ f(MHz): en 28.5 MHz da 234 ÷ 28.5 ≈ 8 pies.',
          ),
          L(
            'A horizontal half-wave dipole in free space radiates a figure-eight pattern broadside (at right angles) to the wire, with deep nulls off the ends. Over real earth, height transforms both pattern and impedance: below 1/2 wavelength high, radiation at elevation angles above 45° becomes almost omnidirectional in azimuth, and as height drops toward 1/10 wavelength, the feed-point impedance steadily decreases. Moving the feed point from the center toward the ends causes feed-point impedance to steadily increase. Compared with verticals on HF, horizontal dipoles enjoy lower ground losses without needing dozens of radials.',
            'Un dipolo horizontal de media onda en el espacio libre radia un patrón en figura de ocho perpendicular al conductor. Sobre tierra real, la altura transforma patrón e impedancia: a menos de media longitud de onda de altura, el patrón acimutal para ángulos de elevación superiores a 45° es casi omnidireccional, y al bajar hacia 1/10 de onda la impedancia de alimentación disminuye progresivamente. Al desplazar el punto de alimentación del centro hacia los extremos, la impedancia aumenta progresivamente. Frente a las verticales en HF, las antenas horizontales presentan menores pérdidas de tierra.',
          ),
          L(
            'Quarter-wave ground-plane verticals radiate omnidirectionally in azimuth, making them great all-around DX performers. For a ground-mounted vertical, lay radial wires directly on the soil surface or buried just a few inches below ground. On an elevated quarter-wave ground-plane vertical, horizontal radials yield roughly 36 ohms, so sloping the radials downward brings the feed-point impedance right up to approximately 50 ohms. Be cautious with a random-wire HF antenna tied directly into the transmitter: lacking a dedicated counterpoise, station equipment itself may carry significant RF current ("RF in the shack").',
            'Un monopolo vertical de cuarto de onda con plano de tierra radia de manera omnidireccional en acimut. En una vertical montada sobre el suelo, los radiales deben colocarse sobre la superficie o enterrados unas pocas pulgadas. En una vertical elevada de plano de tierra, inclinar los radiales hacia abajo ajusta la impedancia de alimentación a aproximadamente 50 ohmios. Ten precaución al conectar un cable aleatorio directamente al transmisor: al carecer de contrapeso adecuado, los propios equipos de la estación pueden conducir corrientes importantes de RF.',
          ),
        ],
        table: {
          title: L('Dipole & Quarter-Wave Vertical Reference (G9B)', 'Referencia de dipolos y verticales 1/4 λ (G9B)'),
          headers: [
            L('Antenna Type', 'Tipo de antena'),
            L('Formula & Exam Values', 'Fórmula y ejemplos de examen'),
            L('Pattern & Impedance Rules', 'Reglas de patrón e impedancia'),
          ],
          rows: [
            [
              L('1/2-wave horizontal dipole', 'Dipolo horizontal 1/2 λ'),
              L('468 ÷ f(MHz): 14.25 → 33 ft; 3.55 → 132 ft', '468 ÷ f(MHz): 14.25 → 33 pies; 3.55 → 132 pies'),
              L('Figure-8 in free space; <1/2 λ high → ~omni >45°; lower ground loss', 'Figura 8 en espacio libre; <1/2 λ → casi omni >45°; baja pérdida a tierra'),
            ],
            [
              L('Dipole impedance shifts', 'Cambios de Z en dipolo'),
              L('Height → 1/10 λ: Z ↓; off-center: Z ↑', 'Altura → 1/10 λ: Z ↓; fuera de centro: Z ↑'),
              L('Center ≈ 73 Ω in free space; rises sharply near ends', 'Centro ≈ 73 Ω en espacio libre; sube fuerte hacia extremos'),
            ],
            [
              L('1/4-wave vertical', 'Vertical de 1/4 λ'),
              L('234 ÷ f(MHz): 28.5 MHz → 8 ft', '234 ÷ f(MHz): 28.5 MHz → 8 pies'),
              L('Omni in azimuth; slope elevated radials for ~50 Ω; ground radials on/near surface', 'Omni en acimut; inclinar radiales → ~50 Ω; radiales en superficie o pocos cm'),
            ],
            [
              L('Direct random-wire HF', 'Cable aleatorio directo HF'),
              L('No dedicated counterpoise', 'Sin contrapeso dedicado'),
              L('Station equipment may carry significant RF current', 'El equipo de estación puede llevar corriente significativa de RF'),
            ],
          ],
        },
      },
      {
        groups: ['G9C'],
        title: L(
          'Directional Yagi Antennas, Gain & Matching Systems',
          'Antenas direccionales Yagi, ganancia y sistemas de adaptación',
        ),
        body: [
          L(
            'A Yagi-Uda beam concentrates RF energy along a preferred direction — its main lobe (direction of maximum radiated field strength) — while suppressing signals from behind, quantified by its front-to-back ratio (power in the major lobe compared to the opposite direction). The driven element measures approximately 1/2 wavelength long. Behind it sits a slightly longer reflector element; ahead of it sit one or more slightly shorter director elements. Using larger-diameter elements widens SWR bandwidth, while lengthening the boom and adding directors increases forward gain. Designers trade off gain, front-to-back ratio, and bandwidth by tuning three variables together: boom length, number of elements, and element spacing.',
            'Una antena Yagi concentra la energía de RF hacia su lóbulo principal (dirección de máxima intensidad de campo radiado) mientras atenúa señales traseras, medido por la relación frente-espalda (potencia del lóbulo mayor frente a la dirección opuesta). El elemento excitado mide aproximadamente 1/2 longitud de onda; el reflector es más largo y el director es más corto. Usar elementos de mayor diámetro aumenta el ancho de banda, y alargar el mástil (boom) añadiendo directores incrementa la ganancia. Se optimizan ganancia, relación frente-espalda y ancho de banda ajustando longitud del boom, número de elementos y espaciado entre ellos.',
          ),
          L(
            'Always watch the reference unit on antenna gain specs! Because a half-wave dipole itself has 2.15 dB of gain over a theoretical isotropic sphere, gain stated in dBi is always 2.15 dB higher than the exact same antenna’s gain in dBd (dBi = dBd + 2.15). Need even more punch? Stacking two identical three-element horizontally polarized Yagis vertically 1/2 wavelength apart in free space adds approximately 3 dB of gain over a single Yagi.',
            'Revisa siempre la referencia usada al comparar ganancias de antena. Como un dipolo de media onda tiene 2.15 dB de ganancia respecto a un radiador isotrópico, la ganancia en dBi es siempre 2.15 dB mayor que en dBd para la misma antena (dBi = dBd + 2.15). Al apilar verticalmente dos Yagis idénticas de tres elementos polarizadas horizontalmente separadas 1/2 longitud de onda en el espacio libre, la ganancia aumenta aproximadamente 3 dB respecto a una sola Yagi.',
          ),
          L(
            'Because parasitic elements lower a Yagi’s driven-element feed impedance below 50 ohms, two mechanical matching systems dominate amateur beams. A beta (hairpin) match places a shorted transmission-line stub across the split feed point to transform impedance up to 50 ohms. A gamma match attaches an adjustable rod and series capacitor along one side of a continuous element; its classic mechanical advantage is that it does not require the driven element to be insulated from the metal boom.',
            'Como los elementos parásitos reducen la impedancia del elemento excitado por debajo de 50 ohmios, destacan dos adaptadores clásicos. El adaptador beta o de horquilla (hairpin) coloca un tramo de línea en cortocircuito en el punto de alimentación para elevar la impedancia. El adaptador gamma usa una varilla paralela y un capacitor serie en un lado del elemento; su gran ventaja mecánica es que no requiere aislar el elemento excitado del boom metálico.',
          ),
        ],
        table: {
          title: L('Yagi Design, Gain & Matching Reference (G9C)', 'Referencia de diseño, ganancia y adaptación Yagi (G9C)'),
          headers: [
            L('Feature', 'Característica'),
            L('Rule / Spec', 'Regla / especificación'),
            L('Practical Effect', 'Efecto práctico'),
          ],
          rows: [
            [
              L('3-element lengths', 'Longitudes en 3 elementos'),
              L('Driven ≈ 1/2 λ; Reflector longer; Director shorter', 'Excitado ≈ 1/2 λ; Reflector más largo; Director más corto'),
              L('Phases parasitic currents toward main forward lobe', 'Enfasa corrientes parásitas hacia el lóbulo principal'),
            ],
            [
              L('Bandwidth vs. Gain', 'Ancho de banda vs. Ganancia'),
              L('Thicker elements → ↑ BW; longer boom + directors → ↑ gain', 'Elementos gruesos → ↑ BW; boom largo + directores → ↑ ganancia'),
              L('Boom length, element count & spacing tune F/B, gain & SWR', 'Boom, cantidad y espaciado optimizan F/B, ganancia y SWR'),
            ],
            [
              L('dBi vs. dBd & Stacking', 'dBi vs. dBd y apilamiento'),
              L('dBi = dBd + 2.15 dB; 2 stacked Yagis (1/2 λ) ≈ +3 dB', 'dBi = dBd + 2.15 dB; 2 Yagis apiladas (1/2 λ) ≈ +3 dB'),
              L('Convert units before comparing specs; stacking doubles aperture', 'Convierte unidades al comparar; apilar duplica la apertura'),
            ],
            [
              L('Beta (hairpin) match', 'Adaptador beta (horquilla)'),
              L('Shorted transmission-line stub at feed point', 'Tramo de línea en corto en el punto de alimentación'),
              L('Matches shortened capacitive driven element to 50 Ω', 'Adapta elemento excitado ligeramente acortado a 50 Ω'),
            ],
            [
              L('Gamma match', 'Adaptador gamma'),
              L('Offset rod + series cap on one side', 'Varilla lateral + capacitor serie'),
              L('Driven element needs NO insulation from the boom', 'No requiere aislar el elemento excitado del boom'),
            ],
          ],
        },
      },
      {
        groups: ['G9D'],
        title: L(
          'Specialized Antennas: NVIS, Multiband, Log-Periodic, Mobile & Receive',
          'Antenas especializadas: NVIS, multibanda, log-periódica, móvil y recepción',
        ),
        body: [
          L(
            'When terrain or mission demands go beyond a plain dipole, specialized geometries shine. For daytime short-skip regional communications on 40 meters using Near Vertical Incidence Skywave (NVIS), mount a horizontal dipole low — between 1/10 and 1/4 wavelength above ground — so energy reflects nearly straight down from the ionosphere. Supporting a dipole from a single central mast creates an inverted V, while feeding a half-wave wire at one end (EFHW) presents a very high feed-point impedance requiring an impedance transformer. To cover several bands with one wire, antenna traps enable multiband operation, though every multiband antenna shares a notable drawback: poor harmonic rejection.',
            'Cuando el terreno o la misión exigen soluciones específicas, brillan las geometrías especializadas. Para comunicaciones regionales de salto corto diurno en 40 metros mediante NVIS (onda celeste de incidencia casi vertical), resulta ideal un dipolo horizontal colocado entre 1/10 y 1/4 de longitud de onda sobre el suelo. Un dipolo sostenido por un solo soporte central se conoce como V invertida, y un dipolo de media onda alimentado por un extremo (EFHW) presenta una impedancia muy alta. Las trampas de antena permiten operación multibanda, aunque las antenas multibanda tienen una desventaja notable: bajo rechazo de armónicos.',
          ),
          L(
            'High-performance directional and mobile systems rely on clever geometry too. A log-periodic antenna varies both element length and spacing logarithmically along its boom, delivering exceptionally wide bandwidth across continuous bands. Vertically stacking horizontally polarized Yagis narrows the main lobe in elevation, concentrating energy at lower DX angles. On vehicles, a motorized "screwdriver" HF mobile antenna tunes across bands and adjusts its feed-point impedance by varying its base loading inductance. For horizontally polarized VHF/UHF mobile SSB, a halo antenna radiates omnidirectionally in the plane of the halo.',
            'Los sistemas direccionales y móviles avanzados también aprovechan geometrías ingeniosas. Una antena log-periódica varía logarítmicamente la longitud y separación de sus elementos a lo largo del boom, logrando un ancho de banda muy amplio. Apilar verticalmente Yagis polarizadas horizontalmente estrecha el lóbulo principal en elevación. En vehículos, una antena móvil tipo «destornillador» (screwdriver) ajusta su impedancia y sintonía variando la inductancia de carga en la base. En VHF/UHF móvil SSB, la antena «halo» radia de forma omnidireccional en el plano del aro.',
          ),
          L(
            'Low-band DXers and foxhunters depend on specialized receive designs to cut through noise. A long, low Beverage antenna excels as a directional receiving antenna for MF (160 m) and low HF bands (80 m/40 m). At the miniature end, an electrically small loop (less than 1/10 wavelength in circumference) exhibits sharp radiation nulls broadside to the plane of the loop — allowing operators to rotate the loop to null local interference or take radio direction-finding bearings.',
            'Los aficionados a bandas bajas y radiogoniometría emplean antenas receptoras dedicadas para vencer el ruido. La antena Beverage se utiliza principalmente como antena receptora direccional en MF y bandas bajas de HF. En el extremo compacto, un lazo eléctricamente pequeño (circunferencia menor a 1/10 de longitud de onda) presenta nulos profundos en dirección perpendicular (de costado o broadside) al plano del lazo, ideal para anular interferencias locales o localizar transmisores.',
          ),
        ],
        table: {
          title: L('Specialized Antennas at a Glance (G9D)', 'Antenas especializadas de un vistazo (G9D)'),
          headers: [
            L('Antenna', 'Antena'),
            L('Defining Geometry / Trait', 'Geometría / rasgo distintivo'),
            L('Primary Use / Pattern', 'Uso principal / patrón'),
          ],
          rows: [
            [
              L('NVIS 40 m dipole', 'Dipolo NVIS 40 m'),
              L('Horizontal, 1/10 to 1/4 λ high', 'Horizontal, 1/10 a 1/4 λ de altura'),
              L('Daytime short-skip regional skywave', 'Comunicaciones regionales diurnas de salto corto'),
            ],
            [
              L('Inverted V / EFHW / Traps', 'V invertida / EFHW / Trampas'),
              L('1 center support / very high Z / LC traps', '1 soporte central / Z muy alta / trampas LC'),
              L('Traps give multiband; multiband = poor harmonic rejection', 'Trampas dan multibanda; multibanda = bajo rechazo armónico'),
            ],
            [
              L('Log-periodic / Stacked Yagis', 'Log-periódica / Yagis apiladas'),
              L('Logarithmic lengths & spacing / vertical stack', 'Longitudes y espaciado logarítmicos / apilado vertical'),
              L('Wide continuous bandwidth / narrows elevation lobe', 'Ancho de banda amplio / estrecha lóbulo en elevación'),
            ],
            [
              L('Screwdriver / Halo', 'Screwdriver / Halo'),
              L('Variable base loading inductance / bent ring', 'Inductancia de carga en base / dipolo en aro'),
              L('Mobile HF tuning / VHF-UHF omni in plane of halo', 'Sintonía móvil HF / VHF-UHF omni en plano del aro'),
            ],
            [
              L('Beverage / Small loop (<1/10 λ)', 'Beverage / Lazo pequeño (<1/10 λ)'),
              L('Long low RX wire / tiny circumference loop', 'Cable largo bajo RX / circunferencia pequeña'),
              L('Directional RX on MF & low HF / nulls broadside to loop', 'RX direccional en MF y HF baja / nulos perpendiculares al lazo'),
            ],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('SWR & Loss Realities', 'Realidades de SWR y pérdidas'),
        text: L(
          'SWR = Z_high ÷ Z_low (50↔200 = 4:1, 50↔10 = 5:1); a shack tuner leaves line SWR at 5:1, and high cable loss artificially lowers measured input SWR.',
          'SWR = Z_mayor ÷ Z_menor (50↔200 = 4:1, 50↔10 = 5:1); un sintonizador en el equipo deja la línea en 5:1 y la pérdida del cable reduce la SWR medida.',
        ),
      },
      {
        label: L('468 and 234 Rules', 'Reglas de 468 y 234'),
        text: L(
          'Half-wave dipole = 468 ÷ f(MHz) (33 ft on 14.25 MHz, 132 ft on 3.55 MHz); quarter-wave vertical = 234 ÷ f(MHz) (8 ft on 28.5 MHz).',
          'Dipolo media onda = 468 ÷ f(MHz) (33 pies en 14.25 MHz, 132 pies en 3.55 MHz); vertical cuarto de onda = 234 ÷ f(MHz) (8 pies en 28.5 MHz).',
        ),
      },
      {
        label: L('Yagi Cheat Sheet', 'Chuleta de antenas Yagi'),
        text: L(
          'Reflector longer, driven ≈ 1/2 λ, director shorter; thicker tubing = wider BW; dBi = dBd + 2.15 dB; gamma match needs no boom insulation.',
          'Reflector más largo, excitado ≈ 1/2 λ, director más corto; tubos gruesos = más ancho de banda; dBi = dBd + 2.15 dB; gamma no requiere aislar del boom.',
        ),
      },
      {
        label: L('Impedance Directions', 'Tendencias de impedancia'),
        text: L(
          'Dipole Z drops as height approaches 1/10 λ, rises moving off-center, peaks very high on an EFHW; slope elevated vertical radials down for ~50 Ω.',
          'La Z del dipolo baja hacia 1/10 λ de altura, sube fuera del centro y es muy alta en EFHW; inclina los radiales elevados hacia abajo para ~50 Ω.',
        ),
      },
      {
        label: L('Specialized Patterns', 'Patrones especializados'),
        text: L(
          'NVIS = 1/10–1/4 λ high dipole; halo = omni in plane of halo; Beverage = directional MF/low-HF RX; small loop (<1/10 λ) = nulls broadside.',
          'NVIS = dipolo a 1/10–1/4 λ; halo = omni en su plano; Beverage = RX direccional MF/HF baja; lazo pequeño (<1/10 λ) = nulos de costado.',
        ),
      },
    ],
    watchOut: L(
      'Watch out for three classic G9 distractors: (1) a transmitter-end antenna tuner NEVER lowers SWR on the feed line — if the line is 5:1, it stays 5:1; (2) an electrically small loop (<1/10 λ) has its NULLS broadside (perpendicular) to the loop, opposite a full-wave loop; and (3) don’t invert dBi and dBd — dBi is ALWAYS the bigger number by 2.15 dB.',
      'Cuidado con tres distractores clásicos de G9: (1) un sintonizador junto al transmisor jamás reduce la SWR en la línea de transmisión: si era 5:1, sigue siendo 5:1; (2) un lazo eléctricamente pequeño (<1/10 λ) tiene sus NULOS en dirección perpendicular (broadside) al plano del lazo; y (3) no inviertas dBi y dBd: dBi es siempre mayor por 2.15 dB.',
    ),
    callout: L(
      'Match at the antenna, remember 468/f and 234/f, and keep dBi 2.15 dB above dBd.',
      'Adapta en la antena, recuerda 468/f y 234/f, y mantén dBi 2.15 dB por encima de dBd.',
    ),
  },

  // ===========================================================================
  // G0 — ELECTRICAL AND RF SAFETY (G0A, G0B)
  // ===========================================================================
  {
    subelementId: 'G0',
    poolId: 'general',
    minutes: 7,
    overview: L(
      'General privileges unlock up to 1,500 watts PEP across HF bands, high-voltage linear amplifiers, outdoor towers, and backup power. This subelement covers the current FCC RF exposure rules (including the 1-mW evaluation scope), OET Bulletin 65 compliance methods, National Electrical Code wiring, single-point lightning grounding, and safe climbing practices.',
      'Los privilegios General habilitan hasta 1,500 W PEP en HF, amplificadores de alto voltaje, torres exteriores y generación de respaldo. Este subelemento abarca las reglas vigentes de exposición a RF de la FCC (incluido el umbral de 1 mW), los métodos de evaluación del Boletín OET 65, cableado del Código Eléctrico Nacional, puesta a tierra contra rayos y trabajo seguro en torres.',
    ),
    sections: [
      {
        groups: ['G0A'],
        title: L(
          'RF Exposure Principles, FCC Rules & Station Evaluation',
          'Principios de exposición a RF, reglas de la FCC y evaluación de la estación',
        ),
        body: [
          L(
            'Radio-frequency electromagnetic fields are non-ionizing radiation, meaning they do not knock electrons off atoms like X-rays; instead, their primary biological effect is that RF energy heats human body tissue. Three factors combine to determine RF exposure from any transmission: power density at the exposure location, operating frequency (human body absorption peaks at VHF resonant frequencies), and modulation duty cycle. Because FCC Maximum Permissible Exposure (MPE) limits use time averaging — averaging total RF exposure over a defined interval — a lower duty cycle (such as intermittent SSB voice) allows higher peak transmit power than a continuous-carrier mode like FM or RTTY.',
            'Los campos electromagnéticos de RF son radiación no ionizante; su principal efecto biológico es que la energía de RF calienta el tejido corporal humano. Tres factores determinan la exposición a RF de una señal transmitida: su densidad de potencia, su frecuencia y su ciclo de trabajo. Como los límites de Exposición Máxima Permisible (MPE) utilizan el promedio temporal —promediar la exposición total de RF durante un periodo determinado—, un ciclo de trabajo más bajo permite transmitir niveles de potencia pico mayores sin superar el límite promedio.',
          ),
          L(
            'Under current FCC Part 97 and Part 1 rules (97.13(c) and 1.1307(b)), EVERY amateur station with a time-averaged transmission of more than 1 milliwatt (1 mW) is subject to FCC RF exposure rules — the old band-by-band 50-watt blanket exemption is gone. If your station does not satisfy the updated FCC RF exposure exemption criteria (which weigh power, frequency, and separation distance), you must perform a routine RF exposure evaluation in accordance with FCC OET Bulletin 65.',
            'Bajo las reglas vigentes de la FCC (97.13(c) y 1.1307(b)), TODAS las estaciones de radioaficionado con una transmisión promediada en el tiempo superior a 1 milivatio (1 mW) están sujetas a las normas de exposición a RF. Si tu estación no cumple con los criterios vigentes de exención de la FCC, debes realizar una evaluación rutinaria de exposición a RF conforme al Boletín OET 65 de la FCC.',
          ),
          L(
            'The FCC accepts three valid ways to prove compliance: calculation using FCC OET Bulletin 65 formulas, computer modeling (such as antenna modeling software), or direct measurement using a calibrated field strength meter paired with a calibrated antenna. Whenever an evaluation reveals fields exceeding MPE limits, you must take action to prevent human exposure and restrict access to high-exposure zones. For indoor transmitting antennas, confirm MPE limits are never exceeded in occupied rooms; if a directional beam’s main lobe could expose a neighbor above limits, take precautions so the antenna cannot be pointed toward them while they are present.',
            'La FCC acepta tres métodos válidos para verificar el cumplimiento: cálculo basado en el Boletín OET 65, cálculo mediante modelado por computadora o medición directa con un medidor de intensidad de campo calibrado y una antena calibrada. Si la evaluación revela niveles que exceden los límites permisibles, debes actuar para evitar la exposición humana e impedir el acceso a zonas de alta exposición. Con antenas transmisoras interiores, verifica que no se superen los límites MPE en áreas ocupadas; si el lóbulo principal de una antena direccional pudiera sobreexponer a un vecino, garantiza que no pueda apuntarse en su dirección cuando esté presente.',
          ),
        ],
        table: {
          title: L('FCC RF Exposure Rules & Compliance (G0A)', 'Reglas y cumplimiento de exposición a RF de la FCC (G0A)'),
          headers: [
            L('Rule / Concept', 'Regla / concepto'),
            L('Exact Requirement', 'Requisito exacto'),
            L('Station Action', 'Acción en la estación'),
          ],
          rows: [
            [
              L('Biological effect & factors', 'Efecto biológico y factores'),
              L('Heats tissue; duty cycle, frequency, power density', 'Calienta tejido; ciclo de trabajo, frecuencia, densidad'),
              L('Lower duty cycle permits higher transmit power', 'Menor ciclo de trabajo permite mayor potencia transmitida'),
            ],
            [
              L('Rule scope (1.1307(b))', 'Alcance de la regla (1.1307(b))'),
              L('All stations > 1 mW time-averaged transmission', 'Toda estación > 1 mW promediados en el tiempo'),
              L('Check exemption criteria; if not exempt, run OET 65 eval', 'Verifica exención; si no exenta, realiza evaluación OET 65'),
            ],
            [
              L('3 compliance methods', '3 métodos de cumplimiento'),
              L('OET Bulletin 65 calc, computer model, or measurement', 'Cálculo OET 65, modelado por computadora o medición'),
              L('Measurement requires calibrated meter + calibrated antenna', 'Medir exige medidor calibrado y antena calibrada'),
            ],
            [
              L('Mitigation (97.13(c)(2))', 'Mitigación (97.13(c)(2))'),
              L('Prevent human exposure to excessive RF fields', 'Impedir la exposición humana a campos de RF excesivos'),
              L('Block high-RF zones; check indoor rooms; control beam aim', 'Restringir áreas altas; verificar interiores; controlar dirección'),
            ],
          ],
        },
        refs: ['97.13(c)(1)', '97.13(c)(2)', '1.1307(b)'],
      },
      {
        groups: ['G0B'],
        title: L(
          'Electrical Wiring, Lightning Grounding, Towers & Workshop Safety',
          'Cableado eléctrico, puesta a tierra contra rayos, torres y seguridad de taller',
        ),
        body: [
          L(
            'Station AC power safety is governed by the National Electrical Code (NEC), which sets minimum wire sizes for every circuit breaker so wiring never overheats inside walls. Use at least AWG #12 wire on a 20-ampere circuit breaker, and protect AWG #14 wiring with a 15-ampere fuse or breaker. In a four-conductor 240 VAC circuit (two hot legs, neutral, and ground), connect fuses or circuit breakers ONLY to the hot wires — never fuse a neutral or safety ground. A ground fault circuit interrupter (GFCI) protects against shock by disconnecting AC power the instant current leaks from one or more hot wires directly to ground. Inside high-voltage linear amplifiers and power supplies, a cabinet interlock ensures dangerous voltages are automatically removed whenever the enclosure is opened.',
            'La seguridad eléctrica de la estación se rige por el Código Eléctrico Nacional (NEC). Para un interruptor automático de 20 amperios el calibre mínimo seguro es cable AWG #12, mientras que un cableado AWG #14 requiere un fusible o disyuntor de 15 amperios. En un circuito de 240 VAC de cuatro conductores, los fusibles o disyuntores deben instalarse únicamente en los conductores vivos (hot), nunca en el neutro ni en tierra. Un interruptor de falla a tierra (GFCI) corta la alimentación AC si detecta corriente circulando desde uno o más conductores vivos directamente a tierra. En fuentes o amplificadores, un enclavamiento (interlock) desconecta las tensiones peligrosas al abrir el gabinete.',
          ),
          L(
            'Lightning protection keeps destructive surge energy outside your shack. Always locate the station’s lightning protection ground system outside the building, install lightning arrestors right where the feed lines enter the building, and bond all lightning protection ground rods together with all other grounds (including the AC utility service ground). Bonding every ground together prevents massive voltage differences from flashing across equipment and operators during a nearby strike.',
            'La protección contra descargas atmosféricas mantiene la energía del rayo fuera del cuarto de radio. El sistema de tierra contra rayos debe ubicarse fuera del edificio, los descargadores (pararrayos de línea) deben instalarse exactamente donde las líneas de transmisión entran al edificio, y todas las varillas de tierra contra rayos deben unirse eléctricamente (bonding) con todas las demás puestas a tierra, incluida la tierra del servicio eléctrico.',
          ),
          L(
            'Safe mechanical and workshop habits save lives before you ever press PTT. Before climbing any tower with a safety harness, confirm the harness is rated for the climber’s weight and still within its allowable service life. If the tower supports electrically powered devices (rotators, mast preamps, switches, or lights), make sure every circuit supplying power to the tower is locked out and tagged (LOTO) before climbing. Run emergency generators strictly in a well-ventilated outdoor area to prevent carbon monoxide poisoning, and remember the main hazard of lead-tin solder: lead can contaminate food if hands are not washed carefully after handling it.',
            'Los hábitos seguros en torres y talleres salvan vidas antes de transmitir. Antes de escalar una torre con arnés de seguridad, confirma que esté clasificado para el peso del escalador y dentro de su vida útil permitida. Si la torre alimenta dispositivos eléctricos, asegúrate de que todos los circuitos hacia la torre estén bloqueados y etiquetados (lockout/tagout). Opera cualquier generador de emergencia en un área bien ventilada para evitar intoxicación por monóxido de carbono, y recuerda el riesgo principal de la soldadura de plomo-estaño: el plomo puede contaminar alimentos si no te lavas bien las manos después de manipularla.',
          ),
        ],
        table: {
          title: L('Station Electrical, Grounding & Tower Safety (G0B)', 'Seguridad eléctrica, de tierras y torres (G0B)'),
          headers: [
            L('Safety Area', 'Área de seguridad'),
            L('Exact Rule / Spec', 'Regla / especificación exacta'),
            L('Hazard Prevented', 'Riesgo prevenido'),
          ],
          rows: [
            [
              L('NEC wire & breaker sizing', 'Calibre y disyuntor NEC'),
              L('AWG #12 → 20 A; AWG #14 → 15 A', 'AWG #12 → 20 A; AWG #14 → 15 A'),
              L('Overheated branch-circuit wiring and electrical fire', 'Sobrecalentamiento de conductores e incendios eléctricos'),
            ],
            [
              L('240 VAC fusing & GFCI', 'Protección 240 VAC y GFCI'),
              L('Fuse hot wires only; GFCI trips on hot-to-ground current', 'Solo cables vivos con fusible; GFCI dispara por fuga a tierra'),
              L('Energized chassis faults and lethal AC electrocution', 'Chasis energizados y electrocución por corriente alterna'),
            ],
            [
              L('Power supply interlock', 'Interlock de fuente/amplificador'),
              L('Removes dangerous voltages when cabinet is opened', 'Retira tensiones peligrosas al abrir el gabinete'),
              L('Accidental contact with lethal internal high voltage', 'Contacto accidental con alto voltaje interno'),
            ],
            [
              L('Lightning protection', 'Protección contra rayos'),
              L('Ground system outside; arrestors at entry; bond all rods', 'Tierra afuera; descargadores en entrada; unir todas las varillas'),
              L('Destructive surges and deadly ground potential rise', 'Sobretensiones destructivas y diferencias de potencial'),
            ],
            [
              L('Tower, generator & solder', 'Torre, generador y soldadura'),
              L('Rated/in-life harness; LOTO power; ventilate; wash hands', 'Arnés vigente y adecuado; LOTO; ventilar; lavar manos'),
              L('Falls, shock aloft, carbon monoxide, lead ingestion', 'Caídas, descargas en altura, monóxido e ingestión de plomo'),
            ],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('1 mW FCC Threshold', 'Umbral FCC de 1 mW'),
        text: L(
          'ALL amateur stations transmitting more than 1 mW time-averaged are subject to FCC RF exposure rules; non-exempt stations must evaluate per OET Bulletin 65.',
          'TODA estación con transmisión promediada superior a 1 mW está sujeta a las reglas de exposición a RF de la FCC; si no está exenta, debe evaluarse según el Boletín OET 65.',
        ),
      },
      {
        label: L('Three Evaluation Paths', 'Tres vías de evaluación'),
        text: L(
          'Verify compliance via OET Bulletin 65 calculation, computer modeling, or measurement with a calibrated field strength meter and calibrated antenna.',
          'Verifica el cumplimiento mediante cálculo OET 65, modelado por computadora o medición con medidor de campo calibrado y antena calibrada.',
        ),
      },
      {
        label: L('AWG 12 / 14 Pairing', 'Pareja AWG 12 / 14'),
        text: L(
          'Remember the NEC pair: 20 A breaker needs at least AWG #12 wire; AWG #14 wire takes a 15 A breaker; fuse ONLY hot wires on 240 VAC.',
          'Recuerda el par NEC: disyuntor de 20 A exige mínimo AWG #12; cable AWG #14 lleva disyuntor de 15 A; en 240 VAC solo llevan fusible los cables vivos.',
        ),
      },
      {
        label: L('Single-Point Lightning Ground', 'Tierra única contra rayos'),
        text: L(
          'Keep the lightning ground outside, place arrestors where feed lines enter the building, and bond all ground rods together with every other ground.',
          'Ubica la tierra contra rayos afuera, pon descargadores donde entran las líneas al edificio y une eléctricamente todas las varillas con las demás tierras.',
        ),
      },
      {
        label: L('Tower & Shop Discipline', 'Disciplina en torre y taller'),
        text: L(
          'Verify harness weight rating and service life, lock out/tag out tower power before climbing, run generators in well-ventilated spaces, and wash hands after handling lead-tin solder.',
          'Verifica capacidad y vida útil del arnés, bloquea y etiqueta la energía de la torre antes de subir, usa generadores en áreas ventiladas y lávate las manos tras usar soldadura de plomo-estaño.',
        ),
      },
    ],
    watchOut: L(
      'Watch out for outdated study books on G0A12! The 2023–2027 FCC rule applies to ALL stations above 1 milliwatt time-averaged — NOT just stations above 50 watts. In G0B, remember two easy inversions: smaller AWG numbers mean THICKER wire (#12 handles 20 A, #14 handles 15 A), and lightning ground rods MUST be bonded to the AC utility ground — NEVER left isolated as a separate ground.',
      '¡Cuidado con guías desactualizadas en G0A12! La regla vigente de la FCC aplica a TODAS las estaciones sobre 1 milivatio promediado, no solo sobre 50 vatios. En G0B, evita dos inversiones clásicas: menor número AWG significa cable MÁS grueso (#12 soporta 20 A, #14 soporta 15 A), y las varillas contra rayos DEBEN unirse a la tierra del servicio eléctrico, nunca dejarse aisladas.',
    ),
    callout: L(
      'Evaluate every station over 1 mW, bond all outdoor grounds, fuse hots only, and lock out tower power.',
      'Evalúa toda estación sobre 1 mW, une todas las tierras exteriores, protege solo vivos y bloquea la energía en torres.',
    ),
  },
]
