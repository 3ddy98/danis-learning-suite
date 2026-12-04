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
export const api = {
  health: () => call('/api/health'),
  signup: (name: string, email: string, password: string, locale: string) => call('/api/auth/signup', { method: 'POST', body: JSON.stringify({ name, email, password, locale }) }),
  login: (email: string, password: string) => call('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  logout: () => call('/api/auth/logout', { method: 'POST' }),
  me: () => call('/api/auth/me'),
  learners: () => call('/api/learners'),
  subscriptions: (): Promise<{ subscriptions: string[] }> => call('/api/subscriptions'),
  subscribe: (topicId: string): Promise<{ ok: boolean; subscriptions: string[] }> => call('/api/subscriptions', { method: 'POST', body: JSON.stringify({ topicId }) }),
  unsubscribe: (topicId: string): Promise<{ ok: boolean; subscriptions: string[] }> => call(`/api/subscriptions/${encodeURIComponent(topicId)}`, { method: 'DELETE' }),
  progress: () => call('/api/progress'),
  saveProgress: (b: unknown) => call('/api/progress', { method: 'POST', body: JSON.stringify(b) }),
  attempt: (b: unknown) => call('/api/attempts', { method: 'POST', body: JSON.stringify(b) }),
  attempts: () => call('/api/attempts'),
  review: () => call('/api/review'),
  tutor: (b: unknown) => call('/api/tutor/chat', { method: 'POST', body: JSON.stringify(b) }),
  /** The caller's saved thread for one lesson ('' = pages outside a lesson), oldest first, latest 50. */
  tutorHistory: (lessonId: string): Promise<{ messages: { role: 'user' | 'assistant'; content: string; created_at: string }[] }> => call(`/api/tutor/history?lessonId=${encodeURIComponent(lessonId)}`),
}
