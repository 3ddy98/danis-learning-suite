# Adding a New Interactive Lab Engine (`InteractiveKind`)

The framework ships with 8 interactive engines registered in `src/components/Interactive.tsx`:
`numberline`, `balance`, `graph`, `tiles`, `budget`, `machine`, `steps`, `translate`.

Add a new engine only when a subject domain introduces an interaction mechanic that none of the 8 engines can express cleanly (for example: a syntax/clause highlighter for Reading & Writing, a code-execution stepper for programming, or a schematic circuit probe).

## Engine Contract

Every engine mounted by `Interactive.tsx` follows the same contract:

1. **Props:** `{ cfg: Interactive; lang: Lang; finish: () => void; onState: (s: unknown) => void }`
2. **Shell chrome is automatic:** `Interactive.tsx` renders the goal heading, the reflective prompt (`"Before you touch anything…"`), the success banner + `"Start over"` reset button, and the collapsible Hint drawer. Your engine renders only the interactive board, live linked representation, and diagnostic refusal feedback.
3. **Diagnostic feedback:** Wrong moves must explain *why* they violate the rule (use `Feedback.tsx` / `aria-live="polite"`) rather than failing silently.
4. **Tutor state telemetry:** Call `onState({ ... })` whenever the learner makes a move so `LessonPage.tsx` forwards live lab state into `TutorContext.interactiveState`.
5. **Completion:** Call `finish()` once the target state is reached (`Interactive.tsx` deduplicates calls and unlocks the Quiz step).

## Implementation Steps

1. **Extend `InteractiveKind`** in `src/types.ts`:
   ```ts
   export type InteractiveKind = 'numberline' | 'balance' | 'graph' | 'tiles' | 'budget' | 'machine' | 'steps' | 'translate' | 'your-kind'
   ```
2. **Create a pure logic module** with zero React imports under `src/components/interactive/<name>/<name>Logic.ts`:
   - Parse/validate `cfg.params` with typed defaults.
   - Implement pure state transition and win-check functions so `node --test` can prove every lesson's config is reachable and winnable.
3. **Create the React component** at `src/components/interactive/<Name>.tsx` and styles in `src/styles/lab-<name>.css` (imported via `src/index.css`), using design tokens from `src/styles/tokens.css` so Light and Dark themes work automatically.
4. **Register the engine** in the `ENGINES` map inside `src/components/Interactive.tsx`.
5. **Write winnability tests** in `tests/<name>-lab.test.mjs`:
   - Loop over every lesson in `allLessons()` with `lesson.interactive.kind === 'your-kind'` and verify valid params, refusal on invalid moves, and clean completion.
6. **Document the `params` contract** in `docs/AUTHORING.md` §4.2 so future content authors know the exact schema.
