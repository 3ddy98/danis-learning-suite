// Idempotent SQLite (data/app.db) -> PostgreSQL migration script.
// Run: node --env-file-if-exists=.env scripts/migrate-sqlite-to-pg.mjs
import { DatabaseSync } from 'node:sqlite'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { createDb } from '../server/db.mjs'

const databaseUrl = process.env.DATABASE_URL
if (!databaseUrl || !/^postgres(ql)?:\/\//i.test(databaseUrl)) {
  console.error('ERROR: DATABASE_URL (postgres://...) must be set in .env or the environment.')
  process.exit(1)
}

const sqlitePath = process.argv[2] || join(process.cwd(), 'data', 'app.db')
if (!existsSync(sqlitePath)) {
  console.error(`ERROR: SQLite file not found at ${sqlitePath}`)
  process.exit(1)
}

const sq = new DatabaseSync(sqlitePath, { readOnly: true })
const pgDb = await createDb(databaseUrl)

const hasTable = name => !!sq.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?").get(name)
const readAll = name => (hasTable(name) ? sq.prepare(`SELECT * FROM ${name}`).all() : [])
const toTs = v => (typeof v === 'string' && v.trim() ? (v.includes('T') ? v : v.replace(' ', 'T') + 'Z') : new Date().toISOString())

const client = await pgDb.pool.connect()
try {
  await client.query('BEGIN')

  const users = readAll('users')
  for (const r of users) {
    await client.query(
      `INSERT INTO users(id, name, email, pass_hash, salt, locale, preferences_json, created_at)
       VALUES($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (id) DO NOTHING`,
      [r.id, r.name, r.email, r.pass_hash, r.salt, r.locale || 'en', r.preferences_json || '{}', toTs(r.created_at)],
    )
  }

  const sessions = readAll('sessions')
  for (const r of sessions) {
    await client.query(
      `INSERT INTO sessions(token, user_id, created_at, expires_at)
       VALUES($1,$2,$3,$4) ON CONFLICT (token) DO NOTHING`,
      [r.token, r.user_id, toTs(r.created_at), r.expires_at ? toTs(r.expires_at) : null],
    )
  }

  const progress = readAll('progress')
  for (const r of progress) {
    await client.query(
      `INSERT INTO progress(user_id, lesson_id, topic_id, unit_id, step, status, quiz_best, interactive_done, updated_at)
       VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9)
       ON CONFLICT (user_id, lesson_id) DO NOTHING`,
      [r.user_id, r.lesson_id, r.topic_id || '', r.unit_id || '', r.step || 'teach', r.status || 'not-started', r.quiz_best || 0, r.interactive_done || 0, toTs(r.updated_at)],
    )
  }

  const attempts = readAll('attempts')
  for (const r of attempts) {
    await client.query(
      `INSERT INTO attempts(id, user_id, ref_type, ref_id, score, passed, answers_json, created_at)
       VALUES($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (id) DO NOTHING`,
      [r.id, r.user_id, r.ref_type, r.ref_id, r.score, r.passed, r.answers_json, toTs(r.created_at)],
    )
  }

  const reviewFlags = readAll('review_flags')
  for (const r of reviewFlags) {
    await client.query(
      `INSERT INTO review_flags(user_id, lesson_id, skill, source, cleared, created_at)
       VALUES($1,$2,$3,$4,$5,$6) ON CONFLICT (user_id, lesson_id) DO NOTHING`,
      [r.user_id, r.lesson_id, r.skill, r.source, r.cleared || 0, toTs(r.created_at)],
    )
  }

  const tutorMessages = readAll('tutor_messages')
  for (const r of tutorMessages) {
    await client.query(
      `INSERT INTO tutor_messages(id, user_id, lesson_id, role, content, created_at)
       VALUES($1,$2,$3,$4,$5,$6) ON CONFLICT (id) DO NOTHING`,
      [r.id, r.user_id, r.lesson_id ?? '', r.role, r.content, toTs(r.created_at)],
    )
  }

  const tutorNotes = readAll('tutor_notes')
  for (const r of tutorNotes) {
    await client.query(
      `INSERT INTO tutor_notes(id, user_id, lesson_id, topic_id, title, content, source, anchor, created_at)
       VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) ON CONFLICT (id) DO NOTHING`,
      [r.id, r.user_id, r.lesson_id || '', r.topic_id || '', r.title || '', r.content, r.source || 'chat', r.anchor || '', toTs(r.created_at)],
    )
  }

  const subscriptions = readAll('subscriptions')
  for (const r of subscriptions) {
    await client.query(
      `INSERT INTO subscriptions(user_id, topic_id, created_at)
       VALUES($1,$2,$3) ON CONFLICT (user_id, topic_id) DO NOTHING`,
      [r.user_id, r.topic_id, toTs(r.created_at)],
    )
  }

  const bambooLedger = readAll('bamboo_ledger')
  for (const r of bambooLedger) {
    await client.query(
      `INSERT INTO bamboo_ledger(id, user_id, award_key, kind, ref_id, points, created_at)
       VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT (user_id, award_key) DO NOTHING`,
      [r.id, r.user_id, r.award_key, r.kind, r.ref_id || '', r.points, toTs(r.created_at)],
    )
  }

  const settings = readAll('settings')
  for (const r of settings) {
    await client.query(
      `INSERT INTO settings(key, value) VALUES($1,$2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
      [r.key, r.value],
    )
  }

  // Advance identity sequences past the maximum migrated IDs so new inserts never collide.
  for (const tbl of ['users', 'attempts', 'tutor_messages', 'tutor_notes', 'bamboo_ledger']) {
    await client.query(
      `SELECT setval(pg_get_serial_sequence('${tbl}', 'id'), COALESCE((SELECT MAX(id) FROM ${tbl}), 1), (SELECT COUNT(*) > 0 FROM ${tbl}))`,
    )
  }

  await client.query('COMMIT')

  const tables = ['users', 'sessions', 'progress', 'attempts', 'review_flags', 'tutor_messages', 'tutor_notes', 'subscriptions', 'bamboo_ledger', 'settings']
  const report = {}
  for (const tbl of tables) {
    const srcCount = readAll(tbl).length
    const dstCount = Number((await client.query(`SELECT COUNT(*)::int AS c FROM ${tbl}`)).rows[0].c)
    report[tbl] = { sqlite: srcCount, postgres: dstCount, ok: dstCount >= srcCount }
  }
  console.log('SQLite -> PostgreSQL migration complete:')
  console.log(JSON.stringify(report, null, 2))
} catch (err) {
  await client.query('ROLLBACK')
  console.error('Migration failed and rolled back:', err)
  process.exitCode = 1
} finally {
  client.release()
  sq.close()
  await pgDb.close()
}
