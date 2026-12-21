<script lang="ts">
  /**
   * The piano roll's key column: one on-screen key per row, aligned with the rows, top the highest, drawn and played by
   * cell-ui's `Keys` down a roll (its decision 011: a finger each, a finger sliding striking each key it crosses, the
   * arrows moving between keys, every key let go when the column goes, so no note is left sounding). A key reports
   * press and release (a live note on the cell's voice, through `studio.keys`) and lights while held; each wears its
   * row's colour as a dot, in the roll's own surfaces rather than a piano's (`--cell-ui-key-*` mapped here).
   */
  import { Keys, keysDown } from '@yggi/cell-ui/widgets';
  import type { Struck } from '@yggi/cell-ui/ui';
  import type { Row } from '../layout/roll';

  let {
    rows,
    rowHeight,
    held,
    colourOf,
    onpress,
    onrelease,
  }: {
    /** Top to bottom: the highest row first. */
    rows: readonly Row[];
    rowHeight: number;
    /** Rows sounding now (pressed here, or held from elsewhere): lit. */
    held: ReadonlySet<number>;
    colourOf: (row: Row) => string;
    onpress: (value: number) => void;
    onrelease: (value: number) => void;
  } = $props();

  const keys = $derived(keysDown(rows.map((r) => ({ note: r.value, label: r.label, black: r.black, first: r.index === 0 }))));
  const byValue = $derived(new Map(rows.map((r) => [r.value, r])));
  // every key wears its row's colour as a dot, as the wheel's steps do
  const marked = $derived(new Set(rows.map((r) => r.value)));
  const name = (value: number) => `Play ${byValue.get(value)?.label ?? value}`;
  const colour = (value: number) => {
    const row = byValue.get(value);
    return row ? colourOf(row) : 'currentColor';
  };
  const strike = (e: Struck) => (e.on ? onpress(e.note) : onrelease(e.note));
</script>

<div class="roll-keys">
  <Keys direction="down" {keys} sounding={held} {marked} {name} colourOf={colour} onnote={strike} height="{rows.length * rowHeight}px" />
</div>

<style>
  /* the roll's own surfaces: a row's key in the sheet's ground, a black key's darker, its name in the text's ink */
  .roll-keys {
    display: flex;
    flex: none;
    --cell-ui-key-white: var(--surface-2);
    --cell-ui-key-black: var(--code-bg);
    --cell-ui-key-name: var(--text);
    --cell-ui-key-name-black: var(--text);
  }
</style>
