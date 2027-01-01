<script lang="ts">
  /**
   * The controls of the processor the keys go through (#784), in one row that scrolls sideways: a slider, a list of
   * named choices, or a braid as text, each as cells' `controlsOf` names it. They are the player's own, kept in this
   * browser: nothing is written into the piece.
   */
  import { controlPosition, controlValue, type Control } from '@yggi/cells/edit';
  import { freeAmount } from './free';
  import { controlName, type Processor } from './state/processor.svelte';

  let { processor }: { processor: Processor } = $props();

  const value = (c: Control) => (c.spec.key === 'braid' ? (c.spec.braid ?? '') : (c.spec.text ?? ''));
  const slide = (c: Control, i: number) => processor.set(c.address, controlValue(c, i / (c.steps || 1)));
</script>

<div class="controls" role="group" aria-label="{processor.name} controls">
  {#each processor.controls as c (c.address)}
    <label class={{ wide: c.scale === 'text' }}>
      <span class="what">{controlName(c)}</span>
      {#if c.choices}
        <select value={c.value} onchange={(e) => processor.set(c.address, +e.currentTarget.value)}>
          {#each c.choices as name, i (i)}<option value={c.lo + i}>{name}</option>{/each}
        </select>
      {:else if c.scale === 'text'}
        <input
          type="text"
          value={value(c)}
          spellcheck="false"
          autocomplete="off"
          onchange={(e) => {
            processor.set(c.address, e.currentTarget.value);
            // (one that doesn't read goes back to the braid that plays)
            const now = processor.controls.find((x) => x.address === c.address);
            if (now) e.currentTarget.value = value(now);
          }}
        />
      {:else}
        <span class="slider">
          <input
            type="range"
            min="0"
            max={c.steps}
            step="1"
            value={Math.round(controlPosition(c, c.value) * c.steps)}
            aria-valuetext={freeAmount(c.spec, c.value)}
            oninput={(e) => slide(c, +e.currentTarget.value)}
          />
          <output>{freeAmount(c.spec, c.value)}</output>
        </span>
      {/if}
    </label>
  {/each}
  {#if processor.moved}<button onclick={() => processor.reset()}>Reset</button>{/if}
</div>

<style>
  .controls {
    display: flex;
    align-items: flex-end;
    gap: 14px;
    overflow-x: auto;
    padding-bottom: 4px;
    flex: none;
  }
  label {
    display: grid;
    gap: 2px;
    flex: none;
  }
  .what {
    font: 600 12px var(--font-ui);
    color: var(--text-muted);
    white-space: nowrap;
  }
  .slider {
    display: flex;
    align-items: center;
    gap: 6px;
    min-height: 32px;
  }
  input[type='range'] {
    width: 96px;
    accent-color: var(--accent);
  }
  output {
    min-width: 2.4em;
    font: 700 12px var(--font-code);
    font-variant-numeric: tabular-nums;
    color: var(--text);
  }
  select,
  input[type='text'] {
    box-sizing: border-box;
    min-height: 32px;
    padding: 0 6px;
    border-radius: 8px;
    border: 1px solid var(--line);
    background: var(--code-bg);
    color: var(--text);
    font: 13px var(--font-code);
  }
  .wide input {
    width: 200px;
  }
  button {
    flex: none;
    min-height: 32px;
    padding: 0 10px;
    border-radius: var(--radius-pill);
    border: 1px solid var(--line);
    background: none;
    color: var(--text-muted);
    font: 600 13px var(--font-ui);
    cursor: pointer;
  }
</style>
