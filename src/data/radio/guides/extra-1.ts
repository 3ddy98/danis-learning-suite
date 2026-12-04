import { L } from '../../../types'
import type { RadioStudyGuide } from './types'

export const GUIDES_EXTRA_1: RadioStudyGuide[] = [
  /* =========================================================================
   * E1 — COMMISSION RULES
   * ========================================================================= */
  {
    subelementId: 'E1',
    poolId: 'extra',
    minutes: 14,
    overview: L(
      'Amateur Extra unlocks every US amateur frequency segment, brings the sharpest edge-of-band responsibility, and qualifies you to examine candidates for all license classes. In this subelement you will master Extra HF band-edge math, 630 m and 2200 m power and utility rules, space and remote control regulations, Volunteer Examiner procedures, and FCC equipment limits.',
      'La clase Amateur Extra desbloquea todos los segmentos de frecuencia de EE. UU., exige máxima precisión en los bordes de banda y te habilita como examinador para todas las clases. Aquí dominarás el cálculo de bordes en HF, los límites en 630 m y 2200 m, las reglas espaciales y de control remoto, el programa de examinadores voluntarios y las normas de equipos de la FCC.',
    ),
    sections: [
      {
        groups: ['E1A'],
        title: L(
          'Extra Band Edges, LF/MF Power Limits, Ships, Aircraft & Forwarding',
          'Bordes de banda Extra, límites en LF/MF, barcos, aeronaves y reenvío',
        ),
        body: [
          L(
            'Extra class grants the coveted lower edges of 80 m, 40 m, 20 m, and 15 m, where rare DX lives—and where a small dial mistake puts your sideband out of band. Remember that an SSB radio displays its suppressed carrier frequency, not its occupied bandwidth. A 3 kHz USB signal extends 3 kHz above the dial, so transmitting USB on 14.348 MHz pushes the upper 1 kHz outside the 14.350 MHz 20 m top edge; likewise, a 2.8 kHz USB data signal inside the 14.000–14.150 MHz segment cannot exceed a carrier of 14.1472 MHz. Conversely, an LSB signal extends 3 kHz below the dial, so the lowest legal LSB phone carrier sits 3 kHz above the lower phone edge—answering a CQ on 3.601 MHz LSB illegally spills sideband energy below 3.600 MHz. On channelized 60 m, CW must be sent right on the channel center frequency.',
            'La clase Extra otorga los codiciados bordes inferiores de 80 m, 40 m, 20 m y 15 m, donde opera el DX raro y un descuido en el dial saca tu banda lateral fuera de segmento. Un transceptor SSB muestra la frecuencia de portadora suprimida, no el ancho ocupado. Una señal USB de 3 kHz se extiende 3 kHz por encima del dial: transmitir USB en 14.348 MHz saca el 1 kHz superior fuera del límite de 14.350 MHz en 20 m; del mismo modo, una señal digital USB de 2.8 kHz dentro de 14.000–14.150 MHz tiene como portadora legal máxima 14.1472 MHz. En cambio, una señal LSB se extiende 3 kHz por debajo del dial, por lo que la portadora LSB legal más baja debe estar 3 kHz arriba del borde inferior: responder un CQ en 3.601 MHz LSB invade ilegalmente debajo de 3.600 MHz. En los canales de 60 m, el CW debe transmitirse exactamente en la frecuencia central del canal.',
          ),
          L(
            'On the low- and medium-frequency bands, the FCC regulates radiated power rather than transmitter output because small antennas have tiny efficiency. The maximum permitted power is 1 watt EIRP on 2200 meters (135.7–137.8 kHz) and 5 watts EIRP on 630 meters (472–479 kHz), except in parts of Alaska near Russia where 630 m is capped at 1 watt EIRP. When operating an amateur station aboard any US-documented or US-registered vessel or aircraft, physical control of the apparatus must be held by a person with an FCC-issued amateur license or alien reciprocal authorization—and aboard a US-registered vessel in international waters, any FCC-issued amateur license suffices. Before transmitting from any ship or aircraft, the master of the ship or pilot in command must approve operation. Finally, if an automatic message forwarding system inadvertently relays a rule-violating message, primary accountability rests with the control operator of the originating station.',
            'En las bandas de baja y media frecuencia, la FCC limita la potencia radiada en lugar de la salida del transmisor debido a la baja eficiencia de las antenas cortas. El máximo permitido es 1 vatio EIRP en 2200 metros (135.7–137.8 kHz) y 5 vatios EIRP en 630 metros (472–479 kHz), salvo en zonas de Alaska cercanas a Rusia donde se reduce a 1 vatio EIRP. A bordo de cualquier embarcación o aeronave documentada o registrada en EE. UU., el control físico del equipo debe ejercerlo alguien con licencia de radioaficionado de la FCC o autorización recíproca extranjera; en aguas internacionales a bordo de un buque registrado en EE. UU. basta cualquier licencia de la FCC. Antes de operar en un barco o aeronave, se requiere aprobación del capitán del barco o piloto al mando. Por último, si un sistema automático de reenvío retransmite por error un mensaje que viola las reglas, la responsabilidad principal recae en el operador de control de la estación de origen.',
          ),
        ],
        table: {
          title: L('Extra Band Segments, Edge Rules & LF/MF Limits', 'Segmentos Extra, reglas de borde y límites en LF/MF'),
          headers: [
            L('Band', 'Banda'),
            L('Extra Privileges / Range', 'Privilegios Extra / Rango'),
            L('Key Exam Rule', 'Regla clave de examen'),
          ],
          rows: [
            [L('2200 m', '2200 m'), L('135.7–137.8 kHz', '135.7–137.8 kHz'), L('1 W EIRP max; 30-day UTC notice', 'Máx. 1 W EIRP; aviso UTC de 30 días')],
            [L('630 m', '630 m'), L('472–479 kHz (all modes)', '472–479 kHz (todos los modos)'), L('5 W EIRP max (except parts of AK); phone entire band', 'Máx. 5 W EIRP (salvo partes de AK); fonía toda la banda')],
            [L('80 m', '80 m'), L('CW/Data 3.500–3.600; Phone 3.600–4.000 MHz', 'CW/Datos 3.500–3.600; Fonía 3.600–4.000 MHz'), L('3.601 MHz LSB illegal (spills below 3.600 MHz)', '3.601 MHz LSB es ilegal (cae bajo 3.600 MHz)')],
            [L('60 m', '60 m'), L('5 channels (5332–5405 kHz)', '5 canales (5332–5405 kHz)'), L('CW at channel center; data max 2.8 kHz BW', 'CW en centro de canal; datos máx. 2.8 kHz')],
            [L('40 m', '40 m'), L('CW/Data 7.000–7.125; Phone 7.125–7.300 MHz', 'CW/Datos 7.000–7.125; Fonía 7.125–7.300 MHz'), L('Extra exclusive: 7.000–7.025 & 7.125–7.175 MHz', 'Exclusivo Extra: 7.000–7.025 y 7.125–7.175 MHz')],
            [L('20 m', '20 m'), L('CW/Data 14.000–14.150; Phone 14.150–14.350 MHz', 'CW/Datos 14.000–14.150; Fonía 14.150–14.350 MHz'), L('2.8 kHz USB data ≤ 14.1472 MHz; 3 kHz USB phone ≤ 14.347 MHz', 'Datos USB 2.8 kHz ≤ 14.1472 MHz; fonía USB 3 kHz ≤ 14.347 MHz')],
            [L('15 m', '15 m'), L('CW/Data 21.000–21.200; Phone 21.200–21.450 MHz', 'CW/Datos 21.000–21.200; Fonía 21.200–21.450 MHz'), L('Extra exclusive: 21.000–21.025 & 21.200–21.275 MHz', 'Exclusivo Extra: 21.000–21.025 y 21.200–21.275 MHz')],
          ],
        },
        refs: ['97.5', '97.11', '97.219', '97.301', '97.303(h)(1)', '97.305', '97.307(b)', '97.313(k)', '97.313(l)'],
      },
      {
        groups: ['E1B'],
        title: L(
          'Spurious Emissions, Location & Antenna Restrictions, and RACES',
          'Emisiones espurias, restricciones de ubicación y antenas, y RACES',
        ),
        body: [
          L(
            'Clean signals and good neighborly engineering are built directly into Part 97. A spurious emission is any emission outside a signal’s necessary bandwidth that can be reduced or eliminated without affecting the transmitted information—such as harmonics or parasitic oscillations. On the HF bands, digital voice and slow-scan television (SSTV) transmissions have an acceptable bandwidth of 3 kHz (matching standard SSB voice). If your station causes interference to domestic broadcast reception on receivers of good engineering design, the FCC can impose “quiet hours,” requiring you to avoid transmitting during certain hours on the interfering frequencies. On secondary bands such as 70 cm, if a repeater interferes with a primary radiolocation system, the control operator must cease operation or modify the repeater to mitigate the interference.',
            'Las señales limpias y las buenas prácticas de ingeniería están integradas en la Parte 97. Una emisión espuria es toda emisión fuera del ancho de banda necesario de una señal que puede reducirse o eliminarse sin afectar la información transmitida, como armónicos u oscilaciones parásitas. En las bandas de HF, el ancho de banda aceptable para voz digital o televisión de barrido lento (SSTV) es de 3 kHz, igual que la fonía SSB. Si tu estación interfiere con la recepción de radiodifusión doméstica en receptores de buen diseño de ingeniería, la FCC puede exigirte evitar transmitir durante ciertas horas en las frecuencias causantes. En bandas secundarias como 70 cm, si un repetidor interfiere con un sistema primario de radiolocalización, el operador de control debe cesar la operación o modificar el repetidor para mitigar la interferencia.',
          ),
          L(
            'Certain physical sites trigger extra regulatory protection. Amateur stations must protect FCC monitoring facilities from harmful interference within 1 mile, and must observe special coordination inside the National Radio Quiet Zone surrounding the National Radio Astronomy Observatory. When erecting an antenna structure at or near a public-use airport, you may have to notify the Federal Aviation Administration (FAA) and register the structure with the FCC under Part 17. For municipal tower rules, FCC declaratory ruling PRB-1 applies to state and local zoning regulations (not private HOA covenants) and mandates that they make reasonable accommodations for amateur radio antenna structures. Under RACES (Radio Amateur Civil Emergency Service), any FCC-licensed amateur station certified by the responsible civil defense organization for the area served may operate using all amateur frequencies authorized to its control operator.',
            'Ciertos emplazamientos físicos conllevan protecciones regulatorias adicionales. Las estaciones de radioaficionado deben proteger las instalaciones de monitoreo de la FCC contra interferencias perjudiciales dentro de 1 milla y respetar la Zona Nacional de Silencio Radioeléctrico que rodea al Observatorio Nacional de Radioastronomía. Al instalar una estructura de antena en o cerca de un aeropuerto de uso público, puede requerirse notificar a la FAA y registrarla ante la FCC conforme a la Parte 17. En materia municipal, la resolución PRB-1 aplica a las ordenanzas estatales y locales de zonificación (no a reglamentos privados de condominios) y exige adaptaciones razonables para las antenas de radioaficionado. Bajo RACES, cualquier estación con licencia de la FCC certificada por la organización responsable de defensa civil del área puede operar en todas las frecuencias autorizadas a su operador de control.',
          ),
        ],
        refs: ['97.3', '97.13', '97.15', '97.121', '97.303(b)', '97.307(f)(2)', '97.407'],
      },
      {
        groups: ['E1C'],
        title: L(
          'Remote/Automatic Control, Foreign Ops, UTC Notice & Technical Standards',
          'Control remoto y automático, operación en el extranjero, aviso UTC y normas técnicas',
        ),
        body: [
          L(
            'Unattended and remote stations require fail-safe boundaries. If a remotely controlled station’s control link malfunctions, its transmissions must automatically stop within 3 minutes. An automatically controlled station may transmit third-party communications only when using RTTY or data emissions (never voice). On HF and below, strict spectral rules apply: spurious emissions below 30 MHz must be at least 43 dB below the mean power of the fundamental (−43 dB), and for angle modulation (FM or PM) below 29.0 MHz, the highest modulation index permitted at the highest modulation frequency is 1.0 (keeping bandwidth comparable to SSB). On 60 meters, data emissions cannot exceed 2.8 kHz bandwidth; on 630 meters, phone emissions are allowed across the entire band.',
            'Las estaciones remotas y automáticas exigen salvaguardas estrictas. Si falla el enlace de control de una estación operada a distancia, sus transmisiones no pueden exceder 3 minutos. Una estación controlada automáticamente solo puede cursar tráfico de terceros cuando emplea emisiones RTTY o de datos, nunca fonía. Por debajo de 30 MHz rigen límites espectrales claros: las emisiones espurias deben estar al menos 43 dB por debajo de la potencia media de la fundamental (−43 dB), y en modulación angular (FM o PM) por debajo de 29.0 MHz el índice de modulación máximo permitido en la frecuencia moduladora más alta es 1.0. En 60 metros, el ancho de banda máximo para datos es 2.8 kHz; en 630 metros, las emisiones de fonía están permitidas en toda la banda.',
          ),
          L(
            'Before transmitting on either 630 m or 2200 m, Part 97 requires you to notify the Utilities Technology Council (UTC) of your call sign and station coordinates so electric utilities can check for nearby Power Line Carrier (PLC) protection systems. You must wait 30 days after filing; if UTC does not notify you that your station lies within 1 kilometer of a PLC system using those frequencies, you may go on the air. When communicating internationally with foreign amateurs, exchanges must be limited to matters incidental to the purpose of the amateur service and remarks of a personal nature. For operating abroad, CEPT allows FCC-licensed US citizens to operate in many European countries (and European amateurs in the US) provided you carry a copy of FCC Public Notice DA 16-1048, while an IARP (International Amateur Radio Permit) covers US amateurs operating in participating countries of the Americas.',
            'Antes de transmitir en 630 m o 2200 m, debes notificar al Utilities Technology Council (UTC) tu indicativo y las coordenadas de la estación para verificar si hay sistemas PLC de compañías eléctricas en esa banda. Tras enviar el aviso debes esperar 30 días; si no te informan que estás a menos de 1 kilómetro de un sistema PLC en esas frecuencias, puedes transmitir. Al comunicarte con radioaficionados extranjeros, los mensajes deben limitarse a temas inherentes al servicio de radioaficionados y comentarios de carácter personal. Para operar en el exterior, el acuerdo CEPT permite a ciudadanos estadounidenses con licencia FCC operar en numerosos países europeos (y viceversa) portando una copia del Aviso Público de la FCC DA 16-1048, mientras que el permiso IARP habilita la operación en países participantes de las Américas.',
          ),
        ],
        table: {
          title: L('Key E1C Technical & Operating Limits', 'Límites técnicos y operativos clave de E1C'),
          headers: [
            L('Rule / Topic', 'Regla / Tema'),
            L('Exact FCC Limit or Requirement', 'Límite o requisito exacto de la FCC'),
          ],
          rows: [
            [L('Remote link failure timeout', 'Corte por fallo del enlace remoto'), L('3 minutes maximum', 'Máximo 3 minutos')],
            [L('Automatic control + third-party', 'Control automático + terceros'), L('RTTY or data emissions only', 'Solo emisiones RTTY o de datos')],
            [L('Spurious emission below 30 MHz', 'Emisión espuria bajo 30 MHz'), L('−43 dB relative to fundamental', '−43 dB respecto a la fundamental')],
            [L('Angle mod index below 29.0 MHz', 'Índice de modulación angular < 29.0 MHz'), L('1.0 max at highest modulating frequency', 'Máx. 1.0 en la mayor frecuencia moduladora')],
            [L('60 m data / 630 m phone', 'Datos en 60 m / Fonía en 630 m'), L('2.8 kHz max / entire 630 m band', 'Máx. 2.8 kHz / toda la banda de 630 m')],
            [L('630 m & 2200 m UTC notice', 'Aviso UTC para 630 m y 2200 m'), L('Call sign + coordinates; wait 30 days; ≥ 1 km from PLC', 'Indicativo + coordenadas; esperar 30 días; ≥ 1 km de PLC')],
            [L('Foreign reciprocal permits', 'Permisos recíprocos en el exterior'), L('CEPT (Europe, carry DA 16-1048); IARP (Americas)', 'CEPT (Europa, portar DA 16-1048); IARP (Américas)')],
          ],
        },
        refs: ['97.5', '97.115(c)', '97.117', '97.213', '97.221(c)(1)', '97.303', '97.303(g)', '97.305(c)', '97.307'],
      },
      {
        groups: ['E1D'],
        title: L(
          'Space Stations, Earth Stations, Telemetry & Telecommand',
          'Estaciones espaciales, estaciones terrenas, telemetría y telecomando',
        ),
        body: [
          L(
            'Amateur radio has been launching satellites since OSCAR 1 in 1961, and Part 97 gives space operations a distinct legal framework. Telemetry is the one-way transmission of measurements at a distance from the measuring instrument—and a balloon-borne telemetry station still needs only its call sign for station identification. A space telecommand station transmits commands to initiate, modify, or terminate functions of a space station. To stop rogue actors from hijacking an orbiting spacecraft, telecommand signals from a space telecommand station are the sole exception in amateur radio allowed to transmit encrypted messages. In addition, space stations, beacon stations, and telecommand stations are all authorized to transmit one-way communications.',
            'La radioafición lanza satélites desde OSCAR 1 en 1961 y la Parte 97 otorga un marco legal específico a las operaciones espaciales. La telemetría es la transmisión unidireccional de mediciones a distancia desde el instrumento de medida, y una estación de telemetría en globo solo requiere transmitir su indicativo para identificarse. Una estación de telecomando espacial transmite comandos para iniciar, modificar o terminar funciones de una estación espacial. Para impedir que terceros secuestren una nave en órbita, las señales de telecomando de una estación de telecomando espacial son la única excepción en radioafición autorizada a usar cifrado. Además, las estaciones espaciales, balizas y estaciones de telecomando pueden emitir comunicaciones unidireccionales.',
          ),
          L(
            'Eligibility is intentionally broad so teams can share satellite duties: any amateur station may operate as an Earth station (communicating with space stations), and any amateur station designated by the space station licensee may serve as a space telecommand station, always subject to the control operator’s license class privileges. Space station frequency allocations span HF on 40 m, 20 m, 15 m, and 10 m, VHF on 2 meters, and UHF on 70 cm and 13 cm (plus higher microwave bands). Closer to Earth, any station operated by telecommand on or within 50 km of Earth’s surface must have three items posted at the transmitter site: a photocopy of the station license, a label with the licensee’s name, address, and telephone number, and a label with the control operator’s name, address, and telephone number. For radio-controlled model craft operated by telecommand, maximum transmitter output power is 1 watt.',
            'La elegibilidad es amplia para facilitar el trabajo en equipo: cualquier estación de radioaficionado puede operar como estación terrena y cualquier estación designada por el titular de la estación espacial puede actuar como estación de telecomando espacial, siempre sujeta a los privilegios de la clase de licencia del operador de control. Las asignaciones para estaciones espaciales abarcan en HF las bandas de 40 m, 20 m, 15 m y 10 m; en VHF la banda de 2 metros; y en UHF las bandas de 70 cm y 13 cm (además de microondas superiores). En o dentro de los 50 km de la superficie terrestre, toda estación operada por telecomando debe exhibir en el sitio tres documentos: fotocopia de la licencia de la estación, etiqueta con nombre, dirección y teléfono del titular, y etiqueta con nombre, dirección y teléfono del operador de control. Para aeromodelos o vehículos a escala controlados por telecomando, la potencia máxima de salida del transmisor es de 1 vatio.',
          ),
        ],
        table: {
          title: L('Space, Telemetry & Telecommand Quick Reference', 'Referencia rápida de espacio, telemetría y telecomando'),
          headers: [
            L('Category', 'Categoría'),
            L('FCC Part 97 Rule', 'Regla de la Parte 97'),
          ],
          rows: [
            [L('Space station allocations', 'Asignaciones de estación espacial'), L('HF: 40 m, 20 m, 15 m, 10 m · VHF: 2 m · UHF: 70 cm, 13 cm', 'HF: 40 m, 20 m, 15 m, 10 m · VHF: 2 m · UHF: 70 cm, 13 cm')],
            [L('Encryption permitted', 'Cifrado permitido'), L('Space telecommand signals ONLY', 'SOLO señales de telecomando espacial')],
            [L('One-way transmissions', 'Transmisiones unidireccionales'), L('Space station, beacon station, or telecommand station', 'Estación espacial, baliza o estación de telecomando')],
            [L('Telecommand ≤ 50 km of Earth', 'Telecomando ≤ 50 km de la Tierra'), L('Post license copy + licensee & control operator name/address/phone', 'Colocar copia de licencia + nombre/dirección/teléfono de titular y operador')],
            [L('Model craft telecommand', 'Telecomando de modelos a escala'), L('1 watt maximum transmitter output power', 'Potencia máxima de salida del transmisor: 1 vatio')],
          ],
        },
        refs: ['97.3', '97.3(a)(45)', '97.119(a)', '97.203(g)', '97.207', '97.209', '97.211', '97.213(d)', '97.215(c)'],
      },
      {
        groups: ['E1E'],
        title: L(
          'The Volunteer Examiner (VE) Program',
          'El programa de Examinadores Voluntarios (VE)',
        ),
        body: [
          L(
            'Once you earn Amateur Extra, you can become an accredited Volunteer Examiner (VE) and administer Technician, General, and Extra exams yourself. The program is coordinated by Volunteer Examiner Coordinators (VECs)—organizations that have entered into an agreement with the FCC to coordinate, prepare, and administer amateur operator license exams. Together, the VECs maintain the official question pools for all US license classes. To become accredited as a VE, a VEC must confirm that you meet all FCC requirements. Neither VEs nor VECs may be paid for their time, though Part 97 allows reimbursement for out-of-pocket expenses incurred in preparing, processing, administering, and coordinating an examination.',
            'Al obtener la clase Amateur Extra, puedes acreditarte como Examinador Voluntario (VE) y administrar exámenes Technician, General y Extra. El sistema es dirigido por los Coordinadores de Examinadores Voluntarios (VEC), organizaciones con acuerdo vigente con la FCC para coordinar, preparar y administrar exámenes de licencia. En conjunto, los VEC mantienen los bancos oficiales de preguntas de todas las clases en EE. UU. Para acreditarte como VE, un VEC debe confirmar que cumples los requisitos de la FCC. Ni los VE ni los VEC pueden cobrar honorarios por su trabajo, aunque la Parte 97 permite reembolsar gastos directos de preparación, procesamiento, administración y coordinación del examen.',
          ),
          L(
            'Integrity in the exam room is enforced strictly. Each administering VE is individually responsible for proper conduct and necessary supervision during a session. A VE may never administer an exam to relatives listed in the FCC rules (spouses, children, parents, siblings, in-laws, etc.). If a candidate fails to follow examiner instructions, the VE must immediately terminate that candidate’s examination. Fraudulently administering or certifying an exam carries severe sanctions: revocation of the VE’s station license grant and suspension of the VE’s operator license grant. Paperwork follows clear rules too: if an examinee fails, return the application document to the examinee; if an examinee passes all required elements, three VEs must certify the examinee’s qualification and their own compliance, then submit the application document to the coordinating VEC according to its instructions.',
            'La integridad en el aula de examen se aplica con rigor. Cada VE administrador es individualmente responsable de la conducta adecuada y la supervisión necesaria durante la sesión. Ningún VE puede examinar a familiares enumerados en las reglas de la FCC (cónyuge, hijos, padres, hermanos, suegros, etc.). Si un candidato desobedece las instrucciones, el VE debe dar por terminado el examen de inmediato. Administrar o certificar un examen de manera fraudulenta acarrea sanciones severas: revocación de la licencia de estación del VE y suspensión de su licencia de operador. La documentación también sigue reglas claras: si el candidato no aprueba, se le devuelve su solicitud; si aprueba todos los elementos necesarios, tres VE deben certificar que califica y que cumplieron las reglas, y luego remitir la solicitud al VEC coordinador según sus instrucciones.',
          ),
        ],
        refs: ['97.509', '97.511', '97.521', '97.523', '97.525', '97.527'],
      },
      {
        groups: ['E1F'],
        title: L(
          'Amplifiers, Prohibited Traffic, Spread Spectrum, Line A & STAs',
          'Amplificadores, tráfico prohibido, espectro ensanchado, Línea A y STA',
        ),
        body: [
          L(
            'Part 97 guards the amateur service’s non-commercial character and spectral cleanliness. Communications transmitted for hire or material compensation are prohibited (unless specifically exempted), and you may send a message to a business only when neither you nor your employer has a pecuniary (financial) interest in the communication. Likewise, messages encoded to obscure their meaning cannot be transmitted—even over high-speed amateur radio mesh networks. Spread spectrum emissions are permitted only on amateur frequencies above 222 MHz. Auxiliary stations (point-to-point links such as repeater control links) may have a Technician, General, Advanced, or Amateur Extra control operator (never Novice). To conduct experimental amateur communications outside standard rules, a station may request a Special Temporary Authority (STA) from the FCC under Part 1.931.',
            'La Parte 97 protege el carácter no comercial y la pureza espectral del servicio de radioaficionados. Están prohibidas las comunicaciones por contrato o compensación material (salvo excepciones explícitas), y solo puedes enviar un mensaje a un comercio cuando ni tú ni tu empleador tienen interés pecuniario en la comunicación. Igualmente, no se pueden transmitir mensajes codificados para ocultar su significado, ni siquiera en redes mesh de radioaficionados. Las emisiones de espectro ensanchado solo se permiten por encima de 222 MHz. El operador de control de una estación auxiliar puede tener licencia Technician, General, Advanced o Amateur Extra (nunca Novice). Para realizar comunicaciones experimentales fuera de las reglas ordinarias, la FCC puede otorgar una Autorización Especial Temporal (STA) bajo la sección 1.931.',
          ),
          L(
            'Equipment and border rules round out E1F. To qualify for FCC certification, an external RF power amplifier must satisfy FCC spurious emission standards when operated at the lesser of 1500 watts or its full output power. A dealer may sell an uncertified external RF power amplifier capable of operating below 144 MHz only if it was constructed or modified by an amateur radio operator for use at an amateur station (preventing illegal 11 m CB linear sales). Near the northern border, “Line A” is a line roughly parallel to and south of the US–Canada border; stations in the contiguous 48 states located north of Line A may not transmit in 420–430 MHz to protect Canadian land-mobile services. Finally, Canadian amateurs operating in the US under reciprocal agreement enjoy the terms and conditions of their Canadian license, not to exceed US Amateur Extra privileges.',
            'Las normas de equipos y frontera completan E1F. Para obtener certificación de la FCC, un amplificador externo de potencia RF debe cumplir los estándares de emisiones espurias operando a la menor entre 1500 vatios o su potencia máxima de salida. Un distribuidor solo puede vender un amplificador externo sin certificación capaz de operar por debajo de 144 MHz si fue construido o modificado por un radioaficionado para uso en una estación de radioaficionado. Cerca de la frontera norte, la “Línea A” corre aproximadamente paralela y al sur de la frontera entre EE. UU. y Canadá; las estaciones en los 48 estados contiguos al norte de la Línea A no pueden transmitir en 420–430 MHz. Por último, los radioaficionados canadienses que operan en EE. UU. disfrutan los términos de su licencia canadiense, sin exceder los privilegios de la clase Amateur Extra estadounidense.',
          ),
        ],
        refs: ['1.931', '97.3', '97.107', '97.113', '97.201', '97.303', '97.305', '97.315', '97.317'],
      },
    ],
    keyPoints: [
      {
        label: L('SSB Band-Edge Math', 'Cálculo en bordes SSB'),
        text: L(
          'USB extends above the carrier (14.150 − 0.0028 = 14.1472 MHz max); LSB extends below (stay ≥ 3 kHz above lower phone edge, so 3.601 MHz LSB is illegal).',
          'USB se extiende sobre la portadora (14.150 − 0.0028 = 14.1472 MHz máx.); LSB va por debajo (mantente ≥ 3 kHz sobre el borde inferior, así que 3.601 MHz LSB es ilegal).',
        ),
      },
      {
        label: L('2200 m & 630 m Rules', 'Reglas de 2200 m y 630 m'),
        text: L(
          '1 W EIRP on 2200 m, 5 W EIRP on 630 m (phone entire 630 m band); notify UTC with call sign + coordinates and wait 30 days (≥ 1 km from PLC).',
          '1 W EIRP en 2200 m, 5 W EIRP en 630 m (fonía en toda la banda de 630 m); avisa al UTC con indicativo y coordenadas y espera 30 días (≥ 1 km de PLC).',
        ),
      },
      {
        label: L('Space Encryption Exception', 'Excepción de cifrado espacial'),
        text: L(
          'Only space telecommand signals may be encrypted; space stations, beacons, and telecommand stations may send one-way transmissions.',
          'Solo las señales de telecomando espacial pueden cifrarse; estaciones espaciales, balizas y estaciones de telecomando pueden hacer transmisiones unidireccionales.',
        ),
      },
      {
        label: L('VE Session Certification', 'Certificación de sesiones VE'),
        text: L(
          'Three accredited VEs certify passing applications and submit them to the coordinating VEC; failing applications are returned to the examinee.',
          'Tres VE acreditados certifican las solicitudes aprobadas y las remiten al VEC coordinador; las reprobadas se devuelven al candidato.',
        ),
      },
      {
        label: L('Key Numeric Thresholds', 'Umbrales numéricos clave'),
        text: L(
          'Spurious < 30 MHz: −43 dB; angle mod index < 29 MHz: 1.0; remote link failure: 3 min; model craft: 1 W; spread spectrum: > 222 MHz; Line A exclusion: 420–430 MHz.',
          'Espurias < 30 MHz: −43 dB; índice mod. angular < 29 MHz: 1.0; fallo enlace remoto: 3 min; modelos: 1 W; espectro ensanchado: > 222 MHz; exclusión Línea A: 420–430 MHz.',
        ),
      },
    ],
    watchOut: L(
      'Watch out for three classic E1 traps: (1) PRB-1 preempts state and local zoning—not private HOA covenants—and requires “reasonable accommodation,” not unrestricted tower height; (2) UTC notification for 630 m/2200 m means Utilities Technology Council (not Coordinated Universal Time!) with a 30-day wait and 1 km PLC buffer; and (3) automatic control permits third-party traffic ONLY on RTTY/data, while space telecommand is the ONLY transmission that may ever be encrypted.',
      'Cuidado con tres trampas clásicas de E1: (1) PRB-1 aplica a la zonificación estatal y local —no a reglamentos privados de condominios— y exige “adaptación razonable”, no libertad total; (2) el aviso UTC en 630 m/2200 m se refiere al Utilities Technology Council (¡no al Tiempo Universal Coordinado!) con espera de 30 días y resguardo de 1 km frente a PLC; y (3) el control automático admite tráfico de terceros SOLO en RTTY/datos, mientras que el telecomando espacial es la ÚNICA transmisión que puede cifrarse.',
    ),
    callout: L(
      'Extra privileges unlock every band edge—keep every sideband inside the fence and every rule crystal clear.',
      'Los privilegios Extra abren todos los bordes de banda: mantén cada banda lateral dentro del límite y cada norma cristalina.',
    ),
  },

  /* =========================================================================
   * E2 — OPERATING PROCEDURES
   * ========================================================================= */
  {
    subelementId: 'E2',
    poolId: 'extra',
    minutes: 12,
    overview: L(
      'Extra-class operating takes you far beyond routine QSOs into orbiting linear transponders, fast- and slow-scan amateur television, competitive DXing and mesh networking, Moonbounce (EME), meteor scatter, and modern weak-signal HF digital modes. This guide connects each operating technique to the physics and protocol design behind it.',
      'La operación de clase Extra te lleva mucho más allá de los QSO habituales: transpondedores lineales en órbita, televisión de radioaficionado rápida y lenta, concursos DX y redes mesh, rebote lunar (EME), dispersión meteórica y modos digitales modernos en HF. Esta guía enlaza cada práctica con la física y los protocolos que la sustentan.',
    ),
    sections: [
      {
        groups: ['E2A'],
        title: L(
          'Amateur Satellites, Orbits & Linear Transponders',
          'Satélites de radioaficionado, órbitas y transpondedores lineales',
        ),
        body: [
          L(
            'Tracking an amateur satellite starts with Keplerian elements—the orbital parameters that define where a spacecraft will be at any instant. A geostationary satellite orbits above the equator at the Earth’s rotation rate and appears fixed in one position in the sky, whereas low-Earth-orbit (LEO) satellites sweep overhead on passes described as ascending (traveling south to north) or descending (north to south). A satellite’s “mode” and its letter designators specify its uplink and downlink frequency bands—for instance, Mode U/V means 70 cm uplink and 2 m downlink, while L band refers to 23 cm and S band to 13 cm. Because a spacecraft spins and its radio waves twist through Earth’s magnetized ionosphere, using a circularly polarized antenna minimizes fading from both spin modulation and Faraday rotation.',
            'Seguir un satélite de radioaficionado comienza con los elementos keplerianos, parámetros orbitales que definen la posición exacta de la nave en cualquier instante. Un satélite geoestacionario permanece aparentemente fijo en un punto del cielo, mientras que los satélites en órbita baja cruzan en pasadas ascendentes (de sur a norte) o descendentes (de norte a sur). El “modo” de un satélite y sus letras designadoras indican las bandas de subida y bajada: por ejemplo, el modo U/V usa 70 cm en subida y 2 m en bajada, mientras que la banda L corresponde a 23 cm y la banda S a 13 cm. Como el satélite gira y sus ondas rotan al atravesar la ionosfera magnetizada, emplear una antena con polarización circular minimiza el desvanecimiento por modulación de giro y rotación de Faraday.',
          ),
          L(
            'Many amateur satellites carry a linear transponder, which translates an entire passband of signals—so it can relay CW, SSB, SSTV, PSK, packet, and even FM all at once (though power-hungry FM is discouraged). An inverting linear transponder mixes the uplink with a local oscillator and transmits the difference product; this flips three things simultaneously: upper sideband (USB) on the uplink becomes lower sideband (LSB) on the downlink (and vice versa), signal position within the passband reverses, and Doppler shift is naturally reduced because uplink and downlink shifts move in opposite directions. Always limit your uplink effective radiated power (ERP) into a linear transponder: excessive power drives the satellite’s automatic gain control (AGC) and robs downlink power from every other user sharing the transponder. Satellites also offer digital store-and-forward systems that hold digital messages onboard for later download by distant stations.',
            'Muchos satélites incorporan un transpondedor lineal que traslada una banda pasante completa, permitiendo retransmitir CW, SSB, SSTV, PSK, paquete e incluso FM (aunque FM se desaconseja por su alto consumo). Un transpondedor lineal inversor mezcla la señal de subida con un oscilador local y transmite el producto diferencia, produciendo tres efectos clave: USB en subida se convierte en LSB en bajada (y viceversa), la posición de las señales dentro de la banda se invierte y el desplazamiento Doppler se reduce porque los corrimientos de subida y bajada actúan en sentidos opuestos. Limita siempre tu potencia radiada efectiva (ERP) en subida para no activar el AGC del transpondedor y reducir la potencia de bajada del resto de usuarios. Además, la función digital de almacenamiento y reenvío guarda mensajes a bordo para su descarga posterior.',
          ),
        ],
        table: {
          title: L('Satellite Operations Quick Reference', 'Referencia rápida de operación satelital'),
          headers: [
            L('Term / Concept', 'Término / Concepto'),
            L('Meaning & Practical Effect', 'Significado y efecto práctico'),
          ],
          rows: [
            [L('Keplerian elements', 'Elementos keplerianos'), L('Parameters defining a satellite’s orbit', 'Parámetros que definen la órbita de un satélite')],
            [L('Ascending / Geostationary', 'Ascendente / Geoestacionario'), L('South-to-north pass / fixed sky position', 'Pasada de sur a norte / posición fija en el cielo')],
            [L('Mode designator · L & S bands', 'Designador de modo · Bandas L y S'), L('Uplink/downlink bands · L = 23 cm, S = 13 cm', 'Bandas de subida/bajada · L = 23 cm, S = 13 cm')],
            [L('Inverting linear transponder', 'Transpondedor lineal inversor'), L('Difference mixer product: flips USB↔LSB, reverses band order, reduces Doppler', 'Producto diferencia: invierte USB↔LSB, invierte orden en banda, reduce Doppler')],
            [L('Limit ERP / Circular antenna', 'Limitar ERP / Antena circular'), L('Protects shared downlink power / minimizes spin fading & Faraday rotation', 'Protege la potencia compartida / minimiza modulación de giro y Faraday')],
          ],
        },
      },
      {
        groups: ['E2B'],
        title: L(
          'Amateur Television: Fast-Scan (ATV), DVB-T & Slow-Scan (SSTV)',
          'Televisión de radioaficionado: ATV rápido, DVB-T y SSTV lento',
        ),
        body: [
          L(
            'Amateur television comes in two flavors: wide-bandwidth fast-scan TV (ATV) on UHF/microwave bands and narrow-bandwidth slow-scan TV (SSTV) on HF/VHF. Traditional analog NTSC fast-scan TV paints 525 horizontal lines per frame using interlaced scanning—drawing all odd-numbered lines in one field and all even-numbered lines in the next to reduce flicker. Because full double-sideband AM video would consume over 8 MHz, analog ATV uses vestigial sideband (VSB) modulation: AM transmitting one complete sideband plus a partial (“vestigial”) slice of the other, cutting bandwidth while preserving low-frequency video fidelity. On the 70 cm band, amateurs can receive ATV on ordinary commercial analog TV sets by transmitting on frequencies shared with cable TV channels. Modern digital ATV commonly uses DVB-T with QAM and QPSK modulation; a coding rate of 3/4 means 3/4 of the transmitted stream is payload data and 25% is forward error correction (FEC).',
            'La televisión de radioaficionado existe en dos modalidades: televisión de barrido rápido (ATV) de gran ancho de banda en UHF/microondas y televisión de barrido lento (SSTV) de banda estrecha en HF/VHF. El sistema analógico NTSC de barrido rápido forma 525 líneas horizontales por cuadro con barrido entrelazado: primero explora las líneas impares en un campo y luego las pares en el siguiente. Para ahorrar espectro, ATV analógica emplea modulación de banda lateral vestigial (VSB): AM con una banda lateral completa y solo una porción de la otra, reduciendo el ancho de banda mientras mantiene la fidelidad de las bajas frecuencias de video. En 70 cm se pueden usar televisores analógicos comerciales transmitiendo en canales compartidos con televisión por cable. La ATV digital con DVB-T emplea QAM y QPSK; una tasa de codificación 3/4 significa que el 25% de los datos enviados corresponde a corrección de errores hacia adelante (FEC).',
          ),
          L(
            'Slow-scan television squeezes still color photos into a standard 3 kHz SSB voice channel by taking seconds per frame instead of 1/30 second. In analog SSTV, tone frequency encodes picture brightness (higher audio tones correspond to brighter pixels), specific tone frequencies trigger horizontal line synchronization so receiving software knows when to start each new picture line, and color information is transmitted sequentially line by line (for example, red, green, and blue scans in turn). At the beginning of each frame, a vertical interval signaling (VIS) code tells the receiving software which SSTV mode is being sent. Digital SSTV using the Digital Radio Mondiale (DRM) protocol can be received and decoded directly through an ordinary SSB receiver fed into a computer sound card.',
            'La televisión de barrido lento comprime fotografías a color en un canal de voz SSB de 3 kHz dedicando varios segundos por imagen. En SSTV analógica, la frecuencia del tono de audio codifica el brillo de la imagen, tonos específicos indican al software receptor cuándo iniciar cada nueva línea de imagen y la información de color se envía de forma secuencial línea tras línea. Al comienzo del cuadro, un código de señalización de intervalo vertical (VIS) identifica el modo SSTV empleado. Por su parte, la SSTV digital bajo el protocolo Digital Radio Mondiale (DRM) puede recibirse y decodificarse con un receptor SSB común conectado a una computadora.',
          ),
        ],
      },
      {
        groups: ['E2C'],
        title: L(
          'Contesting, DXing, Remote Operation, Logging & Mesh Networks',
          'Concursos, DX, operación remota, bitácoras y redes mesh',
        ),
        body: [
          L(
            'High-rate DXing and contesting reward crisp discipline. When breaking a DX pileup or calling in a contest, send your full call sign once or twice—never tail-end with partial suffixes. Rare DX stations frequently operate split (transmitting and receiving on different frequencies) for three reasons: to separate calling stations from the DX signal, to improve operating efficiency by reducing QRM, and because the DX station may transmit on a frequency prohibited to some callers (such as outside US phone sub-bands). Contesting is generally excluded from the WARC bands—most famously 30 meters—so non-contest operators have refuge. During VHF/UHF contests, expect the heaviest SSB and CW activity in the weak-signal segment near the calling frequency. A DX QSL Manager handles receiving and sending QSL cards on behalf of a rare station, while ARRL’s Logbook of The World (LoTW) confirms US-to-DX contacts, domestic Worked All States (WAS) contacts, and US special-event contacts alike.',
            'El DX y los concursos premian la disciplina operativa. Al llamar en un pileup DX o en concurso, envía tu indicativo completo una o dos veces. Las estaciones DX suelen operar en split (transmitiendo y recibiendo en frecuencias distintas) por tres motivos: separar a las estaciones que llaman de la señal DX, mejorar la eficiencia reduciendo interferencias y permitir contactos cuando el DX transmite en una frecuencia prohibida para algunos corresponsales. Por convenio, los concursos se excluyen de bandas WARC como 30 metros. En concursos VHF/UHF, la mayor actividad SSB y CW se concentra en el segmento de señales débiles, cerca de la frecuencia de llamada. Un QSL Manager gestiona las confirmaciones de una estación DX, mientras que Logbook of The World (LoTW) confirma contactos internacionales, contactos para el diploma WAS y eventos especiales dentro de EE. UU.',
          ),
          L(
            'Modern station tools rely on standardized formats and IP links. Use ADIF (Amateur Data Interchange Format) to exchange amateur logbook records between logging programs, and use the Cabrillo format to submit electronic contest logs to sponsors. When a US-licensed operator controls a remote transmitter located inside the US over the internet, no additional call sign indicator is required; the delay between a control operator action and the resulting change in the transmitted RF signal is called latency (critical for clean CW keying and break-in!). Beyond HF, amateurs build high-speed emergency RF mesh networks using commercial wireless routers flashed with custom firmware (such as AREDN) operating on microwave amateur frequencies shared with unlicensed wireless data services.',
            'Las estaciones modernas dependen de formatos estandarizados y enlaces IP. El formato ADIF sirve para intercambiar bitácoras entre programas de registro, mientras que el formato Cabrillo es el estándar para enviar registros electrónicos de concursos. Cuando un operador con licencia de EE. UU. controla a distancia un transmisor situado en EE. UU., no se requiere ningún indicador adicional en el indicativo; el retraso entre la acción del operador y el cambio correspondiente en la señal transmitida se denomina latencia. Más allá de HF, los radioaficionados despliegan redes mesh RF de alta velocidad usando enrutadores inalámbricos con firmware personalizado que operan en frecuencias compartidas con servicios inalámbricos de datos sin licencia.',
          ),
        ],
      },
      {
        groups: ['E2D'],
        title: L(
          'VHF/UHF Digital Modes, APRS, EME & Meteor Scatter',
          'Modos digitales en VHF/UHF, APRS, EME y dispersión meteórica',
        ),
        body: [
          L(
            'Weak-signal VHF/UHF digital modes extract readable contacts from signals far below the audible noise floor. For Earth–Moon–Earth (EME) Moonbounce, stations establish contacts using time-synchronous transmissions alternating between stations (typically 1-minute sequences). Q65 is specifically designed for EME (and other fast-fading VHF/microwave paths), while classic JT65 uses multitone AFSK to decode signals at extraordinarily low signal-to-noise ratios. For meteor scatter—bouncing VHF signals off brief ionized trails lasting a fraction of a second—MSK144 sends rapid high-speed bursts tailored to those fleeting pings. When operating FT8 or FT4 in a VHF contest, stations exchange their 4-character Maidenhead grid square in place of the standard signal-to-noise ratio report.',
            'Los modos digitales de señales débiles en VHF/UHF rescatan comunicados muy por debajo del piso de ruido audible. En rebote lunar (EME), las estaciones establecen contacto mediante transmisiones sincronizadas en el tiempo que se alternan entre ambos corresponsales. Q65 está diseñado específicamente para EME, mientras que JT65 emplea AFSK multitono para decodificar señales con relaciones señal-ruido extremadamente bajas. Para dispersión meteórica —rebotando VHF en estelas ionizadas de apenas fracciones de segundo— MSK144 transmite ráfagas muy rápidas adaptadas a esos breves reflejos. En concursos de VHF usando FT8 o FT4, la cuadrícula de localización (grid square) reemplaza el reporte habitual de relación señal-ruido.',
          ),
          L(
            'For tactical real-time tracking—including high-altitude amateur radio balloons, mobile vehicles, and weather stations—amateurs use APRS (Automatic Packet Reporting System). Built atop the AX.25 packet radio protocol, APRS broadcasts beacon data inside Unnumbered Information (UI) frames so every listening station can receive the position or telemetry packet immediately without handshaking. Local coverage expands across wide areas as packet digipeaters relay those UI frames. The path field controls hop count: a packet path of WIDE3-1 means three digipeater hops were originally requested and one hop remains (each digipeater decrements the second number until it reaches zero).',
            'Para rastreo táctico en tiempo real —incluidos globos estratosféricos de radioaficionados, móviles y estaciones meteorológicas— se emplea APRS (Sistema Automático de Reporte de Paquetes). Basado en el protocolo AX.25, APRS transmite balizas en tramas de Información No Numerada (UI) para que cualquier receptor cercano lea el paquete de inmediato sin negociación previa. La cobertura se amplía mediante digipeaters de paquete que retransmiten las tramas. El campo de ruta controla los saltos: una ruta WIDE3-1 indica que se solicitaron tres saltos de digipeater y queda uno restante (cada repetidor digital descuenta el segundo número hasta llegar a cero).',
          ),
        ],
      },
      {
        groups: ['E2E'],
        title: L(
          'HF Digital Modes, Modulation & Automatic Link Establishment',
          'Modos digitales en HF, modulación y establecimiento automático de enlace',
        ),
        body: [
          L(
            'Below 30 MHz, frequency shift keying (FSK) is the workhorse modulation family for amateur data emissions. Know the hardware distinction between direct FSK and audio FSK (AFSK): direct FSK shifts the transmitter’s VFO directly, whereas AFSK injects shifted audio tones into an SSB transmitter’s audio input. In the WSJT-X weak-signal suite, transmit and receive timing across the globe stays locked through synchronization of computer clocks (typically via NTP or GPS). FT8 uses a 15-second transmission cycle and occupies the narrowest bandwidth (~50 Hz) of common keyboard/QSO modes, whereas FT4 uses faster four-tone continuous-phase FSK (“4” in FT4). For extreme LF/MF/HF weak-signal work, FST4 combines four-tone Gaussian FSK (4-GFSK), variable T/R periods, and seven different tone spacings. Compared with JT65, Q65 improves weak-signal sensitivity by averaging multiple receive cycles. WSPR (Weak Signal Propagation Reporter) is strictly a propagation beacon mode and does not support keyboard-to-keyboard chat.',
            'Por debajo de 30 MHz, la modulación por desplazamiento de frecuencia (FSK) es la base de las emisiones de datos. Conviene distinguir FSK directo de FSK de audio (AFSK): el FSK directo modula el VFO del transmisor, mientras que AFSK inyecta tonos de audio en un transmisor SSB. En WSJT-X, los ciclos de transmisión y recepción se mantienen alineados mediante la sincronización de los relojes de computadora. FT8 utiliza ciclos de transmisión de 15 segundos y posee el ancho de banda más estrecho (~50 Hz), mientras que el “4” de FT4 indica modulación por desplazamiento de frecuencia de fase continua de cuatro tonos. FST4 combina FSK gaussiano de cuatro tonos, periodos de transmisión/recepción variables y siete separaciones de tono. Respecto a JT65, Q65 promedia múltiples ciclos de recepción. WSPR es únicamente una baliza de propagación y no admite conversación teclado a teclado.',
          ),
          L(
            'Other HF digital modes shine for chat, file transfer, and automated band selection. PSK31 achieves narrow-band keyboard-to-keyboard chat using variable-length character coding (Varicode), sending shorter bit sequences for common letters like “e” and “t.” When reliable error-free transfer of binary files (such as email attachments over Winlink) is needed on HF, PACTOR is the proven ARQ protocol—and under clear propagation conditions, PACTOR IV achieves the highest data throughput of standard HF amateur modes. Finally, Automatic Link Establishment (ALE) solves HF band uncertainty by having stations continuously scan a preprogrammed list of frequencies across multiple bands and automatically activate the radio when a transmission addressed to the station’s designated call sign is detected.',
            'Otros modos digitales en HF destacan en mensajería, transferencia de archivos y selección automática de banda. PSK31 ofrece conversación teclado a teclado en banda muy estrecha mediante codificación de caracteres de longitud variable (Varicode), asignando códigos más cortos a las letras más frecuentes. Cuando se necesita transferir archivos binarios con corrección de errores en HF, PACTOR cumple esa función, y en condiciones despejadas PACTOR IV logra la mayor tasa de transferencia de datos. Por último, ALE (Establecimiento Automático de Enlace) escanea continuamente una lista de frecuencias y activa la radio automáticamente al recibir el indicativo designado.',
          ),
        ],
        table: {
          title: L('VHF/UHF & HF Digital Modes Comparison', 'Comparativa de modos digitales VHF/UHF y HF'),
          headers: [
            L('Mode / System', 'Modo / Sistema'),
            L('Key Mechanism', 'Mecanismo clave'),
            L('Primary Use / Exam Fact', 'Uso principal / Dato de examen'),
          ],
          rows: [
            [L('MSK144', 'MSK144'), L('High-speed burst FSK', 'Ráfagas FSK rápidas'), L('Meteor scatter on VHF', 'Dispersión meteórica en VHF')],
            [L('Q65 / JT65', 'Q65 / JT65'), L('Multitone AFSK; Q65 averages cycles', 'AFSK multitono; Q65 promedia ciclos'), L('EME & extreme low-SNR weak signal', 'EME y señales muy débiles')],
            [L('FT8 / FT4', 'FT8 / FT4'), L('15 s cycle (narrowest BW) / 4-tone CPFSK', 'Ciclo 15 s (menor ancho) / CPFSK 4 tonos'), L('Clock-synced DX; grid square in VHF contests', 'DX sincronizado; grid square en concursos VHF')],
            [L('FST4', 'FST4'), L('4-GFSK, variable periods, 7 tone spacings', '4-GFSK, periodos variables, 7 separaciones'), L('LF/MF/HF weak-signal QSOs', 'QSO de señales débiles en LF/MF/HF')],
            [L('WSPR', 'WSPR'), L('Ultra-weak beacon (no keyboard chat)', 'Baliza ultradébil (sin chat teclado)'), L('Automated propagation mapping', 'Mapeo automático de propagación')],
            [L('PSK31', 'PSK31'), L('Variable-length character coding', 'Codificación de longitud variable'), L('Narrow-band keyboard chat', 'Chat teclado a teclado estrecho')],
            [L('PACTOR / PACTOR IV', 'PACTOR / PACTOR IV'), L('ARQ adaptive HF modem', 'Módem HF adaptativo ARQ'), L('Binary files; highest clear-channel throughput', 'Archivos binarios; mayor caudal en canal limpio')],
            [L('APRS / ALE', 'APRS / ALE'), L('AX.25 UI frames (WIDE3-1) / freq scanning', 'Tramas UI AX.25 (WIDE3-1) / escaneo'), L('Balloon tracking via digipeaters / auto link', 'Rastreo de globos / enlace automático HF')],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('Inverting Linear Transponders', 'Transpondedores lineales inversores'),
        text: L(
          'Difference-mixer output flips USB↔LSB, reverses passband order, and partially cancels Doppler; keep uplink ERP modest so you do not capture the AGC.',
          'La mezcla por diferencia invierte USB↔LSB, invierte la banda y compensa parcialmente el Doppler; mantén una ERP moderada para no saturar el AGC.',
        ),
      },
      {
        label: L('ATV vs. SSTV Essentials', 'Claves de ATV frente a SSTV'),
        text: L(
          'NTSC uses 525 interlaced lines + vestigial sideband; DVB-T uses QAM/QPSK (3/4 coding = 25% FEC); SSTV uses tone frequency for brightness, VIS for mode, and sequential color.',
          'NTSC usa 525 líneas entrelazadas y VSB; DVB-T usa QAM/QPSK (tasa 3/4 = 25% FEC); SSTV codifica brillo en frecuencia de tono, modo con VIS y color secuencial.',
        ),
      },
      {
        label: L('Logs, Contests & Remote Ops', 'Bitácoras, concursos y operación remota'),
        text: L(
          'ADIF exchanges logs, Cabrillo submits contest logs, 30 m excludes contests, US remote needs no extra indicator, and latency measures control-to-RF delay.',
          'ADIF intercambia registros, Cabrillo envía concursos, 30 m excluye concursos, el remoto en EE. UU. no lleva indicador extra y la latencia mide el retraso control-RF.',
        ),
      },
      {
        label: L('APRS & Weak-Signal VHF', 'APRS y señales débiles en VHF'),
        text: L(
          'APRS uses AX.25 UI frames relayed by digipeaters (WIDE3-1 = 3 hops requested, 1 left); MSK144 = meteor scatter; Q65 = EME (averages cycles).',
          'APRS usa tramas UI AX.25 vía digipeaters (WIDE3-1 = 3 saltos pedidos, 1 restante); MSK144 = dispersión meteórica; Q65 = EME (promedia ciclos).',
        ),
      },
      {
        label: L('HF Digital Nuances', 'Matices digitales en HF'),
        text: L(
          'Direct FSK modulates the VFO; FT8 has a 15 s cycle and narrowest BW; PSK31 uses Varicode; WSPR is non-keyboard; PACTOR IV gives top clear-channel throughput.',
          'FSK directo modula el VFO; FT8 dura 15 s y tiene menor ancho; PSK31 usa Varicode; WSPR no es teclado a teclado; PACTOR IV da el mayor caudal limpio.',
        ),
      },
    ],
    watchOut: L(
      'Don’t confuse ADIF (general logbook exchange) with Cabrillo (contest submission), or direct FSK (modulating the VFO) with AFSK (audio tones into SSB). In APRS, read WIDE3-1 carefully: the first digit (3) is total hops requested and the second digit (1) is hops remaining—not hops already taken! Finally, remember that coding rate 3/4 in digital TV means 1 − 3/4 = 25% forward error correction, not 75%.',
      'No confundas ADIF (intercambio general de bitácoras) con Cabrillo (envío de concursos), ni FSK directo (modula el VFO) con AFSK (tonos de audio en SSB). En APRS, lee bien WIDE3-1: el primer dígito (3) indica saltos solicitados y el segundo (1) saltos restantes, no saltos ya recorridos. Por último, una tasa de codificación 3/4 en TV digital equivale a 25% de corrección de errores, no 75%.',
    ),
    callout: L(
      'From orbiting transponders to 15-second FT8 frames, great Extra operators match the exact mode and etiquette to the channel.',
      'Desde transpondedores orbitales hasta ciclos FT8 de 15 segundos, el buen operador Extra elige el modo y protocolo exactos para cada canal.',
    ),
  },

  /* =========================================================================
   * E3 — RADIO WAVE PROPAGATION
   * ========================================================================= */
  {
    subelementId: 'E3',
    poolId: 'extra',
    minutes: 9,
    overview: L(
      'Extra propagation dives into the electromagnetic physics and exotic skywave paths that turn marginal openings into unforgettable DX: Moonbounce, meteor trails, microwave ducts, auroral scatter, transequatorial and chordal-hop paths, and real-time space weather indices like Bz, K-index, Class X flares, and 304A.',
      'La propagación Extra explora la física electromagnética y las rutas exóticas que transforman aperturas marginales en DX inolvidables: rebote lunar, estelas meteóricas, ductos de microondas, dispersión auroral, propagación transecuatorial y salto cordal, además de índices de clima espacial como Bz, índice K, llamaradas clase X y 304A.',
    ),
    sections: [
      {
        groups: ['E3A'],
        title: L(
          'EM Waves, EME, Meteor Scatter, Microwave Ducting & Aurora',
          'Ondas EM, EME, dispersión meteórica, ductos de microondas y aurora',
        ),
        body: [
          L(
            'An electromagnetic wave consists of mutually perpendicular (right-angle) electric and magnetic fields, and the wave propagates at a right angle to both fields. In circularly polarized waves, those electric and magnetic fields rotate continuously as the wave advances. Whenever a wave enters a medium such as glass, coax dielectric, or the ionosphere, its speed is governed by the medium’s index of refraction. On HF, solar UV ionizes the F region by day and recombination lowers the Maximum Usable Frequency (MUF) after sunset—so to keep a long-distance contact alive as darkness lowers the MUF, switch to a lower frequency HF band.',
            'Una onda electromagnética se compone de campos eléctrico y magnético perpendiculares entre sí (en ángulo recto), y la onda viaja en ángulo recto respecto a ambos campos. En las ondas con polarización circular, esos campos rotan continuamente a medida que la onda avanza. La velocidad de una onda electromagnética en cualquier medio está determinada por su índice de refracción. En HF, al caer la noche desciende la frecuencia máxima utilizable (MUF); para mantener un comunicado a larga distancia cuando la oscuridad baja la MUF, debes cambiar a una banda de HF de menor frecuencia.',
          ),
          L(
            'Specialized VHF/UHF/microwave propagation unlocks paths far beyond the horizon. Earth–Moon–Earth (EME) links stations separated by up to roughly 12,000 miles along Earth’s surface whenever the Moon is visible to both; path loss is lowest when the Moon is at perigee (closest to Earth), and slight lunar wobble creates fluttery, irregular libration fading. Meteor scatter works best across 28 MHz–148 MHz by reflecting off linear ionized trails formed in the E region. Microwave signals ride tropospheric ducts—which often form over large bodies of water—for a typical range of 100 to 300 miles. Finally, severe geomagnetic storms trigger auroral propagation, scattering VHF signals off ionized curtains near the poles; heavy Doppler spread smears speech into a raspy hiss, making CW the best emission mode.',
            'La propagación especializada en VHF/UHF/microondas abre trayectos mucho más allá del horizonte. El rebote lunar (EME) enlaza estaciones separadas hasta aproximadamente 12,000 millas sobre la superficie terrestre siempre que la Luna sea visible para ambas; la pérdida de trayecto es mínima cuando la Luna está en perigeo, y el ligero balanceo lunar produce un desvanecimiento irregular y trémulo llamado desvanecimiento por libración. La dispersión meteórica funciona mejor entre 28 MHz y 148 MHz rebotando en estelas ionizadas lineales en la región E. Los ductos troposféricos de microondas suelen formarse sobre grandes masas de agua con alcances típicos de 100 a 300 millas. Por último, las tormentas geomagnéticas severas generan propagación auroral, donde el ensanchamiento Doppler distorsiona la voz y hace del CW el mejor modo de emisión.',
          ),
        ],
      },
      {
        groups: ['E3B'],
        title: L(
          'Transequatorial, Chordal Hop, O/X Waves, Sporadic-E & Ground Wave',
          'Transecuatorial, salto cordal, ondas O/X, E esporádica y onda terrestre',
        ),
        body: [
          L(
            'When an HF wave enters Earth’s magnetized ionosphere, double refraction splits it into two independently propagating, elliptically polarized components: the ordinary (O) wave and the extraordinary (X) wave. Several exotic HF and VHF mechanisms exploit ionospheric geometry. Transequatorial propagation (TEP) bridges points 2,000 to 3,000 miles apart across paths perpendicular to the geomagnetic equator (with a maximum range around 5,000 miles), peaking in the afternoon or early evening as equatorial ionospheric bubbles build up. Chordal-hop propagation achieves remarkable DX with less loss than standard multi-hop paths because the wave undergoes successive ionospheric refractions without bouncing off the lossy Earth in between. Meanwhile, sporadic-E (dense ionized E-region patches) peaks around the solstices—especially the summer solstice—and occurs most often between sunrise and sunset.',
            'Cuando una onda de HF entra en la ionosfera magnetizada, se divide en dos ondas elípticamente polarizadas que se propagan independientemente: la onda ordinaria y la onda extraordinaria. Varios mecanismos exóticos aprovechan la geometría ionosférica. La propagación transecuatorial (TEP) ocurre entre puntos separados de 2,000 a 3,000 millas sobre una trayectoria perpendicular al ecuador geomagnético (con alcance máximo cercano a 5,000 millas), siendo más probable por la tarde o al anochecer. La propagación por salto cordal produce refracciones ionosféricas sucesivas sin reflexión intermedia en el suelo, logrando menor pérdida que el salto múltiple clásico. Por su parte, la propagación E esporádica es más probable cerca de los solsticios —especialmente el de verano— y entre el amanecer y el atardecer.',
          ),
          L(
            'Geometry and absorption dictate everyday low-band and DX strategy too. Lowering a signal’s transmitted elevation angle stretches the distance covered by each ionospheric skip hop, letting you reach farther with fewer lossy bounces. Long-path propagation (around the back side of Earth along the great circle) occurs most frequently on 40 meters and 20 meters. Down on 160 meters, daytime D-region absorption is so severe that long-distance propagation strongly favors a path entirely in darkness. Finally, ground-wave propagation hugs Earth’s surface using vertical polarization (horizontal waves short out against the ground), and its maximum range steadily decreases as signal frequency increases because ground losses rise rapidly with frequency.',
            'La geometría y la absorción también rigen las bandas bajas y el DX diario. Reducir el ángulo de elevación de la señal transmitida aumenta la distancia cubierta por cada salto ionosférico. La propagación por camino largo (long path) es más frecuente en 40 metros y 20 metros. En 160 metros, la absorción diurna de la región D es tan intensa que el DX a larga distancia requiere preferentemente un trayecto completamente en oscuridad. Por último, la propagación por onda terrestre soporta polarización vertical y su alcance máximo disminuye a medida que aumenta la frecuencia de la señal debido a las mayores pérdidas en el suelo.',
          ),
        ],
        table: {
          title: L('Advanced Propagation Modes Summary', 'Resumen de modos avanzados de propagación'),
          headers: [
            L('Mode', 'Modo'),
            L('Peak Timing / Geometry', 'Horario / Geometría'),
            L('Range & Best Band / Mode', 'Alcance y mejor banda / modo'),
          ],
          rows: [
            [L('EME (Moonbounce)', 'EME (Rebote lunar)'), L('Moon visible to both; perigee = least loss', 'Luna visible para ambos; perigeo = menor pérdida'), L('Up to ~12,000 mi; libration fading', 'Hasta ~12,000 mi; desvanecimiento por libración')],
            [L('Meteor scatter', 'Dispersión meteórica'), L('Linear ionized trails in E region', 'Estelas ionizadas lineales en región E'), L('28–148 MHz (MSK144 bursts)', '28–148 MHz (ráfagas MSK144)')],
            [L('Tropo ducting', 'Ductos troposféricos'), L('Inversions over large bodies of water', 'Inversiones sobre grandes masas de agua'), L('100–300 mi on microwave bands', '100–300 mi en bandas de microondas')],
            [L('Auroral', 'Auroral'), L('Severe geomagnetic storms', 'Tormentas geomagnéticas severas'), L('VHF scatter; CW is best mode', 'Dispersión VHF; CW es el mejor modo')],
            [L('Transequatorial (TEP)', 'Transecuatorial (TEP)'), L('Afternoon/early evening; ⊥ geomagnetic equator', 'Tarde/anochecer; ⊥ al ecuador geomagnético'), L('2,000–3,000 mi typical; ~5,000 mi max', '2,000–3,000 mi típico; ~5,000 mi máx.')],
            [L('Sporadic-E', 'E esporádica'), L('Solstices (esp. summer); sunrise to sunset', 'Solsticios (esp. verano); amanecer a atardecer'), L('10 m, 6 m, 2 m single/multi-hop', '10 m, 6 m, 2 m en uno o varios saltos')],
            [L('Chordal hop / Long path', 'Salto cordal / Camino largo'), L('Ionosphere-only hops (less loss) / 40 m & 20 m', 'Saltos solo en ionosfera (menos pérdida) / 40 m y 20 m'), L('160 m DX: path entirely in darkness', 'DX en 160 m: trayecto en total oscuridad')],
            [L('Ground wave', 'Onda terrestre'), L('Vertical polarization', 'Polarización vertical'), L('Range decreases as frequency rises', 'Alcance disminuye al subir frecuencia')],
          ],
        },
      },
      {
        groups: ['E3C'],
        title: L(
          'Space Weather Indices, Radio Horizon & Propagation Modeling',
          'Índices de clima espacial, horizonte de radio y predicción',
        ),
        body: [
          L(
            'Forecasting HF openings requires reading solar and geomagnetic telemetry. Solar flares unleash bursts of X-rays that over-ionize the D region and cause sudden short-term radio blackouts; flare intensity climbs through classes A, B, C, M, and Class X (the greatest). A sudden broadband rise in HF background noise across a large swath of the spectrum often signals a solar flare or coronal mass ejection (CME) impact. Meanwhile, the 304A parameter measures extreme ultraviolet emissions at 304 angstroms and correlates closely with the solar flux index (SFI), telling you how strongly the F2 layer is ionized.',
            'Pronosticar aperturas en HF exige interpretar la telemetría solar y geomagnética. Las llamaradas solares emiten ráfagas de rayos X que causan apagones de radio a corto plazo; su intensidad máxima corresponde a la Clase X. Un aumento repentino del ruido de fondo en una gran porción del espectro HF indica el impacto de una eyección de masa coronal (CME) o una llamarada solar. Por su parte, el parámetro 304A mide emisiones ultravioletas a 304 angstroms y se correlaciona directamente con el índice de flujo solar.',
          ),
          L(
            'Geomagnetic indices tell you whether Earth’s magnetic shield is calm or stormy. A rising A-index or K-index signals increasing disturbance of the geomagnetic field; on the NOAA storm scale, G5 represents an extreme geomagnetic storm. When A or K climbs, signal paths passing through the auroral oval (high latitudes) suffer heavy absorption. Upstream in the solar wind, Bz measures the north–south strength of the interplanetary magnetic field: when Bz turns southward (negative), it couples with Earth’s northward field and sharply increases the chance that charged solar particles will trigger disturbed conditions. For practical planning, remember that atmospheric refraction extends the VHF/UHF radio horizon roughly 15 percent farther than the geographic horizon; VOACAP software models HF propagation paths; and amateur propagation reporting networks (such as WSPRnet, PSK Reporter, and the Reverse Beacon Network) report real-time digital-mode and CW signals.',
            'Los índices geomagnéticos muestran si el campo magnético terrestre está tranquilo o perturbado. Un índice A o índice K en aumento indica perturbación creciente del campo geomagnético, y en la escala de tormentas geomagnéticas G5 designa una tormenta extrema. Con valores altos de A o K, los trayectos que cruzan el óvalo auroral sufren gran absorción. En el viento solar, Bz representa la intensidad norte–sur del campo magnético interplanetario: una orientación hacia el sur (negativa) aumenta la probabilidad de que partículas solares cargadas provoquen condiciones perturbadas. Además, la refracción atmosférica extiende el horizonte de radio VHF/UHF aproximadamente un 15 por ciento más allá del horizonte geográfico; el software VOACAP modela la propagación en HF; y las redes de reporte de radioaficionados registran señales de modos digitales y CW.',
          ),
        ],
        table: {
          title: L('Space-Weather & Prediction Quick Reference', 'Referencia de clima espacial y predicción'),
          headers: [
            L('Parameter / Tool', 'Parámetro / Herramienta'),
            L('What It Measures / Means', 'Qué mide o significa'),
          ],
          rows: [
            [L('Solar flares · Class X', 'Llamaradas solares · Clase X'), L('Cause short-term blackouts; Class X = greatest intensity', 'Causan apagones breves; Clase X = mayor intensidad')],
            [L('A-index / K-index / G5', 'Índice A / Índice K / G5'), L('Rising A/K = geomagnetic disturbance (auroral absorption); G5 = extreme storm', 'A/K altos = perturbación geomagnética (absorción auroral); G5 = tormenta extrema')],
            [L('Bz (IMF north–south)', 'Bz (campo interplanetario N–S)'), L('Southward Bz increases solar particle storms', 'Bz hacia el sur aumenta tormentas de partículas')],
            [L('304A parameter', 'Parámetro 304A'), L('UV at 304 Å, correlated to solar flux index (SFI)', 'UV a 304 Å, correlacionado con índice de flujo solar')],
            [L('VHF/UHF radio horizon', 'Horizonte de radio VHF/UHF'), L('≈ 15% farther than geographic horizon', '≈ 15% más lejos que el horizonte geográfico')],
            [L('VOACAP / Reporting networks', 'VOACAP / Redes de reporte'), L('Models HF propagation / report digital-mode & CW signals', 'Modela propagación HF / reportan modos digitales y CW')],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('EME & Scatter Numbers', 'Cifras de EME y dispersión'),
        text: L(
          'EME max Earth span ≈ 12,000 mi (lowest loss at perigee); meteor scatter 28–148 MHz in E region; tropo ducts 100–300 mi over water; aurora best on CW.',
          'Separación máx. EME ≈ 12,000 mi (menor pérdida en perigeo); meteoros 28–148 MHz en región E; ductos 100–300 mi sobre agua; aurora mejor en CW.',
        ),
      },
      {
        label: L('TEP & Chordal Hop', 'TEP y salto cordal'),
        text: L(
          'TEP spans 2,000–3,000 mi perpendicular to the geomagnetic equator (5,000 mi max) in afternoon/evening; chordal hop refracts ionospherically without ground bounces for less loss.',
          'TEP enlaza 2,000–3,000 mi perpendicular al ecuador geomagnético (máx. 5,000 mi) por tarde/anochecer; el salto cordal evita rebotes en tierra y reduce pérdidas.',
        ),
      },
      {
        label: L('O/X Waves & Ground Wave', 'Ondas O/X y onda terrestre'),
        text: L(
          'Ionosphere splits signals into elliptically polarized ordinary and extraordinary waves; ground wave uses vertical polarization and shrinks in range as frequency increases.',
          'La ionosfera divide las señales en ondas ordinaria y extraordinaria polarizadas elípticamente; la onda terrestre es vertical y acorta su alcance al subir la frecuencia.',
        ),
      },
      {
        label: L('Space Weather Red Flags', 'Alertas de clima espacial'),
        text: L(
          'Class X = strongest flare; G5 = extreme geomagnetic storm; southward Bz couples solar wind into Earth’s field; rising A/K increases auroral-oval absorption.',
          'Clase X = llamarada máxima; G5 = tormenta geomagnética extrema; Bz al sur acopla el viento solar; A/K altos aumentan la absorción en el óvalo auroral.',
        ),
      },
    ],
    watchOut: L(
      'Don’t mix up geomagnetic direction and solar parameters: southward Bz (not northward!) causes geomagnetic storms, while 304A measures UV emissions correlated to the Solar Flux Index (good for high-band F2 ionization!). Also separate TEP’s typical path distance (2,000–3,000 miles perpendicular to the geomagnetic equator) from its maximum range (5,000 miles), and remember that ground-wave range decreases—not increases—as frequency goes up.',
      'No inviertas la polaridad geomagnética ni los parámetros solares: es Bz hacia el sur (¡no hacia el norte!) el que desata tormentas, mientras que 304A mide radiación UV correlacionada con el flujo solar. Separa también la separación típica de TEP (2,000–3,000 millas perpendicular al ecuador geomagnético) de su alcance máximo (5,000 millas), y recuerda que el alcance de la onda terrestre disminuye al aumentar la frecuencia.',
    ),
    callout: L(
      'Read the Sun, watch Bz turn south, lower your takeoff angle, and ride the invisible highways from EME to chordal hop.',
      'Lee el Sol, vigila si Bz apunta al sur, baja tu ángulo de disparo y navega las autopistas invisibles desde EME hasta el salto cordal.',
    ),
  },

  /* =========================================================================
   * E4 — AMATEUR PRACTICES
   * ========================================================================= */
  {
    subelementId: 'E4',
    poolId: 'extra',
    minutes: 13,
    overview: L(
      'Amateur Extra practices turn your shack into an RF engineering lab. You will learn how spectrum analyzers, oscilloscopes, antenna analyzers, and two-port VNAs measure circuits accurately, how receiver noise floor, dynamic range, IP3, and link budgets govern weak-signal performance, and how to conquer RFI and lightning with DSP and single-point grounding.',
      'Las prácticas de clase Extra convierten tu cuarto de radio en un laboratorio de RF. Aprenderás a usar analizadores de espectro, osciloscopios, analizadores de antenas y VNA de dos puertos, a evaluar piso de ruido, rango dinámico, IP3 y presupuestos de enlace en receptores, y a vencer el ruido y las descargas eléctricas con DSP y puesta a tierra en punto único.',
    ),
    sections: [
      {
        groups: ['E4A'],
        title: L(
          'Oscilloscopes, Spectrum Analyzers, Prescalers & Antenna Analyzers',
          'Osciloscopios, analizadores de espectro, preescaladores y analizadores de antenas',
        ),
        body: [
          L(
            'Choosing the right instrument starts with knowing what each axis shows and where its limits lie. A spectrum analyzer plots signal amplitude on the vertical axis against frequency on the horizontal axis, making it the go-to tool for inspecting spurious emissions and intermodulation distortion (IMD) products from an SSB transmitter. On a digital oscilloscope, the highest signal frequency you can display accurately is limited by the sampling rate of its analog-to-digital converter (ADC); undersampling causes aliasing, where a false, jittery low-frequency version of the waveform appears on screen.',
            'Elegir el instrumento correcto empieza por conocer sus ejes y límites. Un analizador de espectro grafica amplitud de señal en el eje vertical frente a frecuencia en el horizontal, lo que lo convierte en la herramienta ideal para observar espurias y productos de distorsión por intermodulación (IMD) de un transmisor SSB. En un osciloscopio digital, la frecuencia máxima mostrable con precisión está limitada por la tasa de muestreo de su conversor analógico-digital (ADC); muestrear por debajo del límite causa aliasing, mostrando una versión falsa y temblorosa de baja frecuencia de la onda.',
          ),
          L(
            'Good probe and triggering technique prevents phantom errors. Always minimize the length of an oscilloscope probe’s ground connection to avoid ground-lead inductance ringing. To compensate a 10× oscilloscope probe, display a square wave and adjust the probe trimmer until the horizontal flat tops are as nearly flat as possible. When measuring output ripple on a linear AC power supply, select Line trigger mode to lock the sweep to the AC mains frequency. For frequency counters, a prescaler divides down high RF frequencies into the counter’s operating range. Finally, SWR can be measured with a directional wattmeter, a vector network analyzer (VNA), or an antenna analyzer; compared to an SWR bridge, an antenna analyzer computes SWR and complex impedance automatically, and also measures coax velocity factor, cable length, and the resonant frequency of tuned circuits.',
            'Una buena técnica de sonda y disparo evita errores fantasma. Minimiza siempre la longitud de la conexión de tierra de la sonda del osciloscopio para reducir su inductancia parásita. Para compensar una sonda, muestra una onda cuadrada y ajústala hasta que las partes horizontales queden lo más planas posible. Al medir el rizado de una fuente lineal, usa el modo de disparo Line para sincronizar con la red eléctrica. En frecuencímetros, un preescalador divide la frecuencia de entrada al rango operativo del contador. La ROE (SWR) puede medirse con vatímetro direccional, VNA o analizador de antenas; frente a un puente de ROE, el analizador calcula ROE e impedancia automáticamente, además de medir factor de velocidad, longitud de cable y frecuencia de resonancia de circuitos sintonizados.',
          ),
        ],
      },
      {
        groups: ['E4B'],
        title: L(
          'Measurement Accuracy, S-Parameters, VNAs & Two-Tone IMD Tests',
          'Precisión de medición, parámetros S, VNA y pruebas IMD de dos tonos',
        ),
        body: [
          L(
            'Every measurement is only as trustworthy as its reference and calibration. A frequency counter’s accuracy depends most strongly on its internal time base accuracy. For an analog voltmeter rated in ohms per volt (Ω/V), multiplying the full-scale voltage setting by the ohms-per-volt rating gives the meter’s input impedance (a 20,000 Ω/V meter on the 10 V scale presents 200 kΩ). When measuring RF power into a load with a directional wattmeter, true power absorbed by the load equals forward power minus reflected power: 100 W forward minus 25 W reflected means 75 W is absorbed. To find the Q of a series-tuned circuit on the bench, measure the half-power bandwidth of its frequency response (Q = f_r / BW). To measure SSB transmitter intermodulation distortion, modulate with two non-harmonically related audio-frequency (AF) tones and view the resulting RF sideband products on a spectrum analyzer.',
            'Toda medición es tan confiable como su referencia y calibración. La precisión de un frecuencímetro depende ante todo de la exactitud de su base de tiempo. En un voltímetro especificado en ohmios por voltio (Ω/V), el producto de la lectura a fondo de escala por su especificación en ohmios por voltio da la impedancia de entrada del instrumento. Con un vatímetro direccional, la potencia realmente absorbida por la carga es la potencia directa menos la reflejada: 100 W directos menos 25 W reflejados equivalen a 75 W absorbidos. El factor Q de un circuito sintonizado serie se determina a partir del ancho de banda de su respuesta en frecuencia. Para medir la IMD de un transmisor SSB, se modula con dos tonos de audio no relacionados armónicamente y se observa la salida RF en un analizador de espectro.',
          ),
          L(
            'Vector network analyzers (VNAs) have become affordable bench powerhouses that measure input impedance, output impedance, reflection coefficient, and—on a two-port VNA—complete filter frequency response. Before sweeping, you calibrate an RF VNA at the reference plane using three standard SOL test loads: short circuit, open circuit, and 50 ohms. VNAs report results as scattering parameters (S-parameters), where the two subscripts identify the port or ports at which measurements are made (output port first, input port second). Thus S11 measures reflection back at port 1—the input port return loss or reflection coefficient, directly equivalent to VSWR—while S21 measures transmission from port 1 to port 2, equivalent to forward gain (or filter insertion loss).',
            'Los analizadores vectoriales de redes (VNA) miden impedancia de entrada, impedancia de salida, coeficiente de reflexión y —en un VNA de dos puertos— la respuesta en frecuencia de filtros. Antes de medir, un VNA de RF se calibra con tres cargas estándar: cortocircuito, circuito abierto y 50 ohmios. Los resultados se expresan mediante parámetros S, cuyos subíndices indican el puerto o puertos donde se efectúan las mediciones. Así, S11 representa la pérdida de retorno o coeficiente de reflexión en el puerto de entrada (equivalente a la VSWR), mientras que S21 equivale a la ganancia directa (o atenuación de inserción) del puerto 1 al puerto 2.',
          ),
        ],
        table: {
          title: L('VNA S-Parameters & Bench Measurement Reference', 'Parámetros S de VNA y mediciones de banco'),
          headers: [
            L('Measurement / Term', 'Medición / Término'),
            L('Rule or Definition', 'Regla o definición'),
          ],
          rows: [
            [L('S11 (1-port reflection)', 'S11 (reflexión puerto 1)'), L('Input return loss / reflection coefficient (≡ VSWR)', 'Pérdida de retorno / coeficiente de reflexión (≡ VSWR)')],
            [L('S21 (2-port transmission)', 'S21 (transmisión 2 puertos)'), L('Forward gain / filter frequency response', 'Ganancia directa / respuesta en frecuencia de filtro')],
            [L('VNA SOL calibration loads', 'Cargas de calibración VNA'), L('Short circuit, open circuit, and 50 Ω', 'Cortocircuito, circuito abierto y 50 Ω')],
            [L('Load power (directional)', 'Potencia en carga (direccional)'), L('P_load = P_fwd − P_ref (100 W − 25 W = 75 W)', 'P_carga = P_dir − P_ref (100 W − 25 W = 75 W)')],
            [L('SSB IMD test', 'Prueba IMD en SSB'), L('Two non-harmonically related AF tones + spectrum analyzer', 'Dos tonos AF no armónicos + analizador de espectro')],
            [L('Voltmeter Ω/V rating', 'Especificación Ω/V'), L('Input impedance = full-scale voltage × Ω/V', 'Impedancia de entrada = fondo de escala × Ω/V')],
          ],
        },
      },
      {
        groups: ['E4C'],
        title: L(
          'Receiver Sensitivity, Noise Figure, Phase Noise & Selectivity',
          'Sensibilidad de receptores, figura de ruido, ruido de fase y selectividad',
        ),
        body: [
          L(
            'Thermal agitation inside every resistor sets a universal physical floor: −174 dBm represents the theoretical thermal noise power in a 1 Hz bandwidth at the input of a perfect receiver at room temperature. Real receivers add internal noise quantified by noise figure (NF)—the ratio in dB of noise generated by the receiver to that theoretical minimum. Total noise scales directly with bandwidth: ΔNoise = 10 log₁₀(BW₂ / BW₁). Widening a receiver from 50 Hz to 1,000 Hz increases bandwidth 20-fold, raising the noise floor by 10 log₁₀(20) ≈ 13 dB. That is why selectable receiver bandwidths matter: matching receive bandwidth to modulation bandwidth maximizes signal-to-noise ratio (SNR) and trims adjacent interference. The weakest signal detectable above the noise floor is the receiver’s MDS (minimum discernible signal). On lower HF bands (160 m–40 m), external atmospheric noise is so strong that switching in front-end attenuation cuts receiver overload with little or no SNR penalty because atmospheric noise still exceeds internal receiver noise.',
            'La agitación térmica fija un límite físico universal: −174 dBm representa el ruido térmico teórico en un ancho de banda de 1 Hz a la entrada de un receptor perfecto a temperatura ambiente. Los receptores reales agregan ruido interno medido por la figura de ruido (NF), relación en dB entre el ruido generado por el receptor y el mínimo teórico. El ruido escala con el ancho de banda: ampliar el filtro de 50 Hz a 1,000 Hz (factor 20) eleva el piso de ruido en 10 log₁₀(20) ≈ 13 dB. Por ello, disponer de anchos de banda seleccionables permite igualar el ancho al de la modulación, maximizando la relación señal-ruido y minimizando interferencias. El parámetro MDS significa señal mínima discernible. En las bandas bajas de HF, la atenuación de entrada reduce la sobrecarga casi sin afectar la relación señal-ruido porque el ruido atmosférico sigue superando al ruido interno del receptor.',
          ),
          L(
            'Strong-signal architecture determines whether a receiver survives crowded contest bands. Selecting a high intermediate frequency (IF) in a superheterodyne moves image frequencies far away, making it easier for front-end circuitry to eliminate image responses; adding a front-end filter or preselector blocks strong out-of-band signals. Immediately after the first mixer, a narrow-band roofing filter boosts blocking dynamic range by attenuating strong nearby signals before later IF stages saturate, while the IF Shift control slides the passband to reject adjacent-frequency QRM. Watch out for oscillator purity: local oscillator (or SDR master clock) phase noise mixes with strong adjacent signals to dump noise right on top of weak desired signals—a mechanism called reciprocal mixing. Direct-sampling SDR receivers overload abruptly whenever input peaks exceed the analog-to-digital converter’s reference voltage. Finally, in FM receivers, the capture effect causes a stronger signal on the same frequency to suppress a weaker one completely.',
            'La arquitectura ante señales fuertes define si un receptor sobrevive en bandas congestionadas. Elegir una frecuencia intermedia (IF) alta en un superheterodino facilita que la etapa frontal elimine respuestas imagen, mientras que un filtro frontal o preselector rechaza señales intensas fuera de banda. Un filtro roofing de banda estrecha mejora el rango dinámico de bloqueo al atenuar señales cercanas fuertes, y el control IF Shift reduce interferencias de estaciones adyacentes. El ruido de fase del oscilador local (o del reloj maestro de un SDR) se mezcla con señales cercanas intensas creando interferencia sobre la señal deseada: este fenómeno se llama mezcla recíproca. Un receptor SDR se sobrecarga cuando las señales de entrada superan el voltaje de referencia de su ADC. En receptores FM, el efecto captura hace que una señal más fuerte suprima a otra más débil en la misma frecuencia.',
          ),
        ],
      },
      {
        groups: ['E4D'],
        title: L(
          'Dynamic Range, Intermodulation (IMD), IP3 & Link Budgets',
          'Rango dinámico, intermodulación (IMD), IP3 y presupuestos de enlace',
        ),
        body: [
          L(
            'Two key specifications describe a receiver’s strong-signal toughness. Blocking dynamic range (BDR) is the difference in dB between the noise floor and the level of an incoming signal that causes 1 dB of gain compression. Desensitization is the reduction in receiver sensitivity caused by a strong nearby signal—best fought by inserting attenuation before the first RF stage (and adding a preselector to reject out-of-band signals). Poor dynamic range produces spurious signals from cross-modulation and desensitization. Whenever two or more strong signals hit nonlinear circuits or devices, they generate intermodulation distortion (IMD). Inside a receiver, odd-order IMD products (such as 2f₁ − f₂ and 2f₂ − f₁) are especially troublesome because odd-order products of two in-band signals are very likely to land back inside the band. A third-order intercept point (IP3) of +40 dBm means a theoretical pair of +40 dBm input tones would generate a 3rd-order IMD product equal in output amplitude to either fundamental tone. At multi-repeater mountain sites, closely spaced repeaters create IMD when one transmitter’s RF enters and mixes inside the other’s final amplifier—solved by installing a properly terminated circulator (isolator) at the repeater transmitter output.',
            'Dos parámetros esenciales definen la resistencia ante señales intensas. El rango dinámico de bloqueo es la diferencia en dB entre el piso de ruido y el nivel de una señal entrante que causa 1 dB de compresión de ganancia. La desensibilización es la reducción de sensibilidad debida a una señal cercana fuerte y se combate insertando atenuación antes de la primera etapa de RF (junto con un preselector para rechazar señales fuera de banda). Un rango dinámico deficiente produce señales espurias por modulación cruzada y desensibilización. La intermodulación (IMD) surge en circuitos o dispositivos no lineales; los productos de orden impar preocupan especialmente porque, si provienen de dos señales dentro de la banda, suelen caer nuevamente dentro de la misma banda. Un punto de intercepción de tercer orden (IP3) de 40 dBm significa que teóricamente dos señales de entrada de 40 dBm generarían un producto de tercer orden de igual amplitud de salida que cada señal original. Entre dos repetidores cercanos, sus señales se mezclan en el amplificador final de uno o ambos transmisores, lo que se mitiga con un circulador debidamente terminado a la salida del transmisor.',
          ),
          L(
            'Link budgets turn decibels into simple addition and subtraction to verify whether a VHF/microwave link will close. Convert power to dBm (0 dBm = 1 mW = 10⁻³ W, so 10 W = +40 dBm, and an MDS of −100 dBm equals 10⁻¹⁰ mW = 0.1 picowatts). Add transmitter power and antenna gains, then subtract cable and path losses to find received signal level: e.g., +40 dBm TX + 6 dBi TX gain + 3 dBi RX gain − 100 dB path loss = −51 dBm. Link margin is how many decibels of safety you have above the minimum usable signal (MDS + required SNR): with +40 dBm TX, +10 dBi system antenna gain, −3 dB cable loss, and −136 dB path loss, received power is −89 dBm; if MDS is −103 dBm and 6 dB SNR is required, you need −97 dBm, leaving a healthy +8 dB link margin.',
            'Los presupuestos de enlace convierten los decibelios en sumas y restas directas para comprobar si un enlace cerrará. Recuerda que 0 dBm = 1 mW, de modo que 10 W = +40 dBm y una MDS de −100 dBm equivale a 0.1 picovatios. El nivel de señal recibida se calcula sumando potencia de transmisión y ganancias de antena, y restando pérdidas de cable y trayecto: por ejemplo, +40 dBm + 6 dBi + 3 dBi − 100 dB = −51 dBm. El margen de enlace es el exceso en dB sobre el mínimo usable (MDS + SNR requerida): con +40 dBm de potencia, +10 dBi de ganancia de sistema, −3 dB de pérdida de cable y −136 dB de pérdida de trayecto, recibes −89 dBm; si la MDS es −103 dBm y requieres 6 dB de SNR, necesitas −97 dBm, lo que arroja un margen de enlace de +8 dB.',
          ),
        ],
        table: {
          title: L('Receiver Performance & Link Budget Metrics', 'Métricas de rendimiento de receptores y enlace'),
          headers: [
            L('Metric', 'Métrica'),
            L('Definition / Formula', 'Definición / Fórmula'),
            L('Exam Benchmark', 'Referencia de examen'),
          ],
          rows: [
            [L('Thermal noise floor', 'Piso térmico'), L('kTB at 290 K in 1 Hz BW', 'kTB a 290 K en 1 Hz'), L('−174 dBm/Hz; 50→1000 Hz = +13 dB', '−174 dBm/Hz; 50→1000 Hz = +13 dB')],
            [L('Noise figure (NF)', 'Figura de ruido'), L('dB ratio of RX noise to theoretical min', 'Relación dB ruido RX / mínimo teórico'), L('Lower NF = better VHF/UHF sensitivity', 'Menor NF = mejor sensibilidad VHF/UHF')],
            [L('MDS (dBm → W)', 'MDS (dBm → W)'), L('Minimum discernible signal', 'Señal mínima discernible'), L('−100 dBm = 0.1 picowatts', '−100 dBm = 0.1 picovatios')],
            [L('Blocking DR (BDR)', 'Rango dinámico bloqueo'), L('1 dB compression level − noise floor', 'Nivel compresión 1 dB − piso ruido'), L('Improved by narrow roofing filter', 'Mejora con filtro roofing estrecho')],
            [L('IP3 & Reciprocal mix', 'IP3 y mezcla recíproca'), L('3rd-order IMD intercept / LO phase noise', 'Intercepción IMD 3.er orden / ruido fase LO'), L('Odd-order IMD lands in-band', 'IMD de orden impar cae en banda')],
            [L('Link margin', 'Margen de enlace'), L('P_TX + G − L_cable − L_path − (MDS + SNR)', 'P_TX + G − L_cable − L_tray − (MDS + SNR)'), L('40+10−3−136 − (−103+6) = +8 dB', '40+10−3−136 − (−103+6) = +8 dB')],
          ],
        },
      },
      {
        groups: ['E4E'],
        title: L(
          'DSP Noise Mitigation, RFI Diagnosis, Common-Mode & Grounding',
          'Mitigación de ruido DSP, diagnóstico de RFI, modo común y puesta a tierra',
        ),
        body: [
          L(
            'Modern receivers pack DSP tools, each with a specific strength and pitfall. Digital noise reduction (DNR) can calm broadband white noise, ignition noise, and power-line noise alike. A noise blanker (NB) excels at chopping out sharp impulse noise (like spark plugs or electric fences), but because it rapidly gates the IF signal path, strong nearby signals may become distorted and appear to cause spurious emissions. An automatic notch filter (ANF) hunts down steady heterodyne carriers on SSB—yet if you leave ANF switched on during CW reception, it can erase the desired CW signal right alongside the interfering carrier!',
            'Los receptores modernos integran herramientas DSP con virtudes y riesgos específicos. La reducción digital de ruido (DNR) puede atenuar ruido blanco de banda ancha, ruido de encendido y ruido de líneas eléctricas. Un supresor de ruido (noise blanker) elimina eficazmente ruido impulsivo, pero puede distorsionar señales intensas y hacer que parezcan emisiones espurias. Un filtro notch automático (ANF) elimina portadoras interferentes en fonía, pero al recibir CW puede suprimir la propia señal de CW junto con la portadora interferente.',
          ),
          L(
            'Tracking down external RFI gets much faster once you recognize each source’s signature. Switch-mode power supplies (SMPS) generate a picket fence of carriers spaced at regular intervals across a wide frequency range. Computer network equipment often produces unstable modulated or unmodulated signals at specific frequencies. Intermittent loud roaring or buzzing AC line noise can come from arcing contacts in a thermostatically controlled device, a defective doorbell or doorbell transformer, or a malfunctioning illuminated advertising display. Local AM broadcast stations mixing into unexpected MF/HF spurs usually point to nearby corroded metal connections acting like rectifying diodes (“rusty-bolt effect”) that mix and reradiate the broadcast signals. Fix conducted automotive charging-system noise with ferrite chokes on the charging leads, and tame line-driven AC motors with a brute-force AC-line filter in series with the motor’s power leads.',
            'Localizar interferencias externas es mucho más rápido cuando reconoces la firma de cada fuente. Las fuentes conmutadas (SMPS) producen una serie de portadoras a intervalos regulares en un amplio rango de frecuencias. Los equipos de red informática suelen generar señales inestables, moduladas o no, en frecuencias concretas. Un zumbido o rugido intermitente de línea eléctrica puede provenir de contactos con arco en un dispositivo termostático, un timbre o transformador defectuoso, o un letrero luminoso averiado. Cuando emisoras locales de AM se combinan generando espurias en MF o HF, la causa suelen ser conexiones metálicas corroídas cercanas que mezclan y rerradian las señales. El ruido conducido del sistema de carga automotriz se suprime con choques de ferrita en sus cables, y la RFI de un motor de CA de línea se controla con un filtro de línea CA de fuerza bruta en serie con sus cables de alimentación.',
          ),
          L(
            'Finally, manage cables and lightning at the station entrance. Common-mode current flows equally in the same direction on all conductors of an unshielded multiconductor cable—and common-mode currents flowing on the shield and conductors of a shielded cable turn that cable into an unwanted transmitting or receiving antenna. For lightning protection, bond every coax arrestor, rotator arrestor, and the station AC surge protector directly onto a single point ground panel. Why? The single point ground panel ensures all lightning protectors activate at the same time so destructive voltage differences cannot develop across your interconnected gear.',
            'Por último, controla cables y rayos en la entrada de la estación. La corriente de modo común circula por igual en todos los conductores de un cable multiconductor sin blindaje, y cuando circula por el blindaje y conductores de un cable apantallado hace que irradie o capte interferencias. Para protección contra rayos, instala todos los descargadores y el protector contra sobretensiones de CA directamente sobre un panel de tierra de punto único: su propósito es garantizar que todos los protectores contra rayos se activen al mismo tiempo, evitando diferencias de potencial destructivas entre equipos.',
          ),
        ],
        table: {
          title: L('Noise Signatures & Remediation Quick Guide', 'Guía rápida de firmas de ruido y soluciones'),
          headers: [
            L('Symptom / Source', 'Síntoma / Fuente'),
            L('Cause or Fix', 'Causa o solución'),
          ],
          rows: [
            [L('Carriers at regular intervals', 'Portadoras a intervalos regulares'), L('Switch-mode power supply (SMPS)', 'Fuente conmutada (SMPS)')],
            [L('Unstable signals at specific freqs', 'Señales inestables en frecuencias fijas'), L('Computer network equipment', 'Equipos de red informática')],
            [L('Local AM stations mixing on HF', 'Emisoras AM mezclándose en HF'), L('Corroded metal connections reradiating', 'Conexiones metálicas corroídas rerradiando')],
            [L('Auto charging / AC motor RFI', 'RFI carga automotriz / motor CA'), L('Ferrite chokes / brute-force AC-line filter', 'Choques de ferrita / filtro de línea CA')],
            [L('ANF on CW / NB on strong signals', 'ANF en CW / NB con señales fuertes'), L('Removes CW signal / distorts strong signals', 'Suprime la señal CW / distorsiona señales fuertes')],
            [L('Single point ground panel', 'Panel de tierra de punto único'), L('Mount AC surge protector here; all arrestors fire together', 'Montar aquí el supresor CA; todos activan a la vez')],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('Scope & Spectrum Basics', 'Claves de osciloscopio y espectro'),
        text: L(
          'Spectrum analyzer = amplitude vs. frequency (measures SSB IMD); digital scope limit = ADC sampling rate (aliasing); short probe ground; square-wave compensation; Line trigger for ripple.',
          'Analizador de espectro = amplitud vs. frecuencia (mide IMD SSB); límite de osciloscopio digital = tasa ADC (aliasing); tierra corta; compensación con onda cuadrada; disparo Line para rizado.',
        ),
      },
      {
        label: L('VNA & S-Parameters', 'VNA y parámetros S'),
        text: L(
          'Calibrate with Short, Open, and 50 Ω; S11 = input reflection / return loss (VSWR); S21 = forward gain / filter response; load power = forward − reflected.',
          'Calibra con corto, abierto y 50 Ω; S11 = reflexión de entrada / pérdida de retorno (VSWR); S21 = ganancia directa / respuesta de filtro; potencia en carga = directa − reflejada.',
        ),
      },
      {
        label: L('Noise Floor & Reciprocal Mixing', 'Piso de ruido y mezcla recíproca'),
        text: L(
          'Thermal floor = −174 dBm/Hz (50→1000 Hz adds 13 dB); LO/clock phase noise × strong adjacent signal = reciprocal mixing; SDR overloads above ADC reference voltage.',
          'Piso térmico = −174 dBm/Hz (50→1000 Hz suma 13 dB); ruido de fase × señal cercana = mezcla recíproca; un SDR sobrecarga al superar el voltaje de referencia del ADC.',
        ),
      },
      {
        label: L('IMD, Circulators & Link Margin', 'IMD, circuladores y margen de enlace'),
        text: L(
          'Odd-order IMD lands in-band; use a terminated circulator for co-located repeaters; link margin = P_RX − (MDS + SNR_req), with −100 dBm = 0.1 pW.',
          'La IMD de orden impar cae en banda; usa un circulador terminado entre repetidores cercanos; margen = P_RX − (MDS + SNR_req), con −100 dBm = 0.1 pW.',
        ),
      },
      {
        label: L('RFI & Single-Point Ground', 'RFI y tierra de punto único'),
        text: L(
          'SMPS = regular carrier comb; common-mode currents make shielded cables radiate; mount the AC surge protector on the single point ground panel so all arrestors fire simultaneously.',
          'SMPS = peine regular de portadoras; las corrientes de modo común hacen radiar cables blindados; monta el supresor CA en el panel de tierra único para disparo simultáneo.',
        ),
      },
    ],
    watchOut: L(
      'Watch these subtle E4 distinctions: (1) S11 is reflection (VSWR) while S21 is forward gain—read the subscripts as “to port 2 from port 1”; (2) in link margin math, do not forget to ADD the required SNR to MDS before subtracting from received signal power (e.g., −89 − (−103 + 6) = +8 dB, not +14 dB!); and (3) a noise blanker removes impulse noise (not white noise), while an automatic notch filter can accidentally wipe out a CW signal.',
      'Atento a estas distinciones de E4: (1) S11 es reflexión (VSWR) y S21 es ganancia directa —lee los subíndices como “al puerto 2 desde el puerto 1”—; (2) al calcular el margen de enlace, recuerda SUMAR la SNR requerida a la MDS antes de restar de la señal recibida (−89 − (−103 + 6) = +8 dB, no +14 dB); y (3) un noise blanker elimina ruido impulsivo, mientras que un filtro notch automático puede borrar una señal CW.',
    ),
    callout: L(
      'Measure with calibrated tools, budget every decibel from noise floor to IP3, and bond every surge protector to one ground panel.',
      'Mide con instrumentos calibrados, calcula cada decibelio desde el piso de ruido hasta el IP3 y une cada protector a un solo panel de tierra.',
    ),
  },

  /* =========================================================================
   * E5 — ELECTRICAL PRINCIPLES
   * ========================================================================= */
  {
    subelementId: 'E5',
    poolId: 'extra',
    minutes: 12,
    overview: L(
      'E5 is the mathematical heart of RF circuit design: series and parallel RLC resonance, quality factor Q and half-power bandwidth, RC/RL time constants, phase angles, admittance and susceptance, rectangular and polar complex impedance (with Figure E5-1!), and real-world RF parasitics like skin effect and self-resonance.',
      'E5 es el corazón matemático del diseño de circuitos de RF: resonancia RLC en serie y paralelo, factor de calidad Q y ancho de banda de media potencia, constantes de tiempo RC/RL, ángulos de fase, admitancia y susceptancia, impedancia compleja rectangular y polar (¡con la Figura E5-1!) y efectos parásitos de RF como efecto pelicular y autorresonancia.',
    ),
    sections: [
      {
        groups: ['E5A'],
        title: L(
          'Series & Parallel RLC Resonance, Q Factor & Bandwidth',
          'Resonancia RLC en serie y paralelo, factor Q y ancho de banda',
        ),
        body: [
          L(
            'Resonance occurs when inductive reactance equals capacitive reactance (X_L = X_C), yielding the universal resonant frequency formula f_r = 1 / (2π√(LC)). Plug in two classic exam values to verify: with L = 50 µH and C = 40 pF, f_r ≈ 3.56 MHz; cut C by a factor of 4 to 10 pF (keeping L = 50 µH), and √4 = 2 doubles f_r to 7.12 MHz! Notice that the resistance R does not set f_r in these calculations. At resonance, reactances cancel so voltage and current are in phase, and the magnitude of the impedance of EITHER a series RLC circuit or a parallel RLC circuit is approximately equal to the circuit resistance (minimum total Z for series; maximum total Z for parallel).',
            'La resonancia ocurre cuando la reactancia inductiva iguala a la capacitiva (X_L = X_C), dando la fórmula universal f_r = 1 / (2π√(LC)). Compruébalo con dos valores clásicos del examen: con L = 50 µH y C = 40 pF se obtiene f_r ≈ 3.56 MHz; al reducir C cuatro veces a 10 pF con el mismo L = 50 µH, √4 = 2 duplica la frecuencia a 7.12 MHz (observa que R no fija f_r). En resonancia, las reactancias se cancelan, el voltaje y la corriente quedan en fase y la magnitud de la impedancia tanto en un circuito RLC serie como en uno paralelo es aproximadamente igual a la resistencia del circuito (impedancia mínima en serie y máxima en paralelo).',
          ),
          L(
            'Inside a resonant circuit, energy sloshes dramatically between magnetic and electric fields. In a series RLC circuit at resonance, current peaks and the voltage across each reactance can be Q times higher than the voltage applied to the entire circuit—increasing Q increases those internal voltages. In a parallel LC/RLC circuit at resonance, the line current drawn at the input hits a minimum, while the circulating tank current flowing internally between L and C hits a maximum. Quality factor Q compares stored energy to loss: for a parallel RLC circuit, Q = R / X (resistance divided by either X_L or X_C, whereas series Q = X / R). Higher Q sharpens selectivity and narrows half-power (−3 dB) bandwidth according to BW = f_r / Q—so raising Q in an impedance-matching network decreases matching bandwidth. Check the math: at 7.1 MHz with Q = 150, BW = 7100 / 150 ≈ 47.3 kHz; at 3.7 MHz with Q = 118, BW = 3700 / 118 ≈ 31.4 kHz.',
            'En un circuito resonante la energía oscila intensamente entre los campos magnético y eléctrico. En un circuito RLC serie en resonancia, los voltajes sobre las reactancias pueden superar ampliamente el voltaje aplicado al conjunto, y aumentar Q incrementa esos voltajes internos. En un circuito RLC paralelo en resonancia, la corriente de entrada es mínima mientras la corriente circulante interna entre L y C alcanza su máximo. Para un circuito RLC paralelo, Q se calcula dividiendo la resistencia entre la reactancia inductiva o capacitiva (Q = R / X, inverso al caso serie Q = X / R). Mayor Q estrecha el ancho de banda de media potencia según BW = f_r / Q, por lo que elevar Q en una red de adaptación reduce su ancho de banda. Ejemplos exactos: a 7.1 MHz con Q = 150, BW = 7100 / 150 ≈ 47.3 kHz; a 3.7 MHz con Q = 118, BW = 3700 / 118 ≈ 31.4 kHz.',
          ),
        ],
        table: {
          title: L('Series vs. Parallel RLC Resonance at a Glance', 'Resonancia RLC serie frente a paralelo'),
          headers: [
            L('Property at Resonance', 'Propiedad en resonancia'),
            L('Series RLC', 'RLC en serie'),
            L('Parallel RLC', 'RLC en paralelo'),
          ],
          rows: [
            [L('Resonant frequency f_r', 'Frecuencia resonante f_r'), L('1 / (2π√(LC))', '1 / (2π√(LC))'), L('1 / (2π√(LC))', '1 / (2π√(LC))')],
            [L('Impedance magnitude |Z|', 'Magnitud de impedancia |Z|'), L('Minimum (≈ R)', 'Mínima (≈ R)'), L('Maximum (≈ R)', 'Máxima (≈ R)')],
            [L('Input current / Internal', 'Corriente entrada / Interna'), L('Max I; V_L, V_C = Q·V_in', 'I máx.; V_L, V_C = Q·V_ent'), L('Min input I; max circulating I', 'I entrada mín.; I circulante máx.')],
            [L('Quality factor Q', 'Factor de calidad Q'), L('Q = X / R', 'Q = X / R'), L('Q = R / X', 'Q = R / X')],
            [L('Half-power bandwidth', 'Ancho de banda −3 dB'), L('BW = f_r / Q', 'BW = f_r / Q'), L('BW = f_r / Q', 'BW = f_r / Q')],
          ],
        },
      },
      {
        groups: ['E5B'],
        title: L(
          'Time Constants, Phase Angles, Admittance & Susceptance',
          'Constantes de tiempo, ángulos de fase, admitancia y susceptancia',
        ),
        body: [
          L(
            'When DC voltage is switched onto an RC circuit, the capacitor charges exponentially toward the supply voltage. One time constant (τ = R × C in seconds, with R in ohms and C in farads; or τ = L / R for RL) is the time required for the capacitor to charge to 63.2% of the applied voltage or discharge to 36.8% of its initial voltage. Watch parallel combinations carefully: two 220 µF capacitors in parallel add to C_eq = 440 µF, while two 1 MΩ resistors in parallel halve to R_eq = 0.5 MΩ, giving τ = 440 × 10⁻⁶ × 0.5 × 10⁶ = 220 seconds!',
            'Al aplicar voltaje de CC a un circuito RC, el capacitor se carga exponencialmente. Una constante de tiempo (τ = R × C en segundos, o τ = L / R en RL) es el tiempo necesario para que el capacitor se cargue al 63.2% del voltaje aplicado o se descargue al 36.8% de su voltaje inicial. Revisa bien los componentes en paralelo: dos capacitores de 220 µF en paralelo suman 440 µF, mientras que dos resistores de 1 MΩ en paralelo equivalen a 0.5 MΩ, lo que da τ = 440 × 10⁻⁶ × 0.5 × 10⁶ = 220 segundos.',
          ),
          L(
            'In AC circuits, remember the classic mnemonic ELI the ICE man: in an inductor (L), voltage (E) leads current (I) by 90°; in a capacitor (C), current (I) leads voltage (E) by 90° (voltage lags current). For a series RLC circuit, find net reactance X = X_L − X_C and compute phase angle θ = arctan(X / R). A positive θ means inductive (voltage leads current); a negative θ means capacitive (voltage lags current). Practice all three exam cases: (1) X_C = 500 Ω, X_L = 250 Ω, R = 1000 Ω → X = −250 Ω → arctan(−0.25) = −14.0° (voltage lags current by 14.0°); (2) X_C = 300 Ω, X_L = 100 Ω, R = 100 Ω → X = −200 Ω → arctan(−2) ≈ −63° (voltage lags current by 63°); (3) X_C = 25 Ω, X_L = 75 Ω, R = 100 Ω → X = +50 Ω → arctan(+0.5) ≈ +27° (voltage leads current by 27°).',
            'En circuitos de CA recuerda la regla mnemotécnica ELI–ICE: en un inductor (L) el voltaje adelanta a la corriente en 90°; en un capacitor (C) la corriente adelanta al voltaje en 90° (el voltaje atrasa a la corriente). En un circuito RLC serie, calcula la reactancia neta X = X_L − X_C y el ángulo de fase θ = arctan(X / R): θ positivo es inductivo (voltaje adelanta) y θ negativo es capacitivo (voltaje atrasa). Verifica los tres casos del examen: (1) X_C = 500 Ω, X_L = 250 Ω, R = 1000 Ω → X = −250 Ω → −14.0° (voltaje atrasa 14.0°); (2) X_C = 300 Ω, X_L = 100 Ω, R = 100 Ω → X = −200 Ω → −63° (voltaje atrasa 63°); (3) X_C = 25 Ω, X_L = 75 Ω, R = 100 Ω → X = +50 Ω → +27° (voltaje adelanta 27°).',
          ),
          L(
            'When analyzing parallel AC circuits, engineers switch from impedance Z to its inverse, admittance (Y = 1 / Z), because parallel admittances simply add! Admittance has a real part (conductance G) and an imaginary part called susceptance, represented by the letter B (Y = G + jB). Converting pure reactance to susceptance replaces its magnitude with its reciprocal (|B| = 1 / |X|). Converting a polar impedance Z = |Z|∠θ into admittance is effortless: take the reciprocal of the magnitude and flip the sign of the phase angle (Y = (1/|Z|)∠−θ).',
            'Al analizar circuitos de CA en paralelo, se trabaja con la inversa de la impedancia, llamada admitancia (Y = 1 / Z), porque las admitancias en paralelo se suman directamente. Su parte imaginaria se denomina susceptancia y se representa con la letra B (Y = G + jB). Al convertir una reactancia pura en susceptancia, su magnitud se reemplaza por su recíproco. Para convertir una impedancia en forma polar Z = |Z|∠θ a admitancia equivalente, toma el recíproco de la magnitud y cambia el signo del ángulo de fase (Y = (1/|Z|)∠−θ).',
          ),
        ],
        table: {
          title: L('Time Constants, Phase Angles & Admittance Formulas', 'Fórmulas de constante de tiempo, fase y admitancia'),
          headers: [
            L('Quantity', 'Magnitud'),
            L('Formula / Rule', 'Fórmula / Regla'),
          ],
          rows: [
            [L('RC / RL time constant τ', 'Constante de tiempo τ'), L('τ = RC (63.2% charge, 36.8% discharge) · τ = L / R', 'τ = RC (63.2% carga, 36.8% descarga) · τ = L / R')],
            [L('Pure L / Pure C phase', 'Fase en L puro / C puro'), L('L: V leads I by 90° · C: I leads V by 90°', 'L: V adelanta a I en 90° · C: I adelanta a V en 90°')],
            [L('Series RLC phase angle', 'Ángulo de fase RLC serie'), L('θ = arctan((X_L − X_C) / R); + = V leads, − = V lags', 'θ = arctan((X_L − X_C) / R); + = V adelanta, − = V atrasa')],
            [L('Admittance Y & Susceptance B', 'Admitancia Y y susceptancia B'), L('Y = 1 / Z = G + jB; B = imaginary part; pure |B| = 1/|X|', 'Y = 1 / Z = G + jB; B = parte imaginaria; |B| = 1/|X|')],
            [L('Polar Z → Polar Y', 'Z polar → Y polar'), L('Reciprocal of magnitude, negate angle: (1/|Z|)∠−θ', 'Recíproco de la magnitud y cambiar signo al ángulo')],
          ],
        },
      },
      {
        groups: ['E5C'],
        title: L(
          'Rectangular & Polar Coordinates, Phasors & Figure E5-1',
          'Coordenadas rectangulares y polares, fasores y Figura E5-1',
        ),
        body: [
          L(
            'Complex impedances can be written in two interchangeable languages. Rectangular coordinates express impedance as Z = R ± jX: the horizontal X axis plots the resistive component R (so a pure resistance sits directly on the horizontal axis), while the vertical Y axis plots the reactive component ±jX (+j for inductive, −j for capacitive). Thus 0 − j100 represents 100 Ω of pure capacitive reactance, and 50 − j25 Ω represents 50 Ω of resistance in series with 25 Ω of capacitive reactance. Polar coordinates instead describe impedance by magnitude and phase angle (|Z|∠θ), making polar form ideal for displaying a circuit’s phase angle directly—for example, pure inductive reactance has a +90° phase angle. To visualize phase relationships between impedances or voltages at a single frequency, engineers draw a phasor diagram. When plotting circuit frequency response curves across decades of frequency and decibels of gain, a logarithmic Y-axis scale is most often used.',
            'Las impedancias complejas se expresan en dos sistemas equivalentes. Las coordenadas rectangulares escriben Z = R ± jX: el eje horizontal X representa la componente resistiva R (toda resistencia pura cae sobre el eje horizontal) y el eje vertical Y representa la componente reactiva ±jX (+j inductiva, −j capacitiva). Así, 0 − j100 representa una reactancia capacitiva pura de 100 Ω, y 50 − j25 Ω representa 50 Ω de resistencia en serie con 25 Ω de reactancia capacitiva. Las coordenadas polares describen la impedancia por magnitud y ángulo de fase (|Z|∠θ), ideales para mostrar el ángulo de fase de circuitos RLC; una reactancia inductiva pura tiene un ángulo de fase de +90°. Un diagrama fasorial muestra la relación de fase entre impedancias a una frecuencia dada, y las gráficas de respuesta en frecuencia suelen usar una escala logarítmica en el eje Y.',
          ),
          L(
            'To locate any series R–L or R–C circuit on Figure E5-1, follow a simple three-step recipe: (1) read R directly along the +X axis; (2) compute X_L = 2πfL (moving UP into +Y) or X_C = 1 / (2πfC) (moving DOWN into −Y); and (3) match the ordered pair (R, ±X) to the labeled dot. Never pick a point on the left (−X) half-plane for a passive resistor, because ordinary resistors always have positive resistance (+X)! Study every point in the Figure E5-1 walkthrough below—it covers all three official pool problems verbatim.',
            'Para ubicar cualquier circuito serie R–L o R–C en la Figura E5-1, sigue tres pasos: (1) lee R sobre el eje +X; (2) calcula X_L = 2πfL (subiendo hacia +Y) o X_C = 1 / (2πfC) (bajando hacia −Y); y (3) empareja el par ordenado (R, ±X) con el punto rotulado. Nunca elijas un punto en el semiplano izquierdo (−X) para resistencias pasivas, pues toda resistencia ordinaria es positiva (+X). Repasa cada punto del recorrido de la Figura E5-1 abajo: cubre los tres problemas oficiales del banco.',
          ),
        ],
        figure: {
          id: 'E5-1',
          caption: L(
            'Figure E5-1 — Official NCVEC rectangular impedance plane (+X = resistance R, +Y = inductive reactance +jX_L, −Y = capacitive reactance −jX_C).',
            'Figura E5-1 — Plano rectangular oficial de impedancias del NCVEC (+X = resistencia R, +Y = reactancia inductiva +jX_L, −Y = reactancia capacitiva −jX_C).',
          ),
          callouts: [
            L(
              'Horizontal axis (−X to +X): Resistive component R in ohms. Passive circuits always lie in the right half-plane (+X > 0); pure resistance sits right on the +X axis.',
              'Eje horizontal (−X a +X): Componente resistiva R en ohmios. Los circuitos pasivos siempre están en el semiplano derecho (+X > 0); la resistencia pura cae sobre el eje +X.',
            ),
            L(
              'Vertical axis (−Y to +Y): Reactive component ±jX in ohms. Inductive reactance (+jX_L) plots upward (+Y); capacitive reactance (−jX_C) plots downward (−Y).',
              'Eje vertical (−Y a +Y): Componente reactiva ±jX en ohmios. La reactancia inductiva (+jX_L) va hacia arriba (+Y) y la capacitiva (−jX_C) hacia abajo (−Y).',
            ),
            L(
              'Point 1 (300, −400) = 300 − j400 Ω: Series 300 Ω resistor + 19 pF capacitor at 21.200 MHz → X_C = 1/(2π × 21.2×10⁶ × 19×10⁻¹²) ≈ 395 Ω ≈ 400 Ω capacitive (tested in E5C12).',
              'Point 1 (300, −400) = 300 − j400 Ω: Resistor de 300 Ω en serie con capacitor de 19 pF a 21.200 MHz → X_C ≈ 395 Ω ≈ 400 Ω capacitiva (evaluado en E5C12).',
            ),
            L(
              'Point 2 (400, +300) = 400 + j300 Ω: Inductive mirror of Point 4—a classic trap if you forget the negative sign (−j) for capacitive reactance.',
              'Point 2 (400, +300) = 400 + j300 Ω: Espejo inductivo del Point 4; trampa clásica si olvidas el signo negativo (−j) de la reactancia capacitiva.',
            ),
            L(
              'Point 3 (300, +400) = 300 + j400 Ω: Series 300 Ω resistor + 18 µH inductor at 3.505 MHz → X_L = 2π × 3.505×10⁶ × 18×10⁻⁶ ≈ 396 Ω ≈ 400 Ω inductive (tested in E5C11).',
              'Point 3 (300, +400) = 300 + j400 Ω: Resistor de 300 Ω en serie con inductor de 18 µH a 3.505 MHz → X_L ≈ 396 Ω ≈ 400 Ω inductiva (evaluado en E5C11).',
            ),
            L(
              'Point 4 (400, −300) = 400 − j300 Ω: Series 400 Ω resistor + 38 pF capacitor at 14 MHz → X_C = 1/(2π × 14×10⁶ × 38×10⁻¹²) ≈ 299 Ω ≈ 300 Ω capacitive (tested in E5C10).',
              'Point 4 (400, −300) = 400 − j300 Ω: Resistor de 400 Ω en serie con capacitor de 38 pF a 14 MHz → X_C ≈ 299 Ω ≈ 300 Ω capacitiva (evaluado en E5C10).',
            ),
            L(
              'Points 5 (−400, −300) & 7 (−300, −400): Negative-resistance distractors in the −X half-plane; impossible for passive RLC networks.',
              'Points 5 (−400, −300) y 7 (−300, −400): Distractores con resistencia negativa en el semiplano −X; imposibles en redes RLC pasivas.',
            ),
            L(
              'Points 6 (≈ 400, −10) & 8 (≈ 300, +30): Nearly pure resistances close to the +X axis—distractors for misplaced decimal points in X_C or X_L.',
              'Points 6 (≈ 400, −10) y 8 (≈ 300, +30): Impedancias casi puramente resistivas pegadas al eje +X; distractores por errores de coma decimal en X_C o X_L.',
            ),
          ],
        },
        table: {
          title: L('Rectangular vs. Polar Impedance Coordinates', 'Coordenadas rectangulares frente a polares'),
          headers: [
            L('System', 'Sistema'),
            L('Format & Axes', 'Formato y ejes'),
            L('Examples', 'Ejemplos'),
          ],
          rows: [
            [L('Rectangular', 'Rectangular'), L('R ± jX (X-axis = R, Y-axis = ±X)', 'R ± jX (eje X = R, eje Y = ±X)'), L('0 − j100 (pure C); 50 − j25 (50 Ω R + 25 Ω X_C)', '0 − j100 (C puro); 50 − j25 (50 Ω R + 25 Ω X_C)')],
            [L('Polar', 'Polar'), L('|Z|∠θ (magnitude & phase angle)', '|Z|∠θ (magnitud y ángulo de fase)'), L('Pure L = +90°; pure C = −90°; pure R = 0°', 'L puro = +90°; C puro = −90°; R puro = 0°')],
          ],
        },
      },
      {
        groups: ['E5D'],
        title: L(
          'Skin Effect, RF Parasitics, Electrical Length & Real vs. Reactive Power',
          'Efecto pelicular, parásitos de RF, longitud eléctrica y potencia real vs. reactiva',
        ),
        body: [
          L(
            'At radio frequencies, no component behaves ideally. Because of skin effect, RF current crowds closer to the outer surface of a conductor as frequency climbs, shrinking the effective cross-section and causing conductor resistance to increase with frequency—which is also the primary cause of loss in film capacitors at RF. Every real part carries unwanted parasitics: component leads act like tiny inductors, so VHF and UHF layouts must keep lead lengths short to minimize inductive reactance, while microwave circuits require ultra-short connections to reduce phase shift along the connection. Electrolytic capacitors have high parasitic inductance from their coiled foil plates, making them unsuitable at RF. In inductors, inter-turn capacitance combines with nominal inductance to create self-resonance—in general, any component’s self-resonance arises from the combination of its nominal reactance and its parasitic reactance. Even a conductor’s physical girth matters: increasing a conductor’s diameter increases its electrical length (due to higher distributed capacitance and lower velocity factor).',
            'En radiofrecuencia ningún componente se comporta de forma ideal. Debido al efecto pelicular (skin effect), la corriente de RF circula cada vez más cerca de la superficie del conductor al subir la frecuencia, haciendo que la resistencia aumente con la frecuencia; este mismo efecto es la causa principal de pérdidas en capacitores de película a RF. En circuitos VHF y superiores es vital mantener cortas las terminales de los componentes para minimizar la reactancia inductiva, y en microondas las conexiones cortas reducen el desplazamiento de fase a lo largo de la pista. La inductancia parásita hace inadecuados a los capacitores electrolíticos en RF. En un inductor, la capacitancia entre espiras genera autorresonancia; en general, la autorresonancia resulta de combinar la reactancia nominal y la reactancia parásita del componente. Además, al aumentar el diámetro de un conductor, su longitud eléctrica aumenta.',
          ),
          L(
            'Finally, separate real (dissipated) power from reactive power. In ideal inductors and capacitors, current and voltage are 90° out of phase, so energy is alternately stored in magnetic or electric fields and returned to the source without being dissipated—that is why reactive power is described as wattless, nonproductive power. Only resistance consumes real power (P = I²R). Test this on the classic E5D trap: a 100 Ω resistor in series with 100 Ω of inductive reactance drawing 1 ampere consumes P = (1 A)² × 100 Ω = 100 watts of real power—the 100 Ω inductive reactance dissipates zero watts!',
            'Por último, distingue claramente potencia real y potencia reactiva. En inductores y capacitores ideales, el voltaje y la corriente están desfasados 90°: la energía se almacena en campos magnéticos o eléctricos y regresa a la fuente sin disiparse, por lo que la potencia reactiva es una potencia sin vatios (no productiva). Solo la resistencia consume potencia real (P = I²R). Aplícalo a la pregunta clásica de E5D: un resistor de 100 Ω en serie con 100 Ω de reactancia inductiva por el que circula 1 amperio consume P = (1 A)² × 100 Ω = 100 vatios de potencia real; la reactancia inductiva disipa cero vatios.',
          ),
        ],
      },
    ],
    keyPoints: [
      {
        label: L('Resonance & Bandwidth Formulas', 'Fórmulas de resonancia y ancho de banda'),
        text: L(
          'f_r = 1/(2π√(LC)); BW = f_r / Q; parallel Q = R / X (series Q = X / R); at resonance both series and parallel |Z| ≈ R with V and I in phase.',
          'f_r = 1/(2π√(LC)); BW = f_r / Q; Q paralelo = R / X (Q serie = X / R); en resonancia tanto serie como paralelo tienen |Z| ≈ R con V e I en fase.',
        ),
      },
      {
        label: L('Time Constant & Phase Angle', 'Constante de tiempo y ángulo de fase'),
        text: L(
          'τ = RC (63.2% charge / 36.8% discharge); parallel C adds while parallel R divides; θ = arctan((X_L − X_C)/R) using ELI (L: V leads) and ICE (C: I leads).',
          'τ = RC (63.2% carga / 36.8% descarga); C en paralelo suma y R en paralelo divide; θ = arctan((X_L − X_C)/R) con ELI (L: V adelanta) e ICE (C: I adelanta).',
        ),
      },
      {
        label: L('Admittance & Figure E5-1', 'Admitancia y Figura E5-1'),
        text: L(
          'Y = 1/Z (polar: reciprocal magnitude, flip angle sign), B = susceptance; on Figure E5-1, Point 4 = 400 − j300, Point 3 = 300 + j400, Point 1 = 300 − j400.',
          'Y = 1/Z (polar: recíproco de magnitud y signo opuesto del ángulo), B = susceptancia; en la Figura E5-1, Point 4 = 400 − j300, Point 3 = 300 + j400, Point 1 = 300 − j400.',
        ),
      },
      {
        label: L('RF Parasitics & Power', 'Parásitos de RF y potencia'),
        text: L(
          'Skin effect raises RF resistance; short VHF leads cut X_L, short microwave lines cut phase shift; larger conductor diameter increases electrical length; reactive power = 90° out of phase (0 W dissipated).',
          'El efecto pelicular eleva la resistencia RF; terminales cortas en VHF reducen X_L y en microondas reducen desfase; mayor diámetro aumenta la longitud eléctrica; la potencia reactiva está desfasada 90° (0 W disipados).',
        ),
      },
    ],
    watchOut: L(
      'Three E5 traps catch even experienced builders: (1) don’t invert the parallel Q formula—parallel Q is R / X (not X / R); (2) on Figure E5-1, capacitors ALWAYS plot downward (−Y) and resistors ALWAYS plot rightward (+X), so eliminate Points 5 and 7 immediately and check the sign of ±j before picking between Point 2 and Point 4; and (3) in E5D11 (100 Ω R in series with 100 Ω X_L at 1 A), ignore the reactance when computing real power—P = I²R = 100 W, not 141 W or 200 W!',
      'Tres trampas de E5 atrapan incluso a constructores experimentados: (1) no inviertas la fórmula de Q paralelo: es R / X (no X / R); (2) en la Figura E5-1 los capacitores siempre se grafican hacia abajo (−Y) y los resistores hacia la derecha (+X), así que descarta Points 5 y 7 al instante y revisa el signo ±j entre Point 2 y Point 4; y (3) en E5D11 (100 Ω de R en serie con 100 Ω de X_L a 1 A), ignora la reactancia al calcular potencia real: P = I²R = 100 W, no 141 W ni 200 W.',
    ),
    callout: L(
      'Master resonance, phase angles, and the R ± jX plane, and every RF circuit on the Extra exam becomes crystal clear.',
      'Domina la resonancia, los ángulos de fase y el plano R ± jX, y cada circuito de RF del examen Extra se vuelve transparente.',
    ),
  },
]
