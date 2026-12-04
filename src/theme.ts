// Pure theme preference & resolution helpers (Node-testable in tests/theme.test.mjs).
export type ThemePref = 'system' | 'light' | 'dark'
export type ResolvedTheme = 'light' | 'dark'

export const THEME_KEY = 'dls-theme'
export const THEME_COLORS: Record<ResolvedTheme, string> = {
  light: '#f6f5f2',
  dark: '#0f1419',
}

export function normalizeThemePref(raw: string | null | undefined): ThemePref {
  return raw === 'light' || raw === 'dark' || raw === 'system' ? raw : 'system'
}

export function resolveTheme(pref: ThemePref, systemDark: boolean): ResolvedTheme {
  return pref === 'system' ? (systemDark ? 'dark' : 'light') : pref
}

export function readThemePref(): ThemePref {
  try {
    return normalizeThemePref(localStorage.getItem(THEME_KEY))
  } catch {
    return 'system'
  }
}

export function systemPrefersDark(): boolean {
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  } catch {
    return false
  }
}

export function applyTheme(pref: ThemePref): ResolvedTheme {
  const resolved = resolveTheme(pref, systemPrefersDark())
  document.documentElement.dataset.theme = resolved
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', THEME_COLORS[resolved])
  try {
    localStorage.setItem(THEME_KEY, pref)
  } catch { /* storage blocked */ }
  return resolved
}
