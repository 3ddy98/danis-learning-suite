# Authoring worked examples, pictures and games

How to write the new lesson content (`examples`, `figure`, scenes) and how a game uses the same pieces. The types are in
`src/types.ts`; the rules below are checked by `node --test tests/authoring.test.mjs` (run it with `STRICT_CONTENT=1`
while you write). Lessons 2.2 (`src/data/curriculum2.ts`), 1.2 (`curriculum.ts`) and 4.3 (`curriculum3.ts`) are the
finished references: copy their shape.

## 1. A worked example

An example is a start line, 2 to 5 moves, a check row and the answer. Each move says **what** it does (`op`, `do`),
**where** (`focus`), **how** (`sym`) and gives the **result** (`math`), plus **why** it is allowed.

```ts
{
  title: L('Solve 3x + 5 = 20', 'Resuelve 3x + 5 = 20'),
  start: '3x + 5 = 20',
  scene: { kind: 'balance', left: ['3x', '5'], right: ['20'] },          // the picture before any move
  steps: [
    {
      op: 'both', do: L('Subtract 5 from both sides', 'Resta 5 en ambos lados'), sym: '−5', focus: '+ 5', math: '3x = 15',
      why: L('The 5 was added to 3x. Taking 5 off both pans removes it and keeps the scale level.', '…'),
      scene: { kind: 'balance', left: ['3x'], right: ['15'], leave: [['5'], ['5']] },   // the picture after the move
      alts: [
        { do: L('Divide both sides by 3', '…'), why: L('Allowed, but it splits the 5 as well: x + 5/3 = 20/3. …', '…') },
        { do: L('Subtract 5 from the left side only', '…'), why: L('Then the sides are no longer equal and the scale tips. …', '…') },
      ],
    },
    {
      op: 'both', do: L('Divide both sides by 3', 'Divide ambos lados entre 3'), sym: '÷3', focus: '3x', math: 'x = 5',
      why: L('3x is three equal groups of x. Sharing both pans into 3 equal groups leaves one x balancing 5.', '…'),
      scene: { kind: 'balance', left: ['x'], right: ['5'], groups: 3 },
      alts: [ … ],
    },
  ],
  check: { math: '3(5) + 5 = 20', why: L('Put 5 back in for x: 3 × 5 + 5 = 15 + 5 = 20, the same as the right side.', '…') },
  answer: L('x = 5', 'x = 5'),
}
```

The lesson gets `examples: [main, second, third]` and a `figure`. The main example is the lesson's old worked example,
converted and improved; the other two replace the lesson's entry in `src/data/examples.ts`, which you then delete.
Lessons built with a helper keep it and add the new fields beside it: `{ ...mk({ … }), examples: X, figure: Y }`.

What the player does with it: before every move the learner picks from three chips (the right `do` plus the `alts`,
topped up from other moves), a wrong pick shows its `why`, and "Just show me" is always there. The ladder draws the
focus boxed, the `sym` under both sides, strikes what cancels, and the new line drops in with what changed underlined.

### Choosing each field

- **`op`**: the kind of move, which sets its chip icon.
  - `both`: the same operation on both sides.
  - `evaluate`: work out a part.
  - `substitute`: put a value or expression in.
  - `distribute`, `combine` (like terms), `factor`.
  - `rewrite`: the same thing in another form, such as reading m and b.
  - `split`: ± or a zero product gives two branches.
  - `eliminate`: add or subtract equations.
  - `graph`: plot or read a picture.
  - Never use `check` as a step's op; it is the check row's chip.
- **`do`**: the move in words, as an instruction: "Subtract 5 from both sides", "Evaluate the exponent: 2² = 4". It is
  also the text of the right chip, so it must read well next to the `alts`.
- **`focus`**: the exact text of the part of the **previous** line the move acts on, with its spaces.
  - Write `'+ 5'` (the sign belongs to the term), `'3x'`, `'2²'`, `'4 × 4'`, `'b = 1'`.
  - It is boxed. For `both` with a `+`/`−` symbol it is also struck out, because that is the term that cancels.
  - A focus across the `=` is drawn as one box.
- **`sym`**: the move in symbols, drawn under each side for `both`: `'−5'`, `'+3'`, `'÷3'`, `'×3'`, `'×(−1)'`.
  - For `eliminate` it is the operation between the equations (`'+'` or `'−'`).
  - Leave it out for other ops; their chip shows the focus instead.
