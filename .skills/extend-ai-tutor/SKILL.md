---
name: extend-ai-tutor
description: >-
  Use when integrating a new catalog module, page, or interactive feature with
  the AI Tutor sidebar — including TutorContext, clean context headers, starter
  and follow-up chips, Exam Mode guardrails, Highlight-to-Ask, and pinned notes
  or threads.
---

# Integrate Modules & Features with the AI Tutor

The AI Tutor (`src/components/Tutor.tsx`) is a shared framework layer backed by SSE streaming (`POST /api/tutor/chat`), per-lesson threads (`GET /api/tutor/threads`, `DELETE /api/tutor/history`), and pinned study notes (`GET/POST/DELETE /api/tutor/notes`). Every page receives `setTutorCtx` via `PageProps`, and any component can open or seed the tutor via `askTutor()` (`src/nav.ts`).

## 1. Feed Rich Page Context (`setTutorCtx`)

On every study, lesson, practice, or exam page, update `TutorContext` inside a `useEffect`:

```ts
setTutorCtx({
  topicId: topic.id,
  unitId: unit?.id,
  lessonId,          // stable thread key: e.g. '5.1', 'radio:T6', '<prefix>:<id>'
  lessonTitle,       // human-readable fallback title
  step,              // 'teach' | 'examples' | 'interact' | 'quiz' | 'test' | 'study' | 'topic' | 'catalog'
  objective,         // 1-sentence goal
  visibleText,       // concise plain text visible to the learner (keep <= 4000 chars)
  currentQuestion,   // active prompt text when on a quiz/drill/exam
  lastAnswer,        // learner's submitted choice/input (unlocks "Why is my answer wrong?" chip)
  interactiveState,  // JSON-serializable state from interactive labs
})
```

**Critical:** Include reactive state (such as current question, `lastAnswer`, or `interactiveState`) in the `useEffect` dependency array so the tutor never reads stale context.

## 2. Never Leak Raw IDs (`src/modules/` & `src/tutorLogic.ts`)

`src/tutorLogic.ts` delegates module-specific formatting and prompt chips to the centralized `ModuleAdapter` registry (`src/modules/registry.ts`). When adding a new module archetype with prefixed `lessonId` keys (e.g., `faa:AIR1`, `faa-exam:private`), implement three methods on its `ModuleAdapter`:

1. **`resolveTutorLocation(lang, ctx)`** — returns the clean header subtitle shown under **AI tutor** (e.g., `AIR1 · Airspace Classes · Study Guide`, never raw `faa:AIR1`).
2. **`resolveThreadTarget(lang, lessonId)`** — returns `{ label, href }` so every row in **Notes & Threads** shows a clean title and clickable `#/...` route back to the lesson or guide.
3. **`tutorChips(ctx)`** — returns optional domain-tailored `{ starters, followUps }` (always respecting `ctx.step === 'test'`).
4. **`isExamLocked(ctx)`** (`src/tutorLogic.ts`) — returns `true` whenever `ctx.step === 'test'`. Keep this invariant intact, and always pass `subject` in `setTutorCtx()` so the server prompt stays subject-aware without hardcoding category names!

## 3. Respect the Exam Mode Guardrail

- On **any graded test or simulated exam**, pass `step: 'test'` in `setTutorCtx`.
- Both the UI (`effectiveTutorMode()`) and server (`server/index.mjs` forces `mode = 'coach'` when `ctx.step === 'test'`) lock the tutor to conceptual hints and rules only, disabling `Explain` and `Quiz me` and refusing direct answer reveals.
- Never bypass `step: 'test'` on live exams; on untimed drills or study pools, use `step: 'quiz'` or `step: 'study'` so all 3 teaching modes remain available.

## 4. Enable Highlight-to-Ask (`src/components/SelectionAsk.tsx`)

`SelectionAsk` shows a floating **"Ask tutor"** pill whenever a learner highlights 8–450 characters inside elements matching `STUDY_SEL`:

```ts
const STUDY_SEL = '.learn, .radio-guide-card, .radio-study-card, .qprompt, .rprompt, .ops'
```

- When adding a new study guide, passage reader, or question container with a new root class, append its selector to `STUDY_SEL`.
- To trigger the tutor programmatically from any button (e.g., "Ask tutor about this mistake"), call `askTutor({ text, quote, send })` from `src/nav.ts` — no prop drilling required.

## 5. Streaming, Modes & Persistence Rules (`server/index.mjs`)

- `POST /api/tutor/chat` supports both SSE streaming (`stream: true` or `Accept: text/event-stream`) and non-streaming JSON fallback.
- Requests include `mode` (`'coach' | 'explain' | 'quiz'`), optional `quote` (highlighted excerpt), and `context`.
- Thread history is capped at the latest 50 rows per `(user_id, lesson_id)` and strictly isolated per authenticated learner.
- If `OPENROUTER_API_KEY` is unset, the endpoint returns `503` without writing partial messages, and the rest of the app stays fully usable.

## Validation

Add unit assertions for any new prefix/label/chip in `tests/tutor.test.mjs`, verify SSE & guardrail behavior via `node tests/smoke.mjs`, and check both Light and Dark mode legibility inside the deep-spruce `.tutor` sidebar.
