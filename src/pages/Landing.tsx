import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { CATALOG_TOPICS } from '../data/catalog'
import { findRadioMeta, subelementLabel } from '../data/radio/meta'
import { formatCategoryNames } from '../modules/registry'
import { L, type Interactive as InteractiveCfg, type LText, type Lang, type User } from '../types'
import { t } from '../i18n'
import { api } from '../api'
import LangSwitch from '../components/LangSwitch'
import { ThemeToggle } from '../components/ThemeSwitch'
import type { ResolvedTheme, ThemePref } from '../theme'
import Icon, { type IconName } from '../components/Icon'
import MathText from '../components/MathText'
import Mascot from '../components/Mascot'
import '../styles/landing.css'

const Interactive = lazy(() => import('../components/Interactive'))

const LANDING_DEMO: { title: LText; interactive: InteractiveCfg } = {
  title: L('Two-Step Equations', 'Ecuaciones de dos pasos'),
  interactive: {
    kind: 'balance',
    goal: L('Isolate x in 3x + 5 = 20 using two inverse steps.', 'Aísla x en 3x + 5 = 20 con dos pasos inversos.'),
    hint: L('First remove the +5, then split into 3 groups.', 'Primero quita el +5, luego divide en 3 grupos.'),
    params: { left: ['3x', '5'], right: ['20'] },
  },
}

type Mode = 'login' | 'signup'

function AuthModal({ mode, setMode, lang, onAuth }: { mode: Mode; setMode: (m: Mode | null) => void; lang: Lang; onAuth: (token: string, u: User) => void }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const signup = mode === 'signup'

  // Read during render: autoFocus has already moved focus by the time effects run.
  const [opener] = useState(() => document.activeElement as HTMLElement | null)
  // Escape closes; on close, focus goes back to whatever opened the dialog.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMode(null) }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      if (opener?.isConnected) opener.focus()
    }
  }, [setMode, opener])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setErr('')
    try { const r = signup ? await api.signup(name, email, pw, lang) : await api.login(email, pw); onAuth(r.token, r.user) }
    catch (ex) { setErr(ex instanceof Error ? ex.message : String(ex)) }
    finally { setBusy(false) }
  }

  return (
    <div className="modalback" onClick={() => setMode(null)}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="auth-title" onClick={e => e.stopPropagation()}>
        <button className="iconbtn close" onClick={() => setMode(null)} aria-label={lang === 'es' ? 'Cerrar' : 'Close'}><Icon name="x" size={20} /></button>
        <Mascot pose="head" size={48} className="landing-modal-mascot" />
        <h2 id="auth-title">{signup ? t(lang, 'createAccount') : t(lang, 'welcome')}</h2>
        <form onSubmit={submit}>
          {signup && <label>{t(lang, 'name')}<input required autoFocus value={name} onChange={e => setName(e.target.value)} autoComplete="name" /></label>}
          <label>{t(lang, 'email')}<input required autoFocus={!signup} type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" /></label>
          <label>{t(lang, 'password')}<input required type="password" minLength={6} value={pw} onChange={e => setPw(e.target.value)} autoComplete={signup ? 'new-password' : 'current-password'} /></label>
          {err && <p className="warn" role="alert">{err}</p>}
          <button className="btn primary big" disabled={busy}>{busy ? '…' : signup ? t(lang, 'signUp') : t(lang, 'logIn')}</button>
        </form>
        <div className="modal-foot">
          <p className="small">{signup ? t(lang, 'haveAccount') : t(lang, 'noAccount')} <button className="link" onClick={() => setMode(signup ? 'login' : 'signup')}>{signup ? t(lang, 'logIn') : t(lang, 'signUp')}</button></p>
          <p className="muted small">{t(lang, 'switchLearner')}</p>
        </div>
      </div>
    </div>
  )
}

