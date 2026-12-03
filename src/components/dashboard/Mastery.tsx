// Small pieces shared by the dashboard and the progress page.
import type { Attempt, Lang } from '../../types'
import { weekActivity, type MasteryLevel } from '../../learning'
import Icon from '../Icon'

const LABELS: Record<MasteryLevel, [string, string]> = {
  new: ['Not started', 'Sin empezar'],
  started: ['In progress', 'En curso'],
  passed: ['Passed', 'Aprobada'],
  mastered: ['Mastered', 'Dominada'],
}

/** The level as words, so state never relies on colour alone. */
export function LevelLabel({ level, lang }: { level: MasteryLevel; lang: Lang }) {
  return <>{LABELS[level][lang === 'es' ? 1 : 0]}</>
}

/** Ring that fills as the level rises: empty, half, ringed check, solid check. Decorative: always paired with LevelLabel. */
export function LevelMark({ level }: { level: MasteryLevel }) {
  return <span className={`lvmark ${level}`} aria-hidden="true">{(level === 'passed' || level === 'mastered') && <Icon name="check" size={14} />}</span>
}

/** Last 7 days as small squares, today last, with narrow weekday letters. */
export function WeekStrip({ attempts, lang, today }: { attempts: Attempt[]; lang: Lang; today: Date }) {
  const days = weekActivity(attempts, today)
  const active = days.filter(Boolean).length
  const label = lang === 'es' ? `Actividad en ${active} de los últimos 7 días` : `Active on ${active} of the last 7 days`
  return <div className="weekstrip" role="img" aria-label={label}>
    {days.map((on, i) => {
      const d = new Date(today)
      d.setDate(d.getDate() - 6 + i)
      return <span key={i} className={`wday${on ? ' on' : ''}${i === 6 ? ' today' : ''}`}>
        <i />{d.toLocaleDateString(lang, { weekday: 'narrow' })}
      </span>
    })}
  </div>
}
