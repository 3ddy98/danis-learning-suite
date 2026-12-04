import { createServer } from 'node:http'
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import { readFileSync, existsSync } from 'node:fs'
import { join, extname } from 'node:path'
import { createDb } from './db.mjs'

const PORT = process.env.PORT || 8787
const db = await createDb()

const hash = (pw, salt) => scryptSync(pw, salt, 64).toString('hex')
const json = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS' }); res.end(JSON.stringify(obj)) }
const body = req => new Promise(r => { let d = ''; req.on('data', c => d += c); req.on('end', () => { try { r(JSON.parse(d || '{}')) } catch { r({}) } }) })
const authUser = async req => {
  const t = (req.headers.authorization || '').replace('Bearer ', '')
  if (!t) return null
  const row = await db.get('SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=?', [t])
  return row || null
}
const publicUser = u => u && ({ id: u.id, name: u.name, email: u.email, locale: u.locale })

const MODE_PROMPT = {
  coach: 'TEACHING MODE: Coach (Socratic). Guide with crisp hints, probing questions, and analogous examples rather than giving the full answer immediately.',
  explain: 'TEACHING MODE: Explain (Step-by-Step). Give a clear, structured walkthrough with intuition, an everyday analogy, and a short key takeaway.',
  quiz: 'TEACHING MODE: Quiz Me. Briefly address the learner message, then ask ONE short conceptual check-for-understanding question on the current topic and wait for their reply before revealing the answer.',
}

async function tutor(req, res, user) {
  const b = await body(req)
  const key = process.env.OPENROUTER_API_KEY
  if (!key) return json(res, 503, { error: 'OPENROUTER_API_KEY is not configured on the server. Create a .env file (see .env.example) or set the environment variable, then restart. The rest of the app works without it.', code: 'NO_KEY' })
  const model = process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini'
  const ctx = b.context || {}
  const examLocked = ctx.step === 'test'
  const rawMode = b.mode === 'explain' || b.mode === 'quiz' ? b.mode : 'coach'
  const mode = examLocked ? 'coach' : rawMode
  const guardrail = examLocked
    ? 'EXAM GUARDRAIL ACTIVE: The learner is currently taking a graded or simulated exam. Provide conceptual hints, formulas, or rule reminders ONLY — NEVER reveal, confirm, or eliminate specific answer choices for the exam question.'
    : 'Do NOT directly answer an unsubmitted graded quiz/test question the learner pastes.'
  const quoteLine = typeof b.quote === 'string' && b.quote.trim() ? `\nHighlighted excerpt from the page: """${b.quote.trim().slice(0, 600)}"""` : ''
  const system = `FORMATTING: Your replies are rendered as Markdown and LaTeX in the chat UI. Use Markdown freely (short headings, bullet and numbered lists, bold for key terms, tables when comparing, fenced code blocks for step-by-step work) and LaTeX for mathematics: inline $...$ and display $$...$$. Wrap algebraic equations in LaTeX delimiters instead of plain text, e.g. $3x + 5 = 20$. Write currency amounts as USD 50 (not with a dollar sign) outside math delimiters so they are not parsed as math. Keep answers concise, scannable, and structured.

You are a patient study tutor for a learner in "Danis Learning Suite" (covering Digital SAT prep and FCC Amateur Radio licensing). Answer in ${b.lang === 'es' ? 'Spanish' : 'English'} unless the learner writes otherwise.
${MODE_PROMPT[mode]}
${guardrail}
Current page context: topic=${ctx.topicId || ''}, unit=${ctx.unitId || ''}, lesson=${ctx.lessonId || ''} "${ctx.lessonTitle || ''}", step=${ctx.step || ''}. Lesson objective: ${ctx.objective || ''}. Visible page content: ${(ctx.visibleText || '').slice(0, 4000)} Current question (if any): ${ctx.currentQuestion || 'none'} Learner's last answer: ${ctx.lastAnswer || 'none'} Interactive state: ${JSON.stringify(ctx.interactiveState || {})}${quoteLine}`

  const saveExchange = async reply => {
    const asked = (b.messages || []).at(-1)
    if (asked?.role === 'user' && typeof asked.content === 'string') {
      await db.run('INSERT INTO tutor_messages(user_id,lesson_id,role,content) VALUES(?,?,?,?) RETURNING id', [user.id, ctx.lessonId || '', 'user', asked.content])
    }
    const info = await db.run('INSERT INTO tutor_messages(user_id,lesson_id,role,content) VALUES(?,?,?,?) RETURNING id', [user.id, ctx.lessonId || '', 'assistant', reply])
    return info.lastInsertRowid
  }

  const wantStream = b.stream === true || String(req.headers.accept || '').includes('text/event-stream')
  const ac = new AbortController()
  let aborted = false
  req.on('close', () => { if (!res.writableEnded) { aborted = true; ac.abort() } })

  try {
    const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      signal: ac.signal,
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'HTTP-Referer': 'http://localhost', 'X-Title': 'Danis Learning Suite' },
      body: JSON.stringify({ model, stream: wantStream, messages: [{ role: 'system', content: system }, ...(b.messages || [])], max_tokens: 900 }),
    })

    if (!r.ok) {
      const data = await r.json().catch(() => ({}))
      return json(res, 502, { error: data?.error?.message || 'OpenRouter request failed', code: 'OPENROUTER_ERROR' })
    }

    if (!wantStream) {
      const data = await r.json()
      const reply = data.choices?.[0]?.message?.content || ''
      await saveExchange(reply)
      return json(res, 200, { reply, model, mode })
    }

    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'Access-Control-Allow-Origin': '*',
    })
    const emit = obj => { if (!res.writableEnded) res.write(`data: ${JSON.stringify(obj)}\n\n`) }

    const ctype = String(r.headers?.get?.('content-type') || '')
    let reply = ''
    if (!ctype.includes('text/event-stream') || !r.body) {
      const data = await r.json()
      reply = data.choices?.[0]?.message?.content || ''
      if (reply) emit({ delta: reply })
    } else {
      const reader = r.body.getReader()
      const dec = new TextDecoder()
      let buf = ''
      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        buf += dec.decode(value, { stream: true })
        const lines = buf.split('\n')
        buf = lines.pop() ?? ''
        for (const raw of lines) {
          const line = raw.trim()
          if (!line.startsWith('data:')) continue
          const payload = line.slice(5).trim()
          if (!payload || payload === '[DONE]') continue
          try {
            const parsed = JSON.parse(payload)
            const delta = parsed.choices?.[0]?.delta?.content
            if (typeof delta === 'string' && delta) {
              reply += delta
              emit({ delta })
            }
          } catch { /* ignore heartbeat/comment chunks */ }
        }
      }
    }

    if (!aborted && reply.trim()) {
      const messageId = await saveExchange(reply)
      emit({ done: true, reply, model, mode, messageId })
    } else {
      emit({ done: true, reply, model, mode, aborted: true })
    }
    if (!res.writableEnded) res.end()
    return
  } catch (e) {
    if (aborted || e?.name === 'AbortError') { if (!res.writableEnded) res.end(); return }
    if (res.headersSent) {
      res.write(`data: ${JSON.stringify({ error: String(e.message || e), code: 'NETWORK_ERROR' })}\n\n`)
      return res.end()
    }
    return json(res, 502, { error: String(e.message || e), code: 'NETWORK_ERROR' })
  }
}

