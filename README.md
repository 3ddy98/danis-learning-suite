<p align="center">
  <img src="docs/assets/hero.png" alt="Dani's Learning Suite — the panda mascot waving beside the words Learn it. Play it. Own it." width="100%">
</p>

<h1 align="center">Dani's Learning Suite</h1>

<p align="center">
  <strong>Learn it. Play it. Own it.</strong><br>
  A general-purpose, bilingual learning-suite framework for building your own study modules.
</p>

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178c6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white">
  <img alt="Node 26" src="https://img.shields.io/badge/Node-26-5fa04e?style=flat-square&logo=node.js&logoColor=white">
  <img alt="SQLite and PostgreSQL" src="https://img.shields.io/badge/data-SQLite%20%2F%20Postgres-003b57?style=flat-square&logo=sqlite&logoColor=white">
  <img alt="English and Spanish" src="https://img.shields.io/badge/language-EN%20%2F%20ES-b45309?style=flat-square">
  <img alt="Content as data" src="https://img.shields.io/badge/content-as%20data-146356?style=flat-square">
  <img alt="Panda approved" src="https://img.shields.io/badge/panda-approved-146356?style=flat-square">
</p>

> The hard part of a study app is not the subject. It is the loop: explain, predict, play, prove, remember, repeat. Dani's Learning Suite builds that loop once, then lets you plug in any curriculum as data.
>
> It ships with two complete seed modules — **Digital SAT Math** and **FCC Amateur Radio** — as working reference implementations, not as the product boundary.

---

## What it is

Dani's Learning Suite is a **curriculum-agnostic learning environment**. You describe a subject as topics, units and lessons; the framework supplies the pages, routing, interactive labs, worked examples, quizzes, unit tests, mastery tracking, spaced review, multi-learner accounts and a page-aware AI tutor.

It runs on your machine, keeps learner records local, works in English and Spanish, and can switch from SQLite to PostgreSQL without changing the content or the UI.

### The framework provides

- **A typed content registry** — topics, units, lessons, examples, figures, games and quizzes are data, not bespoke pages.
- **A four-step learning loop** — Learn → Examples → Play → Quiz, with prediction chips, instant feedback and an 80% pass mark.
- **Eight reusable lab engines** — number line, balance, graph, algebra tiles, function machine, bar model, expression lab and phrase builder, each with its own contract and automated checks.
- **Assessment and diagnosis** — lesson quizzes, unit tests, per-lesson breakdowns, review flags and generated practice for eligible skills.
- **Continual learning** — mastery, day streaks and spaced review at 1, 3, 7 and 14-day intervals.
- **Multi-learner support** — salted `scrypt` passwords, bearer sessions and per-learner progress, attempts, review queues, notes and tutor threads.
- **A page-aware AI tutor** — streaming replies, Coach / Explain / Quiz modes, highlight-to-ask, pinned notes, recent threads and an exam guardrail.
- **Bilingual by construction** — English and Spanish for both interface and content, with progress shared across languages.
- **Flexible persistence** — zero-config SQLite by default; PostgreSQL when `DATABASE_URL` is set.
- **An authoring gate** — tests enforce lesson shape, bilingual numeral parity, valid game targets, quiz quality, generated-practice seeds and route contracts.

### What ships as seed content

- **Digital SAT Math** — 87 lessons across 21 units and 5 courses, with 261 worked examples, 435 quiz questions and a complete interactive lab for every lesson.
- **FCC Amateur Radio** — 1,431 official NCVEC questions across Technician, General and Amateur Extra, with 30 bilingual study guides, 14 schematic figures, exam simulation, subelement drills and group drills.

Neither subject is hard-wired into the shell. The seed modules are included so the suite is useful on day one and so new module authors have working examples to copy. They can be replaced, extended or left in place while you add your own material.

The two modules deliberately have different shapes: one is a lesson-based math curriculum, the other is a question-pool licensing exam. Together they show how the same learner, progress, review and tutor layers can carry very different study experiences.

<p align="center">
  <img src="docs/assets/screenshot-landing.png" alt="The bundled seed catalog running inside the learning suite: a welcoming panda, a lesson promise and a no-account practice exercise." width="100%">
</p>

## The learning loop

For lesson-based modules, every topic follows the same rhythm — no passive videos, no mystery steps.

1. **Learn** — a short explanation in plain language, two or three animated visuals, key points and a common-mistake callout.
2. **Examples** — three worked examples. Before each move is revealed, you predict it from real alternatives; a wrong choice explains *why* it is wrong.
3. **Play** — one of eight interactive engines. The lab refuses a wrong move with a reason and unlocks the quiz when solved.
4. **Quiz** — five skill-tagged questions, shuffled choices, instant feedback and an 80% pass mark. Missed questions can be retried, and some skills open endless generated practice.

Around the loop:

