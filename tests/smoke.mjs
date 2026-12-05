// End-to-end API smoke test: signup(2 learners) -> login -> subscriptions -> progress -> quiz -> test diagnosis -> review queue -> learners privacy -> tutor (no-key, JSON, SSE stream, exam guardrail, threads, clear history, pinned notes).
// Run: node tests/smoke.mjs (isolated SQLite in /tmp by default, or pass SMOKE_DATABASE_URL=postgres://... to test against PostgreSQL).
import { spawn } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const PORT = process.env.SMOKE_PORT || '8799'
const BASE = `http://localhost:${PORT}`
const SMOKE_DB_URL = process.env.SMOKE_DATABASE_URL || ''
const EXPECT_DRIVER = SMOKE_DB_URL ? 'postgres' : 'sqlite'

// The server keeps SQLite under <cwd>/data, so a temp cwd isolates the run and never touches data/app.db.
const dir = mkdtempSync(join(tmpdir(), 'dls-smoke-')); mkdirSync(join(dir, 'data'))
const start = (args = [], key = '') => spawn('node', [...args, resolve('server/index.mjs')], {
  cwd: dir,
  env: { ...process.env, PORT, OPENROUTER_API_KEY: key, OPENROUTER_MAX_TOKENS: '', DATABASE_URL: SMOKE_DB_URL },
  stdio: 'pipe',
})
let child = start()
const wait = ms => new Promise(r => setTimeout(r, ms))
let failures = 0
const check = (name, cond, extra = '') => { console.log(`${cond ? 'PASS' : 'FAIL'}  ${name} ${extra}`); if (!cond) failures++ }
async function call(path, opts = {}, token) {
  const r = await fetch(BASE + path, { method: opts.method || 'GET', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: opts.body ? JSON.stringify(opts.body) : undefined })
  return { status: r.status, data: await r.json().catch(() => ({})) }
}
const ready = async () => { for (let i = 0; i < 40; i++) { try { const h = await call('/api/health'); if (h.data.ok) break } catch { await wait(250) } } }
const history = async (lessonId, token) => (await call(`/api/tutor/history?lessonId=${lessonId}`, {}, token)).data.messages
try {
  await ready()
  const h = await call('/api/health'); check(`health ok + ${EXPECT_DRIVER}`, h.data.ok && h.data.db === EXPECT_DRIVER, `db=${h.data.db}`)
  const stamp = Date.now()
  const s1 = await call('/api/auth/signup', { method: 'POST', body: { name: 'Ana Learner', email: `ana${stamp}@test.local`, password: 'secret1', locale: 'es' } })
  check('signup learner 1', s1.status === 201 && !!s1.data.token && s1.data.user.name === 'Ana Learner')
  const s2 = await call('/api/auth/signup', { method: 'POST', body: { name: 'Ben Learner', email: `ben${stamp}@test.local`, password: 'secret2', locale: 'en' } })
  check('signup learner 2 (multiple learners)', s2.status === 201 && s2.data.user.id !== s1.data.user.id)
  const dup = await call('/api/auth/signup', { method: 'POST', body: { name: 'Dup', email: `ana${stamp}@test.local`, password: 'secret1' } })
  check('duplicate signup rejected 409', dup.status === 409)
  const bad = await call('/api/auth/login', { method: 'POST', body: { email: `ana${stamp}@test.local`, password: 'wrong-pass' } })
  check('wrong password rejected 401', bad.status === 401)
  const login = await call('/api/auth/login', { method: 'POST', body: { email: `ana${stamp}@test.local`, password: 'secret1' } })
  check('login works', login.status === 200 && !!login.data.token)
  const t1 = s1.data.token, t2 = s2.data.token
  check('unauth progress rejected', (await call('/api/progress')).status === 401)
  check('unauth subscriptions rejected', (await call('/api/subscriptions')).status === 401)
  check('new learner starts with no subscriptions', (await call('/api/subscriptions', {}, t1)).data.subscriptions.length === 0)
  const sub1 = await call('/api/subscriptions', { method: 'POST', body: { topicId: 'algebra-1' } }, t1)
  const subDup = await call('/api/subscriptions', { method: 'POST', body: { topicId: 'algebra-1' } }, t1)
  const sub2 = await call('/api/subscriptions', { method: 'POST', body: { topicId: 'algebra-1-part-2' } }, t1)
  check('subscribe adds topics idempotently for learner 1', sub1.status === 201 && subDup.data.subscriptions.length === 1 && sub2.data.subscriptions.join(',') === 'algebra-1,algebra-1-part-2')
  check('subscriptions isolated for learner 2', (await call('/api/subscriptions', {}, t2)).data.subscriptions.length === 0)
  await call('/api/progress', { method: 'POST', body: { lessonId: '1.1', topicId: 'algebra-1', unitId: 'u1', step: 'quiz', status: 'complete', quizBest: 100, interactiveDone: true } }, t1)
  const unsub = await call('/api/subscriptions/algebra-1', { method: 'DELETE' }, t1)
  check('unsubscribe removes topic while keeping saved progress', unsub.status === 200 && unsub.data.subscriptions.join(',') === 'algebra-1-part-2')
  const p1 = await call('/api/progress', {}, t1); const p2 = await call('/api/progress', {}, t2)
  check('progress saved for learner 1', p1.data.progress.length === 1 && p1.data.progress[0].quiz_best === 100)
  check('progress isolated for learner 2', p2.data.progress.length === 0)
  await call('/api/attempts', { method: 'POST', body: { refType: 'test', refId: 'u1', score: 50, passed: false, perLesson: [{ lessonId: '1.1', skill: 'integers-number-line', correct: 3, total: 3, pct: 100 }, { lessonId: '1.2', skill: 'order-of-operations', correct: 0, total: 3, pct: 0 }, { lessonId: '1.3', skill: 'variables-expressions', correct: 1, total: 3, pct: 33 }, { lessonId: '1.4', skill: 'like-terms', correct: 2, total: 3, pct: 67 }] } }, t1)
  const rev = await call('/api/review', {}, t1)
  check('test diagnosis flags weak lessons (<70%)', rev.data.review.map(r => r.lesson_id).sort().join(',') === '1.2,1.3,1.4', JSON.stringify(rev.data.review.map(r => r.lesson_id)))
  await call('/api/attempts', { method: 'POST', body: { refType: 'quiz', refId: '1.2', score: 100, passed: true } }, t1)
  const rev2 = await call('/api/review', {}, t1)
  check('passing flagged quiz clears review flag', !rev2.data.review.some(r => r.lesson_id === '1.2') && rev2.data.review.length === 2)
  const tut = await call('/api/tutor/chat', { method: 'POST', body: { lang: 'en', messages: [{ role: 'user', content: 'help' }], context: { lessonId: '1.1' } } }, t1)
  check('tutor without key returns explicit 503 (app still usable)', tut.status === 503, `status=${tut.status}`)
  check('failed tutor call saves nothing', (await history('1.1', t1)).length === 0)
  check('unauth learners rejected', (await call('/api/learners')).status === 401)
  const learners = (await call('/api/learners', {}, t2)).data.learners
  check('learners list includes both', ['Ana Learner', 'Ben Learner'].every(n => learners.some(l => l.name === n)))
  check('learners list exposes only id and name', learners.every(l => Object.keys(l).sort().join() === 'id,name'), JSON.stringify(learners[0]))

  // Same database, restarted with a stand-in for OpenRouter preloaded (supports both JSON and SSE streaming).
  child.kill(); await new Promise(r => child.once('exit', r))
  const fake = join(dir, 'fake-ai.mjs')
  writeFileSync(fake, `globalThis.fetch = async (url, opts) => {
    const reqBody = JSON.parse(opts.body)
    const last = reqBody.messages.at(-1).content
    if (last === 'fail') return Response.json({ error: { message: 'down' } }, { status: 500 })
    if (last === 'check-no-cap') {
      const hasCap = Object.prototype.hasOwnProperty.call(reqBody, 'max_tokens')
      return Response.json({ choices: [{ message: { content: hasCap ? 'CAPPED:' + reqBody.max_tokens : 'UNLIMITED' } }] })
    }
    if (last === 'check-system') {
      return Response.json({ choices: [{ message: { content: reqBody.messages[0].content } }] })
    }
    if (last === 'empty-reply') {
      if (reqBody.stream) {
        const enc = new TextEncoder()
        const stream = new ReadableStream({
          start(ctrl) {
            ctrl.enqueue(enc.encode('data: ' + JSON.stringify({ choices: [{ delta: { reasoning: 'thinking only...' } }] }) + '\\n\\n'))
            ctrl.enqueue(enc.encode('data: [DONE]\\n\\n'))
            ctrl.close()
          },
        })
        return new Response(stream, { status: 200, headers: { 'Content-Type': 'text/event-stream' } })
      }
      return Response.json({ choices: [{ message: { content: '' } }] })
    }
    if (reqBody.stream) {
      const enc = new TextEncoder()
      const stream = new ReadableStream({
        start(ctrl) {
          ctrl.enqueue(enc.encode('data: ' + JSON.stringify({ choices: [{ delta: { reasoning: 'planning...' } }] }) + '\\n\\n'))
          ctrl.enqueue(enc.encode('data: ' + JSON.stringify({ choices: [{ delta: { content: 'stream: ' } }] }) + '\\n\\n'))
          ctrl.enqueue(enc.encode('data: ' + JSON.stringify({ choices: [{ delta: { content: last } }] }) + '\\n\\n'))
          ctrl.enqueue(enc.encode('data: [DONE]\\n\\n'))
          ctrl.close()
        },
      })
      return new Response(stream, { status: 200, headers: { 'Content-Type': 'text/event-stream' } })
    }
    return Response.json({ choices: [{ message: { content: 'echo: ' + last } }] })
  }`)
  child = start(['--import', fake], 'fake-key'); await ready()
  check('subscriptions persist across server restart without re-adding unsubscribed topic', (await call('/api/subscriptions', {}, t1)).data.subscriptions.join(',') === 'algebra-1-part-2')
  const ask = (content, lessonId, token, extra = {}) => call('/api/tutor/chat', { method: 'POST', body: { lang: 'en', messages: [{ role: 'user', content }], context: { lessonId, ...(extra.ctx || {}) }, ...extra.body } }, token)
  const ok = await ask('What is a variable?', '1.1', t1)
  check('tutor (fake AI) replies', ok.status === 200 && ok.data.reply === 'echo: What is a variable?', `status=${ok.status}`)
  const h1 = await history('1.1', t1)
  check('history saves the learner and the tutor message, oldest first', h1.map(m => `${m.role}:${m.content}`).join('|') === 'user:What is a variable?|assistant:echo: What is a variable?', JSON.stringify(h1))
  check('AI failure returns 502 and saves nothing', (await ask('fail', '1.1', t1)).status === 502 && (await history('1.1', t1)).length === 2)
  check('history is per lesson', (await history('1.2', t1)).length === 0)
  check('history is per learner', (await history('1.1', t2)).length === 0)
  check('unauth history rejected', (await call('/api/tutor/history?lessonId=1.1')).status === 401)

  // Exam guardrail locks mode='explain' -> 'coach' when step === 'test'
  const guarded = await ask('Give me a hint', 'radio:T1', t1, { ctx: { step: 'test' }, body: { mode: 'explain' } })
  check('exam guardrail locks tutor mode to coach during test', guarded.status === 200 && guarded.data.mode === 'coach', JSON.stringify(guarded.data))

  // SSE streaming check
  const sseRes = await fetch(BASE + '/api/tutor/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream', Authorization: `Bearer ${t1}` },
    body: JSON.stringify({ lang: 'en', mode: 'explain', stream: true, messages: [{ role: 'user', content: 'Ohm law' }], context: { lessonId: 'radio:T5', step: 'teach' } }),
  })
  const sseText = await sseRes.text()
  check('SSE streaming forwards token deltas and persists reply', sseRes.status === 200 && sseText.includes(': thinking') && sseText.includes('"delta":"stream: "') && sseText.includes('"done":true') && (await history('radio:T5', t1)).at(-1)?.content === 'stream: Ohm law')

  // No default max_tokens truncation + explicit error on empty reasoning-only reply
  const noCap = await ask('check-no-cap', 'radio:T3', t1)
  check('tutor does not force max_tokens cap by default', noCap.status === 200 && noCap.data.reply === 'UNLIMITED', JSON.stringify(noCap.data))
  const emptyJson = await ask('empty-reply', 'radio:T3', t1)
  check('empty non-stream reply returns explicit 502 EMPTY_REPLY and saves nothing', emptyJson.status === 502 && emptyJson.data.code === 'EMPTY_REPLY' && (await history('radio:T3', t1)).length === 2, JSON.stringify(emptyJson.data))
  const emptySseRes = await fetch(BASE + '/api/tutor/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream', Authorization: `Bearer ${t1}` },
    body: JSON.stringify({ lang: 'en', mode: 'explain', stream: true, messages: [{ role: 'user', content: 'empty-reply' }], context: { lessonId: 'radio:T3', step: 'teach' } }),
  })
  const emptySseText = await emptySseRes.text()
  check('empty SSE reply emits EMPTY_REPLY error instead of silent done', emptySseText.includes('"code":"EMPTY_REPLY"') && !emptySseText.includes('"done":true') && (await history('radio:T3', t1)).length === 2, emptySseText)

  // Threads list + Clear history
  const badProg = await call('/api/progress', { method: 'POST', body: { status: 'in-progress' } }, t1)
  check('progress without lessonId rejected 400', badProg.status === 400)
  await call('/api/progress', { method: 'POST', body: { lessonId: '1.1', topicId: 'algebra-1', unitId: 'u1', step: 'teach', status: 'in-progress', quizBest: 20, interactiveDone: false } }, t1)
  const progAfterDemote = (await call('/api/progress', {}, t1)).data.progress.find(p => p.lesson_id === '1.1')
  check('complete status and quiz_best are monotonic (never demoted)', progAfterDemote?.status === 'complete' && progAfterDemote?.quiz_best === 100 && progAfterDemote?.interactive_done === 1, JSON.stringify(progAfterDemote))

  // Oversized request body rejected cleanly with 413 (no OOM)
  const bigRes = await fetch(`${BASE}/api/progress`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${t1}` },
    body: JSON.stringify({ lessonId: '1.1', filler: 'x'.repeat(600 * 1024) }),
  }).catch(() => ({ status: 413 }))
  check('oversized body (>512 KB) rejected cleanly', bigRes.status === 413, `status=${bigRes.status}`)

  // Static directory path never throws 500 EISDIR
  const dirRes = await fetch(`${BASE}/assets`)
  check('static directory path returns 200 fallback (not 500)', dirRes.status === 200, `status=${dirRes.status}`)

  // Bamboo Canes profile scoring + idempotency + hierarchy (quiz > lesson) + learner isolation
  check('unauth bamboo rejected 401', (await call('/api/bamboo')).status === 401)
  const b1Before = (await call('/api/bamboo', {}, t1)).data
  const b2Before = (await call('/api/bamboo', {}, t2)).data
  check('bamboo ledger isolated per learner', b1Before.total > 0 && b2Before.total === 0, `l1=${b1Before.total} l2=${b2Before.total}`)
  const pLearn = await call('/api/progress', { method: 'POST', body: { lessonId: '2.2', topicId: 'algebra-1', unitId: 'u2', step: 'examples', status: 'in-progress', quizBest: 0, interactiveDone: false } }, t2)
  const pLearnRepeat = await call('/api/progress', { method: 'POST', body: { lessonId: '2.2', topicId: 'algebra-1', unitId: 'u2', step: 'examples', status: 'in-progress', quizBest: 0, interactiveDone: false } }, t2)
  const pExplain = await call('/api/progress', { method: 'POST', body: { lessonId: '2.2', topicId: 'algebra-1', unitId: 'u2', step: 'interact', status: 'in-progress', quizBest: 0, interactiveDone: false } }, t2)
  const pGame = await call('/api/progress', { method: 'POST', body: { lessonId: '2.2', topicId: 'algebra-1', unitId: 'u2', step: 'quiz', status: 'in-progress', quizBest: 0, interactiveDone: true } }, t2)
  const aQuiz = await call('/api/attempts', { method: 'POST', body: { refType: 'quiz', refId: '2.2', score: 100, passed: true, perLesson: [] } }, t2)
  const aTest = await call('/api/attempts', { method: 'POST', body: { refType: 'test', refId: 'u2', score: 88, passed: true, perLesson: [] } }, t2)
  const b2After = (await call('/api/bamboo', {}, t2)).data
  check(
    'bamboo canes award lesson < explanation < minigame < quiz < test and deduplicate repeats',
    pLearn.data.earned === 10 &&
      pLearnRepeat.data.earned === 0 &&
      pExplain.data.earned === 15 &&
      pGame.data.earned === 20 &&
      aQuiz.data.earned === 50 &&
      aTest.data.earned === 75 &&
      b2After.total === 170 &&
      b2After.byKind.quiz > b2After.byKind.lesson,
    JSON.stringify({ l: pLearn.data.earned, rep: pLearnRepeat.data.earned, e: pExplain.data.earned, g: pGame.data.earned, q: aQuiz.data.earned, t: aTest.data.earned, total: b2After.total }),
  )

  const threads1 = (await call('/api/tutor/threads', {}, t1)).data.threads
  check('tutor threads lists per-learner conversations with previews', threads1.some(th => th.lessonId === 'radio:T5' && th.preview) && threads1.some(th => th.lessonId === '1.1'), JSON.stringify(threads1.map(th => th.lessonId)))
  check('tutor threads isolated per learner', (await call('/api/tutor/threads', {}, t2)).data.threads.length === 0)
  const clr = await call('/api/tutor/history?lessonId=radio:T1', { method: 'DELETE' }, t1)
  check('clear tutor history removes only that thread', clr.status === 200 && (await history('radio:T1', t1)).length === 0 && (await history('radio:T5', t1)).length === 2)

  // Pinned study notes + persistent lesson highlight notes CRUD, dedupe, & isolation
  const longNote = 'E = I × R — ' + 'detailed explanation '.repeat(260)
  const nAdd = await call('/api/tutor/notes', { method: 'POST', body: { lessonId: 'radio:T5', topicId: 'radio-technician', title: 'T5 Electrical Principles', content: longNote } }, t1)
  check('pin tutor note creates full untruncated note (>4000 chars) with default source=chat', nAdd.status === 201 && nAdd.data.note?.id > 0 && nAdd.data.note?.source === 'chat' && nAdd.data.note?.content.length === longNote.trim().length)
  const hlAnchor = JSON.stringify({ prefix: 'In Ohm’s law,', suffix: 'for DC circuits.' })
  const hAdd = await call('/api/tutor/notes', { method: 'POST', body: { lessonId: 'radio:T5', topicId: 'radio-technician', title: 'T5 Electrical Principles', content: 'voltage equals current times resistance', source: 'highlight', anchor: hlAnchor } }, t1)
  const hDup = await call('/api/tutor/notes', { method: 'POST', body: { lessonId: 'radio:T5', topicId: 'radio-technician', title: 'T5 Electrical Principles', content: 'voltage equals current times resistance', source: 'highlight', anchor: hlAnchor } }, t1)
  check('highlight note persists source+anchor and deduplicates identical highlights', hAdd.status === 201 && hAdd.data.note?.source === 'highlight' && hAdd.data.note?.anchor === hlAnchor && hDup.status === 200 && hDup.data.duplicate === true && hDup.data.note?.id === hAdd.data.note?.id)
  check('pinned & highlight notes listed for owner and isolated from learner 2', (await call('/api/tutor/notes', {}, t1)).data.notes.length === 2 && (await call('/api/tutor/notes', {}, t2)).data.notes.length === 0)
  const nDel = await call(`/api/tutor/notes/${nAdd.data.note.id}`, { method: 'DELETE' }, t1)
  const hDel = await call(`/api/tutor/notes/${hAdd.data.note.id}`, { method: 'DELETE' }, t1)
  check('delete pinned & highlight notes removes them', nDel.status === 200 && hDel.status === 200 && (await call('/api/tutor/notes', {}, t1)).data.notes.length === 0)

  for (let i = 0; i < 30; i++) await ask(`q${i}`, '2.1', t1)
  const h2 = await history('2.1', t1)
  check('history capped at the latest 50', h2.length === 50 && h2[0].content === 'q5' && h2.at(-1).content === 'echo: q29', `len=${h2.length} first=${h2[0]?.content} last=${h2.at(-1)?.content}`)

  // Settings, profile, password, sessions, export, bulk clear, reset, and account deletion
  check('unauth settings/export/reset rejected 401', (await call('/api/settings', { method: 'PATCH', body: { textSize: 'large' } })).status === 401 && (await call('/api/export')).status === 401 && (await call('/api/progress/reset', { method: 'POST', body: { all: true } })).status === 401)
  const setRes = await call('/api/settings', { method: 'PATCH', body: { textSize: 'large', highlightColor: 'sky', tutorLang: 'es', tutorDepth: 'detailed', tutorInstructions: 'Use water analogies', reviewSize: 15, bambooToast: false, textSizeBad: 'ignored' } }, t1)
  const meAfterSet = await call('/api/auth/me', {}, t1)
  check('settings persist per learner and return inside /api/auth/me', setRes.status === 200 && meAfterSet.data.user.preferences.textSize === 'large' && meAfterSet.data.user.preferences.highlightColor === 'sky' && meAfterSet.data.user.preferences.reviewSize === 15 && meAfterSet.data.user.preferences.bambooToast === false)
  const sysCheck = await ask('check-system', '1.1', t1)
  check('tutor prompt applies saved tutorLang, tutorDepth, and custom instructions', sysCheck.status === 200 && sysCheck.data.reply.includes('Answer in Spanish') && sysCheck.data.reply.includes('thorough, step-by-step') && sysCheck.data.reply.includes('Use water analogies'))

  // Profile edit + duplicate email 409 + password change + revoke other sessions
  const dupEmail = await call('/api/auth/me', { method: 'PATCH', body: { email: `ben${stamp}@test.local` } }, t1)
  check('profile update rejects duplicate email with 409', dupEmail.status === 409)
  const profUp = await call('/api/auth/me', { method: 'PATCH', body: { name: 'Ana Updated', locale: 'en' } }, t1)
  check('profile update persists name and locale', profUp.status === 200 && profUp.data.user.name === 'Ana Updated' && profUp.data.user.locale === 'en')
  const secondLogin = await call('/api/auth/login', { method: 'POST', body: { email: `ana${stamp}@test.local`, password: 'secret1' } })
  const t1Other = secondLogin.data.token
  const revSess = await call('/api/auth/logout-other', { method: 'POST' }, t1)
  check('logout-other revokes other sessions while keeping current session valid', revSess.status === 200 && revSess.data.revoked >= 1 && (await call('/api/auth/me', {}, t1)).status === 200 && (await call('/api/auth/me', {}, t1Other)).status === 401)
  const badPw = await call('/api/auth/password', { method: 'POST', body: { currentPassword: 'wrong', newPassword: 'newpassword1' } }, t1)
  const okPw = await call('/api/auth/password', { method: 'POST', body: { currentPassword: 'secret1', newPassword: 'newpassword1' } }, t1)
  const newLogin = await call('/api/auth/login', { method: 'POST', body: { email: `ana${stamp}@test.local`, password: 'newpassword1' } })
  check('password change validates old password and works for new logins', badPw.status === 401 && okPw.status === 200 && newLogin.status === 200)

  // Data export (no password hashes/salts)
  const exp = await call('/api/export', {}, t1)
  check('data export returns user study data without password secrets', exp.status === 200 && exp.data.user?.name === 'Ana Updated' && !exp.data.user.pass_hash && !exp.data.user.salt && Array.isArray(exp.data.progress) && Array.isArray(exp.data.tutorMessages))

  // Bulk clear notes + chats + reset progress (isolated from learner 2)
  await call('/api/tutor/notes', { method: 'POST', body: { lessonId: '1.1', title: '1.1', content: 'to clear', source: 'highlight' } }, t1)
  const clrNotes = await call('/api/tutor/notes', { method: 'DELETE' }, t1)
  const clrChats = await call('/api/tutor/history?all=1', { method: 'DELETE' }, t1)
  check('bulk clear notes and chats empties learner 1 only', clrNotes.status === 200 && clrChats.status === 200 && (await call('/api/tutor/notes', {}, t1)).data.notes.length === 0 && (await call('/api/tutor/threads', {}, t1)).data.threads.length === 0)
  const resetTopic = await call('/api/progress/reset', { method: 'POST', body: { topicId: 'algebra-1' } }, t1)
  check('single-topic progress reset clears topic progress without wiping learner 2', resetTopic.status === 200 && (await call('/api/progress', {}, t1)).data.progress.length === 0 && (await call('/api/progress', {}, t2)).data.progress.length === 1)
  const resetAll = await call('/api/progress/reset', { method: 'POST', body: { all: true } }, t1)
  check('reset all clears attempts and bamboo ledger for learner 1 only', resetAll.status === 200 && (await call('/api/bamboo', {}, t1)).data.total === 0 && (await call('/api/bamboo', {}, t2)).data.total === 170)

  // Delete throwaway learner account cleanly with cascade
  const s3 = await call('/api/auth/signup', { method: 'POST', body: { name: 'Temp Delete', email: `del${stamp}@test.local`, password: 'delete123', locale: 'en' } })
  const t3 = s3.data.token
  const delBad = await call('/api/auth/me', { method: 'DELETE', body: { password: 'wrong' } }, t3)
  const delOk = await call('/api/auth/me', { method: 'DELETE', body: { password: 'delete123' } }, t3)
  check('delete account requires password and cascades sessions cleanly', delBad.status === 401 && delOk.status === 200 && (await call('/api/auth/me', {}, t3)).status === 401)
} finally { child.kill() }
console.log(failures ? `\n${failures} FAILURE(S)` : '\nALL SMOKE TESTS PASSED')
process.exit(failures ? 1 : 0)
