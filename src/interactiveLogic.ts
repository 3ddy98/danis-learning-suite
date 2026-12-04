// Pure helpers for the number line and plane scenes (no React), so Node can test them.

/** A number with a typographic minus sign: −5. */
export const fmt = (n: number) => (n < 0 ? `−${-n}` : String(n))

/** Arrow keys (Right/Up = more), Home and End for a slider-like handle; null when the key is not one of them. */
export function keyStep(key: string, v: number, lo: number, hi: number): number | null {
  if (key === 'ArrowRight' || key === 'ArrowUp') return Math.min(hi, v + 1)
  if (key === 'ArrowLeft' || key === 'ArrowDown') return Math.max(lo, v - 1)
  if (key === 'Home') return lo
  if (key === 'End') return hi
  return null
}

/** Long number lines label every 2nd (or, on a phone, every 5th) tick so the labels stay large enough to read. */
export function labelStep(min: number, max: number, narrow = false) {
  const n = max - min
  return narrow ? (n > 16 ? 5 : n > 8 ? 2 : 1) : (n > 12 ? 2 : 1)
}