- **Unit tests** score 12 questions spread across the unit, break the result down by lesson, and build a personal review plan for anything below 70%.
- **Mastery & streaks** mark a lesson *passed* at 80% and *mastered* after two successful recalls on separate days.
- **Daily review** brings lessons back at 1, 3, 7 and 14-day intervals, so the work sticks.
- **Subscriptions** let a learner keep a personal catalog instead of seeing every available module at once.

Question-pool modules reuse the learner, progress, review and tutor layers but bring their own study and exam flow. That is the point of the framework: the learning infrastructure stays, the subject experience can change.

## Framework anatomy

| Layer | Responsibility |
|---|---|
| Content registry | Declares topics, units, lessons, examples, figures, games, quizzes and practice generators as typed data |
| Learning loop | The shared Learn → Examples → Play → Quiz shell, with completion gates and feedback |
| Lab engines | Eight configurable interaction engines with per-engine logic and test contracts |
| Assessment | Quizzes, unit tests, diagnosis, review flags and study-plan generation |
| Continuous learning | Mastery rules, streak calculation and the 1/3/7/14-day review scheduler |
| Learner system | Accounts, sessions, subscriptions and per-learner data isolation |
| AI tutor | Page context, streaming, teaching modes, notes, threads and exam guardrails |
| Presentation | Bilingual UI, design tokens, dark mode, responsive layouts and the panda mascot |
| Persistence | SQLite by default; PostgreSQL through the same async data adapter |
| Authoring gate | `node:test` suites that keep content and framework contracts honest |

```
src/
  components/     framework UI, tutor, eight lab engines, panda mascot
  data/           THE CONTENT LAYER — seed modules live here; add yours alongside them
  pages/          framework routes: catalog, lesson, test, exam, review, progress, settings
  styles/         design tokens and feature CSS
server/
  index.mjs       API + production static server
  db.mjs          async SQLite / PostgreSQL adapter
tests/            framework, content and API contract suites
docs/             authoring rules, build plans, artwork
```

The app is driven by one registry, [`src/data/topics.ts`](src/data/topics.ts). Dashboard, catalog, routing, subscriptions, progress, quizzes, tests, diagnosis and the tutor all read from it.

## Build your own study module

1. **Model the subject.** Create `Topic` and `Unit[]` data with bilingual `{ en, es }` text. A lesson carries its explanation, visuals, key points, three worked examples, a figure, an interactive configuration and a five-question quiz.
2. **Pick interactions.** Choose from the eight engine contracts in [`docs/AUTHORING.md`](docs/AUTHORING.md) — or add a new engine beside them.
3. **Attach it to the registry.** Add the topic in [`src/data/topics.ts`](src/data/topics.ts). The catalog, dashboard, routing, progress and review layers pick it up from there.
4. **Run the gate.** `npm run build && npm run lint && npm test` checks TypeScript, content rules, game targets, bilingual parity and the API.
5. **Add a specialized module if needed.** Lesson-based subjects mostly fit the data schema. A different experience — like an exam pool — can add its own pages and API surface while reusing accounts, progress, review and the tutor.

Authoring references:

- [`.skills/README.md`](.skills/README.md) — modular AI agent skills for building new catalog modules, question-pool exams, interactive labs, AI tutor hooks, and full-stack features.
- [`docs/AUTHORING.md`](docs/AUTHORING.md) — schemas, engine contracts and copy-paste templates.
- [`src/data/AGENTS.md`](src/data/AGENTS.md) — the non-negotiables for lessons, examples, games and quizzes.
- `tests/authoring.test.mjs` and the `verify-*.test.mjs` suites — executable examples of the content contract.

## Included seed modules

### Digital SAT Math

| Course | Units | Lessons | Focus |
|---|---:|---:|---|
| Algebra I · Part 1: Equations & Lines | 6 | 25 | Expressions, linear equations and inequalities, graphing, systems |
| Algebra I · Part 2: Functions & Quadratics | 6 | 26 | Functions, absolute value, exponents, exponentials, factoring, parabolas |
| Advanced Math: Polynomials, Rationals & Nonlinear Systems | 3 | 12 | Higher-degree polynomials, rational and radical equations, nonlinear systems |
| Problem-Solving & Data Analysis | 3 | 12 | Ratios, percentages, distributions, scatterplots, probability, inference |
| Geometry & Trigonometry | 3 | 12 | Angles, similar triangles, right-triangle trig, circles, area and volume |
| **Total** | **21** | **87** | **261 worked examples · 435 quiz questions** |

### FCC Amateur Radio Licensing

| License | Element | Question pool | Exam | Passing score |
|---|---|---:|---:|---:|
| Technician | 2 | 409 | 35 | 26 |
| General | 3 | 423 | 35 | 26 |
| Amateur Extra | 4 | 599 | 50 | 37 |
| **Total** | | **1,431** | | |

Each license includes the official NCVEC question pool, one-question-per-group exam simulation, subelement drills, group drills, searchable study mode, schematic figures and 10 bilingual study guides — one for every subelement.

## The AI tutor

The tutor is part of the framework, so every module gets it.