const AROUND: { icon: IconName; title: LText; text: LText }[] = [
  {
    icon: 'clipboard',
    title: L('A test at the end of each unit', 'Un examen al final de cada unidad'),
    text: L('It builds a personal review plan that names exactly which lessons to revisit.', 'Crea un plan de repaso personal que te dice exactamente qué lecciones repasar.'),
  },
  {
    icon: 'chat',
    title: L('An AI tutor beside the lesson', 'Un tutor con IA junto a la lección'),
    text: L('It can see the page you are on, and it answers in your language.', 'Puede ver la página en la que estás y te responde en tu idioma.'),
  },
  {
    icon: 'chart',
    title: L('Progress you can see', 'Tu progreso, a la vista'),
    text: L('Every lesson, quiz and test is saved, so you always know what is done and what comes next.', 'Cada lección, cuestionario y examen se guarda, así siempre sabes qué has terminado y qué sigue.'),
  },
]

export default function Landing({ lang, setLang, resolvedTheme, setTheme, onAuth }: {
  lang: Lang
  setLang: (l: Lang) => void
  resolvedTheme: ResolvedTheme
  setTheme: (t: ThemePref) => void
  onAuth: (token: string, u: User) => void
}) {
  const [showAuth, setShowAuth] = useState<Mode | null>(null)
  const [demoDone, setDemoDone] = useState(false)
  const doneRef = useRef<HTMLDivElement>(null)
  const es = lang === 'es'
  const courses = CATALOG_TOPICS.filter(tp => tp.status === 'available')
  const later = CATALOG_TOPICS.filter(tp => tp.status !== 'available')
  const units = courses.flatMap(tp => tp.unitMeta)
  const lessons = units.flatMap(u => u.lessons)
  const minutes = lessons.map(l => l.minutes)
  const demo = LANDING_DEMO
  const p = demo.interactive.params
  const demoEq = `${(p.left as string[]).join(' + ')} = ${(p.right as string[]).join(' + ')}`
  const smooth = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  const toDemo = () => document.getElementById('try')?.scrollIntoView({ behavior: smooth() })

  useEffect(() => {
    if (demoDone) doneRef.current?.scrollIntoView({ behavior: smooth(), block: 'nearest' })
  }, [demoDone])

  const signUpBtn = (label: string, cls = 'btn primary big') =>
    <button className={cls} onClick={() => setShowAuth('signup')}>{label}</button>

  const steps: { icon: IconName; title: string; text: string }[] = [
    { icon: 'book', title: t(lang, 'teach'), text: es ? 'Una explicación breve, en palabras sencillas y con un diagrama.' : 'A short explanation in plain words, with a diagram.' },
    { icon: 'play', title: t(lang, 'examples'), text: es ? 'Avanzas por ejemplos resueltos y predices cada paso antes de verlo.' : 'You step through worked examples, predicting each next step before it appears.' },
    { icon: 'target', title: t(lang, 'interact'), text: es ? 'Pruebas la idea con tus manos: una balanza, una recta numérica, una gráfica, fichas de álgebra.' : 'You try the idea with your hands: a balance scale, a number line, a graph, algebra tiles.' },
    { icon: 'check', title: t(lang, 'quiz'), text: es ? 'Cinco preguntas para comprobar que lo entendiste. Se aprueba con el 80 %.' : 'Five questions to check you have it. 80% passes.' },
  ]

  const facts: { icon: IconName; title: string; text: string }[] = [
    {
      icon: 'book',
      title: es ? 'Un curso completo de Álgebra I' : 'A complete Algebra I course',
      text: es
        ? `${lessons.length} lecciones cortas en ${units.length} unidades: de números y expresiones a ecuaciones, desigualdades, gráficas, sistemas, funciones, crecimiento exponencial, factorización y cuadráticas.`
        : `${lessons.length} short lessons in ${units.length} units, from numbers and expressions to equations, inequalities, graphing, systems, functions, exponential growth, factoring and quadratics.`,
    },
    {
      icon: 'home',
      title: es ? 'Situaciones de la vida real' : 'Real life, all the way through',
      text: es
        ? 'Dividir una cuenta, comparar precios, ajustar una receta, calcular tiempos de viaje, sueldos y ahorros.'
        : 'Splitting a bill, comparing prices, scaling a recipe, travel time, wages and savings.',
    },
    {
      icon: 'chat',
      title: es ? 'En español y en inglés' : 'In English and Spanish',
      text: es
        ? 'Cambia de idioma en cualquier momento sin perder tu lugar.'
        : 'Switch language at any moment without losing your place.',
    },
    {
      icon: 'user',
      title: es ? 'Tu propio progreso' : 'Your own progress',
      text: es
        ? 'Cada persona que aprende en este dispositivo tiene su cuenta y su progreso.'
        : 'Each learner on this device has their own account and their own progress.',
    },
  ]

  const mark = <span className="brand-mark"><Mascot pose="head" size={24} /></span>

  return (
    <div className="landing">
      <header className="topbar" inert={!!showAuth}>
        <div className="shell topbar-in">
          <span className="brand">{mark}<span className="brand-name">{t(lang, 'appName')}</span></span>
          <div className="landing-actions">
            <ThemeToggle resolved={resolvedTheme} setTheme={setTheme} lang={lang} />
            <LangSwitch lang={lang} setLang={setLang} />
            <button className="btn ghost small landing-auth" onClick={() => setShowAuth('login')}>{t(lang, 'logIn')}</button>
            <button className="btn small landing-auth" onClick={() => setShowAuth('signup')}>{t(lang, 'signUp')}</button>
          </div>
        </div>
      </header>

      <main inert={!!showAuth}>
        <section className="shell landing-hero" aria-labelledby="landing-title">
          <div className="landing-hero-text">
            <p className="landing-eyebrow">{es ? 'Matemáticas a tu ritmo, empezando por Álgebra I' : 'Maths at your own pace, starting with Algebra I'}</p>
            <h1 id="landing-title">
              {es ? 'Ya usas álgebra todos los días.' : 'You already use algebra every day.'}{' '}
              <span>{es ? 'Ahora aprende a escribirla.' : 'Now learn to write it down.'}</span>
            </h1>
            <p className="landing-lede">{es
              ? 'Un curso a tu ritmo para cualquiera que quiera aprender álgebra. Las lecciones parten de lo que ya haces, como dividir una cuenta o comparar precios, y te llevan paso a paso hasta las ecuaciones y las gráficas.'
              : 'A self-paced course for anyone learning algebra. Lessons start from things you already do, like splitting a bill or comparing prices, and take you step by step to equations and graphs.'}</p>
            <div className="landing-cta">
              {signUpBtn(es ? 'Crea tu cuenta' : 'Create your account')}
              <button className="btn big" onClick={() => setShowAuth('login')}>{t(lang, 'logIn')}</button>
            </div>
            <p className="landing-try-link">
              <button className="link" onClick={toDemo}>{es ? 'O prueba un ejercicio primero, sin cuenta' : 'Or try an exercise first, no account needed'}</button>
            </p>
            <ul className="landing-meta">
              <li><Icon name="book" /> {es ? `${lessons.length} lecciones cortas` : `${lessons.length} short lessons`}</li>
              <li><Icon name="clock" /> {es ? `De ${Math.min(...minutes)} a ${Math.max(...minutes)} minutos cada una` : `${Math.min(...minutes)}–${Math.max(...minutes)} minutes each`}</li>
              <li><Icon name="chat" /> {es ? 'Español e inglés' : 'English and Spanish'}</li>
            </ul>
          </div>
          <div className="landing-art">
            <p className="landing-bubble">{es ? 'Hola. Empecemos por lo que ya sabes.' : 'Hello. Let’s start with what you already know.'}</p>
            <Mascot pose="wave" size={340} />
          </div>
        </section>

        <section className="shell landing-section landing-for" aria-labelledby="for-title">
          <div>
            <p className="landing-eyebrow">{es ? 'Para qué sirve' : 'What it is for'}</p>
            <h2 id="for-title">{es ? 'Hecho para aprender desde la base' : 'Made to learn from the ground up'}</h2>
            <p className="landing-prose">{es
              ? 'No necesitas saber álgebra para empezar. Cada lección es corta, explica una sola idea en palabras sencillas y usa situaciones que ya conoces.'
              : 'You do not need any algebra to start. Each lesson is short, explains one idea in plain words, and uses situations you already know.'}</p>
            <figure className="landing-translate">
              <figcaption className="landing-translate-label">{es ? 'En palabras de todos los días' : 'In everyday words'}</figcaption>
              <p className="landing-translate-words">{es ? '«Cuatro amigos dividen una cuenta de $86 en partes iguales.»' : '“Four friends split an $86 bill equally.”'}</p>
              <span className="landing-translate-arrow"><Icon name="arrow-right" size={20} /></span>
              <p className="landing-translate-label">{es ? 'En álgebra' : 'In algebra'}</p>
              <p className="landing-translate-math"><MathText text="4x = 86" /></p>
              <p className="landing-translate-note">{es ? 'x es lo que paga cada amigo. Así empieza la primera lección.' : 'x is what each friend pays. That is how the first lesson begins.'}</p>
            </figure>
          </div>
          <ul className="landing-facts">
            {facts.map(f => (
              <li key={f.icon}>
                <span className="landing-tile"><Icon name={f.icon} size={20} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="landing-band" aria-labelledby="how-title">
          <div className="shell landing-section">
            <p className="landing-eyebrow">{es ? 'Cómo funciona' : 'How it works'}</p>
            <h2 id="how-title">{es ? 'Cada lección sigue los mismos cuatro pasos' : 'Every lesson follows the same four steps'}</h2>
            <p className="landing-prose">{es ? 'Así siempre sabes dónde estás y qué viene después.' : 'So you always know where you are and what comes next.'}</p>
            <ol className="landing-steps">
              {steps.map((s, i) => (
                <li key={s.icon}>
                  <span className="landing-stepnum" aria-hidden="true">{i + 1}</span>
                  <h3><Icon name={s.icon} /> {s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="landing-around">
              <Mascot pose="read" size={200} />
              <div>
                <h3>{es ? 'Y alrededor de las lecciones' : 'And around the lessons'}</h3>
                <ul>
                  {AROUND.map(a => (
                    <li key={a.icon}>
                      <span className="landing-tile"><Icon name={a.icon} size={20} /></span>
                      <div><strong>{a.title[lang]}</strong><p>{a.text[lang]}</p></div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="shell landing-section landing-demo" id="try" aria-labelledby="try-title">
          <div className="landing-demo-intro">
            <p className="landing-eyebrow">{es ? 'Pruébalo ahora' : 'Try it now'}</p>
            <h2 id="try-title">{es ? 'Haz un ejercicio, sin crear cuenta' : 'Do one exercise, no account needed'}</h2>
            <p className="landing-prose">{es
              ? `Este es el paso práctico de la lección «${demo.title.es}». Quita lo mismo de ambos platillos para que la balanza siga nivelada y luego reparte lo que queda en grupos iguales, hasta que x quede sola.`
              : `This is the hands-on step from the lesson “${demo.title.en}”. Take the same off both pans so the scale stays level, then split what is left into equal groups, until x is on its own.`}</p>
            <p className="landing-prose muted">{es
              ? 'Equivocarse está bien: la balanza te muestra por qué y puedes volver a intentarlo.'
              : 'Wrong choices are fine: the scale shows you why, and you can try again.'}</p>
          </div>
          <div className="landing-demo-play">
            <Suspense fallback={<p className="muted">{es ? 'Cargando ejercicio…' : 'Loading exercise…'}</p>}>
              <Interactive cfg={demo.interactive} lang={lang} onComplete={() => setDemoDone(true)} onState={() => {}} doneText={lang === 'es' ? '¡Meta lograda! Dejaste x sola.' : 'Goal met! You got x on its own.'} />
            </Suspense>
            <div aria-live="polite" ref={doneRef}>
              {demoDone && <div className="card landing-done">
                <Mascot pose="cheer" size={112} />
                <div>
                  <h3>{es ? 'Acabas de hacer álgebra.' : 'You just did algebra.'}</h3>
                  <p>{es ? 'Resolviste ' : 'You solved '}<MathText text={demoEq} />{es
                    ? ' haciendo lo mismo en ambos lados, un paso a la vez. El curso entero se construye sobre esta idea.'
                    : ' by doing the same thing to both sides, one step at a time. The whole course builds on that idea.'}</p>
                  {signUpBtn(es ? 'Crea tu cuenta para seguir' : 'Create your account to keep going', 'btn primary')}
                </div>
              </div>}
            </div>
          </div>
        </section>

        <section className="shell landing-section" aria-labelledby="topics-title">
          <p className="landing-eyebrow">{t(lang, 'topics')}</p>
          <h2 id="topics-title">{formatCategoryNames(lang)}</h2>
          {courses.map(course => {
            const pool = course.radioPool ? findRadioMeta(course.radioPool) : undefined
            if (pool) {
              return <div className="card landing-course" key={course.id}>
                <div className="landing-course-head">
                  <h3>{course.title[lang]}</h3>
                  <span className="pill">{es ? 'Disponible' : 'Available now'}</span>
                </div>
                <p className="muted">{course.description[lang]} {es
                  ? `${pool.pool_size} preguntas oficiales NCVEC · ${pool.subelements.length} subelementos · simulacro FCC de ${pool.exam_questions} preguntas (${pool.passing_score} para aprobar).`
                  : `${pool.pool_size} official NCVEC questions · ${pool.subelements.length} subelements · ${pool.exam_questions}-question FCC exam (${pool.passing_score} to pass).`}</p>
                <ol className="landing-units">
                  {pool.subelements.map(sub => (
                    <li key={sub.id}>
                      <span>{sub.id} · {sub.pool_questions} {es ? 'preg.' : 'Qs'} ({sub.exam_questions} {es ? 'en examen' : 'on exam'})</span>
                      <strong>{subelementLabel(sub)[lang]}</strong>
                    </li>
                  ))}
                </ol>
              </div>
            }
            const cl = course.unitMeta.flatMap(u => u.lessons)
            const ch = Math.round(cl.reduce((sum, l) => sum + l.minutes, 0) / 60)
            const first = units.indexOf(course.unitMeta[0]) // units are numbered across courses, as on the dashboard
            return <div className="card landing-course" key={course.id}>
              <div className="landing-course-head">
                <h3>{course.title[lang]}</h3>
                <span className="pill">{es ? 'Disponible' : 'Available now'}</span>
              </div>
              <p className="muted">{course.description[lang]} {es
                ? `${course.unitMeta.length} unidades · ${cl.length} lecciones · unas ${ch} horas en total.`
                : `${course.unitMeta.length} units · ${cl.length} lessons · about ${ch} hours in all.`}</p>
              <ol className="landing-units" start={first + 1}>
                {course.unitMeta.map((u, i) => (
                  <li key={u.id}>
                    <span>{es ? 'Unidad' : 'Unit'} {first + i + 1} · {u.lessons.length} {t(lang, 'lessons')}</span>
                    <strong>{u.title[lang]}</strong>
                  </li>
                ))}
              </ol>
            </div>
          })}
          <p className="landing-soon">
            <span className="pill">{es ? 'Próximamente' : 'Coming soon'}</span>{' '}
            {later.map(tp => tp.title[lang]).join(' · ')}
          </p>
        </section>

        <section className="shell landing-section" aria-labelledby="final-title">
          <div className="landing-final">
            <h2 id="final-title">{es ? 'Cuando quieras, empezamos' : 'Ready when you are'}</h2>
            <p>{es
              ? 'Crea tu cuenta y empieza por la primera lección: «Ya usas álgebra todos los días».'
              : 'Create your account and start with the first lesson: “You Already Use Algebra Every Day”.'}</p>
            <div className="landing-cta">
              {signUpBtn(es ? 'Crea tu cuenta' : 'Create your account')}
              <button className="btn big" onClick={() => setShowAuth('login')}>{t(lang, 'logIn')}</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-foot" inert={!!showAuth}>
        <div className="shell">
          <span className="brand">{mark}<span className="brand-name">{t(lang, 'appName')}</span></span>
          <span className="muted small">{es ? 'Álgebra I en español y en inglés' : 'Algebra I in English and Spanish'}</span>
        </div>
      </footer>

      {showAuth && <AuthModal mode={showAuth} setMode={setShowAuth} lang={lang} onAuth={onAuth} />}
    </div>
  )
}
