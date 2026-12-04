---
name: add-catalog-module
description: >-
  Use when adding a new subject category, track, or lesson-based study module
  to Dani's Learning Suite catalog (src/data/topics.ts, CatalogPage, TopicPage,
  Dashboard, ProgressPage, and catalog tests).
---

# Add a Catalog Category or Lesson-Based Module

Dani's Learning Suite is driven by a single typed registry in `src/data/topics.ts`. Any subject structured as **Topics → Units → Lessons** inherits the full Learn → Examples → Play → Quiz loop, unit tests, review flags, streaks, mastery, subscriptions, and AI tutor automatically once registered.

> If the new subject is an **exam pool / certification bank** with custom study or exam flows instead of standard 4-step lessons, use [`../add-exam-pool-module/SKILL.md`](../add-exam-pool-module/SKILL.md) after registering its category here.

## Architecture Decisions First

1. **Reuse an existing category vs. add a new `CatalogCategory`:**
   - Adding topics inside an existing category only requires adding/populating `Topic` entries in `TOPICS` (`src/data/topics.ts`).
   - Adding a brand-new subject domain (e.g., `'python'`, `'faa-pilot'`, `'spanish'`, `'cloud'`) means extending `CatalogCategory` and `CATEGORIES` in `src/data/topics.ts` and wiring the UI touchpoints in [`references/catalog-touchpoints.md`](./references/catalog-touchpoints.md).
2. **Keep IDs permanent:** Topic IDs (`topic.id`), unit IDs (`unit.id`), and lesson IDs (`lesson.id`) are persisted in `subscriptions`, `progress`, `attempts`, `review_flags`, `tutor_messages`, and `tutor_notes`. Never rename shipped IDs.
3. **Namespace lesson and unit IDs across new categories:** Existing SAT Math uses `u0`–`u21` and `0.1`–`21.4`. For any new category, prefix IDs cleanly (e.g., `py-u1`, `py-1.1`) so `allLessons()`, `findUnit()`, and `findLesson()` stay globally unique.

## Step-by-Step Procedure

1. **Create the module data directory** under `src/data/<module-slug>/`:
   - Export `Unit[]` (one file per unit, e.g., `u1.ts`, aggregated in `index.ts`) using bilingual `L(en, es)` strings from `src/types.ts`.
   - Follow [`../author-lessons-and-labs/SKILL.md`](../author-lessons-and-labs/SKILL.md) and `docs/AUTHORING.md` for every lesson, worked example, lab config, quiz, and optional practice generator.
2. **Register the category & topics in `src/data/topics.ts`:**
   - If adding a new domain: extend `CatalogCategory` and `TopicTrack`, then append a `CategoryInfo` object to `CATEGORIES`.
   - Append `Topic` object(s) to `TOPICS` with `status: 'available'` (or `'coming-soon'` with `units: []` for roadmap placeholders), bilingual `title`, `description`, `sat` metadata (`track`, `step`, `domain`, `weight`, `skills`), and `units`.
   - Check `unitNumber(tp, unit)` in `src/data/topics.ts` — it falls back to 1-based index for any non-`u<N>` unit ID automatically.
3. **Wire catalog, dashboard, and progress touchpoints:**
   - Walk through every checklist item in [`references/catalog-touchpoints.md`](./references/catalog-touchpoints.md) — especially `src/pages/CatalogPage.tsx` (`Filter`, `counts`, `matches()`, `FILTERS`, `CATEGORIES.map`, and the grouped view) and `src/pages/TopicPage.tsx` (`step` count / copy).
   - Prefer **category-agnostic rendering** when updating `CatalogPage.tsx` (e.g., iterate `CATEGORIES` dynamically rather than hardcoding another `if (cat.id === ...)` branch).
4. **Integrate the AI Tutor:**
   - Follow [`../extend-ai-tutor/SKILL.md`](../extend-ai-tutor/SKILL.md) to ensure `tutorLocationLabel()`, `resolveThreadTarget()`, and `tutorStarterChips()` display clean titles and domain-relevant prompts (never raw IDs).
5. **Attach optional history / context notes & practice generators:**
   - For math-style lessons, add `HISTORY[lesson.id]` entries in `src/data/history.ts` (note: `LessonPage.tsx` gracefully hides the history sidebar when `HISTORY[lesson.id]` is absent for non-math subjects, but check `tests/content.test.mjs` for any SAT-scoped assertions).
   - Merge any new seeded practice generators into `PRACTICE` in `src/data/practice.ts`.
6. **Update and add automated contract tests:**
   - Update category assertions in `tests/content.test.mjs` (and `tests/radio.test.mjs` if it asserts the exact `CATEGORIES` list).
   - Add a dedicated `tests/<module-slug>.test.mjs` suite verifying lesson uniqueness, bilingual completeness, lab winnability, and route helpers.

## Validation Gate

Run the full verification gate from [`../verify-and-ship/SKILL.md`](../verify-and-ship/SKILL.md):

```bash
npm run build && npm run lint && npm test
```

Then spot-check `#/catalog`, `#/topic/<new-topic-id>`, subscribing/unsubscribing on `#/`, and opening the AI Tutor sidebar in EN and ES across light and dark themes.
