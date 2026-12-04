# Catalog Extension Touchpoints

Use this checklist whenever adding a **new `CatalogCategory`** or a **new `Topic`** so no filter, counter, route, or test gets left behind.

## 1. Registry (`src/data/topics.ts`)

- `CatalogCategory` union — add your new category slug (e.g., `'python'`).
- `TopicTrack` union — add a matching track slug (or sub-tracks if the category has phases).
- `CATEGORIES: CategoryInfo[]` — add `{ id, icon, badge, title, subtitle, summary }`.
- `TOPICS: Topic[]` — add your `Topic` entries with globally unique `id`, `category`, `status`, `sat` metadata, and `units`.
- Helper functions (`allLessons`, `findTopic`, `findLesson`, `findUnit`, `topicLessons`, `unitNumber`) automatically include any topic with `units: Unit[]`.

## 2. Catalog Page (`src/pages/CatalogPage.tsx`)

Inspect and update these exact areas when adding a new `CatalogCategory`:

- `type Filter` — includes `CatalogCategory` automatically; ensure `counts` initializes an entry for every `CatalogCategory` (prefer deriving counts dynamically from `CATEGORIES`).
- `matches(tp)` — checks `filter === tp.category`; generalize from hardcoded `filter === 'sat' || filter === 'radio'` to `CATEGORIES.some(c => c.id === filter)`.
- `FILTERS` — add a filter chip for the new category (or build chips dynamically from `CATEGORIES`).
- Category picker cards (`CATEGORIES.map(cat => ...)`) — computes `statText` using `topicLessons` for standard lesson modules (only custom pool modules need specialized stat calculation).
- Grouped view (`showGrouped` block) — renders a section per category when `filter === 'all' && !q`. Add a grouped `<section className="catphase">` for the new category (or render non-SAT categories dynamically from `CATEGORIES`).
- Page header kicker/lede & search placeholder — keep copy general or include the new category cleanly in EN and ES.
- `setTutorCtx` `visibleText` — summarize all `CATEGORIES` dynamically so the AI tutor knows about the new category on `#/catalog`.

## 3. Topic Page, Dashboard, Progress & Landing

- **`src/pages/TopicPage.tsx`:**
  - Standard lesson-based topics work out of the box.
  - Check `satTotal = TOPICS.filter(tp => tp.category === 'sat').length` and the `Step X of Y` badge / syllabus copy — compute totals from `tp.category` (`TOPICS.filter(t => t.category === topic.category).length`) so non-SAT lesson modules display accurate step counts and copy.
  - If the module uses a custom overview page (like `RadioTopicView`), dispatch early before the standard lesson layout.
- **`src/pages/Dashboard.tsx` & `src/pages/ProgressPage.tsx`:**
  - Subscribed lesson-based topics (`!tp.radioPool` with `units.length > 0`) are picked up automatically for mastery counts, due reviews, and next-lesson continuation.
  - Specialized non-lesson modules need a summary helper (mirror `radioTopicSummary` in `src/radioLogic.ts`).
- **`src/pages/Landing.tsx`:**
  - Lists available topics from `TOPICS` automatically; check that icons/badges render cleanly in light and dark mode.

## 4. AI Tutor & Highlight-to-Ask

- **`src/tutorLogic.ts`:** Update `tutorLocationLabel()`, `resolveThreadTarget()`, `tutorStarterChips()`, and `tutorFollowUpChips()` if the new category benefits from domain-specific prompts or custom ID prefixes.
- **`src/components/SelectionAsk.tsx`:** If your module introduces new reading/study containers outside `.learn`, add their CSS class to `STUDY_SEL`.

## 5. Tests (`tests/`)

- **`tests/content.test.mjs`:**
  - Checks `CATEGORIES.map(c => c.id)` — update the expected category IDs (or assert inclusion + non-empty topics per category).
  - Checks `allLessons()` for unique IDs, unit membership, bilingual completeness, `mathify` cleanliness, and `HISTORY` notes. Note: `verify-sat-math.test.mjs` and `verify-part*.test.mjs` are scoped to SAT Math; keep general invariants in `content.test.mjs` / `authoring.test.mjs` and add a dedicated `tests/<module>.test.mjs` for module-specific checks.
- **`tests/radio.test.mjs`:** Also asserts `CATEGORIES.map(c => c.id)` — update to check `CATEGORIES.some(c => c.id === 'radio')` or include the new category.
