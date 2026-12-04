# Lesson, Example, Game & Quiz Authoring Ruleset

The complete specification for writing curriculum content in **Dani's Learning Suite** — distilled from Algebra I (Part 1 & Part 2) and designed to scale cleanly across the entire **Digital SAT 1600 Roadmap** (`src/data/topics.ts`).

- **Types:** `src/types.ts`
- **Reference files (copy their shape):** `src/data/part2/u7.ts`–`u12.ts`, `src/data/part2/kit.ts`, `src/data/history.ts`, `src/data/practiceKit.ts`
- **Automated enforcement:** `npm test` (`tests/authoring.test.mjs`, `tests/content.test.mjs`, `tests/assessment.test.mjs`, `tests/verify-part2.test.mjs`, `tests/smoke.mjs`)

---

## 1. Universal Typography, Bilingual & `mathify` Rules

Every text field (`L(en, es)`) passes through `mathify()` (`src/mathify.ts`) for MathJax SVG rendering and is audited by `tests/content.test.mjs` and `tests/verify-part*.test.mjs`.

1. **Both languages, natural prose:** Every learner-facing string must be authored in natural English and natural Spanish — never machine-literal calques and never leave English prose inside Spanish strings.
2. **Exact numeral parity (EN ↔ ES):** For any `L(en, es)` text (`teach`, `keyPoints`, `watchOut`, `callout`, `why`, `prompt`, `explanation`), English and Spanish must carry the **exact same numbers** (`numbersIn(en) === numbersIn(es)`). Do not spell out "three" in one language and write `3` in the other.
3. **Typography & Unicode math (NEVER raw TeX):**
   - **Minus:** Always Unicode `−` (U+2212), never ASCII `-` before numbers (`−5`, `x − 3`).
   - **Ranges & dates:** Always en-dash `–` (`1840s–1850s`, `628–1150 CE`, `30°–60°–90°`), never ASCII `-` between digits (which `mathify()` would parse as subtraction).
   - **Operators & scripts:** Use `×`, `·`, `÷`, `±`, `≤`, `≥`, `≠`, `≈`, `→`, `√(...)`, superscripts `⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣᵗ`, subscripts `₀₁₂₃₄₅₆₇₈₉ₙ`. Never write raw TeX (`\frac`, `^{}`, `_{}`, `$x$`) or bare `^` in learner text.
   - **No thousands commas in numbers:** Write `1000`, `10000` (not `1,000` — checked by `badText()`).
   - **Never emit `−0`, `NaN`, `undefined`, or `Infinity`.**
   - **Currency:** Write `$50` directly (`mathify()` protects `$` before digits); never put an unescaped `$` before letters.
4. **Keep Spanish/English words out of parenthesized math:** `mathify()` treats parentheses containing only short symbols as math. Writing `(+ab y −ab)` swallows Spanish `y` into TeX and fails `content.test.mjs`. Write `+a·b y −a·b` or separate prose outside parentheses.
5. **Prose arithmetic must be exact:** Every numeric equality in prose (`3 × 5 + 5 = 20`, `520 − 500 = 20`) is independently evaluated by `proseArithmetic()`. Never write a running-chain shorthand like `3 + 5 = 8 × 2 = 16` (false equality!); split it into `3 + 5 = 8, then 8 × 2 = 16`.
6. **4000-character AI Tutor context cap:** For every lesson in both EN and ES, the concatenated tutor context (`teach` + `keyPoints` + `watchOut` + `callout` + worked-example text) must stay **≤ 4000 characters** (`tests/content.test.mjs`).

---

## 2. Writing a Lesson (`Learn` Step + History Sidebar)

Every `Lesson` opens with a focused, concrete, anxiety-free **Learn** step (10–16 minutes total lesson time), paired with a docked historical mini-lesson on the right.

### 2.1 `title`, `objective`, `minutes`, `skill`
- **`id`**: `<unitNumber>.<lessonNumber>` (e.g., `7.1`, `12.5`), unique across all topics.
- **`skill`**: Short kebab-case identifier (e.g., `quadratic-formula`), unique per lesson and matching every question's `q.skill` and its practice generator key.
- **`objective`**: One action-oriented sentence naming what the learner will be able to do (no vague "understand X" — use "Solve...", "Graph...", "Compare...", "Identify...").
- **`minutes`**: Honest integer estimate (`10–16`).