- **`math`**: the whole line after the move, maths only.
  - Use it for an equation, an expression, a point list (`'(0, 1) → (1, 3) → (2, 5)'`) or a system (`'m = 2, b = 1'`, which stacks).
- **`why`**: one sentence on why the move is allowed, or why now. Name the rule, not the arithmetic.
- **`alts`**: up to two **tempting** wrong moves (the ones learners really make), each with why it is wrong or worse.
  - "Allowed but worse" is a fine reason; say what it would give.
- **`parts`** (games only): the chunks of the previous line the learner can tap, one of which equals `focus`.
  - Use operators to tell overlapping moves apart: in `3 + 4 × 2²`, `['+', '×', '2²']` means add first, multiply first, or the exponent.
  - A wrong part shows the alt at the same position among the wrong parts: `parts: ['+', '×', '2²']` with focus `'2²'` maps `+` to `alts[0]` and `×` to `alts[1]`.
- **`scene`**: the picture **after** the move. Leave it out when nothing changes.
- **`check`**: the answer put back into the start line, as one line of maths, plus a `why` that does the arithmetic in words.

### Common slips

- `focus` must occur in the previous line, character for character, including the spaces and the `−`.
- `math` has no words: a run of three letters fails the test (GCF and MCD are allowed). Words go in `do` and `why`.
- Minus is `−` (U+2212), never a hyphen, in `math`, `focus`, `sym`, scenes and text.
- Two branches go in one line separated by `' | '`: `'x = 8 | x = −2'`. A system separates equations with `', '`.
- `parts` must include `focus` and must not overlap.
- At most two `alts`. Every `do`, `why`, title and answer is in English and natural Spanish.
- Solve every line yourself and check it by script: every line of an equation must hold at the answer.

## 2. Pictures (scenes)

A scene is one picture of the maths. `SceneView` (`src/components/scene/SceneView.tsx`) draws it; unknown fields are
ignored. Every scene takes `label?: LText`, its text alternative. Without one, a sentence is generated from the fields.
The motion between consecutive scenes is written in the scene itself, so the next scene animates the move.

Colours: letters and x-terms are teal (`accent`), constants amber (`accent2`), the current focus is dashed, and removed
things are struck. `Tone` is one of `accent`, `accent2`, `good`, `bad`, `muted`, `ink`. `Txt` is a maths string or
`L(en, es)` words.

### balance

```ts
{ kind: 'balance', left: ['3x', '5'], right: ['20'] }
{ kind: 'balance', left: ['3x'], right: ['15'], leave: [['5'], ['5']] }
{ kind: 'balance', left: ['4x'], right: ['20'], arrive: [['3'], ['3']], leave: [['−3'], []] }
{ kind: 'balance', left: ['x'], right: ['5'], groups: 3 }
```

- `left` and `right` are the pans **after** the move.
  - Small whole letter terms (`2x` to `6x`) are drawn as separate blocks.
  - Numbers are one weight. Negatives are dashed.
- `leave`: what floats off each pan, struck out.
- `arrive`: what drops in, marked with "+".
- `groups: k`: both pans are shared into k groups and one is kept. `left` and `right` hold one group; the others are ghosted.
- `tilt`: `-1` (left pan down), `0` or `1`.

### numberline

```ts
{ kind: 'numberline', min: -6, max: 6, points: [{ v: -4, label: '−4' }, { v: 2, open: true, tone: 'accent2' }],
  shade: [{ from: 2, tone: 'accent' }], hops: [{ from: -4, to: 2, label: '+6' }], spans: [{ from: 0, to: 2, label: '2' }] }
```

- `shade` with no `to` (or no `from`) runs off the end with an arrow.
- `hops` are labelled arcs; `spans` are measured brackets.
- `mirror` is in the contract but not drawn yet.

### tiles and area

```ts
{ kind: 'tiles', groups: [{ x: 2, u: 3 }, { x: 2, u: 3 }], result: '4x + 6' }
{ kind: 'area', rows: ['x', '3'], cols: ['x', '2'], cells: [['x²', '2x'], ['3x', '6']], focus: [[1, 1]], missing: [[0, 1]] }
```

- In `tiles`, `nx2`, `nx` and `nu` are negative tiles (red).

### plane

