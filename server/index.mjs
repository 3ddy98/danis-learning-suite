import { createServer } from 'node:http'
import { DatabaseSync } from 'node:sqlite'
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import { readFileSync, existsSync } from 'node:fs'
import { join, extname } from 'node:path'

const PORT = process.env.PORT || 8787
const db = new DatabaseSync(join(process.cwd(), 'data', 'app.db'))
db.exec(`
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT UNIQUE NOT NULL, pass_hash TEXT NOT NULL, salt TEXT NOT NULL, locale TEXT DEFAULT 'en', created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS progress(user_id INTEGER NOT NULL, lesson_id TEXT NOT NULL, topic_id TEXT, unit_id TEXT, step TEXT DEFAULT 'teach', status TEXT DEFAULT 'not-started', quiz_best INTEGER DEFAULT 0, interactive_done INTEGER DEFAULT 0, updated_at TEXT DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id, lesson_id));
CREATE TABLE IF NOT EXISTS attempts(id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, ref_type TEXT, ref_id TEXT, score INTEGER, passed INTEGER, answers_json TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS review_flags(user_id INTEGER NOT NULL, lesson_id TEXT NOT NULL, skill TEXT, source TEXT, cleared INTEGER DEFAULT 0, created_at TEXT DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id, lesson_id));
CREATE TABLE IF NOT EXISTS tutor_messages(id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, lesson_id TEXT, role TEXT, content TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS subscriptions(user_id INTEGER NOT NULL, topic_id TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id, topic_id));
CREATE TABLE IF NOT EXISTS settings(key TEXT PRIMARY KEY, value TEXT);
`)
// One-time backfill so existing learners keep topics they already started on their dashboard.
if (!db.prepare("SELECT value FROM settings WHERE key='migrated_subscriptions_v1'").get()) {
  db.exec(`INSERT OR IGNORE INTO subscriptions(user_id, topic_id) SELECT DISTINCT user_id, topic_id FROM progress WHERE topic_id IS NOT NULL AND topic_id != ''`)
  db.prepare("INSERT OR REPLACE INTO settings(key, value) VALUES('migrated_subscriptions_v1', '1')").run()
}

const hash = (pw, salt) => scryptSync(pw, salt, 64).toString('hex')
const json = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS' }); res.end(JSON.stringify(obj)) }
const body = req => new Promise(r => { let d = ''; req.on('data', c => d += c); req.on('end', () => { try { r(JSON.parse(d || '{}')) } catch { r({}) } }) })
const authUser = req => {
  const t = (req.headers.authorization || '').replace('Bearer ', '')
  if (!t) return null
  const row = db.prepare('SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=?').get(t)
  return row || null
}
const publicUser = u => u && ({ id: u.id, name: u.name, email: u.email, locale: u.locale })

async function tutor(req, res, user) {
  const b = await body(req)
  const key = process.env.OPENROUTER_API_KEY
  if (!key) return json(res, 503, { error: 'OPENROUTER_API_KEY is not configured on the server. Create a .env file (see .env.example) or set the environment variable, then restart. The rest of the app works without it.', code: 'NO_KEY' })
  const model = process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini'
  const ctx = b.context || {}
  const system = `FORMATTING: Your replies are rendered as Markdown and LaTeX in the chat UI. Use Markdown freely (short headings, bullet and numbered lists, bold for key terms, tables when comparing, fenced code blocks for step-by-step work) and LaTeX for all mathematics: inline $...$ and display $$...$$. ALWAYS wrap equations and expressions in LaTeX delimiters instead of plain text, e.g. $3x + 5 = 20$. Write currency amounts as USD 50 (not with a dollar sign) outside math delimiters so they are not parsed as math. Keep answers concise and structured.

You are a patient study tutor for a learner in the app "Danis Learning Suite" (covering Digital SAT prep and FCC Amateur Radio licensing). Answer in ${b.lang === 'es' ? 'Spanish' : 'English'} unless the learner writes otherwise. Be Socratic: give hints and clear concept explanations, do NOT directly answer a graded quiz/test question the learner pastes while taking a test. Current page context: topic=${ctx.topicId || ''}, unit=${ctx.unitId || ''}, lesson=${ctx.lessonId || ''} "${ctx.lessonTitle || ''}", step=${ctx.step || ''}. Lesson objective: ${ctx.objective || ''}. Visible lesson content: ${(ctx.visibleText || '').slice(0, 4000)} Current question (if any): ${ctx.currentQuestion || 'none'} Learner's last answer: ${ctx.lastAnswer || 'none'} Interactive state: ${JSON.stringify(ctx.interactiveState || {})}`
  try {
    const r = await fetch('https://openrouter.ai/api/v1/chat/completions', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'HTTP-Referer': 'http://localhost', 'X-Title': 'Danis Learning Suite' }, body: JSON.stringify({ model, messages: [{ role: 'system', content: system }, ...(b.messages || [])], max_tokens: 700 }) })
    const data = await r.json()
    if (!r.ok) return json(res, 502, { error: data?.error?.message || 'OpenRouter request failed', code: 'OPENROUTER_ERROR' })
    const reply = data.choices?.[0]?.message?.content || ''
    // Save the exchange only once it succeeded, so a retry never leaves a duplicate unanswered question in the history.
    const asked = (b.messages || []).at(-1)
    const save = db.prepare('INSERT INTO tutor_messages(user_id,lesson_id,role,content) VALUES(?,?,?,?)')
    if (asked?.role === 'user' && typeof asked.content === 'string') save.run(user.id, ctx.lessonId || '', 'user', asked.content)
    save.run(user.id, ctx.lessonId || '', 'assistant', reply)
    return json(res, 200, { reply, model })
  } catch (e) { return json(res, 502, { error: String(e.message || e), code: 'NETWORK_ERROR' }) }
}

