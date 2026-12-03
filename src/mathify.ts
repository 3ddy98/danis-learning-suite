// Plain-text maths to TeX for MathJax. Pure functions, no React, so Node tests can import them.

const SUP: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+', 'ᵃ': 'a', 'ᵇ': 'b', 'ⁿ': 'n', 'ˣ': 'x', 'ᵗ': 't' }
const SUB: Record<string, string> = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₙ': 'n', '₊': '+', '₋': '-' }
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᵃᵇⁿˣᵗ', SUBS = '₀₁₂₃₄₅₆₇₈₉ₙ₊₋'
const script = (mark: string, map: Record<string, string>) => (run: string) => {
  const s = [...run].map(c => map[c]).join('')
  return s.length === 1 ? `${mark}${s}` : `${mark}{${s}}`
}

// Convert a plain-text math fragment to TeX for MathJax (tex-svg, bundled locally via the `mathjax` npm package).
export function toTex(s: string): string {
  return s
    .replace(/−/g, '-').replace(/×/g, '\\times ').replace(/÷/g, '\\div ').replace(/·/g, '\\cdot ')
    .replace(/≤/g, '\\le ').replace(/≥/g, '\\ge ').replace(/≠/g, '\\ne ')
    .replace(/√\(([^()]*)\)/g, '\\sqrt{$1}').replace(/√(\d+(?:\.\d+)?|[A-Za-z])/g, '\\sqrt{$1}')
    .replace(new RegExp(`[${SUPS}]+`, 'g'), script('^', SUP))
    .replace(new RegExp(`[${SUBS}]+`, 'g'), script('_', SUB))
    .replace(/([xy])\s*\/\s*(\d+)/g, '\\frac{$1}{$2}')
    .replace(/(\d+)\s*\/\s*(\d+)(?![\d}])/g, '\\frac{$1}{$2}')
}

// Accented letters are À-Ö, Ø-ö, ø-ÿ (plain À-ÿ also holds × and ÷).
const ALPHA = 'A-Za-zÀ-ÖØ-öø-ÿ'
// Short English and Spanish words and units: prose, never a variable. (Single letters such as a, y stay variables.)
const WORDS = 'lb|kg|km|cm|ft|oz|an|the|and|or|is|of|to|in|on|per|each|when|with|from|by|at|as|if|then|than|are|was|has|have|not|but|all|any|can|get|let|set|put|add|sum|how|why|now|new|one|two|so|it|be|do|no|up|us|we|me|my|he|el|la|lo|le|de|al|en|es|un|si|se|su|mi|tu|ya|ni'
const LETTERS = String.raw`(?!(?:${WORDS})(?![${ALPHA}]))[a-zA-Z]`
const POW = `(?:\\^?\\d|[${SUPS}]+)`
// A balanced math group with no '=' (so prose parentheses like "(2x = 8)" wrap the equation cleanly outside TeX).
const GROUP = String.raw`\((?:[^()=${ALPHA}]|${LETTERS}{1,2}[${SUBS}]*(?![${ALPHA}${SUBS}]))+\)`
// A term is a parenthesized product/group (3(x − 2), (x + 2)(x + 3), (x²)³), an absolute value (|−7|), GCF,
// a number+variable or 1-2 letter variable (with optional subscript/exponent), or a signed number.
const TERM = [
  String.raw`[-−]?\d*(?:\.\d+)?(?:${LETTERS})?(?:${GROUP}${POW}?)+`,
  String.raw`\|[-−]?(?:\d+(?:\.\d+)?|${LETTERS})\|`,
  'GCF',
  String.raw`[-−]?\d*\.?\d*${LETTERS}{1,2}[${SUBS}]*(?![${ALPHA}${SUBS}])${POW}?`,
  String.raw`[-−+]?\d+(?:\.\d+)?${POW}?`,
].join('|')
// Terms join only through real operators. A + or − with a space before but not after is a sign ("y −4" is "and −4"), so it does not join.
// (String.raw keeps `\-` literal: unescaped, `+-−` was a range spanning every ASCII letter, so words joined in.)
const OP = String.raw`\s*(?:[×÷·=<>/≠]|<=|>=|≤|≥)\s*|\s+[+\-−]\s+|[+\-−]\s*`
const MATH_RE = new RegExp(String.raw`(?<![${ALPHA}])(?:${TERM})(?:(?:${OP})(?:${TERM}))*`, 'gi')
const LOOKS_MATH = new RegExp(String.raw`\d[a-zA-Z]|[a-zA-Z]\d|[+\-−×÷·=<>≤≥≠|^]|[${SUPS}${SUBS}]`)

export function mathify(text: string): string {
  // Protect currency amounts ($50, $1,000) from TeX delimiter parsing.
  const protectedText = text.replace(/\$(?=\d)/g, '＄')
  const out = protectedText.replace(MATH_RE, (m) => {
    const core = m.trim()
    if (core.length < 2 && !new RegExp(`[${SUPS}^]`).test(core)) return m
    if (!/[xy\d|]/.test(core)) return m
    // A lone number, even a signed one, reads fine as text.
    if (/^[-−+]?\d+(\.\d+)?$/.test(core)) return m
    // Never swallow English/Spanish words into TeX (TeX ignores spaces, squishing words together).
    if (/[A-Za-z]{3,}/.test(core.replace(/GCF/g, ''))) return m
    // Must look like math: digit-letter combo, operator, bars, exponent, or subscript.
    if (!LOOKS_MATH.test(core)) return m
    const lead = m.slice(0, m.indexOf(core)); const trail = m.slice(m.indexOf(core) + core.length)
    return `${lead}\\(${toTex(core)}\\)${trail}`
  })
  // Emit escaped dollars: a bare $ is a MathJax inline-math delimiter and would pair up across amounts, mangling prices.
  return out.replace(/＄/g, '\\$')
}