### 2.2 `teach` (3-Paragraph Structure)
Write **exactly 3 concise paragraphs** (`teach: [coreIdea, goingDeeper1, goingDeeper2]`):
- **Paragraph 0 (`1 · Core idea`):** Start from intuition, everyday language, or a visual anchor — define the central idea and one clean concrete example.
- **Paragraph 1 (`2 · Going deeper`):** Show the general procedure, rule, or second representation (graph ↔ table ↔ equation).
- **Paragraph 2 (`2 · Going deeper`, continued):** Cover edge cases, special cases (e.g., no solution, negative root, extraneous root, real-world domain restrictions), or strategy choice.
- **Word budget:** Aim for **150–220 words** per language (`>= 80` words minimum enforced by `content.test.mjs`; total Learn section `>= 210` words). Never write walls of text — break up abstract operations with inline visuals.

### 2.3 `visuals` (Animated Inline `LearnVisual` Graphics)
Attach **2–3 looping inline visuals** per lesson via `visuals: [{ after: 0 | 1 | 2, graphic }]` (`src/components/LearnVisual.tsx`). Every visual loops automatically on a 1.1s beat with Pause/Play and `prefers-reduced-motion` support.

| `graphic.kind` | Best for | Key rules |
| :--- | :--- | :--- |
| `ladder` | Step-by-step solving or simplifying | Each step has `parts` (1 expression, 2 sides, or 3-part compound), optional `rel`, `op`/`ops` chip, plain-language `note`, optional `badge` (`good`/`bad`/`info`), and `check`. Never repeat `✓` inside a `good` badge (icon is added automatically). |
| `compare` | Side-by-side methods, valid vs. invalid, or special cases | 2 columns (`cols`), each with `heading`, `tone` (`accent`/`accent2`/`good`/`bad`), compact `steps`, and optional `footer`. |
| `arcs` | Distributive property / factoring out GCF | `factor`, `terms`, `products`, `result`, optional `reverse: true` for factoring. |
| `numline` | Distance, inequalities, sign flip, compound intervals | Built-in `variant`: `'distance' | 'ineq' | 'flip' | 'compound'`. |
| `scene` | Multi-frame visual transformations (graphs, tables, area models, mappings, flows) | `frames: [{ scene, caption }]` (2–4 frames). Every frame's `scene` must stay strictly within its declared axes/bounds (`content.test.mjs`). |
| `diagram` | Bespoke conceptual SVG diagrams | Only add a new variant in `LearnVisual.tsx` when none of the 5 data-driven kinds fit cleanly. |

- Place visual 1 at `after: 0` (directly illustrating Core idea) and visuals 2–3 at `after: 1` or `after: 2` (illustrating Going deeper / edge cases).
- Ensure every number shown in a visual agrees with the adjacent paragraph.

### 2.4 `keyPoints`, `watchOut`, `callout`
- **`keyPoints`** (`3–4` items): Crisp `{ label, text }` pairs summarizing rules, formulas, or pattern-recognition cues. Keep each bullet to 1–2 scannable sentences.
- **`watchOut`**: One concrete, high-frequency learner mistake — show **both** the wrong move with real numbers and why it fails, contrasted with the right move.
- **`callout` (`Remember`)**: One memorable 1-sentence anchor rule (≤ 22 words).

### 2.5 History Sidebar (`src/data/history.ts`) & Legacy `figure`
- **`HISTORY[lesson.id]`**: Every lesson gets a unique bilingual `HistoryNote` docked beside the Learn step:
  - `era`: Place & time using en-dashes for ranges (e.g., `Baghdad · c. 820 CE`, `London · 1820s–1843`).
  - `figure`: Mathematician(s) or historical culture tied to the lesson.
  - `title`: Unique in both EN and ES across the entire curriculum.
  - `story`: **≥ 35 words** connecting historical motivation directly to the lesson's concept.
  - `wordOrigin: { term, roots }`: Verified Greek, Latin, Medieval Latin, Arabic, or Sanskrit etymology of the lesson's core term.
  - `funFact`: One verified, memorable math-history fact.
