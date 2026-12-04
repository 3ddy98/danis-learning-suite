<p align="center">
  <img src="docs/assets/hero.png" alt="Dani's Learning Suite — the panda mascot waving beside the words Learn it. Play it. Own it." width="100%">
</p>

<h1 align="center">Dani's Learning Suite</h1>

<p align="center">
  <strong>Learn it. Play it. Own it.</strong><br>
  A bilingual, local-first study suite for <strong>Digital SAT Math</strong> and <strong>FCC Amateur Radio</strong> — with an AI tutor that can see the page you are on.
</p>

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white">
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-3178c6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white">
  <img alt="Node 26" src="https://img.shields.io/badge/Node-26-5fa04e?style=flat-square&logo=node.js&logoColor=white">
  <img alt="SQLite" src="https://img.shields.io/badge/SQLite-local--first-003b57?style=flat-square&logo=sqlite&logoColor=white">
  <img alt="English and Spanish" src="https://img.shields.io/badge/language-EN%20%2F%20ES-b45309?style=flat-square">
  <img alt="Panda approved" src="https://img.shields.io/badge/panda-approved-146356?style=flat-square">
</p>

> Most study apps ask you to watch. This one asks you to move: predict the next algebra step, drag a balance until it levels, tune a radio band, then prove it in a quiz.

---

## What it is

Dani's Learning Suite is a self-paced learning app that runs on your machine. It pairs short bilingual lessons with hands-on labs, worked examples, quizzes and spaced review — then wraps the whole thing in a small Node + SQLite backend so every learner gets their own progress, attempts and tutor history.

- **87 Digital SAT Math lessons** across 21 units and 5 courses, from linear equations to geometry and trigonometry.
- **1,431 official FCC Amateur Radio questions** across Technician, General and Amateur Extra, with 30 bilingual study guides and real exam simulation.
- **An AI tutor** that reads the current lesson, streams its answer, offers Coach / Explain / Quiz styles, and can be asked about a highlighted excerpt.
- **English and Spanish everywhere** — one switch flips the interface and the content without touching progress.

<p align="center">
  <img src="docs/assets/screenshot-landing.png" alt="The landing page: a welcoming panda, the lesson promise, and a no-account practice exercise." width="100%">
</p>

## The learning loop

Every SAT Math lesson follows the same rhythm — no passive videos, no mystery steps.

1. **Learn** — a short explanation in plain language, two or three animated visuals, key points and a common-mistake callout.
2. **Examples** — three worked examples. Before each move is revealed, you predict it from real alternatives; a wrong choice explains *why* it is wrong.
3. **Play** — one of eight interactive engines: balance lab, number line, graph lab, algebra tiles, function machine, bar model, expression lab or phrase builder. The game refuses a wrong move with a reason and unlocks the quiz when solved.
4. **Quiz** — five skill-tagged questions, shuffled choices, instant feedback and an 80% pass mark. Missed questions can be retried, and some skills open endless generated practice.

Around the loop:

- **Unit tests** score 12 questions spread across the unit, break the result down by lesson, and build a personal review plan for anything below 70%.
- **Mastery & streaks** mark a lesson *passed* at 80% and *mastered* after two successful recalls on separate days.
- **Daily review** brings lessons back at 1, 3, 7 and 14-day intervals, so the work sticks.
- **Multi-learner accounts** keep progress, attempts, review flags, subscriptions and tutor threads isolated per person.

## Two tracks, one app

### Digital SAT Math

| Course | Units | Lessons | Focus |
|---|---:|---:|---|
| Algebra I · Part 1: Equations & Lines | 6 | 25 | Expressions, linear equations and inequalities, graphing, systems |
| Algebra I · Part 2: Functions & Quadratics | 6 | 26 | Functions, absolute value, exponents, exponentials, factoring, parabolas |
| Advanced Math: Polynomials, Rationals & Nonlinear Systems | 3 | 12 | Higher-degree polynomials, rational and radical equations, nonlinear systems |
| Problem-Solving & Data Analysis | 3 | 12 | Ratios, percentages, distributions, scatterplots, probability, inference |
| Geometry & Trigonometry | 3 | 12 | Angles, similar triangles, right-triangle trig, circles, area and volume |
| **Total** | **21** | **87** | **261 worked examples · 435 quiz questions · 8 game engines** |

### FCC Amateur Radio Licensing

| License | Element | Question pool | Exam | Passing score |
|---|---|---:|---:|---:|
| Technician | 2 | 409 | 35 | 26 |
| General | 3 | 423 | 35 | 26 |
| Amateur Extra | 4 | 599 | 50 | 37 |
| **Total** | | **1,431** | | |

