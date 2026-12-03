import type { Lang } from '../types'

const LANGS: [Lang, string, string][] = [['en', 'EN', 'English'], ['es', 'ES', 'Español']]

export default function LangSwitch({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="langswitch" role="group" aria-label="Language / Idioma">
      {LANGS.map(([code, short, name]) => (
        <button
          key={code}
          type="button"
          lang={code}
          className={lang === code ? 'on' : ''}
          aria-pressed={lang === code}
          aria-label={name}
          title={name}
          onClick={() => setLang(code)}
        >
          {short}
        </button>
      ))}
    </div>
  )
}
