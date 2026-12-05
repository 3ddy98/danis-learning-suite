// Pure text-quote anchoring and matching for persistent lesson highlights (zero React/DOM imports).

export interface HighlightAnchor {
  prefix: string
  suffix: string
  exact?: string
}

export interface HighlightMatch {
  start: number
  end: number
}

const CONTEXT_LEN = 36

export function normalizeHighlightText(raw: string): string {
  return (raw || '').replace(/\s+/g, ' ').trim()
}

export function serializeAnchor(anchor: Partial<HighlightAnchor>): string {
  const prefix = normalizeHighlightText(anchor.prefix || '').slice(-CONTEXT_LEN)
  const suffix = normalizeHighlightText(anchor.suffix || '').slice(0, CONTEXT_LEN)
  const exact = anchor.exact ? normalizeHighlightText(anchor.exact) : ''
  const out: HighlightAnchor = { prefix, suffix }
  if (exact) out.exact = exact
  return JSON.stringify(out)
}

export function parseAnchor(raw?: string): HighlightAnchor {
  if (!raw) return { prefix: '', suffix: '' }
  try {
    const parsed = JSON.parse(raw) as Partial<HighlightAnchor>
    return {
      prefix: typeof parsed.prefix === 'string' ? parsed.prefix : '',
      suffix: typeof parsed.suffix === 'string' ? parsed.suffix : '',
      exact: typeof parsed.exact === 'string' && parsed.exact ? parsed.exact : undefined,
    }
  } catch {
    return { prefix: '', suffix: '' }
  }
}

function commonSuffixLen(a: string, b: string): number {
  let n = 0
  let i = a.length - 1
  let j = b.length - 1
  while (i >= 0 && j >= 0 && a[i] === b[j]) {
    n++
    i--
    j--
  }
  return n
}

function commonPrefixLen(a: string, b: string): number {
  let n = 0
  const lim = Math.min(a.length, b.length)
  while (n < lim && a[n] === b[n]) n++
  return n
}

function locateNeedle(haystack: string, needle: string, anchor?: HighlightAnchor): HighlightMatch | null {
  if (!needle || !haystack) return null
  const hits: number[] = []
  let from = 0
  while (from <= haystack.length - needle.length) {
    const idx = haystack.indexOf(needle, from)
    if (idx === -1) break
    hits.push(idx)
    from = idx + 1
  }
  if (!hits.length) return null
  if (hits.length === 1) return { start: hits[0], end: hits[0] + needle.length }

  const prefix = anchor?.prefix || ''
  const suffix = anchor?.suffix || ''
  let bestIdx = hits[0]
  let bestScore = -1
  for (const idx of hits) {
    const before = haystack.slice(Math.max(0, idx - CONTEXT_LEN), idx).trimEnd()
    const after = haystack.slice(idx + needle.length, idx + needle.length + CONTEXT_LEN).trimStart()
    const score =
      (prefix ? commonSuffixLen(before, prefix) : 0) +
      (suffix ? commonPrefixLen(after, suffix) : 0)
    if (score > bestScore) {
      bestScore = score
      bestIdx = idx
    }
  }
  return { start: bestIdx, end: bestIdx + needle.length }
}

/** Finds the best character span [start, end) in a normalized page text haystack for a saved highlight. */
export function findHighlightMatch(
  haystack: string,
  target: string,
  anchor?: HighlightAnchor,
): HighlightMatch | null {
  if (anchor?.exact) {
    const exactHit = locateNeedle(haystack, normalizeHighlightText(anchor.exact), anchor)
    if (exactHit) return exactHit
  }
  return locateNeedle(haystack, normalizeHighlightText(target), anchor)
}
