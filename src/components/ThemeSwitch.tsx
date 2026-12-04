import type { Lang } from '../types'
import type { ResolvedTheme, ThemePref } from '../theme'
import { t } from '../i18n'
import Icon from './Icon'

/** Compact single-click Light/Dark icon button for the top navigation bar. */
export function ThemeToggle({
  resolved,
  setTheme,
  lang,
}: {
  resolved: ResolvedTheme
  setTheme: (next: ThemePref) => void
  lang: Lang
}) {
  const isDark = resolved === 'dark'
  const label = isDark
    ? (lang === 'es' ? 'Cambiar a modo claro' : 'Switch to light mode')
    : (lang === 'es' ? 'Cambiar a modo oscuro' : 'Switch to dark mode')
  return (
    <button
      type="button"
      className="theme-btn"
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      <Icon name={isDark ? 'sun' : 'moon'} size={16} />
    </button>
  )
}

/** Three-way segmented selector (System / Light / Dark) for the Settings page. */
export function ThemeSwitch({
  theme,
  setTheme,
  lang,
}: {
  theme: ThemePref
  setTheme: (next: ThemePref) => void
  lang: Lang
}) {
  const opts: [ThemePref, 'monitor' | 'sun' | 'moon', string][] = [
    ['system', 'monitor', t(lang, 'themeSystem')],
    ['light', 'sun', t(lang, 'themeLight')],
    ['dark', 'moon', t(lang, 'themeDark')],
  ]
  return (
    <div className="langswitch themeswitch" role="group" aria-label={t(lang, 'appearance')}>
      {opts.map(([val, ico, lbl]) => (
        <button
          key={val}
          type="button"
          className={theme === val ? 'on' : ''}
          aria-pressed={theme === val}
          onClick={() => setTheme(val)}
        >
          <Icon name={ico} size={14} /> {lbl}
        </button>
      ))}
    </div>
  )
}
