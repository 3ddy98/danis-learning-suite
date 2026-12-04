# Dani's Learning Suite

Local bilingual (English/Spanish) learning SPA for general maths learners. First topic: **Algebra I**, in two courses: *Part 1 · Equations & Lines* (units 0–6, 25 lessons) and *Part 2 · Functions & Quadratics* (units 7–12, 26 lessons: functions, formulas and absolute value, exponents and exponential growth, factoring, parabolas and quadratic equations). Part 1 opens with lesson 0.1, *You Already Use Algebra Every Day*: five everyday scenarios (splitting bills, unit prices, scaling recipes, travel time, work & savings) reframed as translations into mathematical language, with a Phrase Builder game.
Every lesson: **Learn → Examples 1–3 (worked examples) → Play & Explore (minigame) → Quiz**. Worked examples follow one rule, *every operation is visible*: each move is named with an operation chip, the part it acts on is boxed, the change is written under both sides, cancelled terms are struck out, the whole ladder of lines stays on screen, a picture (balance, number line, tiles, area, plane, table, bar, flow) moves in step, and a check row puts the answer back. Before each move the learner can predict it from choices that include real wrong moves, each with its reason. Every unit ends with a **test**
that scores you and builds a personal **review plan** naming the exact lessons to revisit.
After a lesson is passed it comes back in a short **daily review** (spaced 1, 3, 7 and 14 days apart) so it is not forgotten.
An **AI tutor** opens from the "Ask tutor" button in the top bar: a panel beside the page on wide screens, a drawer on phones. It reads the page you are on and answers questions about it.
The mascot is an original panda (`src/components/Mascot.tsx`): landing page, logo, favicon and the new-learner greeting.

## Run it

```bash
npm install
cp .env.example .env   # add your OPENROUTER_API_KEY (optional — app works without it)
npm run dev            # UI http://localhost:5173 · API http://localhost:8787
```

Production-local (single server serves UI + API):

```bash
npm run build && npm start   # http://localhost:8787
```

## Accounts — multiple learners

- **Sign up / Log in** windows on the landing page (email + password, hashed server-side with scrypt).
- Each learner gets isolated progress, quiz/test attempts, review flags, and tutor history in SQLite (`data/app.db`).
- Switch learners by logging out and in as someone else. Settings lists the names of the learners on this device (never their emails, and only to someone logged in).

## Features

- **Bilingual EN/ES**: one toggle switches all UI and lesson content instantly; progress is shared across languages.
- **Reference figures**: every lesson has a figure drawn from data (`lesson.figure`, the same scene kinds as the examples) with a bilingual caption, in a reference panel that is open on Learn and one click away on the other steps.
- **Structured text**: each lesson is organized as 1 · Core idea, 2 · Going deeper, 3 · Worked example (numbered steps), and a Remember callout.
- **MathJax** (bundled locally from the `mathjax` npm package, tex-svg — no CDN) renders all math in lessons, quizzes, and interactives.
- **8 reusable game engines** configured per lesson (51 configurations, `src/components/interactive/`, contracts in [BUILD-PLAN.md](docs/BUILD-PLAN.md) section 6): Number Line, Balance Lab, Graph Lab, Tile Lab, Bar Model, Function Machine, Expression Lab and Phrase Builder. Every game logs the learner's moves as a worked solution on the same ladder as the examples, moves its picture with each move, refuses a wrong move with a one-line reason, and works by mouse, touch and keyboard. Completing the game unlocks the quiz.
- **Minigame pedagogy** follows the WWC practice guide *Teaching Strategies for Improving Algebra Knowledge* (`Resources/wwc_algebra_summary_072115.pdf`): (1) incomplete worked examples — predict the next step before it is revealed; (2) structure across representations — graphic, symbols, a numbers table, and a plain-language sentence stay on screen together, colour-linked, with precise language for every action ("subtract 5 from both sides", never "move the 5"); (3) a reflective prompt — "What are you trying to find?" — precedes manipulation. Concrete forms: hops and mirrored shading on the number line (dividing by a negative flips the line about 0), a balance that tips until both pans get the same move, slope as a staircase linked by colour to m and b, half-plane shading with test points, residual sticks for a line of best fit, algebra tiles with zero pairs and area rectangles for factoring and completing the square, tape diagrams with a limit line, and function machines that show every value passing through each box.
- **Lesson quizzes**: 5 skill-tagged questions in shuffled order with shuffled choices, up to two answered by typing, instant feedback with the explanation, pass = 80%. The result lists every missed question and offers "Retry missed questions" and, for some skills, endless generated practice (`src/data/practice.ts`).
- **Mastery, streak and daily review** (`src/learning.ts`): a lesson is *passed* at 80% and *mastered* once it has been recalled at 80% or more on two separate days. The dashboard shows the next lesson, a day streak and the reviews due; `#/review` runs a 6-question mixed session from the lessons that are due.
- **Unit tests**: 12 questions per unit; the questions are spread evenly over the unit's lessons; results show a per-lesson breakdown, every question with its explanation, flag every lesson below 70%, and generate a one-click review plan. Passing a flagged lesson's quiz clears its flag.
- **AI tutor sidebar**: sends the current topic/unit/lesson, step, visible lesson text, current question, last answer, and interactive state to a server-side OpenRouter proxy. The API key lives only in server `.env` (`OPENROUTER_API_KEY`, `OPENROUTER_MODEL`) and never reaches the browser. The tutor is Socratic and refuses to answer graded test questions directly. Without a key it shows an explicit setup message and the rest of the app keeps working.

## Extending to new topics

The framework is topic-agnostic. To add a subject:

1. Create a data file exporting `Unit[]` (lessons with bilingual `{en, es}` text, three worked examples, a figure, one game config, and 5 skill-tagged quiz questions per lesson) — mirror `src/data/part2/u7.ts`, and follow [AUTHORING.md](docs/AUTHORING.md). `tests/authoring.test.mjs` checks the rules.
   (Part 1's lesson text lives in `src/data/curriculum*.ts`; its examples, figures and game configs live in `src/data/part1/`, laid over the lessons by id in `topics.ts`.)
2. Add one entry to the registry in [topics.ts](/home/snakeope/Developer/DanisLearningSuite/src/data/topics.ts).

Dashboard, routing, progress tracking, quizzes, tests, diagnosis, charts, and the AI tutor all iterate over the registry — no other code changes needed. Geometry, Money Math, and Data Literacy are already registered as "coming soon" placeholders.

## Architecture

| Layer | Choice |
|---|---|
| Frontend | Vite + React + TypeScript SPA (hash routing), `src/`; design tokens in `src/styles/tokens.css` |
| Math | MathJax 3 tex-svg (local bundle) |
| API | Node `server/index.mjs` — auth, progress, attempts, review flags, tutor proxy |
| Database | SQLite via Node's built-in `node:sqlite`, file `data/app.db` (tables: users, sessions, progress, attempts, review_flags, tutor_messages, settings) |
| AI | OpenRouter chat completions, key server-side only |

Full design history: [PLAN.md](docs/PLAN.md) (10 planning iterations). The examples-and-games redesign and Part 2: [BUILD-PLAN.md](docs/BUILD-PLAN.md); how to write content: [AUTHORING.md](docs/AUTHORING.md).

## Verify

```bash
npm run build   # TypeScript + production build
npm test        # unit tests (tests/*.test.mjs) + API smoke test on a temporary database (never data/app.db)
npm run lint
```
