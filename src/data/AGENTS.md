# Curriculum Authoring Rules (`src/data/`)

When creating or editing lessons, worked examples, interactive games, quizzes, practice generators, history notes, or catalog topics under `src/data/`, follow these mandatory rules. Full schemas, engine contracts, and copy-paste templates live in [docs/AUTHORING.md](../../docs/AUTHORING.md).

## 1. Typography, Bilingual & `mathify` Invariants
- Author every user-facing string via `L(en, es)` in natural English and natural Spanish — never leave untranslated English in Spanish.
- Keep **exact numeral parity** between EN and ES (`numbersIn(en) === numbersIn(es)`).
- Always use Unicode minus `−` (U+2212), never ASCII `-` before numbers (`−5`, `x − 3`).
- Always use en-dash `–` for date/number ranges (`1840s–1850s`, `30°–60°–90°`), never ASCII `-` between digits.
- Never write raw TeX (`\frac`, `^{}`, `_{}`, `$x$`), bare `^`, thousands commas (`1,000`), `−0`, `NaN`, or `undefined`.
- Never place prose words (including Spanish `y`/`o`) inside math parentheses like `(+ab y −ab)` — `mathify()` will swallow them into TeX.
- Every numeric equality in prose must be arithmetically true (no running chains like `3 + 5 = 8 × 2 = 16`).
- Keep combined tutor visible text (`teach` + `keyPoints` + `watchOut` + `callout` + worked examples) **≤ 4000 characters** in both EN and ES.

## 2. Lessons (`Learn` Step + History Sidebar)
- **`teach`**: Exactly **3 concise paragraphs** (`150–220` words recommended; `>= 80` words minimum; total Learn `>= 210` words): `0` = Core idea, `1` = Going deeper (method/representations), `2` = Edge cases / special cases / context.
- **`visuals`**: **2–3 animated inline `LearnVisual` items** (`after: 0 | 1 | 2`) using `ladder`, `compare`, `arcs`, `numline`, `scene`, or `diagram`. Keep every scene point/hop inside its axis bounds; never put `✓` inside `good` badges.
- **`keyPoints`**: **3–4** crisp `{ label, text }` bullets.
- **`watchOut`**: One concrete common mistake with real numbers showing both the trap and the fix.
- **`callout`**: One-sentence memory anchor (≤ 22 words).
- **`HISTORY[lesson.id]`** (`src/data/history.ts`): Unique bilingual `HistoryNote` (`era`, `figure`, unique `title`, `story >= 35 words`, `wordOrigin`, `funFact`).
- **`figure`**: Include a valid `{ scene, caption }` on math lessons until `tests/authoring.test.mjs` retires the legacy check.

## 3. Worked Examples (`examples`)
- Provide **3 examples** per lesson (canonical, variation, edge case/transfer), each with `start`, **2–5 steps**, `scene` progression, numeric `check`, and `answer`.
- `start`, `step.math`, and `check.math` are **math only** (no 3+ letter words except `GCF`/`MCD`). Use `' | '` for split branches and `', '` for systems.
- Never use `op: 'check'` on a step.
- Set character-exact `focus` (matching the previous line, sign included) whenever a move acts on a term or sub-expression — especially on `both` steps so `Ladder` draws cancellation strikes.
- Set `sym` only on `both` and `eliminate`.
- Author **2 targeted `alts` per step** (each with a specific diagnostic `why`), so `ExamplePlayer`'s 3 prediction chips never fall back to unauthored moves from other steps.

## 4. Interactive Games (`interactive`)
- Choose from the 8 engines (`balance`, `steps`, `numberline`, `graph`, `tiles`, `machine`, `budget`, `translate`) using the exact `params` contracts in `docs/AUTHORING.md` §4.2.
- Give the learner fresh numbers (not identical to Example 1), a concrete imperative `goal`, and a first-step `hint`.
- In `steps` games, `step.parts` must be non-overlapping substrings of the previous line containing `step.focus`, with wrong parts aligned positionally to `alts[0]`, `alts[1]`.
- Ensure all targets are cleanly reachable and winnable by automated lab tests.

## 5. Quizzes (`quiz`) & Practice Generators
- Use `quiz(lessonId, skill, items)` (`src/data/part2/kit.ts`): **exactly 5 questions** ramping difficulty `1, 2, 3, 3, 3`, all matching `lesson.skill`.
- Use **4 distinct choices** per question (3 allowed only for exhaustive 3-way classifications like `Linear / Quadratic / Exponential`).
- Map every distractor to a real learner misconception; keep choices parallel in length/specificity so the right answer is never telegraphed; vary `answer` across `0–3`.
- **Never write a numeric answer with exactly 3 decimal places** (`parseNumber` reads `8,000`/`8.000` as thousands). Use `"Which..."` for prompts where multiple values could qualify so they stay multiple-choice.
- Write a seeded practice generator in `PRACTICE` for every numeric/parseable skill and verify 400 seeds in `tests/verify-*.test.mjs`.

## 6. Verification Gate
Before committing any curriculum edit, run and pass all three commands with 0 errors:
```bash
npm run build && npm run lint && npm test
```
