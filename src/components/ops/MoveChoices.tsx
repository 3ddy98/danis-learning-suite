import { useId, useState, type ReactNode } from 'react'
import type { Lang } from '../../types'
import Icon from '../Icon'
import MathText from '../MathText'
import type { Choice } from './logic'

/** Pick the next move from chips. The right one calls onRight; a wrong one shakes, is crossed out and says why
 *  (its authored reason, else a general nudge). Give it a key per move so it starts fresh. */
export default function MoveChoices({ choices, lang, prompt, onRight, children }: { choices: Choice[]; lang: Lang; prompt: string; onRight: () => void; children?: ReactNode }) {
  const es = lang === 'es'
  const id = useId()
  const [wrong, setWrong] = useState<Choice[]>([])
  const last = wrong[wrong.length - 1]
  const pick = (c: Choice) => {
    if (c.right) onRight()
    else if (!wrong.includes(c)) setWrong([...wrong, c])
  }
  return <div className="ops-choose" role="group" aria-labelledby={id}>
    <p id={id} className="ops-q">{prompt}</p>
    <div className="ops-choices">
      {choices.map(c => {
        const no = wrong.includes(c)
        // aria-disabled, not disabled: a keyboard user keeps focus on the chip they just tried.
        // aria-label: typeset maths alone gives the button no accessible name in Chrome.
        return <button key={c.do.en} type="button" className={`btn ops-choice${no ? ' no' : ''}${no && c === last ? ' ops-shake' : ''}`} aria-disabled={no} aria-label={c.do[lang]} onClick={() => pick(c)}>
          {no && <Icon name="x" size={16} />}<MathText text={c.do[lang]} />
        </button>
      })}
    </div>
    <div aria-live="polite">
      {last && <p className="ops-no"><Icon name="x" size={16} /> <span>{last.why
        ? <MathText text={last.why[lang]} />
        : es ? 'Ese paso no toca ahora. Mira la última línea: ¿qué necesita para acercarse a la respuesta?' : 'Not that move now. Look at the last line: what does it need to get closer to the answer?'}</span></p>}
    </div>
    {children}
  </div>
}
