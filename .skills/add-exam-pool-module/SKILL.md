---
name: add-exam-pool-module
description: >-
  Use when building a specialized catalog module that does not fit the 4-step
  math lesson loop — such as licensing exams, certification question banks,
  study guides, schematic walkthroughs, or custom drill/exam simulators — using
  the FCC Amateur Radio module as the reference pattern.
---

# Build a Specialized / Question-Pool Module

Not every subject fits `Learn → Examples → Play → Quiz`. Licensing exams, certification banks, and flashcard/drill subjects can bring their own study and exam views while reusing the framework's **accounts, subscriptions, progress, attempts, review flags, dark mode, and AI Tutor**.

The bundled **FCC Amateur Radio** module is the live reference implementation. Read [`references/pool-architecture.md`](./references/pool-architecture.md) for its exact file map and key conventions.

## What You Reuse vs. What You Add

- **Reuse without schema changes:**
  - `subscriptions` (`topic_id`) — learners subscribe/unsubscribe via Catalog and Topic views.
  - `progress` (`lesson_id`, `topic_id`, `unit_id`, `step`, `status`, `quiz_best`, `interactive_done`) — namespace `lesson_id` with `<prefix>:<subId>` (e.g., `faa:AIR1`, `aws:IAM`).
  - `attempts` (`ref_type`, `ref_id`, `score`, `passed`, `answers_json`) — pass per-section breakdown in `answers_json` to trigger automatic weak-area diagnosis (`< 70%` flags rows in `review_flags`, and passing a drill clears them).
  - `bamboo_ledger` (Bamboo Canes profile score) — `POST /api/progress` and `POST /api/attempts` automatically award Bamboo Canes and trigger the topbar counter + earn toast. **Important:** check `server/bamboo.mjs` (`awardProgressBamboo`) when introducing a new single-step study-guide prefix (currently `lessonId.startsWith('radio:')`) so reading your study guide awards `+10` lesson credit without granting 4-step explanation/minigame points.
  - `tutor_messages` & `tutor_notes` — keyed by the same `<prefix>:<subId>` `lessonId`.
- **Add for your module:**
  - Data & types under `src/data/<module>/` (question pool JSONs/TS + bilingual study guides).
  - Pure, React-free domain logic in `src/<module>Logic.ts` (exam assembly, grading, progress summaries — testable directly with `node --test`).
  - Module pages under `src/pages/` (`<Module>TopicView.tsx`, `<Module>LearnView.tsx`, `<Module>ExamPage.tsx`) and scoped CSS in `src/styles/<module>.css`.

## Step-by-Step Procedure

1. **Design your data & ID namespace (`src/data/<module>/`):**
   - Pick a short unique prefix (e.g., `faa:`, `aws:`) for all persisted keys:
     - Sub-topic / section key: `<prefix>:<sectionId>`
     - Full exam attempt `ref_id`: `<prefix>-exam:<poolId>`
     - Study pool thread key: `<prefix>:<poolId>:study`
   - Store static diagrams/figures under `public/<module>-figures/` and check dark-mode legibility (for black-on-white line schematics, apply CSS `filter: invert(1) hue-rotate(180deg)` under `:root[data-theme="dark"]` like `src/styles/radio.css`).
   - Author bilingual (`en` / `es`) study guides covering every tested group/objective so learners can study *before* drilling questions (never ship a bare question bank without study content).
2. **Build pure logic first (`src/<module>Logic.ts`):**
   - Zero React imports so `node --test tests/<module>.test.mjs` runs directly.
   - Implement seeded/shuffled exam assembly (e.g., 1 question per official syllabus group), per-section breakdown (`perLesson` array with `{ lessonId: '<prefix>:<sec>', skill, correct, total, pct }`), pass calculation, and `<module>TopicSummary(pool, progress, attempts)`.
3. **Implement a `ModuleAdapter` (`src/modules/<module>Adapter.ts`) & register in `src/modules/registry.ts`:**
   - Implement the `ModuleAdapter` interface (`src/modules/types.ts`) using ONLY lightweight metadata from `src/data/<module>/meta.ts` (zero heavy pool JSON imports!).
   - Register your new `ModuleKind` in `src/data/catalog.ts` and `MODULES` (`src/modules/registry.ts`). `Dashboard`, `CatalogPage`, `ProgressPage`, `ReviewPage`, and `tutorLogic` will automatically support your module with zero `if/else` page edits!
4. **Register catalog metadata in `src/data/catalog.ts` & routes in `src/App.tsx`:**
   - Append your `CategoryInfo` and `CatalogTopic` entries (`module: '<your-kind>'`, `unitMeta: []`) in `src/data/catalog.ts` and expose `load<Module>Pool` / `load<Module>Guide` dynamic chunk loaders in `src/data/<module>/meta.ts`.
   - In `src/App.tsx`, add `React.lazy()` page imports and hash route regex matches passing `{...props}` (`PageProps`) and `key={route}`.
   - In `src/pages/TopicPage.tsx`, dispatch early to your lazy `<Module>TopicView`.
5. **Integrate with the AI Tutor & Highlight-to-Ask:**
   - Follow [`../extend-ai-tutor/SKILL.md`](../extend-ai-tutor/SKILL.md):
     - Call `setTutorCtx({ subject, topicId, lessonId, step, visibleText, currentQuestion })` on every view.
     - Use `step: 'test'` during live graded exams so the server + UI **Exam Mode guardrail** locks the tutor to `Coach`.
     - Implement `resolveTutorLocation`, `resolveThreadTarget`, and `tutorChips` on your `ModuleAdapter` (never leak raw prefixed IDs).
     - Register your study-guide / question card CSS classes in `STUDY_SEL` (`src/components/SelectionAsk.tsx`).
6. **Ensure mobile, dark-mode, and progress-save polish:**
   - Guard initial study-guide `api.saveProgress` calls with `if (!loaded)` (see `RadioLearnView.tsx`) so page reloads never fire premature progress writes before state loads; the server also enforces monotonic `status` (`complete` is never demoted back to `in-progress`).
   - Style study-guide section headings cleanly with `--accent` and carded overview blocks (see `RadioLearnView.tsx` & `src/styles/radio.css`).
   - Guard all grid/flex containers holding tables or code blocks with `min-width: 0` and `grid-template-columns: minmax(0, 1fr)` to prevent horizontal overflow at `390px`.
   - Use CSS custom properties from `src/styles/tokens.css` exclusively (never hardcode light hex colors).
7. **Write dedicated tests (`tests/<module>.test.mjs`) & update `tests/modules.test.mjs`:**
   - Verify pool integrity (counts, unique question IDs, valid answer keys, every referenced figure file exists in `public/`).
   - Verify 1:1 parity between lightweight `src/data/<module>/meta.ts` and the full pool/guides, plus verify lazy loaders (`load<Module>Pool`, `load<Module>Guide`) using `{ with: { type: 'json' } }` for JSON dynamic imports (required by Node 26).
   - Verify exam assembly produces the exact official question distribution with zero duplicates and accurate per-section diagnosis.

## Validation Gate

Run `npm run build && npm run lint && npm test`, plus a browser check at desktop (`1440×900`) and mobile (`390×844`) in Light and Dark mode verifying study guides, figures, exam simulation, tutor Exam Mode lock, and progress persistence.
