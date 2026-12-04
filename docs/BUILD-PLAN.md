# Build plan: Algebra I · Part 2, redesigned examples and minigames, Part 1 retrofit

Written 2026-12-03. Lesson content for Part 2 is specified in [NEXT-COURSE-PLAN.md](NEXT-COURSE-PLAN.md) section 5. This document covers the new design for worked examples and Play & Explore, the data contract behind it, the engine changes, the Part 1 retrofit and how the work is split between agents.

Decisions taken:
- Build Part 2 with all 26 lessons in NEXT-COURSE-PLAN.md.
- Statistics stays out, apart from 8.5 Lines of Best Fit. It is fitting a line to data, which you agreed to when you approved the recommendation; it is one lesson and easy to drop.
- The six adult-specific bits of text are fixed in the source and go live with the next deploy.
- Design the new examples and minigames while building Part 2, then retrofit Part 1 to the same design.
- Deploying is not part of this request: I will ask before replacing the live app.
- (Ended 2026-12-03: `part-2` was fast-forwarded into `main`, the second worktree removed, and one folder now builds and serves the app.) Work is split by lesson step with another engineer (your decision, 2026-12-03): they own lesson writing and the Learn step on `main`; this build owns worked examples, games, figures and Part 2 on the `part-2` branch. `main` is merged into `part-2` after the wave 1 review, keeping their text. Both sides should end on one shared ladder and op-chip component, so the Learn step and the examples look alike.

## 1. What is wrong today

I looked at the screens before planning:

- **Worked examples show one line at a time.** The previous line is faded above. The operation is a small orange caption ("1. Subtract 5"). Nothing shows the 5 being taken from *both* sides, nothing marks what cancelled, and there is no picture. The learner sees the result of a move, not the move.
- **The Learn-step picture is separate.** It is a static figure in a side panel, unconnected to the example's steps.
- **Most minigames are multiple choice in disguise.** Order of operations, the function machine, the balance, translation, budget, machine rule-naming and the growth machine all ask the learner to pick one of three buttons. The learner chooses a move; they do not perform it.
- **Where there is manipulation, the operation stays implicit.** In tiles, sliders and handles, nothing writes the operation down as it happens.

## 2. The principle: every operation is visible

For every move, in examples and in games alike, the learner sees six things:

1. **What**: the move in words and as a symbol chip: "Subtract 5 from both sides" with the chip `−5`.
2. **Where**: the part of the line it acts on, boxed before anything changes.
3. **How**: the move written in place:
   - under both sides of an equation, like handwritten working;
   - as arcs from a factor to each term when distributing;
   - as a box that collapses to its value when evaluating;
   - as a strike-through on what cancels.
4. **Result**: the new line drops in *below* the old one. The whole path stays on screen as a ladder, never one line at a time.
5. **Picture**: a visual model (balance, number line, tiles, area, graph, table, bar, machine) shows the same move at the same moment. Five leaves both pans; the shading mirrors when dividing by a negative; the staircase climbs by the slope.
6. **Check**: the last step substitutes the answer back, and both sides visibly compute to the same value.

