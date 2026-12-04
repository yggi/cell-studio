/**
 * The graph with the cells a meter's wheel could carry taken out (#597, #701 item 3; `tools/probe/bulbs.test.ts` measures it,
 * `Sheet.svelte` draws it): the text cell a `from bar` gives (`bar_meter`, read by the bar's `braid` port), and the cells only a
 * meter's `swing=` and `bend=` read (`&swing`, `&lean`). Today's model is the app's, the others are a probe's.
 */
import type { GraphModel } from '../../../src/layout/graph';

export type Option = 'today' | 'text' | 'text+attributes';
export const OPTIONS: readonly Option[] = ['today', 'text', 'text+attributes'];
const PORTS: Record<Option, readonly string[]> = { today: [], text: ['braid'], 'text+attributes': ['braid', 'swing', 'bend'] };

/** The model without the cells of `option`: a node whose every edge out goes to a meter by one of the option's ports (and has one). */
export function without(whole: GraphModel, option: Option): { model: GraphModel; removed: string[] } {
  if (option === 'today') return { model: whole, removed: [] };
  const byId = new Map(whole.nodes.map((n) => [n.id, n]));
  const gone = whole.nodes.filter((n) => {
    const out = whole.edges.filter((e) => e.from === n.id);
    return n.kind === 'cell' && out.length > 0 && out.every((e) => PORTS[option].includes(e.port) && (byId.get(e.to) as { isMeter?: boolean } | undefined)?.isMeter);
  });
  const ids = new Set(gone.map((n) => n.id));
  const edges = whole.edges.filter((e) => !ids.has(e.from) && !ids.has(e.to));
  const kept = new Set(edges.map((e) => e.id));
  const nets = whole.nets?.map((t) => ({ ...t, readers: t.readers.filter((r) => kept.has(r)) }));
  return { model: { ...whole, nodes: whole.nodes.filter((n) => !ids.has(n.id)), edges, ...(nets ? { nets } : {}) }, removed: gone.map((n) => n.cell?.name ?? n.id) };
}
