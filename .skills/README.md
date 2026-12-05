# Dani's Learning Suite — Agent Skills (`.skills/`)

This repository is a **general-purpose, bilingual learning-suite framework**. The platform provides multi-learner accounts, subscriptions, lazy code-split routing, a centralized `ModuleAdapter` registry (`src/modules/`), the Learn → Examples → Play → Quiz loop, eight interactive lab engines, assessments, spaced review, **Bamboo Canes** profile scoring (`bamboo_ledger`), dark/light theming, dual SQLite/PostgreSQL persistence, and a page-aware streaming AI tutor. Subjects plug in as **catalog modules**.

The two bundled subjects — **Digital SAT Math** (`src/data/sat/`, lesson-based curriculum) and **FCC Amateur Radio** (`src/data/radio/`, question-pool + study-guide licensing exam) — are working reference implementations, not product boundaries.

## Core Architecture Map (Read First)

| Layer | Where it lives | Contract |
| :--- | :--- | :--- |
| Lightweight catalog & lazy loaders | `src/data/catalog.ts`, `src/data/<mod>/meta.ts` | Startup-only metadata (~250 KB initial JS) + dynamic `import()` chunk loaders (`loadTopicUnits`, `loadLesson`, `loadRadioPool`, `loadRadioGuide`) |
| Full synchronous registry (tests) | `src/data/topics.ts` | Hydrates `CATALOG_TOPICS` synchronously with `O(1)` `Map` lookups for Node tests; 1:1 parity enforced by `tests/modules.test.mjs` |
| Polymorphic module adapters | `src/modules/` (`types.ts`, `lessonAdapter.ts`, `radioAdapter.ts`, `registry.ts`) | Shell pages (`Dashboard`, `CatalogPage`, `ProgressPage`, `ReviewPage`, `Tutor`) call `ModuleAdapter` helpers instead of branching on module types |
| Profile scoring ("Bamboo Canes") | `src/bambooLogic.ts`, `server/bamboo.mjs`, `bamboo_ledger` | Idempotent per-completion point ledger (`lesson +10`, `explanation +15`, `minigame +20`, `review +25`, `quiz +40/+50`, `test +75/+90`), tiers, topbar chip, Dashboard card, and earn toast |
| Dual SQLite / PostgreSQL backend | `server/db.mjs`, `server/index.mjs` | Unified async adapter with FKs (`ON DELETE CASCADE`), mirrored indexes, `db.transaction()`, 30-day sessions, 512 KB body cap, and strict static SPA serving |

## Available Skills

| Skill | Use when… | Entry file |
| :--- | :--- | :--- |
| **`add-catalog-module`** | Adding a new **Catalog Category** or **Lesson-Based Topic Module** (any subject that fits Units → Lessons → Learn/Examples/Play/Quiz). | [`add-catalog-module/SKILL.md`](./add-catalog-module/SKILL.md) |
| **`add-exam-pool-module`** | Building a **Specialized / Question-Pool & Study-Guide Module** (licensing exams, certifications, flashcards, custom practice UX reusing platform accounts, progress, Bamboo Canes, and tutor). | [`add-exam-pool-module/SKILL.md`](./add-exam-pool-module/SKILL.md) |
| **`author-lessons-and-labs`** | Writing or extending bilingual Lessons, Worked Examples, Animated Visuals, Quizzes, Seeded Practice Generators, or adding a new interactive lab engine. | [`author-lessons-and-labs/SKILL.md`](./author-lessons-and-labs/SKILL.md) |
| **`extend-ai-tutor`** | Wiring a new module or feature into the AI Tutor (context headers, starter chips, Exam Mode guardrails, Highlight-to-Ask, Notes & Threads). | [`extend-ai-tutor/SKILL.md`](./extend-ai-tutor/SKILL.md) |
| **`build-platform-feature`** | Adding core framework features: routes/pages, Bamboo Canes scoring hooks, bilingual UI, Light/Dark tokens, or dual SQLite/PostgreSQL API endpoints. | [`build-platform-feature/SKILL.md`](./build-platform-feature/SKILL.md) |
| **`verify-and-ship`** | Running the build, bundle-size check, lint, unit, SQLite + PostgreSQL smoke tests, isolated browser verification, and safe local deployment. | [`verify-and-ship/SKILL.md`](./verify-and-ship/SKILL.md) |

## How Agents Discover These Skills

- **Antigravity:** Automatically discovered via [`.agents/skills.json`](../.agents/skills.json), which registers `.skills` as a workspace skill root.
- **Other AI coding agents (Claude Code, Codex, Cursor, Gemini CLI):** Read `.skills/README.md` first, then load the specific `.skills/<name>/SKILL.md` (and its `references/` files only when needed).
- **Curriculum authoring contracts:** Keep [`docs/AUTHORING.md`](../docs/AUTHORING.md) and [`src/data/AGENTS.md`](../src/data/AGENTS.md) as the single source of truth for lesson/example/mathify invariants — the skills reference them rather than duplicating them.