In games, the learner *performs* the move (takes a weight off a pan, taps the part to evaluate, drags tiles, builds the machine's pipeline). Every action is either a valid move, which is animated, written into the ladder and announced, or an invalid one, which fails visibly (the beam tips, a tile will not fit, the wrong region shades) with a one-line reason. Nothing is silent.

## 3. The visual language

### Operation kinds
Every move has one kind. Each kind has a verb, an icon and a way of being drawn.

| Kind | Used for | Drawn as |
|---|---|---|
| `both` | the same operation on both sides of an equation or inequality | chip under each side; for × or ÷ by a negative in an inequality, a "flip" badge and the sign animating |
| `evaluate` | computing a sub-expression (order of operations, arithmetic after substituting) | focus box collapses into its value |
| `substitute` | replacing a letter by a value or an expression | the value slides into the letter's place |
| `distribute` | a(b + c) | arcs from the factor to each term |
| `combine` | collecting like terms | like terms share an outline, then merge |
| `factor` | taking out a common factor or splitting into factors | reverse arcs; the factor lifts out in front |
| `rewrite` | an equivalent rewrite (reorder, exponent rule, convert a form) | old and new parts cross-fade |
| `split` | cases: absolute value, zero product, ± | the ladder branches into two side-by-side columns |
| `eliminate` | adding or subtracting two equations | equations stacked, cancelling terms struck, the sum line below |
| `graph` | plotting, stepping rise over run, reading a value | carried mainly by the picture |
| `check` | substituting the answer back | both sides evaluate; green tick |

### Colour and shape (from the existing tokens; never colour alone)
- **Letters and x-terms** are teal (`--accent`); **constants** are amber (`--accent2`). This applies everywhere: x-blocks and weights on the balance, x-tiles and unit tiles, bar parts, and the tokens in the maths line. Linked representations share colours.
- **Focus**: a dashed outline plus a soft background (`--info-soft`). The outline is the signal, not the colour.
- **Operation chip**: a dark pill (`--tutor-bg` / `--tutor-ink`) with the kind's icon and the symbol, e.g. `−5`, `÷3`, `×(−1) flip`.
- **Cancelled**: muted text with a strike line, fading out.
- **Check**: `--good` with a tick. **Invalid move**: `--bad` with an x and a sentence.

### Motion
- **Order of a move**: focus (0 ms) → chip appears under the sides (≈250 ms) → strikes (≈500 ms) → result line drops in (≈800 ms). The picture animates in step.
- **Pacing**: uses `--dur` and `--ease`. Nothing auto-plays except "Play the rest".
- **Reduced motion**: the same states appear at once, without transitions.

### Accessibility
- Every move is announced through `aria-live`, in words: "Subtracted 5 from both sides. Now 3x = 15."
- Every manipulation has a keyboard path.
- Touch targets are at least 44 px.
- The picture has a text alternative generated from its state.

## 4. The new worked example

```
┌ Example 1 · Example 2 · Example 3 ─────────────────────────────────────────┐
│ Solve 3x + 5 = 20                                                          │
│ Path:  (−5 both sides) → (÷3 both sides) → (✓ check)     ← clickable chips │
├────────────────────────────────────────┬───────────────────────────────────┤
│   3x + ┆5┆ = 20            ← focus box   │       picture (balance)           │
│      −5     −5             ← move chips │   [x][x][x](5) ═╦═ (20)           │
│   ───────────────                       │       5 leaves both pans          │
│   3x      = 15             ← new line   │                                   │
│   Why: taking the same amount from both │                                   │
│   sides keeps them equal.               │                                   │
├────────────────────────────────────────┴───────────────────────────────────┤
│ What is the next move?   (÷3 both sides)  (−3 both sides)  (×3 both sides) │
│ ← Back      ▶ Play the rest                                                │
└────────────────────────────────────────────────────────────────────────────┘
```

- **Desktop**: the ladder on the left and the picture on the right. **Phone**: the picture on top, at most about 200 px, with the ladder below; the current line stays in view.
- **Prediction (kept from today, made visual)**: before each move, the learner picks the next move from three chips. A wrong pick shows its authored reason ("Dividing first works, but gives fractions: 3x/3 + 5/3"). If no reason is authored, a general nudge appears. "Just show me" is always there.
- **Ladder**: every past line stays visible. Clicking a past line or a path chip rewinds to it.
- **Check row**: the answer substituted back, with both sides evaluating.
- **One picture for everything**: the lesson's reference figure uses the same picture component, so the Learn step, the examples and the game look alike.

## 5. The data contract

These types go into `src/types.ts` in wave 0 and are then frozen, so agents can work in parallel. `Txt` is a plain maths label or bilingual words.

```ts
type Txt = string | LText
type Tone = 'accent' | 'accent2' | 'good' | 'bad' | 'muted' | 'ink'

type Fn =
  | { type: 'line'; m: number; b: number }
  | { type: 'quad'; a: number; b: number; c: number }
  | { type: 'vertex'; a: number; h: number; k: number }
  | { type: 'factored'; a: number; p: number; q: number }
  | { type: 'exp'; a: number; b: number }
  | { type: 'abs'; a: number; h: number; k: number }

/** One picture of the maths, used for figures, each example step and the games. */
type Scene =
  | { kind: 'balance'; left: Txt[]; right: Txt[]; leave?: [Txt[], Txt[]]; arrive?: [Txt[], Txt[]]; groups?: number; tilt?: -1 | 0 | 1 }
  | { kind: 'numberline'; min: number; max: number; step?: number; points?: { v: number; label?: Txt; open?: boolean; tone?: Tone }[];
      shade?: { from?: number; to?: number; tone?: Tone }[]; hops?: { from: number; to: number; label?: Txt }[];
      spans?: { from: number; to: number; label: Txt }[]; mirror?: boolean }
  | { kind: 'tiles'; groups: { x2?: number; x?: number; u?: number; nx2?: number; nx?: number; nu?: number; label?: Txt }[]; pairs?: number; result?: Txt }
  | { kind: 'area'; rows: Txt[]; cols: Txt[]; cells?: Txt[][]; focus?: [number, number][]; missing?: [number, number][] }
  | { kind: 'plane'; x?: [number, number]; y?: [number, number]; yScale?: number;
      fns?: { f: Fn; label?: Txt; tone?: Tone; dashed?: boolean; ghost?: boolean; from?: number; to?: number }[];
      points?: { x: number; y: number; label?: Txt; tone?: Tone; hollow?: boolean }[];
      segments?: { from: [number, number]; to: [number, number]; tone?: Tone }[];
      stairs?: { x: number; y: number; run: number; rise: number; count?: number };
      shade?: { f: Fn; side: 'above' | 'below'; tone?: Tone }[]; walk?: { x: number; y: number }; trace?: { f: Fn; x: number };
      residuals?: Fn; brackets?: { axis: 'x' | 'y'; from: number; to: number; label?: Txt }[] }
  | { kind: 'table'; head: Txt[]; rows: Txt[][]; focus?: { row?: number; col?: number }; diffs?: { label: Txt; values: Txt[] }[] }
  | { kind: 'flow'; nodes: { label: Txt; value?: Txt; tone?: Tone }[]; focus?: number }
  | { kind: 'bar'; bars: { label?: Txt; parts: { label: Txt; size: number; tone?: Tone; unknown?: boolean }[] }[];
      total?: { size: number; label: Txt }; limit?: { size: number; label: Txt } }
  | { kind: 'mapping'; inputs: Txt[]; outputs: Txt[]; arrows: [number, number][]; flag?: number[] }
// Every scene also takes an optional `label?: LText`, its text alternative. A default is generated per kind.

type OpKind = 'both' | 'evaluate' | 'substitute' | 'distribute' | 'combine' | 'factor' | 'rewrite' | 'split' | 'eliminate' | 'graph' | 'check'

interface ExampleStep {
  op: OpKind
  do: LText                  // the move in words: "Subtract 5 from both sides"
  sym?: string               // the move in symbols, drawn under both sides for `both`: "−5", "÷3", "×(−1)"
  focus?: string             // the part of the previous line the move acts on; must appear in that line
  parts?: string[]           // games only: clickable chunks of the previous line (focus is the right one)
  math: string               // the line after the move. Maths only: words go in `do` and `why`.
                             // Branches for `split` are separated by " | ".
  why: LText                 // one sentence: why this move is allowed, or why now
  scene?: Scene              // the picture after the move; omitted means unchanged
  alts?: { do: LText; why: LText }[]   // up to 2 tempting wrong moves, each with why it is wrong or worse
}
interface Example { title: LText; start: string; scene?: Scene; steps: ExampleStep[]; check?: { math: string; why: LText }; answer: LText }

// Lesson gains:
//   examples?: Example[]                     — 3 per lesson: the main worked example plus two more
//   figure?: { scene: Scene; caption: LText }   — the reference figure
// Interactive.params widens from number | number[] | string to nested values (lists, objects, LText),
// so games can carry step lists, chips and data points.
```

**Authoring rules** (checked by an automatic content test):
- 3 examples per lesson, each with 2 to 5 steps and a check row.
- `math` contains no words.
- `focus` must occur in the previous line.
- `do` and `why` exist in both languages.
- Every scene uses a known kind and values inside its own ranges.
- Every lesson has a figure.
- Quiz rules are unchanged: 5 questions, valid answer index, no duplicate choices, both languages.

Old data is removed once the retrofit is done:
- `src/data/examples.ts`;
- `Lesson.example`;
- `buildExample1`;
- the per-skill figure switch and its captions in `LessonFigure.tsx`;
- the hard-coded scenes inside the Steps and Translate engines.

## 6. The minigames redesigned

All eight engines keep their `kind` ids, so saved progress and configs stay valid. Each engine gains a **move log**, which is the same ladder component as the examples, so the moves a learner makes are written down as they make them. When the goal is met, the move log stays on screen as "what you did". The game ends by showing the learner their own worked example.

| Engine (kind) | Today | Redesign | Lessons |
|---|---|---|---|
| **Balance Lab** (`balance`) | choose one of 3 buttons; the beam tilts | Tap a weight or x-block on one pan to take it off: the beam **tips**, and the matching item on the other pan pulses until the learner takes it too; the move is then logged as `−5 both sides`. A tray adds terms to both sides (cancels negatives as zero pairs). **Split into k groups** draws dividers through both pans and keeps one group (division made visible); uneven groups show the leftover. Letter blocks (`2l`, `P`) work for formulas. Check swaps x-blocks for weights and the beam stays level. | 2.1, 2.2, 2.3, 8.1 |
| **Expression Lab** (`steps`) | one hard-coded expression; choose one of 3 buttons | Driven by an `Example` in the config. Either tap the part to work on next, which boxes and collapses it into its value, or pick the move from chips. A wrong pick shakes and names the rule that blocks it ("× waits for the exponent"). Used for order of operations, substitution, elimination, factoring strategy, square roots and choosing a method. | 1.2, 5.2, 5.3, 10.4, 12.1, 12.4 |
| **Number Line** (`numberline`) | drag or click a point; toggle the ends | Adding and subtracting become **hops** (labelled arcs); distance becomes a measured bracket. Solving an inequality is a mini ladder: after every move the shading updates, and dividing by a negative **mirrors the line about 0**, so the flip of the sign is seen. Compound inequalities move both ends together. Absolute value shows two equal arrows from the centre. | 1.1, 3.1, 3.2, 3.3, 8.3 |
| **Graph Lab** (`graph`) | slope and intercept handles; one target line | Slope drawn as a **staircase** (rise and run repeated along the line), colour-linked to m and b in the equation. Plotting walks along x, then up y. A tracer shows a value going up to the graph and across to the axis, adding a row to the table. Parabolas, exponentials and V-graphs get family handles (vertex, a) with the parent graph as a ghost and shift arrows. Also: half-plane shading, data points with residual sticks and a fit meter, domain and range brackets, a point that rides the curve to a maximum, and a live discriminant meter. | 4.1–4.4, 5.1, 7.3, 8.2, 8.4, 8.5, 9.3, 11.1–11.4, 12.3, 12.5 |
| **Tile Lab** (`tiles`) | build groups; reveal area regions; group for the GCF | Drag tiles from a tray. Negative tiles are red, and **zero pairs cancel** with a pop. Distributing: build one group, then `×3` copies it, and the copies sort into x-tiles and units. Factoring: drag tiles into a rectangle frame and the side lengths label themselves. Also: a ≠ 1, difference of squares (cut the corner, slide the L), completing the square (missing corner pieces), and build the largest square. | 1.4, 6.2, 6.3, 6.4, 9.2, 10.1, 10.2, 10.3, 12.2 |
| **Function Machine** (`machine`) | predict 3 outputs, pick the rule from 3 buttons | The learner **builds the pipeline** by dragging operation cards (`×3`, `+2`, distractors) into slots, then tests inputs. Each value travels through the boxes, showing every intermediate number (1 → ×3 → 3 → +2 → 5). Modes: f(x) notation and "solve for the input"; relation (one input fanning out to two outputs is flagged); arithmetic and geometric sequences (`+d` or `×r` each term); powers counting down to 2⁰ and 2⁻²; growth year by year. | 1.3, 6.1, 7.1, 7.2, 7.4, 9.1, 9.4 |
| **Bar Model** (`budget`) | sliders and numbers | A **tape diagram**: a fixed-fee block plus per-unit blocks, whose equation is written from the bar in the same colours. Ceiling mode adds a limit line that the bar must not cross. Compare mode puts two plans' bars side by side with a crossing marker on a small graph. | 2.4, 3.4, 5.4 |
| **Phrase Builder** (`translate`) | five hard-coded scenes; choose one of 3 buttons | Scenes come from the config. The sentence is split into phrase chips; tap a phrase and its symbol drops into the equation, with a colour link between words and symbols. First the learner names the unknown. | 0.1 |

### Config contracts per engine (content agents write these; engine agents implement them)
- `balance`: `{ left: string[], right: string[] }`, e.g. `{ left: ['3x', '5'], right: ['20'] }`. Terms are `kx`, numbers, negatives (`−9`), fractions of x (`x/4`), or letter terms (`2l`, `P`). Optional: `solveFor` (default `x`).
- `steps`: `{ example: Example }` or `{ examples: Example[] }` (played one after another, e.g. 12.4's four equations), using `parts` and `alts` on each step.
- `numberline`:
  - `place`: `{ mode, min, max, targets: number[], distance?: boolean }`
  - `inequality`: `{ mode, min, max, rel: '<'|'≤'|'>'|'≥', value }`
  - `solve`: `{ mode, min, max, example: Example }`; the solution set is read from each step's `math`.
  - `interval`: `{ mode, min, max, from, to, closedFrom, closedTo }`
  - `abs`: `{ mode, min, max, center, dist, region: 'eq'|'inside'|'outside', strict? }` (`strict: true` means < or >, with open ends; the default is ≤ or ≥)
- `graph` (every mode also takes optional `x` and `y` ranges, default `[-6, 6]`; in `line` mode with `handles: 'anchor'`, `anchor` is where the anchor handle starts, on the `start` line):
  - `point`: `{ mode, x, y }`
  - `line`: `{ mode, target: Fn, start: Fn, handles: 'intercept'|'anchor', anchor?: [x, y], stairs?: true }`
  - `system`: `{ mode, fixed: Fn, target: Fn, start: Fn }`
  - `tracer`: `{ mode, f: Fn, xs: number[] }`
  - `segments`: `{ mode, path: [x, y][], ask: 'domain'|'range'|'both', increasing? }` (`increasing: true` adds a last stage: mark the x-intervals where the graph rises)
  - `shade`: `{ mode, ineqs: { f: Fn, rel }[], point?: true }`
  - `fit`: `{ mode, points: [x, y][], families: ('line'|'exp'|'quad')[], tolerance }`, where the error is the RMS of the vertical residuals and `tolerance` is the largest RMS accepted
  - `curve`: `{ mode, target: Fn, start: Fn, sliders: string[], points?: [x, y][] }` (`points` are data marks the curve should pass through): the parameters the learner controls. `['a','h','k']` on a `vertex` Fn is a draggable vertex plus an `a` slider; `['p','q']` on a `factored` Fn are two draggable zeros; other letters are plain sliders.
  - `trace`: `{ mode, f: Fn, ask: 'max'|'min', panel?: 'rectangle' }`
  - `discriminant`: `{ mode, start: Fn }`
- `tiles`:
  - `build`: `{ mode, k, x, u }`
  - `combine`: `{ mode, terms: string[] }`
  - `area`: `{ mode, f1: [a, c], f2: [b, d], ask: 'product'|'factors' }`, meaning (ax + c)(bx + d)
  - `gcf`: `{ mode, a, b, k }`
  - `difference`: `{ mode, n }` (x² − n²)
  - `complete`: `{ mode, b }`
  - `square`: `{ mode, n }`, where `n` may be a list played in order (e.g. `[36, 20]`: a perfect square, then one that is not)
- `machine` (an op is `[symbol, number]`, with the symbol one of `'+'`, `'−'` (U+2212), `'×'`, `'÷'`, `'^'`):
  - `discover` and `notation`: `{ mode, ops: [op, value][], cards: [op, value][], name?: 'f' }`
  - `relation`: `{ mode, machines: ({ ops } | { const: number } | { multi: true })[] }`, where `const` always outputs that number and `multi` is the ± square-root machine (9 → 3 or −3; feed it perfect squares)
  - `sequence`: `{ mode, kind: 'arith'|'geom', a1, d|r, classify? }` (`classify: true` adds a last stage: the learner labels the table linear or exponential, with the differences or ratios shown)
  - `power`: `{ mode, base, from, to }`
  - `growth`: `{ mode, start, rate, years }`
- `budget`:
  - `equation`: `{ mode, fixed, per, total }`
  - `ceiling`: `{ mode, per, limit }`
  - `compare`: `{ mode, a: { fixed, per }, b: { fixed, per }, unit: LText }`
- `translate`: `{ scenes: { say: LText, parts: { text: LText, sym?: string }[], unknown: LText, build: string }[] }`

## 7. Every lesson, mapped

The examples' picture is the scene kind used in the worked examples; the figure is the reference picture on the Learn step. Part 1 keeps its lesson text and quizzes; only examples, figure and game change.

| Lesson | Examples' picture | Figure | Game (engine · mode) |
|---|---|---|---|
| 0.1 You Already Use Algebra | bar (4 equal shares of 86) | flow: words → symbols | Phrase Builder |
| 1.1 Integers & Number Line | numberline (hops, distance) | numberline | Number Line · place + distance |
| 1.2 Order of Operations | flow (the PEMDAS ladder, current rule lit) | flow | Expression Lab (tap the part) |
| 1.3 Variables & Expressions | flow (machine values) | flow | Function Machine · discover |
| 1.4 Like Terms & Distributive | tiles | tiles | Tile Lab · build, then combine |
| 2.1 One-Step Equations | balance | balance | Balance Lab |
| 2.2 Two-Step Equations | balance | balance | Balance Lab |
| 2.3 Variables on Both Sides | balance | balance | Balance Lab |
| 2.4 Equations from Word Problems | bar | bar | Bar Model · equation |
| 3.1 Graphing Inequalities | numberline | numberline | Number Line · inequality |
| 3.2 Solving Inequalities | numberline (mirror) | numberline | Number Line · solve |
| 3.3 Compound Inequalities | numberline | numberline | Number Line · interval |
| 3.4 Inequality Word Problems | bar (limit) | bar | Bar Model · ceiling |
| 4.1 Coordinate Plane | plane (walk) | plane | Graph Lab · point |
| 4.2 Slope | plane (stairs) | plane | Graph Lab · line + stairs |
| 4.3 Slope-Intercept Form | plane (stairs from b) | plane | Graph Lab · line + stairs |
| 4.4 Writing Equations from Data | table + plane | table | Graph Lab · tracer |
| 5.1 Solving by Graphing | plane | plane | Graph Lab · system |
| 5.2 Substitution | balance / plane | plane | Expression Lab (substitute, then solve) |
| 5.3 Elimination | plane | plane | Expression Lab (stack and eliminate) |
| 5.4 Systems Word Problems | bar + plane | plane | Bar Model · compare |
| 6.1 Exponent Rules | bar (factors of x) | flow | Function Machine · growth |
| 6.2 Polynomials | area | area | Tile Lab · area (product) |
| 6.3 Factoring the GCF | tiles | tiles | Tile Lab · gcf |
| 6.4 Simple Trinomials | area | area | Tile Lab · area (factors) |
| 7.1 What Is a Function? | mapping | mapping | Function Machine · relation |
| 7.2 Function Notation | flow | flow | Function Machine · notation |
| 7.3 Domain, Range & Graphs | plane (segments, brackets) | plane | Graph Lab · segments |
| 7.4 Arithmetic Sequences | table (differences) + plane | table | Function Machine · sequence (arith) |
| 8.1 Rearranging Formulas | balance (letter blocks) | balance | Balance Lab (letters) |
| 8.2 Point-Slope & Standard Form | plane (anchor, stairs) | plane | Graph Lab · line (anchor) |
| 8.3 Absolute Value | numberline (two arrows) | numberline | Number Line · abs |
| 8.4 Systems of Inequalities | plane (shade) | plane | Graph Lab · shade |
| 8.5 Lines of Best Fit | plane (points, residuals) | plane | Graph Lab · fit (line) |
| 9.1 Zero & Negative Exponents | table (halving) | flow | Function Machine · power |
| 9.2 Square Roots & Radicals | area / tiles (squares) | area | Tile Lab · square |
| 9.3 Exponential Growth & Decay | table (ratios) + plane | plane | Graph Lab · curve (exp) |
| 9.4 Geometric Sequences | table + plane | plane | Function Machine · sequence (geom) |
| 10.1 Special Products | area | area | Tile Lab · area (square) |
| 10.2 Factoring ax² + bx + c | area | area | Tile Lab · area (factors, a ≠ 1) |
| 10.3 Difference of Squares | area (cut and slide) | area | Tile Lab · difference |
| 10.4 Factoring Strategy | flow (checklist) | flow | Expression Lab (pick the move) |
| 11.1 Parabolas | plane (quad) | plane | Graph Lab · curve (quad) |
| 11.2 Vertex Form | plane (ghost parent, arrows) | plane | Graph Lab · curve (vertex) |
| 11.3 Solving by Factoring | plane (zeros) | plane | Graph Lab · curve (factored) |
| 11.4 Max & Min Problems | plane (trace) | plane | Graph Lab · trace |
| 12.1 Square Roots | plane (y = 25 crossing) | plane | Expression Lab |
| 12.2 Completing the Square | area (missing corner) | area | Tile Lab · complete |
| 12.3 Quadratic Formula | plane (three cases) | plane | Graph Lab · discriminant |
| 12.4 Choosing a Method | flow (decision) | flow | Expression Lab (choose the method) |
| 12.5 Linear, Exponential or Quadratic? | table (differences) + plane | table | Graph Lab · fit (3 families) |

## 8. Files and ownership

**New**
- `src/components/scene/`:
  - `SceneView.tsx`, which dispatches on `kind` and animates between consecutive scenes;
  - one file per kind group: `balance.tsx`, `numberline.tsx`, `tiles.tsx` (tiles and area), `plane.tsx`, `table.tsx` (table, flow, mapping), `bar.tsx`.

  The existing drawing pieces move here: `BalanceSvg`, `Plane`/`Line`/`Label`, `AreaModel`, and the figure-only `NumberLine`, `Graph`, `Flow` and `Tiles`.
- `src/components/ops/`:
  - `OpChip`;
  - `Ladder` (lines with focus, strike and new roles, the both-sides row, branches, check row, rewind);
  - the motion CSS;
  - the live announcer.
- `src/components/ExamplePlayer.tsx`, replacing `AnimatedExample.tsx`.
- Part 2 data, one file per unit: `src/data/part2/u7.ts` … `u12.ts`. Each exports its unit (lessons with examples, figure, game config, quiz) and its practice generators.
- `tests/authoring.test.mjs`: the authoring rules from section 5, run over every lesson.
- `docs/AUTHORING.md`: how to write an example, a scene and a game config, with lesson 2.2 as the worked template.

**Changed**
- `types.ts`: the contract in section 5.
- `mathify.ts`: one maths converter instead of two, adding:
  - `\sqrt{…}`;
  - all superscript digits plus ⁻, ⁿ and ˣ;
  - all subscript digits plus ₙ;
  - `±`.
- `topics.ts`: Part 1 retitled; Part 2 added, as "coming soon" until it is finished.
- `Landing.tsx`: lists every available course.
- `LessonPage.tsx`: the examples step uses the player; the tutor reads the new examples.
- `LessonFigure.tsx`: renders `lesson.figure`.
- The eight engines.
- `practice.ts`: merges each unit's generators.

## 9. Waves and agents

Before anything starts, take a snapshot of the code tree to `.snapshots/`. There is no git here.

**Wave 0: me, contract first**
- Fix the six bits of text (done).
- Merge and extend the maths converter, with tests.
- Add the types from section 5.
- Lay out the Part 2 unit files and the registry entry; make the landing page list every course.
- Write the content test.
- Write the shared brief for agents.

**Wave 1: 1 agent, the design lead**

This agent builds the visual language and the reference implementations everything else copies:
- the scene and ops components;
- the example player;
- data-driven figures;
- **Balance Lab** and **Expression Lab** redesigned;
- three Part 1 lessons converted completely as pilots: 2.2 (balance), 1.2 (order of operations) and 4.3 (graph), each with 3 examples, a figure and its game;
- `docs/AUTHORING.md`.

*Gate:* I review the screens in English and Spanish at 1440 and 390 before anything scales up.

**Wave 2: 6 agents in parallel**

| Agent | Owns |
|---|---|
| Graph Lab | `graph` engine + `scene/plane.tsx` (curves, shading, stairs, tracer, fit, brackets, trace, discriminant) |
| Number Line + Machine | `numberline` and `machine` engines + `scene/numberline.tsx` and `scene/table.tsx` (table, flow, mapping) |
| Tiles + Bar + Phrases | `tiles`, `budget` and `translate` engines + `scene/tiles.tsx` and `scene/bar.tsx` |
| Part 2 content A | `part2/u7.ts`, `u8.ts` |
| Part 2 content B | `part2/u9.ts`, `u10.ts` |
| Part 2 content C | `part2/u11.ts`, `u12.ts` |

- **Engine agents** land the static picture features first and say so in a progress file, so content agents can see their scenes render.
- **Content agents** work in this order:
  1. lesson text and quizzes;
  2. examples and figures;
  3. game configs, written against the contracts in section 6;
  4. a check that every game in their units can be completed, once the engines land.

**Wave 3: 4 agents**

| Agent | Owns |
|---|---|
| Retrofit A | Part 1 units 1–2 (0.1–2.4) |
| Retrofit B | Part 1 units 3–4 |
| Retrofit C | Part 1 units 5–6 |
| Verifier | independent: re-solves every Part 2 quiz answer, example and generator, and completes every game; then does the same for the retrofitted Part 1 examples |

Retrofit agents convert the existing examples (the worked example plus the two extras) into the new format with pictures, add each lesson's figure, and move each game to its new config. Lesson text and quizzes stay as they are.

**Wave 4: me**
- Delete the old example data, the figure switch and the hard-coded engine scenes.
- Make `examples` and `figure` required.
- Turn Part 2 on.
- Run the full test, lint and type check.
- Do an end-to-end tour in English and Spanish at desktop and phone sizes, with screenshots of every lesson's examples and game.
- Update the README.
- Then ask you before deploying.

**Checks every agent runs**
- Type check and lint clean.
- `npm test`, which includes the content test.
- Its own isolated server.
- Screenshots in English at 1440 and Spanish at 390.
- Keyboard-only completion of its games.
- Reduced motion checked.

## 10. Risks

- **Wrong maths in new content.** Content agents check their own work, the verifier checks independently, and the content test catches structural slips. The redesign found real errors in Part 1, so this is not hypothetical.
- **Eight engines redesigned at once can drift apart.** Wave 1 sets the reference and I gate it; every engine must use the shared scene and ops components.
- **MathJax cost.** The ladder typesets per token, so long ladders on phones may be slow. The design lead measures it, and if it is slow, typesets whole lines and highlights with TeX classes instead.
- **One shared tree without git.** Same arrangement as last time: strict file ownership, contracts frozen before parallel work, a snapshot first.
- **Retrofit changes Part 1 games under current learners.** Saved progress is unaffected: lesson ids, the "interactive done" flag and quiz scores are unchanged. The live app only changes when you approve the deploy.
