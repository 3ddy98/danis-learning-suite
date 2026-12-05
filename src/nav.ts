import { useEffect, useState } from 'react'

export function useHashRoute() {
  const [hash, setHash] = useState(location.hash || '#/')
  useEffect(() => { const f = () => setHash(location.hash || '#/'); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  return hash.replace(/^#\/?/, '')
}
export const nav = (p: string) => { location.hash = '#/' + p }

export type AskTutorPayload = string | { text?: string; quote?: string; send?: boolean }

// Any page can hand a question (or highlighted excerpt) to the tutor without prop drilling.
export const ASK_TUTOR = 'dls-ask-tutor'
export const askTutor = (detail: AskTutorPayload) => {
  dispatchEvent(new CustomEvent<AskTutorPayload>(ASK_TUTOR, { detail }))
}

// Highlight-to-note cross-panel coordination without heavy state plumbing.
export const OPEN_NOTE = 'dls-open-note'
export const openTutorNote = (noteId: number) => {
  dispatchEvent(new CustomEvent<number>(OPEN_NOTE, { detail: noteId }))
}

export const LOCATE_NOTE = 'dls-locate-note'
export const locateLessonHighlight = (noteId: number) => {
  dispatchEvent(new CustomEvent<number>(LOCATE_NOTE, { detail: noteId }))
}

export const HOVER_NOTE = 'dls-hover-note'
export const hoverLessonHighlight = (noteId: number | null) => {
  dispatchEvent(new CustomEvent<number | null>(HOVER_NOTE, { detail: noteId }))
}

export const TUTOR_CLEARED = 'dls-tutor-cleared'
export const notifyTutorCleared = () => {
  if (typeof dispatchEvent === 'function') dispatchEvent(new CustomEvent(TUTOR_CLEARED))
}

export interface BambooEarnedPayload { earned: number; total?: number }
export const BAMBOO_EARNED = 'dls-bamboo-earned'
export const notifyBambooEarned = (earned: number, total?: number) => {
  if (earned > 0 && typeof dispatchEvent === 'function') {
    dispatchEvent(new CustomEvent<BambooEarnedPayload>(BAMBOO_EARNED, { detail: { earned, total } }))
  }
}
