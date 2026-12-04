import type { PageProps } from '../types'
import { t } from '../i18n'
import LangSwitch from '../components/LangSwitch'
import { ThemeSwitch } from '../components/ThemeSwitch'
import Icon from '../components/Icon'

export default function SettingsPage({ lang, setLang, theme, setTheme, health, user, learners }: PageProps) {
  const es = lang === 'es'
  const ready = !!health?.aiConfigured
  let tutorLine: string
  if (!health) tutorLine = es ? 'No se puede conectar con el servidor de la aplicación ahora mismo, así que el tutor no puede responder.' : "Can't reach the app's server right now, so the tutor can't answer."
  else if (ready) tutorLine = `${t(lang, 'configured')}. ${es ? 'Ábrelo desde la barra superior para preguntar sobre cualquier página.' : 'Open it from the top bar to ask about any page.'}`
  else tutorLine = `${t(lang, 'notConfigured')}. ${es ? 'Todo lo demás funciona con normalidad.' : 'Everything else works normally.'}`

  return (
    <div className="settings">
      <h1>{t(lang, 'settings')}</h1>

      <section className="card">
        <h2>{t(lang, 'appearance')}</h2>
        <p className="muted small">{es ? 'Elige tema claro, oscuro o sigue la preferencia de tu sistema.' : 'Choose light mode, dark mode, or follow your system preference.'}</p>
        <ThemeSwitch theme={theme} setTheme={setTheme} lang={lang} />
      </section>

      <section className="card">
        <h2>{t(lang, 'language')}</h2>
        <p className="muted small">{es ? 'Cambia la interfaz y todas las lecciones. Tu progreso no cambia.' : 'Changes the interface and every lesson. Your progress stays the same.'}</p>
        <LangSwitch lang={lang} setLang={setLang} />
      </section>

      <section className="card">
        <h2>{t(lang, 'learners')}</h2>
        <p className="muted small">{t(lang, 'switchLearner')} {es ? 'Para cambiar de estudiante, cierra sesión y entra con otra cuenta.' : 'To switch, log out and log in with another account.'}</p>
        <ul className="learnerlist">
          {learners.map(l => (
            <li key={l.id}>
              <Icon name="user" size={16} />
              {l.name}
              {l.id === user.id && <span className="pill">{es ? 'Tú' : 'You'}</span>}
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2>{t(lang, 'aiStatus')}</h2>
        <p className={`status${ready ? ' ready' : ''}`}><Icon name={ready ? 'check' : 'alert'} />{tutorLine}</p>
        {health && !ready && (
          <p className="muted small">{es ? 'Para quien instaló la aplicación: añade una clave de OpenRouter en el servidor y reinícialo.' : 'For whoever set up this app: add an OpenRouter key on the server, then restart it.'}</p>
        )}
      </section>
    </div>
  )
}
