import { useState } from 'react'
import Icon, { type IconName } from '../Icon'
import MathText from '../MathText'
import Feedback from './Feedback'
import { useReport, type EngineProps } from './util'

/* The Translation Game (intro): an everyday situation, then its faithful algebra. */
const SCENES: { icon: IconName; en: string; es: string; qEn: string; qEs: string; opts: string[]; ans: number; whyEn: string; whyEs: string }[] = [
  { icon: 'clipboard', en: 'Splitting the bill: 4 friends, $86 total, everyone pays the same.', es: 'Dividir la cuenta: 4 amigos, $86 en total, todos pagan lo mismo.', qEn: 'x = what each friend pays. The faithful translation is:', qEs: 'x = lo que paga cada amigo. La traducción fiel es:', opts: ['4x = 86', 'x + 4 = 86', '86x = 4'], ans: 0, whyEn: 'Four equal shares (4 copies of x) make the known total.', whyEs: 'Cuatro partes iguales (4 copias de x) forman el total conocido.' },
  { icon: 'chart', en: 'Comparing prices: pack of 6 for $9 vs pack of 10 for $14. Which is cheaper per item?', es: 'Comparar precios: paquete de 6 por $9 vs paquete de 10 por $14. ¿Cuál es más barato por artículo?', qEn: 'Compare the per-item prices:', qEs: 'Compara los precios por artículo:', opts: ['9 + 6  vs  14 + 10', '$9 ÷ 6  vs  $14 ÷ 10', '$9 × 6  vs  $14 × 10'], ans: 1, whyEn: 'Price per item = total price ÷ number of items: $1.50 vs $1.40, so the big pack wins.', whyEs: 'Precio por artículo = precio total ÷ número de artículos: $1.50 vs $1.40, así que gana el paquete grande.' },
  { icon: 'book', en: 'Scaling a recipe: serves 4 with 300 g of flour; tonight you cook for 6.', es: 'Escalar una receta: para 4 con 300 g de harina; hoy cocinas para 6.', qEn: 'Every amount scales by the same factor:', qEs: 'Cada cantidad se escala por el mismo factor:', opts: ['300 + 6 g', '300 × (6/4) = 450 g', '300 − 6 g'], ans: 1, whyEn: 'Scaling is multiplication: 6/4 of every ingredient.', whyEs: 'Escalar es multiplicar: 6/4 de cada ingrediente.' },
  { icon: 'clock', en: 'Time and travel: 180 km to drive at about 60 km/h. When will you arrive?', es: 'Tiempo y viaje: 180 km por conducir a unos 60 km/h. ¿Cuándo llegarás?', qEn: 'First find the travel time:', qEs: 'Primero halla el tiempo de viaje:', opts: ['time = 180 + 60', 'time = 180 × 60', 'time = 180 ÷ 60 = 3 h'], ans: 2, whyEn: 'Time = distance ÷ speed. Leave 3 hours before you must arrive (plus a buffer).', whyEs: 'Tiempo = distancia ÷ velocidad. Sal 3 horas antes de la hora de llegada (más un margen).' },
  { icon: 'calendar', en: 'Work and money: you earn $15/hour and want $300 saved. How many hours is that?', es: 'Trabajo y dinero: ganas $15/hora y quieres ahorrar $300. ¿Cuántas horas son?', qEn: 'x = hours to work. Your goal, translated:', qEs: 'x = horas por trabajar. Tu meta, traducida:', opts: ['15 + x = 300', '15x = 300 → x = 20 h', 'x ÷ 15 = 300'], ans: 1, whyEn: 'Hours times wage equals the goal. You reasoned this already; algebra just wrote it down.', whyEs: 'Horas por salario iguala la meta. Esto ya lo razonaste: el álgebra solo lo escribió.' },
]

export default function Translate({ lang, finish, onState }: EngineProps) {
  const es = lang === 'es'
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [solved, setSolved] = useState(0)
  const sc = SCENES[i]
  const right = picked === sc.ans
  useReport({ scene: i + 1, picked, correct: picked === null ? null : right, solved }, onState)
  const pick = (idx: number) => {
    if (idx === sc.ans && !right) setSolved(solved + 1)
    setPicked(idx)
  }
  const last = i + 1 >= SCENES.length
  return <div>
    <p className="muted small ia-progress">{es ? 'Situación' : 'Situation'} {i + 1} / {SCENES.length} · <Icon name="check" size={14} /> {solved}</p>
    <div className="ia-scene"><span className="ia-sceneicon"><Icon name={sc.icon} size={26} /></span><p><MathText text={es ? sc.es : sc.en} /></p></div>
    <p className="ia-sentence"><MathText text={es ? sc.qEs : sc.qEn} /></p>
    <div className="ia-choices" role="group" aria-label={es ? 'Traducciones' : 'Translations'}>
      {sc.opts.map((o, idx) => <button key={o} className="btn" aria-pressed={picked === idx} onClick={() => pick(idx)}><MathText text={o} /></button>)}
    </div>
    <Feedback fb={picked === null ? null : right
      ? { tone: 'good', text: es ? sc.whyEs : sc.whyEn }
      : { tone: 'bad', text: es ? 'Esa traducción no es fiel a la situación. Pregunta: ¿qué es lo desconocido y qué relación lo conecta con los datos?' : 'That translation is not faithful to the situation. Ask: what is unknown, and what relationship connects it to the known facts?' }} />
    {right && <div className="ia-actions">
      <button className="btn primary" onClick={() => { if (last) finish(); else { setI(i + 1); setPicked(null) } }}>
        {last ? (es ? 'Terminar: ya traduces álgebra' : 'Finish: you already translate algebra') : (es ? 'Siguiente situación' : 'Next situation')} <Icon name="arrow-right" />
      </button>
    </div>}
  </div>
}
