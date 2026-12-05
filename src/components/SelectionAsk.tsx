import { useEffect, useState } from 'react'
import type { Lang } from '../types'
import { askTutor } from '../nav'
import Icon from './Icon'

const STUDY_SEL = '.learn, .radio-guide-card, .radio-study-card, .qprompt, .rprompt, .ops'

interface Pop {
  text: string
  x: number
  y: number
}

/** Floating "Ask tutor" pill shown when a learner highlights text inside study or lesson prose. */
export default function SelectionAsk({ lang }: { lang: Lang }) {
  const [pop, setPop] = useState<Pop | null>(null)
  const es = lang === 'es'

  useEffect(() => {
    const check = () => {
      const sel = window.getSelection()
      if (!sel || sel.isCollapsed || !sel.rangeCount) { setPop(null); return }
      const text = sel.toString().replace(/\s+/g, ' ').trim()
      if (text.length < 8 || text.length > 1500) { setPop(null); return }
      const anchor = sel.anchorNode instanceof Element ? sel.anchorNode : sel.anchorNode?.parentElement
      if (!anchor || anchor.closest('.tutor, input, textarea, button, a')) { setPop(null); return }
      if (!anchor.closest(STUDY_SEL)) { setPop(null); return }
      const rect = sel.getRangeAt(0).getBoundingClientRect()
      if (rect.width === 0 && rect.height === 0) { setPop(null); return }
      const x = Math.min(window.innerWidth - 90, Math.max(90, rect.left + rect.width / 2))
      const y = Math.max(70, rect.top - 10)
      setPop({ text, x, y })
    }
    const clear = () => setPop(null)
    document.addEventListener('mouseup', check)
    document.addEventListener('keyup', check)
    window.addEventListener('scroll', clear, { passive: true })
    return () => {
      document.removeEventListener('mouseup', check)
      document.removeEventListener('keyup', check)
      window.removeEventListener('scroll', clear)
    }
  }, [])

  if (!pop) return null
  return (
    <button
      type="button"
      className="sel-ask"
      style={{ left: `${pop.x}px`, top: `${pop.y}px` }}
      onMouseDown={e => e.preventDefault()}
      onClick={() => {
        askTutor({ quote: pop.text, send: false })
        window.getSelection()?.removeAllRanges()
        setPop(null)
      }}
    >
      <Icon name="sparkles" size={14} /> {es ? 'Preguntar al tutor' : 'Ask tutor'}
    </button>
  )
}
