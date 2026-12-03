# Danis Learning Suite — Algebra SPA: Master Plan v10

> Status: BUILT AND VERIFIED. Planning completed in 10 iterations, then implemented in full: bilingual Algebra I SPA (24 lessons), sign-up/login with multiple isolated learners, SQLite, 6 interactive engines, per-lesson quizzes, per-unit diagnostic tests with review plans, MathJax rendering, ApexCharts visuals, and an OpenRouter AI tutor sidebar that reads the current page. Extensions since the original plan (user requests): multi-learner auth, topic-extensible registry in `src/data/topics.ts`, ApexCharts, MathJax. See README.md to run it.
> One-line verdict: Local-first bilingual (EN/ES) algebra SPA — React/Vite + SQLite via a thin local API, content-as-data (JSON in DB), every lesson = teach → interact → quiz, every unit = diagnostic test that prescribes review, plus an OpenRouter-powered AI sidebar that reads the current page.

---

## 0. The 10 Planning Iterations (what changed each round)

| # | Focus | Key decision / correction |
|---|---|---|
| 1 | Scope cut | V1 = Algebra I only (not all math). 6 units / 24 lessons. Everything else (accounts, cloud, payments) explicitly deferred. |
| 2 | Stack | Rejected Next.js (overkill, SSR unused locally) → Vite + React + TS SPA + tiny Express/Fastify local API owning SQLite. Rejected pure-browser IndexedDB (harder backup/seed/cross-tab). |
| 3 | Content model | Lessons are **data, not components**: `LessonContent` JSON blocks stored in SQLite, rendered by a block renderer. Authoring a lesson never requires a code change. |
| 4 | i18n | Rejected separate EN/ES lesson files (drift) → single lesson row, every text field is `{en, es}`. Locale is a user setting; UI chrome via i18n dictionary, content via paired fields. |
| 5 | Interaction engine | Rejected bespoke game per lesson (24 games = unmaintainable) → **6 reusable interactive engines** (below), each lesson configures one with its own numbers/story. |
| 6 | Assessment | Quiz (per lesson, formative, instant) vs Test (per unit, summative, scored) split. Added **skill tags** on every question so a test can map wrong answers → lesson to review (the core diagnostic loop). |
| 7 | AI sidebar | Rejected embedding keys in frontend / streaming first → server-side proxy route, key in `.env` only, page-context snapshot (lesson id + visible block ids + learner's current attempt) sent as context. Streaming + non-streaming fallback. |
| 8 | DB & progress | Added attempt/event tables (not just final scores) so review prescription and "why" explanations are auditable. SQLite file = single backup unit (`data/app.db`). |
| 9 | Adult presentation | Killed "kid" aesthetics: no mascots, stars, confetti. Professional, data-forward design (Linear/Notion register), real-world adult contexts (money, work, measurement) in every interactive. |
| 10 | Build order & risk | Phased build (shell → engine → content → AI), each phase independently runnable. Biggest risks named: content volume (24 lessons × 2 langs), game-engine scope creep, API-key handling. Mitigations in §11. |

---

## 1. Product Definition

**Who:** One adult learner (local, single-user first; data model allows a `user_id` later), self-paced, English or Spanish at any moment (toggle is instant, no reload, progress shared across languages).

**Learning loop (the whole product in one sentence):**
`Learn (read/watch) → Play (manipulate) → Prove (quiz) → per unit: Test → Diagnosis → Prescribed review → Retest`

**Non-goals for V1:** accounts/login, cloud sync, social/leaderboards, payments, other subjects, mobile native apps, multi-user classrooms. The architecture must not *prevent* them, but nothing is built for them.

**Success criteria for V1:**
1. A learner can finish all 24 lessons EN or ES, switching mid-lesson without losing place.
2. Every lesson ends in a scored quiz; every unit ends in a scored test whose result screen names the exact lessons to review, with one-click jump.
3. The AI sidebar answers questions about what is on screen right now, in the learner's current language, without the learner re-explaining context.

---

## 2. Tech Stack (all local)

| Layer | Choice | Why |
|---|---|---|
| Frontend | Vite + React 18 + TypeScript | Fast local dev, SPA routing, huge ecosystem |
| Routing | React Router (client) | `/`, `/unit/:id`, `/lesson/:id`, `/test/:unitId`, `/progress`, `/settings` |
| Styling | Tailwind CSS + CSS variables for theming | Utility speed + clean adult design tokens |
| State | Zustand (UI/session) + TanStack Query (server data) | No Redux boilerplate; cache/invalidation for API |
| Math rendering | KaTeX | Fast, local, no CDN dependency at runtime |
| Charts/plots | Recharts + custom SVG for number-line/graph interactives | Adult-clean charts; custom SVG where drag is needed |
| Backend | Node + Fastify (or Express) — single `server/` process | Owns DB + OpenRouter key; serves API only (Vite serves UI in dev) |
| Database | SQLite (`better-sqlite3`), file `data/app.db` | Zero-install, single-file backup, perfect for local learning |
| Migrations/seed | SQL migrations + `seed/` JSON → idempotent seeder | Re-runnable; content updates without wiping progress |
| i18n | `react-i18next` for UI chrome + paired `{en,es}` fields for content | See §5 |
| AI | OpenRouter API (`https://openrouter.ai/api/v1/chat/completions`), key server-side | Model-flexible; default `openai/gpt-4o-mini` class, configurable |
| Tests | Vitest + Playwright (smoke) | Scoring engine and diagnostic mapping unit-tested; one E2E per loop |

**Run model:** `npm run dev` starts Vite (5173) + API (8787, proxied at `/api`). Production-local: `npm run build && npm start` — API serves the built SPA too. No internet required except for AI calls.

---

## 3. Information Architecture & Presentation

### Routes / Screens
```
/                Dashboard: continue-where-you-left-off, unit map, overall mastery ring
/unit/:unitId    Unit overview: lessons with status (locked/available/done/mastered), unit test card
/lesson/:id      Lesson player (3-pane on wide screens, stacked on narrow)
/test/:unitId    Unit test runner → results/diagnosis screen
/progress        Skill mastery chart, attempt history, review queue
/settings        Language, AI model, API-key status, reset/export progress
```

### Lesson Player layout (the heart of the app)
```
┌─────────────────────────────────────────────┬──────────────┐
│ ← Unit 2 · Lesson 2.3        EN|ES  ⚙       │  AI Tutor    │
│ ─────────────────────────────────────────── │  (sidebar,   │
│  [Teach]  [Interact]  [Quiz]   ← step tabs  │   collaps-   │
│                                             │   ible)      │
│  Content blocks (text, KaTeX, callouts,     │              │
│  worked examples)                           │  Context:    │
│                                             │  "Lesson 2.3"│
│  ── or the interactive canvas ──            │  [Ask…]      │
│  ── or the quiz runner ──                   │              │
│                                             │              │
│  [Back]              [Check / Continue →]   │              │
└─────────────────────────────────────────────┴──────────────┘
```
- Three steps are **gated in order** on first pass (Teach → Interact → Quiz); after completion all steps are free navigation.
- Progress bar per lesson; unit map shows the same state at a glance.
- AI sidebar is present on lesson, test-review, and progress pages; it always knows the current route's content (see §8).

### Design language (adult, iteration 9)
- Palette: warm off-white `#FAF9F7` background, ink `#1A1D21` text, single accent `#0F766E` (teal-700) + amber `#D97706` for warnings/review. No gradients-as-decoration, no rounded-blob kid styling.
- Type: Inter (UI) + Source Serif for long reading passages; KaTeX for math. Base 17px reading size.
- Cards with 1px borders and small radius (8px), dense data tables for progress, real charts — "professional tool you happen to learn from," not a game for children. Playfulness lives inside the interactives, not the chrome.
- Full keyboard support, focus-visible states, `prefers-reduced-motion`, contrast ≥ WCAG AA. Spanish strings are first-class (no truncated buttons — layout tested in ES, the longer language).

---

## 4. Content Model (lessons are data)

Every text-bearing field is a localized pair. A lesson is one DB row + one JSON document:

```ts
type LText = { en: string; es: string };

interface LessonContent {
  id: string;            // "2.3"
  unitId: string;        // "equations"
  slug: string;
  title: LText;
  objectives: LText[];           // "You will be able to…"
  estimatedMinutes: number;
  skills: string[];              // skill tags this lesson teaches, e.g. ["isolate-variable"]
  teachBlocks: Block[];          // rendered in order
  interactive: InteractiveConfig;
  quiz: Question[];              // 5 questions
}

type Block =
  | { kind: "prose";   body: LText }                                  // markdown-lite + $KaTeX$
  | { kind: "example"; title: LText; steps: LText[]; answer: LText }  // worked example, reveal-step
  | { kind: "callout"; tone: "idea"|"warn"|"real"; body: LText }      // key idea / common trap / real-world
  | { kind: "figure";  figure: "numberline"|"graph"|"balance"|"table"; data: unknown; caption: LText };
```

**Question model (shared by quizzes, tests, and review):**
```ts
interface Question {
  id: string;
  skill: string;                    // exactly one primary skill tag → drives diagnosis
  prompt: LText;                    // may contain $KaTeX$
  type: "mc" | "numeric" | "expression" | "drag-order";
  choices?: LText[];                // for mc
  answer: string | string[];        // canonical; numeric tolerance in `tolerance?`
  tolerance?: number;
  explanation: LText;               // shown after answering — the teaching moment
  difficulty: 1 | 2 | 3;
}
```

Content lives in `seed/lessons/*.json` in the repo (version-controlled, reviewable), seeded into SQLite. The DB is the runtime source; the JSON is the authoring source.

---

## 5. Bilingual System (EN/ES)

- **UI chrome** (buttons, nav, labels): i18next dictionaries `src/i18n/en.json`, `es.json`. Every key must exist in both — a CI check fails the build on a missing key.
- **Content**: `{en, es}` pairs everywhere (§4), rendered via a `t(LText)` helper reading the current locale. No content string is ever a bare string.
- **Math** is language-neutral (KaTeX); numbers use locale formatting (`1,234.5` vs `1.234,5`) via `Intl.NumberFormat`.
- **Toggle**: header `EN | ES` switch → instant re-render, same scroll position, same step, same in-progress quiz answers. Locale persists per user in DB (`users.locale`) + localStorage mirror.
- **AI** answers in the current UI locale unless the learner writes in the other language (system prompt instructs: match the learner's language).
- Authoring rule: a lesson cannot be marked `published` until both languages are complete (seeder validates and refuses partial lessons in prod mode).

---

## 6. Interactive Engines (6 engines, 24 configurations)

No bespoke code per lesson. Each engine is one React component driven by config; adult, real-world framing throughout.

| Engine | Mechanic | Used by (examples) | What it teaches |
|---|---|---|---|
| **Balance Lab** | Drag weights/terms onto a balance; both sides must stay equal | Solving 1- & 2-step equations | Equality is preserved by doing the same thing to both sides |
| **Number-Line Pilot** | Place/drag points, hop by steps, shade intervals | Integers, inequalities, absolute value | Order, distance, direction on the line |
| **Graph Sandbox** | Drag a line/point; slope & intercept sliders update live equation | Slope, graphing, systems (two lines) | How `m`, `b`, and solutions look |
| **Tile Builder** | Algebra tiles: combine, zero-pair, factor rectangles | Expressions, distributive property, factoring | What terms and factors physically are |
| **Budget Balancer** | Allocate a monthly budget; sliders must satisfy constraints | Variables, inequalities, word problems | Translating real constraints into math |
| **Function Machine** | Feed inputs, watch the machine transform them; guess the rule | Functions, sequences | Input→output mapping, pattern-finding |

Rules for every interactive: (1) a stated goal ("Get x alone", "Make both sides balance at $1,850"), (2) free-play sandbox mode after the goal is met, (3) a "check" that gives specific feedback, not just right/wrong, (4) completion = goal met once (not a score), which unlocks the quiz. All engines are config-driven: `{ engine, goal, initialState, constraints, successCheck, hints: LText[] }`.

---

## 7. Assessment: Quizzes, Tests, and the Diagnostic Loop

### Lesson quiz (formative)
- 5 questions drawn from the lesson's question bank (bank ≥ 8, sampled), all skill-tagged to that lesson.
- Instant per-question feedback with `explanation`; score shown at end. **Pass = ≥ 80%.** Fail → "Review the teach section" + retake with fresh sample. Quiz attempts stored; best score kept, attempts counted.

### Unit test (summative)
- One per unit, 12–15 questions sampled across the unit's lessons, weighted to lesson skill tags, difficulty ramp 1→3.
- No per-question feedback during the test (it is a test); full review after submission.
- **Scoring & diagnosis (the required feature):**
  1. Overall % and per-skill breakdown computed from skill tags.
  2. Any skill < 70% on the test → its source lesson(s) flagged.
  3. Result screen: score, per-lesson mastery bars, and a **"Your review plan"** list — each item: lesson name, what you missed (skill in plain words, EN/ES), [Review this lesson →] button that jumps straight to that lesson's Teach step.
  4. Flagged lessons enter the **Review Queue** on the dashboard/progress page until the learner re-passes that lesson's quiz (≥80%), which clears the flag; re-taking the unit test is offered but optional.
- Mastery states per lesson: `not-started → in-progress → quiz-passed`; per skill: rolling accuracy across all attempts, shown on `/progress` as a bar chart.

### Data captured per attempt
`attempts(id, user_id, ref_type[quiz|test], ref_id, score_pct, passed, answers_json, started_at, finished_at)` + `answers(id, attempt_id, question_id, skill, correct, response)` so diagnosis is recomputable and explainable.

---

## 8. AI Tutor Sidebar (OpenRouter)

- **Placement:** right sidebar (collapsible, ~340px) on lesson/test-review/progress pages; on narrow screens it becomes a bottom sheet / overlay toggle.
- **Key handling:** `OPENROUTER_API_KEY` lives only in server `.env` (never shipped to the browser). Settings page shows key status (set / not set) and lets the user pick a model; the key itself is entered via a local setup step (`.env` or a settings form that writes server-side), never rendered back.
- **Page-context ("reads what's on the page"):** the frontend sends with each message a context snapshot built from route state:
  ```ts
  { route, lessonId, unitId, step, visibleBlockIds: string[],
    lessonTitle, objectives, currentInteractiveState?, currentQuestion?, lastAnswer? }
  ```
  The server composes a system prompt: tutor persona (Socratic, adult tone, never just gives quiz/test answers — hints and worked *analogous* examples instead), the current lesson's teach content (server loads it from DB by id, so context is authoritative, not scraped), and the learner's locale. On a test in progress the tutor is restricted to concept help; on test *review* it may explain missed questions fully.
- **API:** `POST /api/tutor/chat` (server → OpenRouter, streaming via SSE when available, JSON fallback). Conversation history kept client-side per lesson + persisted to `tutor_messages` so it survives reload.
- **Failure states handled explicitly:** no key configured → sidebar shows setup instructions, app otherwise fully usable; OpenRouter error/timeout → inline retry, never a dead sidebar.
- **Guardrails:** refuses to complete a graded test for the learner; cost sanity = default small model, max-tokens set, model configurable in settings.

---

## 9. Database Schema (SQLite)

```sql
users(id, display_name, locale['en'|'es'], created_at)
units(id, slug, title_en, title_es, order_index, summary_en, summary_es)
lessons(id, unit_id, slug, order_index, content_json, status['draft'|'published'])
questions(id, lesson_id, unit_id, skill, difficulty, payload_json)  -- payload = Question minus id
progress(user_id, lesson_id, step, status, quiz_best_pct, updated_at, PRIMARY KEY(user_id, lesson_id))
attempts(id, user_id, ref_type, ref_id, score_pct, passed, answers_json, started_at, finished_at)
answers(id, attempt_id, question_id, skill, correct, response)
review_flags(user_id, lesson_id, skill, source_attempt_id, created_at, cleared_at)
tutor_messages(id, user_id, lesson_id, role, content, created_at)
settings(key, value)  -- ai_model, etc.
```

Seed flow: `seed/units.json` + `seed/lessons/*.json` + question banks → `npm run seed` (idempotent upsert by slug; progress untouched). Migrations are numbered SQL files applied on server start.

---

## 10. Curriculum — Algebra I (6 units, 24 lessons)

Every lesson lists its engine + quiz; every unit ends with its test. Adult contexts in italics.

### Unit 1 — Foundations: Numbers & Expressions
| # | Lesson | Interactive | Real-world frame |
|---|---|---|---|
| 1.1 | Integers & the number line | Number-Line Pilot | *Temperatures, elevation, account balances* |
| 1.2 | Order of operations | Tile Builder (simplify mode) | *Splitting a dinner bill correctly* |
| 1.3 | Variables & expressions | Function Machine | *A phone plan: base fee + per-GB* |
| 1.4 | Combining like terms & distributive property | Tile Builder | *Bundling items, scaling a recipe* |
Test 1: Foundations Check (12 Q)

### Unit 2 — Solving Linear Equations
| # | Lesson | Interactive |
|---|---|---|
| 2.1 | One-step equations | Balance Lab |
| 2.2 | Two-step equations | Balance Lab |
| 2.3 | Multi-step & variables on both sides | Balance Lab (advanced) |
| 2.4 | Equations from word problems | Budget Balancer (translate mode) |
Test 2: Equations Exam (14 Q)

### Unit 3 — Inequalities
| # | Lesson | Interactive |
|---|---|---|
| 3.1 | Graphing inequalities | Number-Line Pilot (intervals) |
| 3.2 | Solving inequalities (incl. the sign flip) | Number-Line Pilot + Balance hybrid |
| 3.3 | Compound inequalities | Number-Line Pilot (double intervals) |
| 3.4 | Inequality word problems | Budget Balancer |
Test 3: Inequalities Exam (12 Q)

### Unit 4 — Graphing & Linear Functions
| # | Lesson | Interactive |
|---|---|---|
| 4.1 | The coordinate plane & plotting | Graph Sandbox |
| 4.2 | Slope | Graph Sandbox (slope mode) |
| 4.3 | Slope-intercept form y = mx + b | Graph Sandbox |
| 4.4 | Writing equations from data | Graph Sandbox + table figure (*cost vs. hours*) |
Test 4: Linear Functions Exam (14 Q)

### Unit 5 — Systems of Equations
| # | Lesson | Interactive |
|---|---|---|
| 5.1 | Solving by graphing (where lines meet) | Graph Sandbox (two lines) |
| 5.2 | Substitution | Balance Lab (expression swap) |
| 5.3 | Elimination | Balance Lab (combine equations) |
| 5.4 | Systems word problems | Budget Balancer (*two phone plans — which is cheaper?*) |
Test 5: Systems Exam (14 Q)

### Unit 6 — Exponents & Factoring Intro
| # | Lesson | Interactive |
|---|---|---|
| 6.1 | Exponent rules | Function Machine (growth mode, *savings compounding*) |
| 6.2 | Polynomials: add/subtract/multiply | Tile Builder |
| 6.3 | Factoring out the GCF | Tile Builder (factor mode) |
| 6.4 | Factoring simple trinomials | Tile Builder (rectangle mode) |
Test 6: Exponents & Factoring Exam (14 Q) → **Course completion state + full-course review plan**

**Totals:** 24 lessons × (teach blocks + 1 interactive config + ≥8-question bank) in **both languages**, 6 tests. This content volume is the project's largest cost (iteration 10) — see phasing: build all engines first, author Units 1–2 fully, then continue unit-by-unit.

---

## 11. Build Phases, Risks, Open Decisions

### Phases (each ends runnable)
- **Phase 0 — Skeleton:** Vite+React+TS, Tailwind, router, Fastify API + SQLite + migrations, seed with 1 dummy unit. `npm run dev` works.
- **Phase 1 — Learning loop:** Lesson player (block renderer + KaTeX), progress tracking, quiz engine + scoring. Unit 1 content (EN first, ES paired).
- **Phase 2 — Interactives:** Number-Line Pilot, Balance Lab, Tile Builder (Units 1–2 engines), step gating.
- **Phase 3 — Tests & diagnosis:** Unit test runner, skill breakdown, review flags + queue, `/progress`.
- **Phase 4 — Remaining engines & content:** Graph Sandbox, Budget Balancer, Function Machine; Units 3–6 content EN+ES.
- **Phase 5 — AI sidebar:** `/api/tutor/chat`, context snapshot, settings/model picker, failure states.
- **Phase 6 — Hardening:** ES layout pass, a11y, Playwright smoke (full loop EN + ES), backup/export progress.

### Risks & mitigations
| Risk | Mitigation |
|---|---|
| Content volume (24 lessons × 2 languages) dwarfs the code | Content-as-data + seeder validation; author unit-by-unit; engines built once |
| Interactive scope creep | Fixed 6 engines, config-only per lesson; new mechanic = new phase, not a patch |
| API key leak / misuse | Server-only key, `.env` gitignored, tutor refuses graded-test answers |
| ES strings overflow UI | ES-first layout checks, flexible containers, build fails on missing i18n keys |
| Single-user assumption baked in too deep | `user_id` on every progress table from day one |

### Open decisions (defaults chosen; say the word to change any)
1. Single local user, no login — revisit only if a second learner appears.
2. Default AI model: a small/cheap OpenRouter model, changeable in Settings.
3. Pass marks: quiz 80%, skill-review threshold 70% (both constants in one config file).

---

## 12. Next Step

Delivered. Run `npm run dev` (or `npm run build && npm start`) and open the app; verify with `npm run build`, `npm test`, and `npm run lint`.
