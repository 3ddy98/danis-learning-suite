---
name: author-lessons-and-labs
description: >-
  Use when authoring or extending bilingual lessons, worked examples, animated
  LearnVisuals, interactive labs, 5-question quizzes, seeded practice generators,
  history notes, or adding a brand-new InteractiveKind lab engine.
---

# Author Lessons, Quizzes & Interactive Labs

Every lesson-based module in Dani's Learning Suite runs through the shared **Learn → Examples → Play → Quiz** shell (`src/pages/LessonPage.tsx`). Content is strongly typed data (`src/types.ts`) guarded by automated tests.

> **Source of truth — read before authoring:**
> - [`docs/AUTHORING.md`](../../docs/AUTHORING.md) — full schemas, `Scene` contracts, all 8 interactive engine `params`, and quiz/generator rules.
> - [`src/data/AGENTS.md`](../../src/data/AGENTS.md) — non-negotiable typography, `mathify()`, bilingual parity, and 4000-char tutor cap rules.

## Workflow for Authoring or Extending a Lesson

1. **Copy a clean reference unit:**
   - Use `src/data/sat/part2/u7.ts`–`u12.ts` or `src/data/sat/sat-math/` as your structural template, and import helpers from `src/data/sat/part2/kit.ts` (`quiz()`, `L`) and `src/data/sat/practiceKit.ts` (`int`, `nonZero`, `n`, `term`, `make`, `undo`).
2. **Build all 4 lesson pillars with exact invariants:**
   - **Learn:** Exactly 3 bilingual paragraphs (`teach[0..2]`), 2–3 animated inline `LearnVisualItem` entries (`after: 0 | 1 | 2`), 3–4 `keyPoints`, 1 concrete numeric `watchOut`, 1 short `callout` (≤ 22 words), and a valid `figure` (`{ scene, caption }`) for math lessons. Keep combined EN/ES visible text **≤ 4000 characters**.
   - **Examples:** 3 worked `Example` items (canonical, variation, edge case/transfer), 2–5 steps each, pure-math `start`/`math`/`check.math`, character-exact `focus`, `sym` only on `both`/`eliminate`, and **2 targeted `alts` per step** so prediction chips never fall back to unauthored moves.
   - **Play (`interactive`):** Choose from the 8 engines (`numberline`, `balance`, `graph`, `tiles`, `budget`, `machine`, `steps`, `translate`) with fresh numbers (not Example 1), a concrete `goal`, and a first-step `hint`. If no existing engine fits your new domain (e.g., code trace, circuit builder, grammar highlighter), see [`references/lab-engine-quickstart.md`](./references/lab-engine-quickstart.md).
   - **Quiz:** Exactly 5 questions via `quiz(lessonId, skill, items)` ramping difficulty `1, 2, 3, 3, 3`, 4 distinct choices (3 only for exhaustive 3-way classifications), misconception-mapped distractors, **never 3 decimal places** in numeric answers, and exact EN ↔ ES numeral parity.
3. **Wire supporting records:**
   - **History / context note:** Add a unique bilingual `HISTORY[lesson.id]` entry in `src/data/sat/history.ts` (required for math-track lessons; optional for non-math modules, where `LessonPage.tsx` hides the sidebar cleanly when omitted).
   - **Endless practice generator:** For numeric/parseable skills, add a seeded `(rand?: Rand) => Question` generator and register it in `PRACTICE` (`src/data/sat/practice.ts`).
4. **Verify with automated suites:**
   - Run targeted checks while iterating:
     ```bash
     node --test tests/authoring.test.mjs tests/content.test.mjs tests/assessment.test.mjs tests/mathify.test.mjs
     ```
   - For SAT Math / lab changes, also run `tests/graph-lab.test.mjs`, `tests/line-machine.test.mjs`, `tests/tiles-bar.test.mjs`, and `tests/verify-sat-math.test.mjs` (400-seed generator checks).
   - Always finish with `npm run build && npm run lint && npm test`.

## High-Frequency Traps to Avoid

- **ASCII minus or hyphen ranges:** Always use Unicode minus `−` (U+2212) before numbers and en-dash `–` for ranges (`30°–60°–90°`), never raw TeX (`\frac`, `$x$`, bare `^`) or thousands commas (`1,000`).
- **Words inside parenthesized math:** Writing `(+ab y −ab)` causes `mathify()` to swallow Spanish `y` into TeX. Keep prose words outside parentheses.
- **Running arithmetic chains:** Never write `3 + 5 = 8 × 2 = 16` in prose; `proseArithmetic()` checks every `=` independently. Split into `3 + 5 = 8, then 8 × 2 = 16`.
- **Three-decimal numeric answers:** `parseNumber()` interprets `8.000` / `8,000` as thousands (`tests/assessment.test.mjs` fails globally on 3-decimal answers). Use 2 decimals or exact fractions.
