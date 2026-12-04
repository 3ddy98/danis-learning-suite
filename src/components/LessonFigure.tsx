import type { Lang, Lesson } from '../types'
import MathText from './MathText'
import SceneView from './scene/SceneView'

/** Reference graphic for every lesson, kept in view while reading, playing or answering the quiz: the lesson's
 *  `figure`, drawn with SceneView, and its caption. */
export default function LessonFigure({ lesson, lang }: { lesson: Lesson; lang: Lang }) {
  if (!lesson.figure) return null
  return <figure className="lessonfig">
    <SceneView scene={lesson.figure.scene} lang={lang} />
    <figcaption><strong>{lang === 'es' ? 'Cómo leerlo: ' : 'How to read it: '}</strong><MathText text={lesson.figure.caption[lang]} /></figcaption>
  </figure>
}
