# Reference Pattern: Question-Pool Module (FCC Amateur Radio)

Use these exact files as the blueprint when building a new specialized/exam-pool module.

## File Map

| Layer | Reference Files | Role |
| :--- | :--- | :--- |
| Pool data & types | `src/data/radio/index.ts`, `src/data/radio/pools/*.json` | Typed pools, normalized bilingual section labels, `radioSubKey()`, `radioFigureSrc()`, `findRadioPool()`, `findRadioSub()` |
| Study guides | `src/data/radio/guides/types.ts`, `tech-*.ts`, `gen-*.ts`, `extra-*.ts`, `index.ts` | Bilingual EN/ES structured guides (`sections`, `tables`, `mnemonics`, `diagramWalkthroughs`, `group` mapping) |
| Static figures | `public/radio-figures/*.png` | Official schematics/diagrams served statically from `/radio-figures/<name>.png` |
| Pure domain logic | `src/radioLogic.ts` | 1-per-group exam assembly, subelement/group drill builders, score & `perLesson` breakdown, `radioTopicSummary()` |
| Topic overview | `src/pages/RadioTopicView.tsx` | Subscribed overview: pass progress, Start Practice Exam CTA, subelement table with Study Guide / Drill / Pool actions |
| Study guide reader | `src/pages/RadioLearnView.tsx` | Bilingual prose + tables + schematics + inline "Drill this section" jump + `setTutorCtx` with guide text |
| Exam / drill / study runner | `src/pages/RadioExamPage.tsx` | 4 modes (`exam`, `drill`, `group`, `study`): live exam with `step: 'test'` guardrail, instant feedback in drill/group, searchable pool in study |
| Styles | `src/styles/radio.css` | Token-based cards/tables, `min-width: 0` mobile overflow guard, dark-mode schematic inversion filter |
| Catalog & Tutor wiring | `src/data/topics.ts`, `src/App.tsx`, `src/pages/TopicPage.tsx`, `src/pages/CatalogPage.tsx`, `src/pages/Dashboard.tsx`, `src/pages/ProgressPage.tsx`, `src/pages/ReviewPage.tsx`, `src/tutorLogic.ts`, `src/components/SelectionAsk.tsx` | Full platform integration |
| Automated tests | `tests/radio.test.mjs` | Pool counts, figure existence on disk, 1-per-group exam distribution, bilingual study guide coverage, catalog integration |

## Persistence Contract (Zero New DB Tables Required)

All progress persists through the existing `/api/progress` and `/api/attempts` endpoints:

1. **Passing a subelement/section drill** (`POST /api/progress`):
   - `lessonId`: `radio:<subId>` (e.g., `radio:T1`)
   - `topicId`: `radio-technician`
   - `unitId`: `technician`
   - `step`: `'quiz'` (or `'teach'` when reading a study guide)
   - `status`: `'passed'` when `score >= passPct`, else `'in-progress'`
   - `quizBest`: integer percentage `0..100`
2. **Submitting a full practice exam** (`POST /api/attempts`):
   - `refType`: `'test'`
   - `refId`: `radio-exam:<poolId>`
   - `score`: integer percentage `0..100`
   - `passed`: boolean (`correct >= pool.passing_score`)
   - `perLesson`: array of `{ lessonId: 'radio:<subId>', skill: '<subId>', correct, total, pct }`
   - The server automatically inserts `review_flags` for any section with `pct < 70` and clears flags when a learner later passes that section's drill!
3. **AI Tutor threads & notes:**
   - Studying guide `T6` sets `lessonId: 'radio:T6'`, `step: 'teach'`.
   - Taking a live Technician exam sets `lessonId: 'radio-exam:technician'`, `step: 'test'` (triggers Exam Mode lock to `Coach`).
