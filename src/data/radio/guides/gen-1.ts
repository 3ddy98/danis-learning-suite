import { L } from '../../../types'
import type { RadioStudyGuide } from './types'

export const GUIDES_GEN_1: RadioStudyGuide[] = [
  {
    subelementId: 'G1',
    poolId: 'general',
    minutes: 10,
    overview: L(
      'Earning your General Class license opens nearly the entire HF spectrum for worldwide voice, CW, and digital operation. This subelement covers where you may transmit, HF power limits, 60-meter and beacon rules, Volunteer Examiner duties, remote control, and third-party traffic under FCC Part 97.',
      'Obtener tu licencia Clase General abre casi todo el espectro HF para operar voz, CW y modos digitales en todo el mundo. Este subelemento cubre dónde puedes transmitir, límites de potencia en HF, reglas de 60 metros y balizas, examinadores voluntarios, control remoto y tráfico de terceros según FCC Parte 97.',
    ),
    sections: [
      {
        groups: ['G1A'],
        title: L('HF Band Privileges & Primary vs. Secondary Allocations', 'Privilegios en bandas HF y asignaciones primaria y secundaria'),
        refs: ['97.205(b)', '97.301(b)', '97.301(d)', '97.303', '97.305'],
        body: [
          L(
            'General Class operators enjoy full amateur access on 160, 60, 30, 17, 12, and 10 meters, but four classic HF bands — 80, 40, 20, and 15 meters — reserve lower sub-bands exclusively for Amateur Extra (and grandfathered Advanced) licensees. Whenever General licensees cannot use an entire voice segment, their privilege always sits in the upper frequency portion of that phone segment. For example, on 40 meters General phone runs from 7.175 to 7.300 MHz, leaving 7.125–7.175 MHz strictly off-limits to General control operators, while 21,300 kHz sits squarely inside the General 15-meter phone segment.',
            'Los operadores Clase General tienen acceso completo en 160, 60, 30, 17, 12 y 10 metros, pero cuatro bandas HF clásicas — 80, 40, 20 y 15 metros — reservan segmentos inferiores en exclusiva para Amateur Extra (y licencias Advanced vigentes). Siempre que la Clase General no puede usar todo un segmento de voz, su privilegio ocupa la porción superior de frecuencias. Por ejemplo, en 40 metros la telefonía General abarca de 7.175 a 7.300 MHz, por lo que 7.125–7.175 MHz está prohibida para operadores de control General, mientras que 21,300 kHz queda dentro del segmento de voz General de 15 metros.',
          ),
          L(
            'Mode and allocation restrictions vary by band. On 30 meters (10.100–10.150 MHz), both phone and image transmissions are prohibited — only CW and narrowband data are allowed. On 10 meters (28.000–29.700 MHz), a General operator may transmit CW across the entire band, and repeater operations are permitted above 29.5 MHz. Wherever the Amateur Service holds a secondary allocation (such as 60 m and 30 m), amateur stations must not cause harmful interference to primary users and must accept any interference from them.',
            'Las restricciones de modo y asignación varían según la banda. En 30 metros (10.100–10.150 MHz) están prohibidas tanto la telefonía como las transmisiones de imagen; solo se permiten CW y datos. En 10 metros (28.000–29.700 MHz), un operador General puede transmitir CW en toda la banda y los repetidores se permiten por encima de 29.5 MHz. Cuando el Servicio de Aficionados es usuario secundario (como en 60 m y 30 m), las estaciones de aficionados no deben causar interferencia perjudicial a los usuarios primarios y deben aceptar la interferencia que estos generen.',
          ),
        ],
        table: {
          title: L('General Class MF/HF Band Privileges (ITU Region 2 — US)', 'Privilegios MF/HF de Clase General (Región 2 UIT — EE. UU.)'),
          headers: [
            L('Band', 'Banda'),
            L('CW / RTTY / Data', 'CW / RTTY / Datos'),
            L('Phone / Image', 'Telefonía / Imagen'),
            L('Key Restrictions', 'Restricciones clave'),
          ],
          rows: [
            [L('160 m', '160 m'), L('1.800–2.000 MHz', '1.800–2.000 MHz'), L('1.800–2.000 MHz', '1.800–2.000 MHz'), L('Full access; 1500 W PEP', 'Acceso completo; 1500 W PEP')],
            [L('80 m', '80 m'), L('3.525–3.600 MHz', '3.525–3.600 MHz'), L('3.800–4.000 MHz', '3.800–4.000 MHz'), L('Extra-only segments exist', 'Existen segmentos solo para Extra')],
            [L('60 m', '60 m'), L('5 channels (CW/data)', '5 canales (CW/datos)'), L('5 channels (USB)', '5 canales (USB)'), L('Secondary; 100 W ERP; ≤ 2.8 kHz BW', 'Secundaria; 100 W ERP; AB ≤ 2.8 kHz')],
            [L('40 m', '40 m'), L('7.025–7.125 MHz', '7.025–7.125 MHz'), L('7.175–7.300 MHz', '7.175–7.300 MHz'), L('7.125–7.175 MHz prohibited to General', '7.125–7.175 MHz prohibida a General')],
            [L('30 m', '30 m'), L('10.100–10.150 MHz', '10.100–10.150 MHz'), L('Prohibited', 'Prohibido'), L('Secondary; NO phone/image; 200 W PEP', 'Secundaria; SIN voz/imagen; 200 W PEP')],
            [L('20 m', '20 m'), L('14.025–14.150 MHz', '14.025–14.150 MHz'), L('14.225–14.350 MHz', '14.225–14.350 MHz'), L('Extra-only segments exist', 'Existen segmentos solo para Extra')],
            [L('17 m', '17 m'), L('18.068–18.110 MHz', '18.068–18.110 MHz'), L('18.110–18.168 MHz', '18.110–18.168 MHz'), L('Full access; 1500 W PEP', 'Acceso completo; 1500 W PEP')],
            [L('15 m', '15 m'), L('21.025–21.200 MHz', '21.025–21.200 MHz'), L('21.275–21.450 MHz', '21.275–21.450 MHz'), L('Extra-only segments; 21.300 MHz is OK', 'Segmentos solo Extra; 21.300 MHz válida')],
            [L('12 m', '12 m'), L('24.890–24.930 MHz', '24.890–24.930 MHz'), L('24.930–24.990 MHz', '24.930–24.990 MHz'), L('Full access; 1500 W PEP', 'Acceso completo; 1500 W PEP')],
            [L('10 m', '10 m'), L('28.000–28.300 MHz', '28.000–28.300 MHz'), L('28.300–29.700 MHz', '28.300–29.700 MHz'), L('CW whole band; repeaters > 29.5 MHz', 'CW toda la banda; repetidores > 29.5 MHz')],
          ],
        },
      },
      {
        groups: ['G1B'],
        title: L('Antenna Heights, Beacons & Permitted Transmissions', 'Altura de antenas, balizas y transmisiones permitidas'),
        refs: ['97.3(a)(9)', '97.15(a)', '97.15(b)', '97.101(a)', '97.111', '97.113', '97.203'],
        body: [
          L(
            'When installing towers away from public-use airports, an antenna structure may stand up to 200 feet above ground without requiring FAA notification or FCC registration. Under FCC preemption ruling PRB-1 (§ 97.15(b)), state and local zoning ordinances may regulate amateur antenna structures only if they reasonably accommodate amateur communications and impose the minimum practical regulation needed for a legitimate local purpose. In all matters not explicitly detailed in Part 97, the FCC determines what qualifies as "good engineering and good amateur practice."',
            'Al instalar torres lejos de aeropuertos de uso público, una estructura de antena puede alcanzar hasta 200 pies sobre el suelo sin requerir notificación a la FAA ni registro ante la FCC. Según el fallo federal PRB-1 (§ 97.15(b)), los gobiernos estatales y locales solo pueden regular estructuras de antenas de aficionados si brindan un acomodo razonable y aplican la regulación mínima práctica para un propósito local legítimo. En todo aspecto no detallado en la Parte 97, es la FCC quien determina qué constituye "buena ingeniería y buena práctica de aficionados".',
          ),
          L(
            'Beacon stations exist specifically to observe propagation and reception. They are limited to 100 watts PEP output, no more than one beacon per band may transmit from the same station location, and automatically controlled HF beacons are permitted only between 28.20 and 28.30 MHz. All amateurs may communicate with foreign amateurs in any country except those whose administrations have notified the ITU that they object.',
            'Las estaciones baliza existen específicamente para observar la propagación y la recepción. Están limitadas a 100 vatios PEP de salida, no puede transmitir más de una baliza por banda desde la misma ubicación y las balizas HF de control automático solo se permiten entre 28.20 y 28.30 MHz. Todo radioaficionado puede comunicarse con aficionados de cualquier país, salvo aquellos cuyas administraciones hayan notificado a la UIT su objeción.',
          ),
          L(
            'Part 97 strictly limits one-way transmissions and retransmissions, with a few practical exceptions: stations may send one-way transmissions to assist with learning International Morse code, and may occasionally retransmit weather and propagation forecast information originating from US government stations. Procedural signals and abbreviations (such as Q-signals or CW shorthand) are fully legal provided they do not obscure the meaning of a message.',
            'La Parte 97 restringe estrictamente las transmisiones unidireccionales y retransmisiones, con excepciones prácticas: se permiten transmisiones unidireccionales para ayudar a aprender el código Morse internacional, y retransmitir ocasionalmente pronósticos meteorológicos y de propagación emitidos por estaciones del gobierno de EE. UU. Las abreviaturas y señales de procedimiento (como códigos Q o taquigrafía de CW) son legales siempre que no oculten el significado del mensaje.',
          ),
        ],
      },
      {
        groups: ['G1C'],
        title: L('Power Limits, 60-Meter Rules & Digital Protocols', 'Límites de potencia, reglas de 60 metros y protocolos digitales'),
        refs: ['97.303(h)(1)', '97.303(i)', '97.309(a)(4)', '97.313'],
        body: [
          L(
            'FCC maximum power rules are measured as Peak Envelope Power (PEP) output from the transmitter — never input power or average meter power. On most MF and HF bands (including 1.8 MHz, 12 meters, and 28 MHz), General Class control operators may run up to 1500 watts PEP output, while always using only the minimum power necessary to carry out the desired communication. A key exception is 30 meters (such as 10.140 MHz), where maximum transmitter power is capped at 200 watts PEP output.',
            'Las reglas de potencia máxima de la FCC se miden como potencia de envolvente pico (PEP) a la salida del transmisor, nunca como potencia de entrada ni potencia media. En la mayoría de las bandas MF y HF (incluidas 1.8 MHz, 12 metros y 28 MHz), los operadores de control Clase General pueden usar hasta 1500 vatios PEP de salida, empleando siempre la mínima potencia necesaria. Una excepción clave es 30 metros (por ejemplo, 10.140 MHz), donde el límite máximo es de 200 vatios PEP de salida.',
          ),
          L(
            'The 60-meter band operates under tight channelized rules because amateurs share it on a secondary basis with federal users: USB emissions may not exceed 2.8 kHz bandwidth, effective radiated power (ERP) is capped at 100 watts relative to a half-wave dipole, and if you use any antenna other than a dipole you must keep a written record of your antenna’s gain in your station log. Finally, before transmitting with any newly developed digital protocol on the air, its technical characteristics must be publicly documented so that no amateur transmission becomes an unmonitorable secret code.',
            'La banda de 60 metros opera bajo reglas estrictas por canales debido al uso secundario compartido con agencias federales: las emisiones USB no deben superar 2.8 kHz de ancho de banda, la potencia radiada efectiva (ERP) se limita a 100 vatios respecto a un dipolo de media onda y, si utilizas cualquier antena distinta de un dipolo, debes conservar un registro de la ganancia de tu antena. Por último, antes de usar un nuevo protocolo digital al aire, sus características técnicas deben documentarse públicamente para garantizar transparencia.',
          ),
        ],
        table: {
          title: L('FCC Maximum Power & Emission Limits for General Class', 'Límites máximos de potencia y emisión de la FCC (Clase General)'),
          headers: [
            L('Band / Operation', 'Banda / Operación'),
            L('Maximum Power', 'Potencia máxima'),
            L('Special Rule', 'Regla especial'),
          ],
          rows: [
            [L('Most HF/MF bands (160, 80, 40, 20, 17, 15, 12, 10 m)', 'Mayoría de bandas HF/MF (160, 80, 40, 20, 17, 15, 12, 10 m)'), L('1500 W PEP output', '1500 W PEP de salida'), L('Use minimum power needed', 'Usar la mínima potencia necesaria')],
            [L('30 meters (10.100–10.150 MHz)', '30 metros (10.100–10.150 MHz)'), L('200 W PEP output', '200 W PEP de salida'), L('CW & data only; secondary', 'Solo CW y datos; secundaria')],
            [L('60 meters (5 channels)', '60 metros (5 canales)'), L('100 W ERP (dipole ref.)', '100 W ERP (ref. dipolo)'), L('Max 2.8 kHz USB BW; log gain if non-dipole', 'AB USB ≤ 2.8 kHz; registrar ganancia si no es dipolo')],
            [L('Beacon stations', 'Estaciones baliza'), L('100 W PEP output', '100 W PEP de salida'), L('Auto HF beacons: 28.20–28.30 MHz', 'Balizas HF auto: 28.20–28.30 MHz')],
            [L('Spread spectrum', 'Espectro ensanchado'), L('10 W PEP output', '10 W PEP de salida'), L('Must not cause interference', 'No debe causar interferencia')],
          ],
        },
      },
      {
        groups: ['G1D'],
        title: L('Volunteer Examiners, CSCE Credit & Remote Operation', 'Examinadores Voluntarios, crédito CSCE y operación remota'),
        refs: ['97.7', '97.9(b)', '97.119(f)(2)', '97.501', '97.505', '97.507', '97.509'],
        body: [
          L(
            'Amateur license examinations are administered by Volunteer Examiners (VEs) who are accredited by a Volunteer Examiner Coordinator (VEC). To qualify as a VE, a person must be at least 18 years old and hold an FCC-granted license of General Class or higher — US citizenship is not required. A General Class VE may administer Technician (Element 2) exams only, and every Technician exam must be observed by at least three accredited VEs of General Class or higher.',
            'Los exámenes de licencia son administrados por Examinadores Voluntarios (VE) acreditados por un Coordinador de Examinadores Voluntarios (VEC). Para ser VE se requiere tener al menos 18 años y poseer una licencia otorgada por la FCC de Clase General o superior; no se exige ciudadanía estadounidense. Un VE Clase General solo puede administrar exámenes Technician (Elemento 2), y toda sesión Technician debe ser supervisada por al menos tres VE de Clase General o superior.',
          ),
          L(
            'When a Technician passes Element 3, they receive a Certificate of Successful Completion of Examination (CSCE), valid for 365 days for element credit. They may immediately operate on any Technician or General band segment, appending "AG" after their call sign (e.g., W1AW/AG) whenever using General privileges until the FCC database shows the upgrade. Anyone who can prove they previously held an unrevoked FCC General, Advanced, or Amateur Extra license receives partial exam credit; after expiration and the two-year grace period, passing only the current Element 2 exam restores General privileges.',
            'Cuando un Technician aprueba el Elemento 3, recibe un Certificado de Finalización Exitosa de Examen (CSCE), válido por 365 días para crédito de elemento. Puede operar de inmediato en cualquier segmento Technician o General, añadiendo "AG" tras su indicativo (p. ej., W1AW/AG) cada vez que use privilegios General hasta que la base de datos de la FCC refleje el ascenso. Quien demuestre haber tenido una licencia General, Advanced o Amateur Extra no revocada obtiene crédito parcial; pasado el periodo de gracia de dos años, basta presentar prueba y aprobar el Elemento 2 vigente.',
          ),
          L(
            'Remote internet operation obeys the licensing jurisdiction of the physical transmitter. Operating a US-located amateur station remotely from outside the United States requires a US operator/primary station license. Conversely, if you sit in the United States and remotely control a station physically located in South America over the internet, only the regulations of the remote station’s country apply.',
            'La operación remota por internet se rige por la jurisdicción donde se ubica físicamente el transmisor. Operar por control remoto una estación estadounidense desde fuera de EE. UU. exige una licencia de operador/estación primaria estadounidense. Por el contrario, si operas desde EE. UU. por internet una estación situada en Sudamérica, solo aplican las regulaciones del país de la estación remota.',
          ),
        ],
      },
      {
        groups: ['G1E'],
        title: L('Control Categories, Repeaters, Third-Party & Digital Rules', 'Categorías de control, repetidores, terceros y estaciones digitales'),
        refs: ['97.13(b)', '97.101', '97.111', '97.115', '97.117', '97.205(b)', '97.221', '97.301', '97.303', '97.305', '97.311(b)', '97.313(j)'],
        body: [
          L(
            'Control operator qualifications always follow the transmitter’s output frequency. For instance, a 10-meter repeater may retransmit a 2-meter signal from a Technician-controlled station only if the 10-meter repeater’s control operator holds at least a General Class license. Automatically controlled stations transmitting RTTY or data may communicate with other automatically controlled digital stations anywhere on 6 meters and shorter wavelengths, plus limited HF sub-bands; outside those automatic-control HF segments, the station initiating the contact must be under local or remote control.',
            'Las calificaciones del operador de control siguen siempre la frecuencia de transmisión. Por ejemplo, un repetidor de 10 metros solo puede retransmitir la señal de 2 metros de un operador Technician si el operador de control del repetidor de 10 metros posee al menos licencia Clase General. Las estaciones digitales bajo control automático pueden comunicarse entre sí en cualquier segmento de 6 metros o longitudes de onda menores y en segmentos limitados de HF; fuera de esos segmentos automáticos en HF, la estación que inicia el contacto debe estar bajo control local o remoto.',
          ),
          L(
            'Third-party traffic allows unlicensed persons to speak or send messages via an amateur station, including via remote control whenever third-party traffic is otherwise permitted. However, anyone whose amateur license was revoked and not reinstated is disqualified from participating as a third party. International third-party messages are allowed only with countries that have a Third-Party Agreement with the US, and must be limited to amateur radio topics, personal remarks, or emergency/disaster relief.',
            'El tráfico de terceros permite que personas sin licencia envíen mensajes mediante una estación de aficionado, incluso por control remoto siempre que las reglas de la FCC lo permitan. Sin embargo, queda descalificado como tercero quien tenga una licencia revocada y no restituida. Los mensajes internacionales de terceros solo se permiten con países con acuerdo vigente y deben limitarse a temas de radioafición, comentarios personales o emergencias y auxilio en desastres.',
          ),
          L(
            'North and South America fall under ITU Region 2 frequency allocations. Amateurs may never communicate with unlicensed Wi-Fi stations on any part of the 2.4 GHz band. You must take specific precautions against harmful interference when operating within one mile of an FCC Monitoring Station, using a secondary band, or transmitting spread spectrum (max 10 W PEP). Good practice also means keeping clear of 14.100, 18.110, 21.150, 24.930, and 28.200 MHz — the global International Beacon Project propagation frequencies.',
            'América del Norte y del Sur pertenecen a la Región 2 de la UIT. Los radioaficionados no pueden comunicarse con estaciones Wi-Fi sin licencia en ninguna parte de la banda de 2.4 GHz. Debes tomar medidas específicas para evitar interferencia perjudicial al operar a menos de una milla de una estación de monitoreo de la FCC, en una banda secundaria o al transmitir espectro ensanchado (máximo 10 W PEP). Por buena práctica, evita transmitir en 14.100, 18.110, 21.150, 24.930 y 28.200 MHz, reservadas al sistema mundial de balizas de propagación.',
          ),
        ],
      },
    ],
    keyPoints: [
      {
        label: L('Extra-only slices', 'Segmentos solo Extra'),
        text: L('Only 80, 40, 20, and 15 meters have HF segments off-limits to General; General always gets the upper portion of split voice segments.', 'Solo 80, 40, 20 y 15 metros tienen segmentos HF vedados a General; General siempre ocupa la porción superior de los segmentos de voz divididos.'),
      },
      {
        label: L('30 m & 60 m rules', 'Reglas de 30 m y 60 m'),
        text: L('30 m is CW/data only at 200 W PEP max; 60 m allows 2.8 kHz USB at 100 W ERP (keep an antenna gain record for non-dipoles).', '30 m es solo CW/datos con máx. 200 W PEP; 60 m permite USB de 2.8 kHz a 100 W ERP (registra la ganancia si no usas dipolo).'),
      },
      {
        label: L('Beacons & towers', 'Balizas y torres'),
        text: L('200 ft max tower height away from airports without FAA/FCC filing; beacons max 100 W PEP, one per band per site, auto HF on 28.20–28.30 MHz.', 'Máx. 200 pies de torre lejos de aeropuertos sin trámite FAA/FCC; balizas máx. 100 W PEP, una por banda y sitio, HF auto en 28.20–28.30 MHz.'),
      },
      {
        label: L('CSCE & VE rules', 'Reglas de CSCE y VE'),
        text: L('CSCE lasts 365 days; use /AG on General bands until ULS updates. General VEs (age 18+, citizenship not required) give Technician exams in teams of 3+.', 'El CSCE dura 365 días; usa /AG en bandas General hasta que ULS actualice. Los VE General (18+, sin requisito de ciudadanía) examinan Technician en equipos de 3+.'),
      },
      {
        label: L('Remote jurisdiction', 'Jurisdicción remota'),
        text: L('Rules follow the transmitter’s country: a US station controlled abroad needs a US license; a South American station controlled from the US follows its own country’s rules.', 'Las reglas siguen al país del transmisor: una estación de EE. UU. operada desde el exterior requiere licencia de EE. UU.; una sudamericana operada desde EE. UU. sigue las reglas de su país.'),
      },
    ],
    watchOut: L(
      'Don’t confuse General’s 40-meter gap (7.125–7.175 MHz is prohibited) with 10 meters (where CW is permitted across the entire band, not just 28.0–28.3 MHz). Also watch the 2.4 GHz Wi-Fi trap: even though amateurs share 2.4 GHz, communicating with unlicensed Part 15 Wi-Fi stations is prohibited on ALL channels.',
      'No confundas la brecha General de 40 metros (7.125–7.175 MHz prohibida) con 10 metros (donde el CW se permite en toda la banda, no solo en 28.0–28.3 MHz). Cuidado también con la trampa de Wi-Fi en 2.4 GHz: aunque compartimos esa banda, está prohibido comunicarse con estaciones Wi-Fi sin licencia en TODOS los canales.',
    ),
    callout: L(
      'Memorize 80-40-20-15 for Extra slices, 200 W on 30 m, 2.8 kHz on 60 m, and ITU Region 2 for the Americas.',
      'Memoriza 80-40-20-15 para segmentos Extra, 200 W en 30 m, 2.8 kHz en 60 m y Región 2 UIT para las Américas.',
    ),
  },
  {
    subelementId: 'G2',
    poolId: 'general',
    minutes: 10,
    overview: L(
      'Global HF bands are crowded, shared by every nation, and constantly shifting with propagation. This subelement teaches voice, CW, and digital operating conventions — from USB/LSB habits and Q-signals to DX etiquette, RACES drills, Volunteer Monitors, FT8, and Winlink.',
      'Las bandas HF globales son concurridas, compartidas por todos los países y cambian constantemente con la propagación. Este subelemento enseña convenciones de voz, CW y modos digitales: uso de USB/LSB, códigos Q, etiqueta DX, simulacros RACES, Monitores Voluntarios, FT8 y Winlink.',
    ),
    sections: [
      {
        groups: ['G2A'],
        title: L('Phone Operating Procedures & SSB Conventions', 'Procedimientos de telefonía y convenciones de SSB'),
        body: [
          L(
            'Single Sideband (SSB) is the standard analog voice mode on HF because the transmitter sends only one sideband while suppressing both the carrier and the opposite sideband. Compared to AM or FM, SSB uses less bandwidth (about 2.4–3 kHz) and puts virtually all transmitter power into the intelligence-carrying sideband for much higher power efficiency. By commonly accepted amateur practice — not an FCC rule — stations use Lower Sideband (LSB) on 160, 75/80, and 40 meters, and Upper Sideband (USB) on 14 MHz and higher (20, 17, 15, 12, and 10 meters) as well as VHF and UHF SSB.',
            'La Banda Lateral Única (SSB) es el modo de voz analógico estándar en HF porque transmite solo una banda lateral y suprime la portadora y la otra banda lateral. Frente a AM o FM, SSB ocupa menos ancho de banda (unos 2.4–3 kHz) y concentra casi toda la potencia en la señal útil, logrando mayor eficiencia. Por práctica habitual aceptada — no por regla de la FCC — se usa Banda Lateral Inferior (LSB) en 160, 75/80 y 40 metros, y Banda Lateral Superior (USB) en 14 MHz o más (20, 17, 15, 12 y 10 metros) y en SSB de VHF/UHF.',
          ),
          L(
            'Clean voice operation depends on proper transmitter setup and courteous etiquette. Adjust the transmit audio or microphone gain control to keep Automatic Level Control (ALC) within the manufacturer’s recommended range so your signal stays crisp without splatter. Using VOX (Voice-Operated Transmit) instead of Push-To-Talk (PTT) allows hands-free operation while logging or tuning. To break into an ongoing phone contact, simply say your call sign once during a pause. When a station in the contiguous 48 states calls "CQ DX," any station outside the lower 48 states — including Alaska, Hawaii, and foreign countries — may respond.',
            'Una buena operación en voz depende del ajuste correcto del transmisor y de la cortesía. Ajusta la ganancia de audio o micrófono para mantener el Control Automático de Nivel (ALC) en el rango recomendado y evitar distorsión. Usar VOX en lugar de PTT permite operar con manos libres mientras anotas o sintonizas. Para intervenir en un contacto de voz en curso, di tu indicativo una sola vez durante una pausa. Cuando una estación en los 48 estados contiguos llama "CQ DX", puede responder cualquier estación fuera de esos 48 estados (incluidos Alaska, Hawái y otros países).',
          ),
        ],
        table: {
          title: L('Standard HF & VHF/UHF Sideband Conventions', 'Convenciones estándar de banda lateral en HF y VHF/UHF'),
          headers: [
            L('Band / Mode', 'Banda / Modo'),
            L('Standard Sideband', 'Banda lateral estándar'),
            L('Why / Notes', 'Motivo / Notas'),
          ],
          rows: [
            [L('160 m, 75/80 m, 40 m voice', 'Voz en 160 m, 75/80 m y 40 m'), L('LSB', 'LSB'), L('Accepted amateur practice', 'Práctica aceptada de radioaficionados')],
            [L('60 m voice (5 MHz channels)', 'Voz en 60 m (canales de 5 MHz)'), L('USB', 'USB'), L('Required by FCC rule (≤ 2.8 kHz)', 'Exigido por regla de la FCC (≤ 2.8 kHz)')],
            [L('20 m, 17 m, 15 m, 12 m, 10 m voice', 'Voz en 20 m, 17 m, 15 m, 12 m y 10 m'), L('USB', 'USB'), L('14 MHz and higher by practice', '14 MHz y superior por práctica')],
            [L('VHF & UHF SSB voice', 'Voz SSB en VHF y UHF'), L('USB', 'USB'), L('Standard for weak-signal VHF/UHF', 'Estándar en señal débil VHF/UHF')],
            [L('RTTY via AFSK', 'RTTY mediante AFSK'), L('LSB', 'LSB'), L('170 Hz standard HF shift', 'Desplazamiento HF estándar de 170 Hz')],
            [L('FT8, FT4, JT65, JT9 via AFSK', 'FT8, FT4, JT65 y JT9 mediante AFSK'), L('USB', 'USB'), L('All HF bands use USB for WSJT modes', 'Todas las bandas HF usan USB en modos WSJT')],
          ],
        },
      },
      {
        groups: ['G2B'],
        title: L('Band Plans, Frequency Sharing, Emergencies & RACES', 'Planes de banda, uso compartido, emergencias y RACES'),
        refs: ['97.101(b)', '97.101(c)', '97.407(a)', '97.407(d)(4)'],
        body: [
          L(
            'Except during genuine emergencies, no amateur station or net ever owns priority access to any frequency. Before calling CQ on an apparently clear channel, always check by sending "QRL?" followed by your call sign on CW, or asking whether the frequency is in use followed by your call sign on phone. Leave safe spacing from neighboring signals — at least 150 to 500 Hz for CW and 2 to 3 kHz for SSB. If shifting propagation brings another station onto your frequency mid-QSO, work together to resolve the interference in a mutually acceptable manner.',
            'Salvo en emergencias reales, ninguna estación o red tiene prioridad exclusiva sobre una frecuencia. Antes de llamar CQ en un canal aparentemente libre, pregunta enviando "¿QRL?" seguido de tu indicativo en CW, o pregunta si la frecuencia está ocupada seguido de tu indicativo en voz. Mantén una separación segura respecto a señales vecinas: al menos 150 a 500 Hz en CW y 2 a 3 kHz en SSB. Si un cambio de propagación trae otra estación a tu frecuencia, resuelvan la interferencia de forma mutuamente aceptable.',
          ),
          L(
            'Good operating practice means following voluntary band plans — for example, within the 6-meter DX window (50.100–50.125 MHz), US stations in the 48 contiguous states voluntarily restrict contacts to stations outside the lower 48 states. Effective net controllers always designate a backup frequency in case of interference or poor conditions. If a station in distress ever breaks into your conversation, immediately acknowledge them and determine what assistance is needed. During disaster relief in the Radio Amateur Civil Emergency Service (RACES), only a person holding an FCC-issued amateur operator license may serve as control operator, and routine RACES drills and tests are capped at 1 hour per week without special authorization.',
            'La buena práctica implica seguir los planes voluntarios de banda: por ejemplo, en la ventana DX de 6 metros (50.100–50.125 MHz), las estaciones en los 48 estados contiguos limitan voluntariamente los contactos a estaciones fuera de dichos estados. Una buena gestión de red siempre prevé una frecuencia de respaldo ante interferencias o mala propagación. Si una estación en peligro irrumpe en tu contacto, acusa recibo de inmediato y determina qué ayuda necesita. En el servicio de emergencias civiles RACES, solo un titular de licencia de aficionado de la FCC puede actuar como operador de control, y los simulacros rutinarios no pueden exceder 1 hora por semana sin autorización especial.',
          ),
        ],
      },
      {
        groups: ['G2C'],
        title: L('CW Operating Procedures, Q-Signals & Prosigns', 'Procedimientos en CW, códigos Q y prosignos'),
        body: [
          L(
            'Morse code (CW) thrives on tight bandwidth, rhythmic courtesy, and clean tuning. Before replying to a CQ, zero beat the other station — matching your transmit frequency precisely to their received frequency so you land squarely in their narrow filter. Answer at the fastest speed you can comfortably copy, but never faster than the station calling CQ. Many transceivers support full break-in (QSK), letting the transmitting operator hear between individual code characters and elements so another station can interrupt instantly.',
            'El código Morse (CW) destaca por su reducido ancho de banda, cortesía y sintonía precisa. Antes de responder a un CQ, haz batido cero (zero beat): iguala exactamente tu frecuencia de transmisión a la de la señal recibida para caer justo dentro de su filtro estrecho. Responde a la mayor velocidad que puedas copiar con comodidad, pero nunca más rápido que quien llamó CQ. Muchos transceptores ofrecen recepción entre signos (full break-in o QSK), permitiendo escuchar entre caracteres y elementos individuales del código.',
          ),
          L(
            'Standard CW shorthand keeps contacts crisp across languages. Adding the letter "C" to an RST report (such as 599C) alerts the other operator that their transmitter has a chirpy or unstable signal. Two-letter prosigns run together without inter-character spacing — such as KN (turn over strictly to a specific station) and AR (end of a formal message) — while three-letter Q-signals act as questions when followed by a question mark and statements without one.',
            'Las abreviaturas estándar de CW agilizan contactos entre idiomas. Añadir la letra "C" al reporte RST (por ejemplo, 599C) advierte al corresponsal de una señal con gorjeo (chirp) o inestable. Los prosignos de dos letras se envían unidos sin espacio entre caracteres — como KN (ceder el turno solo a una estación específica) y AR (fin de un mensaje formal) —, mientras que los códigos Q funcionan como pregunta con signo de interrogación y como afirmación sin él.',
          ),
        ],
        table: {
          title: L('High-Yield CW Q-Signals & Prosigns', 'Códigos Q y prosignos esenciales en CW'),
          headers: [
            L('Signal', 'Señal'),
            L('Meaning on the Air', 'Significado al aire'),
          ],
          rows: [
            [L('QRL?', '¿QRL?'), L('“Are you busy?” / “Is this frequency in use?”', '«¿Estás ocupado?» / «¿Está en uso esta frecuencia?»')],
            [L('QRS?', '¿QRS?'), L('Request to send slower (“Shall I send slower?”)', 'Solicitud de transmitir más despacio')],
            [L('QRN', 'QRN'), L('Troubled by static (natural atmospheric noise)', 'Molestado por estática (ruido atmosférico natural)')],
            [L('QSL', 'QSL'), L('I have received and understood (acknowledgment)', 'He recibido y comprendido (confirmación)')],
            [L('QRV', 'QRV'), L('I am ready to receive', 'Estoy listo para recibir')],
            [L('KN', 'KN'), L('Listening only for a specific station or stations', 'Escuchando únicamente a una o varias estaciones específicas')],
            [L('AR', 'AR'), L('End of a formal message', 'Fin de un mensaje formal')],
            [L('RST + C', 'RST + C'), L('Chirpy or unstable CW signal', 'Señal CW con chirp (gorjeo) o inestable')],
          ],
        },
      },
      {
        groups: ['G2D'],
        title: L('Volunteer Monitor Program & HF Operations', 'Programa de Monitores Voluntarios y operación en HF'),
        body: [
          L(
            'The Volunteer Monitor (VM) Program enlists amateur volunteers to monitor the airwaves for rules violations, encouraging operators to self-regulate and comply with FCC rules. If a stuck continuous carrier holds a repeater open, Volunteer Monitors localize the transmitter by comparing directional beam headings on the repeater input from multiple home locations.',
            'El Programa de Monitores Voluntarios (VM) recluta radioaficionados para vigilar el espectro ante infracciones y fomentar la autorregulación y el cumplimiento de la FCC. Si una portadora continua mantiene abierto un repetidor, los Monitores Voluntarios localizan la fuente comparando marcaciones direccionales en la entrada del repetidor desde varias ubicaciones.',
          ),
          L(
            'To call any HF station, repeat "CQ" a few times, say "this is," give your call sign a few times (using the NATO Phonetic Alphabet — Alpha, Bravo, Charlie, Delta — when noisy), pause to listen, and repeat as needed. Signal reports come at the start of an HF QSO so each station can operate according to conditions. An azimuthal projection map shows true bearings and distances from one location; for a long-path contact, point your beam 180° from the short-path heading.',
            'Para buscar cualquier contacto HF, repite "CQ" varias veces, di "this is", da tu indicativo varias veces (usando el alfabeto fonético OTAN — Alpha, Bravo, Charlie, Delta — si hay ruido), escucha en pausa y repite si hace falta. Los reportes se intercambian al inicio para adaptar la operación a las condiciones. Un mapa acimutal muestra rumbos y distancias reales desde una ubicación; para paso largo, apunta la antena a 180° del paso corto.',
          ),
          L(
            'During HF contests, you must still identify your station according to normal FCC regulations. Many amateurs keep a station log to help reply if the FCC requests information about their station, and many enjoy QRP — low-power transmit operation.',
            'En concursos de HF debes identificar tu estación según las reglas normales de la FCC. Muchos operadores llevan un libro de guardia para responder si la FCC solicita datos de su estación, y muchos disfrutan QRP: operación en baja potencia.',
          ),
        ],
      },
      {
        groups: ['G2E'],
        title: L('HF & VHF Digital Mode Operating Procedures', 'Procedimientos de operación en modos digitales HF y VHF'),
        body: [
          L(
            'Digital sound-card modes let modest stations achieve remarkable reach on HF, especially in the popular 20-meter digital sub-band from 14.070 to 14.100 MHz. Classic RTTY via Audio Frequency-Shift Keying (AFSK) uses LSB by convention with a 170 Hz shift between mark and space tones; if an apparently tuned-in RTTY or FSK signal prints gibberish, check for reversed mark/space polarity, the wrong baud rate, or the wrong sideband. Modern weak-signal modes — JT65, JT9, FT4, and FT8 — standardize on USB across every band.',
            'Los modos digitales por tarjeta de sonido ofrecen un alcance extraordinario en HF, sobre todo en el subsegmento digital de 20 metros entre 14.070 y 14.100 MHz. El RTTY clásico mediante AFSK usa LSB por convención con un desplazamiento de 170 Hz entre tonos de marca y espacio; si una señal RTTY/FSK bien sintonizada no decodifica, revisa si los tonos están invertidos, si elegiste mal la velocidad (baudios) o si estás en la banda lateral equivocada. Los modos modernos de señal débil — JT65, JT9, FT4 y FT8 — estandarizan el uso de USB en todas las bandas.',
          ),
          L(
            'FT8 (commonly found around 14.074–14.077 MHz on 20 meters) uses synchronized 15-second transmit/receive cycles, so your computer clock must stay accurate to within roughly 1 second. Good FT8 practice when answering a CQ is to pick a clear audio frequency inside the alternate time slot rather than transmitting on top of the calling station. For emergency and off-grid email, Winlink provides a packet-based amateur wireless network on both VHF and HF to exchange internet email via Remote Message Servers — also called Gateways — which you reach by sending a connect message on the gateway’s published frequency.',
            'FT8 (ubicado habitualmente alrededor de 14.074–14.077 MHz en 20 metros) emplea ciclos sincronizados de 15 segundos, por lo que el reloj de tu computadora debe tener una precisión cercana a 1 segundo. Una buena práctica al responder un CQ en FT8 es elegir una frecuencia libre en el intervalo de tiempo alterno en lugar de transmitir sobre la estación que llama. Para correo electrónico de emergencia, Winlink ofrece una red inalámbrica de radio por paquetes en VHF y HF que enlaza con correo de internet mediante servidores remotos llamados Gateways, a los que se conecta transmitiendo un mensaje de conexión en su frecuencia publicada.',
          ),
          L(
            'Winlink links frequently run over VARA (a high-throughput digital modem protocol used with Winlink) or PACTOR. PACTOR sessions are strictly one-to-one, so a third station cannot join an existing PACTOR contact. Interference to either PACTOR or VARA causes telltale ARQ symptoms: frequent retries or timeouts, long pauses during transfer, or complete failure to establish a connection. At VHF/UHF and microwave frequencies, Amateur Radio Emergency Data Network (AREDN) mesh networks deliver high-speed IP data services for emergencies and community events.',
            'Los enlaces Winlink suelen utilizar VARA (un protocolo digital rápido usado con Winlink) o PACTOR. Las sesiones PACTOR se limitan estrictamente a dos estaciones, por lo que no es posible unirse a un contacto PACTOR ya establecido. La interferencia sobre PACTOR o VARA produce síntomas típicos: reintentos frecuentes o tiempos agotados, pausas largas en la transmisión del mensaje o imposibilidad de establecer conexión. En bandas superiores, las redes malladas AREDN brindan servicios de datos de alta velocidad durante emergencias o eventos comunitarios.',
          ),
        ],
        table: {
          title: L('HF & Emergency Digital Modes Quick Reference', 'Referencia rápida de modos digitales en HF y emergencias'),
          headers: [
            L('Mode / Network', 'Modo / Red'),
            L('Sideband / Spec', 'Banda lateral / Parámetro'),
            L('Key Operating Detail', 'Detalle operativo clave'),
          ],
          rows: [
            [L('RTTY (AFSK)', 'RTTY (AFSK)'), L('LSB · 170 Hz shift', 'LSB · 170 Hz de desplazamiento'), L('Check mark/space, baud rate & sideband', 'Revisar marca/espacio, baudios y banda lateral')],
            [L('FT8 / FT4 / JT65 / JT9', 'FT8 / FT4 / JT65 / JT9'), L('USB · ≤ 1 s clock accuracy', 'USB · reloj preciso a ≤ 1 s'), L('20 m FT8 ≈ 14.074–14.077 MHz; reply on clear freq in alternate slot', 'FT8 20 m ≈ 14.074–14.077 MHz; responder en frecuencia libre e intervalo alterno')],
            [L('Winlink / VARA', 'Winlink / VARA'), L('VHF & HF email via Gateway', 'Correo VHF y HF vía Gateway'), L('VARA is a Winlink protocol; connect on published freq', 'VARA es protocolo de Winlink; conectar en frecuencia publicada')],
            [L('PACTOR', 'PACTOR'), L('2-station ARQ link only', 'Enlace ARQ solo entre 2 estaciones'), L('Cannot join active QSO; QRM causes retries/pauses/timeouts', 'No se puede unir a un QSO activo; QRM causa reintentos/pausas')],
            [L('AREDN Mesh', 'Red mallada AREDN'), L('High-speed microwave/UHF IP', 'IP de alta velocidad en UHF/microondas'), L('High-speed data for emergencies & community events', 'Datos de alta velocidad en emergencias y eventos comunitarios')],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('SSB sideband rule of thumb', 'Regla práctica de SSB'),
        text: L('LSB on 160/75/40 m, USB on 14 MHz+ and VHF/UHF — by amateur practice. RTTY AFSK uses LSB (170 Hz); FT8/FT4/JT modes use USB.', 'LSB en 160/75/40 m, USB en 14 MHz+ y VHF/UHF por costumbre. RTTY AFSK usa LSB (170 Hz); FT8/FT4/JT usan USB.'),
      },
      {
        label: L('Spacing & frequency check', 'Separación y canal libre'),
        text: L('Ask QRL? + call (CW) or if in use + call (phone); space 150–500 Hz for CW and 2–3 kHz for SSB. No station has priority except in emergencies.', 'Pregunta ¿QRL? + indicativo (CW) o si está en uso + indicativo (voz); separa 150–500 Hz en CW y 2–3 kHz en SSB. Nadie tiene prioridad salvo emergencias.'),
      },
      {
        label: L('CW essentials', 'Esenciales de CW'),
        text: L('QSK = hear between elements; zero beat = match RX frequency; RST + C = chirp; KN = specific station only; AR = end of formal message.', 'QSK = escuchar entre elementos; batido cero = igualar frecuencia RX; RST + C = chirp; KN = solo estación específica; AR = fin de mensaje formal.'),
      },
      {
        label: L('Long-path & DX', 'Paso largo y DX'),
        text: L('Long-path heading is 180° from short-path; azimuthal maps show true bearings from one QTH; lower-48 “CQ DX” invites anyone outside the lower 48.', 'El paso largo está a 180° del paso corto; los mapas acimutales muestran rumbos reales desde un QTH; “CQ DX” desde los 48 estados invita al exterior.'),
      },
      {
        label: L('FT8 & Winlink', 'FT8 y Winlink'),
        text: L('FT8 needs ~1 s clock sync and lives around 14.074–14.077 MHz; Winlink Gateways (RMS) route email over VHF/HF using protocols like VARA or 2-station PACTOR.', 'FT8 exige reloj con precisión de ~1 s y opera cerca de 14.074–14.077 MHz; los Gateways Winlink envían correo en VHF/HF con VARA o PACTOR de 2 estaciones.'),
      },
    ],
    watchOut: L(
      'Don’t confuse RTTY (AFSK on LSB) with FT8/JT modes (AFSK on USB) — that’s one of the most frequent General exam mix-ups. Also keep QRN (natural static) separate from QRM (human-made interference), and remember that RACES drills are limited to 1 hour per week without special authorization.',
      'No confundas RTTY (AFSK en LSB) con FT8/JT (AFSK en USB): es uno de los errores más frecuentes del examen General. Distingue también QRN (estática natural) de QRM (interferencia artificial), y recuerda que los simulacros RACES se limitan a 1 hora semanal sin autorización especial.',
    ),
    callout: L(
      'LSB below 10 MHz and for RTTY; USB at 14 MHz+ and for FT8; always ask before transmitting.',
      'LSB por debajo de 10 MHz y en RTTY; USB desde 14 MHz y en FT8; pregunta siempre antes de transmitir.',
    ),
  },
  {
    subelementId: 'G3',
    poolId: 'general',
    minutes: 8,
    overview: L(
      'HF communication turns Earth’s upper atmosphere into a giant natural mirror driven by solar weather. In this subelement you will learn how sunspots, solar flares, geomagnetic indices, MUF/LUF boundaries, ionospheric layers, HF scatter, and NVIS govern which bands open and when.',
      'La comunicación en HF convierte la atmósfera superior en un espejo natural impulsado por el clima solar. En este subelemento aprenderás cómo las manchas solares, llamaradas, índices geomagnéticos, MUF/LUF, capas ionosféricas, dispersión HF y NVIS determinan qué bandas se abren y cuándo.',
    ),
    sections: [
      {
        groups: ['G3A'],
        title: L('Solar Activity, Solar Indices & Geomagnetic Storms', 'Actividad solar, índices solares y tormentas geomagnéticas'),
        body: [
          L(
            'Solar ultraviolet radiation ionizes Earth’s upper atmosphere, enabling HF skywave refraction. Higher sunspot numbers — tracked daily alongside the Solar Flux Index (SFI), a measure of solar radio output at a 10.7 cm wavelength — indicate stronger ionization and a higher probability of worldwide openings on the upper HF bands. During low solar activity, 15, 12, and 10 meters become the least reliable bands for long-distance DX, whereas 20 meters generally supports worldwide daytime propagation at any point in the 11-year solar cycle. Because the Sun’s surface layers rotate around its axis roughly every 26 to 28 days, active regions return on a 26- to 28-day propagation cycle.',
            'La radiación ultravioleta solar ioniza la atmósfera superior y permite la refracción ionosférica en HF. Un mayor número de manchas solares — seguido junto al Índice de Flujo Solar (SFI), que mide la radiación solar a 10.7 cm de longitud de onda — indica mayor ionización y mejor propagación en las bandas altas de HF. Con baja actividad solar, 15, 12 y 10 metros son las bandas menos confiables para DX, mientras que 20 metros suele sostener propagación mundial diurna en cualquier punto del ciclo solar. Como las capas superficiales del Sol rotan sobre su eje cada 26 a 28 días, las condiciones de HF muestran un ciclo periódico de 26 a 28 días.',
          ),
          L(
            'Solar eruptions strike Earth in two distinct waves. First, bursts of ultraviolet and X-ray radiation from a solar flare arrive at the speed of light in about 8 minutes, triggering a Sudden Ionospheric Disturbance (SID) that disrupts daytime HF — absorbing lower frequencies far more severely than higher frequencies. Second, charged particles from a Coronal Mass Ejection (CME) take 15 hours to several days to arrive, and particles from solar coronal holes similarly disturb HF communication by igniting a geomagnetic storm (a temporary disturbance in Earth’s magnetic field). Geomagnetic storms degrade high-latitude HF paths, though high geomagnetic activity can create auroras capable of reflecting VHF signals. Operators track magnetic turbulence with the K-index (short-term stability) and A-index (long-term stability).',
            'Las erupciones solares golpean la Tierra en dos oleadas. Primero, los rayos X y ultravioleta de una llamarada solar llegan en unos 8 minutos a la velocidad de la luz y causan una Perturbación Ionosférica Súbita (SID) que interrumpe la propagación diurna, afectando más a las frecuencias bajas que a las altas. Segundo, las partículas cargadas de una Eyección de Masa Coronal (CME) tardan entre 15 horas y varios días, y junto con las partículas de los agujeros coronales perturban la comunicación HF al provocar una tormenta geomagnética (alteración temporal del campo magnético terrestre). Estas tormentas degradan el HF en latitudes altas, pero pueden generar auroras que reflejan señales VHF. La estabilidad geomagnética se mide con el índice K (corto plazo) y el índice A (largo plazo).',
          ),
        ],
        table: {
          title: L('Solar & Geomagnetic Metrics and Space-Weather Timing', 'Índices solares, geomagnéticos y tiempos del clima espacial'),
          headers: [
            L('Index / Event', 'Índice / Fenómeno'),
            L('What It Measures / Timing', 'Qué mide / Tiempo de llegada'),
            L('Propagation Impact', 'Impacto en la propagación'),
          ],
          rows: [
            [L('Solar Flux Index (SFI)', 'Índice de Flujo Solar (SFI)'), L('Solar radio flux at 10.7 cm wavelength', 'Radiación solar a 10.7 cm de longitud de onda'), L('Higher SFI favors 15, 12 & 10 m DX', 'Mayor SFI favorece DX en 15, 12 y 10 m')],
            [L('Sun’s rotation cycle', 'Rotación solar'), L('26- to 28-day period', 'Ciclo de 26 a 28 días'), L('Periodic recurrence of HF conditions', 'Repetición periódica de condiciones HF')],
            [L('Solar flare (UV / X-ray)', 'Llamarada solar (UV / rayos X)'), L('~8 minutes (speed of light)', '~8 minutos (velocidad de la luz)'), L('Daytime SID; hits lower HF bands hardest', 'SID diurna; afecta más a las bandas HF bajas')],
            [L('CME / Coronal hole particles', 'CME / Partículas de agujero coronal'), L('15 hours to several days', '15 horas a varios días'), L('Geomagnetic storm; degrades high-latitude HF', 'Tormenta geomagnética; degrada HF en latitudes altas')],
            [L('K-index / A-index', 'Índice K / Índice A'), L('K = short-term · A = long-term geomagnetic stability', 'K = corto plazo · A = largo plazo geomagnético'), L('Low values = quiet HF; high values = VHF aurora', 'Valores bajos = HF estable; altos = aurora VHF')],
          ],
        },
      },
      {
        groups: ['G3B'],
        title: L('MUF, LUF, Skip Hops & Propagation Forecasting', 'MUF, LUF, saltos ionosféricos y verificación de propagación'),
        body: [
          L(
            'Every point-to-point HF skywave path sits inside a frequency window bounded by two limits. The Maximum Usable Frequency (MUF) is the highest frequency that refracts back to Earth between two specific locations; it varies with path distance and location, time of day and season, and solar radiation or ionospheric disturbances. The Lowest Usable Frequency (LUF) is the lowest frequency that survives ionospheric absorption with usable strength. Radio waves below the MUF and above the LUF refract back to Earth, whereas waves below the LUF are attenuated before reaching the receiver. If the LUF rises above the MUF, ordinary skywave communication is impossible on that path.',
            'Todo enlace ionosférico punto a punto en HF opera dentro de una ventana limitada por dos frecuencias. La Frecuencia Máxima Utilizable (MUF) es la frecuencia más alta que se refracta hacia la Tierra entre dos puntos dados, y depende de la distancia y ubicación del trayecto, la hora y estación, y la radiación solar o perturbaciones ionosféricas. La Frecuencia Mínima Utilizable (LUF) es la más baja que supera la absorción ionosférica. Las ondas entre la LUF y la MUF se refractan de vuelta a la Tierra, mientras que las inferiores a la LUF se atenúan antes de llegar. Si la LUF supera a la MUF, la comunicación ionosférica ordinaria es imposible en ese trayecto.',
          ),
          L(
            'Because ionospheric absorption drops sharply as frequency rises, operating just below the MUF yields the least attenuation for long-distance skip. One single ionospheric hop normally spans up to about 1,200 miles via the E region and about 2,500 miles via the higher F2 region. When propagation allows a signal to reach your receiver via both short-path and long-path routes simultaneously, the longer travel time produces a slightly delayed echo. During summer months, thunderstorms generate high levels of atmospheric noise (static) on the lower HF bands. To check real-time propagation directly from your own station, transmit a test signal and check an internet network of automated receiving stations (such as Reverse Beacon Network, PSK Reporter, or WSPRnet).',
            'Como la absorción ionosférica disminuye al subir la frecuencia, operar justo por debajo de la MUF ofrece la menor atenuación en saltos de larga distancia. Un solo salto suele cubrir hasta unas 1,200 millas mediante la región E y hasta unas 2,500 millas mediante la región F2. Cuando una señal llega simultáneamente por paso corto y paso largo, la diferencia de recorrido produce un eco ligeramente retardado. En verano, las tormentas eléctricas generan altos niveles de ruido atmosférico (estática) en las bandas HF bajas. Para comprobar en tiempo real la propagación desde tu estación, utiliza una red en internet de estaciones receptoras automáticas que muestran dónde se escuchan tus transmisiones.',
          ),
        ],
      },
      {
        groups: ['G3C'],
        title: L('Ionospheric Layers, Critical Angle, HF Scatter & NVIS', 'Capas ionosféricas, ángulo crítico, dispersión HF y NVIS'),
        body: [
          L(
            'The ionosphere is organized into distinct altitude regions with very different roles. Closest to Earth’s surface lies the D region, which forms only in sunlight and heavily absorbs signals below 10 MHz — making daytime DX difficult on 40, 60, 80, and 160 meters until sunset allows the D region to dissipate. Higher up sits the E region, and above that the F1 and F2 layers. Because the F2 region is the highest layer, skywave hops off F2 cover much longer distances per hop than lower layers.',
            'La ionosfera se divide en regiones de distinta altitud con comportamientos muy diferentes. La más cercana a la superficie terrestre es la región D, presente solo de día, que absorbe intensamente las señales por debajo de 10 MHz; por eso el DX diurno en 40, 60, 80 y 160 metros resulta difícil hasta que anochece y la región D desaparece. Más arriba se encuentra la región E y, sobre ella, las capas F1 y F2. Al ser la región F2 la más alta, los saltos vía F2 cubren distancias mucho mayores que los de otras capas.',
          ),
          L(
            'Two geometric limits govern whether a wave returns to Earth or escapes into space. At a given incidence angle, the critical frequency is the highest frequency refracted back to Earth. For a given frequency and ionospheric state, the critical angle is the highest takeoff (elevation) angle that still returns to Earth; steeper waves punch straight through. Deliberately launching lower-frequency HF or MF signals at very high elevation angles — below the vertical critical frequency — creates Near Vertical Incidence Skywave (NVIS) propagation, delivering reliable short-distance regional coverage right over hills with no skip zone.',
            'Dos límites geométricos deciden si una onda regresa a la Tierra o escapa al espacio. Para un ángulo de incidencia dado, la frecuencia crítica es la frecuencia más alta refractada de vuelta a la Tierra. Para una frecuencia y condición ionosférica dadas, el ángulo crítico es el mayor ángulo de despegue que todavía regresa a la Tierra; ángulos más verticales atraviesan la ionosfera. Emitir señales de MF o HF baja a ángulos de elevación muy altos crea la propagación de onda celeste de incidencia casi vertical (NVIS), logrando comunicaciones regionales de corta distancia sin zona de silencio.',
          ),
          L(
            'Normally, no ordinary skywave lands inside the skip zone between groundwave range and the first skywave landing point. However, HF scatter bends a small fraction of signal energy back into the skip zone across several slightly different paths. That multipath arrival explains why HF scatter signals in the skip zone are typically weak and have a distinctive fluttering, distorted sound.',
            'Normalmente ninguna onda celeste ordinaria cae dentro de la zona de salto (skip zone), entre el alcance de la onda terrestre y el primer aterrizaje ionosférico. Sin embargo, la dispersión HF (scatter) desvía una pequeña fracción de energía hacia la zona de salto por múltiples trayectos distintos. Esa llegada multitrayecto explica por qué las señales por dispersión HF son generalmente débiles y presentan un sonido distorsionado con aleteo (flutter).',
          ),
        ],
        table: {
          title: L('Ionospheric Regions & Key Characteristics', 'Regiones ionosféricas y características principales'),
          headers: [
            L('Region', 'Región'),
            L('Relative Altitude', 'Altitud relativa'),
            L('Primary Effect on HF Signals', 'Efecto principal en señales HF'),
          ],
          rows: [
            [L('D region', 'Región D'), L('Lowest (closest to Earth)', 'Más baja (más cercana a la Tierra)'), L('Daytime only; absorbs < 10 MHz (40–160 m)', 'Solo de día; absorbe < 10 MHz (40–160 m)')],
            [L('E region', 'Región E'), L('Middle (~100 km)', 'Media (~100 km)'), L('Max single hop ≈ 1,200 miles; Sporadic-E', 'Salto único máx. ≈ 1,200 millas; E esporádica')],
            [L('F1 / F2 regions', 'Regiones F1 / F2'), L('Highest (F2 is highest)', 'Más alta (F2 es la superior)'), L('Longest DX hops (F2 max ≈ 2,500 miles); merges at night', 'Saltos DX más largos (F2 máx. ≈ 2,500 millas); se fusionan de noche')],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('8 minutes vs. 15+ hours', '8 minutos vs. 15+ horas'),
        text: L('Solar flare UV/X-rays arrive in ~8 minutes causing daytime SIDs (worst on low bands); CME particles arrive in 15 hours to several days causing geomagnetic storms.', 'Los rayos X/UV de llamaradas llegan en ~8 minutos causando SID diurnas (peor en bandas bajas); las CME tardan de 15 horas a días causando tormentas geomagnéticas.'),
      },
      {
        label: L('SFI, K & A indices', 'Índices SFI, K y A'),
        text: L('SFI measures 10.7 cm solar radiation; K-index measures short-term and A-index measures long-term geomagnetic stability. Solar rotation repeats HF trends every 26–28 days.', 'El SFI mide radiación solar a 10.7 cm; el índice K mide estabilidad geomagnética a corto plazo y el A a largo plazo. La rotación solar repite tendencias cada 26–28 días.'),
      },
      {
        label: L('Sweet spot & hop ranges', 'Punto óptimo y saltos'),
        text: L('Best DX frequency is just below the MUF; if LUF > MUF, ordinary skywave fails. Single-hop max: ~1,200 mi (E) and ~2,500 mi (F2).', 'La mejor frecuencia DX está justo debajo de la MUF; si LUF > MUF, falla la onda celeste. Salto máximo: ~1,200 millas (E) y ~2,500 millas (F2).'),
      },
      {
        label: L('D-layer absorption', 'Absorción de la capa D'),
        text: L('The D region is closest to Earth and absorbs signals below 10 MHz (40, 60, 80, 160 m) during daylight hours.', 'La región D es la más cercana a la Tierra y absorbe señales por debajo de 10 MHz (40, 60, 80 y 160 m) durante el día.'),
      },
      {
        label: L('Scatter vs. NVIS', 'Dispersión vs. NVIS'),
        text: L('HF scatter delivers weak, fluttering/distorted multipath signals into the skip zone; NVIS uses high-angle MF/HF waves for short-distance coverage.', 'La dispersión HF lleva señales débiles y con aleteo a la zona de salto; NVIS usa ondas MF/HF de ángulo alto para cobertura regional corta.'),
      },
    ],
    watchOut: L(
      'Watch two classic swaps: K-index is short-term while A-index is long-term (think “K = Quick, A = Average/All-day”), and 20 meters works worldwide during daylight at ANY point in the solar cycle — unlike 15, 12, and 10 meters, which fade during solar minimum.',
      'Cuidado con dos confusiones clásicas: el índice K mide corto plazo y el índice A mide largo plazo (recuerda: A = promedio diario), y 20 metros ofrece propagación mundial diurna en CUALQUIER punto del ciclo solar, a diferencia de 15, 12 y 10 metros que decaen en mínimo solar.',
    ),
    callout: L(
      'Aim just below the MUF for low loss, avoid D-layer daytime absorption below 10 MHz, and separate 8 min flares from 15+ hr CMEs.',
      'Opera justo bajo la MUF, recuerda la absorción diurna de la capa D (< 10 MHz) y 8 min (llamarada) vs. 15+ h (CME).',
    ),
  },
  {
    subelementId: 'G4',
    poolId: 'general',
    minutes: 10,
    overview: L(
      'Putting a clean, reliable HF signal on the air requires mastering your transceiver controls, test gear, station grounding, and band-edge math. This subelement also covers troubleshooting RFI in consumer electronics, configuring mobile HF rigs, and powering portable stations with solar panels and LiFePO₄ batteries.',
      'Poner al aire una señal HF limpia y confiable exige dominar los controles del transceptor, instrumentos de prueba, puesta a tierra y cálculos de borde de banda. Este subelemento también abarca interferencias en equipos domésticos, estaciones móviles HF y energía solar con baterías LiFePO₄.',
    ),
    sections: [
      {
        groups: ['G4A'],
        title: L('Transceiver, Amplifier & Station Controls', 'Controles de transceptor, amplificador y estación'),
        body: [
          L(
            'Modern HF transceivers pack specialized receiver tools to dig weak signals out of interference. A notch filter slices out annoying steady carriers inside the passband, while switching to the opposite ("reverse") sideband on CW flips the filter skirt to reject an interfering adjacent station. A noise blanker fights ignition or pulse noise by briefly reducing receiver gain during each noise spike, whereas turning digital noise reduction (NR) too high distorts the wanted signal. When strong local signals threaten receiver overload, engage the receive attenuator; for split-frequency DXing (transmitting on one frequency and listening on another), use the dual-VFO feature.',
            'Los transceptores HF modernos incorporan herramientas clave contra la interferencia. Un filtro notch elimina portadoras molestas dentro de la banda pasante, mientras que usar la banda lateral opuesta («inversa») en CW invierte la pendiente del filtro para rechazar señales adyacentes. El supresor de ruido (noise blanker) reduce brevemente la ganancia del receptor durante cada pulso de ruido, mientras que subir demasiado la reducción de ruido (NR) distorsiona la señal recibida. Usa el atenuador de recepción para evitar sobrecarga por señales muy fuertes, y el doble VFO para transmitir en una frecuencia y escuchar en otra.',
          ),
          L(
            'On the transmit side, an electronic keyer automatically forms timed CW dots and dashes, and an antenna tuner maximizes power transfer from transmitter to feed line. When using an external vacuum-tube RF power amplifier, adjust the TUNE control for a pronounced dip in plate current, then set the LOAD (or COUPLING) control for desired output power without exceeding maximum allowable plate current. Delaying RF output briefly after activating the amplifier keying line gives internal T/R relays time to switch safely without hot-switching. Automatic Level Control (ALC) prevents excessive drive into an RF amplifier, but must stay inactive during AFSK data transmissions because ALC action distorts digital signals.',
            'En transmisión, un manipulador electrónico genera automáticamente puntos y rayas de CW, y un acoplador de antena maximiza la transferencia de potencia del transmisor a la línea de alimentación. Al ajustar un amplificador lineal a válvulas, el control TUNE se ajusta hasta obtener una caída pronunciada (dip) de la corriente de placa, y LOAD (o COUPLING) para lograr la potencia deseada sin exceder la corriente máxima de placa. Retardar ligeramente la salida de RF tras activar la línea de conmutación da tiempo al relé del amplificador para conmutar la antena. El ALC evita la sobreexcitación en amplificadores, pero debe permanecer inactivo en datos AFSK porque distorsiona la señal.',
          ),
        ],
        table: {
          title: L('Essential HF Station & Amplifier Controls', 'Controles esenciales de estación y amplificador HF'),
          headers: [
            L('Control / Stage', 'Control / Etapa'),
            L('Primary Function', 'Función principal'),
            L('Key Operating Tip', 'Consejo operativo clave'),
          ],
          rows: [
            [L('Notch filter', 'Filtro notch'), L('Attenuates steady carriers in passband', 'Atenúa portadoras fijas en la banda pasante'), L('Best against tones/heterodynes', 'Ideal contra tonos o heterodinos')],
            [L('Noise blanker / NR', 'Noise blanker / NR'), L('NB cuts gain on pulses; NR filters noise', 'NB baja ganancia en pulsos; NR filtra ruido'), L('Excess NR distorts received audio', 'Demasiado NR distorsiona el audio')],
            [L('Receive attenuator', 'Atenuador de RX'), L('Prevents overload from strong signals', 'Evita sobrecarga por señales fuertes'), L('Use on noisy low bands or near strong TX', 'Úsalo en bandas bajas ruidosas o cerca de TX fuertes')],
            [L('Tube PA TUNE / LOAD', 'TUNE / LOAD de PA a válvulas'), L('Resonates tank / sets output coupling', 'Resuena el circuito tanque / acopla salida'), L('TUNE = plate current dip; LOAD = target power ≤ max plate I', 'TUNE = mínimo (dip) de I placa; LOAD = potencia sin exceder I máx.')],
            [L('ALC & TX relay delay', 'ALC y retardo de relé TX'), L('Prevents overdrive / avoids hot-switching', 'Evita sobreexcitación / evita conmutación en caliente'), L('Keep ALC inactive for AFSK digital modes', 'Mantener ALC inactivo en modos digitales AFSK')],
          ],
        },
      },
      {
        groups: ['G4B'],
        title: L('Bench & RF Test Equipment', 'Equipos de prueba de banco y RF'),
        body: [
          L(
            'Choosing the right test instrument turns guesswork into diagnosis. An oscilloscope contains both horizontal and vertical channel amplifiers and excels over a digital voltmeter because it displays complex time-varying waveforms. It is the ideal instrument for checking a CW transmitter’s keying waveform (rise/fall shape and key clicks) and viewing an SSB RF envelope pattern by feeding the transmitter’s attenuated RF output into the vertical input. To verify SSB transmitter linearity, inject two non-harmonically related audio tones — a two-tone test — and inspect the resulting clean scalloped envelope on the scope.',
            'Elegir el instrumento adecuado convierte las conjeturas en diagnósticos precisos. Un osciloscopio contiene amplificadores de canal horizontal y vertical, y supera al voltímetro digital al permitir medir formas de onda complejas. Es el mejor instrumento para verificar la forma de onda de manipulación de un transmisor CW y observar la envolvente de RF conectando la salida atenuada del transmisor a su entrada vertical. Para analizar la linealidad de un transmisor SSB se realiza una prueba de dos tonos inyectando dos señales de audio no relacionadas armónicamente.',
          ),
          L(
            'Every voltmeter is designed with high input impedance so it draws minimal current and decreases loading on the circuit under test. A digital multimeter (DMM) offers higher precision than an analog meter, while an analog multimeter remains preferred when peaking or nulling a circuit for maximum or minimum values because needle motion is immediate to read. For antenna work, a directional wattmeter compares forward and reflected power to determine SWR. A handheld antenna analyzer connects directly to the antenna and feed line for SWR sweeps and can also measure coaxial cable impedance — just watch out for strong nearby transmitters, whose coupled RF power can corrupt the analyzer’s SWR readings.',
            'Todo voltímetro se diseña con alta impedancia de entrada para reducir la carga sobre el circuito medido. Un multímetro digital (DMM) ofrece mayor precisión que uno analógico, pero el multímetro analógico sigue prefiriéndose al ajustar circuitos para máximos o mínimos porque el movimiento de la aguja se sigue con facilidad. En pruebas de antenas, un vatímetro direccional permite determinar la ROE (SWR). Un analizador de antenas se conecta a la antena y línea de alimentación para medir SWR y también puede medir la impedancia del cable coaxial, aunque señales fuertes de transmisores cercanos pueden interferir con sus lecturas.',
          ),
        ],
        table: {
          title: L('Test Equipment Selection Guide', 'Guía de selección de instrumentos de prueba'),
          headers: [
            L('Instrument', 'Instrumento'),
            L('Best Used For', 'Mejor uso'),
            L('Key Detail / Watch-Out', 'Detalle clave / Precaución'),
          ],
          rows: [
            [L('Oscilloscope', 'Osciloscopio'), L('Complex waveforms, CW keying, RF envelope', 'Ondas complejas, manipulación CW, envolvente RF'), L('Has H & V amplifiers; feed attenuated RF to V input', 'Tiene amplificadores H y V; RF atenuada a entrada V')],
            [L('Two-tone test', 'Prueba de dos tonos'), L('SSB transmitter linearity', 'Linealidad de transmisor SSB'), L('Uses 2 non-harmonically related audio tones', 'Usa 2 tonos de audio no armónicos entre sí')],
            [L('DMM vs. Analog meter', 'DMM vs. analógico'), L('DMM = precision · Analog = peaking/nulling', 'DMM = precisión · Analógico = máximos/mínimos'), L('High input Z prevents circuit loading', 'Alta Z de entrada evita cargar el circuito')],
            [L('Directional wattmeter', 'Vatímetro direccional'), L('Forward/reflected power & SWR', 'Potencia directa/reflejada y SWR'), L('Measures inline during transmit', 'Mide en línea durante la transmisión')],
            [L('Antenna analyzer', 'Analizador de antenas'), L('SWR sweeps & coax impedance', 'Barridos de SWR e impedancia de coaxial'), L('Connect antenna + feed line; strong local TX skews SWR', 'Conectar antena y línea; TX fuertes cercanos alteran SWR')],
          ],
        },
      },
      {
        groups: ['G4C'],
        title: L('RFI Troubleshooting, Grounding & Bonding', 'Interferencias RF, puesta a tierra y equipotencialidad'),
        body: [
          L(
            'When RF enters consumer audio gear, the symptom gives away the source: an SSB phone signal rectifies into distorted speech, whereas a CW transmitter produces on-and-off humming or clicking. Wideband noise spanning many frequencies often traces back to arcing at a poor electrical connection (such as corroded power-line hardware). Inside audio circuits, adding a bypass capacitor shunts stray RF harmlessly to ground; on interconnecting audio cables, snapping a ferrite choke over the cable suppresses common-mode RF current flowing along the shield.',
            'Cuando la RF entra en equipos domésticos de audio, el sonido delata el origen: una señal SSB de voz se oye como habla distorsionada, mientras que un transmisor CW produce un zumbido o chasquido intermitente. Una interferencia que cubre un amplio rango de frecuencias suele deberse a arcos eléctricos en una mala conexión. En circuitos de audio, un capacitor de desacoplo (bypass) deriva la RF a tierra; en cables de audio, colocar una ferrita (choque) reduce la interferencia causada por corrientes de modo común.',
          ),
          L(
            'Good station grounding protects against three distinct hazards: electrical shock, RF burns, and lightning. Grounding all metal equipment enclosures guarantees that hazardous AC voltages cannot appear on a chassis. At RF, a long ground wire can present high impedance — or even become resonant — placing high RF voltages ("hot spots") right on equipment enclosures and causing RF burns. Bonding all station enclosures together with short, low-impedance straps minimizes both RF hot spots and ground loops (whose classic symptom is reports of AC hum on your transmitted audio). For lightning protection grounds, never use soldered joints: the intense heat of a lightning strike will melt and destroy solder.',
            'Una buena puesta a tierra protege frente a tres riesgos: choque eléctrico, quemaduras por RF y rayos. Conectar a tierra todos los chasis metálicos impide que aparezcan voltajes peligrosos en las carcasas. En RF, un cable de tierra con alta impedancia en esa frecuencia — o una conexión resonante — genera altos voltajes de RF en las carcasas («puntos calientes») capaces de provocar quemaduras. Unir (hacer bonding de) todas las carcasas metálicas entre sí minimiza tanto los puntos calientes de RF como los lazos de tierra (cuyo síntoma típico son reportes de zumbido en tu señal transmitida). Nunca uses uniones soldadas en tierras de protección contra rayos: el calor de una descarga fundiría y destruiría la soldadura.',
          ),
        ],
      },
      {
        groups: ['G4D'],
        title: L('Speech Processors, S Meters & Band-Edge Math', 'Procesadores de voz, medidores S y borde de banda'),
        body: [
          L(
            'A speech processor compresses voice peaks so your SSB transmitter delivers higher average power, raising the apparent loudness of your signal in weak-signal pileups. However, misadjusting or overdriving a speech processor causes distorted speech, excessive intermodulation products (splatter), and loud background room noise. On receive, an S meter indicates received signal strength. By convention, one S unit equals 6 dB — meaning raising a distant station’s meter from S8 to S9 requires roughly 4 times the transmitter power (since +3 dB = 2× and +6 dB = 4×). Above S9, readings are in decibels: 20 dB over S9 represents 100 times more power than an S9 signal.',
            'Un procesador de voz comprime los picos de audio para aumentar la potencia media de una señal SSB, elevando su sonoridad aparente en condiciones difíciles. Sin embargo, un procesador mal ajustado produce voz distorsionada, exceso de productos de intermodulación y demasiado ruido de fondo. En recepción, el medidor S indica la intensidad de la señal recibida. Cada unidad S equivale típicamente a 6 dB, por lo que subir de S8 a S9 en un receptor distante exige cuadruplicar la potencia del transmisor (+3 dB = 2×, +6 dB = 4×). Por encima de S9, una señal de 20 dB sobre S9 es 100 veces más potente que una señal S9.',
          ),
          L(
            'Because a normal SSB voice signal occupies about 3 kHz of spectrum on one side of its suppressed carrier, your radio’s displayed dial frequency is NOT the whole signal! On Lower Sideband (LSB), transmitted energy extends 3 kHz BELOW the dial — so a dial reading of 7.178 MHz occupies 7.175–7.178 MHz, meaning you must stay at least 3 kHz above the lower phone band edge when using LSB. On Upper Sideband (USB), energy extends 3 kHz ABOVE the dial — so 14.347 MHz occupies 14.347–14.350 MHz, meaning you must stay at least 3 kHz below the upper phone band edge when using USB.',
            'Como una señal de voz SSB típica ocupa unos 3 kHz a un lado de su portadora suprimida, la frecuencia mostrada en el dial NO representa toda tu emisión. En Banda Lateral Inferior (LSB), la energía se extiende 3 kHz POR DEBAJO del dial: sintonizar 7.178 MHz ocupa de 7.175 a 7.178 MHz, por lo que tu dial debe quedar al menos 3 kHz por encima del borde inferior del segmento de voz. En Banda Lateral Superior (USB), la señal se extiende 3 kHz POR ENCIMA del dial: 14.347 MHz ocupa de 14.347 a 14.350 MHz, por lo que debes mantenerte al menos 3 kHz por debajo del borde superior.',
          ),
        ],
        table: {
          title: L('S-Meter Power Ratios & 3 kHz SSB Band-Edge Safety', 'Relaciones de potencia del medidor S y margen de 3 kHz en SSB'),
          headers: [
            L('Rule / Example', 'Regla / Ejemplo'),
            L('Exact Value / Range', 'Valor / Rango exacto'),
            L('Why It Matters', 'Por qué importa'),
          ],
          rows: [
            [L('1 S unit (e.g., S8 → S9)', '1 unidad S (p. ej., S8 → S9)'), L('6 dB ≈ 4× power', '6 dB ≈ 4× potencia'), L('Doubling power is only +3 dB (half an S unit)', 'Duplicar potencia es solo +3 dB (media unidad S)')],
            [L('20 dB over S9 (S9+20)', '20 dB sobre S9 (S9+20)'), L('100× power over S9', '100× potencia sobre S9'), L('Every 10 dB = 10×, so 20 dB = 10² = 100×', 'Cada 10 dB = 10×, así que 20 dB = 10² = 100×')],
            [L('3 kHz LSB at 7.178 MHz', 'LSB de 3 kHz en 7.178 MHz'), L('7.175–7.178 MHz occupied', 'Ocupa 7.175–7.178 MHz'), L('Keep LSB dial ≥ 3 kHz above lower phone edge', 'Mantener dial LSB ≥ 3 kHz sobre borde inferior')],
            [L('3 kHz USB at 14.347 MHz', 'USB de 3 kHz en 14.347 MHz'), L('14.347–14.350 MHz occupied', 'Ocupa 14.347–14.350 MHz'), L('Keep USB dial ≥ 3 kHz below upper phone edge', 'Mantener dial USB ≥ 3 kHz bajo borde superior')],
          ],
        },
      },
      {
        groups: ['G4E'],
        title: L('HF Mobile Stations & Solar / Battery Power', 'Estaciones móviles HF y energía solar / baterías'),
        body: [
          L(
            'Installing an HF rig in a vehicle introduces tough physical and electrical compromises. The biggest limitation of HF mobile operation is the low efficiency of electrically short antennas, which also exhibit very narrow operating bandwidth (requiring frequent retuning across a band). Adding a capacitance hat near the top helps electrically lengthen a physically short whip, while placing a smooth corona ball on the tip reduces RF voltage (corona) discharge during transmit. Vehicle noise sources that can degrade HF reception include the battery charging system (alternator), fuel delivery system (electric fuel pump), and onboard control computers.',
            'Instalar un equipo HF en un vehículo implica compromisos físicos y eléctricos importantes. La mayor limitación de una instalación móvil HF es la baja eficiencia de las antenas eléctricamente cortas, que además presentan un ancho de banda operativo muy reducido. Un sombrero capacitivo en la parte superior ayuda a alargar eléctricamente una antena físicamente corta, mientras que una bola de corona en la punta reduce las descargas de alto voltaje de RF al transmitir. En recepción móvil, las interferencias pueden provenir del sistema de carga de la batería, el sistema de combustible y las computadoras de control del vehículo.',
          ),
          L(
            'A 100-watt HF transceiver draws around 20 amperes on transmit peaks, so its DC power should connect directly to the vehicle battery using fused heavy-gauge wire — never through an auxiliary power socket, whose lighter wiring may be inadequate for the current. For off-grid portable operation, solar panels wire individual silicon photovoltaic cells (each producing roughly 0.5 VDC open-circuit in full sun) in series-parallel arrays to build usable voltage and current. Placing a series blocking diode between a solar panel and storage battery prevents the battery from discharging backward through the panel in darkness, and connecting a solar panel to a lithium iron phosphate (LiFePO₄) battery always requires a proper charge controller.',
            'Un transceptor HF de 100 vatios consume cerca de 20 amperios en picos, por lo que debe alimentarse directamente desde la batería con cable grueso y fusibles, nunca desde la toma auxiliar del vehículo, cuyo cableado puede ser insuficiente para esa corriente. En operación portátil fuera de red, los paneles solares conectan celdas fotovoltaicas de silicio (cada una entrega unos 0.5 VDC en circuito abierto a pleno sol) en serie-paralelo para obtener el voltaje y corriente deseados. Un diodo en serie evita que la batería se descargue a través del panel sin luz, y conectar un panel solar a una batería de fosfato de hierro y litio (LiFePO₄) requiere obligatoriamente un controlador de carga.',
          ),
        ],
      },
    ],
    keyPoints: [
      {
        label: L('Amplifier & AFSK', 'Amplificador y AFSK'),
        text: L('Tube PA: dip plate current with TUNE, set output with LOAD without exceeding max plate current, delay RF for relay switching, and keep ALC off for AFSK.', 'PA a válvulas: mínimo de corriente de placa con TUNE, ajustar potencia con LOAD sin superar corriente máx., retardar RF para relé y desactivar ALC en AFSK.'),
      },
      {
        label: L('Scopes & two-tone tests', 'Osciloscopios y dos tonos'),
        text: L('Oscilloscopes measure complex waveforms, CW keying, and RF envelopes (via attenuated RF to vertical input); two-tone tests check SSB linearity.', 'Los osciloscopios miden ondas complejas, manipulación CW y envolventes RF (RF atenuada a entrada vertical); la prueba de dos tonos verifica linealidad SSB.'),
      },
      {
        label: L('Bonding & lightning', 'Equipotencialidad y rayos'),
        text: L('Bond all metal enclosures together to cut RF hot spots and ground-loop hum; never solder lightning ground connections because strike heat destroys solder.', 'Une todas las carcasas metálicas para reducir puntos calientes RF y zumbido por lazos de tierra; nunca sueldes conexiones a tierra contra rayos porque el calor funde la soldadura.'),
      },
      {
        label: L('S-meter & 3 kHz edge', 'Medidor S y margen de 3 kHz'),
        text: L('1 S unit = 6 dB (4× power); S9+20 dB = 100× power. Keep 3 kHz LSB ≥ 3 kHz above lower edge and 3 kHz USB ≥ 3 kHz below upper edge.', '1 unidad S = 6 dB (4× potencia); S9+20 dB = 100× potencia. Mantén LSB ≥ 3 kHz sobre el borde inferior y USB ≥ 3 kHz bajo el borde superior.'),
      },
      {
        label: L('Mobile & solar basics', 'Bases móvil y solar'),
        text: L('Wire 100 W mobile rigs directly to the battery with heavy-gauge fused cable. Silicon solar cells give ~0.5 VDC in series-parallel; LiFePO₄ batteries require a charge controller.', 'Conecta radios móviles de 100 W directo a la batería con cable grueso y fusible. Las celdas de silicio dan ~0.5 VDC en serie-paralelo; LiFePO₄ exige controlador de carga.'),
      },
    ],
    watchOut: L(
      'Don’t flip LSB and USB at band edges: LSB hangs BELOW the dial (so 7.178 MHz reaches down to 7.175 MHz) while USB hangs ABOVE the dial (14.347 MHz reaches up to 14.350 MHz). Also remember ALC is helpful on SSB voice with an amplifier, yet harmful on AFSK digital modes because it distorts the tones.',
      'No inviertas LSB y USB en los bordes de banda: LSB cae POR DEBAJO del dial (7.178 MHz baja hasta 7.175 MHz), mientras que USB sube POR ENCIMA (14.347 MHz llega a 14.350 MHz). Recuerda también que el ALC ayuda en voz SSB con amplificador, pero distorsiona los modos digitales AFSK.',
    ),
    callout: L(
      'Bond chassis for clean RF/audio, leave 3 kHz for SSB band edges, and remember 6 dB = 4× power per S unit.',
      'Une los chasis para audio y RF limpios, deja 3 kHz en bordes SSB y recuerda: 6 dB = 4× potencia por unidad S.',
    ),
  },
  {
    subelementId: 'G5',
    poolId: 'general',
    minutes: 11,
    overview: L(
      'General Class electronics steps beyond simple DC circuits into alternating current — where inductors and capacitors respond to frequency, sine waves convert between RMS and peak-to-peak, and transformers step voltages and match impedances. Master these core formulas and every exam calculation becomes straightforward.',
      'La electrónica de Clase General avanza más allá de circuitos de corriente continua hacia la corriente alterna, donde inductores y capacitores responden a la frecuencia, las ondas senoidales se convierten entre RMS y pico a pico, y los transformadores adaptan voltajes e impedancias. Domina estas fórmulas y cualquier cálculo del examen será directo.',
    ),
    sections: [
      {
        groups: ['G5A'],
        title: L('Reactance, Impedance, Admittance & Resonance', 'Reactancia, impedancia, admitancia y resonancia'),
        body: [
          L(
            'In DC circuits, only resistance opposes current. In AC circuits, inductors and capacitors also oppose alternating current through reactance — symbolized by the letter X and measured in ohms (Ω). Because inductors resist rapid changes in current, inductive reactance (XL = 2πfL) increases as frequency increases. Capacitors do the exact opposite: capacitive reactance (XC = 1 ÷ (2πfC)) decreases as frequency increases. Combining resistance and reactance gives total AC opposition: impedance (Z), defined as the ratio of voltage to current (Z = E ÷ I), while its mathematical inverse (1 ÷ Z) is called admittance.',
            'En circuitos de CC solo la resistencia se opone a la corriente. En CA, inductores y capacitores también oponen resistencia al flujo de corriente alterna mediante la reactancia, representada por la letra X y medida en ohmios (Ω). Como los inductores se oponen a cambios rápidos de corriente, la reactancia inductiva (XL = 2πfL) aumenta al subir la frecuencia. Los capacitores actúan al revés: la reactancia capacitiva (XC = 1 ÷ (2πfC)) disminuye al subir la frecuencia. Al combinar resistencia y reactancia obtenemos la impedancia (Z), definida como la relación entre voltaje y corriente (Z = E ÷ I), mientras que su inverso (1 ÷ Z) se llama admitancia.',
          ),
          L(
            'Because inductive and capacitive reactance pull AC phase in opposite directions, there is always one magic frequency — resonance — where their magnitudes are equal and cancel each other out. In a series LC circuit, that cancellation drops total impedance to a very low minimum (limited only by tiny wire resistance), making series LC circuits ideal bandpass or trap elements. Across RF systems, matching unequal impedances for maximum power transfer can be accomplished with a transformer, a Pi-network, or a properly chosen length of transmission line.',
            'Como las reactancias inductiva y capacitiva desplazan la fase de CA en sentidos opuestos, existe una frecuencia especial — la resonancia — donde ambas son iguales y se cancelan mutuamente. En un circuito LC en serie, esa cancelación hace que la impedancia total sea muy baja, ideal para filtros pasabanda o trampas. En radiofrecuencia, la adaptación de impedancias para lograr máxima transferencia de potencia puede realizarse mediante un transformador, una red Pi o una longitud adecuada de línea de transmisión.',
          ),
        ],
      },
      {
        groups: ['G5B'],
        title: L('Decibels, Power Equations, RMS & PEP Calculations', 'Decibelios, ecuaciones de potencia, RMS y cálculos de PEP'),
        body: [
          L(
            'Power ratios use decibels (dB): a ±3 dB change equals roughly a factor of 2 increase or decrease in power, and a 1 dB loss corresponds to losing 20.6% of power. In parallel resistor circuits, total current equals the sum of the individual branch currents. Three forms of the power law solve every DC and RMS problem: P = E × I (12 VDC × 0.2 A = 2.4 W), P = E² ÷ R (400² ÷ 800 Ω = 200 W), and P = I² × R ((0.007 A)² × 1,250 Ω ≈ 61 mW). Reversing the formula yields Erms = √(P × R), so 1,200 W across a 50 Ω dummy load equals √(60,000) ≈ 245 V RMS.',
            'Las relaciones de potencia se expresan en decibelios (dB): un cambio de ±3 dB equivale aproximadamente a duplicar o reducir a la mitad la potencia, y una pérdida de 1 dB equivale a perder el 20.6% de la potencia. En resistores en paralelo, la corriente total es la suma de las corrientes de cada rama. Tres formas de la ley de potencia resuelven todo problema: P = E × I (12 VDC × 0.2 A = 2.4 W), P = E² ÷ R (400² ÷ 800 Ω = 200 W) y P = I² × R ((0.007 A)² × 1,250 Ω ≈ 61 mW). Despejando: Erms = √(P × R), así que 1,200 W en 50 Ω equivalen a √(60,000) ≈ 245 V RMS.',
          ),
          L(
            'An AC sine wave’s Root-Mean-Square (RMS) value produces the same resistor power dissipation as an equal DC voltage. Key conversions: Vrms = 0.707 × Vpeak (17 V peak = 12 V RMS) and Vp-p = 2.828 × Vrms (120 V RMS = 339.4 V peak-to-peak). To find Peak Envelope Power (PEP) from peak-to-peak scope voltage across load R, convert to RMS first or use the shortcut PEP = Vp-p² ÷ (8 × R): 200 V p-p across 50 Ω gives 100 W PEP, and 500 V p-p across 50 Ω gives 625 W PEP. For an unmodulated carrier, PEP ÷ average power equals 1.00 — so 1,060 W average equals 1,060 W PEP.',
            'El valor eficaz (RMS) de una onda senoidal de CA produce la misma disipación de potencia en un resistor que un voltaje de CC igual. Conversiones clave: Vrms = 0.707 × Vpico (17 V pico = 12 V RMS) y Vp-p = 2.828 × Vrms (120 V RMS = 339.4 V pico a pico). Para calcular la PEP desde un voltaje pico a pico sobre carga R, convierte a RMS o usa el atajo PEP = Vp-p² ÷ (8 × R): 200 V p-p en 50 Ω dan 100 W PEP, y 500 V p-p en 50 Ω dan 625 W PEP. En una portadora sin modular, la relación PEP a potencia media es 1.00 (1,060 W medios = 1,060 W PEP).',
          ),
        ],
        table: {
          title: L('Essential AC, Power & PEP Formulas (with Exam Checks)', 'Fórmulas esenciales de CA, potencia y PEP (con ejemplos del examen)'),
          headers: [
            L('Quantity', 'Magnitud'),
            L('Formula', 'Fórmula'),
            L('Exam Benchmark Example', 'Ejemplo tipo examen'),
          ],
          rows: [
            [L('Power (V, I, R)', 'Potencia (V, I, R)'), L('P = E×I = E²÷R = I²×R', 'P = E×I = E²÷R = I²×R'), L('400 V / 800 Ω = 200 W · 7 mA / 1250 Ω ≈ 61 mW', '400 V / 800 Ω = 200 W · 7 mA / 1250 Ω ≈ 61 mW')],
            [L('RMS voltage from P & R', 'Voltaje RMS desde P y R'), L('Erms = √(P × R)', 'Erms = √(P × R)'), L('1200 W into 50 Ω → √60,000 ≈ 245 V RMS', '1200 W en 50 Ω → √60,000 ≈ 245 V RMS')],
            [L('Peak ↔ RMS ↔ P-P', 'Pico ↔ RMS ↔ P-P'), L('Vrms = 0.707·Vpk · Vp-p = 2.828·Vrms', 'Vrms = 0.707·Vpk · Vp-p = 2.828·Vrms'), L('17 V pk = 12 V RMS · 120 V RMS = 339.4 V p-p', '17 V pk = 12 V RMS · 120 V RMS = 339.4 V p-p')],
            [L('PEP from Vp-p & R', 'PEP desde Vp-p y R'), L('PEP = Vp-p² ÷ (8 × R)', 'PEP = Vp-p² ÷ (8 × R)'), L('200 V p-p / 50 Ω = 100 W · 500 V p-p / 50 Ω = 625 W', '200 V p-p / 50 Ω = 100 W · 500 V p-p / 50 Ω = 625 W')],
            [L('dB power ratios', 'Relaciones de potencia en dB'), L('±3 dB ≈ 2× · −1 dB = 20.6% loss', '±3 dB ≈ 2× · −1 dB = 20.6% de pérdida'), L('Unmodulated carrier: PEP ÷ Avg = 1.00', 'Portadora sin modular: PEP ÷ Media = 1.00')],
          ],
        },
      },
      {
        groups: ['G5C'],
        title: L('Series/Parallel R, L, C & Transformers', 'R, L, C en serie/paralelo y transformadores'),
        body: [
          L(
            'Resistors (R) and inductors (L) obey identical combination rules, while capacitors (C) do the exact opposite. Series R or L simply add — add an inductor in series to increase inductance (20 mH + 50 mH = 70 mH) — while parallel R or L use reciprocals (100 Ω ‖ 200 Ω ≈ 67 Ω; 10 Ω ‖ 20 Ω ‖ 50 Ω ≈ 5.9 Ω; three 10 mH inductors in parallel = 3.3 mH).',
            'Resistores (R) e inductores (L) siguen las mismas reglas, mientras que los capacitores (C) hacen lo contrario. En serie, R y L se suman — añade un inductor en serie para aumentar la inductancia (20 mH + 50 mH = 70 mH) — y en paralelo usan recíprocos (100 Ω ‖ 200 Ω ≈ 67 Ω; 10 Ω ‖ 20 Ω ‖ 50 Ω ≈ 5.9 Ω; tres inductores de 10 mH en paralelo = 3.3 mH).',
          ),
          L(
            'Capacitors reverse the rule: add a capacitor in parallel to increase capacitance (match metric units first: two 5.0 nF plus one 750 pF = 0.750 nF in parallel total 10.750 nF). Series capacitors use reciprocals (three 100 µF in series = 33.3 µF; 20 µF in series with 50 µF ≈ 14.3 µF).',
            'Los capacitores invierten la regla: añade un capacitor en paralelo para aumentar la capacitancia (iguala unidades primero: dos de 5.0 nF más uno de 750 pF = 0.750 nF en paralelo suman 10.750 nF). En serie usan recíprocos (tres de 100 µF en serie = 33.3 µF; 20 µF en serie con 50 µF ≈ 14.3 µF).',
          ),
          L(
            'Transformers couple AC from primary to secondary through mutual inductance, with voltage tracking the turns ratio directly (Vs ÷ Vp = Ns ÷ Np). A 500-turn primary and 1500-turn secondary step 120 VAC up to 360 V, and driving a 4:1 step-down secondary multiplies input voltage by 4. A step-up transformer’s primary uses larger wire to carry higher primary current. Impedance scales with turns ratio squared, so turns ratio = √(Z₁ ÷ Z₂) — matching 600 Ω to 50 Ω requires √12 ≈ 3.5 : 1.',
            'Los transformadores acoplan CA mediante inductancia mutua y el voltaje sigue directo la relación de espiras (Vs ÷ Vp = Ns ÷ Np). Un primario de 500 espiras con secundario de 1500 eleva 120 VAC a 360 V, y alimentar el secundario de un reductor 4:1 multiplica el voltaje por 4. El primario de un elevador usa hilo más grueso por conducir mayor corriente. La impedancia varía con el cuadrado de las espiras, así que relación = √(Z₁ ÷ Z₂): adaptar 600 Ω a 50 Ω requiere √12 ≈ 3.5 : 1.',
          ),
        ],
        table: {
          title: L('Series / Parallel R, L, C & Transformer Quick Reference', 'Referencia rápida: R, L, C en serie/paralelo y transformadores'),
          headers: [
            L('Component / Relationship', 'Componente / Relación'),
            L('Series Formula', 'Fórmula en serie'),
            L('Parallel Formula', 'Fórmula en paralelo'),
          ],
          rows: [
            [L('Resistors (R) & Inductors (L)', 'Resistores (R) e Inductores (L)'), L('Adds: Xtotal = X₁ + X₂ + …', 'Suma: Xtotal = X₁ + X₂ + …'), L('Reciprocal: 1÷(1÷X₁ + 1÷X₂ + …)', 'Recíproco: 1÷(1÷X₁ + 1÷X₂ + …)')],
            [L('Capacitors (C)', 'Capacitores (C)'), L('Reciprocal: 1÷(1÷C₁ + 1÷C₂ + …)', 'Recíproco: 1÷(1÷C₁ + 1÷C₂ + …)'), L('Adds: Ctotal = C₁ + C₂ + …', 'Suma: Ctotal = C₁ + C₂ + …')],
            [L('Transformer voltage ratio', 'Relación de voltaje en transformador'), L('Vs = Vp × (Ns ÷ Np)', 'Vs = Vp × (Ns ÷ Np)'), L('Step-up primary has higher I → thicker wire', 'Primario de elevador lleva más I → hilo más grueso')],
            [L('Transformer impedance match', 'Adaptación de impedancia'), L('Turns ratio = √(Z₁ ÷ Z₂)', 'Relación de espiras = √(Z₁ ÷ Z₂)'), L('600 Ω to 50 Ω → √12 ≈ 3.5 : 1', '600 Ω a 50 Ω → √12 ≈ 3.5 : 1')],
          ],
        },
      },
    ],
    keyPoints: [
      {
        label: L('Reactance vs. frequency', 'Reactancia vs. frecuencia'),
        text: L('Reactance (X, in Ω) opposes AC: inductive reactance rises with frequency, capacitive reactance drops with frequency; they cancel at resonance (low Z in series LC).', 'La reactancia (X, en Ω) se opone a la CA: la inductiva sube con la frecuencia y la capacitiva baja; en resonancia se cancelan (Z muy baja en LC serie).'),
      },
      {
        label: L('PEP shortcut', 'Atajo de PEP'),
        text: L('Convert peak-to-peak to PEP via PEP = Vp-p² ÷ (8R). Memorize 200 V p-p / 50 Ω = 100 W and 500 V p-p / 50 Ω = 625 W; unmodulated carrier PEP = average power.', 'Calcula PEP con PEP = Vp-p² ÷ (8R). Recuerda: 200 V p-p / 50 Ω = 100 W y 500 V p-p / 50 Ω = 625 W; en portadora sin modular, PEP = potencia media.'),
      },
      {
        label: L('RMS conversions', 'Conversiones RMS'),
        text: L('RMS gives the same resistor heat as DC. Vrms = 0.707 × Vpeak (17 V pk → 12 V RMS) and Vp-p = 2.828 × Vrms (120 V RMS → 339.4 V p-p).', 'El valor RMS produce el mismo calor en un resistor que la CC. Vrms = 0.707 × Vpico (17 V pk → 12 V RMS) y Vp-p = 2.828 × Vrms (120 V RMS → 339.4 V p-p).'),
      },
      {
        label: L('R & L vs. C', 'R y L frente a C'),
        text: L('R and L add in series and shrink in parallel; C adds in parallel and shrinks in series. Always convert pF/nF or mA/A to matching units first.', 'R y L se suman en serie y disminuyen en paralelo; C se suma en paralelo y disminuye en serie. Convierte siempre pF/nF o mA/A a las mismas unidades antes de calcular.'),
      },
      {
        label: L('Transformers', 'Transformadores'),
        text: L('Mutual inductance couples windings. Voltage follows turns ratio directly; impedance follows the square of turns ratio (so turns ratio = √(Z₁ ÷ Z₂)).', 'La inductancia mutua acopla los devanados. El voltaje sigue directo a las espiras; la impedancia sigue el cuadrado (relación de espiras = √(Z₁ ÷ Z₂)).'),
      },
    ],
    watchOut: L(
      'Two math traps claim the most points: forgetting to divide peak-to-peak voltage by 2.828 before squaring for PEP (using Vp-p² ÷ R instead of Vp-p² ÷ 8R overstates power by 8×!), and forgetting the square root on transformer impedance matching (600 ÷ 50 = 12, so turns ratio is √12 ≈ 3.5 : 1, not 12 : 1).',
      'Dos trampas matemáticas cuestan muchos puntos: olvidar dividir el voltaje pico a pico entre 2.828 antes de elevar al cuadrado para PEP (usar Vp-p² ÷ R en vez de Vp-p² ÷ 8R multiplica el resultado por 8) y olvidar la raíz cuadrada al adaptar impedancias con transformador (600 ÷ 50 = 12, relación de espiras = √12 ≈ 3.5 : 1, no 12 : 1).',
    ),
    callout: L(
      'PEP = Vp-p² ÷ (8R), impedance ratio takes √(Z₁ ÷ Z₂), and capacitors combine opposite to resistors and inductors.',
      'PEP = Vp-p² ÷ (8R), la relación de espiras de impedancia usa √(Z₁ ÷ Z₂), y los capacitores combinan al revés que resistores e inductores.',
    ),
  },
]
