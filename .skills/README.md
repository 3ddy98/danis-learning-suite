# Dani's Learning Suite — Agent Skills (`.skills/`)

This repository is a **general-purpose, bilingual learning-suite framework**. The platform provides accounts, subscriptions, routing, the Learn → Examples → Play → Quiz loop, eight interactive lab engines, assessments, spaced review, dark/light theming, SQLite/PostgreSQL persistence, and a page-aware AI tutor. Subjects plug in as **catalog modules**.

The two bundled subjects — **Digital SAT Math** (lesson-based curriculum) and **FCC Amateur Radio** (question-pool + study-guide licensing exam) — are working reference implementations, not product boundaries.

## Available Skills

| Skill | Use when… | Entry file |
| :--- | :--- | :--- |
| **`add-catalog-module`** | Adding a new **Catalog Category** or **Lesson-Based Topic Module** (any subject that fits Units → Lessons → Learn/Examples/Play/Quiz). | [`add-catalog-module/SKILL.md`](./add-catalog-module/SKILL.md) |
| **`add-exam-pool-module`** | Building a **Specialized / Question-Pool & Study-Guide Module** (licensing exams, certifications, flashcards, custom practice UX reusing platform accounts/progress/tutor). | [`add-exam-pool-module/SKILL.md`](./add-exam-pool-module/SKILL.md) |
| **`author-lessons-and-labs`** | Writing or extending bilingual Lessons, Worked Examples, Animated Visuals, Quizzes, Seeded Practice Generators, or adding a new interactive lab engine. | [`author-lessons-and-labs/SKILL.md`](./author-lessons-and-labs/SKILL.md) |
| **`extend-ai-tutor`** | Wiring a new module or feature into the AI Tutor (context headers, starter chips, Exam Mode guardrails, Highlight-to-Ask, Notes & Threads). | [`extend-ai-tutor/SKILL.md`](./extend-ai-tutor/SKILL.md) |
| **`build-platform-feature`** | Adding core framework features: routes/pages, bilingual UI, Light/Dark tokens, or dual SQLite/PostgreSQL API endpoints. | [`build-platform-feature/SKILL.md`](./build-platform-feature/SKILL.md) |
| **`verify-and-ship`** | Running the build, lint, unit, SQLite + PostgreSQL smoke tests, isolated browser verification, and safe local deployment. | [`verify-and-ship/SKILL.md`](./verify-and-ship/SKILL.md) |

## How Agents Discover These Skills

- **Antigravity:** Automatically discovered via [`.agents/skills.json`](../.agents/skills.json), which registers `.skills` as a workspace skill root.
- **Other AI coding agents (Claude Code, Codex, Cursor, Gemini CLI):** Read `.skills/README.md` first, then load the specific `.skills/<name>/SKILL.md` (and its `references/` files only when needed).
- **Curriculum authoring contracts:** Keep [`docs/AUTHORING.md`](../docs/AUTHORING.md) and [`src/data/AGENTS.md`](../src/data/AGENTS.md) as the single source of truth for lesson/example/mathify invariants — the skills reference them rather than duplicating them.
