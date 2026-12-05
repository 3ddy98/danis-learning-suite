import { createServer } from 'node:http'
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import { readFileSync, existsSync, statSync } from 'node:fs'
import { join, extname, resolve, sep } from 'node:path'
import { createDb, fmtUtc, isUniqueError } from './db.mjs'
import { awardAttemptBamboo, awardProgressBamboo, readBambooSummary } from './bamboo.mjs'
import { mergePreferences, parsePreferences } from './settings.mjs'

const PORT = process.env.PORT || 8787
const MAX_BODY_BYTES = 512 * 1024
const SESSION_TTL_MS = Math.max(1, Number(process.env.SESSION_TTL_DAYS || 30)) * 86_400_000
const db = await createDb()

const hash = (pw, salt) => scryptSync(pw, salt, 64).toString('hex')
const checkPass = (pw, u) => {
  const a = Buffer.from(hash(pw || '', u.salt), 'hex')
  const c = Buffer.from(u.pass_hash, 'hex')
  return a.length === c.length && timingSafeEqual(a, c)
}
const json = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE,OPTIONS' }); res.end(JSON.stringify(obj)) }
const parseUtc = s => new Date(/(?:Z|[+-]\d\d:?\d\d)$/.test(s) ? s : s.replace(' ', 'T') + 'Z')
const sessionExpiry = () => fmtUtc(new Date(Date.now() + SESSION_TTL_MS))

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status }
}

const body = req => new Promise((resolveBody, rejectBody) => {
  let bytes = 0
  const chunks = []
  let tooBig = false
  req.on('data', chunk => {
    if (tooBig) return
    bytes += chunk.length
    if (bytes > MAX_BODY_BYTES) {
      tooBig = true
      rejectBody(new HttpError(413, 'Request body too large.'))
      req.destroy()
      return
    }
    chunks.push(chunk)
  })
  req.on('end', () => {
    if (tooBig) return
    const raw = Buffer.concat(chunks).toString('utf8')
    try { resolveBody(JSON.parse(raw || '{}')) } catch { resolveBody({}) }
  })
  req.on('error', err => { if (!tooBig) rejectBody(err) })
})

const authUser = async req => {
  const t = (req.headers.authorization || '').replace('Bearer ', '')
  if (!t) return null
  const row = await db.get('SELECT u.*, s.expires_at AS session_expires_at FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=?', [t])
  if (!row) return null
  if (row.session_expires_at && parseUtc(row.session_expires_at).getTime() <= Date.now()) {
    await db.run('DELETE FROM sessions WHERE token=?', [t]).catch(() => {})
    return null
  }
  return row
}
const publicUser = u => u && ({ id: u.id, name: u.name, email: u.email, locale: u.locale, preferences: parsePreferences(u.preferences_json) })

const MODE_PROMPT = {
  coach: 'TEACHING MODE: Coach (Socratic). Guide with crisp hints, probing questions, and analogous examples rather than giving the full answer immediately.',
  explain: 'TEACHING MODE: Explain (Step-by-Step). Give a clear, structured walkthrough with intuition, an everyday analogy, and a short key takeaway.',
  quiz: 'TEACHING MODE: Quiz Me. Briefly address the learner message, then ask ONE short conceptual check-for-understanding question on the current topic and wait for their reply before revealing the answer.',
}

const DEPTH_PROMPT = {
  concise: 'RESPONSE DEPTH: Keep answers tight and scannable with short bullet points and minimal extra fluff.',
  balanced: 'RESPONSE DEPTH: Keep answers clear, well-structured, and balanced between intuition and brevity.',
  detailed: 'RESPONSE DEPTH: Give thorough, step-by-step explanations with intuition, worked reasoning, and helpful extra examples.',
}

