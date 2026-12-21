<script module lang="ts">
  import { RollHistory } from './rollHistory';
  /** The roll's edits, by piece and cell: kept while the sheet comes and goes (it is remade as the program is). */
  const history = new RollHistory();
</script>

<script lang="ts">
  /**
   * The piano roll of a braid cell (#211): its steps across, its rows up (the table's entries over the laps), the notes
   * as bars. A tap toggles a note, a drag right holds it, notes in one column are a chord; the arrows, Enter, Space,
   * Delete and Shift+arrows do the same from the keyboard. Every edit rewrites the cell's line (`edit.setBraid`), or, for a
   * braid left free (`free(0 2 4 ~)`, #210), is held in its place as a take is, until Keep (`ctx.setFree`); its Undo
   * (Ctrl/⌘+Z on the roll) writes back the braid an edit replaced. The model is `layout/roll.ts`; the grid is cell-ui's
   * `StepGrid` (its gestures, its drawing, its sideways scroll), its edits applied to the model's columns (`applyEdit`),
   * a drag's once on letting go, as each is a rewrite. Under `legato=` (cells v0.4.0: the line's own, or its meter's for
   * its level) a note is drawn twice: its held length, faint, the bar you edit, and over it what sounds, that share of it.
   */
  import { SvelteSet } from 'svelte/reactivity';
  import { StepGrid } from '@yggi/cell-ui/widgets';
  import type { StepCell } from '@yggi/cell-ui/dsp';
  import { getGraphContext } from './context';
  import RollKeys from './RollKeys.svelte';
  import { palette } from './palette';
  import { lineShare } from '../layout/meters';
  import { declWords, setBraid, spansLines } from '@yggi/cells/edit';
  import {
    applyEdit,
    columnAt,
    frameOf,
    freeBraidOf,
    ghostsOf,
    readBraid,
    rolls,
    rowRange,
    rowsFor,
    tableOf,
    toBraid,
    tooWide,
    MAX_ROWS,
    type Roll,
    type RollEdit,
    type Row,
  } from '../layout/roll';

  let {
    name,
    source,
    piece = 0,
    onedit,
    held = new Set<number>(),
    onpress,
    onrelease,
  }: {
    name: string;
    source: string;
    /** Which piece is open (the library's count of pieces opened): Undo is kept per piece. */
    piece?: number;
    /** Write a changed source (the sheet's: an edit of the code). */
    onedit: (source: string) => void;
    /** Rows held from elsewhere (MIDI in): lit on the keys. */
    held?: ReadonlySet<number>;
    /** A key pressed and let go: a live note on the cell's voice (#207). Without them the keys only light. */
    onpress?: (value: number) => void;
    onrelease?: (value: number) => void;
  } = $props();

  const ctx = getGraphContext();
  const ROW = 16;
  const MIN_COL = 14;

  const shown = $derived(rolls(ctx.program, name));
  const table = $derived(tableOf(ctx.program, name));
  const words = $derived(shown && !spansLines(source, name) ? declWords(source, name) : null);
  // a braid left free: its steps as they play (a take held, else as written), its edits held
  const free = $derived(words ? freeBraidOf(ctx.program, name) : null);
  const braidWords = $derived(free ? free.words : (words?.braid ?? null));
  const read = $derived.by(() => {
    if (!braidWords) return null;
    const r = readBraid(braidWords);
    // (notes spread wider than the roll draws: refused, not drawn as thousands of rows)
    const wide = r.ok ? tooWide(r.roll, table.perLap) : null;
    return wide ? { ok: false as const, problem: wide } : r;
  });
  const roll = $derived(read?.ok ? read.roll : null);
  const kit = $derived(!!table.table?.kit);
  const frame = $derived(frameOf(ctx.program, name, roll?.length ?? 0));

  // the rows: tonic to octave, widened to every note, and laps more when asked
  let more = $state({ below: 0, above: 0 });
  const range = $derived(roll ? rowRange(roll, table.perLap, kit, more) : ([0, 12] as [number, number]));
  const lo = $derived(range[0]);
  const hi = $derived(range[1]);
  const n = $derived(hi - lo + 1);
  const roomForLap = $derived(n + table.perLap <= MAX_ROWS);
  /** Top to bottom. */
  const rows = $derived(rowsFor(ctx.program, name, ctx.shifts, lo, hi).reverse());
  const values = $derived(rows.map((r) => r.value));
  const colourOf = (row: Row) => (row.root ? palette('pitch', row.position, { cycle: ctx.program.cells.get(row.root)?.cycle ?? 12 }) : palette('level', 0.7));
  // (each row's colour, the notes' and the ghosts' alike; a lap's first row lined below)
  const marks = $derived({ rowColours: new Map(rows.map((r) => [r.value, colourOf(r)])), ghosts: 0.28 });
  const laps = $derived(rows.filter((r) => r.index === 0).map((r) => r.value));
  // (legato=: the share of its held length each note sounds; null when a cell of shares varies it from note to note)
  const share = $derived(lineShare(ctx.program, name)?.share ?? 1);
  const ghosts = $derived<StepCell[]>(
    roll
      ? ghostsOf(ctx.program, name, frame.steps)
          .filter((g) => g.row >= lo && g.row <= hi)
          .map((g) => ({ row: g.row, step: g.start, length: g.len }))
      : [],
  );
  const cells = $derived<StepCell[]>(roll ? roll.columns.flatMap((c) => c.rows.map((row) => ({ row, step: c.start, length: c.len }))) : []);
  // the bars, and the beats within them (a cell with neither: a line every step's beat of 1)
  const groups = $derived.by(() => {
    const beat = frame.beat ?? (frame.bar ? null : 1);
    return beat ? [beat] : undefined;
  });

  // the playhead: the heard step, from the transport's clock (ctx.heads), while playing or paused
  const local = $derived(ctx.state === 'stopped' ? null : (ctx.heads.cells.get(name)?.local ?? null));
  const heard = $derived(local === null || !roll?.length ? undefined : Math.floor(local) % roll.length);

  // ---- writing: every edit is a rewrite of the line; Undo writes back the braid an edit replaced (this cell's only:
  // edits elsewhere in the code meanwhile stay), while the braid is still what the roll wrote
  let version = $state(0);
  const written = $derived(braidWords?.join(' ') ?? '');
  const commit = (tokens: readonly string[]) => (free ? ctx.setFree(free.spec, tokens.join(' ')) : onedit(setBraid(source, name, tokens)));
  const canUndo = $derived((void version, history.canUndo(piece, name, written)));
  function write(next: Roll) {
    if (!roll || !braidWords) return;
    const tokens = toBraid(next);
    if (tokens.join(' ') === written) return;
    history.push(piece, name, braidWords, tokens.join(' '));
    version++;
    commit(tokens);
  }
  function undo() {
    const before = history.undo(piece, name, written);
    if (!before) return;
    version++;
    commit(before);
  }
  const edit = (e: RollEdit) => roll && write(applyEdit(roll, e));
  // (the grid leaves Ctrl/⌘ keys to the page: Undo is the roll's)
  function key(e: KeyboardEvent) {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      undo();
    }
  }

  // ---- the keys: pressed here or held from elsewhere
  const pressed = new SvelteSet<number>();
  // (with live keys wired the keys' own state is the truth: a key let go from elsewhere goes dark though a pointer is still down)
  const lit = $derived(onpress ? new Set(held) : new Set([...held, ...pressed]));
  const press = (v: number) => (pressed.add(v), onpress?.(v));
  const release = (v: number) => (pressed.delete(v), onrelease?.(v));

  // ---- what the cursor is on, as a screen reader hears it
  const describe = (value: number, step: number) => {
    if (!roll) return '';
    const row = rows.find((r) => r.value === value);
    const c = columnAt(roll, step);
    const what = c?.rows.includes(value)
      ? `a note${c.len > 1 ? `, held ${c.len} steps` : ''}${c.rows.length > 1 ? `, in a chord of ${c.rows.length}` : ''}`
      : step >= roll.length
        ? 'past the end'
        : 'empty';
    return `&${name}: Step ${step + 1} of ${roll.length}, ${row?.label ?? value}: ${what}. Arrows move, Enter or Space toggles a note, Delete removes it, Shift and arrows hold it longer or shorter.`;
  };

  let width = $state(300);
  let focused = $state(false);
  const tapHint = $derived(
    'Tap to add or take away a note, drag right to hold it. Notes in one column are a chord.' + (frame.steps * MIN_COL > width + 1 ? ' Two fingers scroll it sideways.' : ''),
  );
  const keyHint = 'Arrows move, Enter or Space toggles a note, Delete removes it, Shift and arrows hold it longer or shorter, Ctrl+Z undoes.';