```ts
{ kind: 'plane', x: [-3, 5], y: [-2, 6],
  fns: [{ f: { type: 'line', m: 2, b: 1 }, label: 'y = 2x + 1' }],
  points: [{ x: 0, y: 1, label: 'b', tone: 'accent2' }],
  stairs: { x: 0, y: 1, run: 1, rise: 2, count: 2 } }
```

- `fns` takes every `Fn` type: `line`, `quad`, `vertex`, `factored`, `exp` and `abs`.
  - Each curve is sampled and clipped to the window.
  - `ghost` draws a faint parent graph; `dashed` and `from`/`to` limit it.
- `stairs` draws run and rise steps with labels.
- `walk: { x, y }` draws the path along x, then up y.
- `segments` are straight pieces.
- `yScale` is the y grid step, for data with big y values.
- `shade`, `trace`, `residuals` and `brackets` are in the contract and ignored for now (Graph Lab adds them).

### table, flow, mapping

```ts
{ kind: 'table', head: ['x', 'y'], rows: [['0', '1'], ['1', '3'], ['2', '5']], focus: { col: 1 }, diffs: [{ label: L('change', 'cambio'), values: ['+2', '+2'] }] }
{ kind: 'flow', nodes: [{ label: L('Exponents', 'Exponentes'), value: '2² = 4' }, { label: L('Multiply and divide', 'Multiplica y divide') }], focus: 0 }
{ kind: 'mapping', inputs: ['1', '2', '3'], outputs: ['4', '5'], arrows: [[0, 0], [1, 1], [2, 1]], flag: [] }
```

- `flow` is a top-to-bottom list; the `focus` node is lit (1.2 uses it for the order of operations).
- In `mapping`, `flag` lists inputs drawn in red, such as an input with two outputs.

### bar

```ts
{ kind: 'bar', bars: [{ parts: [{ label: L('fee', 'cuota'), size: 20, tone: 'accent2' }, { label: '10m', size: 50, tone: 'accent', unknown: true }] }],
  total: { size: 70, label: '$70' }, limit: { size: 80, label: L('budget', 'presupuesto') } }
```

## 3. A figure

`figure: { scene, caption }` is the lesson's reference picture, shown on every step under "How to read it".

- Pick the one picture that explains the lesson; it is usually the main example's start or end scene.
- The caption says how to read it in one or two sentences. It is not a summary of the lesson.

```ts
figure: {
  scene: { kind: 'balance', left: ['3x', '5'], right: ['20'] },
  caption: L('Both pans weigh the same. Take 5 off both pans, then share each pan into 3 equal groups: one x balances 5.', '…'),
}
```

## 4. Engines: the pattern (Balance Lab is the reference)

Every redesigned game is built from the same three pieces, so a learner sees one language everywhere.

1. **The picture** is a scene component. Interactive games draw it with the scene's drawing component and pass items
   that can be tapped. For example, `BalanceDraw` from `src/components/scene/balance.tsx` takes `PanItem[]` with
   `take`, `pulse` and `shake`.
2. **The move log is the `Ladder`** (`src/components/ops/Ladder.tsx`): `start` plus one `Move`
   (`{ op?, do?, sym?, focus?, math }`) per learner move, and `check` when the game ends.
   - It needs only `math`; `op` and `do` add the chip and words.
   - Pass `onRewind` to let past lines undo, and `parts`/`onPart`/`shake` to make the last line tappable.
3. **The announcer**: `<Announce text=… />` (`src/components/ops/Announce.tsx`) says every move ("Subtract 5 from both
   sides. Now: 3x = 15."). Feedback and refusals go in the engine's `Feedback` line.

How each piece behaves:
- **Layout**: `.ops-lab > .ops-stage > .ops-stage-work` (the ladder) and `.ops-stage-pic` (the picture and the tools).
  The picture is on top on a phone and on the right when there is room.
- **Wrong moves**: refused with a reason and nothing changes. The item shakes, and the reason names the rule.
- **Ending**: when the goal is met, the ladder stays as "what you did", the check row is added, and the engine calls `finish()`.
- **Pure logic**: it goes in a `.ts` module with a test (see `src/components/scene/logic.ts` and `tests/ops.test.mjs`).

Other shared pieces: `OpChip` (a move as a dark pill), `MoveChoices` (pick the next move from chips) and `Maths` (a
short maths string coloured like the ladder). The Expression Lab (`steps`) is a second worked reference: it plays an
`Example` with `parts` and `alts`.