- **`figure: { scene, caption }`**: Even though the Learn sidebar now renders `HISTORY`, keep a valid `figure` on math lessons (usually the main example's start or end scene + a 1–2 sentence reading guide) because `tests/authoring.test.mjs` and `tests/verify-part*.test.mjs` validate it.

---

## 3. Writing Worked Examples (`examples`) & Scenes

Every lesson requires **3 worked examples** (`examples: [main, second, third]`):
- **Example 1 (Main):** Canonical prototypical problem matching the lesson's primary form.
- **Example 2:** Variation (negative coefficient, decimals/fractions, reversed form, or real-world context).
- **Example 3:** Edge case, transfer, or multi-representation twist (e.g., reading from a graph/table, special case, or synthesis).

### 3.1 Anatomy of an `Example`
```ts
{
  title: L('Solve 3x + 5 = 20', 'Resuelve 3x + 5 = 20'),
  start: '3x + 5 = 20',
  scene: { kind: 'balance', left: ['3x', '5'], right: ['20'] }, // picture before move 1
  steps: [
    {
      op: 'both',
      do: L('Subtract 5 from both sides', 'Resta 5 en ambos lados'),
      sym: '−5',
      focus: '+ 5',
      math: '3x = 15',
      why: L('The 5 was added to 3x. Taking 5 off both sides removes it and keeps the equation balanced.', '…'),
      scene: { kind: 'balance', left: ['3x'], right: ['15'], leave: [['5'], ['5']] },
      alts: [
        { do: L('Divide both sides by 3 first', '…'), why: L('Allowed, but it creates fractions: x + 5/3 = 20/3.', '…') },
        { do: L('Subtract 5 from the left side only', '…'), why: L('Changing only one side breaks the equality.', '…') },
      ],
    },
    // 2 to 5 steps total
  ],
  check: {
    math: '3(5) + 5 = 20',
    why: L('Substitute x = 5: 3 × 5 + 5 = 15 + 5 = 20, matching the right side.', '…'),
  },
  answer: L('x = 5', 'x = 5'),
}
```

### 3.2 Hard Rules for Examples
1. **2 to 5 steps** per example (`authoring.test.mjs` rejects `< 2` or `> 5`).
2. **`op` taxonomy:** Must be one of `both`, `evaluate`, `substitute`, `distribute`, `combine`, `factor`, `rewrite`, `split`, `eliminate`, `graph`. **Never** use `check` as a step's `op` (reserved for the check row).
3. **Pure math in `start`, `math`, and `check.math`:** No words — any run of 3+ consecutive letters fails `authoring.test.mjs` (`GCF` and `MCD` are the only allowed abbreviations). Use `' | '` for split branches (`'x = 8 | x = −2'`) and `', '` for systems (`'x + y = 10, x − y = 2'`).
4. **Always include `focus` when acting on a part:** `focus` must appear **character-for-character** (including spaces and `−`) in the **previous** line (`start` for step 1, `steps[i-1].math` for step `i+1`). Include the term's sign (`'+ 5'`, `'− 3'`) so `Ladder` boxes and strikes out what cancels. *(Audit finding: omitting `focus` on `both` steps loses visual strike-through cues.)*
5. **`sym` rules:** Set `sym` on `both` (`'−5'`, `'+3'`, `'÷3'`, `'×2'`, `'×(−1)'`) and `eliminate` (`'+'` or `'−'`). Omit `sym` on other `op` kinds.
6. **Author 2 `alts` per step (Strongly Enforced Standard):** `ExamplePlayer` always displays **3 prediction chips** (`step.do` + 2 wrong moves). If a step authors only 1 `alt`, `moveChoices()` fills the 3rd chip from another step in the lesson with **no authored `why` explanation**. Authoring **2 targeted `alts`** per step guarantees every wrong tap teaches why a tempting mistake fails (or why an "allowed but worse" move creates messy fractions).
7. **Precise language in `do` and `why`:** Name the mathematical operation and rule (`"Subtract 5 from both sides"`, `"Add 3 to undo − 3"`), never shortcut slang (`"move the 5 over"`, `"cancel the top and bottom"`).
8. **Scene progression:** Attach `scene` on the example start and on every step where the picture meaningfully updates (omit `scene` on a step when the picture doesn't change). All 3 examples should include at least one scene.
9. **Verify every line:** Every intermediate equation must hold at the final solution, and `check.math` must evaluate to a true numeric equality (`verify-part*.test.mjs`).

### 3.3 Scene Contracts (`Scene` in `src/types.ts`)
`SceneView` renders 9 scene kinds. Every scene accepts optional `label?: LText` and `Tone` (`accent` = variables/teal, `accent2` = constants/amber, `good`, `bad`, `muted`, `ink`):
- **`balance`**: `{ kind: 'balance', left, right, leave?, arrive?, groups?, tilt? }` (`left`/`right` reflect pans *after* the move).
- **`numberline`**: `{ kind: 'numberline', min, max, step?, points?, shade?, hops?, spans? }` (`min < max`, all points/hops inside `[min, max]`).
- **`tiles`**: `{ kind: 'tiles', groups: [{ x2?, x?, u?, nx2?, nx?, nu?, label? }], pairs?, result? }` (counts `0..30`).
- **`area`**: `{ kind: 'area', rows, cols, cells?, focus?, missing? }` (`cells` matches `rows × cols`).
- **`plane`**: `{ kind: 'plane', x?: [min, max], y?: [min, max], yScale?, fns?, points?, segments?, stairs?, walk? }` (`Fn` types: `line`, `quad`, `vertex`, `factored`, `exp`, `abs`; all `points` strictly inside window).
- **`table`**: `{ kind: 'table', head, rows, focus?, diffs? }` (every row length === `head.length`).
- **`flow`**: `{ kind: 'flow', nodes: [{ label, value?, tone? }], focus? }` (top-to-bottom steps).
- **`bar`**: `{ kind: 'bar', bars: [{ label?, parts: [{ label, size, tone?, unknown? }] }], total?, limit? }` (`size > 0`).
- **`mapping`**: `{ kind: 'mapping', inputs, outputs, arrows: [inIdx, outIdx][], flag? }` (indices in bounds; `flag` highlights invalid inputs).

---

## 4. Writing Interactive Games (`interactive` — `Play & Explore`)

The interactive step sits between **Examples** and **Quiz** (completing it unlocks the Quiz). Every game engine (`src/components/Interactive.tsx`) follows the three WWC Algebra Practice Guide pillars:
1. **Reflective prompt first:** `"Before you touch anything: what are you trying to find, and what will the answer look like?"` (rendered automatically by `Interactive`).
2. **Linked representations + move log:** Manipulating the picture updates the equation `Ladder` live; finishing leaves the learner's moves on screen as their own worked example.
3. **Diagnostic refusals:** Wrong moves shake and name the blocking rule rather than silently failing or advancing.

### 4.1 Writing `goal` and `hint`
- **`goal`**: One clear, concrete imperative telling the learner the exact target and mechanism (e.g., `"Adjust h and k to move the vertex to (3, −2), then set a so the parabola passes through (4, 0)."`).
- **`hint`**: One actionable nudge that names the **first step** or structural relationship without giving away every click.
- **Avoid reusing Example 1's exact numbers:** Give the learner a fresh problem of comparable difficulty so they transfer the method rather than copy-pasting from Examples.

### 4.2 Choosing an Engine & Exact `params` Contracts
Pick the engine whose physical action **is** the mathematical idea:

| `kind` | Modes & Exact `params` Contract | Best used for |
| :--- | :--- | :--- |
| **`balance`** | `{ left: string[], right: string[], solveFor?: string }` (terms: `3x`, `−9`, `x/4`, `2l`, `P`) | Linear equations & rearranging literal formulas (`2.1–2.3`, `8.1`) |
| **`steps`** | `{ example: Example }` or `{ examples: Example[] }` (each step needs `parts` + `alts`, where `parts` includes `focus`, non-overlapping, and wrong parts map positionally to `alts[0]`, `alts[1]`) | Multi-step strategic procedures, order of ops, substitution/elimination, factoring strategy, choosing a method (`1.2`, `5.2–5.3`, `10.4`, `12.1`, `12.4`) |
| **`numberline`** | `place`: `{ mode, min, max, targets, distance? }` · `inequality`: `{ mode, min, max, rel, value }` · `solve`: `{ mode, min, max, example }` · `interval`: `{ mode, min, max, from, to, closedFrom, closedTo }` · `abs`: `{ mode, min, max, center, dist, region: 'eq'\|'inside'\|'outside', strict? }` | Integers, distance, inequalities, compound intervals, absolute value (`1.1`, `3.1–3.3`, `8.3`) |
| **`graph`** | Optional `x`/`y` ranges (default `[-6, 6]`). Modes: `point`: `{ mode, x, y }` · `line`: `{ mode, target: Fn, start: Fn, handles: 'intercept'\|'anchor', anchor?, stairs? }` · `system`: `{ mode, fixed, target, start }` · `tracer`: `{ mode, f, xs }` · `segments`: `{ mode, path, ask: 'domain'\|'range'\|'both', increasing? }` · `shade`: `{ mode, ineqs: { f, rel }[], point? }` · `fit`: `{ mode, points, families, tolerance }` · `curve`: `{ mode, target, start, sliders, points? }` · `trace`: `{ mode, f, ask: 'max'\|'min', panel? }` · `discriminant`: `{ mode, start }` | Coordinate graphing, slope, systems, domain/range, half-planes, lines of best fit, exponentials, parabolas, vertex/factored form, optimization, discriminant (`4.1–4.4`, `5.1`, `7.3`, `8.2`, `8.4–8.5`, `9.3`, `11.1–11.4`, `12.3`, `12.5`) |
| **`tiles`** | `build`: `{ mode, k, x, u }` · `combine`: `{ mode, terms }` · `area`: `{ mode, f1: [a,c], f2: [b,d], ask: 'product'\|'factors' }` · `gcf`: `{ mode, a, b, k }` · `difference`: `{ mode, n }` · `complete`: `{ mode, b }` · `square`: `{ mode, n: number \| number[] }` | Combining like terms, distributing, area products, factoring, GCF, difference of squares, radicals, completing the square (`1.4`, `6.2–6.4`, `9.2`, `10.1–10.3`, `12.2`) |
| **`machine`** | Ops use `[op, val]` (`+`, `−`, `×`, `÷`, `^`). Modes: `discover`/`notation`: `{ mode, ops, cards, name? }` · `relation`: `{ mode, machines }` · `sequence`: `{ mode, kind: 'arith'\|'geom', a1, d\|r, classify? }` · `power`: `{ mode, base, from, to }` · `growth`: `{ mode, start, rate, years }` | Expressions, function vs. relation, `f(x)` notation, sequences, exponent patterns, linear vs. exponential growth (`1.3`, `6.1`, `7.1–7.2`, `7.4`, `9.1`, `9.4`) |
| **`budget`** | `equation`: `{ mode, fixed, per, total }` · `ceiling`: `{ mode, per, limit }` · `compare`: `{ mode, a: { fixed, per }, b: { fixed, per }, unit: LText }` | Real-world linear rate + fixed-fee modeling, ceilings, break-even comparisons (`2.4`, `3.4`, `5.4`) |
| **`translate`** | `{ scenes: [{ say: LText, parts: [{ text: LText, sym? }], unknown: LText, build: string }] }` | Translating everyday sentences into algebraic expressions/equations (`0.1`) |

### 4.3 Engine Winnability & Edge-Case Rules
- **Verify winnability by test:** Every `graph`, `numberline`, `machine`, `tiles`, `budget`, and `translate` config is programmatically checked by `tests/graph-lab.test.mjs`, `tests/line-machine.test.mjs`, and `tests/tiles-bar.test.mjs`.
- **Target reachable in clean steps:** For `graph`/`curve`, verify the `target` parameters are reachable from `start` with integer/half-step slider moves and `a !== 0`, `b > 0` for exponentials.
- **No overlapping `parts` in `steps`:** Every string in `step.parts` must appear once without overlap in the previous line, and `step.focus` must be an exact element of `step.parts`.

---

## 5. Writing Quizzes (`quiz`) & Endless Practice Generators

### 5.1 Quiz Structure (5 Questions per Lesson)
Use the `quiz(lessonId, skill, items)` helper (`src/data/part2/kit.ts`) so question IDs (`q<lessonId>-1` … `q<lessonId>-5`), skills, and difficulty curve stay consistent:
- **Count:** **Exactly 5 questions** per lesson (`authoring.test.mjs`). Pass mark is **80% (4 of 5)**.
- **Difficulty ramp (`1, 2, 3, 3, 3`):**
  - **Q1 (`difficulty: 1`):** Direct application of the core rule (clean small numbers).
  - **Q2 (`difficulty: 2`):** Standard variation (negative sign, two steps, or alternate representation).
  - **Q3 (`difficulty: 3`):** Conceptual check or common-trap discriminator (directly tests the lesson's `watchOut`).
  - **Q4 (`difficulty: 3`):** Multi-step problem or reverse question (e.g., given output find input; given graph write equation).
  - **Q5 (`difficulty: 3`):** Real-world modeling, special case (no solution / extraneous root), or SAT-style synthesis (e.g., asking for an expression or interpretation, not just `x`).

### 5.2 Choice & Distractor Craftsmanship
1. **Choice count:** **4 distinct choices** by default. **3 choices** are allowed **only** for exhaustive 3-way classifications (e.g., `0 / 1 / 2 real roots`, `Linear / Quadratic / Exponential`). Never repeat a choice in either language.
2. **Every distractor encodes one real misconception:** Derive each wrong option from a specific error (forgot `±`, dropped negative sign, swapped `x` and `y`, divided only one term, added exponents instead of multiplying). Never invent random filler numbers.
3. **Parallel length & structure:** Keep all 4 choices comparable in length, phrasing, and specificity — **never** telegraph the right answer by making it twice as long or more heavily qualified than the distractors.
4. **Vary `answer` index in source (`0–3`):** Although `prepare()` shuffles choices at runtime, distribute `answer` across `0, 1, 2, 3` in source code so reviews stay sharp and avoid accidental index-0 bias.
5. **Typed-answer awareness (`canType` & `parseNumber` in `src/assessmentLogic.ts`):**
   - `QuizRunner` automatically converts up to half of eligible numeric questions into **typed-answer** prompts when `choices[answer]` parses to the same single number (or `x = number`) in EN and ES **and** the prompt does not contain the word `"which"`.
   - For numeric skills, aim for **at least 2 cleanly numeric answers** so learners get recall practice (not only recognition).
   - **Never use an answer with exactly 3 decimal places** (e.g., `0.125`, `1.250`) — `parseNumber` interprets `8,000`/`8.000` as grouped thousands (`tests/assessment.test.mjs` enforces this globally!). Round to 2 decimals or use an exact fraction (`1/8`).
   - If multiple numbers could be valid (e.g., *"Which value satisfies x > 4?"*), start the prompt with `"Which"` so it stays multiple-choice.
6. **Explanations (`why`):** 1–2 sentences naming the rule **and** showing the exact substitution/check. Must satisfy `proseArithmetic()` and exact EN/ES numeral parity.

### 5.3 Endless Practice Generators (`src/data/practice.ts` & `P*` exports)
- Write a seeded generator `(rand?: Rand) => Question` using `src/data/practiceKit.ts` (`int`, `nonZero`, `n`, `term`, `par`, `coef`, `make`, `undo`) for **every skill whose answer is cleanly numeric or single-expression parseable** (25 of 26 Part 2 skills have one; symbolic formula rearrangements like `8.1 literal-equations` are documented exceptions).
- Keep numbers readable (`−15..15` inputs, integer or clean fraction answers, never `0` denominators, never `−0`, never 3-decimal answers).
- Independently verify every generator across **400 seeds** in `tests/verify-*.test.mjs` (re-solving from the generated prompt text, checking `badText`, checking `proseArithmetic`, and checking EN/ES numeral parity).

---

## 6. Extending the SAT 1600 Catalog & Verification Checklist

### 6.1 Adding a New Topic / Unit (`src/data/topics.ts`)
1. Put each unit in its own file (e.g., `src/data/geometry/u13.ts`) exporting `U13: Unit` and `P13` practice generators.
2. Attach `units: [...]` to the matching roadmap entry in `TOPICS` (`src/data/topics.ts`) and flip `status: 'coming-soon'` → `'available'`. Keep existing topic IDs stable so learner subscriptions never break.
3. Add a matching `HISTORY[lesson.id]` note in `src/data/history.ts` for every new lesson (note: for non-math SAT Reading & Writing lessons, `LessonPage.tsx` automatically hides the history sidebar when `HISTORY[lesson.id]` is omitted, or you can add domain-matched context notes).
4. Merge new practice generators into `PRACTICE` (`src/data/practice.ts`).

### 6.2 Mandatory Verification Gate (Run Before Every Commit)
Every new unit or lesson edit must pass all four checks with **0 errors**:
```bash
npm run build   # TypeScript + Vite production bundle
npm run lint    # oxlint across all src/ files
npm test        # All unit tests (authoring, content, assessment, mathify, ops, labs, verifiers) + API smoke suite
```
Plus a quick **browser spot-check** (desktop `1440×900` & mobile `390×844`, EN & ES) verifying:
- MathJax renders cleanly with zero `.mjx-merror` and zero raw TeX delimiters
- Inline `LearnVisual` animations loop cleanly and pause cleanly
- Worked-example prediction chips all show authored `why` feedback
- Interactive game is winnable and unlocks the Quiz
- Zero console errors and zero horizontal overflow
