// End-to-end API smoke test: signup(2 learners) -> login -> progress isolation -> quiz -> test diagnosis -> review queue -> learners privacy -> tutor no-key state -> tutor history (fake AI)
// Run: node tests/smoke.mjs  (starts its own server on SMOKE_PORT, default 8799, in a throwaway folder with an empty database — never data/app.db)
import { spawn } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
const PORT = process.env.SMOKE_PORT || '8799'
const BASE = `http://localhost:${PORT}`
// The server keeps its database under <cwd>/data, so a temp cwd isolates the run. No AI key: the tutor check must not call out.
const dir = mkdtempSync(join(tmpdir(), 'dls-smoke-')); mkdirSync(join(dir, 'data'))
const start = (args = [], key = '') => spawn('node', [...args, resolve('server/index.mjs')], { cwd: dir, env: { ...process.env, PORT, OPENROUTER_API_KEY: key }, stdio: 'pipe' })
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
  const h = await call('/api/health'); check('health ok + sqlite', h.data.ok && h.data.db === 'sqlite')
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

  // Same database, restarted with a stand-in for OpenRouter preloaded: the smoke test must never reach a real AI service.
  child.kill(); await new Promise(r => child.once('exit', r))
  const fake = join(dir, 'fake-ai.mjs')
  writeFileSync(fake, `globalThis.fetch = async (url, opts) => {
    const last = JSON.parse(opts.body).messages.at(-1).content
    return last === 'fail' ? Response.json({ error: { message: 'down' } }, { status: 500 }) : Response.json({ choices: [{ message: { content: 'echo: ' + last } }] })
  }`)
  child = start(['--import', fake], 'fake-key'); await ready()
  check('subscriptions persist across server restart without re-adding unsubscribed topic', (await call('/api/subscriptions', {}, t1)).data.subscriptions.join(',') === 'algebra-1-part-2')
  const ask = (content, lessonId, token) => call('/api/tutor/chat', { method: 'POST', body: { lang: 'en', messages: [{ role: 'user', content }], context: { lessonId } } }, token)
  const ok = await ask('What is a variable?', '1.1', t1)
  check('tutor (fake AI) replies', ok.status === 200 && ok.data.reply === 'echo: What is a variable?', `status=${ok.status}`)
  const h1 = await history('1.1', t1)
  check('history saves the learner and the tutor message, oldest first', h1.map(m => `${m.role}:${m.content}`).join('|') === 'user:What is a variable?|assistant:echo: What is a variable?', JSON.stringify(h1))
  check('AI failure returns 502 and saves nothing', (await ask('fail', '1.1', t1)).status === 502 && (await history('1.1', t1)).length === 2)
  check('history is per lesson', (await history('1.2', t1)).length === 0)
  check('history is per learner', (await history('1.1', t2)).length === 0)
  check('unauth history rejected', (await call('/api/tutor/history?lessonId=1.1')).status === 401)
  for (let i = 0; i < 30; i++) await ask(`q${i}`, '2.1', t1)
  const h2 = await history('2.1', t1)
  check('history capped at the latest 50', h2.length === 50 && h2[0].content === 'q5' && h2.at(-1).content === 'echo: q29', `len=${h2.length} first=${h2[0]?.content} last=${h2.at(-1)?.content}`)
} finally { child.kill() }
console.log(failures ? `\n${failures} FAILURE(S)` : '\nALL SMOKE TESTS PASSED')
process.exit(failures ? 1 : 0)
