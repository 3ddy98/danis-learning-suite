# Reference Pattern: Question-Pool Module (FCC Amateur Radio)

Use these exact files as the blueprint when building a new specialized/exam-pool module.

## File Map

| Layer | Reference Files | Role |
| :--- | :--- | :--- |
| Lightweight meta & lazy loaders | `src/data/radio/meta.ts` | Startup-only pool/subelement metadata (`RADIO_META`, `errata`, `guideMinutes`, per-group counts/figures), `O(1)` Maps, and dynamic chunk loaders (`loadRadioPool` with `{ with: { type: 'json' } }`, `loadRadioGuide`) |
| Full pool data (tests & lazy runner) | `src/data/radio/index.ts`, `src/data/radio/pools/*.json` | Synchronous `RADIO_POOLS` hydrated for Node tests; individual JSON chunks loaded on demand at runtime |
| Study guides | `src/data/radio/guides/types.ts`, `tech-*.ts`, `gen-*.ts`, `extra-*.ts`, `index.ts` | Bilingual EN/ES structured guides split into 6 lazy chunks (`sections`, `tables`, `mnemonics`, `diagramWalkthroughs`, `group` mapping) |
| Static figures | `public/radio-figures/*.png` | Official schematics/diagrams served statically from `/radio-figures/<name>.png` |
| Pure domain logic | `src/radioLogic.ts` | 1-per-group exam assembly, subelement/group drill builders, score & `perSubelement` breakdown (zero eager JSON imports!) |
| Module adapter | `src/modules/radioAdapter.ts`, `src/modules/registry.ts` | Implements `ModuleAdapter` using ONLY `meta.ts` — powers Dashboard, Catalog, Progress, Review, and Tutor automatically |
| Topic overview | `src/pages/RadioTopicView.tsx` | Lazy-loaded overview consuming lightweight `RadioPoolMeta` (zero JSON/guide imports) |
| Study guide reader | `src/pages/RadioLearnView.tsx` | Lazy-loaded guide reader (`loadRadioGuide`), carded overview + themed step-numeral `h2` headings, `if (!loaded)` progress guard, and `setTutorCtx` |
| Exam / drill / study runner | `src/pages/RadioExamPage.tsx` | Lazy-loaded 4-mode runner (`loadRadioPool`): live exam with `step: 'test'` guardrail, instant feedback drills, searchable study pool |
| Styles | `src/styles/radio.css` | Token-based cards/tables, themed guide headings, `min-width: 0` mobile overflow guard, dark-mode schematic inversion filter |
| Catalog, routing & highlights | `src/data/catalog.ts`, `src/App.tsx`, `src/pages/TopicPage.tsx`, `src/components/SelectionAsk.tsx` | Category/topic registration, `React.lazy()` routes, Highlight-to-Ask CSS selectors |
| Bamboo Canes hook | `server/bamboo.mjs` | Awards `+10` study guide credit on `POST /api/progress` and `+40`/`+75` on quiz/exam passes via `POST /api/attempts` |
| Automated tests | `tests/radio.test.mjs`, `tests/modules.test.mjs` | Pool counts, figure files on disk, 1-per-group distribution, study guide coverage, and 1:1 `meta.ts` ↔ full pool/guide parity |

## Persistence & Bamboo Canes Contract (Zero New DB Tables Required)

All progress, diagnosis flags, and **Bamboo Canes** persist through the existing `/api/progress` and `/api/attempts` endpoints:

1. **Reading a study guide or passing a section drill** (`POST /api/progress`):
   - `lessonId`: `radio:<subId>` (e.g., `radio:T1`)
   - `topicId`: `radio-technician`
   - `unitId`: `<subId>`
   - `step`: `'teach'` (study guide) or `'quiz'` (drill)
   - `status`: `'complete'` when `score >= passPct`, else `'in-progress'` (monotonic on server — `'complete'` is never demoted!)
   - `quizBest`: integer percentage `0..100`
   - Server awards `+10` Bamboo Canes (`lesson:<lessonId>`, idempotent via `UNIQUE(user_id, award_key)`). For a new non-4-step prefix (e.g., `faa:`), extend the single-step check in `server/bamboo.mjs` (`awardProgressBamboo`).
2. **Submitting a drill or full practice exam** (`POST /api/attempts`):
   - Drill: `refType: 'quiz'`, `refId: 'radio:<subId>'` → awards `+40` on first pass (`+10` bonus at 100%, `+15` repeat pass, `+10` effort if not passed).
   - Full exam: `refType: 'test'`, `refId: 'radio-exam:<poolId>'`, `perLesson: [{ lessonId: 'radio:<subId>', skill: '<subId>', correct, total, pct }]` → awards `+75` on first pass (`+15` bonus at 100%, `+25` repeat pass, `+15` effort if not passed), and transactionally flags sections `< 70%` in `review_flags` (cleared when later passed).
3. **AI Tutor threads & notes:**
   - Studying guide `T6` sets `subject: 'Amateur Radio Licensing'`, `lessonId: 'radio:T6'`, `step: 'teach'`.
   - Taking a live Technician exam sets `lessonId: 'radio-exam:technician'`, `step: 'test'` (triggers Exam Mode lock to `Coach`).
