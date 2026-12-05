/**
 * fiveto12 as WASM (#736, yggi/cells#691 rung 4): the module in plugins/fiveto12, made into a plugin-fragment, against
 * the built-in cells runs in-process. Every fill at every lap of a day answers the same; played through cells' buffer
 * it plays the same; an 8 s chunk is answered in at most 25 ms.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { BUFFER, codeShifts, compileSource, eventsBetween, EXAMPLES, LapBuffer, plan, resolveSeed, type LapAsk } from '@yggi/cells';
import { lawAt } from '@yggi/cells/inspect';
import { MOST_MEMORY, refusedModule, wasmPlugin, type Manifest, type PluginFragment } from './wasm';

const MODULE = new WebAssembly.Module(readFileSync('plugins/fiveto12/fiveto12.wasm'));
const builtIn = lawAt(compileSource(EXAMPLES.fiveto12.source, undefined, { resolve: resolveSeed }), 'day')!;
const { fill: _, ...manifest } = builtIn;
const MANIFEST: Manifest = manifest;
const wasm = () => wasmPlugin(MODULE, MANIFEST);

describe('fiveto12 as WASM (#736)', () => {
  it('imports nothing and exports the boundary', () => {
    expect(refusedModule(MODULE)).toBeNull();
    expect(builtIn.fragment).toBe('five_to_twelve');
  });

  it('answers every fill at every lap of a day as the built-in does, within its 16 MB', () => {
    expect(MOST_MEMORY).toBe(16 * 1024 * 1024);
    const plugin = wasm();
    let laps = 0;
    for (const [name, f] of Object.entries(MANIFEST.fills)) {
      const count = Math.round(MANIFEST.cycle / f.lap!);
      for (let lap = 0; lap < count; lap++) {
        const ours = plugin.fill(name, lap, {});
        if (ours !== builtIn.fill(name, lap, {})) expect(ours, `${name} lap ${lap}`).toBe(builtIn.fill(name, lap, {}));
        laps++;
      }
    }
    // (three fills a bar, 10 080 bars; mode and tonic a key, 144 keys; a block's label, 12)
    expect(laps).toBe(3 * 10080 + 2 * 144 + 12);
  });

  it('refuses a fill it hasn’t, with why', () => {
    expect(wasm().fill('drums', 0, {})).toEqual({ refused: 'fiveto12 has no fill -1' });
  });

  it('a module that imports something is refused, not run', () => {
    // (the smallest module importing a function: (import "env" "now" (func)))
    const importing = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 2, 11, 1, 3, 101, 110, 118, 3, 110, 111, 119, 0, 0]);
    expect(refusedModule(new WebAssembly.Module(importing))).toBe('it imports env.now, and a plugin may import nothing');
    expect(() => wasmPlugin(new WebAssembly.Module(importing), MANIFEST)).toThrow(/may import nothing/);
  });

  it('played through cells’ buffer, its worker answering each ask at once, plays what the built-in plays', () => {
    const b = new LapBuffer(wasm());
    const answer = (asks: readonly LapAsk[]) => {
      for (const a of asks) b.put(a.fill, a.lap, b.plugin.fill(a.fill, a.lap, {}));
    };
    answer(b.ask(0, 0));
    const compiled = (plugin?: PluginFragment) => {
      const r = compileSource(EXAMPLES.fiveto12.source, undefined, { resolve: resolveSeed, ...(plugin ? { plugins: [plugin] } : {}) });
      expect(r.diagnostics.filter((d) => d.severity !== 'info').map((d) => d.message)).toEqual([]);
      return plan(r, codeShifts(r));
    };
    const buffered = compiled(b.fragment);
    const played: ReturnType<typeof eventsBetween> = [];
    for (let t = 0; t < 60; t++) {
      answer(b.ask(t, t * 1000));
      played.push(...eventsBetween(buffered, t, t + 1));
    }
    expect(b.late).toEqual([]);
    const key = (e: (typeof played)[number]) => `${e.at.toFixed(6)} ${e.freq.toFixed(3)} ${e.gains.map((g) => g.toFixed(5))}`;
    const inProcess = eventsBetween(compiled(), 0, 60);
    expect(played.length).toBeGreaterThan(100);
    expect(played.map(key).sort()).toEqual(inProcess.map(key).sort());
  });

  it('answers an 8 s chunk in at most 25 ms (a tenth of the buffer’s 250 ms), over a day’s first hour', () => {
    const plugin = wasm();
    const b = new LapBuffer(plugin);
    const times: number[] = [];
    for (let t = 0; t < 3600; t += 1) {
      const asks = b.ask(t, t * 1000);
      if (!asks.length) continue;
      const start = performance.now();
      for (const a of asks) b.put(a.fill, a.lap, plugin.fill(a.fill, a.lap, {}));
      times.push(performance.now() - start);
    }
    times.sort((x, y) => x - y);
    // (measured on four cores, 2026-12-05: 421 chunks, median 0.039 ms, worst 0.66 ms)
    expect(times.length).toBeGreaterThan(400);
    expect(BUFFER.chunk).toBe(8);
    expect(times.at(-1)!).toBeLessThanOrEqual(25);
  });
});
