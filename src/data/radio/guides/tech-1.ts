import { L } from '../../../types'
import type { RadioStudyGuide } from './types'

export const GUIDES_TECH_1: RadioStudyGuide[] = [
  /* ========================================================================
   * T1 — COMMISSION'S RULES (6 exam questions · 6 groups: T1A–T1F)
   * ======================================================================== */
  {
    subelementId: 'T1',
    poolId: 'technician',
    minutes: 12,
    overview: L(
      'FCC Part 97 is the rulebook that keeps amateur spectrum clean, self-policed, and ready for emergencies. You will master why the service exists, exactly where and with how much power a Technician may transmit, how licenses and call signs work, what transmissions are allowed or forbidden, and how control operators stay legal on every contact.',
      'La Parte 97 de la FCC es el reglamento que mantiene el espectro de radioaficionados ordenado, autorregulado y listo para emergencias. Dominarás el propósito del servicio, exactamente en qué bandas y con qué potencia puede transmitir un Technician, cómo funcionan las licencias e indicativos, qué transmisiones se permiten o prohíben y cómo cumple las reglas todo operador de control.',
    ),
    sections: [
      {
        groups: ['T1A'],
        title: L(
          'Basis, Purpose, FCC Authority & Key Part 97 Definitions',
          'Base, propósito, autoridad de la FCC y definiciones clave de la Parte 97',
        ),
        body: [
          L(
            'In the United States, the Federal Communications Commission (FCC) regulates and enforces the Amateur Radio Service under Title 47 CFR Part 97. Section 97.1 defines the Basis and Purpose of the service: advancing skills in both the technical and communication phases of the radio art, providing voluntary noncommercial emergency communications, expanding a reservoir of trained operators and technicians, and enhancing international goodwill. Because amateur frequencies are shared by everyone, willful or malicious interference is strictly prohibited.',
            'En Estados Unidos, la Comisión Federal de Comunicaciones (FCC) regula y hace cumplir las normas del Servicio de Radioaficionados bajo el Título 47 CFR Parte 97. La sección 97.1 establece la base y el propósito del servicio: impulsar las habilidades en las fases técnica y de comunicación del arte radial, ofrecer comunicaciones voluntarias y no comerciales de emergencia, formar una reserva de operadores y técnicos capacitados y fomentar la buena voluntad internacional. Como las frecuencias se comparten, la interferencia deliberada o maliciosa está estrictamente prohibida.',
          ),
          L(
            'After you pass your exam, the FCC sends an email with a link to download your official license grant—paper mail is no longer used by default. Legal proof that your operator/primary station license has been issued is its appearance in the FCC Universal Licensing System (ULS) database. When identifying on phone (voice), using a standard phonetic alphabet is encouraged—not mandatory, just great practice for clarity.',
            'Después de aprobar tu examen, la FCC te envía un correo electrónico con un enlace para descargar tu licencia oficial; ya no se depende del correo postal tradicional. La prueba legal de que se emitió tu licencia de operador y estación primaria es que aparezca en la base de datos ULS de la FCC. Al identificarte en fonía (voz), se fomenta el uso del alfabeto fonético estándar: no es obligatorio, pero mejora muchísimo la claridad.',
          ),
          L(
            'Part 97 also defines specialized stations and local coordination roles you will encounter right away. A space station is any amateur station located more than 50 km above Earth’s surface. Automatically controlled HF propagation beacons operate on 10 meters between 28.200 MHz and 28.300 MHz. Rather than having the FCC assign repeater channels, a Volunteer Frequency Coordinator—selected by local or regional amateurs eligible to operate repeater or auxiliary stations—recommends transmit/receive pairs. Finally, to serve as control operator of a RACES (Radio Amateur Civil Emergency Service) station, you need both an FCC amateur license and certification of current enrollment by a civil defense organization.',
            'La Parte 97 también define estaciones especializadas y roles locales que verás desde el principio. Una estación espacial es cualquier estación de radioaficionado ubicada a más de 50 km sobre la superficie terrestre. Las balizas de propagación en HF con control automático operan en la banda de 10 metros, entre 28.200 MHz y 28.300 MHz. En lugar de que la FCC asigne pares de repetidores, un Coordinador Voluntario de Frecuencias —elegido por los radioaficionados locales o regionales elegibles para operar repetidores o estaciones auxiliares— recomienda los canales de transmisión y recepción. Por último, para ser operador de control de una estación RACES necesitas tu licencia de la FCC y la certificación de inscripción vigente de una organización de defensa civil.',
          ),
        ],
        refs: ['97.1', '97.3', '97.7', '97.23', '97.101', '97.119', '97.203', '97.407'],
      },
      {
        groups: ['T1B'],
        title: L(
          'Technician Band Privileges, Emission Modes & Power Limits',
          'Privilegios de bandas, modos de emisión y límites de potencia del Technician',
        ),
        body: [
          L(
            'A Technician license unlocks full amateur privileges across every VHF, UHF, and microwave band from 6 meters (50 MHz) upward, plus valuable slices of HF. Know the signature frequencies tested on the exam: 52.525 MHz lies inside the 6-meter band (50–54 MHz), and 146.52 MHz is inside the 2-meter band (144–148 MHz). Any Technician or higher licensee is legally authorized to contact the International Space Station (ISS) on VHF bands. Digital modes such as FT8 are permitted for Technicians across 10 meters, 6 meters, and 2 meters—as well as higher VHF/UHF bands.',
            'La licencia Technician desbloquea privilegios completos en todas las bandas de VHF, UHF y microondas desde 6 metros (50 MHz) hacia arriba, además de segmentos muy útiles en HF. Reconoce las frecuencias clave del examen: 52.525 MHz pertenece a la banda de 6 metros (50–54 MHz) y 146.52 MHz pertenece a la banda de 2 metros (144–148 MHz). Cualquier operador con licencia Technician o superior puede comunicarse con la Estación Espacial Internacional (ISS) en bandas de VHF. Los modos digitales como FT8 están autorizados para Technicians en 10 metros, 6 metros y 2 metros, así como en bandas superiores.',
          ),
          L(
            'Mode rules have crisp boundaries you must respect. On HF, Technicians hold phone (voice) privileges on the 10-meter band only—specifically 28.300 MHz to 28.500 MHz using SSB (single sideband)—alongside CW/data from 28.000 to 28.300 MHz and CW-only segments on 80, 40, and 15 meters. Above 50 MHz, SSB phone is allowed in at least some segment of every amateur band, while the bottom 100 kHz of 6 meters (50.0–50.1 MHz) and 2 meters (144.0–144.1 MHz) are reserved exclusively for CW.',
            'Las reglas de modos tienen límites precisos que debes respetar. En HF, los operadores Technician tienen privilegios de fonía (voz) únicamente en la banda de 10 metros —en concreto, de 28.300 MHz a 28.500 MHz en SSB (banda lateral única)—, junto con CW/datos de 28.000 a 28.300 MHz y segmentos exclusivos de CW en 80, 40 y 15 metros. Por encima de 50 MHz se permite fonía SSB en al menos algún segmento de todas las bandas de radioaficionado, mientras que los primeros 100 kHz de 6 metros (50.0–50.1 MHz) y de 2 metros (144.0–144.1 MHz) están reservados exclusivamente para CW.',
          ),
          L(
            'Power limits split cleanly at 30 MHz: Technician stations are limited to 200 watts PEP (peak envelope power) in their HF segments, and up to 1500 watts PEP above 30 MHz except where specific band restrictions apply. In band segments where the Amateur Radio Service is secondary (such as parts of 70 cm or 33 cm), non-amateur primary stations operate there and you must avoid interfering with them. Never tune right onto a band or sub-band edge: leave a safety margin to account for display calibration error, transmitter frequency drift, and modulation sidebands extending past the carrier.',
            'Los límites de potencia se dividen claramente en 30 MHz: los operadores Technician tienen un máximo de 200 vatios PEP (potencia pico de envolvente) en sus segmentos de HF y hasta 1500 vatios PEP por encima de 30 MHz, salvo restricciones específicas de banda. En los segmentos donde el Servicio de Radioaficionados tiene asignación secundaria (como partes de 70 cm o 33 cm), operan estaciones primarias no radioaficionadas y debes evitar causarles interferencia. Nunca transmitas exactamente en el borde de una banda o subbanda: deja margen para errores de calibración del dial, deriva de frecuencia del transmisor y bandas laterales de modulación.',
          ),
        ],
        table: {
          title: L('Technician Class Band Privileges & Power Limits', 'Privilegios de bandas y potencia — Clase Technician'),
          headers: [
            L('Band', 'Banda'),
            L('Frequency Range', 'Rango de frecuencia'),
            L('Authorized Modes', 'Modos autorizados'),
            L('Max Power (PEP)', 'Potencia máx. (PEP)'),
          ],
          rows: [
            [
              L('80 m, 40 m, 15 m (HF)', '80 m, 40 m, 15 m (HF)'),
              L('3.525–3.600, 7.025–7.125, 21.025–21.200 MHz', '3.525–3.600, 7.025–7.125, 21.025–21.200 MHz'),
              L('CW only', 'Solo CW'),
              L('200 W', '200 W'),
            ],
            [
              L('10 m CW/Data (HF)', '10 m CW/Datos (HF)'),
              L('28.000–28.300 MHz (Beacons: 28.200–28.300)', '28.000–28.300 MHz (Balizas: 28.200–28.300)'),
              L('CW, RTTY, data (e.g., FT8)', 'CW, RTTY, datos (p. ej., FT8)'),
              L('200 W', '200 W'),
            ],
            [
              L('10 m Phone (HF)', '10 m Fonía (HF)'),
              L('28.300–28.500 MHz', '28.300–28.500 MHz'),
              L('SSB phone (only Technician HF phone band)', 'Fonía SSB (única banda de voz en HF)'),
              L('200 W', '200 W'),
            ],
            [
              L('6 m (VHF)', '6 m (VHF)'),
              L('50.0–54.0 MHz (52.525 MHz FM simplex)', '50.0–54.0 MHz (52.525 MHz FM símplex)'),
              L('50.0–50.1 CW only; 50.1–54.0 all modes (SSB, FM, FT8)', '50.0–50.1 solo CW; 50.1–54.0 todos los modos'),
              L('1500 W', '1500 W'),
            ],
            [
              L('2 m (VHF)', '2 m (VHF)'),
              L('144.0–148.0 MHz (146.52 MHz FM simplex)', '144.0–148.0 MHz (146.52 MHz FM símplex)'),
              L('144.0–144.1 CW only; 144.1–148.0 all modes & ISS VHF', '144.0–144.1 solo CW; 144.1–148.0 todos los modos e ISS'),
              L('1500 W', '1500 W'),
            ],
            [
              L('1.25 m, 70 cm & above', '1.25 m, 70 cm y superiores'),
              L('222–225 MHz, 420–450 MHz, 902 MHz+', '222–225 MHz, 420–450 MHz, 902 MHz+'),
              L('All modes (SSB allowed in every band > 50 MHz)', 'Todos los modos (SSB en toda banda > 50 MHz)'),
              L('1500 W (unless restricted)', '1500 W (salvo restricción)'),
            ],
          ],
        },
        refs: ['97.101', '97.207', '97.301', '97.303', '97.305', '97.313'],
      },
      {
        groups: ['T1C'],
        title: L(
          'License Classes, Call Signs, Renewals & International Rules',
          'Clases de licencia, indicativos, renovaciones y operación internacional',
        ),
        body: [
          L(
            'The FCC currently issues three classes of new amateur radio licenses: Technician, General, and Amateur Extra. (Legacy Novice and Advanced grants may still be renewed, but no new ones are issued.) New Technician licensees receive a sequential Group D call sign in the 2×3 format—two prefix letters, one numeral, and three suffix letters, such as KF1XXX—whereas shorter 1×2 (W1XX) and 2×1 (KA1X) formats belong to Amateur Extra. Once licensed, any licensed amateur may apply for a vanity call sign within the groups permitted for their class.',
            'Actualmente la FCC expide tres clases de nuevas licencias de radioaficionado: Technician, General y Amateur Extra (las antiguas Novice y Advanced aún pueden renovarse, pero ya no se emiten nuevas). Los nuevos Technicians reciben un indicativo secuencial del Grupo D en formato 2×3 —dos letras de prefijo, un dígito y tres letras de sufijo, como KF1XXX—, mientras que los formatos cortos 1×2 (W1XX) y 2×1 (KA1X) corresponden a Amateur Extra. Una vez licenciado, cualquier radioaficionado puede solicitar un indicativo personalizado (vanity) dentro de los grupos permitidos para su clase.',
          ),
          L(
            'You may transmit for the very first time as soon as your operator/station license grant appears in the FCC ULS database. A normal license term runs 10 years, and you may submit a renewal request starting 90 days before expiration. If you miss your expiration date, there is a 2-year grace period during which you can still renew without retesting—however, you may NOT transmit during the grace period until the renewal is granted. Always keep your email and mailing address current in ULS: if the FCC cannot reach you by email, it can revoke your station license or suspend your operator license.',
            'Puedes transmitir por primera vez tan pronto como tu licencia de operador/estación aparezca en la base de datos ULS de la FCC. La vigencia normal es de 10 años y puedes solicitar la renovación desde 90 días antes del vencimiento. Si tu licencia vence, existe un periodo de gracia de 2 años para renovar sin volver a examinarte, pero NO puedes transmitir durante ese periodo de gracia hasta que se apruebe la renovación. Mantén siempre vigentes tu correo electrónico y dirección postal en ULS: si la FCC no logra contactarte por correo electrónico, puede revocar tu licencia de estación o suspender tu licencia de operador.',
          ),
          L(
            'FCC Part 97 applies wherever the FCC regulates amateur radio, including aboard US-documented vessels in international waters—provided you obtain the ship master’s (captain’s) permission first. When communicating with foreign amateur stations, your transmissions must remain limited to communications incidental to the purposes of the Amateur Radio Service and remarks of a personal character.',
            'La Parte 97 rige en todos los lugares regulados por la FCC, incluidas embarcaciones documentadas en Estados Unidos en aguas internacionales, siempre que obtengas primero el permiso del capitán (master) de la embarcación. Al comunicarte con estaciones extranjeras, las transmisiones deben limitarse a asuntos propios del Servicio de Radioaficionados y comentarios de carácter personal.',
          ),
        ],
        table: {
          title: L('FCC License Lifecycle & Call Sign Quick-Reference', 'Ciclo de vida de la licencia e indicativos FCC'),
          headers: [
            L('Topic', 'Tema'),
            L('Exact FCC Rule / Value', 'Regla / valor exacto de la FCC'),
          ],
          rows: [
            [L('New license classes issued', 'Clases nuevas expedidas'), L('Technician, General, Amateur Extra', 'Technician, General, Amateur Extra')],
            [L('Group D (Technician) format', 'Formato Grupo D (Technician)'), L('2×3 format (e.g., KF1XXX)', 'Formato 2×3 (p. ej., KF1XXX)')],
            [L('Vanity call sign eligibility', 'Elegibilidad para indicativo vanity'), L('Any licensed amateur', 'Cualquier radioaficionado con licencia')],
            [L('When first TX is allowed', 'Cuándo puedes transmitir por primera vez'), L('As soon as grant appears in FCC ULS', 'En cuanto aparezca en la base ULS de la FCC')],
            [L('License term / Renewal window', 'Vigencia / Ventana de renovación'), L('10 years / up to 90 days before expiration', '10 años / desde 90 días antes del vencimiento')],
            [L('Grace period after expiration', 'Periodo de gracia tras vencer'), L('2 years — NO transmitting until renewed', '2 años — PROHIBIDO transmitir hasta renovar')],
          ],
        },
        refs: ['97.5', '97.9', '97.11', '97.17', '97.19', '97.21', '97.23', '97.25', '97.117'],
      },
      {
        groups: ['T1D'],
        title: L(
          'Authorized & Prohibited Transmissions',
          'Transmisiones autorizadas y prohibidas',
        ),
        body: [
          L(
            'Amateur radio is noncommercial and transparent by law, so Part 97 bars several familiar categories—each with narrow, logical exceptions tested on the exam. Broadcasting—defined by the FCC as transmissions intended for reception by the general public—is prohibited, even though certain targeted one-way transmissions (like Morse code practice, bulletins for amateurs, telemetry, or auxiliary point-to-point links from a remote repeater receiver to the main repeater transmitter) are permitted. Obscene or indecent language is strictly forbidden, and you may not communicate with stations in any country whose administration has notified the ITU that it objects.',
            'La radioafición es no comercial y abierta por ley, por lo que la Parte 97 prohíbe varias categorías con excepciones muy precisas que aparecen en el examen. La radiodifusión —definida por la FCC como transmisiones destinadas al público en general— está prohibida, aunque sí se permiten ciertas transmisiones unidireccionales específicas (práctica de código Morse, boletines de interés amateur, telemetría o enlaces auxiliares punto a punto entre un receptor remoto y el transmisor principal de un repetidor). El lenguaje obsceno o indecente está totalmente prohibido, y no puedes comunicarte con países cuya administración haya notificado a la UIT que se opone.',
          ),
          L(
            'Notice the exact exceptions to the big “no” rules. Messages encoded to obscure their meaning (ciphers or encryption) are barred except when sending control commands (telecommand) to space stations or radio-controlled model craft. Music on phone is banned except when incidental to an authorized retransmission of manned spacecraft communications (such as NASA wake-up music from the ISS). You may announce equipment for sale or trade only when it is amateur radio equipment and not on a regular commercial basis.',
            'Fíjate en las excepciones exactas a las grandes prohibiciones. Los mensajes cifrados para ocultar su significado están prohibidos salvo al enviar comandos de control (telecomando) a estaciones espaciales o aeromodelos/modelos a control remoto. La música en fonía está prohibida excepto cuando es incidental a una retransmisión autorizada de naves espaciales tripuladas (como la música de despertador de la NASA desde la ISS). Solo puedes anunciar equipos en venta o intercambio cuando sean equipos de radioafición y de manera ocasional, nunca regular ni comercial.',
          ),
          L(
            'Compensation and news-gathering follow the same noncommercial logic: a control operator may receive pay for operating only in narrow cases such as classroom instruction at an educational institution, and amateurs may support broadcasting, program production, or news gathering only when no other means exist and the information directly concerns the immediate safety of human life or protection of property. Finally, on-the-air test transmissions still require station identification; the sole case where transmitting without on-the-air ID is allowed is controlling model craft under §97.215.',
            'La remuneración y el apoyo a medios siguen el mismo principio no comercial: un operador de control solo puede recibir pago en casos muy acotados, como la enseñanza en el aula de una institución educativa, y solo puede apoyar radiodifusión, producción de programas o cobertura informativa cuando no existan otros medios y se trate directamente de la seguridad inmediata de vidas humanas o protección de bienes. Por último, las transmisiones de prueba al aire sí exigen identificación; el único caso en el que se permite transmitir sin identificarse al aire es el control de modelos a radiocontrol (§97.215).',
          ),
        ],
        refs: ['97.3', '97.111', '97.113', '97.119', '97.201', '97.211', '97.215'],
      },
      {
        groups: ['T1E'],
        title: L(
          'Control Operator, Control Point & Control Types',
          'Operador de control, punto de control y tipos de control',
        ),
        body: [
          L(
            'Every single transmission from an amateur station must be overseen by a licensed control operator—an amateur station may NEVER transmit without one. Part 97 defines the control operator as an amateur operator designated by the station licensee to be responsible for transmissions and FCC rules compliance at that station. The station licensee designates who serves as control operator, and whenever someone other than the licensee is acting as control operator, BOTH the control operator AND the station licensee share legal responsibility for proper operation.',
            'Toda transmisión de una estación de radioaficionado debe contar con un operador de control con licencia: una estación NUNCA puede transmitir sin uno. La Parte 97 define al operador de control como el radioaficionado designado por el titular de la licencia de la estación para responder por las transmisiones y el cumplimiento de las normas de la FCC. El titular de la estación designa al operador de control, y cuando esa función la ejerce otra persona, AMBOS —el operador de control y el titular de la estación— comparten la responsabilidad legal por la operación correcta.',
          ),
          L(
            'A station’s transmitting frequency privileges are always determined by the class of operator license held by the control operator—never by the station owner’s license or whoever else happens to be in the room. Therefore, outside a genuine life-or-property emergency, a Technician may at no time serve as control operator in an Amateur Extra-only segment. Similarly, anyone licensed to transmit on a satellite’s uplink frequency may serve as control operator of a station communicating through an amateur satellite or space station.',
            'Los privilegios de frecuencia de transmisión dependen siempre de la clase de licencia del operador de control, nunca de la del dueño del equipo ni de otras personas presentes. Por eso, fuera de una emergencia real de vida o bienes, un Technician en ningún momento puede actuar como operador de control en un segmento exclusivo de Amateur Extra. Del mismo modo, cualquier radioaficionado autorizado para transmitir en la frecuencia de subida (uplink) de un satélite puede ser operador de control para comunicarse a través de ese satélite o estación espacial.',
          ),
          L(
            'The control point is the physical location where the control operator performs control duties. Part 97 recognizes three control methods: local control (hands directly on the rig), remote control (operating through a control link from afar, such as operating a station over the internet—which ANY amateur station is permitted to use), and automatic control (devices and procedures keep transmissions compliant without a control operator sitting at a control point, with repeaters being the classic example).',
            'El punto de control es el lugar donde el operador de control ejerce su función. La Parte 97 reconoce tres métodos: control local (frente al transceptor), control remoto (operando a distancia mediante un enlace de control, como controlar la estación por internet, permitido para CUALQUIER estación de radioaficionado) y control automático (dispositivos y procedimientos mantienen la conformidad sin operador en un punto de control, cuyo ejemplo clásico es un repetidor).',
          ),
        ],
        refs: ['97.3', '97.7', '97.103', '97.109', '97.205', '97.207', '97.301'],
      },
      {
        groups: ['T1F'],
        title: L(
          'Station Identification, Repeaters, Third-Party Traffic & Clubs',
          'Identificación de estación, repetidores, tráfico de terceros y clubes',
        ),
        body: [
          L(
            'Clear station identification keeps amateur radio accountable. You must transmit your FCC-assigned call sign at least every 10 minutes during a communication and at the end of the communication—even when using helpful event tactical call signs like “Race Headquarters.” On phone (voice), station identification must be in English and may be sent using either a phone or CW emission (many repeaters identify automatically in Morse code). When adding a self-assigned indicator on phone, saying “stroke,” “slant,” or “slash” (e.g., “KL7CC slash W3”) are all acceptable.',
            'La identificación clara mantiene la responsabilidad en las bandas. Debes transmitir tu indicativo asignado por la FCC al menos cada 10 minutos durante una comunicación y al finalizarla, incluso cuando utilices indicativos tácticos en eventos como “Race Headquarters”. En fonía, la identificación debe hacerse en inglés y puede enviarse en fonía o en CW (muchos repetidores se identifican automáticamente en Morse). Al usar indicadores autoasignados en fonía, son válidos “stroke”, “slant” o “slash” (por ejemplo, “KL7CC slash W3”).',
          ),
          L(
            'Third-party communications are messages passed from one amateur control operator to another on behalf of another person (such as letting an unlicensed friend speak into your microphone under your supervision). Domestic third-party traffic within the US is allowed, but when an unlicensed person speaks to a foreign amateur station through a US-controlled station, that foreign country must have an active third-party agreement with the United States.',
            'Las comunicaciones de terceros son mensajes transmitidos de un operador de control a otro en nombre de una tercera persona (como dejar hablar por tu micrófono a un invitado sin licencia bajo tu supervisión directa). El tráfico nacional de terceros dentro de EE. UU. está permitido, pero si una persona sin licencia habla con una estación extranjera a través de una estación bajo control estadounidense, ese país debe tener un acuerdo de terceros vigente con Estados Unidos.',
          ),
          L(
            'A repeater station simultaneously retransmits the signal of another amateur station on a different channel or channels. If a repeater inadvertently retransmits communications that violate FCC rules, accountability falls on the control operator of the originating station—not the repeater owner. To obtain a club station license grant, a club must have at least four members (and a licensed trustee). Finally, the station licensee must make the station and its records available for inspection at any time upon request by an FCC representative.',
            'Una estación repetidora retransmite simultáneamente la señal de otra estación de radioaficionado en uno o más canales diferentes. Si un repetidor retransmite de forma inadvertida comunicaciones que infringen las normas de la FCC, la responsabilidad recae en el operador de control de la estación de origen, no en el propietario del repetidor. Para obtener una licencia de estación de club, el club debe contar al menos con cuatro miembros (y un fideicomisario con licencia). Por último, el titular debe poner la estación y sus registros a disposición de un representante de la FCC para inspección en cualquier momento que lo solicite.',
          ),
        ],
        refs: ['97.3', '97.5', '97.103', '97.115', '97.119', '97.205'],
      },
    ],
    keyPoints: [
      {
        label: L('First Transmission & Email', 'Primera transmisión y correo'),
        text: L(
          'Transmit only after your grant appears in FCC ULS; keep your ULS email valid or risk license suspension/revocation.',
          'Transmite solo cuando tu licencia aparezca en ULS; mantén vigente tu correo electrónico en ULS para evitar suspensión o revocación.',
        ),
      },
      {
        label: L('Technician HF & VHF Limits', 'Límites HF y VHF del Technician'),
        text: L(
          'HF phone is 10 m only (28.300–28.500 MHz) at 200 W PEP max; above 30 MHz allows up to 1500 W PEP, with 50.0–50.1 and 144.0–144.1 MHz CW-only.',
          'Voz en HF solo en 10 m (28.300–28.500 MHz) con 200 W PEP máx.; arriba de 30 MHz hasta 1500 W PEP, con 50.0–50.1 y 144.0–144.1 MHz solo en CW.',
        ),
      },
      {
        label: L('10-Year Term / 90-Day / 2-Year Grace', 'Vigencia 10 años / 90 días / 2 años de gracia'),
        text: L(
          'Licenses last 10 years, can renew starting 90 days prior, and have a 2-year grace period during which transmitting is prohibited.',
          'La licencia dura 10 años, se renueva desde 90 días antes y tiene 2 años de gracia en los que no se puede transmitir.',
        ),
      },
      {
        label: L('Control Operator Rule', 'Regla del operador de control'),
        text: L(
          'Never transmit without a control operator; their license class sets station privileges, and both licensee and control operator share accountability.',
          'Nunca transmitas sin operador de control; su clase fija los privilegios y tanto el titular como el operador responden ante la FCC.',
        ),
      },
      {
        label: L('ID Every 10 Minutes & At End', 'Identificación cada 10 minutos y al final'),
        text: L(
          'ID in English (phone or CW) at least every 10 minutes and at the end of a contact—even during test transmissions or tactical net use; only model-craft control is exempt.',
          'Identifícate en inglés (voz o CW) al menos cada 10 minutos y al terminar —incluso en pruebas o con indicativos tácticos—; solo el control de modelos está exento.',
        ),
      },
    ],
    watchOut: L(
      'Three classic T1 traps trip up exam takers. First, never confuse the 2-year grace period with active privileges: once expired, you cannot transmit a single watt until your renewal clears in ULS. Second, remember that automated repeaters do NOT make the repeater owner liable for a rule-breaker’s words—the originating station’s control operator is accountable. Third, notice that phonetics are encouraged (not required) on phone, while English IS required for phone station ID.',
      'Tres trampas clásicas en T1 suelen confundir en el examen. Primero, no confundas el periodo de gracia de 2 años con una licencia activa: si expiró, no puedes transmitir hasta que la renovación figure en ULS. Segundo, si un repetidor retransmite una infracción de forma inadvertida, el responsable es el operador de control de la estación de origen, no el dueño del repetidor. Tercero, recuerda que el alfabeto fonético se fomenta (no es obligatorio), mientras que el idioma inglés sí es obligatorio al identificarte en fonía.',
    ),
    callout: L(
      'Check ULS before your first PTT, stay off band edges, identify every 10 minutes in English, and never key up without a licensed control operator.',
      'Revisa ULS antes de tu primer PTT, evita los bordes de banda, identifícate cada 10 minutos en inglés y nunca transmitas sin operador de control.',
    ),
  },

  /* ========================================================================
   * T2 — OPERATING PROCEDURES (3 exam questions · 3 groups: T2A–T2C)
   * ======================================================================== */
  {
    subelementId: 'T2',
    poolId: 'technician',
    minutes: 8,
    overview: L(
      'Knowing FCC laws keeps you legal, while good operating procedures make you welcome on every frequency. Here you will learn VHF/UHF band plans, repeater offsets and calling conventions, access tones and DMR talkgroups, practical Q signals, and how amateurs organize ARES, RACES, and formal message traffic during emergencies.',
      'Conocer las normas de la FCC te mantiene legal, mientras que los buenos procedimientos operativos te hacen bienvenido en cualquier frecuencia. Aquí aprenderás planes de banda VHF/UHF, desplazamientos de repetidores y llamadas, tonos de acceso y grupos de conversación DMR, códigos Q prácticos y cómo se organizan ARES, RACES y el tráfico formal de mensajes en emergencias.',
    ),
    sections: [
      {
        groups: ['T2A'],
        title: L(
          'Band Plans, Repeater Offsets, Simplex & Calling Procedures',
          'Planes de banda, desplazamientos de repetidor, símplex y llamadas',
        ),
        body: [
          L(
            'Beyond the legal privileges written in FCC Part 97, amateurs follow a band plan—a voluntary guideline that groups compatible modes and activities (FM repeaters, FM simplex, weak-signal SSB/CW, satellites) into neat neighborhoods so stations do not interfere with one another. When two stations transmit and receive on the exact same frequency directly, that is simplex operation. The national FM simplex calling frequency on 2 meters is 146.520 MHz, a universal hangout where mobile and portable operators call each other before moving to another open simplex channel.',
            'Más allá de los privilegios legales de la Parte 97, los radioaficionados siguen un plan de banda: una guía voluntaria que organiza los distintos modos y actividades (repetidores FM, FM símplex, SSB/CW de señal débil, satélites) para evitar interferencias mutuas. Cuando dos estaciones transmiten y reciben directamente en la misma frecuencia se habla de operación símplex. La frecuencia nacional de llamada en FM símplex para la banda de 2 metros es 146.520 MHz, punto de encuentro habitual antes de pasar a otro canal símplex libre.',
          ),
          L(
            'Repeaters sit on mountaintops or tall towers, receiving weak handheld signals on one frequency (the input) and simultaneously retransmitting them at high power on another (the output). The difference between a repeater’s transmit and receive frequencies is called the repeater offset. Memorize the two universal VHF/UHF standard offsets: ±600 kHz on 2 meters (144–148 MHz) and ±5 MHz on 70 centimeters (420–450 MHz).',
            'Los repetidores se ubican en cumbres o torres altas: reciben señales débiles de portátiles en una frecuencia (entrada) y las retransmiten simultáneamente a mayor potencia en otra (salida). La diferencia entre las frecuencias de transmisión y recepción de un repetidor se llama desplazamiento (offset). Memoriza los dos desplazamientos estándar de VHF/UHF: ±600 kHz en 2 metros (144–148 MHz) y ±5 MHz en 70 centímetros (420–450 MHz).',
          ),
          L(
            'Calling etiquette differs sharply between simplex and repeaters. The procedural signal “CQ” means “calling any station.” On simplex or HF phone (not using a repeater), repeat “CQ” a few times, say “this is” and your call sign, then pause to listen before repeating. On an FM repeater, calling CQ sounds clunky—customary practice is simply to announce your call sign followed by “listening.” Whenever you call a specific station on a repeater or answer someone’s CQ call, always state the other station’s call sign first, followed by your own call sign.',
            'La etiqueta de llamada cambia mucho entre símplex y repetidores. La señal de procedimiento “CQ” significa “llamando a cualquier estación”. En símplex o fonía HF (sin repetidor), repite “CQ” unas pocas veces, di “this is” (o “aquí”) y tu indicativo, y luego haz una pausa para escuchar antes de repetir. En un repetidor FM no se acostumbra llamar CQ: lo habitual es decir tu indicativo seguido de “listening” (o “a la escucha”). Siempre que llames a una estación específica en un repetidor o respondas a un CQ, di primero el indicativo de la otra estación y después el tuyo.',
          ),
        ],
        table: {
          title: L('VHF/UHF Offsets, Simplex & Calling Conventions', 'Desplazamientos VHF/UHF, símplex y convenciones de llamada'),
          headers: [
            L('Operating Task', 'Operación'),
            L('Standard Value / Phrase', 'Valor estándar / Frase habitual'),
          ],
          rows: [
            [L('2-meter repeater offset', 'Desplazamiento repetidor 2 m'), L('±600 kHz (±0.6 MHz)', '±600 kHz (±0.6 MHz)')],
            [L('70-centimeter repeater offset', 'Desplazamiento repetidor 70 cm'), L('±5 MHz', '±5 MHz')],
            [L('2-meter national FM simplex calling', 'Llamada nacional FM símplex en 2 m'), L('146.520 MHz', '146.520 MHz')],
            [L('Looking for any contact (simplex)', 'Buscar contacto cualquiera (símplex)'), L('Repeat “CQ,” then “this is” + your call sign, pause', 'Repetir “CQ”, luego tu indicativo y escuchar')],
            [L('Looking for any contact (repeater)', 'Buscar contacto cualquiera (repetidor)'), L('Your call sign + “listening”', 'Tu indicativo + “listening” / “a la escucha”')],
            [L('Calling a known station or replying to CQ', 'Llamar a estación conocida o responder CQ'), L('Other station’s call sign, then your call sign', 'Indicativo de la otra estación, luego el tuyo')],
          ],
        },
      },
      {
        groups: ['T2B'],
        title: L(
          'FM Repeaters, Access Tones, DMR Digital Voice & Q Signals',
          'Repetidores FM, tonos de acceso, voz digital DMR y códigos Q',
        ),
        body: [
          L(
            'A receiver’s squelch control mutes speaker hiss when no signal is present. Repeaters use tone-coded squelch so stray noise or distant stations do not key them up: CTCSS (Continuous Tone-Coded Squelch System) adds a sub-audible tone beneath your voice to open the repeater’s squelch, while DCS uses a digital code. If you can hear a repeater’s output clearly but cannot trigger it, check three culprits: improper repeater offset, wrong CTCSS tone, or wrong DCS code. For remote repeater commands (such as autopatch or linking), operators send DTMF—dual-tone multi-frequency pairs like telephone touch-tones. In a linked repeater network, a signal received by any single repeater is retransmitted by every repeater in the network.',
            'El control de silenciador (squelch) silencia el ruido del receptor cuando no hay señal. Los repetidores usan silenciador codificado para que el ruido o estaciones lejanas no los activen: CTCSS transmite un tono subaudible junto con tu voz para abrir el squelch del repetidor, mientras que DCS usa un código digital. Si escuchas claramente la salida de un repetidor pero no logras abrirlo, revisa tres causas: desplazamiento incorrecto, tono CTCSS equivocado o código DCS equivocado. Para comandos del repetidor se usa DTMF (dos tonos de audio simultáneos, como el teclado telefónico). En una red de repetidores enlazados, la señal que recibe uno se retransmite por todos los repetidores de la red.',
          ),
          L(
            'Good VHF/UHF habits solve most everyday headaches. Press your transceiver’s reverse function to listen on the repeater’s input frequency—if you hear the other station directly, move to a designated simplex channel so nearby stations can talk without tying up the repeater. If your FM voice audio drops out (clips) on loud syllables, you are talking too loudly and causing excessive deviation outside the repeater’s passband—back slightly away from the mic. And because nobody owns an amateur frequency, if two stations interfere with each other on the same frequency, both should courteously negotiate continued use.',
            'Los buenos hábitos en VHF/UHF resuelven la mayoría de los problemas diarios. Activa la función reverse (inversa) de tu transceptor para escuchar en la frecuencia de entrada del repetidor: si escuchas directamente a la otra estación, pasen a un canal símplex para comunicarse sin ocupar el repetidor. Si tu audio en FM se entrecorta en los picos de voz, estás hablando demasiado fuerte y excedes la desviación de FM; aléjate un poco del micrófono. Como nadie es dueño de una frecuencia, si dos estaciones se interfieren en el mismo canal deben negociar cortésmente su uso.',
          ),
          L(
            'Digital Mobile Radio (DMR) repeaters add two essential concepts. First, a digital color code is an access code (0–15) programmed into your DMR transmitter to access a specific repeater—much like CTCSS on analog FM. Second, a talkgroup is a numeric identifier that organizes radio traffic by topic or region so listeners only hear the group they choose; you join a talkgroup by programming its ID or code into your radio. Finally, memorize two high-frequency Q signals used in voice and CW alike: QRM means interference from other stations (man-made), and QSY means changing frequency.',
            'Los repetidores digitales DMR introducen dos conceptos esenciales. Primero, el código de color digital (color code) es un código de acceso (0–15) que se programa en el transmisor DMR para acceder a un repetidor específico, equivalente al CTCSS en FM analógica. Segundo, un grupo de conversación (talkgroup) es un identificador que organiza el tráfico radial para que cada usuario escuche solo el grupo deseado; te unes programando el ID o código del grupo en tu radio. Por último, memoriza dos señales Q muy usadas: QRM indica interferencia de otras estaciones y QSY significa cambiar de frecuencia.',
          ),
        ],
        table: {
          title: L('Repeater Features, DMR Access & Key Q Signals', 'Funciones de repetidor, acceso DMR y códigos Q clave'),
          headers: [
            L('Term / Control', 'Término / Control'),
            L('What It Does', 'Función principal'),
          ],
          rows: [
            [L('Squelch', 'Squelch (silenciador)'), L('Mutes receiver audio when no signal is present', 'Silencia el audio del receptor cuando no hay señal')],
            [L('Reverse function', 'Función reverse (inversa)'), L('Listens on a repeater’s input frequency', 'Escucha en la frecuencia de entrada del repetidor')],
            [L('CTCSS / DCS', 'CTCSS / DCS'), L('Sub-audible tone (CTCSS) or digital code (DCS) to open repeater squelch', 'Tono subaudible (CTCSS) o código digital (DCS) para abrir el repetidor')],
            [L('DTMF', 'DTMF'), L('Two simultaneous audio tones for repeater control signaling', 'Dos tonos de audio simultáneos para señalización de control')],
            [L('DMR Color Code', 'Color Code DMR'), L('Access code programmed into transmitter to key a specific DMR repeater', 'Código de acceso programado para activar un repetidor DMR específico')],
            [L('DMR Talkgroup', 'Talkgroup DMR'), L('Group ID that organizes DMR traffic; join by programming its ID', 'Identificador que organiza el tráfico DMR; se une programando su ID')],
            [L('QRM / QSY', 'QRM / QSY'), L('QRM = interference from other stations; QSY = changing frequency', 'QRM = interferencia de otras estaciones; QSY = cambiar de frecuencia')],
          ],
        },
      },
      {
        groups: ['T2C'],
        title: L(
          'Public Service, Emergencies, ARES/RACES & Traffic Handling',
          'Servicio público, emergencias, ARES/RACES y manejo de tráfico',
        ),
        body: [
          L(
            'A golden rule of amateur emergency service: FCC Part 97 rules ALWAYS apply—even during ARES drills, RACES activations, or FEMA exercises. Part 97 itself (§97.403) provides the narrow emergency escape valve: a control operator may operate outside their license class frequency privileges ONLY in situations involving the immediate safety of human life or protection of property when normal communications are unavailable. Notice the distinction between the two main volunteer structures: ARES (Amateur Radio Emergency Service) is a group of licensed amateurs who voluntarily register their qualifications and equipment for public-service duty, whereas RACES (Radio Amateur Civil Emergency Service) is an official FCC Part 97 civil defense service for national emergencies that requires certification by a civil defense agency.',
            'Una regla de oro del servicio de emergencia: las normas de la Parte 97 de la FCC SIEMPRE aplican, incluso en prácticas de ARES, activaciones RACES o ejercicios de FEMA. La propia Parte 97 (§97.403) contempla la única excepción: un operador de control puede operar fuera de las frecuencias de su clase SOLO en situaciones que impliquen la seguridad inmediata de vidas humanas o la protección de bienes cuando no haya comunicaciones normales. Distingue bien las dos organizaciones: ARES agrupa a radioaficionados con licencia que registran voluntariamente su equipo y capacitación para servicio público, mientras que RACES es un servicio oficial de la Parte 97 para defensa civil en emergencias nacionales y exige certificación de una agencia de defensa civil.',
          ),
          L(
            'During emergencies or public events, stations gather on a directed net managed by a Net Control Station (NCS), whose job is to call the net to order and direct communications between stations checking in. Standard net discipline is simple: unless you are reporting an emergency, transmit ONLY when directed by the NCS. When messages contain unusual words, unfamiliar names, or difficult call signs, spell them out using the standard ITU phonetic alphabet so receiving stations copy them without error.',
            'Durante emergencias o eventos públicos, las estaciones se agrupan en una red dirigida por una Estación de Control de Red (NCS), encargada de abrir la red y coordinar las comunicaciones entre las estaciones registradas. La disciplina estándar es clara: salvo para reportar una emergencia, transmite SOLO cuando te lo indique la NCS. Cuando un mensaje de voz incluya palabras inusuales, nombres difíciles o indicativos, deletréalos usando el alfabeto fonético estándar para asegurar una recepción exacta.',
          ),
          L(
            'In net operations, “traffic” refers to formal written messages exchanged between stations (such as ARRL Radiograms). Every formal traffic message opens with a preamble containing tracking information—number, precedence, station of origin, check, place, and time/date—so the message can be audited from start to finish. The “check” in a radiogram header is the exact count of words (or word equivalents) in the text portion, allowing the receiving operator to verify nothing was missed. For digital email over RF when commercial internet fails, amateurs rely on Winlink, which relays messages using email addresses based on amateur call signs.',
            'En operación de redes, el término “tráfico” (traffic) designa los mensajes formales intercambiados entre estaciones (como los radiogramas). Todo mensaje formal comienza con un preámbulo que reúne los datos necesarios para rastrear el mensaje (número, prioridad, estación de origen, check, lugar y fecha/hora). El “check” en el encabezado indica el número de palabras o equivalentes en el texto del mensaje, permitiendo comprobar que no faltó nada. Para enviar correo electrónico por radio cuando falla internet, los radioaficionados utilizan Winlink, que retransmite mensajes con direcciones basadas en indicativos.',
          ),
        ],
        table: {
          title: L('ARES vs. RACES & Formal Net Traffic Essentials', 'ARES frente a RACES y fundamentos de tráfico formal'),
          headers: [
            L('System / Term', 'Sistema / Término'),
            L('Key Fact Tested on Exam', 'Dato clave evaluado en el examen'),
          ],
          rows: [
            [L('ARES', 'ARES'), L('Voluntary licensed amateurs registered for public-service duty (no civil defense cert required)', 'Radioaficionados voluntarios registrados para servicio público (sin cert. de defensa civil)')],
            [L('RACES', 'RACES'), L('FCC Part 97 civil defense service for national emergencies; requires civil defense agency certification', 'Servicio de defensa civil Parte 97 para emergencias nacionales; exige certificación de defensa civil')],
            [L('Net Control Station (NCS)', 'Estación de Control de Red (NCS)'), L('Calls net to order and directs traffic; transmit only when directed (except emergencies)', 'Abre la red y dirige las comunicaciones; transmite solo cuando lo indique (salvo emergencias)')],
            [L('Preamble / Check', 'Preámbulo / Check'), L('Preamble tracks the message; check = word count in the message text', 'El preámbulo rastrea el mensaje; check = número de palabras del texto')],
            [L('Winlink', 'Winlink'), L('Relays email messages using addresses based on amateur call signs', 'Retransmite correos electrónicos usando direcciones basadas en indicativos')],
          ],
        },
        refs: ['97.103', '97.403', '97.407'],
      },
    ],
    keyPoints: [
      {
        label: L('Offsets & National Calling', 'Desplazamientos y llamada nacional'),
        text: L(
          '2 m offset is ±600 kHz, 70 cm offset is ±5 MHz, and 146.520 MHz is the 2 m national FM simplex calling frequency.',
          'En 2 m el desplazamiento es ±600 kHz, en 70 cm es ±5 MHz y 146.520 MHz es la frecuencia nacional de llamada FM símplex en 2 m.',
        ),
      },
      {
        label: L('CTCSS vs. DTMF vs. DMR Color Code', 'CTCSS vs. DTMF vs. Color Code DMR'),
        text: L(
          'CTCSS is a sub-audible squelch tone, DTMF uses two simultaneous audio tones for commands, and DMR uses a digital color code plus talkgroup IDs.',
          'CTCSS es un tono subaudible para abrir squelch, DTMF usa dos tonos simultáneos para comandos y DMR emplea código de color e IDs de talkgroup.',
        ),
      },
      {
        label: L('FM Audio Dropouts & Reverse', 'Cortes en FM y función inversa'),
        text: L(
          'Talking too loudly clips FM peaks by over-deviating; use Reverse to listen on the repeater input and check if simplex works.',
          'Hablar demasiado fuerte recorta los picos en FM por sobredeviación; usa Reverse para escuchar la entrada del repetidor y probar símplex.',
        ),
      },
      {
        label: L('FCC Rules Always Apply', 'Las reglas FCC siempre aplican'),
        text: L(
          'Part 97 never turns off; operating outside your privileges is allowed only for immediate safety of human life or protection of property.',
          'La Parte 97 nunca se suspende; operar fuera de tus privilegios solo se permite ante peligro inmediato de vida humana o bienes.',
        ),
      },
      {
        label: L('RACES Needs Certification', 'RACES exige certificación'),
        text: L(
          'ARES is voluntary public-service registration; RACES is Part 97 civil defense requiring certification by a civil defense agency.',
          'ARES es registro voluntario de servicio público; RACES es defensa civil Parte 97 y requiere certificación de una agencia de defensa civil.',
        ),
      },
    ],
    watchOut: L(
      'Watch out for two frequent mix-ups in T2. First, never confuse QRM (interference from other stations—think “M” for Man-made) with QRN (natural atmospheric static), and link QSY with “Shift Your frequency.” Second, on repeaters you announce your call sign + “listening,” NOT “CQ CQ,” whereas on simplex you call CQ; when calling a specific person or answering CQ, always put their call sign before yours.',
      'Cuidado con dos confusiones frecuentes en T2. Primero, no confundas QRM (interferencia de otras estaciones, de origen humano) con QRN (ruido atmosférico natural), y asocia QSY con cambiar de frecuencia. Segundo, en repetidores anuncias tu indicativo + “listening” (no “CQ CQ”), mientras que en símplex sí llamas CQ; al llamar a alguien concreto o responder a un CQ, di siempre su indicativo antes que el tuyo.',
    ),
    callout: L(
      'Match offset, tone, and mic level on repeaters, move local chats to simplex, and let the NCS lead every emergency net.',
      'Ajusta desplazamiento, tono y volumen en repetidores, pasa conversaciones cercanas a símplex y deja que la NCS dirija cada red de emergencia.',
    ),
  },

  /* ========================================================================
   * T3 — RADIO WAVE PROPAGATION (3 exam questions · 3 groups: T3A–T3C)
   * ======================================================================== */
  {
    subelementId: 'T3',
    poolId: 'technician',
    minutes: 8,
    overview: L(
      'Radio waves are invisible, yet their behavior follows predictable physics that determine whether your handheld reaches across town or bounces halfway around the globe. You will master electric and magnetic fields, the wavelength–frequency formula, multipath and polarization effects, and the exact VHF/UHF/HF propagation modes tested on the exam.',
      'Las ondas de radio son invisibles, pero obedecen leyes físicas predecibles que determinan si tu portátil llega al otro lado de la ciudad o cruza medio planeta. Dominarás los campos eléctrico y magnético, la fórmula entre longitud de onda y frecuencia, los efectos de multitrayecto y polarización y los modos exactos de propagación en VHF, UHF y HF evaluados en el examen.',
    ),
    sections: [
      {
        groups: ['T3A'],
        title: L(
          'Multipath, Fading, Polarization & Wavelength Absorption',
          'Multitrayecto, desvanecimiento, polarización y absorción por longitud de onda',
        ),
        body: [
          L(
            'When a radio signal bounces off buildings, hills, or layers of the atmosphere, multiple copies arrive at the receiving antenna along slightly different paths—a phenomenon called multipath propagation. Because those delayed waves can arrive in phase (reinforcing) or out of phase (canceling), moving a VHF antenna just a few feet can dramatically change signal strength. In a moving vehicle, driving through those alternating peaks and nulls produces rapid fluttering known as “picket fencing.” On HF signals reflected by the ionosphere, random combining of signals arriving via different paths causes irregular fading, and on any band multipath increases error rates in data transmissions. You can even turn reflections to your advantage: if buildings block your direct path to a distant repeater, aim a directional antenna to find a reflective bounce path.',
            'Cuando una señal rebota en edificios, colinas o capas atmosféricas, varias copias llegan a la antena receptora por caminos ligeramente distintos: eso es la propagación multitrayecto. Como esas ondas llegan en fase (se refuerzan) o fuera de fase (se cancelan), mover una antena VHF apenas unos pies puede cambiar mucho la intensidad de la señal. Al conducir, cruzar esos picos y nulos produce un aleteo rápido llamado “picket fencing”. En señales HF reflejadas por la ionosfera, la combinación aleatoria de trayectorias causa desvanecimiento irregular y, en transmisiones digitales, el multitrayecto aumenta la tasa de errores. También puedes aprovechar los rebotes: si un edificio bloquea la línea directa hacia un repetidor, apunta una antena direccional para hallar una trayectoria reflejada.',
          ),
          L(
            'Antenna polarization determines how well two stations couple over direct line-of-sight VHF and UHF paths. If one station uses a vertical antenna (standard for FM repeaters and mobiles) and the other uses a horizontal antenna, cross-polarization sharply reduces received signal strength. By convention, long-distance weak-signal CW and SSB contacts on VHF and UHF use horizontal polarization. By contrast, HF signals refracted by the ionosphere—the upper atmospheric region that reflects HF waves—become elliptically polarized in transit, so either vertical or horizontal antennas work for HF skywave transmission and reception.',
            'La polarización de la antena define qué tan bien se acoplan dos estaciones en trayectos directos de VHF y UHF. Si una usa antena vertical (estándar en FM y móviles) y la otra horizontal, la polarización cruzada reduce notablemente la señal recibida. Por convención, los contactos de larga distancia en CW y SSB sobre VHF y UHF emplean polarización horizontal. En cambio, las señales HF reflejadas por la ionosfera —la región atmosférica que refleja ondas de HF— adquieren polarización elíptica durante el trayecto, de modo que pueden usarse antenas verticales u horizontales indistintamente.',
          ),
          L(
            'Wavelength also governs how strongly the environment absorbs radio energy. Because UHF and microwave wavelengths are comparable in size to leaves, needles, and raindrops, dense vegetation absorbs UHF and microwave signals (hurting weak-signal reception), and precipitation (rain or snow) reduces range at microwave frequencies. At much longer wavelengths like 10 meters and 6 meters, fog and rain have little effect.',
            'La longitud de onda también determina cuánta energía absorbe el entorno. Como las ondas de UHF y microondas tienen tamaños comparables a hojas y gotas de agua, la vegetación absorbe señales de UHF y microondas (perjudicando señales débiles) y la precipitación reduce el alcance en frecuencias de microondas. En longitudes de onda mucho más largas, como 10 metros y 6 metros, la niebla y la lluvia tienen muy poco efecto.',
          ),
        ],
      },
      {
        groups: ['T3B'],
        title: L(
          'Electromagnetic Waves, Wavelength Formula & Spectrum Bands',
          'Ondas electromagnéticas, fórmula de longitud de onda y bandas del espectro',
        ),
        body: [
          L(
            'Every radio wave is an electromagnetic wave built from two intertwined components: an electric field and a magnetic field oscillating at right angles (90°) to each other and to the direction of travel. The wave’s polarization is defined specifically by the orientation of its electric field—vertical electric field means vertical polarization, horizontal electric field means horizontal polarization.',
            'Toda onda de radio es una onda electromagnética formada por dos componentes inseparables: un campo eléctrico y un campo magnético que oscilan en ángulo recto (90°) entre sí y respecto a la dirección de propagación. La polarización de una onda se define específicamente por la orientación de su campo eléctrico: campo eléctrico vertical equivale a polarización vertical, y horizontal a polarización horizontal.',
          ),
          L(
            'In free space, ALL radio frequencies travel at the exact same velocity: the speed of light, approximately 300,000,000 meters per second (3 × 10⁸ m/s)—a 10-meter signal does not race ahead of a 70-centimeter signal! Because speed is constant, wavelength and frequency have an inverse relationship: wavelength gets shorter as frequency increases. Dividing the speed of light (300 million m/s) by frequency in megahertz (millions of Hz) cancels the millions cleanly, giving the universal ham formula: λ (meters) ≈ 300 ÷ f (MHz).',
            'En el espacio libre, TODAS las frecuencias de radio viajan exactamente a la misma velocidad: la velocidad de la luz, aproximadamente 300,000,000 metros por segundo (3 × 10⁸ m/s); ninguna frecuencia viaja más rápido que otra. Como la velocidad es constante, longitud de onda y frecuencia son inversamente proporcionales: al aumentar la frecuencia, la longitud de onda se acorta. Al dividir 300 millones de m/s entre la frecuencia en megahercios (millones de Hz), los millones se simplifican y queda la fórmula esencial: λ (metros) ≈ 300 ÷ f (MHz).',
          ),
          L(
            'That formula explains why amateur bands are identified both by frequency and by their approximate wavelength in meters (for instance, 300 ÷ 146 MHz ≈ 2 meters, and 300 ÷ 52 MHz ≈ 6 meters). Finally, learn the clean power-of-ten spectrum staircase: HF spans 3 to 30 MHz, VHF spans 30 to 300 MHz, and UHF spans 300 to 3000 MHz.',
            'Esa fórmula explica por qué las bandas de radioaficionados se identifican tanto por su frecuencia como por su longitud de onda aproximada en metros (por ejemplo, 300 ÷ 146 MHz ≈ 2 metros y 300 ÷ 52 MHz ≈ 6 metros). Por último, aprende la escalera decimal del espectro: HF va de 3 a 30 MHz, VHF de 30 a 300 MHz y UHF de 300 a 3000 MHz.',
          ),
        ],
        table: {
          title: L('Radio Spectrum Ranges & Wavelength Formula (λ ≈ 300 ÷ f MHz)', 'Rangos del espectro y fórmula de longitud de onda (λ ≈ 300 ÷ f MHz)'),
          headers: [
            L('Spectrum Name', 'Rango del espectro'),
            L('Frequency Range', 'Frecuencias'),
            L('Sample Technician Band', 'Ejemplo banda Technician'),
            L('Approx. Wavelength', 'Longitud de onda aprox.'),
          ],
          rows: [
            [L('HF (High Frequency)', 'HF (Alta frecuencia)'), L('3 MHz – 30 MHz', '3 MHz – 30 MHz'), L('10 meters (28.4 MHz)', '10 metros (28.4 MHz)'), L('300 ÷ 28.4 ≈ 10.6 m', '300 ÷ 28.4 ≈ 10.6 m')],
            [L('VHF (Very High Frequency)', 'VHF (Muy alta frecuencia)'), L('30 MHz – 300 MHz', '30 MHz – 300 MHz'), L('6 m (52 MHz) · 2 m (146 MHz)', '6 m (52 MHz) · 2 m (146 MHz)'), L('≈ 6 m · ≈ 2 m', '≈ 6 m · ≈ 2 m')],
            [L('UHF (Ultra High Frequency)', 'UHF (Ultra alta frecuencia)'), L('300 MHz – 3000 MHz', '300 MHz – 3000 MHz'), L('70 centimeters (440 MHz)', '70 centímetros (440 MHz)'), L('300 ÷ 440 ≈ 0.68 m (70 cm)', '300 ÷ 440 ≈ 0.68 m (70 cm)')],
          ],
        },
      },
      {
        groups: ['T3C'],
        title: L(
          'Propagation Modes & Radio Horizon',
          'Modos de propagación y horizonte de radio',
        ),
        body: [
          L(
            'Long-distance ionospheric propagation is far more common on HF than on VHF and higher bands; simplex UHF signals are rarely heard beyond the radio horizon because UHF waves pass straight through the ionosphere into space instead of bending back to Earth. Even on line-of-sight VHF and UHF paths, however, the radio horizon extends roughly 15% farther than the visual horizon because Earth’s atmosphere refracts (bends) radio waves slightly downward. Sharp ridges or building edges can also bend signals into shadow zones through knife-edge diffraction.',
            'La propagación ionosférica a larga distancia es mucho más común en HF que en VHF o bandas superiores; las señales UHF en símplex rara vez se oyen más allá del horizonte de radio porque atraviesan la ionosfera hacia el espacio en vez de regresar a la Tierra. Aun en trayectos directos de VHF y UHF, el horizonte de radio llega más lejos que el horizonte visual porque la atmósfera refracta (curva) ligeramente las ondas hacia la Tierra. Además, crestas o bordes afilados de montañas o edificios permiten que las señales se curven detrás de obstáculos mediante difracción de filo de cuchillo (knife-edge diffraction).',
          ),
          L(
            'Several exciting weather and upper-atmosphere mechanisms routinely carry VHF and UHF signals well past the horizon. Tropospheric ducting—caused by atmospheric temperature inversions that trap radio waves in a horizontal air layer—regularly enables VHF and UHF contacts out to around 300 miles. Higher up in the ionosphere’s E region, patchy clouds of intense ionization produce Sporadic E, bringing occasional booming signals on 10, 6, and 2 meters from hundreds to over a thousand miles away. The 6-meter band is also best suited for meteor scatter (bouncing signals off brief ionized trails of burning meteors). Near northern latitudes, auroral backscatter reflects VHF waves off auroral curtains, imparting a distorted, characteristic raspy sound.',
            'Varios fenómenos meteorológicos y atmosféricos llevan las señales VHF y UHF mucho más allá del horizonte. La conducción troposférica (tropospheric ducting) —causada por inversiones térmicas en la atmósfera que actúan como un conducto— permite regularmente enlaces VHF y UHF de unas 300 millas. Más arriba, en la región E de la ionosfera, nubes esporádicas de ionización intensa generan Esporádica E, con señales fuertes ocasionales en 10, 6 y 2 metros. La banda de 6 metros es además la más adecuada para dispersión meteórica (meteor scatter). En latitudes altas, la retrodispersión auroral refleja ondas VHF con un sonido distorsionado y áspero característico.',
          ),
          L(
            'For truly worldwide DX on Technician frequencies, look to the ionosphere’s highest layer—the F region—during the peak of the 11-year sunspot cycle. High solar activity ionizes the F region intensely enough to refract both 10-meter and 6-meter signals across continents. The best time for long-distance 10-meter F-region propagation is from dawn to shortly after sunset during periods of high sunspot activity.',
            'Para lograr DX verdaderamente mundial en frecuencias de Technician, observa la capa más alta de la ionosfera —la región F— durante el pico del ciclo solar de 11 años. La alta actividad solar ioniza la región F lo suficiente como para refractar señales de 10 metros y 6 metros a través de continentes. El mejor horario para la propagación a larga distancia en 10 metros por región F es desde el amanecer hasta poco después del atardecer durante periodos de alta actividad de manchas solares.',
          ),
        ],
        table: {
          title: L('Radio Wave Propagation Modes Quick-Reference', 'Guía rápida de modos de propagación'),
          headers: [
            L('Propagation Mode', 'Modo de propagación'),
            L('Primary Bands', 'Bandas principales'),
            L('Cause / Mechanism', 'Causa / Mecanismo'),
            L('Signature Exam Detail', 'Rasgo clave del examen'),
          ],
          rows: [
            [L('Radio horizon', 'Horizonte de radio'), L('VHF / UHF', 'VHF / UHF'), L('Slight atmospheric refraction', 'Ligera refracción atmosférica'), L('Farther than visual horizon', 'Más lejano que el horizonte visual')],
            [L('Knife-edge diffraction', 'Difracción filo de cuchillo'), L('VHF / UHF', 'VHF / UHF'), L('Bending over sharp ridges/obstacles', 'Curvatura sobre crestas u obstáculos'), L('Reaches beyond obstructions', 'Permite superar obstrucciones')],
            [L('Tropospheric ducting', 'Conducción troposférica'), L('VHF / UHF', 'VHF / UHF'), L('Atmospheric temperature inversions', 'Inversiones térmicas atmosféricas'), L('Regular ~300-mile over-horizon range', 'Alcance regular de ~300 millas')],
            [L('Sporadic E', 'Esporádica E'), L('10 m, 6 m, 2 m', '10 m, 6 m, 2 m'), L('Dense E-region ionization patches', 'Nubes densas en la región E'), L('Occasional strong beyond-horizon signals', 'Señales fuertes ocasionales más allá del horizonte')],
            [L('Meteor scatter', 'Dispersión meteórica'), L('6 meters (best)', '6 metros (óptima)'), L('Ionized meteor trails', 'Estelas ionizadas de meteoros'), L('6 m is best suited band', '6 m es la banda más adecuada')],
            [L('Auroral backscatter', 'Retrodispersión auroral'), L('VHF (6 m, 2 m)', 'VHF (6 m, 2 m)'), L('Ionized auroral curtains', 'Cortinas aurorales ionizadas'), L('Distorted, characteristic raspy sound', 'Sonido distorsionado y áspero')],
            [L('F-region skip', 'Salto región F'), L('10 m & 6 m (HF)', '10 m y 6 m (HF)'), L('High sunspot solar ionization', 'Alta ionización en pico solar'), L('10 m best dawn to shortly after sunset', '10 m mejor del amanecer a poco tras el ocaso')],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('Electric Field = Polarization', 'Campo eléctrico = Polarización'),
        text: L(
          'Electric and magnetic fields sit at 90°; the electric field’s orientation defines wave polarization. All radio waves travel at ~300,000,000 m/s in free space.',
          'Los campos eléctrico y magnético están a 90°; el campo eléctrico define la polarización. Toda onda de radio viaja a ~300,000,000 m/s en el vacío.',
        ),
      },
      {
        label: L('Wavelength Formula & Spectrum', 'Fórmula de onda y espectro'),
        text: L(
          'λ (m) ≈ 300 ÷ f (MHz) — higher frequency means shorter wavelength. HF = 3–30 MHz, VHF = 30–300 MHz, UHF = 300–3000 MHz.',
          'λ (m) ≈ 300 ÷ f (MHz): a mayor frecuencia, menor longitud de onda. HF = 3–30 MHz, VHF = 30–300 MHz, UHF = 300–3000 MHz.',
        ),
      },
      {
        label: L('Multipath & Picket Fencing', 'Multitrayecto y picket fencing'),
        text: L(
          'Reflected waves cancel/reinforce over a few feet on VHF, cause mobile “picket fencing,” trigger HF fading, and raise digital error rates.',
          'Las ondas reflejadas se refuerzan o cancelan en pocos pies en VHF, producen “picket fencing” móvil, desvanecimiento en HF y más errores en datos.',
        ),
      },
      {
        label: L('Horizontal vs. Elliptical', 'Horizontal frente a elíptica'),
        text: L(
          'Cross-polarization weakens direct VHF/UHF (use horizontal for weak-signal CW/SSB); HF skywave arrives elliptically polarized so either works.',
          'La polarización cruzada debilita VHF/UHF directo (usa horizontal en CW/SSB débil); el HF ionosférico llega elíptico y admite vertical u horizontal.',
        ),
      },
      {
        label: L('Top 4 Over-Horizon Modes', 'Los 4 modos sobre el horizonte'),
        text: L(
          'Tropo ducting (temperature inversions, ~300 mi), Sporadic E (10/6/2 m), Meteor scatter (6 m best), and F-region skip (10/6 m at sunspot peak, daytime).',
          'Ducto troposférico (inversiones térmicas, ~300 mi), Esporádica E (10/6/2 m), dispersión meteórica (6 m) y región F (10/6 m en pico solar, de día).',
        ),
      },
    ],
    watchOut: L(
      'Three T3 exam distractors catch learners off guard. First, do not flip the wavelength formula—it is ALWAYS 300 divided by MHz (never MHz divided by 300, and never Hz!). Second, never say high-frequency waves travel faster in free space: all electromagnetic waves travel at the same speed of light. Third, match weather to wavelength: rain and vegetation attenuate UHF/microwave signals, yet rain and fog have little effect on 10-meter and 6-meter signals.',
      'Tres distractores de T3 suelen engañar. Primero, no inviertas la fórmula de longitud de onda: siempre es 300 dividido entre MHz (nunca MHz entre 300 ni en Hz). Segundo, ninguna frecuencia viaja más rápido en el vacío: todas viajan a la velocidad de la luz. Tercero, asocia el clima con la longitud de onda: lluvia y vegetación atenúan UHF y microondas, pero lluvia y niebla afectan muy poco a 10 metros y 6 metros.',
    ),
    callout: L(
      'All radio waves travel at 300 million m/s: divide 300 by MHz for wavelength and match polarization on line of sight.',
      'Toda onda viaja a 300 millones m/s: divide 300 entre MHz para la longitud de onda e iguala la polarización directa.',
    ),
  },

  /* ========================================================================
   * T4 — AMATEUR RADIO PRACTICES (2 exam questions · 2 groups: T4A–T4B)
   * ======================================================================== */
  {
    subelementId: 'T4',
    poolId: 'technician',
    minutes: 7,
    overview: L(
      'Setting up a clean, reliable amateur station is half wiring discipline and half knowing your front-panel controls. You will learn how to size DC power supplies and batteries, connect SWR/power meters, digital interfaces, and RF bonding straps, and dial in squelch, RIT, filter bandwidths, and DMR/D-STAR settings like a veteran operator.',
      'Armar una estación confiable es mitad buenas prácticas de cableado y mitad dominio de los controles del panel frontal. Aprenderás a dimensionar fuentes de CC y baterías, conectar medidores de ROE/potencia, interfaces digitales y cintas de tierra de RF, y ajustar squelch, RIT, filtros y parámetros DMR/D-STAR como un operador experto.',
    ),
    sections: [
      {
        groups: ['T4A'],
        title: L(
          'Station Setup, DC Power, Digital Interfaces & RF Grounding',
          'Instalación de estación, alimentación CC, interfaces digitales y tierra de RF',
        ),
        body: [
          L(
            'Mobile and base VHF/UHF transceivers run on nominal 13.8 volts DC—the charging voltage of a 12-volt automotive system. Because RF transmitters are roughly 40–50% efficient, a typical 50-watt output mobile FM transceiver requires a power supply rated around 13.8 volts at 12 amperes (about 165 W DC input). Always connect the radio with short, heavy-gauge DC power wires to minimize voltage drop under high transmit current. In a vehicle, connect the negative power return at the 12-volt battery chassis ground rather than random sheet metal or a mounting bracket. To estimate how long a battery will run your station, divide the battery’s ampere-hour (Ah) rating by the equipment’s average current draw in amperes.',
            'Los transceptores móviles y de base de VHF/UHF trabajan con 13.8 voltios de CC nominales (la tensión de carga de un sistema automotriz de 12 V). Como un transmisor tiene una eficiencia cercana al 40–50%, un equipo FM móvil de 50 vatios de salida necesita una fuente de 13.8 voltios a 12 amperios. Usa siempre cables de CC cortos y de calibre grueso para minimizar la caída de tensión al transmitir. En un vehículo, conecta el retorno negativo al punto de masa del chasis de la batería de 12 voltios. Para estimar la autonomía de una batería, divide su capacidad en amperios-hora (Ah) entre el consumo promedio de corriente en amperios.',
          ),
          L(
            'Place an RF power meter (or SWR meter) directly in the feed line between the transmitter and the antenna—never in the DC power cord. When choosing an accessory SWR meter, verify both the frequency range and the power level at which you will measure so the coupler reads accurately without overloading. For low-inductance RF bonding between station equipment and ground, flat copper strap is preferred over round wire or braided coax shield because RF currents travel along the outer conductor surface (skin effect).',
            'Instala un medidor de potencia de RF (o de ROE/SWR) en la línea de transmisión, entre el transmisor y la antena, nunca en el cable de alimentación. Al elegir un medidor de ROE accesorio, verifica tanto el rango de frecuencias como el nivel de potencia que vas a medir para evitar lecturas erróneas o daños. Para enlaces de tierra (bonding) en RF, se prefiere la cinta plana de cobre sobre el cable trenzado o el alambre redondo, porque las corrientes de RF circulan por la superficie exterior (efecto pelicular) y la cinta ofrece mínima inductancia.',
          ),
          L(
            'Modern stations pair radios with computers and networks effortlessly. To operate sound-card digital modes such as FT8, cross-connect audio output to input: connect the transceiver’s audio output (speaker/data out) to the computer’s audio input (“line in”), and connect the computer’s audio output to the transceiver’s audio input running FT8 software. Overall, a computer–radio digital interface carries three signals: receive audio, transmit audio, and transmitter keying (PTT). For digital voice/data handhelds out of repeater range, a digital mode hotspot links nearby transceivers to a digital voice or data network over the internet. Finally, if you send Morse code manually with paddles, an electronic keyer assists by forming clean, uniform dots and dashes.',
            'Las estaciones modernas se integran con computadoras y redes de forma sencilla. Para operar modos digitales como FT8, cruza salidas con entradas: conecta la salida de audio del transceptor (altavoz) a la entrada de audio (“line in”) de la computadora, y la salida de audio de la computadora a la entrada de audio del transceptor que ejecuta el software FT8. En conjunto, la interfaz computadora-radio maneja tres señales: audio de recepción, audio de transmisión y conmutación del transmisor (keying/PTT). Un hotspot de modo digital permite a transceptores cercanos comunicarse con una red digital de voz o datos. Por último, un manipulador electrónico (electronic keyer) ayuda a enviar código Morse manualmente con puntos y rayas uniformes.',
          ),
        ],
        table: {
          title: L('Station Wiring & Setup Quick-Reference', 'Referencia rápida de cableado e instalación'),
          headers: [
            L('Station Item', 'Elemento de estación'),
            L('Best Practice / Exact Answer', 'Buena práctica / Respuesta exacta'),
          ],
          rows: [
            [L('50 W mobile FM power supply', 'Fuente para móvil FM de 50 W'), L('13.8 V DC at 12 A', '13.8 V CC a 12 A')],
            [L('DC power wires', 'Cables de alimentación CC'), L('Short and heavy-gauge (minimizes voltage drop)', 'Cortos y gruesos (minimizan caída de tensión)')],
            [L('Mobile negative return', 'Retorno negativo en vehículo'), L('At the 12-volt battery chassis ground', 'En la masa del chasis de la batería de 12 V')],
            [L('Battery runtime estimate', 'Autonomía de batería'), L('Battery Ah rating ÷ average current draw (A)', 'Capacidad Ah ÷ consumo promedio de corriente (A)')],
            [L('RF power / SWR meter', 'Medidor de potencia RF / ROE'), L('In feed line between TX and antenna; match freq & power', 'En la línea entre transmisor y antena; ajustar freq y potencia')],
            [L('Digital mode interface (FT8)', 'Interfaz digital (FT8)'), L('RX audio (radio speaker → PC line in), TX audio, TX keying', 'Audio RX (altavoz → line in PC), audio TX y keying')],
            [L('RF bonding conductor', 'Conductor para bonding de RF'), L('Flat copper strap', 'Cinta plana de cobre')],
          ],
        },
      },
      {
        groups: ['T4B'],
        title: L(
          'Transceiver Controls, Filters & Digital Radio Setup',
          'Controles del transceptor, filtros y configuración de radios digitales',
        ),
        body: [
          L(
            'Knowing every front-panel control lets you pull weak signals out of the noise instead of fighting your radio. You can enter an operating frequency directly with the keypad or spin across the band with the VFO (Variable Frequency Oscillator) knob, while the scanning function automatically sweeps through a range of frequencies or memory channels to check for activity. On FM, tuning slightly off frequency makes received audio sound distorted. If you are chasing a very weak FM signal that keeps cutting in and out, turn the squelch threshold down so receiver output audio stays on all the time (open squelch)—hearing the static guarantees the weak signal will never get muted.',
            'Dominar los controles frontales te permite rescatar señales débiles del ruido en lugar de pelear con el equipo. Puedes ingresar la frecuencia con el teclado numérico o recorrer la banda con la perilla del VFO, mientras la función de escaneo (scan) recorre automáticamente un rango de frecuencias o memorias en busca de actividad. En FM, sintonizar ligeramente fuera de frecuencia produce audio distorsionado. Para escuchar una señal FM muy débil, ajusta el umbral de squelch para que el audio del receptor permanezca abierto todo el tiempo, evitando que el silenciador corte la señal.',
          ),
          L(
            'Single-sideband (SSB) voice requires two extra touches. If a station replying to your CQ on SSB sounds slightly too high-pitched (Donald Duck) or too low-pitched, adjust your RIT (Receiver Incremental Tuning) or Clarifier control—it fine-tunes ONLY your receiver without shifting your transmit frequency. On transmit, watch your microphone gain: excessive microphone gain on SSB overdrives the transmitter stages and causes distorted transmitted audio. Multimode transceivers also offer selectable receiver filter bandwidths so you can reduce adjacent interference and noise by matching the filter to the mode—for SSB reception, a 2400 Hz (2.4 kHz) filter provides the best signal-to-noise ratio while keeping voice natural.',
            'La fonía en banda lateral única (SSB) requiere dos cuidados adicionales. Si una estación que responde a tu CQ suena demasiado aguda o grave, ajusta el control RIT (Sintonía Incremental del Receptor) o Clarifier: corrige solo tu frecuencia de recepción sin mover tu transmisión. Al transmitir, vigila la ganancia de micrófono: demasiada ganancia en SSB satura las etapas y genera audio transmitido distorsionado. Los transceptores multimodo incluyen anchos de banda de filtro seleccionables para reducir ruido e interferencias ajustándolos a cada modo; para recepción SSB, el ancho de 2400 Hz ofrece la mejor relación señal-ruido conservando la inteligibilidad.',
          ),
          L(
            'Digital voice transceivers need a bit of initial programming before your first QSO. On DMR, you load a “code plug”—a configuration file containing repeater frequencies, offsets, color codes, channels, and talkgroups—onto the radio, and you select a specific group of stations by entering that group’s identification code (talkgroup ID). On a D-STAR digital transceiver, your own FCC call sign MUST be programmed into the radio before transmitting so the digital network can route and identify your frames.',
            'Los transceptores de voz digital requieren una configuración previa antes del primer contacto. En DMR cargas un “code plug” —un archivo de configuración con frecuencias, desplazamientos, códigos de color, canales y grupos— para acceder a repetidores y talkgroups, y seleccionas un grupo específico ingresando su código de identificación (ID de talkgroup). En un transceptor digital D-STAR debes programar tu propio indicativo antes de transmitir, ya que el protocolo lo incluye en las tramas digitales.',
          ),
        ],
        table: {
          title: L('Essential Transceiver Controls & Digital Settings', 'Controles esenciales del transceptor y ajustes digitales'),
          headers: [
            L('Control / Setting', 'Control / Ajuste'),
            L('Purpose / Optimal Value', 'Propósito / Valor óptimo'),
          ],
          rows: [
            [L('Keypad / VFO knob', 'Teclado / Perilla VFO'), L('Enter or tune the transceiver’s operating frequency', 'Ingresar o sintonizar la frecuencia de operación')],
            [L('Scan function', 'Función de escaneo (Scan)'), L('Tunes through a range of frequencies to check for activity', 'Recorre un rango de frecuencias buscando actividad')],
            [L('Squelch (weak FM)', 'Squelch (FM débil)'), L('Open threshold so receiver audio stays on continuously', 'Abrir el umbral para que el audio quede encendido todo el tiempo')],
            [L('RIT / Clarifier', 'RIT / Clarifier'), L('Fixes high/low voice pitch of an incoming SSB signal', 'Corrige el tono agudo o grave de una señal SSB entrante')],
            [L('Excessive SSB mic gain', 'Exceso de ganancia de mic en SSB'), L('Causes distorted transmitted audio', 'Produce audio transmitido distorsionado')],
            [L('SSB receiver filter bandwidth', 'Filtro receptor para SSB'), L('2400 Hz for best signal-to-noise ratio', '2400 Hz para la mejor relación señal-ruido')],
            [L('DMR code plug / Talkgroup ID', 'Code plug DMR / ID de talkgroup'), L('Configuration data for repeaters & groups; ID selects group', 'Datos de configuración; el ID selecciona el grupo de estaciones')],
            [L('D-STAR required setup', 'Requisito en D-STAR'), L('Program your call sign before transmitting', 'Programar tu indicativo antes de transmitir')],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('13.8 V at 12 A & Heavy Wires', '13.8 V a 12 A y cables gruesos'),
        text: L(
          'A 50 W mobile FM rig needs ~13.8 V at 12 A, short heavy-gauge DC leads to prevent voltage drop, and negative return at the 12 V battery chassis ground.',
          'Un móvil FM de 50 W requiere ~13.8 V a 12 A, cables CC cortos y gruesos contra caídas de tensión y negativo en la masa del chasis de la batería de 12 V.',
        ),
      },
      {
        label: L('Flat Copper Strap for RF', 'Cinta plana de cobre para RF'),
        text: L(
          'Always prefer flat copper strap (not salvaged coax braid) for RF bonding, and place RF power/SWR meters in the feed line between transmitter and antenna.',
          'Prefiere cinta plana de cobre (no malla de coaxial) para tierra de RF y coloca los medidores de potencia/ROE entre transmisor y antena.',
        ),
      },
      {
        label: L('Digital Crossover Connections', 'Conexiones cruzadas en digitales'),
        text: L(
          'Computer–radio digital interfaces use RX audio, TX audio, and keying; connect radio speaker out to computer “line in” and computer out to radio audio in.',
          'Las interfaces digitales usan audio RX, audio TX y keying; conecta salida de altavoz de la radio al “line in” de la PC y salida de PC a entrada de audio de la radio.',
        ),
      },
      {
        label: L('2400 Hz SSB & RIT', '2400 Hz en SSB y RIT'),
        text: L(
          'Use a 2400 Hz filter for best SSB signal-to-noise ratio, RIT/Clarifier to fix SSB voice pitch, and open squelch to copy weak FM signals.',
          'Usa un filtro de 2400 Hz para mejor relación señal-ruido en SSB, RIT/Clarifier para corregir el tono de voz SSB y squelch abierto en FM débil.',
        ),
      },
      {
        label: L('DMR Code Plug & D-STAR Call Sign', 'Code plug DMR e indicativo D-STAR'),
        text: L(
          'A DMR code plug is configuration data (not a cable or codec), and D-STAR requires programming your call sign before you transmit.',
          'Un code plug DMR es un archivo de configuración (no un cable ni un códec), y D-STAR exige programar tu indicativo antes de transmitir.',
        ),
      },
    ],
    watchOut: L(
      'Three T4 traps show up repeatedly on exams. First, never pick braided coax shield for RF bonding—flat copper strap is the preferred conductor. Second, when wiring a computer for FT8 or other digital modes, remember outputs always feed inputs (radio speaker → computer “line in,” NEVER “line out” to speaker!). Third, do not confuse a DMR “code plug” with a physical adapter cable or a voice CODEC—it is purely the configuration data loaded into your radio.',
      'Tres trampas de T4 se repiten mucho en el examen. Primero, nunca elijas malla de cable coaxial para tierra de RF: el conductor preferido es la cinta plana de cobre. Segundo, al conectar una computadora para FT8 u otros modos digitales, recuerda que las salidas van a entradas (altavoz de la radio → “line in” de la PC, nunca “line out” al altavoz). Tercero, no confundas un “code plug” DMR con un cable adaptador ni con un códec: son los datos de configuración cargados en el radio.',
    ),
    callout: L(
      'Power 50 W mobiles with 13.8 V at 12 A through heavy leads, cross-wire digital audio, and select 2400 Hz on SSB.',
      'Alimenta móviles de 50 W con 13.8 V a 12 A, cruza el audio en modos digitales y usa 2400 Hz en SSB.',
    ),
  },

  /* ========================================================================
   * T5 — ELECTRICAL PRINCIPLES (4 exam questions · 4 groups: T5A–T5D)
   * ======================================================================== */
  {
    subelementId: 'T5',
    poolId: 'technician',
    minutes: 10,
    overview: L(
      'Every radio is an electrical circuit obeying simple, rock-solid math. In this subelement you will build clear intuition for voltage, current, resistance, power, capacitance, inductance, and impedance—then conquer metric unit conversions, decibel power shortcuts, DC power calculations, Ohm’s Law, and series versus parallel circuits with confidence.',
      'Todo radio es un circuito eléctrico regido por matemáticas sencillas y exactas. En este subelemento desarrollarás intuición clara sobre tensión, corriente, resistencia, potencia, capacitancia, inductancia e impedancia, y dominarás conversiones métricas, atajos de decibelios, cálculo de potencia en CC, Ley de Ohm y circuitos en serie frente a paralelo.',
    ),
    sections: [
      {
        groups: ['T5A'],
        title: L(
          'Voltage, Current, Resistance, Power, Conductors & AC/DC',
          'Tensión, corriente, resistencia, potencia, conductores y CA/CC',
        ),
        body: [
          L(
            'Picture electricity like water flowing through a pipe. Voltage (measured in volts, V) is the electrical pressure difference that causes electron flow. Current (measured in amperes, A) is the actual flow of electrons through a circuit. Resistance (measured in ohms, Ω) is the opposition to that flow—and importantly, resistance opposes ALL types of current: direct current (DC), alternating current (AC), and radio-frequency (RF) current. Power (measured in watts, W) is the rate at which electrical energy is used.',
            'Imagina la electricidad como agua circulando por una tubería. La tensión o voltaje (medida en voltios, V) es la diferencia de potencial que provoca el flujo de electrones. La corriente (medida en amperios, A) es el flujo de electrones en un circuito. La resistencia (medida en ohmios, Ω) es la oposición a ese flujo y se opone a TODOS los tipos de corriente: continua (CC), alterna (CA) y corriente de RF. La potencia (medida en vatios, W) es la rapidez con la que se consume o transfiere energía eléctrica.',
          ),
          L(
            'Materials fall along a spectrum between conductors and insulators depending on how freely electrons move. Metals such as copper and silver are good conductors because they have many free electrons ready to drift when voltage is applied. Insulators hold their electrons tightly; glass is a classic good electrical insulator (whereas sea water, stainless steel, and graphite all conduct electricity).',
            'Los materiales se comportan como conductores o aislantes según la libertad de sus electrones. Los metales como el cobre o la plata son buenos conductores porque tienen muchos electrones libres listos para desplazarse al aplicar voltaje. Los aislantes retienen firmemente sus electrones; el vidrio es un excelente aislante eléctrico (en cambio, el agua de mar, el acero inoxidable y el grafito sí conducen electricidad).',
          ),
          L(
            'Current also comes in two directional flavors. Direct current (DC)—like power from a battery—flows steadily in one direction. Alternating current (AC) continuously alternates between positive and negative directions. The number of times per second that an alternating current completes a full cycle is its frequency, measured in hertz (Hz).',
            'La corriente también se presenta en dos formas según su dirección. La corriente continua (CC) —como la de una batería— fluye siempre en un solo sentido. La corriente alterna (CA) alterna continuamente entre dirección positiva y negativa. El número de veces por segundo que una corriente alterna completa un ciclo se llama frecuencia y se mide en hercios (Hz).',
          ),
        ],
        table: {
          title: L('Fundamental Electrical Quantities & Units', 'Magnitudes y unidades eléctricas fundamentales'),
          headers: [
            L('Quantity', 'Magnitud'),
            L('Symbol', 'Símbolo'),
            L('Unit', 'Unidad'),
            L('Physical Meaning', 'Significado físico'),
          ],
          rows: [
            [L('Voltage (EMF)', 'Tensión (voltaje)'), L('E (or V)', 'E (o V)'), L('Volt (V)', 'Voltio (V)'), L('Potential difference that causes electron flow', 'Diferencia de potencial que impulsa los electrones')],
            [L('Current', 'Corriente'), L('I', 'I'), L('Ampere (A)', 'Amperio (A)'), L('Flow of electrons in a circuit', 'Flujo de electrones en un circuito')],
            [L('Resistance', 'Resistencia'), L('R', 'R'), L('Ohm (Ω)', 'Ohmio (Ω)'), L('Opposes DC, AC, and RF current flow', 'Se opone al flujo de CC, CA y RF')],
            [L('Power', 'Potencia'), L('P', 'P'), L('Watt (W)', 'Vatio (W)'), L('Rate at which electrical energy is used', 'Rapidez con que se consume energía eléctrica')],
            [L('Frequency', 'Frecuencia'), L('f', 'f'), L('Hertz (Hz)', 'Hercio (Hz)'), L('Complete AC cycles per second', 'Ciclos completos de CA por segundo')],
          ],
        },
      },
      {
        groups: ['T5B'],
        title: L(
          'Metric Prefixes, Unit Conversions & Decibels',
          'Prefijos métricos, conversiones de unidades y decibelios',
        ),
        body: [
          L(
            'Electronics spans enormous scales—from tiny picofarad capacitors to gigahertz microwaves—so metric prefixes step cleanly by factors of 1000 (moving the decimal point 3 places per step). Moving to a smaller unit multiplies by 1000 per step: 1.5 A = 1500 mA, 1 kV = 1000 V, and 3.525 MHz = 3525 kHz. Moving to a larger unit divides by 1000 per step: 500 mW = 0.5 W, 3000 mA = 3 A, 1,500,000 Hz = 1500 kHz, 28,400 kHz = 28.400 MHz, and 2425 MHz = 2.425 GHz. Remember that one microvolt (1 µV) is one one-millionth of a volt (10⁻⁶ V), and going from picofarads to microfarads spans two 1000× steps (pF → nF → µF), so 1,000,000 pF = 1 µF.',
            'La electrónica abarca escalas enormes —desde diminutos picofaradios hasta microondas en gigahercios—, por lo que los prefijos métricos avanzan en saltos de 1000 (3 lugares decimales por paso). Pasar a una unidad menor multiplica por 1000 en cada salto: 1.5 A = 1500 mA, 1 kV = 1000 V y 3.525 MHz = 3525 kHz. Pasar a una unidad mayor divide entre 1000: 500 mW = 0.5 W, 3000 mA = 3 A, 1,500,000 Hz = 1500 kHz, 28,400 kHz = 28.400 MHz y 2425 MHz = 2.425 GHz. Recuerda que un microvoltio (1 µV) equivale a una millonésima de voltio (10⁻⁶ V) y que de picofaradios a microfaradios hay dos saltos de 1000 (pF → nF → µF), así que 1,000,000 pF = 1 µF.',
          ),
          L(
            'Radio engineers express power gains and losses in decibels (dB), a logarithmic ratio where multiplication turns into simple addition. You do not need a scientific calculator for the Technician exam—just memorize three anchor ratios: +3 dB doubles power (×2) while −3 dB halves it (÷2); +6 dB quadruples power (×4) while −6 dB cuts it to one-quarter (÷4); and +10 dB multiplies power by 10 while −10 dB divides it by 10.',
            'Los ingenieros expresan ganancias y pérdidas de potencia en decibelios (dB), una escala logarítmica donde multiplicar se vuelve sumar. No necesitas calculadora científica para el examen Technician; basta memorizar tres relaciones clave: +3 dB duplica la potencia (×2) y −3 dB la reduce a la mitad (÷2); +6 dB la cuadruplica (×4) y −6 dB la reduce a una cuarta parte (÷4); y +10 dB multiplica la potencia por 10 mientras −10 dB la divide entre 10.',
          ),
          L(
            'Test those three rules on the exact exam scenarios right away: increasing power from 5 W to 10 W doubles power, which is +3 dB. Dropping from 12 W down to 3 W cuts power to one-fourth (halved twice: 12 → 6 → 3 W), which is −3 dB + (−3 dB) = −6 dB. Jumping from 20 W to 200 W multiplies power by 10, which is +10 dB.',
            'Aplica estas tres reglas directamente a los casos exactos del examen: subir de 5 W a 10 W duplica la potencia, es decir +3 dB. Bajar de 12 W a 3 W reduce la potencia a una cuarta parte (dos mitades: 12 → 6 → 3 W), o sea −3 dB + (−3 dB) = −6 dB. Pasar de 20 W a 200 W multiplica la potencia por 10, lo que equivale exactamente a +10 dB.',
          ),
        ],
        table: {
          title: L('Metric Prefixes (p to G) & Essential dB Power Ratios', 'Prefijos métricos (p a G) y relaciones clave en dB'),
          headers: [
            L('Prefix / dB', 'Prefijo / dB'),
            L('Name / Meaning', 'Nombre / Significado'),
            L('Factor', 'Factor'),
            L('Exam Example', 'Ejemplo de examen'),
          ],
          rows: [
            [L('p', 'p'), L('pico', 'pico'), L('10⁻¹² (one trillionth)', '10⁻¹² (billonésima)'), L('1,000,000 pF = 1 µF', '1,000,000 pF = 1 µF')],
            [L('n', 'n'), L('nano', 'nano'), L('10⁻⁹ (one billionth)', '10⁻⁹ (milmillonésima)'), L('1000 nF = 1 µF', '1000 nF = 1 µF')],
            [L('µ', 'µ'), L('micro', 'micro'), L('10⁻⁶ (one millionth)', '10⁻⁶ (millonésima)'), L('1 µV = 0.000001 V', '1 µV = 0.000001 V')],
            [L('m', 'm'), L('milli', 'mili'), L('10⁻³ (one thousandth)', '10⁻³ (milésima)'), L('1.5 A = 1500 mA · 500 mW = 0.5 W', '1.5 A = 1500 mA · 500 mW = 0.5 W')],
            [L('k', 'k'), L('kilo', 'kilo'), L('10³ (thousand)', '10³ (mil)'), L('1 kV = 1000 V · 1,500,000 Hz = 1500 kHz', '1 kV = 1000 V · 1,500,000 Hz = 1500 kHz')],
            [L('M', 'M'), L('mega', 'mega'), L('10⁶ (million)', '10⁶ (millón)'), L('3.525 MHz = 3525 kHz · 28,400 kHz = 28.4 MHz', '3.525 MHz = 3525 kHz · 28,400 kHz = 28.4 MHz')],
            [L('G', 'G'), L('giga', 'giga'), L('10⁹ (billion)', '10⁹ (mil millones)'), L('2425 MHz = 2.425 GHz', '2425 MHz = 2.425 GHz')],
            [L('±3 / ±6 / ±10 dB', '±3 / ±6 / ±10 dB'), L('Power ratio steps', 'Saltos de relación de potencia'), L('×2 or ÷2 · ×4 or ÷4 · ×10 or ÷10', '×2 o ÷2 · ×4 o ÷4 · ×10 o ÷10'), L('5→10 W (+3 dB) · 12→3 W (−6 dB) · 20→200 W (+10 dB)', '5→10 W (+3 dB) · 12→3 W (−6 dB) · 20→200 W (+10 dB)')],
          ],
        },
      },
      {
        groups: ['T5C'],
        title: L(
          'Capacitance, Inductance, Impedance, RF Units & DC Power',
          'Capacitancia, inductancia, impedancia, unidades de RF y potencia CC',
        ),
        body: [
          L(
            'Resistors simply turn electrical energy into heat, whereas capacitors and inductors temporarily store energy in fields and hand it back to the circuit. Capacitance is the ability to store energy in an electric field, measured in farads (F). Inductance is the ability to store energy in a magnetic field, measured in henrys (H). Because both capacitors and inductors oppose changing currents in AC and RF circuits (reactance), combining resistance and reactance gives impedance—defined as the opposition to AC current flow—measured in ohms (Ω).',
            'Mientras los resistores convierten energía eléctrica en calor, los capacitores e inductores almacenan temporalmente energía en campos y la devuelven al circuito. La capacitancia es la capacidad de almacenar energía en un campo eléctrico y se mide en faradios (F). La inductancia es la capacidad de almacenar energía en un campo magnético y se mide en henrios (H). Como ambos se oponen a los cambios de corriente alterna, al combinar resistencia y reactancia aparece la impedancia —definida como la oposición al flujo de corriente alterna (CA)—, que se mide en ohmios (Ω).',
          ),
          L(
            'Exact capitalization matters in standard SI abbreviations, especially for radio frequencies. Kilohertz is abbreviated kHz (lowercase k, uppercase H, lowercase z) and megahertz is abbreviated MHz (uppercase M, uppercase H, lowercase z). Capitalization prevents costly mix-ups: lowercase m means milli (10⁻³), whereas uppercase M means mega (10⁶)!',
            'Las mayúsculas y minúsculas exactas importan en las abreviaturas estándar del Sistema Internacional, sobre todo en radiofrecuencia. Kilohercio se abrevia kHz (k minúscula, H mayúscula, z minúscula) y megahercio se abrevia MHz (M mayúscula, H mayúscula, z minúscula). Respetarlas evita confusiones enormes: m minúscula significa mili (10⁻³), mientras que M mayúscula significa mega (10⁶).',
          ),
          L(
            'Calculating DC electrical power uses the effortless “PIE” equation: P = I × E (power in watts equals current in amperes times voltage in volts). Rearranging lets you find current (I = P ÷ E) or voltage (E = P ÷ I). Check the exact pool problems: 13.8 V × 10 A = 138 W; 12 V × 2.5 A = 30 W; and to deliver 120 W from a 12 V DC supply requires I = 120 W ÷ 12 V = 10 A.',
            'Para calcular la potencia eléctrica en CC basta recordar la ecuación “PIE”: P = I × E (potencia en vatios igual a corriente en amperios por tensión en voltios). Al despejarla obtienes la corriente (I = P ÷ E) o la tensión (E = P ÷ I). Comprueba los problemas del examen: 13.8 V × 10 A = 138 W; 12 V × 2.5 A = 30 W; y para entregar 120 W con 12 V CC se requieren I = 120 W ÷ 12 V = 10 A.',
          ),
        ],
        table: {
          title: L('Reactive Quantities, RF Abbreviations & Power Wheel', 'Magnitudes reactivas, abreviaturas de RF y rueda de potencia'),
          headers: [
            L('Concept / Formula', 'Concepto / Fórmula'),
            L('Unit / Exact Form', 'Unidad / Forma exacta'),
            L('Quick Memory Hook', 'Clave rápida de memoria'),
          ],
          rows: [
            [L('Capacitance', 'Capacitancia'), L('Farad (F)', 'Faradio (F)'), L('Stores energy in an electric field', 'Almacena energía en campo eléctrico')],
            [L('Inductance', 'Inductancia'), L('Henry (H)', 'Henrio (H)'), L('Stores energy in a magnetic field', 'Almacena energía en campo magnético')],
            [L('Impedance', 'Impedancia'), L('Ohm (Ω)', 'Ohmio (Ω)'), L('Opposition to AC current flow', 'Oposición al flujo de corriente CA')],
            [L('Kilohertz / Megahertz', 'Kilohercio / Megahercio'), L('kHz / MHz', 'kHz / MHz'), L('Lowercase k in kHz; uppercase M in MHz', 'k minúscula en kHz; M mayúscula en MHz')],
            [L('DC Power formulas', 'Fórmulas de potencia CC'), L('P = I × E · I = P ÷ E · E = P ÷ I', 'P = I × E · I = P ÷ E · E = P ÷ I'), L('13.8 V × 10 A = 138 W · 120 W ÷ 12 V = 10 A', '13.8 V × 10 A = 138 W · 120 W ÷ 12 V = 10 A')],
          ],
        },
      },
      {
        groups: ['T5D'],
        title: L(
          'Ohm’s Law & Series vs. Parallel Circuits',
          'Ley de Ohm y circuitos en serie frente a paralelo',
        ),
        body: [
          L(
            'Ohm’s Law is the cornerstone of every circuit calculation, linking voltage (E), current (I), and resistance (R) in a simple triangle with E on top and I × R on the bottom. Cover the quantity you want to solve for: voltage is E = I × R, current is I = E ÷ R, and resistance is R = E ÷ I. Higher voltage pushes more current; higher resistance restricts current.',
            'La Ley de Ohm es la piedra angular de todo cálculo de circuitos y vincula la tensión (E), la corriente (I) y la resistencia (R) en un triángulo con E arriba e I × R abajo. Tapa la magnitud que buscas: tensión E = I × R, corriente I = E ÷ R y resistencia R = E ÷ I. A mayor voltaje circula más corriente; a mayor resistencia, menor corriente.',
          ),
          L(
            'Practice all three directions so any exam number takes five seconds. Finding resistance (R = E ÷ I): 90 V ÷ 3 A = 30 Ω; 12 V ÷ 1.5 A = 8 Ω; 12 V ÷ 4 A = 3 Ω. Finding current (I = E ÷ R): 120 V ÷ 80 Ω = 1.5 A; 200 V ÷ 100 Ω = 2 A; 240 V ÷ 24 Ω = 10 A. Finding voltage (E = I × R): 0.5 A × 2 Ω = 1 V; 1 A × 10 Ω = 10 V; 2 A × 10 Ω = 20 V.',
            'Practica los tres despejes para resolver cualquier pregunta en segundos. Hallar resistencia (R = E ÷ I): 90 V ÷ 3 A = 30 Ω; 12 V ÷ 1.5 A = 8 Ω; 12 V ÷ 4 A = 3 Ω. Hallar corriente (I = E ÷ R): 120 V ÷ 80 Ω = 1.5 A; 200 V ÷ 100 Ω = 2 A; 240 V ÷ 24 Ω = 10 A. Hallar tensión (E = I × R): 0.5 A × 2 Ω = 1 V; 1 A × 10 Ω = 10 V; 2 A × 10 Ω = 20 V.',
          ),
          L(
            'Finally, understand the fundamental difference between wiring components in series versus in parallel. In a series circuit, components are chained end-to-end in a single loop—so there is only one path, meaning the current is ALWAYS the same through all components (while voltage divides across them). In a parallel circuit, every component connects across the same two supply rails—so the voltage is ALWAYS the same across all components (while current divides among the branches).',
            'Por último, domina la diferencia esencial entre conectar componentes en serie o en paralelo. En un circuito en serie, los componentes forman una sola cadena cerrada con un único camino, por lo que la corriente es SIEMPRE la misma a través de todos los componentes (y el voltaje se reparte). En un circuito en paralelo, todos los componentes se conectan a los mismos dos nodos de alimentación, de modo que el voltaje es SIEMPRE el mismo en todos los componentes (y la corriente se divide entre las ramas).',
          ),
        ],
        table: {
          title: L('Ohm’s Law Wheel & Series vs. Parallel Comparison', 'Rueda de Ley de Ohm y comparación Serie vs. Paralelo'),
          headers: [
            L('Rule / Circuit', 'Regla / Circuito'),
            L('Formula / Constant', 'Fórmula / Constante'),
            L('Worked Exam Check', 'Ejemplo comprobado'),
          ],
          rows: [
            [L('Solve Voltage (E)', 'Calcular tensión (E)'), L('E = I × R', 'E = I × R'), L('2 A × 10 Ω = 20 V', '2 A × 10 Ω = 20 V')],
            [L('Solve Current (I)', 'Calcular corriente (I)'), L('I = E ÷ R', 'I = E ÷ R'), L('120 V ÷ 80 Ω = 1.5 A', '120 V ÷ 80 Ω = 1.5 A')],
            [L('Solve Resistance (R)', 'Calcular resistencia (R)'), L('R = E ÷ I', 'R = E ÷ I'), L('12 V ÷ 1.5 A = 8 Ω', '12 V ÷ 1.5 A = 8 Ω')],
            [L('Series circuit', 'Circuito en serie'), L('Current (I) is the SAME everywhere', 'La corriente (I) es IGUAL en todo el circuito'), L('Single path for electron flow', 'Un único camino para los electrones')],
            [L('Parallel circuit', 'Circuito en paralelo'), L('Voltage (E) is the SAME everywhere', 'El voltaje (E) es IGUAL en todas las ramas'), L('Shared supply rails across branches', 'Mismos nodos de alimentación en cada rama')],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('Ohm’s Law & PIE Power', 'Ley de Ohm y potencia PIE'),
        text: L(
          'Memorize just two triangles—E = I × R and P = I × E—and you can solve every Technician circuit math problem effortlessly.',
          'Memoriza solo dos triángulos —E = I × R y P = I × E— y resolverás sin esfuerzo todos los cálculos de circuitos del examen.',
        ),
      },
      {
        label: L('3-6-10 Decibel Rule', 'Regla 3-6-10 de decibelios'),
        text: L(
          '±3 dB is ×2 / ÷2 power, ±6 dB is ×4 / ÷4 power, and ±10 dB is ×10 / ÷10 power.',
          '±3 dB equivale a ×2 o ÷2 en potencia, ±6 dB a ×4 o ÷4 y ±10 dB a ×10 o ÷10.',
        ),
      },
      {
        label: L('Electric vs. Magnetic Storage', 'Campo eléctrico vs. magnético'),
        text: L(
          'Capacitance (Farad) stores energy in an electric field; Inductance (Henry) stores energy in a magnetic field; Impedance (Ohm) opposes AC.',
          'Capacitancia (faradio) almacena energía en campo eléctrico; inductancia (henrio) en campo magnético; impedancia (ohmio) se opone a la CA.',
        ),
      },
      {
        label: L('Series vs. Parallel', 'Serie frente a paralelo'),
        text: L(
          'Series = same current through every component; Parallel = same voltage across every component.',
          'Serie = misma corriente en todos los componentes; paralelo = mismo voltaje en todos los componentes.',
        ),
      },
      {
        label: L('Exact Case: kHz & MHz', 'Mayúsculas exactas: kHz y MHz'),
        text: L(
          'Kilohertz is always kHz (lowercase k) and megahertz is always MHz (uppercase M); resistance opposes DC, AC, and RF alike.',
          'Kilohercio siempre es kHz (k minúscula) y megahercio siempre es MHz (M mayúscula); la resistencia se opone a CC, CA y RF por igual.',
        ),
      },
    ],
    watchOut: L(
      'Three tiny slip-ups cost easy points in T5. First, watch the capitalization trap on T5C: “KHz” and “mHz” are wrong—only kHz and MHz are valid SI abbreviations. Second, remember picofarads to microfarads is a factor of ONE MILLION (1,000,000 pF = 1 µF), not one thousand, because nano sits in between. Third, keep “Series = Same current” and “Parallel = Same voltage” locked in so you never swap them under exam pressure.',
      'Tres pequeños descuidos cuestan puntos fáciles en T5. Primero, cuidado con la trampa de mayúsculas: “KHz” y “mHz” son incorrectas; solo kHz y MHz son abreviaturas válidas. Segundo, de picofaradios a microfaradios hay un factor de UN MILLÓN (1,000,000 pF = 1 µF), no mil, porque nano está en medio. Tercero, graba bien “Serie = misma corriente” y “Paralelo = mismo voltaje” para no invertirlos bajo presión.',
    ),
    callout: L(
      'Master E = I × R, P = I × E, 1000× metric steps, and 3/6/10 dB rules to breeze through every electrical calculation.',
      'Domina E = I × R, P = I × E, saltos métricos de 1000 y la regla 3/6/10 dB para superar cualquier cálculo eléctrico.',
    ),
  },
]