const server = createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return json(res, 204, {})
  const url = new URL(req.url, 'http://localhost')
  const path = url.pathname
  try {
    if (path === '/api/health') return json(res, 200, { ok: true, db: 'sqlite', users: db.prepare('SELECT COUNT(*) c FROM users').get().c, aiConfigured: !!process.env.OPENROUTER_API_KEY, model: process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini' })
    if (path === '/api/auth/signup' && req.method === 'POST') {
      const b = await body(req)
      if (!b.name?.trim() || !b.email?.includes('@') || !b.password || b.password.length < 6) return json(res, 400, { error: 'Name, a valid email, and a password of at least 6 characters are required.' })
      if (db.prepare('SELECT id FROM users WHERE email=?').get(b.email.toLowerCase())) return json(res, 409, { error: 'An account with this email already exists. Log in instead.' })
      const salt = randomBytes(16).toString('hex')
      const info = db.prepare('INSERT INTO users(name,email,pass_hash,salt,locale) VALUES(?,?,?,?,?)').run(b.name.trim(), b.email.toLowerCase(), hash(b.password, salt), salt, b.locale || 'en')
      const token = randomBytes(32).toString('hex')
      db.prepare('INSERT INTO sessions(token,user_id) VALUES(?,?)').run(token, Number(info.lastInsertRowid))
      return json(res, 201, { token, user: publicUser(db.prepare('SELECT * FROM users WHERE id=?').get(Number(info.lastInsertRowid))) })
    }
    if (path === '/api/auth/login' && req.method === 'POST') {
      const b = await body(req)
      const u = db.prepare('SELECT * FROM users WHERE email=?').get((b.email || '').toLowerCase())
      if (!u) return json(res, 401, { error: 'No account found for this email. Sign up first.' })
      const a = Buffer.from(hash(b.password || '', u.salt), 'hex'), c = Buffer.from(u.pass_hash, 'hex')
      if (a.length !== c.length || !timingSafeEqual(a, c)) return json(res, 401, { error: 'Incorrect password.' })
      const token = randomBytes(32).toString('hex')
      db.prepare('INSERT INTO sessions(token,user_id) VALUES(?,?)').run(token, u.id)
      return json(res, 200, { token, user: publicUser(u) })
    }
    if (path === '/api/auth/logout' && req.method === 'POST') { db.prepare('DELETE FROM sessions WHERE token=?').run((req.headers.authorization || '').replace('Bearer ', '')); return json(res, 200, { ok: true }) }
    if (path === '/api/auth/me') { const u = authUser(req); return u ? json(res, 200, { user: publicUser(u) }) : json(res, 401, { error: 'Not logged in' }) }

    const user = authUser(req)
    if (path.startsWith('/api/progress') || path.startsWith('/api/attempts') || path.startsWith('/api/review') || path.startsWith('/api/tutor') || path.startsWith('/api/subscriptions') || path === '/api/learners') {
      if (!user) return json(res, 401, { error: 'Login required' })
    }
    const listSubs = uid => db.prepare('SELECT topic_id FROM subscriptions WHERE user_id=? ORDER BY created_at ASC, topic_id ASC').all(uid).map(r => r.topic_id)
    if (path === '/api/learners') return json(res, 200, { learners: db.prepare('SELECT id,name FROM users ORDER BY created_at').all() })
    if (path === '/api/subscriptions' && req.method === 'GET') return json(res, 200, { subscriptions: listSubs(user.id) })
    if (path === '/api/subscriptions' && req.method === 'POST') {
      const b = await body(req)
      const topicId = typeof b.topicId === 'string' ? b.topicId.trim() : ''
      if (!topicId || topicId.length > 64) return json(res, 400, { error: 'A valid topicId is required.' })
      db.prepare('INSERT OR IGNORE INTO subscriptions(user_id,topic_id) VALUES(?,?)').run(user.id, topicId)
      return json(res, 201, { ok: true, subscriptions: listSubs(user.id) })
    }
    if (path.startsWith('/api/subscriptions/') && req.method === 'DELETE') {
      let topicId = ''
      try { topicId = decodeURIComponent(path.slice('/api/subscriptions/'.length)).trim() } catch { /* bad uri */ }
      if (!topicId) return json(res, 400, { error: 'A valid topicId is required.' })
      db.prepare('DELETE FROM subscriptions WHERE user_id=? AND topic_id=?').run(user.id, topicId)
      return json(res, 200, { ok: true, subscriptions: listSubs(user.id) })
    }
    if (path === '/api/progress' && req.method === 'GET') return json(res, 200, { progress: db.prepare('SELECT * FROM progress WHERE user_id=?').all(user.id) })
    if (path === '/api/progress' && req.method === 'POST') {
      const b = await body(req)
      db.prepare(`INSERT INTO progress(user_id,lesson_id,topic_id,unit_id,step,status,quiz_best,interactive_done,updated_at) VALUES(?,?,?,?,?,?,?,?,CURRENT_TIMESTAMP)
        ON CONFLICT(user_id,lesson_id) DO UPDATE SET step=excluded.step,status=excluded.status,quiz_best=MAX(progress.quiz_best,excluded.quiz_best),interactive_done=MAX(progress.interactive_done,excluded.interactive_done),updated_at=CURRENT_TIMESTAMP`)
        .run(user.id, b.lessonId, b.topicId || '', b.unitId || '', b.step || 'teach', b.status || 'in-progress', b.quizBest || 0, b.interactiveDone ? 1 : 0)
      return json(res, 200, { ok: true })
    }
    if (path === '/api/attempts' && req.method === 'POST') {
      const b = await body(req)
      const info = db.prepare('INSERT INTO attempts(user_id,ref_type,ref_id,score,passed,answers_json) VALUES(?,?,?,?,?,?)').run(user.id, b.refType, b.refId, Math.round(b.score || 0), b.passed ? 1 : 0, JSON.stringify(b.perLesson || []))
      // diagnosis: flag lessons below 70% on a test
      if (b.refType === 'test') for (const p of (b.perLesson || [])) {
        if (p.pct < 70) db.prepare('INSERT INTO review_flags(user_id,lesson_id,skill,source) VALUES(?,?,?,?) ON CONFLICT(user_id,lesson_id) DO UPDATE SET cleared=0,skill=excluded.skill,source=excluded.source').run(user.id, p.lessonId, p.skill, `test:${b.refId}`)
        else db.prepare('UPDATE review_flags SET cleared=1 WHERE user_id=? AND lesson_id=?').run(user.id, p.lessonId)
      }
      if (b.refType === 'quiz' && b.passed) db.prepare('UPDATE review_flags SET cleared=1 WHERE user_id=? AND lesson_id=?').run(user.id, b.refId)
      return json(res, 201, { id: Number(info.lastInsertRowid) })
    }
    if (path === '/api/attempts' && req.method === 'GET') return json(res, 200, { attempts: db.prepare('SELECT * FROM attempts WHERE user_id=? ORDER BY id DESC LIMIT 1000').all(user.id) })
    if (path === '/api/review' && req.method === 'GET') return json(res, 200, { review: db.prepare('SELECT * FROM review_flags WHERE user_id=? AND cleared=0').all(user.id) })
    if (path === '/api/tutor/chat' && req.method === 'POST') return tutor(req, res, user)
    if (path === '/api/tutor/history' && req.method === 'GET') return json(res, 200, { messages: db.prepare('SELECT * FROM (SELECT id,role,content,created_at FROM tutor_messages WHERE user_id=? AND lesson_id=? ORDER BY id DESC LIMIT 50) ORDER BY id').all(user.id, url.searchParams.get('lessonId') || '') })
    if (path.startsWith('/api/')) return json(res, 404, { error: 'Not found' })

    // serve built SPA in production
    const dist = join(process.cwd(), 'dist')
    let file = join(dist, path === '/' ? 'index.html' : path)
    if (!existsSync(file) || !file.includes(dist)) file = join(dist, 'index.html')
    if (existsSync(file)) { const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json' }[extname(file)] || 'text/plain'; res.writeHead(200, { 'Content-Type': mime }); return res.end(readFileSync(file)) }
    return json(res, 200, { message: 'API running. Start the Vite dev server for the UI, or run npm run build && npm start.' })
  } catch (e) { return json(res, 500, { error: String(e.message || e) }) }
})
server.listen(PORT, () => console.log(`Danis Learning Suite API on http://localhost:${PORT} (SQLite data/app.db, AI ${process.env.OPENROUTER_API_KEY ? 'configured' : 'NOT configured'})`))
