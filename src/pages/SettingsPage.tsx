import { useEffect, useState } from 'react'
import type { PageProps, TutorMode } from '../types'
import type {
  HighlightColorPref,
  HistoryDrawerPref,
  MotionPref,
  ReviewSizePref,
  TextSizePref,
  TutorDepthPref,
  TutorLangPref,
  TutorWidthPref,
} from '../settingsLogic'
import { t } from '../i18n'
import { api } from '../api'
import { CATALOG_TOPICS } from '../data/catalog'
import { notifyTutorCleared } from '../nav'
import LangSwitch from '../components/LangSwitch'
import { ThemeSwitch } from '../components/ThemeSwitch'
import Icon, { type IconName } from '../components/Icon'
import '../styles/settings.css'

type SectionId = 'account' | 'appearance' | 'language' | 'tutor' | 'study' | 'data'

function ToggleSwitch({ checked, label, onChange }: { checked: boolean; label: string; onChange: (next: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className="set-toggle"
      onClick={() => onChange(!checked)}
    />
  )
}

export default function SettingsPage({
  lang,
  setLang,
  theme,
  setTheme,
  health,
  user,
  learners,
  subscriptions,
  unsubscribeTopic,
  prefs,
  updatePrefs,
  updateProfile,
  clearNotesState,
  logout,
  refresh,
  setTutorCtx,
}: PageProps) {
  const es = lang === 'es'
  const tr = (en: string, sp: string) => (es ? sp : en)

  const [activeSec, setActiveSec] = useState<SectionId>('account')

  // Account & Profile forms
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [profileBusy, setProfileBusy] = useState(false)
  const [profileMsg, setProfileMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null)

  const [curPw, setCurPw] = useState('')
  const [newPw, setNewPw] = useState('')
  const [pwBusy, setPwBusy] = useState(false)
  const [pwMsg, setPwMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null)

  const [sessMsg, setSessMsg] = useState<string | null>(null)

  // Custom tutor instructions draft
  const [instructions, setInstructions] = useState(prefs.tutorInstructions)
  const [prevSavedInstr, setPrevSavedInstr] = useState(prefs.tutorInstructions)
  if (prevSavedInstr !== prefs.tutorInstructions) {
    setPrevSavedInstr(prefs.tutorInstructions)
    setInstructions(prefs.tutorInstructions)
  }
  const [instrSaved, setInstrSaved] = useState(false)

  // Data, export & danger zone states
  const [exporting, setExporting] = useState(false)
  const [dataMsg, setDataMsg] = useState<string | null>(null)
  const [confirmChats, setConfirmChats] = useState(false)
  const [confirmNotes, setConfirmNotes] = useState(false)
  const [resetScope, setResetScope] = useState<string>('all')
  const [confirmReset, setConfirmReset] = useState(false)
  const [delOpen, setDelOpen] = useState(false)
  const [delPw, setDelPw] = useState('')
  const [delErr, setDelErr] = useState<string | null>(null)
  const [delBusy, setDelBusy] = useState(false)

  useEffect(() => {
    setTutorCtx({
      lessonTitle: t(lang, 'settings'),
      step: 'settings',
      visibleText: tr(
        'Settings page: account profile, appearance, reading comfort, language, AI tutor defaults, study habits, and data controls.',
        'Página de ajustes: cuenta, apariencia, lectura, idioma, preferencias del tutor IA, estudio y datos.',
      ),
    })
  }, [lang, setTutorCtx]) // eslint-disable-line react-hooks/exhaustive-deps

  const sections: { id: SectionId; icon: IconName; label: string }[] = [
    { id: 'account', icon: 'user', label: tr('Account', 'Cuenta') },
    { id: 'appearance', icon: 'sun', label: tr('Appearance', 'Apariencia') },
    { id: 'language', icon: 'globe', label: tr('Language', 'Idioma') },
    { id: 'tutor', icon: 'sparkles', label: tr('AI Tutor', 'Tutor IA') },
    { id: 'study', icon: 'bamboo', label: tr('Study', 'Estudio') },
    { id: 'data', icon: 'shield', label: tr('Data & Privacy', 'Datos') },
  ]

  const jumpTo = (id: SectionId) => {
    setActiveSec(id)
    document.getElementById(`set-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setProfileMsg(null)
    setProfileBusy(true)
    try {
      await updateProfile({ name: name.trim(), email: email.trim() })
      setProfileMsg({ kind: 'ok', text: tr('Profile updated.', 'Perfil actualizado.') })
    } catch (err) {
      setProfileMsg({ kind: 'err', text: (err as Error).message || tr('Could not update profile.', 'No se pudo actualizar el perfil.') })
    } finally {
      setProfileBusy(false)
    }
  }

  const savePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setPwMsg(null)
    if (newPw.length < 6) {
      setPwMsg({ kind: 'err', text: tr('New password must be at least 6 characters.', 'La nueva contraseña debe tener al menos 6 caracteres.') })
      return
    }
    setPwBusy(true)
    try {
      await api.changePassword({ currentPassword: curPw, newPassword: newPw })
      setCurPw('')
      setNewPw('')
      setPwMsg({ kind: 'ok', text: tr('Password updated.', 'Contraseña actualizada.') })
    } catch (err) {
      setPwMsg({ kind: 'err', text: (err as Error).message || tr('Could not update password.', 'No se pudo cambiar la contraseña.') })
    } finally {
      setPwBusy(false)
    }
  }

  const signOutOthers = async () => {
    setSessMsg(null)
    try {
      const r = await api.logoutOtherSessions()
      setSessMsg(
        r.revoked > 0
          ? tr(`Signed out ${r.revoked} other session(s).`, `Se cerraron ${r.revoked} sesiones en otros dispositivos.`)
          : tr('No other active sessions found.', 'No había otras sesiones activas.'),
      )
    } catch {
      setSessMsg(tr('Could not reach the server.', 'No se pudo conectar con el servidor.'))
    }
  }

  const saveInstructions = async () => {
    await updatePrefs({ tutorInstructions: instructions })
    setInstrSaved(true)
    setTimeout(() => setInstrSaved(false), 2000)
  }

  const downloadExport = async () => {
    setExporting(true)
    setDataMsg(null)
    try {
      const payload = await api.exportData()
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `danis-learning-suite-export-${new Date().toISOString().slice(0, 10)}.json`
      a.click()
      URL.revokeObjectURL(url)
      setDataMsg(tr('Export downloaded.', 'Exportación descargada.'))
    } catch {
      setDataMsg(tr('Could not export your data right now.', 'No se pudieron exportar tus datos ahora.'))
    } finally {
      setExporting(false)
    }
  }

  const clearChats = async () => {
    if (!confirmChats) { setConfirmChats(true); return }
    setConfirmChats(false)
    try {
      await api.clearAllTutorHistory()
      notifyTutorCleared()
      setDataMsg(tr('All tutor chats cleared.', 'Se borraron todos los chats del tutor.'))
    } catch {
      setDataMsg(tr('Could not clear chats.', 'No se pudieron borrar los chats.'))
    }
  }

  const clearNotes = async () => {
    if (!confirmNotes) { setConfirmNotes(true); return }
    setConfirmNotes(false)
    try {
      await api.clearAllTutorNotes()
      clearNotesState()
      setDataMsg(tr('All saved notes and highlights cleared.', 'Se borraron todas las notas y resaltados.'))
    } catch {
      setDataMsg(tr('Could not clear notes.', 'No se pudieron borrar las notas.'))
    }
  }

  const runReset = async () => {
    if (!confirmReset) { setConfirmReset(true); return }
    setConfirmReset(false)
    try {
      if (resetScope === 'all') {
        await api.resetProgress({ all: true })
        setDataMsg(tr('All learning progress and Bamboo Canes reset.', 'Se reinició todo tu progreso y cañas de bambú.'))
      } else {
        const topic = CATALOG_TOPICS.find(tp => tp.id === resetScope)
        const lessonIds = topic ? topic.unitMeta.flatMap(u => u.lessons.map(l => l.id)) : []
        await api.resetProgress({ topicId: resetScope, lessonIds })
        setDataMsg(tr(`Progress reset for ${topic?.title.en || resetScope}.`, `Se reinició el progreso de ${topic?.title.es || resetScope}.`))
      }
      refresh()
    } catch {
      setDataMsg(tr('Could not reset progress.', 'No se pudo reiniciar el progreso.'))
    }
  }

  const confirmDeleteAccount = async (e: React.FormEvent) => {
    e.preventDefault()
    setDelErr(null)
    setDelBusy(true)
    try {
      await api.deleteAccount(delPw)
      await logout()
    } catch (err) {
      setDelErr((err as Error).message || tr('Incorrect password.', 'Contraseña incorrecta.'))
      setDelBusy(false)
    }
  }

  const subscribedTopics = CATALOG_TOPICS.filter(tp => subscriptions.includes(tp.id))
  const ready = !!health?.aiConfigured
  const tutorLine = !health
    ? tr("Can't reach the app's server right now, so the tutor can't answer.", 'No se puede conectar con el servidor de la aplicación ahora mismo, así que el tutor no puede responder.')
    : ready
      ? `${t(lang, 'configured')}. ${tr('Open it from the top bar or press Ctrl/Cmd + / on any page.', 'Ábrelo desde la barra superior o pulsa Ctrl/Cmd + / en cualquier página.')}`
      : `${t(lang, 'notConfigured')}. ${tr('Everything else works normally.', 'Todo lo demás funciona con normalidad.')}`

  const textSizes: { id: TextSizePref; label: string }[] = [
    { id: 'compact', label: tr('Compact', 'Compacto') },
    { id: 'standard', label: tr('Standard', 'Estándar') },
    { id: 'large', label: tr('Large', 'Grande') },
  ]
  const hlColors: { id: HighlightColorPref; label: string }[] = [
    { id: 'amber', label: tr('Amber', 'Ámbar') },
    { id: 'mint', label: tr('Mint', 'Menta') },
    { id: 'sky', label: tr('Sky', 'Cielo') },
    { id: 'rose', label: tr('Rose', 'Rosa') },
  ]
  const motions: { id: MotionPref; label: string }[] = [
    { id: 'system', label: tr('Follow system', 'Sistema') },
    { id: 'reduce', label: tr('Always reduce', 'Reducir') },
  ]
  const tutorLangs: { id: TutorLangPref; label: string }[] = [
    { id: 'match', label: tr('Match app', 'Igual que la app') },
    { id: 'en', label: 'English' },
    { id: 'es', label: 'Español' },
  ]
  const tutorModes: { id: TutorMode; label: string }[] = [
    { id: 'coach', label: tr('Coach', 'Guía') },
    { id: 'explain', label: tr('Explain', 'Explicar') },
    { id: 'quiz', label: tr('Quiz me', 'Evalúame') },
  ]
  const tutorDepths: { id: TutorDepthPref; label: string }[] = [
    { id: 'concise', label: tr('Concise', 'Conciso') },
    { id: 'balanced', label: tr('Balanced', 'Equilibrado') },
    { id: 'detailed', label: tr('Detailed', 'Detallado') },
  ]
  const tutorWidths: { id: TutorWidthPref; label: string }[] = [
    { id: 'remember', label: tr('Remember last', 'Recordar') },
    { id: 'compact', label: tr('Compact', 'Normal') },
    { id: 'wide', label: tr('Wide', 'Ancho') },
  ]
  const reviewSizes: { id: ReviewSizePref; label: string }[] = [
    { id: 5, label: tr('5 · Quick', '5 · Rápido') },
    { id: 10, label: tr('10 · Standard', '10 · Estándar') },
    { id: 15, label: tr('15 · Deep', '15 · Profundo') },
  ]
  const drawerPrefs: { id: HistoryDrawerPref; label: string }[] = [
    { id: 'auto', label: tr('Learn step', 'Paso aprender') },
    { id: 'expanded', label: tr('Always open', 'Abierto') },
    { id: 'collapsed', label: tr('Collapsed', 'Cerrado') },
  ]

  return (
    <div className="settings-page">
      <header className="settings-head">
        <h1>{t(lang, 'settings')}</h1>
        <p className="muted">{tr('Personalize your account, reading comfort, AI tutor, and study workflow.', 'Personaliza tu cuenta, lectura, tutor IA y ritmo de estudio.')}</p>
      </header>

      <div className="settings-shell">
        <nav className="settings-nav" aria-label={tr('Settings sections', 'Secciones de ajustes')}>
          {sections.map(s => (
            <button
              key={s.id}
              type="button"
              className={`settings-navbtn${activeSec === s.id ? ' on' : ''}`}
              aria-current={activeSec === s.id ? 'location' : undefined}
              onClick={() => jumpTo(s.id)}
            >
              <Icon name={s.icon} size={16} />
              <span>{s.label}</span>
            </button>
          ))}
        </nav>

        <div className="settings-col">
          {/* 1. Account & Profile */}
          <section id="set-account" className="card settings-sec">
            <div className="settings-sechead"><Icon name="user" size={18} /><h2>{tr('Account & Profile', 'Cuenta y perfil')}</h2></div>
            <p className="muted small">{tr('Update your learner details, password, and active device sessions.', 'Actualiza tus datos, contraseña y sesiones activas.')}</p>

            <div className="set-list">
              <div className="set-row stack">
                <form className="set-form" onSubmit={saveProfile}>
                  <div className="set-formgrid">
                    <label className="field">
                      {t(lang, 'name')}
                      <input className="input" value={name} onChange={e => setName(e.target.value)} maxLength={80} required />
                    </label>
                    <label className="field">
                      {t(lang, 'email')}
                      <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} maxLength={140} required />
                    </label>
                  </div>
                  <div className="set-formfoot">
                    <button type="submit" className="btn primary small" disabled={profileBusy || (!name.trim() || !email.trim())}>
                      {profileBusy ? tr('Saving…', 'Guardando…') : tr('Save profile', 'Guardar perfil')}
                    </button>
                    {profileMsg && <span className={`set-msg ${profileMsg.kind}`} role="status">{profileMsg.text}</span>}
                  </div>
                </form>
              </div>

              <div className="set-row stack">
                <div className="set-meta">
                  <strong>{tr('Change password', 'Cambiar contraseña')}</strong>
                  <p>{tr('Use at least 6 characters.', 'Usa al menos 6 caracteres.')}</p>
                </div>
                <form className="set-form" onSubmit={savePassword}>
                  <div className="set-formgrid">
                    <label className="field">
                      {tr('Current password', 'Contraseña actual')}
                      <input className="input" type="password" value={curPw} onChange={e => setCurPw(e.target.value)} autoComplete="current-password" required />
                    </label>
                    <label className="field">
                      {tr('New password', 'Nueva contraseña')}
                      <input className="input" type="password" value={newPw} onChange={e => setNewPw(e.target.value)} minLength={6} autoComplete="new-password" required />
                    </label>
                  </div>
                  <div className="set-formfoot">
                    <button type="submit" className="btn small" disabled={pwBusy || !curPw || newPw.length < 6}>
                      {pwBusy ? tr('Updating…', 'Actualizando…') : tr('Update password', 'Actualizar contraseña')}
                    </button>
                    {pwMsg && <span className={`set-msg ${pwMsg.kind}`} role="status">{pwMsg.text}</span>}
                  </div>
                </form>
              </div>

              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Other active sessions', 'Otras sesiones activas')}</strong>
                  <p>{tr('Sign out of other browsers or devices while staying signed in here.', 'Cierra sesión en otros navegadores o dispositivos manteniendo esta sesión.')}</p>
                  {sessMsg && <p className="set-msg ok" role="status">{sessMsg}</p>}
                </div>
                <div className="set-ctrl">
                  <button type="button" className="btn small" onClick={signOutOthers}>
                    {tr('Sign out other devices', 'Cerrar otras sesiones')}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Appearance & Reading Comfort */}
          <section id="set-appearance" className="card settings-sec">
            <div className="settings-sechead"><Icon name="sun" size={18} /><h2>{tr('Appearance & Reading Comfort', 'Apariencia y lectura')}</h2></div>
            <p className="muted small">{tr('Tune theme, reading scale, highlight tint, and animation behavior.', 'Ajusta el tema, tamaño de lectura, color de resaltado y animaciones.')}</p>

            <div className="set-list">
              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Theme', 'Tema')}</strong>
                  <p>{tr('Choose light mode, dark mode, or follow your OS.', 'Elige claro, oscuro o sigue el tema del sistema.')}</p>
                </div>
                <div className="set-ctrl"><ThemeSwitch theme={theme} setTheme={setTheme} lang={lang} /></div>
              </div>

              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Reading text size', 'Tamaño del texto')}</strong>
                  <p>{tr('Applies to lessons, study guides, and tutor replies.', 'Se aplica a lecciones, guías y respuestas del tutor.')}</p>
                </div>
                <div className="set-ctrl">
                  <div className="set-seg" role="group" aria-label={tr('Reading text size', 'Tamaño del texto')}>
                    {textSizes.map(opt => (
                      <button key={opt.id} type="button" className={prefs.textSize === opt.id ? 'on' : ''} aria-pressed={prefs.textSize === opt.id} onClick={() => updatePrefs({ textSize: opt.id })}>
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Highlight color', 'Color de resaltado')}</strong>
                  <p>{tr('Tint used for saved inline lesson highlights and badges.', 'Color para los pasajes resaltados y sus etiquetas.')}</p>
                </div>
                <div className="set-ctrl">
                  <div className="set-swatches" role="group" aria-label={tr('Highlight color', 'Color de resaltado')}>
                    {hlColors.map(c => (
                      <button key={c.id} type="button" className={`set-swatch${prefs.highlightColor === c.id ? ' on' : ''}`} aria-pressed={prefs.highlightColor === c.id} onClick={() => updatePrefs({ highlightColor: c.id })}>
                        <span className={`set-dot ${c.id}`} aria-hidden="true" />
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Reduced motion', 'Movimiento reducido')}</strong>
                  <p>{tr('Disable transitions and animated celebrations for distraction-free focus.', 'Desactiva transiciones y animaciones para estudiar sin distracciones.')}</p>
                </div>
                <div className="set-ctrl">
                  <div className="set-seg" role="group" aria-label={tr('Reduced motion', 'Movimiento reducido')}>
                    {motions.map(m => (
                      <button key={m.id} type="button" className={prefs.reducedMotion === m.id ? 'on' : ''} aria-pressed={prefs.reducedMotion === m.id} onClick={() => updatePrefs({ reducedMotion: m.id })}>
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Language & Bilingual Study */}
          <section id="set-language" className="card settings-sec">
            <div className="settings-sechead"><Icon name="globe" size={18} /><h2>{tr('Language & Bilingual Study', 'Idioma y estudio bilingüe')}</h2></div>
            <p className="muted small">{tr('Saved to your profile so your language follows you across devices.', 'Se guarda en tu perfil para mantenerse en todos tus dispositivos.')}</p>

            <div className="set-list">
              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('App & lesson language', 'Idioma de la app y lecciones')}</strong>
                  <p>{tr('Switches menus, lessons, and practice without affecting your progress.', 'Cambia menús, lecciones y práctica sin afectar tu progreso.')}</p>
                </div>
                <div className="set-ctrl"><LangSwitch lang={lang} setLang={setLang} /></div>
              </div>

              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('AI Tutor reply language', 'Idioma de respuestas del tutor IA')}</strong>
                  <p>{tr('Study lessons in one language while getting tutor explanations in another.', 'Lee lecciones en un idioma y recibe explicaciones del tutor en otro.')}</p>
                </div>
                <div className="set-ctrl">
                  <div className="set-seg" role="group" aria-label={tr('AI Tutor reply language', 'Idioma del tutor IA')}>
                    {tutorLangs.map(opt => (
                      <button key={opt.id} type="button" className={prefs.tutorLang === opt.id ? 'on' : ''} aria-pressed={prefs.tutorLang === opt.id} onClick={() => updatePrefs({ tutorLang: opt.id })}>
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. AI Tutor & Highlights */}
          <section id="set-tutor" className="card settings-sec">
            <div className="settings-sechead"><Icon name="sparkles" size={18} /><h2>{tr('AI Tutor & Highlights', 'Tutor IA y resaltados')}</h2></div>
            <p className="muted small">{tr('Customize how the tutor teaches, responds, and interacts with your highlights.', 'Configura cómo enseña el tutor y cómo funcionan tus resaltados.')}</p>

            <div className="set-list">
              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Default teaching mode', 'Modo de enseñanza predeterminado')}</strong>
                  <p>{tr('Active exams still lock to Coach mode automatically.', 'Los exámenes activos siempre usan modo Guía automáticamente.')}</p>
                </div>
                <div className="set-ctrl">
                  <div className="set-seg" role="group" aria-label={tr('Default teaching mode', 'Modo de enseñanza')}>
                    {tutorModes.map(m => (
                      <button key={m.id} type="button" className={prefs.tutorDefaultMode === m.id ? 'on' : ''} aria-pressed={prefs.tutorDefaultMode === m.id} onClick={() => updatePrefs({ tutorDefaultMode: m.id })}>
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Response style', 'Estilo de respuesta')}</strong>
                  <p>{tr('Guides explanation depth without ever truncating replies.', 'Orienta el nivel de detalle sin recortar las respuestas.')}</p>
                </div>
                <div className="set-ctrl">
                  <div className="set-seg" role="group" aria-label={tr('Response style', 'Estilo de respuesta')}>
                    {tutorDepths.map(d => (
                      <button key={d.id} type="button" className={prefs.tutorDepth === d.id ? 'on' : ''} aria-pressed={prefs.tutorDepth === d.id} onClick={() => updatePrefs({ tutorDepth: d.id })}>
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="set-row stack">
                <div className="set-meta">
                  <strong>{tr('Custom tutor instructions', 'Instrucciones personalizadas del tutor')}</strong>
                  <p>{tr('Optional study preferences appended to every chat (e.g. "use everyday analogies" or "show every algebra step").', 'Preferencias opcionales para cada chat (ej. "usa analogías cotidianas" o "muestra cada paso").')}</p>
                </div>
                <textarea
                  className="set-textarea"
                  value={instructions}
                  maxLength={500}
                  placeholder={tr('Example: Explain formulas intuitively first, then show a quick numerical check.', 'Ejemplo: Explica primero la intuición y luego haz una comprobación numérica rápida.')}
                  onChange={e => setInstructions(e.target.value)}
                />
                <div className="set-formfoot">
                  <div className="set-ctrl">
                    <button type="button" className="btn primary small" disabled={instructions.trim() === prefs.tutorInstructions} onClick={saveInstructions}>
                      {tr('Save instructions', 'Guardar instrucciones')}
                    </button>
                    {instructions && (
                      <button type="button" className="btn ghost small" onClick={() => { setInstructions(''); updatePrefs({ tutorInstructions: '' }) }}>
                        {tr('Clear', 'Limpiar')}
                      </button>
                    )}
                    {instrSaved && <span className="set-msg ok" role="status">{tr('Saved.', 'Guardado.')}</span>}
                  </div>
                  <span className="muted small">{instructions.length}/500</span>
                </div>
              </div>

              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Text selection toolbar', 'Barra de selección de texto')}</strong>
                  <p>{tr('Show the floating "Ask tutor / Save note" pill when you highlight text.', 'Muestra la barra flotante "Preguntar / Guardar nota" al seleccionar texto.')}</p>
                </div>
                <div className="set-ctrl">
                  <ToggleSwitch checked={prefs.selectionToolbar} label={tr('Text selection toolbar', 'Barra de selección de texto')} onChange={v => updatePrefs({ selectionToolbar: v })} />
                </div>
              </div>

              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Show saved highlights on lessons', 'Mostrar resaltados guardados en lecciones')}</strong>
                  <p>{tr('Turn off temporarily for clean self-testing without deleting your saved notes.', 'Desactívalo temporalmente para repasarte sin borrar tus notas.')}</p>
                </div>
                <div className="set-ctrl">
                  <ToggleSwitch checked={prefs.showHighlights} label={tr('Show saved highlights on lessons', 'Mostrar resaltados en lecciones')} onChange={v => updatePrefs({ showHighlights: v })} />
                </div>
              </div>

              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Default sidebar width', 'Ancho predeterminado del tutor')}</strong>
                  <p>{tr('Choose a fixed width or remember where you last dragged it.', 'Elige un ancho fijo o recuerda el último tamaño usado.')}</p>
                </div>
                <div className="set-ctrl">
                  <div className="set-seg" role="group" aria-label={tr('Default sidebar width', 'Ancho del tutor')}>
                    {tutorWidths.map(w => (
                      <button key={w.id} type="button" className={prefs.tutorWidthPref === w.id ? 'on' : ''} aria-pressed={prefs.tutorWidthPref === w.id} onClick={() => updatePrefs({ tutorWidthPref: w.id })}>
                        {w.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="set-row stack">
                <div className="set-statusbox">
                  <p className={`status${ready ? ' ready' : ''}`} style={{ margin: 0 }}>
                    <Icon name={ready ? 'check' : 'alert'} />
                    <span>{tutorLine}</span>
                  </p>
                  {health && (
                    <div className="set-statusmeta">
                      <span>{tr('Model', 'Modelo')}: <code>{health.model}</code></span>
                      {health.db && <span>{tr('Database', 'Base de datos')}: <code>{health.db}</code></span>}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* 5. Study & Bamboo Canes */}
          <section id="set-study" className="card settings-sec">
            <div className="settings-sechead"><Icon name="bamboo" size={18} /><h2>{tr('Study & Bamboo Canes', 'Estudio y cañas de bambú')}</h2></div>
            <p className="muted small">{tr('Tune daily reviews, lesson panels, score notifications, and active topics.', 'Ajusta repasos diarios, paneles de lección, notificaciones y temas activos.')}</p>

            <div className="set-list">
              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Daily review length', 'Duración del repaso diario')}</strong>
                  <p>{tr('Number of questions per spaced-repetition review session.', 'Cantidad de preguntas por sesión de repaso espaciado.')}</p>
                </div>
                <div className="set-ctrl">
                  <div className="set-seg" role="group" aria-label={tr('Daily review length', 'Duración del repaso')}>
                    {reviewSizes.map(r => (
                      <button key={r.id} type="button" className={prefs.reviewSize === r.id ? 'on' : ''} aria-pressed={prefs.reviewSize === r.id} onClick={() => updatePrefs({ reviewSize: r.id })}>
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Lesson history drawer', 'Panel de historia en lecciones')}</strong>
                  <p>{tr('Control whether the math history sidebar opens automatically.', 'Controla si el panel de historia se abre automáticamente.')}</p>
                </div>
                <div className="set-ctrl">
                  <div className="set-seg" role="group" aria-label={tr('Lesson history drawer', 'Panel de historia')}>
                    {drawerPrefs.map(d => (
                      <button key={d.id} type="button" className={prefs.historyDrawer === d.id ? 'on' : ''} aria-pressed={prefs.historyDrawer === d.id} onClick={() => updatePrefs({ historyDrawer: d.id })}>
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Bamboo Canes earn toast', 'Notificación de cañas de bambú')}</strong>
                  <p>{tr('Show a brief +N Bamboo Canes banner whenever you complete an activity.', 'Muestra un aviso breve de +N cañas de bambú al completar una actividad.')}</p>
                </div>
                <div className="set-ctrl">
                  <ToggleSwitch checked={prefs.bambooToast} label={tr('Bamboo Canes earn toast', 'Notificación de cañas')} onChange={v => updatePrefs({ bambooToast: v })} />
                </div>
              </div>

              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Topbar Bamboo Canes badge', 'Insignia de cañas en la barra superior')}</strong>
                  <p>{tr('Display your running Bamboo Canes total in the header bar.', 'Muestra tu total de cañas de bambú en la barra superior.')}</p>
                </div>
                <div className="set-ctrl">
                  <ToggleSwitch checked={prefs.bambooChip} label={tr('Topbar Bamboo Canes badge', 'Insignia en barra superior')} onChange={v => updatePrefs({ bambooChip: v })} />
                </div>
              </div>

              <div className="set-row stack">
                <div className="set-formfoot">
                  <div className="set-meta">
                    <strong>{tr('Subscribed topics', 'Temas suscritos')} ({subscribedTopics.length})</strong>
                    <p>{tr('Unsubscribing removes a topic from your dashboard while keeping your saved progress.', 'Quitar un tema lo oculta del panel sin borrar tu progreso guardado.')}</p>
                  </div>
                  <a className="btn small" href="#/catalog">{tr('Browse catalog', 'Ver catálogo')}</a>
                </div>
                {subscribedTopics.length === 0 ? (
                  <p className="muted small" style={{ margin: 0 }}>{tr('No topics subscribed yet.', 'Todavía no tienes temas suscritos.')}</p>
                ) : (
                  <ul className="set-topiclist">
                    {subscribedTopics.map(tp => (
                      <li key={tp.id}>
                        <a href={`#/topic/${tp.id}`}>{tp.title[lang]}</a>
                        <button type="button" className="btn ghost small" onClick={() => unsubscribeTopic(tp.id)}>
                          {tr('Unsubscribe', 'Quitar')}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>

          {/* 6. Data, Privacy & Danger Zone */}
          <section id="set-data" className="card settings-sec">
            <div className="settings-sechead"><Icon name="shield" size={18} /><h2>{tr('Learners & Data Export', 'Estudiantes y exportación')}</h2></div>
            <p className="muted small">{tr('Switch accounts on this device or download a complete JSON backup of your learning data.', 'Cambia de cuenta en este dispositivo o descarga una copia JSON de tus datos.')}</p>

            <div className="set-list">
              <div className="set-row stack">
                <div className="set-formfoot">
                  <div className="set-meta">
                    <strong>{t(lang, 'learners')}</strong>
                    <p>{t(lang, 'switchLearner')}</p>
                  </div>
                  <button type="button" className="btn small" onClick={() => logout()}>
                    {tr('Switch account', 'Cambiar cuenta')}
                  </button>
                </div>
                <ul className="learnerlist">
                  {learners.map(l => (
                    <li key={l.id}>
                      <Icon name="user" size={16} />
                      <span>{l.name}</span>
                      {l.id === user.id && <span className="pill">{tr('You', 'Tú')}</span>}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Export my study data', 'Exportar mis datos de estudio')}</strong>
                  <p>{tr('Downloads progress, quiz/test attempts, Bamboo Canes, notes, highlights, and chat history as JSON.', 'Descarga progreso, intentos, cañas de bambú, notas, resaltados e historial en JSON.')}</p>
                </div>
                <div className="set-ctrl">
                  <button type="button" className="btn small" disabled={exporting} onClick={downloadExport}>
                    <Icon name="download" size={15} />
                    {exporting ? tr('Exporting…', 'Exportando…') : tr('Download JSON', 'Descargar JSON')}
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="card settings-sec set-danger" aria-label={tr('Danger zone', 'Zona de peligro')}>
            <div className="settings-sechead"><Icon name="alert" size={18} /><h2>{tr('Reset & Danger Zone', 'Reiniciar y zona de peligro')}</h2></div>
            <p className="muted small">{tr('Permanent actions for clearing study history, resetting progress, or deleting your account.', 'Acciones permanentes para borrar historial, reiniciar progreso o eliminar tu cuenta.')}</p>
            {dataMsg && <p className="set-msg ok" role="status">{dataMsg}</p>}

            <div className="set-list">
              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Clear all tutor chats', 'Borrar todos los chats del tutor')}</strong>
                  <p>{tr('Deletes all AI chat threads while keeping your saved notes and progress.', 'Elimina todas las conversaciones sin borrar tus notas ni tu progreso.')}</p>
                </div>
                <div className="set-ctrl">
                  <button type="button" className="btn danger small" onClick={clearChats} onBlur={() => setConfirmChats(false)}>
                    {confirmChats ? tr('Click again to confirm', 'Pulsa de nuevo para confirmar') : tr('Clear chats', 'Borrar chats')}
                  </button>
                </div>
              </div>

              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Clear all notes & highlights', 'Borrar todas las notas y resaltados')}</strong>
                  <p>{tr('Deletes every saved study note and removes inline lesson highlights.', 'Elimina todas las notas guardadas y quita los resaltados de las lecciones.')}</p>
                </div>
                <div className="set-ctrl">
                  <button type="button" className="btn danger small" onClick={clearNotes} onBlur={() => setConfirmNotes(false)}>
                    {confirmNotes ? tr('Click again to confirm', 'Pulsa de nuevo para confirmar') : tr('Clear notes', 'Borrar notas')}
                  </button>
                </div>
              </div>

              <div className="set-row">
                <div className="set-meta">
                  <strong>{tr('Reset learning progress', 'Reiniciar progreso de estudio')}</strong>
                  <p>{tr('Reset one topic’s lesson progress, or wipe all progress, attempts, and Bamboo Canes.', 'Reinicia un tema concreto o todo tu progreso, intentos y cañas de bambú.')}</p>
                </div>
                <div className="set-ctrl">
                  <select
                    className="set-select"
                    aria-label={tr('Scope to reset', 'Alcance del reinicio')}
                    value={resetScope}
                    onChange={e => { setResetScope(e.target.value); setConfirmReset(false) }}
                  >
                    <option value="all">{tr('All topics & Bamboo Canes', 'Todos los temas y cañas')}</option>
                    {CATALOG_TOPICS.filter(tp => tp.status === 'available').map(tp => (
                      <option key={tp.id} value={tp.id}>{tp.title[lang]}</option>
                    ))}
                  </select>
                  <button type="button" className="btn danger small" onClick={runReset} onBlur={() => setConfirmReset(false)}>
                    {confirmReset ? tr('Confirm reset', 'Confirmar reinicio') : tr('Reset', 'Reiniciar')}
                  </button>
                </div>
              </div>

              <div className="set-row stack">
                <div className="set-formfoot">
                  <div className="set-meta">
                    <strong>{tr('Delete account', 'Eliminar cuenta')}</strong>
                    <p>{tr('Permanently removes your account and all associated progress, notes, and chat history.', 'Elimina permanentemente tu cuenta junto con todo tu progreso, notas e historial.')}</p>
                  </div>
                  <button type="button" className="btn danger small" onClick={() => { setDelOpen(!delOpen); setDelErr(null); setDelPw('') }}>
                    {delOpen ? tr('Cancel', 'Cancelar') : tr('Delete account', 'Eliminar cuenta')}
                  </button>
                </div>
                {delOpen && (
                  <form className="set-delbox" onSubmit={confirmDeleteAccount}>
                    <label className="field">
                      {tr('Confirm your password to permanently delete this account', 'Confirma tu contraseña para eliminar permanentemente esta cuenta')}
                      <input className="input" type="password" value={delPw} onChange={e => setDelPw(e.target.value)} autoComplete="current-password" required />
                    </label>
                    <div className="set-formfoot">
                      <button type="submit" className="btn danger small" disabled={delBusy || !delPw}>
                        {delBusy ? tr('Deleting…', 'Eliminando…') : tr('Permanently delete account', 'Eliminar definitivamente')}
                      </button>
                      {delErr && <span className="set-msg err" role="alert">{delErr}</span>}
                    </div>
                  </form>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