- **Page-aware context** — it receives the lesson, unit, step, objective, visible text, current question and lab state.
- **Streaming replies** — answers appear as they are written, and can be stopped mid-stream.
- **Coach / Explain / Quiz modes** — Socratic hints, a structured walkthrough, or one check-for-understanding question at a time.
- **Highlight to ask** — select prose in any lesson or study guide and a floating “Ask tutor” pill appears.
- **Pinned notes & recent threads** — save an explanation as a personal cheat sheet and jump back into any conversation.
- **Exam guardrail** — during a graded test the tutor is locked to conceptual hints; it refuses to reveal or eliminate answer choices.
- **Markdown + MathJax** — tables, lists and LaTeX render properly in the chat.
- **Server-side key only** — `OPENROUTER_API_KEY` never reaches the browser. Without a key, the rest of the suite still works.

## Quick start

Requires **Node 26+** and npm.

```bash
git clone https://github.com/3ddy98/danis-learning-suite.git
cd danis-learning-suite
npm install

cp .env.example .env   # optional: add OPENROUTER_API_KEY for the tutor
npm run dev            # UI http://localhost:5173 · API http://localhost:8787
```

The API creates `data/app.db` on first run. That directory is gitignored because it holds real learner records.

**Production-local** — one Node server serves the built UI and the API:

```bash
npm run build
npm start              # http://localhost:8787
```

**Optional PostgreSQL** — SQLite is the zero-config default, but the API can run on PostgreSQL. A Podman compose file is included:

```bash
podman volume create dls-pgdata
podman compose up -d
# set DATABASE_URL in .env, e.g.
# postgresql://dls:dls_local_dev@127.0.0.1:5432/danis_learning_suite
npm run db:migrate     # copy data/app.db into PostgreSQL (idempotent)
```

Restart the API after changing `DATABASE_URL`. The async adapter lives in [`server/db.mjs`](server/db.mjs); leave `DATABASE_URL` empty to keep using `data/app.db`.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite UI + API server with hot reload |
| `npm run build` | Type-check with `tsc -b` and build the production bundle |
| `npm start` | Serve `dist/` and the API from the Node server |
| `npm test` | Unit tests + an API smoke test on a temporary database |
| `npm run lint` | Oxlint the whole source tree |

## Architecture

| Layer | Choice |
|---|---|
| Frontend | React 19 + TypeScript, Vite, hash routing, CSS design tokens |
| Math | MathJax 3 `tex-svg`, bundled locally — no CDN at runtime |
| API | Plain Node `http` server: auth, progress, attempts, review, tutor proxy, static SPA |
| Database | SQLite by default through Node's built-in `node:sqlite` (`data/app.db`); PostgreSQL via the async adapter when `DATABASE_URL` is set |
| Auth | Salted `scrypt` password hashes, bearer sessions, per-learner row isolation |
| Tutor | OpenRouter chat completions, SSE streaming, key held only on the server |
| Content | Typed TypeScript registry; seed modules are replaceable and extendable |

## Data & privacy

- Everything stays local by default: accounts, progress, attempts, notes and tutor history live in `data/app.db` (or your own PostgreSQL instance), which is gitignored along with `.env` and local snapshots.
- Passwords are salted and hashed with `scrypt`; sessions are random bearer tokens.
- The AI tutor only contacts OpenRouter when you send a message, and the API key stays on the server.
- **Before exposing this to the public internet**, put it behind HTTPS, add login/tutor rate limits and session expiry, restrict CORS, and persist the database volume. The current setup is tuned for a trusted local machine.

## Meet the panda

<img align="right" width="160" src="docs/assets/panda-read.png" alt="The panda mascot reading a book">

The panda is the suite's original mascot, drawn as an inline SVG in [`src/components/Mascot.tsx`](src/components/Mascot.tsx). It has four poses — wave, read, cheer and a logo-friendly head — and its colours come from the same design tokens as the rest of the UI, so it works in light and dark themes.

It blinks, waves and hops; all motion is disabled under `prefers-reduced-motion`. You will meet it on the landing page, in the logo and favicon, in the empty dashboard, and when a new learner finishes their first hands-on exercise.

The artwork in this README lives in [`docs/assets/`](docs/assets): `hero.svg`, `panda.svg`, `panda-read.svg` and the rendered PNGs.

## Seed content credits

- **NCVEC** — official FCC amateur radio question pools.
- **What Works Clearinghouse** — *Teaching Strategies for Improving Algebra Knowledge*, the pedagogy behind the worked examples and labs ([summary PDF](Resources/wwc_algebra_summary_072115.pdf)).
- **MathJax**, **React**, **Vite**, **better-react-mathjax** and **react-markdown** — the open-source foundations.
- **OpenRouter** — optional AI tutor transport.

## License

No open-source license has been added yet. Until one is, the code and seed content are all rights reserved. If you would like to reuse the project or build a module on it, please open an issue first.

---

<p align="center">
  <sub>Built for Dani — and for anyone who learns best by doing.</sub>
</p>
