# 701 / 597: the bulb rule, a mock-up

Date: 2026-12-04. Status: **decided and built (#733): option A, `text` and the swing and bend cells as bulbs**, the meter's room as the detail mock-up's A. The sheet and probe below are the record of the choice; in them `today` is the graph *before* #733 (the gallery's `today` column now draws the bulbs). Issues: #701 (item 3), #597.

The shared rule: *a cell read only through one host's attribute is a bulb on it.* Two cases: the bar template's text cell `bar_meter` (#597, ruled "by mock-ups") and a share that is a cell's, `swing=16n:&groove` (#701 item 3). Three options, drawn with the real graph (`node tools/gallery.mjs bulbs`) and measured over the library (`PROBE=1 npx vitest run tools/probe/bulbs.test.ts`):

- **today**: every cell is a node.
- **text**: `bar_meter` (the meter's own text cell, port `braid`) folds into `&bar`: no node, no wire.
- **text+attributes**: also the cells on the `swing` and `bend` ports (`&swing`, `&lean`) become bulbs on the bar's wheel. `tempo` (port `step`) stays a node: it is read by more than the meter.

![overview](701-bulbs-overview.jpg)

Close-ups at 3× on the bar (today | text | text+attributes): [swing](701-bulbs-close-swing.jpg), [funk](701-bulbs-close-funk.jpg), [twelve](701-bulbs-close-twelve.jpg). The bulbs in the third column are drawn as stalk, disc and name over the real wheel, **too large and unplaced** (the real ones follow `subwheels.ts`); they show where, not how.

## The rule exists already (found 2026-12-04)

Decisions 014 and 021 (`src/layout/subwheels.ts`) already draw *a cell with one reader as a bulb on it*: four rules (section on its table, read head on its tape, voice on its kit, splice on its braid). All 77 cells this note moves (68 `bar_meter`, 7 `swing`, 2 `lean`) have exactly one reader, the meter. None is taken because of the rule's host and port, not its idea: the splice rule wants a **track** as host (`isTrack` excludes meters) and a **`braid`** edge (`swing` and `bend` are attributes), and `MeterWheel` has no room for bulbs (`reach`) or place for them (`at`). So this is a fifth rule, "a cell only a meter's own attribute reads, on its meter", not a new idea: the node count falls by the same mechanism as 014's 102 of 941.

## The wheel's bulb room, in detail

`node tools/gallery.mjs bulb-detail` draws the real wheel (`MeterMock`, 148 px) with the bulbs as an overlay in the wheel's own pixels, three ways, on swing, aksak and twelve, and swing running. A bulb is its cell: the swing's disc carries the swing ring's own long and short arc at the share it leans, the meter's text a chip with the text as written (`4/4`, `2+2+3`: it is what the hub's `4/bar` and the beats already say), any other cell (`&lean`) a plain disc named. Twelve's meter is hand-written, so it has no text chip.

![A at its place, B docked below, C on the rim; swing, swing running, aksak, twelve](701-bulbs-detail.jpg)

| | room past the rim | a bulb sits | reads as |
|---|---|---|---|
| A · at its place | 38 px all round | where its value is (the swing at the first pair's split, the text at the bar's start) | the bulb says which part of the bar it leans; stalks cross the beat numbers |
| B · docked below | 38 px, one side | in a row under the wheel, clear of the hand and the beats | tidy and predictable, but a bulb is no longer *at* anything |
| C · on the rim | 12 px | a dot on the beats' arc, named beside it | smallest; the cell's value only shows when opened |

Seen: A is the bulb rule's own picture (decision 014: a bulb sits at its time), and the cost is where two bulbs meet at one angle (a swing at the first split and the text at the start are 0.17 turn apart: fine); B keeps the graph's room cheap to reserve (`reach` below, as a tape's heads); C leaves the least to lay out round, and the least to read. The overlay's disc, chip and stalk are the mock-up's own drawing; the app's bulb would take the track bulb's (`track.ts`).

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

Built in #733 (option 3, placed as detail A).
