# 701 / 597: the bulb rule, a mock-up

Date: 2026-12-04. Status: open, **waits for the owner's choice**. Issues: #701 (item 3), #597.

The shared rule: *a cell read only through one host's attribute is a bulb on it.* Two cases: the bar template's text cell `bar_meter` (#597, ruled "by mock-ups") and a share that is a cell's, `swing=16n:&groove` (#701 item 3). Three options, drawn with the real graph (`node tools/gallery.mjs bulbs`) and measured over the library (`PROBE=1 npx vitest run tools/probe/bulbs.test.ts`):

- **today**: every cell is a node.
- **text**: `bar_meter` (the meter's own text cell, port `braid`) folds into `&bar`: no node, no wire.
- **text+attributes**: also the cells on the `swing` and `bend` ports (`&swing`, `&lean`) become bulbs on the bar's wheel. `tempo` (port `step`) stays a node: it is read by more than the meter.

![overview](701-bulbs-overview.jpg)

Close-ups at 3× on the bar (today | text | text+attributes): [swing](701-bulbs-close-swing.jpg), [funk](701-bulbs-close-funk.jpg), [twelve](701-bulbs-close-twelve.jpg). The bulbs in the third column are drawn as stalk, disc and name over the real wheel, **too large and unplaced** (the real ones follow `subwheels.ts`); they show where, not how.

## The rule exists already (found 2026-12-04)

Decisions 014 and 021 (`src/layout/subwheels.ts`) already draw *a cell with one reader as a bulb on it*: four rules (section on its table, read head on its tape, voice on its kit, splice on its braid). All 77 cells this note moves (68 `bar_meter`, 7 `swing`, 2 `lean`) have exactly one reader, the meter. None is taken because of the rule's host and port, not its idea: the splice rule wants a **track** as host (`isTrack` excludes meters) and a **`braid`** edge (`swing` and `bend` are attributes), and `MeterWheel` has no room for bulbs (`reach`) or place for them (`at`). So this is a fifth rule, "a cell only a meter's own attribute reads, on its meter", not a new idea: the node count falls by the same mechanism as 014's 102 of 941.

## Numbers

Flow layout, 99 pieces × 3 seeds, means. Bulbs take room round the wheel in the app and the probe gives them none, so savings are an upper bound.

| option | nodes | crossings | cost | pieces changed |
|---|---|---|---|---|
| today | 1991 | 181.3 | 383.4 | 0 |
| text | 1923 | 162.6 | 360.0 | 68 |
| text+attributes | 1914 | 162.9 | 362.6 | 70 |

| piece | today (nodes / crossings) | text | text+attributes |
|---|---|---|---|
| patchbay | 25 / 0 | 24 / 0 | 24 / 0 |
| swing | 31 / 0 | 30 / 0 | 29 / 0 |
| twelve | 22 / 0 | 22 / 0 (no `bar_meter`) | 21 / 0 |
| funk | 28 / 0.7 | 27 / 0 | 26 / 0 |
| aksak | 23 / 1 | 22 / 0.3 | 21 / 0 |
| electroswing | 55 / 21 | 54 / 10.7 | 53 / 9.7 |

## Reading

- `text` carries almost all the gain: 68 nodes of the library's 77 saved, crossings −10 %, and it is the less risky half (one cell per piece, always the same, never edited by hand: it is the template's).
- Adding swing and bend cells saves 9 nodes more and nothing in crossings; their value is that the wheel then shows the swing's source, and `swing=16n:&groove` gets a place to be drawn.
- Cost of the bulb: a fifth rule in `subwheels.ts`, and a bulb on `MeterWheel`, which has none today.

## Choice for the owner

1. today (close both issues' rule as "no")
2. **text** only (recommended: the measured gain, the least new drawing)
3. text + attributes (2, plus the swing/bend cells as bulbs; waits on bulb placement round the wheel)

Not built in the app.
