import { lazy, Suspense, useEffect, useState } from 'react'
import type { Attempt, BambooSummary, Health, Lang, Learner, PageProps, Progress, ReviewFlag, TutorContext, TutorNote, User } from './types'
import { t } from './i18n'
import { api, getToken, setToken } from './api'
import { BAMBOO_EARNED, nav, useHashRoute, type BambooEarnedPayload } from './nav'
import SelectionAsk from './components/SelectionAsk'
import LangSwitch from './components/LangSwitch'
import { ThemeToggle } from './components/ThemeSwitch'
import Icon from './components/Icon'
import Mascot from './components/Mascot'
import { applyTheme, readThemePref, resolveTheme, systemPrefersDark, type ThemePref } from './theme'
import { applyPreferencesToDom, DEFAULT_PREFS, normalizePreferences, readCachedPreferences, type UserPreferences } from './settingsLogic'

const TutorPanel = lazy(() => import('./components/Tutor'))
const Landing = lazy(() => import('./pages/Landing'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const CatalogPage = lazy(() => import('./pages/CatalogPage'))
const TopicPage = lazy(() => import('./pages/TopicPage'))
const LessonPage = lazy(() => import('./pages/LessonPage'))
const TestPage = lazy(() => import('./pages/TestPage'))
const RadioExamPage = lazy(() => import('./pages/RadioExamPage'))
const RadioLearnView = lazy(() => import('./pages/RadioLearnView'))
const ProgressPage = lazy(() => import('./pages/ProgressPage'))
const ReviewPage = lazy(() => import('./pages/ReviewPage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))

const EMPTY_BAMBOO: BambooSummary = {
  total: 0,
  byKind: { lesson: 0, explanation: 0, minigame: 0, quiz: 0, test: 0, review: 0 },
  recent: [],
}

const NAV: [path: string, key: string][] = [['', 'dashboard'], ['catalog', 'catalog'], ['progress', 'progress'], ['settings', 'settings']]

export default function App() {
  const route = useHashRoute()
  const [lang, setLang] = useState<Lang>((localStorage.getItem('dls-lang') as Lang) || 'en')
  const [theme, setTheme] = useState<ThemePref>(() => readThemePref())
  const [sysDark, setSysDark] = useState(() => systemPrefersDark())
  const resolvedTheme = resolveTheme(theme, sysDark)
  const [user, setUser] = useState<User | null>(null)
  const [authReady, setAuthReady] = useState(() => !getToken())
  const [progress, setProgress] = useState<Progress>({})
  const [review, setReview] = useState<ReviewFlag[]>([])
  const [attempts, setAttempts] = useState<Attempt[]>([])
  const [bamboo, setBamboo] = useState<BambooSummary>(EMPTY_BAMBOO)
  const [bambooToast, setBambooToast] = useState<{ id: number; earned: number } | null>(null)
  const [subscriptions, setSubscriptions] = useState<string[]>([])
  const [health, setHealth] = useState<Health | null>(null)
  const [learners, setLearners] = useState<Learner[]>([])
  const [loaded, setLoaded] = useState(false)
  const [notes, setNotes] = useState<TutorNote[]>([])
  const [prefs, setPrefs] = useState<UserPreferences>(() => readCachedPreferences())
  const [tutorCtx, setTutorCtx] = useState<TutorContext>({})
  // Closed by default at every width; the learner's last choice is remembered.
  const [tutorOpen, setTutorOpen] = useState(() => localStorage.getItem('dls-tutor-open') === '1')
  const [menuOpen, setMenuOpen] = useState(false)
  const es = lang === 'es'

  useEffect(() => {
    localStorage.setItem('dls-lang', lang)
    document.documentElement.lang = lang
  }, [lang])
  useEffect(() => { applyPreferencesToDom(prefs) }, [prefs])
  const changeLang = (next: Lang) => {
    setLang(next)
    if (user && user.locale !== next) {
      api.updateProfile({ locale: next }).then(r => setUser(r.user)).catch(() => { /* offline */ })
    }
  }
  useEffect(() => {
    applyTheme(theme)
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => { setSysDark(mq.matches); if (theme === 'system') applyTheme('system') }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [theme])
  useEffect(() => { localStorage.setItem('dls-tutor-open', tutorOpen ? '1' : '0') }, [tutorOpen])
  useEffect(() => { api.health().then(setHealth).catch(() => setHealth(null)) }, [])
  const refresh = async () => {
    try { const p = await api.progress(); const map: Progress = {}; for (const r of p.progress) map[r.lesson_id] = r; setProgress(map) } catch { /* offline */ }
    try { setReview((await api.review()).review) } catch { /* offline */ }
    try { setAttempts((await api.attempts()).attempts) } catch { /* offline */ }
    try { setBamboo(await api.bamboo()) } catch { /* offline */ }
    try { setSubscriptions((await api.subscriptions()).subscriptions) } catch { /* offline */ }
    try { setLearners((await api.learners()).learners) } catch { /* offline */ }
    try { setNotes((await api.tutorNotes()).notes) } catch { /* offline */ }
    setLoaded(true)
  }
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const onEarned = (e: Event) => {
      const { earned, total } = (e as CustomEvent<BambooEarnedPayload>).detail || {}
      if (!earned || earned <= 0) return
      if (typeof total === 'number') setBamboo(cur => ({ ...cur, total }))
      setBambooToast({ id: Date.now(), earned })
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => setBambooToast(null), 3200)
    }
    addEventListener(BAMBOO_EARNED, onEarned)
    return () => { removeEventListener(BAMBOO_EARNED, onEarned); if (timer) clearTimeout(timer) }
  }, [])
  const subscribeTopic = async (topicId: string) => {
    const r = await api.subscribe(topicId)
    setSubscriptions(r.subscriptions)
  }
  const unsubscribeTopic = async (topicId: string) => {
    const r = await api.unsubscribe(topicId)
    setSubscriptions(r.subscriptions)
  }
  const updatePrefs = async (patch: Partial<UserPreferences>) => {
    setPrefs(cur => normalizePreferences(patch, cur))
    try {
      const r = await api.updateSettings(patch)
      setPrefs(normalizePreferences(r.preferences))
      setUser(r.user)
    } catch { /* offline: keep local optimistic value */ }
  }
  const updateProfile = async (patch: { name?: string; email?: string; locale?: Lang }) => {
    const r = await api.updateProfile(patch)
    setUser(r.user)
    if (patch.locale) setLang(patch.locale)
    try { setLearners((await api.learners()).learners) } catch { /* offline */ }
  }
  const clearNotesState = () => setNotes([])
  useEffect(() => {
    if (!getToken()) return
    api.me().then(r => {
      setUser(r.user)
      setLang(r.user.locale === 'es' ? 'es' : 'en')
      setPrefs(normalizePreferences(r.user.preferences))
      setAuthReady(true)
      refresh()
    }).catch(() => { setToken(null); setAuthReady(true) })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => { if (user) refresh() }, [user?.id]) // eslint-disable-line

  const logout = async () => { try { await api.logout() } catch { /* ignore */ } setToken(null); setUser(null); setProgress({}); setAttempts([]); setReview([]); setBamboo(EMPTY_BAMBOO); setSubscriptions([]); setNotes([]); setPrefs({ ...DEFAULT_PREFS }); setLoaded(false); nav('') }

  if (!authReady) return <main className="center muted"><p>{es ? 'Cargando…' : 'Loading…'}</p></main>

  const fallback = <p className="muted">{es ? 'Cargando…' : 'Loading…'}</p>

  if (!user) return (
    <Suspense fallback={<main className="center muted">{fallback}</main>}>
      <Landing lang={lang} setLang={changeLang} resolvedTheme={resolvedTheme} setTheme={setTheme} onAuth={(tok, u) => { setToken(tok); setUser(u); setLang(u.locale === 'es' ? 'es' : 'en'); setPrefs(normalizePreferences(u.preferences)); refresh() }} />
    </Suspense>
  )

  // Every page receives the same props and destructures what it needs, so pages never require App changes.
  const props: PageProps = { lang, setLang: changeLang, theme, resolvedTheme, setTheme, user, progress, review, attempts, bamboo, learners, subscriptions, subscribeTopic, unsubscribeTopic, health, loaded, prefs, updatePrefs, updateProfile, clearNotesState, logout, refresh, setTutorCtx }
  const topicMatch = route.match(/^topic\/(.+)$/)
  const lessonMatch = route.match(/^lesson\/(.+)$/)
  const testMatch = route.match(/^test\/(.+)$/)
  const radioLearnMatch = route.match(/^radio\/([^/]+)\/learn\/([^/]+)(?:\/([^/]+))?$/)
  const radioMatch = route.match(/^radio\/([^/]+)\/(exam|drill|group|study)(?:\/([^/]+))?(?:\/(all))?$/)
  let page: React.ReactNode
  // key: a different topic/lesson/unit is a fresh page, never the previous one's step or result.
  if (topicMatch) page = <TopicPage key={topicMatch[1]} id={topicMatch[1]} {...props} />
  else if (lessonMatch) page = <LessonPage key={lessonMatch[1]} id={lessonMatch[1]} {...props} />
  else if (testMatch) page = <TestPage key={testMatch[1]} id={testMatch[1]} {...props} />
  else if (radioLearnMatch) page = <RadioLearnView key={route} poolId={radioLearnMatch[1]} subId={radioLearnMatch[2]} focusGroup={radioLearnMatch[3]} {...props} />
  else if (radioMatch) page = <RadioExamPage key={route} poolId={radioMatch[1]} mode={radioMatch[2] as 'exam' | 'drill' | 'group' | 'study'} scope={radioMatch[3]} all={radioMatch[4] === 'all'} {...props} />
  else if (route === 'catalog') page = <CatalogPage {...props} />
  else if (route === 'progress') page = <ProgressPage {...props} />
  else if (route === 'review') page = <ReviewPage {...props} />
  else if (route === 'settings') page = <SettingsPage {...props} />
  else page = <Dashboard {...props} />
  // Topics, lessons and tests belong to the learner's study flow, so they highlight Dashboard.
  const section = route === 'catalog' || route === 'progress' || route === 'settings' ? route : ''
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className={`layout${tutorOpen ? ' tutor-open' : ''}`}>
      <header className="topbar">
        <div className="shell topbar-in">
          <a className="brand" href="#/" onClick={closeMenu}>
            <span className="brand-mark"><Mascot pose="head" size={24} /></span>
            <span className="brand-name">{t(lang, 'appName')}</span>
          </a>
          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            aria-label={menuOpen ? (es ? 'Cerrar menú' : 'Close menu') : (es ? 'Abrir menú' : 'Open menu')}
          >
            <Icon name={menuOpen ? 'x' : 'menu'} size={20} />
          </button>
          <nav id="main-nav" className={`mainnav${menuOpen ? ' open' : ''}`} aria-label={es ? 'Principal' : 'Main'}>
            <div className="navlinks">
              {NAV.map(([path, key]) => (
                <a key={key} className="navlink" href={`#/${path}`} aria-current={section === path ? 'page' : undefined} onClick={closeMenu}>
                  {t(lang, key)}
                  {key === 'progress' && review.length > 0 && (
                    <span className="badge">{review.length}<span className="sr-only">{es ? ' para repasar' : ' to review'}</span></span>
                  )}
                </a>
              ))}
            </div>
            <div className="navuser">
              <ThemeToggle resolved={resolvedTheme} setTheme={setTheme} lang={lang} />
              <LangSwitch lang={lang} setLang={changeLang} />
              {prefs.bambooChip && (
                <a className="bamboochip" href="#/progress" onClick={closeMenu} title={`${bamboo.total} ${t(lang, 'bambooCanes')}`} aria-label={`${bamboo.total} ${t(lang, 'bambooCanes')}`}>
                  <Icon name="bamboo" size={15} />
                  <span>{bamboo.total}</span>
                </a>
              )}
              <span className="userchip"><Icon name="user" size={16} /><span>{user.name}</span></span>
              <button className="btn ghost small" onClick={logout}>{t(lang, 'logOut')}</button>
            </div>
          </nav>
          <button className="btn small tutor-toggle" aria-expanded={tutorOpen} title={es ? 'Preguntar al tutor' : 'Ask the tutor'} onClick={() => { setTutorOpen(!tutorOpen); closeMenu() }}>
            <Icon name="chat" size={16} />
            <span className="lbl">{es ? 'Tutor' : 'Ask tutor'}</span>
          </button>
        </div>
      </header>
      <main className="shell main"><Suspense fallback={fallback}>{page}</Suspense></main>
      {prefs.bambooToast && bambooToast && (
        <div key={bambooToast.id} className="bambootoast" role="status" aria-live="polite">
          <Icon name="bamboo" size={16} />
          <strong>+{bambooToast.earned}</strong>
          <span>{t(lang, 'bambooCanes')}</span>
        </div>
      )}
      <SelectionAsk
        lang={lang}
        context={tutorCtx}
        notes={notes}
        selectionEnabled={prefs.selectionToolbar}
        showHighlights={prefs.showHighlights}
        onNoteAdded={note => setNotes(cur => (cur.some(n => n.id === note.id) ? cur : [note, ...cur]))}
      />
      <Suspense fallback={null}>
        <TutorPanel lang={lang} context={tutorCtx} open={tutorOpen} setOpen={setTutorOpen} notes={notes} setNotes={setNotes} prefs={prefs} />
      </Suspense>
    </div>
  )
}
