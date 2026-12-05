import { HISTORY } from '../data/sat/history'
import type { Lang } from '../types'
import Icon from './Icon'
import MathText from './MathText'

/** Historical mini-lesson docked beside each lesson: mathematician spotlight, Greek & Latin word roots, and a fun fact. */
export default function LessonHistory({ lessonId, lang }: { lessonId: string; lang: Lang }) {
  const note = HISTORY[lessonId]
  if (!note) return null
  const es = lang === 'es'
  return <article className="hist">
    <p className="hist-meta">
      <span className="hist-era">{note.era[lang]}</span>
      <span className="hist-fig">{note.figure[lang]}</span>
    </p>
    <h3 className="hist-title"><MathText text={note.title[lang]} /></h3>
    <p className="hist-story"><MathText text={note.story[lang]} /></p>
    <div className="hist-roots">
      <p className="hist-tag">{es ? 'Origen de la palabra' : 'Word roots'}</p>
      <p className="hist-roottext"><strong>{note.wordOrigin.term[lang]}:</strong> <MathText text={note.wordOrigin.roots[lang]} /></p>
    </div>
    <p className="hist-fact">
      <Icon name="bulb" size={15} />
      <span><strong>{es ? 'Dato curioso: ' : 'Fun fact: '}</strong><MathText text={note.funFact[lang]} /></span>
    </p>
  </article>
}