const server = createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return json(res, 204, {})
  const url = new URL(req.url, 'http://localhost')
  const path = url.pathname
  try {
    if (path === '/api/health') {
      const row = await db.get('SELECT COUNT(*) AS c FROM users')
      return json(res, 200, { ok: true, db: db.driver, users: Number(row?.c ?? 0), aiConfigured: !!process.env.OPENROUTER_API_KEY, model: process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini' })
    }
    if (path === '/api/auth/signup' && req.method === 'POST') {
      const b = await body(req)
      if (!b.name?.trim() || !b.email?.includes('@') || !b.password || b.password.length < 6) return json(res, 400, { error: 'Name, a valid email, and a password of at least 6 characters are required.' })
      if (await db.get('SELECT id FROM users WHERE email=?', [b.email.toLowerCase()])) return json(res, 409, { error: 'An account with this email already exists. Log in instead.' })
      const salt = randomBytes(16).toString('hex')
      const info = await db.run('INSERT INTO users(name,email,pass_hash,salt,locale) VALUES(?,?,?,?,?) RETURNING id', [b.name.trim(), b.email.toLowerCase(), hash(b.password, salt), salt, b.locale || 'en'])
      const userId = info.lastInsertRowid
      const token = randomBytes(32).toString('hex')
      await db.run('INSERT INTO sessions(token,user_id) VALUES(?,?)', [token, userId])
      return json(res, 201, { token, user: publicUser(await db.get('SELECT * FROM users WHERE id=?', [userId])) })
    }
    if (path === '/api/auth/login' && req.method === 'POST') {
      const b = await body(req)
      const u = await db.get('SELECT * FROM users WHERE email=?', [(b.email || '').toLowerCase()])
      if (!u) return json(res, 401, { error: 'No account found for this email. Sign up first.' })
      const a = Buffer.from(hash(b.password || '', u.salt), 'hex'), c = Buffer.from(u.pass_hash, 'hex')
      if (a.length !== c.length || !timingSafeEqual(a, c)) return json(res, 401, { error: 'Incorrect password.' })
      const token = randomBytes(32).toString('hex')
      await db.run('INSERT INTO sessions(token,user_id) VALUES(?,?)', [token, u.id])
      return json(res, 200, { token, user: publicUser(u) })
    }
    if (path === '/api/auth/logout' && req.method === 'POST') { await db.run('DELETE FROM sessions WHERE token=?', [(req.headers.authorization || '').replace('Bearer ', '')]); return json(res, 200, { ok: true }) }
    if (path === '/api/auth/me') { const u = await authUser(req); return u ? json(res, 200, { user: publicUser(u) }) : json(res, 401, { error: 'Not logged in' }) }

    const user = await authUser(req)
    if (path.startsWith('/api/progress') || path.startsWith('/api/attempts') || path.startsWith('/api/review') || path.startsWith('/api/tutor') || path.startsWith('/api/subscriptions') || path === '/api/learners') {
      if (!user) return json(res, 401, { error: 'Login required' })
    }
    const listSubs = async uid => (await db.all('SELECT topic_id FROM subscriptions WHERE user_id=? ORDER BY created_at ASC, topic_id ASC', [uid])).map(r => r.topic_id)
    if (path === '/api/learners') return json(res, 200, { learners: await db.all('SELECT id,name FROM users ORDER BY created_at') })
    if (path === '/api/subscriptions' && req.method === 'GET') return json(res, 200, { subscriptions: await listSubs(user.id) })
    if (path === '/api/subscriptions' && req.method === 'POST') {
      const b = await body(req)
      const topicId = typeof b.topicId === 'string' ? b.topicId.trim() : ''
      if (!topicId || topicId.length > 64) return json(res, 400, { error: 'A valid topicId is required.' })
      await db.run('INSERT INTO subscriptions(user_id,topic_id) VALUES(?,?) ON CONFLICT (user_id,topic_id) DO NOTHING', [user.id, topicId])
      return json(res, 201, { ok: true, subscriptions: await listSubs(user.id) })
    }
    if (path.startsWith('/api/subscriptions/') && req.method === 'DELETE') {
      let topicId = ''
      try { topicId = decodeURIComponent(path.slice('/api/subscriptions/'.length)).trim() } catch { /* bad uri */ }
      if (!topicId) return json(res, 400, { error: 'A valid topicId is required.' })
      await db.run('DELETE FROM subscriptions WHERE user_id=? AND topic_id=?', [user.id, topicId])
      return json(res, 200, { ok: true, subscriptions: await listSubs(user.id) })
    }
    if (path === '/api/progress' && req.method === 'GET') return json(res, 200, { progress: await db.all('SELECT * FROM progress WHERE user_id=?', [user.id]) })
    if (path === '/api/progress' && req.method === 'POST') {
      const b = await body(req)
      await db.run(`INSERT INTO progress(user_id,lesson_id,topic_id,unit_id,step,status,quiz_best,interactive_done,updated_at) VALUES(?,?,?,?,?,?,?,?,CURRENT_TIMESTAMP)
        ON CONFLICT(user_id,lesson_id) DO UPDATE SET
          step=excluded.step,
          status=excluded.status,
          quiz_best=CASE WHEN excluded.quiz_best > progress.quiz_best THEN excluded.quiz_best ELSE progress.quiz_best END,
          interactive_done=CASE WHEN excluded.interactive_done > progress.interactive_done THEN excluded.interactive_done ELSE progress.interactive_done END,
          updated_at=CURRENT_TIMESTAMP`,
        [user.id, b.lessonId, b.topicId || '', b.unitId || '', b.step || 'teach', b.status || 'in-progress', b.quizBest || 0, b.interactiveDone ? 1 : 0])
      return json(res, 200, { ok: true })
    }
    if (path === '/api/attempts' && req.method === 'POST') {
      const b = await body(req)
      const info = await db.run('INSERT INTO attempts(user_id,ref_type,ref_id,score,passed,answers_json) VALUES(?,?,?,?,?,?) RETURNING id', [user.id, b.refType, b.refId, Math.round(b.score || 0), b.passed ? 1 : 0, JSON.stringify(b.perLesson || [])])
      // diagnosis: flag lessons below 70% on a test
      if (b.refType === 'test') for (const p of (b.perLesson || [])) {
        if (p.pct < 70) await db.run('INSERT INTO review_flags(user_id,lesson_id,skill,source) VALUES(?,?,?,?) ON CONFLICT(user_id,lesson_id) DO UPDATE SET cleared=0,skill=excluded.skill,source=excluded.source', [user.id, p.lessonId, p.skill, `test:${b.refId}`])
        else await db.run('UPDATE review_flags SET cleared=1 WHERE user_id=? AND lesson_id=?', [user.id, p.lessonId])
      }
      if (b.refType === 'quiz' && b.passed) await db.run('UPDATE review_flags SET cleared=1 WHERE user_id=? AND lesson_id=?', [user.id, b.refId])
      return json(res, 201, { id: info.lastInsertRowid })
    }
    if (path === '/api/attempts' && req.method === 'GET') return json(res, 200, { attempts: await db.all('SELECT * FROM attempts WHERE user_id=? ORDER BY id DESC LIMIT 1000', [user.id]) })
    if (path === '/api/review' && req.method === 'GET') return json(res, 200, { review: await db.all('SELECT * FROM review_flags WHERE user_id=? AND cleared=0', [user.id]) })
    if (path === '/api/tutor/chat' && req.method === 'POST') return tutor(req, res, user)
    if (path === '/api/tutor/history' && req.method === 'GET') {
      const messages = await db.all('SELECT * FROM (SELECT id,role,content,created_at FROM tutor_messages WHERE user_id=? AND lesson_id=? ORDER BY id DESC LIMIT 50) sub ORDER BY id', [user.id, url.searchParams.get('lessonId') || ''])
      return json(res, 200, { messages })
    }
    if (path === '/api/tutor/history' && req.method === 'DELETE') {
      await db.run('DELETE FROM tutor_messages WHERE user_id=? AND lesson_id=?', [user.id, url.searchParams.get('lessonId') || ''])
      return json(res, 200, { ok: true })
    }
    if (path === '/api/tutor/threads' && req.method === 'GET') {
      const rows = await db.all(`
        SELECT m.lesson_id AS "lessonId", COUNT(*) AS count, MAX(m.created_at) AS "updatedAt",
          (SELECT content FROM tutor_messages WHERE user_id=m.user_id AND lesson_id=m.lesson_id ORDER BY id DESC LIMIT 1) AS preview
        FROM tutor_messages m
        WHERE m.user_id=?
        GROUP BY m.user_id, m.lesson_id
        ORDER BY MAX(m.id) DESC
        LIMIT 40
      `, [user.id])
      const threads = rows.map(r => ({ ...r, count: Number(r.count) }))
      return json(res, 200, { threads })
    }
    if (path === '/api/tutor/notes' && req.method === 'GET') {
      const notes = await db.all('SELECT id, lesson_id AS "lessonId", topic_id AS "topicId", title, content, created_at AS "createdAt" FROM tutor_notes WHERE user_id=? ORDER BY id DESC LIMIT 200', [user.id])
      return json(res, 200, { notes })
    }
    if (path === '/api/tutor/notes' && req.method === 'POST') {
      const b = await body(req)
      const content = typeof b.content === 'string' ? b.content.trim() : ''
      if (!content) return json(res, 400, { error: 'Note content is required.' })
      const lessonId = typeof b.lessonId === 'string' ? b.lessonId.slice(0, 64) : ''
      const topicId = typeof b.topicId === 'string' ? b.topicId.slice(0, 64) : ''
      const title = typeof b.title === 'string' ? b.title.trim().slice(0, 140) : ''
      const info = await db.run('INSERT INTO tutor_notes(user_id,lesson_id,topic_id,title,content) VALUES(?,?,?,?,?) RETURNING id', [user.id, lessonId, topicId, title, content.slice(0, 4000)])
      const note = await db.get('SELECT id, lesson_id AS "lessonId", topic_id AS "topicId", title, content, created_at AS "createdAt" FROM tutor_notes WHERE id=?', [info.lastInsertRowid])
      return json(res, 201, { note })
    }
    if (path.startsWith('/api/tutor/notes/') && req.method === 'DELETE') {
      const id = Number(path.slice('/api/tutor/notes/'.length))
      if (!Number.isInteger(id) || id <= 0) return json(res, 400, { error: 'Valid note id required.' })
      await db.run('DELETE FROM tutor_notes WHERE id=? AND user_id=?', [id, user.id])
      return json(res, 200, { ok: true })
    }
    if (path.startsWith('/api/')) return json(res, 404, { error: 'Not found' })

    // serve built SPA in production
    const dist = join(process.cwd(), 'dist')
    let file = join(dist, path === '/' ? 'index.html' : path)
    if (!existsSync(file) || !file.includes(dist)) file = join(dist, 'index.html')
    if (existsSync(file)) { const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json' }[extname(file)] || 'text/plain'; res.writeHead(200, { 'Content-Type': mime }); return res.end(readFileSync(file)) }
    return json(res, 200, { message: 'API running. Start the Vite dev server for the UI, or run npm run build && npm start.' })
  } catch (e) { return json(res, 500, { error: String(e.message || e) }) }
})

const shutdown = async () => { server.close(); await db.close().catch(() => {}); process.exit(0) }
process.on('SIGTERM', shutdown)
process.on('SIGINT', shutdown)
server.listen(PORT, () => console.log(`Danis Learning Suite API on http://localhost:${PORT} (${db.driver} ${db.target}, AI ${process.env.OPENROUTER_API_KEY ? 'configured' : 'NOT configured'})`))