</script>

{#if shown && words}
  <section class="roll" aria-label="Piano roll">
    <header>
      <h3>Piano roll</h3>
      {#if roll}
        <span class="laps">
          <button class="unstyled" type="button" onclick={undo} disabled={!canUndo}>Undo</button>
          {#if !kit}
            <button class="unstyled" type="button" onclick={() => (more.above += 1)} disabled={!roomForLap} aria-label="Show a lap more above">+ above</button>
            <button class="unstyled" type="button" onclick={() => (more.below += 1)} disabled={!roomForLap} aria-label="Show a lap more below">+ below</button>
          {/if}
        </span>
      {/if}
    </header>
    {#if read && !read.ok}
      <p class="hint">Not editable in the roll: {read.problem}. Change it on the wheel or in the code.</p>
    {:else if roll}
      <div class="body">
        <RollKeys {rows} rowHeight={ROW} held={lit} {colourOf} onpress={press} onrelease={release} />
        <!-- svelte-ignore a11y_no_static_element_interactions (Ctrl/⌘+Z from the grid inside, which is the application) -->
        <div class="grid" style:height="{n * ROW}px" bind:clientWidth={width} onkeydown={key} onfocusin={() => (focused = true)} onfocusout={() => (focused = false)}>
          <StepGrid
            rows={values}
            steps={frame.steps}
            {cells}
            {ghosts}
            {groups}
            bar={frame.bar ?? undefined}
            rowLines={laps}
            end={roll.length}
            {share}
            {heard}
            keys="none"
            name={(v: number) => rows.find((r) => r.value === v)?.label ?? String(v)}
            {describe}
            onedit={edit}
            commit="release"
            {marks}
            colour="pitch"
            label="Piano roll"
            minStep={MIN_COL}
            touch="pan-y"
          />
        </div>
      </div>
      <p class="hint" aria-live="polite">
        {#if roll.length === 0}Blank: it plays its table. A note written here makes it a braid.{:else if focused}{keyHint}{:else}{tapHint}{/if}
      </p>
    {/if}
  </section>
{/if}

<style>
  .roll {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding-top: 10px;
    border-top: 1px solid var(--line);
  }
  header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
  }
  h3 {
    margin: 0;
    font: 600 13.5px var(--font-ui);
    color: var(--text);
  }
  .laps {
    display: flex;
    gap: 4px;
  }
  .laps button {
    padding: 4px 6px;
    border-radius: 6px;
    font: 600 12.5px var(--font-ui);
    color: var(--text-muted);
  }
  .laps button:hover {
    color: var(--accent);
  }
  .laps button:disabled {
    opacity: 0.35;
    cursor: default;
  }
  .body {
    display: flex;
    border: 1px solid var(--line);
    border-radius: 8px;
    overflow: hidden;
  }
  .grid {
    flex: 1;
    min-width: 0;
    /* cell-ui's grid in this theme: the lanes the code's ground, the lines the theme's, the heard step and the cursor its accent */
    --cell-ui-face: var(--code-bg);
    --cell-ui-grid: var(--line);
    --cell-ui-ink: var(--text-faint);
    --cell-ui-beam: var(--accent);
  }
  .hint {
    margin: 0;
    color: var(--text-faint);
    font-size: 12.5px;
  }
</style>