async function tutor(req, res, user) {
  const b = await body(req)
  const key = process.env.OPENROUTER_API_KEY
  if (!key) return json(res, 503, { error: 'OPENROUTER_API_KEY is not configured on the server. Create a .env file (see .env.example) or set the environment variable, then restart. The rest of the app works without it.', code: 'NO_KEY' })
  const model = process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini'
  const prefs = parsePreferences(user.preferences_json)
  const ctx = b.context || {}
  const examLocked = ctx.step === 'test'
  const rawMode = b.mode === 'explain' || b.mode === 'quiz' ? b.mode : 'coach'
  const mode = examLocked ? 'coach' : rawMode
  const guardrail = examLocked
    ? 'EXAM GUARDRAIL ACTIVE: The learner is currently taking a graded or simulated exam. Provide conceptual hints, formulas, or rule reminders ONLY — NEVER reveal, confirm, or eliminate specific answer choices for the exam question.'
    : 'Do NOT directly answer an unsubmitted graded quiz/test question the learner pastes.'
  const quoteLine = typeof b.quote === 'string' && b.quote.trim() ? `\nHighlighted excerpt from the page or saved note: """${b.quote.trim().slice(0, 6000)}"""` : ''
  const subjectLine = ctx.subject ? ` (${ctx.subject})` : ''
  const replyLang = prefs.tutorLang === 'es' ? 'Spanish' : prefs.tutorLang === 'en' ? 'English' : (b.lang === 'es' ? 'Spanish' : 'English')
  const customLine = prefs.tutorInstructions
    ? `\nLearner's personal study preference (follow unless it conflicts with exam guardrails): """${prefs.tutorInstructions}"""`
    : ''
  const system = `FORMATTING: Your replies are rendered as Markdown and LaTeX in the chat UI. Use Markdown freely (short headings, bullet and numbered lists, bold for key terms, tables when comparing, fenced code blocks for step-by-step work) and LaTeX for mathematics: inline $...$ and display $$...$$. Wrap algebraic equations in LaTeX delimiters instead of plain text, e.g. $3x + 5 = 20$. Write currency amounts as USD 50 (not with a dollar sign) outside math delimiters so they are not parsed as math.

You are a patient study tutor for a learner in "Dani's Learning Suite"${subjectLine}. Answer in ${replyLang} unless the learner explicitly asks otherwise.
${MODE_PROMPT[mode]}
${DEPTH_PROMPT[prefs.tutorDepth] || DEPTH_PROMPT.balanced}
${guardrail}${customLine}
Current page context: topic=${ctx.topicId || ''}, unit=${ctx.unitId || ''}, lesson=${ctx.lessonId || ''} "${ctx.lessonTitle || ''}", step=${ctx.step || ''}. Lesson objective: ${ctx.objective || ''}. Visible page content: ${(ctx.visibleText || '').slice(0, 4000)} Current question (if any): ${ctx.currentQuestion || 'none'} Learner's last answer: ${ctx.lastAnswer || 'none'} Interactive state: ${JSON.stringify(ctx.interactiveState || {})}${quoteLine}`

  const saveExchange = reply => db.transaction(async tx => {
    const asked = (b.messages || []).at(-1)
    if (asked?.role === 'user' && typeof asked.content === 'string') {
      await tx.run('INSERT INTO tutor_messages(user_id,lesson_id,role,content) VALUES(?,?,?,?) RETURNING id', [user.id, ctx.lessonId || '', 'user', asked.content])
    }
    const info = await tx.run('INSERT INTO tutor_messages(user_id,lesson_id,role,content) VALUES(?,?,?,?) RETURNING id', [user.id, ctx.lessonId || '', 'assistant', reply])
    return info.lastInsertRowid
  })

  const wantStream = b.stream === true || String(req.headers.accept || '').includes('text/event-stream')
  const ac = new AbortController()
  let aborted = false
  // Listen on `res` (not `req`, which is already destroyed after body(req) finishes reading).
  res.on('close', () => { if (!res.writableEnded) { aborted = true; ac.abort() } })

  const envMax = Number(process.env.OPENROUTER_MAX_TOKENS)
  const payloadBody = {
    model,
    stream: wantStream,
    messages: [{ role: 'system', content: system }, ...(b.messages || [])],
    ...(Number.isInteger(envMax) && envMax > 0 ? { max_tokens: envMax } : {}),
  }

  try {
    const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      signal: ac.signal,
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'HTTP-Referer': 'http://localhost', 'X-Title': 'Danis Learning Suite' },
      body: JSON.stringify(payloadBody),
    })

    if (!r.ok) {
      const data = await r.json().catch(() => ({}))
      return json(res, 502, { error: data?.error?.message || 'OpenRouter request failed', code: 'OPENROUTER_ERROR' })
    }

    if (!wantStream) {
      const data = await r.json()
      const reply = data.choices?.[0]?.message?.content || ''
      if (!reply.trim()) {
        return json(res, 502, { error: 'The model returned an empty response. Please try again.', code: 'EMPTY_REPLY' })
      }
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
    let streamErr = null
    const handleSseLine = raw => {
      const line = raw.trim()
      if (!line.startsWith('data:')) return
      const payload = line.slice(5).trim()
      if (!payload || payload === '[DONE]') return
      try {
        const parsed = JSON.parse(payload)
        if (parsed.error) {
          streamErr = parsed.error.message || 'OpenRouter streaming error'
          return
        }
        const delta = parsed.choices?.[0]?.delta?.content
        if (typeof delta === 'string' && delta) {
          reply += delta
          emit({ delta })
        } else if (parsed.choices?.[0]?.delta?.reasoning || parsed.choices?.[0]?.delta?.reasoning_content) {
          // Keep SSE connection active while reasoning models think before emitting visible content.
          if (!res.writableEnded) res.write(': thinking\n\n')
        }
      } catch { /* ignore heartbeat/comment chunks */ }
    }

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
        for (const raw of lines) handleSseLine(raw)
      }
      buf += dec.decode()
      if (buf.trim()) {
        for (const raw of buf.split('\n')) handleSseLine(raw)
      }
    }

    if (streamErr && !reply.trim()) {
      emit({ error: streamErr, code: 'OPENROUTER_ERROR' })
    } else if (!aborted && reply.trim()) {
      const messageId = await saveExchange(reply)
      emit({ done: true, reply, model, mode, messageId })
    } else if (aborted) {
      emit({ done: true, reply, model, mode, aborted: true })
    } else {
      emit({ error: 'The model returned an empty response. Please try again.', code: 'EMPTY_REPLY' })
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

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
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
      const email = b.email.trim().toLowerCase()
      const salt = randomBytes(16).toString('hex')
      const passHash = hash(b.password, salt)
      const token = randomBytes(32).toString('hex')
      try {
        const userRow = await db.transaction(async tx => {
          const info = await tx.run('INSERT INTO users(name,email,pass_hash,salt,locale) VALUES(?,?,?,?,?) RETURNING id', [b.name.trim(), email, passHash, salt, b.locale || 'en'])
          await tx.run('INSERT INTO sessions(token,user_id,expires_at) VALUES(?,?,?)', [token, info.lastInsertRowid, sessionExpiry()])
          return tx.get('SELECT * FROM users WHERE id=?', [info.lastInsertRowid])
        })
        return json(res, 201, { token, user: publicUser(userRow) })
      } catch (err) {
        if (isUniqueError(err)) return json(res, 409, { error: 'An account with this email already exists. Log in instead.' })
        throw err
      }
    }
    if (path === '/api/auth/login' && req.method === 'POST') {
      const b = await body(req)
      const u = await db.get('SELECT * FROM users WHERE email=?', [(b.email || '').trim().toLowerCase()])
      if (!u) return json(res, 401, { error: 'No account found for this email. Sign up first.' })
      if (!checkPass(b.password, u)) return json(res, 401, { error: 'Incorrect password.' })
      const token = randomBytes(32).toString('hex')
      await db.run('INSERT INTO sessions(token,user_id,expires_at) VALUES(?,?,?)', [token, u.id, sessionExpiry()])
      return json(res, 200, { token, user: publicUser(u) })
    }
    if (path === '/api/auth/logout' && req.method === 'POST') { await db.run('DELETE FROM sessions WHERE token=?', [(req.headers.authorization || '').replace('Bearer ', '')]); return json(res, 200, { ok: true }) }
    if (path === '/api/auth/me' && req.method === 'GET') { const u = await authUser(req); return u ? json(res, 200, { user: publicUser(u) }) : json(res, 401, { error: 'Not logged in' }) }

    const user = await authUser(req)
    if (
      path === '/api/auth/me' ||
      path === '/api/auth/password' ||
      path === '/api/auth/logout-other' ||
      path === '/api/settings' ||
      path === '/api/export' ||
      path.startsWith('/api/progress') ||
      path.startsWith('/api/attempts') ||
      path.startsWith('/api/review') ||
      path.startsWith('/api/tutor') ||
      path.startsWith('/api/subscriptions') ||
      path.startsWith('/api/bamboo') ||
      path === '/api/learners'
    ) {
      if (!user) return json(res, 401, { error: 'Login required' })
    }
    if (path === '/api/auth/me' && req.method === 'PATCH') {
      const b = await body(req)
      const name = typeof b.name === 'string' ? b.name.trim().slice(0, 80) : user.name
      const email = typeof b.email === 'string' ? b.email.trim().toLowerCase().slice(0, 140) : user.email
      const locale = b.locale === 'es' ? 'es' : b.locale === 'en' ? 'en' : user.locale
      if (!name || !email.includes('@')) return json(res, 400, { error: 'A display name and valid email address are required.' })
      try {
        await db.run('UPDATE users SET name=?, email=?, locale=? WHERE id=?', [name, email, locale, user.id])
      } catch (err) {
        if (isUniqueError(err)) return json(res, 409, { error: 'That email address is already used by another account.' })
        throw err
      }
      const updated = await db.get('SELECT * FROM users WHERE id=?', [user.id])
      return json(res, 200, { user: publicUser(updated) })
    }
    if (path === '/api/auth/password' && req.method === 'POST') {
      const b = await body(req)
      if (!checkPass(b.currentPassword, user)) return json(res, 401, { error: 'Current password is incorrect.' })
      if (typeof b.newPassword !== 'string' || b.newPassword.length < 6) return json(res, 400, { error: 'New password must be at least 6 characters.' })
      const salt = randomBytes(16).toString('hex')
      const passHash = hash(b.newPassword, salt)
      await db.run('UPDATE users SET pass_hash=?, salt=? WHERE id=?', [passHash, salt, user.id])
      return json(res, 200, { ok: true })
    }
    if (path === '/api/auth/logout-other' && req.method === 'POST') {
      const currentToken = (req.headers.authorization || '').replace('Bearer ', '')
      const info = await db.run('DELETE FROM sessions WHERE user_id=? AND token!=?', [user.id, currentToken])
      return json(res, 200, { ok: true, revoked: info.rowCount })
    }
    if (path === '/api/auth/me' && req.method === 'DELETE') {
      const b = await body(req)
      if (!checkPass(b.password, user)) return json(res, 401, { error: 'Incorrect password.' })
      await db.run('DELETE FROM users WHERE id=?', [user.id])
      return json(res, 200, { ok: true })
    }
    if (path === '/api/settings' && req.method === 'PATCH') {
      const b = await body(req)
      const merged = mergePreferences(user.preferences_json, b)
      await db.run('UPDATE users SET preferences_json=? WHERE id=?', [JSON.stringify(merged), user.id])
      const updated = await db.get('SELECT * FROM users WHERE id=?', [user.id])
      return json(res, 200, { preferences: merged, user: publicUser(updated) })
    }
    if (path === '/api/export' && req.method === 'GET') {
      const [subscriptions, progress, attempts, reviewFlags, bamboo, notes, tutorMessages] = await Promise.all([
        db.all('SELECT topic_id AS "topicId", created_at AS "createdAt" FROM subscriptions WHERE user_id=? ORDER BY created_at ASC', [user.id]),
        db.all('SELECT lesson_id AS "lessonId", topic_id AS "topicId", unit_id AS "unitId", step, status, quiz_best AS "quizBest", interactive_done AS "interactiveDone", updated_at AS "updatedAt" FROM progress WHERE user_id=? ORDER BY updated_at DESC', [user.id]),
        db.all('SELECT id, ref_type AS "refType", ref_id AS "refId", score, passed, answers_json AS "answersJson", created_at AS "createdAt" FROM attempts WHERE user_id=? ORDER BY id DESC', [user.id]),
        db.all('SELECT lesson_id AS "lessonId", skill, source, cleared, created_at AS "createdAt" FROM review_flags WHERE user_id=? ORDER BY created_at DESC', [user.id]),
        readBambooSummary(db, user.id),
        db.all('SELECT id, lesson_id AS "lessonId", topic_id AS "topicId", title, content, source, anchor, created_at AS "createdAt" FROM tutor_notes WHERE user_id=? ORDER BY id DESC', [user.id]),
        db.all('SELECT id, lesson_id AS "lessonId", role, content, created_at AS "createdAt" FROM tutor_messages WHERE user_id=? ORDER BY id ASC', [user.id]),
      ])
      return json(res, 200, {
        exportedAt: new Date().toISOString(),
        user: publicUser(user),
        subscriptions,
        progress,
        attempts,
        reviewFlags,
        bamboo,
        notes,
        tutorMessages,
      })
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
      const lessonId = typeof b.lessonId === 'string' ? b.lessonId.trim() : ''
      if (!lessonId || lessonId.length > 96) return json(res, 400, { error: 'A valid lessonId is required.' })
      const step = b.step || 'teach'
      const status = b.status || 'in-progress'
      const interactiveDone = !!b.interactiveDone
      const { earned, totalBamboo } = await db.transaction(async tx => {
        await tx.run(`INSERT INTO progress(user_id,lesson_id,topic_id,unit_id,step,status,quiz_best,interactive_done,updated_at) VALUES(?,?,?,?,?,?,?,?,CURRENT_TIMESTAMP)
          ON CONFLICT(user_id,lesson_id) DO UPDATE SET
            topic_id=CASE WHEN excluded.topic_id != '' THEN excluded.topic_id ELSE progress.topic_id END,
            unit_id=CASE WHEN excluded.unit_id != '' THEN excluded.unit_id ELSE progress.unit_id END,
            step=excluded.step,
            status=CASE WHEN progress.status = 'complete' THEN 'complete' ELSE excluded.status END,
            quiz_best=CASE WHEN excluded.quiz_best > progress.quiz_best THEN excluded.quiz_best ELSE progress.quiz_best END,
            interactive_done=CASE WHEN excluded.interactive_done > progress.interactive_done THEN excluded.interactive_done ELSE progress.interactive_done END,
            updated_at=CURRENT_TIMESTAMP`,
          [user.id, lessonId, typeof b.topicId === 'string' ? b.topicId.slice(0, 64) : '', typeof b.unitId === 'string' ? b.unitId.slice(0, 64) : '', step, status, Math.max(0, Math.min(100, Math.round(Number(b.quizBest) || 0))), interactiveDone ? 1 : 0])
        const gained = await awardProgressBamboo(tx, user.id, { lessonId, step, status, interactiveDone })
        const sumRow = await tx.get('SELECT COALESCE(SUM(points), 0) AS total FROM bamboo_ledger WHERE user_id=?', [user.id])
        return { earned: gained, totalBamboo: Number(sumRow?.total ?? 0) }
      })
      return json(res, 200, { ok: true, earned, totalBamboo })
    }
    if (path === '/api/progress/reset' && req.method === 'POST') {
      const b = await body(req)
      if (b.all === true) {
        await db.transaction(async tx => {
          await tx.run('DELETE FROM progress WHERE user_id=?', [user.id])
          await tx.run('DELETE FROM attempts WHERE user_id=?', [user.id])
          await tx.run('DELETE FROM review_flags WHERE user_id=?', [user.id])
          await tx.run('DELETE FROM bamboo_ledger WHERE user_id=?', [user.id])
        })
        return json(res, 200, { ok: true, scope: 'all' })
      }
      const topicId = typeof b.topicId === 'string' ? b.topicId.trim().slice(0, 64) : ''
      if (!topicId) return json(res, 400, { error: 'Specify topicId or all: true.' })
      const extraIds = Array.isArray(b.lessonIds) ? b.lessonIds.filter(x => typeof x === 'string' && x.trim()).slice(0, 200) : []
      await db.transaction(async tx => {
        const rows = await tx.all('SELECT lesson_id FROM progress WHERE user_id=? AND topic_id=?', [user.id, topicId])
        const ids = [...new Set([...rows.map(r => r.lesson_id), ...extraIds])]
        await tx.run('DELETE FROM progress WHERE user_id=? AND topic_id=?', [user.id, topicId])
        for (const lid of ids) {
          await tx.run('DELETE FROM review_flags WHERE user_id=? AND lesson_id=?', [user.id, lid])
        }
      })
      return json(res, 200, { ok: true, scope: topicId })
    }
    if (path === '/api/attempts' && req.method === 'POST') {
      const b = await body(req)
      const { id, earned, totalBamboo } = await db.transaction(async tx => {
        const info = await tx.run('INSERT INTO attempts(user_id,ref_type,ref_id,score,passed,answers_json) VALUES(?,?,?,?,?,?) RETURNING id', [user.id, b.refType, b.refId, Math.round(b.score || 0), b.passed ? 1 : 0, JSON.stringify(b.perLesson || [])])
        // diagnosis: flag lessons below 70% on a test
        if (b.refType === 'test') for (const p of (b.perLesson || [])) {
          if (p.pct < 70) await tx.run('INSERT INTO review_flags(user_id,lesson_id,skill,source) VALUES(?,?,?,?) ON CONFLICT(user_id,lesson_id) DO UPDATE SET cleared=0,skill=excluded.skill,source=excluded.source', [user.id, p.lessonId, p.skill, `test:${b.refId}`])
          else await tx.run('UPDATE review_flags SET cleared=1 WHERE user_id=? AND lesson_id=?', [user.id, p.lessonId])
        }
        if (b.refType === 'quiz' && b.passed) await tx.run('UPDATE review_flags SET cleared=1 WHERE user_id=? AND lesson_id=?', [user.id, b.refId])
        const gained = await awardAttemptBamboo(tx, user.id, { attemptId: info.lastInsertRowid, refType: b.refType, refId: b.refId, score: b.score, passed: !!b.passed })
        const sumRow = await tx.get('SELECT COALESCE(SUM(points), 0) AS total FROM bamboo_ledger WHERE user_id=?', [user.id])
        return { id: info.lastInsertRowid, earned: gained, totalBamboo: Number(sumRow?.total ?? 0) }
      })
      return json(res, 201, { id, earned, totalBamboo })
    }
    if (path === '/api/attempts' && req.method === 'GET') return json(res, 200, { attempts: await db.all('SELECT * FROM attempts WHERE user_id=? ORDER BY id DESC LIMIT 1000', [user.id]) })
    if (path === '/api/bamboo' && req.method === 'GET') return json(res, 200, await readBambooSummary(db, user.id))
    if (path === '/api/review' && req.method === 'GET') return json(res, 200, { review: await db.all('SELECT * FROM review_flags WHERE user_id=? AND cleared=0', [user.id]) })
    if (path === '/api/tutor/chat' && req.method === 'POST') return tutor(req, res, user)
    if (path === '/api/tutor/history' && req.method === 'GET') {
      const messages = await db.all('SELECT * FROM (SELECT id,role,content,created_at FROM tutor_messages WHERE user_id=? AND lesson_id=? ORDER BY id DESC LIMIT 50) sub ORDER BY id', [user.id, url.searchParams.get('lessonId') || ''])
      return json(res, 200, { messages })
    }
    if (path === '/api/tutor/history' && req.method === 'DELETE') {
      if (url.searchParams.get('all') === '1') {
        await db.run('DELETE FROM tutor_messages WHERE user_id=?', [user.id])
      } else {
        await db.run('DELETE FROM tutor_messages WHERE user_id=? AND lesson_id=?', [user.id, url.searchParams.get('lessonId') || ''])
      }
      return json(res, 200, { ok: true })
    }
    if (path === '/api/tutor/threads' && req.method === 'GET') {
      const rows = await db.all(`
        SELECT g.lesson_id AS "lessonId", g.cnt AS count, m.created_at AS "updatedAt", m.content AS preview
        FROM (
          SELECT user_id, lesson_id, COUNT(*) AS cnt, MAX(id) AS last_id
          FROM tutor_messages
          WHERE user_id=?
          GROUP BY user_id, lesson_id
        ) g
        JOIN tutor_messages m ON m.id = g.last_id
        ORDER BY g.last_id DESC
        LIMIT 40
      `, [user.id])
      const threads = rows.map(r => ({ ...r, count: Number(r.count) }))
      return json(res, 200, { threads })
    }
    if (path === '/api/tutor/notes' && req.method === 'GET') {
      const notes = await db.all('SELECT id, lesson_id AS "lessonId", topic_id AS "topicId", title, content, source, anchor, created_at AS "createdAt" FROM tutor_notes WHERE user_id=? ORDER BY id DESC LIMIT 200', [user.id])
      return json(res, 200, { notes })
    }
    if (path === '/api/tutor/notes' && req.method === 'POST') {
      const b = await body(req)
      const content = typeof b.content === 'string' ? b.content.trim() : ''
      if (!content) return json(res, 400, { error: 'Note content is required.' })
      const lessonId = typeof b.lessonId === 'string' ? b.lessonId.slice(0, 64) : ''
      const topicId = typeof b.topicId === 'string' ? b.topicId.slice(0, 64) : ''
      const title = typeof b.title === 'string' ? b.title.trim().slice(0, 140) : ''
      const source = b.source === 'highlight' ? 'highlight' : 'chat'
      const anchor = typeof b.anchor === 'string' ? b.anchor.slice(0, 1800) : ''
      if (source === 'highlight') {
        const existing = await db.get(
          'SELECT id, lesson_id AS "lessonId", topic_id AS "topicId", title, content, source, anchor, created_at AS "createdAt" FROM tutor_notes WHERE user_id=? AND lesson_id=? AND source=? AND content=? AND anchor=? LIMIT 1',
          [user.id, lessonId, source, content, anchor],
        )
        if (existing) return json(res, 200, { note: existing, duplicate: true })
      }
      const info = await db.run('INSERT INTO tutor_notes(user_id,lesson_id,topic_id,title,content,source,anchor) VALUES(?,?,?,?,?,?,?) RETURNING id', [user.id, lessonId, topicId, title, content, source, anchor])
      const note = await db.get('SELECT id, lesson_id AS "lessonId", topic_id AS "topicId", title, content, source, anchor, created_at AS "createdAt" FROM tutor_notes WHERE id=?', [info.lastInsertRowid])
      return json(res, 201, { note })
    }
    if (path === '/api/tutor/notes' && req.method === 'DELETE') {
      await db.run('DELETE FROM tutor_notes WHERE user_id=?', [user.id])
      return json(res, 200, { ok: true })
    }
    if (path.startsWith('/api/tutor/notes/') && req.method === 'DELETE') {
      const id = Number(path.slice('/api/tutor/notes/'.length))
      if (!Number.isInteger(id) || id <= 0) return json(res, 400, { error: 'Valid note id required.' })
      await db.run('DELETE FROM tutor_notes WHERE id=? AND user_id=?', [id, user.id])
      return json(res, 200, { ok: true })
    }
    if (path.startsWith('/api/')) return json(res, 404, { error: 'Not found' })

    // Serve built SPA safely in production (strict directory containment + file check).
    const dist = resolve(process.cwd(), 'dist')
    const rel = (path === '/' ? 'index.html' : path).replace(/^\/+/, '')
    let file = resolve(dist, rel)
    const insideDist = file === dist || file.startsWith(dist + sep)
    if (!insideDist || !existsSync(file) || !statSync(file).isFile()) {
      file = join(dist, 'index.html')
    }
    if (existsSync(file) && statSync(file).isFile()) {
      res.writeHead(200, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream' })
      return res.end(readFileSync(file))
    }
    return json(res, 200, { message: 'API running. Start the Vite dev server for the UI, or run npm run build && npm start.' })
  } catch (e) {
    if (e instanceof HttpError) return json(res, e.status, { error: e.message })
    return json(res, 500, { error: String(e.message || e) })
  }
})

const shutdown = async () => { server.close(); await db.close().catch(() => {}); process.exit(0) }
process.on('SIGTERM', shutdown)
process.on('SIGINT', shutdown)
server.listen(PORT, () => console.log(`Danis Learning Suite API on http://localhost:${PORT} (${db.driver} ${db.target}, AI ${process.env.OPENROUTER_API_KEY ? 'configured' : 'NOT configured'})`))
