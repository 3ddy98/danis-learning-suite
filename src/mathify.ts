// Plain-text maths to TeX for MathJax. Pure functions, no React, so Node tests can import them.

const SUP: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+', 'ᵃ': 'a', 'ᵇ': 'b', 'ⁿ': 'n', 'ˣ': 'x', 'ᵗ': 't' }
const SUB: Record<string, string> = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₙ': 'n', '₊': '+', '₋': '-' }
/** Superscript and subscript characters, for regex classes elsewhere (the lesson line splitter uses them too). */
export const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᵃᵇⁿˣᵗ', SUBS = '₀₁₂₃₄₅₆₇₈₉ₙ₊₋'
// One character stays bare (x^2, as before); a run is braced (x^{-2}, r^{n-1}).
const script = (mark: string, map: Record<string, string>) => (run: string) => {
  const s = [...run].map(c => map[c]).join('')
  return s.length === 1 ? `${mark}${s}` : `${mark}{${s}}`
}

/** Convert a plain-text maths fragment to TeX (MathJax tex-svg, bundled locally). The only converter: examples and prose both use it. */
export function toTex(s: string): string {
  return s
    .replace(/[$%&#]/g, '\\$&')
    .replace(/√\(([^()]*)\)/g, '\\sqrt{$1}').replace(/√(\d+(?:\.\d+)?|[A-Za-z])/g, '\\sqrt{$1}')
    .replace(/−/g, '-').replace(/×/g, '\\times ').replace(/÷/g, '\\div ').replace(/·/g, '\\cdot ')
    .replace(/≤/g, '\\le ').replace(/≥/g, '\\ge ').replace(/≠/g, '\\ne ').replace(/±/g, '\\pm ').replace(/∓/g, '\\mp ')
    .replace(/→/g, '\\to ').replace(/←/g, '\\leftarrow ').replace(/…/g, '\\ldots ').replace(/°/g, '^\\circ ')
    .replace(/π/g, '\\pi ').replace(/θ/g, '\\theta ')
    .replace(/\b(sin|cos|tan)\b/g, '\\$1')
    .replace(new RegExp(`[${SUPS}]+`, 'g'), script('^', SUP)).replace(new RegExp(`[${SUBS}]+`, 'g'), script('_', SUB))
    .replace(/([xy])\s*\/\s*(\d+)/g, '\\frac{$1}{$2}')
    .replace(/(\d+)\s*\/\s*(\d+)(?![\d}])/g, '\\frac{$1}{$2}')
}

// Accented letters are À-Ö, Ø-ö, ø-ÿ: the plain À-ÿ range also holds × and ÷.
const ALPHA = 'A-Za-zÀ-ÖØ-öø-ÿ'
// Short English and Spanish words and units: prose, never a variable. (Single letters such as a, y stay variables.)
const WORDS = 'lb|kg|km|cm|ft|oz|an|the|and|or|is|of|to|in|on|per|each|when|with|from|by|at|as|if|then|than|are|was|has|have|not|but|all|any|can|get|let|set|put|add|sum|how|why|now|new|one|two|so|it|be|do|no|up|us|we|me|my|he|el|la|lo|le|de|al|en|es|un|si|se|su|mi|tu|ya|ni'
const LETTERS = String.raw`(?!(?:${WORDS})(?![A-Za-zÀ-ÖØ-öø-ÿ]))[a-zA-Z]`
const POW = `(?:\\^?\\d|[${SUPS}]+)`
// A bracketed group holds only maths and no '=': symbols, numbers and 1-2 letter variables, never a word, so prose
// parentheses stay prose ("(en x=0)", "(2x = 8)" typeset only what is inside).
const GROUP = String.raw`\((?:[^()=${ALPHA}]|[πθ]|${LETTERS}{1,2}[${SUBS}]*(?![${ALPHA}${SUBS}]))+\)`
// A term is a number, a number+variable (subscripts allowed: aₙ, a₁₂), a variable NOT embedded in a longer word,
// bracketed groups with an optional factor or function name in front and a letter after (3(5), 0.5(x), f(4), sin(30°), (x + 2)(x + 3), (n − 1)d),
// a square root, or an absolute value with an optional factor (|−7|, |x − 3|, 2|x + 1|).
const TERM = [
  String.raw`[-−]?\d*(?:\.\d+)?(?:sin|cos|tan)${GROUP}`,
  String.raw`[-−]?\d*(?:\.\d+)?(?:${LETTERS})?(?:${GROUP}${POW}?)+(?:${LETTERS}{1,2}(?![${ALPHA}]))?`,
  String.raw`[-−±]?\d*√(?:${GROUP}|\d+(?:\.\d+)?|${LETTERS})`,
  String.raw`\d*\|(?:[^|${ALPHA}]|${LETTERS}{1,2}(?![${ALPHA}]))+\|`,
  'GCF',
  String.raw`[-−]?\d*\.?\d*[πθ]${POW}?`,
  String.raw`[-−]?\d*\.?\d*${LETTERS}{1,2}[${SUBS}]*(?![${ALPHA}${SUBS}])${POW}?`,
  String.raw`[-−+±]?\d+(?:\.\d+)?°?${POW}?`,
].join('|')
// Terms join only through real operators. A + or − with a space before but not after is a sign ("y −4" is "and −4"), so it does not join.
// (String.raw keeps `\-` literal: unescaped, `+-−` was a range spanning every ASCII letter, so words joined in.)
const OP = String.raw`\s*(?:[×÷·=<>/≠±∓]|<=|>=|≤|≥)\s*|\s+[+\-−±]\s+|[+\-−±]\s*`
const MATH_RE = new RegExp(String.raw`(?<![${ALPHA}])(?:${TERM})(?:(?:${OP})(?:${TERM}))*`, 'gi')
const LOOKS_MATH = new RegExp(String.raw`\d[a-zA-Zπθ]|[a-zA-Zπθ]\d|[a-zA-Z]\(|[+\-−×÷·=<>≤≥≠±√|^πθ]|[${SUPS}${SUBS}]`)

export function mathify(text: string): string {
  // Protect currency amounts ($50, $1,000) from TeX delimiter parsing.
  const protectedText = text.replace(/\$(?=\d)/g, '＄')
  const out = protectedText.replace(MATH_RE, (m) => {
    const core = m.trim()
    if (core.length < 2 && !new RegExp(`[${SUPS}^πθ]`).test(core)) return m
    // Letters-only runs count when they are a formula: an equation, a script or a bracket product (d = rt, aₙ = a₁·rⁿ⁻¹, (a + b)(a − b)).
    if (!/[xy\d|πθ]/.test(core) && !new RegExp(`=|\\)\\(|[${SUPS}${SUBS}]`).test(core)) return m
    // Square and cubic units read as prose: 100 m², 36 cm³.
    if (/^(?:[cmk]?m|ft|in|yd)[²³]$/.test(core)) return m
    // Ordinals read as prose: the 20th term, the 1st step.
    if (/^\d+(?:st|nd|rd|th)$/.test(core)) return m
    // A lone number, even a signed one, reads fine as text.
    if (/^[-−+]?\d+(\.\d+)?°?$/.test(core)) return m
    // Never swallow English or Spanish words into TeX (TeX ignores spaces, squishing words together).
    if (/[A-Za-z]{3,}/.test(core.replace(/\b(?:GCF|sin|cos|tan)\b/g, ''))) return m
    // Must look like math: a digit-letter combo, an operator, bars, an exponent, a root or a subscript.
    if (!LOOKS_MATH.test(core)) return m
    const lead = m.slice(0, m.indexOf(core)); const trail = m.slice(m.indexOf(core) + core.length)
    return `${lead}\\(${toTex(core)}\\)${trail}`
  })
  // Emit escaped dollars: a bare $ is a MathJax inline-math delimiter and would pair up across amounts, mangling prices.
  return out.replace(/＄/g, '\\$')
}
