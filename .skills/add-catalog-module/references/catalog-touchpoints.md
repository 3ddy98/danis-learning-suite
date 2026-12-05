# Catalog Extension Touchpoints

Thanks to `src/data/catalog.ts` and the `ModuleAdapter` registry (`src/modules/registry.ts`), most shell pages pick up new categories and lesson-based topics automatically. Walk through this short checklist to verify every integration point:

## 1. Required Files for Any New Lesson-Based Module

| File | What to update |
| :--- | :--- |
| `src/data/<module>/` | Unit files (`Unit[]`), `meta.ts` (`UnitMeta[]` + dynamic `load*Units` chunk loader). |
| `src/data/catalog.ts` | Extend `CatalogCategory` / `TopicTrack` (if new domain), append to `CATEGORIES`, append `CatalogTopic` (`module: 'lesson'`) to `CATALOG_TOPICS`, and register in `TOPIC_LOADERS`. |
| `src/data/topics.ts` | Register `SYNC_UNITS[topicId]` so synchronous Node authoring/parity tests cover the module. |
| `tests/<module>.test.mjs` | Module-specific content/lab/loader assertions. |

## 2. Pages That Update Automatically (No Edits Needed)

- **`Dashboard.tsx`** — reads `CATALOG_TOPICS`, calls `summarizeTopic()`, `resolveFlagItem()`, `isReviewableItem()`, and `formatCategoryNames(lang)`.
- **`CatalogPage.tsx`** — builds category cards, filter chips, counts, search haystacks, sub-track filters (`cat.tracks`), and grouped category sections dynamically from `CATEGORIES` + `ModuleAdapter`.
- **`ProgressPage.tsx`** — uses single-pass `lessonResults(attempts)` + `hasTopicActivity()`, `topicMasteryGroups()`, `resolveAttemptLabel()`, and displays the 6-category **Bamboo Canes** breakdown automatically.
- **`TopicPage.tsx`**, **`LessonPage.tsx`**, **`TestPage.tsx`**, **`ReviewPage.tsx`** — use `catalog.ts` (`O(1)` Maps + lazy `loadLesson`/`loadUnit`/`loadLessonsByIds`), compute step counts dynamically per category, and award **Bamboo Canes** + trigger the floating earn toast automatically via `api.saveProgress` / `api.attempt`.
- **`tutorLogic.ts`** — delegates context headers, thread routes, and domain chips to `src/modules/registry.ts`.
- **`tests/modules.test.mjs`** — automatically enforces 1:1 parity between `unitMeta` in `catalog.ts` and hydrated `SYNC_UNITS` in `topics.ts`.

## 3. Optional Hooks

- **Practice generators:** Merge new `(rand?: Rand) => Question` generators into `PRACTICE` (`src/data/sat/practice.ts` or a shared registry imported by `src/components/Assessment.tsx`).
- **History / context sidebar notes:** Math-track lessons require `HISTORY[lesson.id]` in `src/data/sat/history.ts`; non-math tracks omit it cleanly (`LessonPage.tsx` hides the history sidebar automatically, and `tests/content.test.mjs` scopes `HISTORY` checks to `track === 'math'`).
- **Custom module archetype:** If your module is NOT lesson-based, implement a new `ModuleAdapter` in `src/modules/<module>Adapter.ts` and register it in `MODULES` (`src/modules/registry.ts`).
