import { useEffect, useSyncExternalStore, type PointerEvent } from 'react'
import type { Interactive, Lang } from '../../types'

/** What the shell hands every engine. */
export interface EngineProps { cfg: Interactive; lang: Lang; finish: () => void; onState: (s: unknown) => void }

type P = number | number[] | string | undefined
export const str = (v: P, d = '') => (v === undefined ? d : String(v))
export const num = (v: P, d = 0) => (typeof v === 'number' ? v : d)

/** Reports the learner's current state (the tutor reads it) whenever it changes. */
export function useReport(state: object, onState: (s: unknown) => void) {
  const key = JSON.stringify(state)
  // Keyed on the serialised state only, so a parent passing a fresh callback each render cannot loop.
  useEffect(() => { onState(JSON.parse(key)) }, [key]) // eslint-disable-line react-hooks/exhaustive-deps
}

/** Pointer position in the SVG's own units. */
function svgPoint(e: PointerEvent<SVGElement>) {
  const el = e.currentTarget
  const svg = el instanceof SVGSVGElement ? el : el.ownerSVGElement!
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM()!.inverse())
  return { x: p.x, y: p.y }
}

/** Pointer handlers for an SVG element: `move` gets every position from press to release (mouse, pen or touch). */
export function drag(move: (p: { x: number; y: number }) => void) {
  return {
    onPointerDown: (e: PointerEvent<SVGElement>) => { e.currentTarget.setPointerCapture(e.pointerId); move(svgPoint(e)) },
    onPointerMove: (e: PointerEvent<SVGElement>) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) move(svgPoint(e)) },
  }
}

/** Coordinate plane geometry (Graph engine and lesson figures): ±R units, U SVG units per unit, origin at (O, O). */
export const R = 6, U = 30, O = 200
export const gx = (x: number) => O + x * U
export const gy = (y: number) => O - y * U

const narrowQuery = typeof window === 'undefined' ? null : window.matchMedia('(max-width: 600px)')
/** True on phone-width screens, where number lines use a tighter viewBox so their labels stay large. */
export function useNarrow() {
  return useSyncExternalStore(
    cb => { narrowQuery?.addEventListener('change', cb); return () => narrowQuery?.removeEventListener('change', cb) },
    () => !!narrowQuery?.matches)
}