Each license includes the official NCVEC question pool, one-question-per-group exam simulation, subelement drills, group drills, searchable study mode, 14 schematic figures and 10 bilingual study guides — one for every subelement.

## The AI tutor

The tutor is a study partner, not an answer machine.

- **Page-aware context** — it receives the lesson, unit, step, objective, visible text, current question and lab state.
- **Streaming replies** — answers appear as they are written, and can be stopped mid-stream.
- **Coach / Explain / Quiz modes** — Socratic hints, a structured walkthrough, or one check-for-understanding question at a time.
- **Highlight to ask** — select prose in a lesson or radio guide and a floating “Ask tutor” pill appears.
- **Pinned notes & recent threads** — save an explanation as a personal cheat sheet and jump back into any lesson conversation.
- **Exam guardrail** — during a graded test the tutor is locked to conceptual hints; it refuses to reveal or eliminate answer choices.
- **Markdown + MathJax** — tables, lists and LaTeX render properly in the chat.
- **Server-side key only** — `OPENROUTER_API_KEY` never reaches the browser. Without a key, the rest of the app still works.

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
| Content | Typed TypeScript curriculum registry, checked by tests |

```
src/
  components/     UI, tutor, interactive labs, panda mascot
  data/           lessons, examples, quizzes, radio pools and study guides
  pages/          route views: landing, dashboard, lesson, test, radio, progress, settings
  styles/         design tokens and feature CSS
server/index.mjs  API + production static server
tests/            node:test suites and API smoke test
docs/             authoring rules, build plans, artwork
```

The app is driven by one registry, [`src/data/topics.ts`](src/data/topics.ts). Dashboard, catalog, routing, progress, quizzes, tests, diagnosis and the tutor all read from it, so a new subject is mostly data plus one registry entry.

## Authoring content

The curriculum is data, not hard-coded pages. The rules are strict on purpose:

- [`docs/AUTHORING.md`](docs/AUTHORING.md) — schemas, engine contracts and copy-paste templates.
- [`src/data/AGENTS.md`](src/data/AGENTS.md) — the non-negotiables for lessons, examples, games and quizzes.
- `tests/authoring.test.mjs` and the `verify-*.test.mjs` suites enforce bilingual numeral parity, Unicode minus signs, valid game targets, quiz shape and generated-practice seeds.

To add a subject: create a data file exporting `Unit[]`, attach it to a topic in `src/data/topics.ts`, and run the gate:

```bash
npm run build && npm run lint && npm test
```

## Data & privacy

- Everything stays local by default: accounts, progress, attempts, notes and tutor history live in `data/app.db` (or your own PostgreSQL instance), which is gitignored along with `.env` and local snapshots.
- Passwords are salted and hashed with `scrypt`; sessions are random bearer tokens.
- The AI tutor only contacts OpenRouter when you send a message, and the API key stays on the server.
- **Before exposing this to the public internet**, put it behind HTTPS, add login/tutor rate limits and session expiry, restrict CORS, and persist the database volume. The current setup is tuned for a trusted local machine.

## Meet the panda

<img align="right" width="160" src="docs/assets/panda-read.png" alt="The panda mascot reading a book">

The panda is the app's original mascot, drawn as an inline SVG in [`src/components/Mascot.tsx`](src/components/Mascot.tsx). It has four poses — wave, read, cheer and a logo-friendly head — and its colours come from the same design tokens as the rest of the UI, so it works in light and dark themes.

It blinks, waves and hops; all motion is disabled under `prefers-reduced-motion`. You will meet it on the landing page, in the logo and favicon, in the empty dashboard, and when a new learner finishes their first hands-on exercise.

The artwork in this README lives in [`docs/assets/`](docs/assets): `hero.svg`, `panda.svg`, `panda-read.svg` and the rendered PNGs.

## Credits

- **NCVEC** — official FCC amateur radio question pools.
- **What Works Clearinghouse** — *Teaching Strategies for Improving Algebra Knowledge*, the pedagogy behind the worked examples and labs ([summary PDF](Resources/wwc_algebra_summary_072115.pdf)).
- **MathJax**, **React**, **Vite**, **better-react-mathjax** and **react-markdown** — the open-source foundations.
- **OpenRouter** — optional AI tutor transport.

## License

No open-source license has been added yet. Until one is, the code and curriculum are all rights reserved. If you would like to reuse the project, please open an issue first.

---

<p align="center">
  <sub>Built for Dani — and for anyone who learns best by doing.</sub>
</p>
