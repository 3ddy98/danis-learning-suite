---
name: add-catalog-module
description: >-
  Use when adding a new subject category, track, or lesson-based study module
  to Dani's Learning Suite catalog (src/data/catalog.ts, src/data/topics.ts,
  src/modules/, and catalog/module tests).
---

# Add a Catalog Category or Lesson-Based Module

Dani's Learning Suite splits **lightweight catalog metadata & lazy loaders** (`src/data/catalog.ts`) from **full curriculum content** (`src/data/<module>/`), and routes all UI shell pages (`Dashboard`, `CatalogPage`, `TopicPage`, `ProgressPage`, `ReviewPage`, `Tutor`) through the centralized **`ModuleAdapter` registry** (`src/modules/registry.ts`).

Any subject structured as **Topics → Units → Lessons** uses the built-in `lessonAdapter` (`module: 'lesson'`) — **zero edits to `Dashboard`, `CatalogPage`, `ProgressPage`, or `tutorLogic` are needed**, and learners automatically earn **Bamboo Canes** for Learn (`+10`), Examples (`+15`), Play & Explore (`+20`), Quizzes (`+40` / `+50` perfect), Unit Tests (`+75` / `+90` perfect), and Daily Reviews (`+25`)!

> If the new subject is an **exam pool / certification bank** with custom study or exam UX instead of 4-step lessons, use [`../add-exam-pool-module/SKILL.md`](../add-exam-pool-module/SKILL.md).

## Architecture Rules

1. **Keep the startup bundle small:** Never import heavy lesson bodies into `src/data/catalog.ts`. Put lightweight `UnitMeta[]` in `src/data/<module>/meta.ts` and register a dynamic `() => import(...)` loader in `TOPIC_LOADERS` inside `src/data/catalog.ts`.
2. **Keep IDs permanent and namespaced:** Topic IDs, unit IDs, and lesson IDs are stored in `subscriptions`, `progress`, `attempts`, `review_flags`, `tutor_messages`, and `tutor_notes`. Prefix new modules cleanly (e.g., `py-u1`, `py-1.1`) so `LESSON_BY_ID` stays globally unique.

## Step-by-Step Procedure

1. **Create the module folder** at `src/data/<module-slug>/`:
   - Add unit files (`u1.ts`, …) exporting `Unit[]` with bilingual `L(en, es)` text (see [`../author-lessons-and-labs/SKILL.md`](../author-lessons-and-labs/SKILL.md)).
   - Add `src/data/<module-slug>/meta.ts` exporting lightweight `UnitMeta[]` + a cached dynamic `load<Module>TopicUnits(topicId)` loader.
2. **Register in `src/data/catalog.ts`:**
   - Extend `CatalogCategory` and `TopicTrack` if introducing a new domain, then append a `CategoryInfo` entry to `CATEGORIES` (include `tracks` if the category has sub-tracks).
   - Append `CatalogTopic` entries to `CATALOG_TOPICS` with `module: 'lesson'`, `meta: { track, step, domain, weight, skills }`, and `unitMeta`.
   - Register the lazy loader in `TOPIC_LOADERS[topicId]`.
3. **Wire synchronous hydration for Node tests in `src/data/topics.ts`:**
   - Add the topic's `Unit[]` to `SYNC_UNITS` in `src/data/topics.ts` so `tests/authoring.test.mjs`, `tests/content.test.mjs`, and `tests/modules.test.mjs` automatically verify 1:1 parity between `unitMeta` and full `units`.
4. **Verify touchpoints & tests:**
   - Review [`references/catalog-touchpoints.md`](./references/catalog-touchpoints.md) for optional history notes, practice generators, and custom tutor chips.
   - Add `tests/<module-slug>.test.mjs` and run:
     ```bash
     npm run build && npm run lint && npm test
     ```
   - Confirm `dist/assets/index-*.js` stayed small (~250 KB) and your new module emitted its own lazy chunk!
