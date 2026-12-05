import type { BambooSummary, Lang, TutorMessage, TutorNote, TutorThread, User } from './types'
import type { UserPreferences } from './settingsLogic'
import { notifyBambooEarned } from './nav'

const TOKEN = 'dls-token'
export const getToken = () => localStorage.getItem(TOKEN)
export const setToken = (t: string | null) => t ? localStorage.setItem(TOKEN, t) : localStorage.removeItem(TOKEN)

async function call(path: string, opts: RequestInit = {}) {
  const res = await fetch(path, { ...opts, headers: { 'Content-Type': 'application/json', ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}), ...(opts.headers || {}) } })
  const data = await res.json().catch(() => ({}))
  // status lets a caller choose its own learner-facing wording (e.g. the tutor's 503 vs 502).
  if (!res.ok) throw Object.assign(new Error(data.error || `HTTP ${res.status}`), { status: res.status })
  return data
}

export interface TutorStreamDone {
  reply: string
  model?: string
  mode?: string
  messageId?: number
  aborted?: boolean
}

async function tutorStream(
  payload: Record<string, unknown>,
  opts: { onDelta?: (delta: string) => void; signal?: AbortSignal } = {},
): Promise<TutorStreamDone> {
  const res = await fetch('/api/tutor/chat', {
    method: 'POST',
    signal: opts.signal,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'text/event-stream',
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
    },
    body: JSON.stringify({ ...payload, stream: true }),
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw Object.assign(new Error(data.error || `HTTP ${res.status}`), { status: res.status })
  }
  const ctype = res.headers.get('content-type') || ''
  if (!ctype.includes('text/event-stream') || !res.body) {
    const data = await res.json()
    if (data.reply) opts.onDelta?.(data.reply)
    return { reply: data.reply || '', model: data.model, mode: data.mode }
  }
  const reader = res.body.getReader()
  const dec = new TextDecoder()
  let buf = ''
  let reply = ''
  let doneMeta: TutorStreamDone = { reply: '' }
  const handleLine = (raw: string) => {
    const line = raw.trim()
    if (!line.startsWith('data:')) return
    const body = line.slice(5).trim()
    if (!body || body === '[DONE]') return
    const parsed = JSON.parse(body) as { delta?: string; done?: boolean; reply?: string; model?: string; mode?: string; messageId?: number; aborted?: boolean; error?: string }
    if (parsed.error) throw Object.assign(new Error(parsed.error), { status: 502 })
    if (typeof parsed.delta === 'string' && parsed.delta) {
      reply += parsed.delta
      opts.onDelta?.(parsed.delta)
    }
    if (parsed.done) {
      doneMeta = { reply: parsed.reply ?? reply, model: parsed.model, mode: parsed.mode, messageId: parsed.messageId, aborted: parsed.aborted }
    }
  }
  while (true) {
    const { value, done } = await reader.read()
    if (done) break
    buf += dec.decode(value, { stream: true })
    const lines = buf.split('\n')
    buf = lines.pop() ?? ''
    for (const raw of lines) handleLine(raw)
  }
  buf += dec.decode()
  if (buf.trim()) {
    for (const raw of buf.split('\n')) handleLine(raw)
  }
  return { ...doneMeta, reply: doneMeta.reply || reply }
}

export const api = {
  health: () => call('/api/health'),
  signup: (name: string, email: string, password: string, locale: string) => call('/api/auth/signup', { method: 'POST', body: JSON.stringify({ name, email, password, locale }) }),
  login: (email: string, password: string) => call('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  logout: () => call('/api/auth/logout', { method: 'POST' }),
  logoutOtherSessions: (): Promise<{ ok: boolean; revoked: number }> => call('/api/auth/logout-other', { method: 'POST' }),
  me: (): Promise<{ user: User }> => call('/api/auth/me'),
  updateProfile: (b: { name?: string; email?: string; locale?: Lang }): Promise<{ user: User }> => call('/api/auth/me', { method: 'PATCH', body: JSON.stringify(b) }),
  changePassword: (b: { currentPassword: string; newPassword: string }): Promise<{ ok: boolean }> => call('/api/auth/password', { method: 'POST', body: JSON.stringify(b) }),
  deleteAccount: (password: string): Promise<{ ok: boolean }> => call('/api/auth/me', { method: 'DELETE', body: JSON.stringify({ password }) }),
  updateSettings: (patch: Partial<UserPreferences>): Promise<{ preferences: UserPreferences; user: User }> => call('/api/settings', { method: 'PATCH', body: JSON.stringify(patch) }),
  exportData: (): Promise<Record<string, unknown>> => call('/api/export'),
  resetProgress: (b: { topicId?: string; lessonIds?: string[]; all?: boolean }): Promise<{ ok: boolean; scope: string }> => call('/api/progress/reset', { method: 'POST', body: JSON.stringify(b) }),
  learners: () => call('/api/learners'),
  subscriptions: (): Promise<{ subscriptions: string[] }> => call('/api/subscriptions'),
  subscribe: (topicId: string): Promise<{ ok: boolean; subscriptions: string[] }> => call('/api/subscriptions', { method: 'POST', body: JSON.stringify({ topicId }) }),
  unsubscribe: (topicId: string): Promise<{ ok: boolean; subscriptions: string[] }> => call(`/api/subscriptions/${encodeURIComponent(topicId)}`, { method: 'DELETE' }),
  progress: () => call('/api/progress'),
  saveProgress: async (b: unknown) => {
    const r = await call('/api/progress', { method: 'POST', body: JSON.stringify(b) })
    if (r.earned > 0) notifyBambooEarned(r.earned, r.totalBamboo)
    return r
  },
  attempt: async (b: unknown) => {
    const r = await call('/api/attempts', { method: 'POST', body: JSON.stringify(b) })
    if (r.earned > 0) notifyBambooEarned(r.earned, r.totalBamboo)
    return r
  },
  attempts: () => call('/api/attempts'),
  bamboo: (): Promise<BambooSummary> => call('/api/bamboo'),
  review: () => call('/api/review'),
  tutor: (b: unknown) => call('/api/tutor/chat', { method: 'POST', body: JSON.stringify(b) }),
  tutorStream,
  /** The caller's saved thread for one lesson ('' = pages outside a lesson), oldest first, latest 50. */
  tutorHistory: (lessonId: string): Promise<{ messages: TutorMessage[] }> => call(`/api/tutor/history?lessonId=${encodeURIComponent(lessonId)}`),
  clearTutorHistory: (lessonId: string): Promise<{ ok: boolean }> => call(`/api/tutor/history?lessonId=${encodeURIComponent(lessonId)}`, { method: 'DELETE' }),
  clearAllTutorHistory: (): Promise<{ ok: boolean }> => call('/api/tutor/history?all=1', { method: 'DELETE' }),
  tutorThreads: (): Promise<{ threads: TutorThread[] }> => call('/api/tutor/threads'),
  tutorNotes: (): Promise<{ notes: TutorNote[] }> => call('/api/tutor/notes'),
  addTutorNote: (b: { lessonId: string; topicId: string; title: string; content: string; source?: 'chat' | 'highlight'; anchor?: string }): Promise<{ note: TutorNote; duplicate?: boolean }> => call('/api/tutor/notes', { method: 'POST', body: JSON.stringify(b) }),
  deleteTutorNote: (id: number): Promise<{ ok: boolean }> => call(`/api/tutor/notes/${id}`, { method: 'DELETE' }),
  clearAllTutorNotes: (): Promise<{ ok: boolean }> => call('/api/tutor/notes', { method: 'DELETE' }),
}
