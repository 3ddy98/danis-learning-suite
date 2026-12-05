// Server-side Bamboo Canes award engine (portable across SQLite and PostgreSQL).
// Point values must match src/bambooLogic.ts (enforced by tests/bamboo.test.mjs).

export const BAMBOO_POINTS = {
  lesson: 10,
  explanation: 15,
  minigame: 20,
  review: 25,
  quizPass: 40,
  quizRepeat: 15,
  quizPerfect: 10,
  quizTry: 10,
  testPass: 75,
  testRepeat: 25,
  testPerfect: 15,
  testTry: 15,
}

/** Inserts one Bamboo Cane award idempotently; returns points granted (0 if already awarded). */
async function grant(tx, userId, awardKey, kind, refId, points) {
  if (!points || points <= 0) return 0
  const res = await tx.run(
    'INSERT INTO bamboo_ledger(user_id,award_key,kind,ref_id,points) VALUES(?,?,?,?,?) ON CONFLICT (user_id,award_key) DO NOTHING',
    [userId, awardKey, kind, refId || '', points],
  )
  return res.rowCount > 0 ? points : 0
}

/** Awards Bamboo Canes for lesson, explanation, and minigame milestones recorded via /api/progress. */
export async function awardProgressBamboo(tx, userId, { lessonId, step, status, interactiveDone }) {
  const isRadio = lessonId.startsWith('radio:')
  const complete = status === 'complete'
  let earned = 0

  // Lesson / Study Guide completed: moving past Learn on a standard lesson, or reading a Radio study guide.
  if (isRadio || step === 'examples' || step === 'interact' || step === 'quiz' || complete) {
    earned += await grant(tx, userId, `lesson:${lessonId}`, 'lesson', lessonId, BAMBOO_POINTS.lesson)
  }

  // Worked Examples / Explanation completed (lesson-based modules).
  if (!isRadio && (step === 'interact' || step === 'quiz' || complete)) {
    earned += await grant(tx, userId, `explanation:${lessonId}`, 'explanation', lessonId, BAMBOO_POINTS.explanation)
  }

  // Interactive Minigame solved (lesson-based modules).
  if (!isRadio && interactiveDone) {
    earned += await grant(tx, userId, `minigame:${lessonId}`, 'minigame', lessonId, BAMBOO_POINTS.minigame)
  }

  return earned
}

/** Awards Bamboo Canes for completed quizzes, unit tests / practice exams, and daily reviews. */
export async function awardAttemptBamboo(tx, userId, { attemptId, refType, refId, score, passed }) {
  let earned = 0
  const pct = Math.round(Number(score) || 0)
  const ok = !!passed

  if (refType === 'quiz') {
    if (ok) {
      const first = await grant(tx, userId, `quiz-pass:${refId}`, 'quiz', refId, BAMBOO_POINTS.quizPass)
      if (first > 0) earned += first
      else earned += await grant(tx, userId, `quiz-repeat:${attemptId}`, 'quiz', refId, BAMBOO_POINTS.quizRepeat)
      if (pct >= 100) {
        earned += await grant(tx, userId, `quiz-perfect:${refId}`, 'quiz', refId, BAMBOO_POINTS.quizPerfect)
      }
    } else {
      earned += await grant(tx, userId, `quiz-try:${attemptId}`, 'quiz', refId, BAMBOO_POINTS.quizTry)
    }
  } else if (refType === 'test') {
    if (ok) {
      const first = await grant(tx, userId, `test-pass:${refId}`, 'test', refId, BAMBOO_POINTS.testPass)
      if (first > 0) earned += first
      else earned += await grant(tx, userId, `test-repeat:${attemptId}`, 'test', refId, BAMBOO_POINTS.testRepeat)
      if (pct >= 100) {
        earned += await grant(tx, userId, `test-perfect:${refId}`, 'test', refId, BAMBOO_POINTS.testPerfect)
      }
    } else {
      earned += await grant(tx, userId, `test-try:${attemptId}`, 'test', refId, BAMBOO_POINTS.testTry)
    }
  } else if (refType === 'review') {
    earned += await grant(tx, userId, `review:${attemptId}`, 'review', refId || 'daily', BAMBOO_POINTS.review)
  }

  return earned
}

/** Reads a learner's lifetime Bamboo Canes total, per-kind breakdown, and recent awards. */
export async function readBambooSummary(db, userId) {
  const byKindRows = await db.all(
    'SELECT kind, SUM(points) AS pts FROM bamboo_ledger WHERE user_id=? GROUP BY kind',
    [userId],
  )
  const byKind = { lesson: 0, explanation: 0, minigame: 0, quiz: 0, test: 0, review: 0 }
  let total = 0
  for (const r of byKindRows) {
    const pts = Number(r.pts ?? 0)
    if (r.kind in byKind) byKind[r.kind] = pts
    total += pts
  }
  const recent = await db.all(
    'SELECT id, kind, ref_id AS "refId", points, created_at AS "createdAt" FROM bamboo_ledger WHERE user_id=? ORDER BY id DESC LIMIT 12',
    [userId],
  )
  return { total, byKind, recent }
}

/** One-time idempotent backfill so existing learners receive Bamboo Canes for prior progress & attempts. */
export async function backfillBambooLedger(db) {
  const progRows = await db.all('SELECT user_id, lesson_id, step, status, interactive_done FROM progress')
  const attRows = await db.all('SELECT id, user_id, ref_type, ref_id, score, passed FROM attempts ORDER BY id ASC')
  if (!progRows.length && !attRows.length) return
  await db.transaction(async tx => {
    for (const p of progRows) {
      await awardProgressBamboo(tx, p.user_id, {
        lessonId: p.lesson_id,
        step: p.step,
        status: p.status,
        interactiveDone: !!p.interactive_done,
      })
    }
    for (const a of attRows) {
      await awardAttemptBamboo(tx, a.user_id, {
        attemptId: a.id,
        refType: a.ref_type,
        refId: a.ref_id,
        score: a.score,
        passed: !!a.passed,
      })
    }
  })
}
