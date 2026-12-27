import { describe, expect, it } from 'vitest';
import { compilePiece } from '../compile';
import { buildGraph, usesOf } from './drawn';
import { EXAMPLES } from '@yggi/cells';
import { attrsOf, setAttr } from '@yggi/cells/edit';
import { fromLabel, groupKey, groupOfTag, isTemplateHead, plateHeight, useGroups } from './uses';

const KIT = '&bd, &rim, &sd, &cp, &lt, &hh, &ph, &mt, &oh, &ht, &cr, &rd, &claves from gm_kit\n&bar meter("4/4") step=100bpm\n&beat step=8n &bd ~ &hh ~ &sd ~ &hh [&bd,&hh]';
const IDLE = ['rim', 'cp', 'lt', 'ph', 'mt', 'oh', 'ht', 'cr', 'rd', 'claves'];

describe('a use line’s group (#480)', () => {
  it('holds the cells it gave: the kit its beat plays drawn, the ten voices nothing reads folded into its name', () => {
    const r = compilePiece(KIT);
    const g = buildGraph(r);
    const [kit, ...rest] = usesOf(r);
    expect(rest).toEqual([]);
    expect(kit).toMatchObject({ id: 'gm_kit', line: 1, overrode: [], nodes: ['cell:kit:voices'], folded: IDLE });
    expect(kit!.names).toHaveLength(13);
    // (drawn: the bar, the beat and the kit, its cluster named by its line; the folded have no node)
    expect(g.nodes.map((n) => n.id).sort()).toEqual(['cell:bar', 'cell:beat', 'cell:kit:voices']);
    expect(g.nodes.find((n) => n.id === 'cell:kit:voices')?.cell?.tags).toEqual([groupKey('gm_kit')]);
    expect(g.nodes.find((n) => n.id === 'cell:beat')?.cell?.tags).toEqual([]);
    // (without: every given cell its own, as before)
    expect(buildGraph(r, { uses: false }).nodes).toHaveLength(13);
  });

  it('leaves out what the piece writes itself; a kit with a piece of its own stays in the group', () => {
    const r = compilePiece(`${KIT}\n&sd note=38 s=white hpf=900`);
    const [kit] = usesOf(r);
    expect(kit!.overrode).toEqual(['sd']);
    expect(kit!.names).not.toContain('sd');
    expect(kit!.nodes).toEqual(['cell:kit:voices']);
    expect(kit!.folded).toEqual(IDLE);
  });

  it('draws a use nothing reads whole, and one group per from line', () => {
    const r = compilePiece(
      '&bd, &rim, &sd, &cp, &lt, &hh, &ph, &mt, &oh, &ht, &cr, &rd, &claves from gm_kit\n&key from diatonic(mode=aeolian) C\n&bar meter("4/4") step=100bpm\n&tune over=&key step=&bar 0 2 4',
    );
    const [kit, mode] = usesOf(r);
    expect(kit!.folded).toEqual([]);
    expect(kit!.nodes).toHaveLength(13);
    // (the key's mode is a wire into the key since cells v0.27.0, yggi/cells#827, so it is drawn, not folded)
    expect(mode).toMatchObject({ id: 'diatonic', line: 2, nodes: ['cell:key', 'cell:key_mode', 'cell:key_tonic'], folded: [] });
  });

  it('keys a group apart from any tags= tag, and finds it by its key', () => {
    const r = compilePiece('&bd, &sd from gm_kit\n&beat &bd &sd');
    const groups = useGroups(r, buildGraph(r));
    expect(groupOfTag(groups, groupKey('gm_kit'))?.id).toBe('gm_kit');
    expect(groupOfTag(groups, 'drums')).toBeUndefined();
    expect(useGroups(compilePiece('&a 1 2'), buildGraph(compilePiece('&a 1 2')))).toEqual([]);
  });
});

describe('a cluster of one node’s plate (#480)', () => {
  it('is as tall as its name and the cells folded into it, in rows', () => {
    expect(plateHeight(groupKey('aeolian'))).toBe(40);
    expect(plateHeight(groupKey('gm_kit'), IDLE)).toBe(120);
    const r = compilePiece(KIT);
    expect((buildGraph(r).nodes.find((n) => n.id === 'cell:kit:voices') as { plate?: number }).plate).toBe(120);
  });
});

describe('a use’s plate (#505)', () => {
  it('names its line as cells writes it since decision 065: from and the id, quoted where the id is not a word', () => {
    expect(fromLabel('gm_kit')).toBe('from gm_kit');
    expect(fromLabel('4/4 swung on 8n')).toBe('from "4/4 swung on 8n"');
  });
});

describe("a template copy's head and its settings (#725)", () => {
  // every example's from lines that take an argument, with the heads they name (a voice's processors, `through`, are on its own line)
  const lines = Object.entries(EXAMPLES).flatMap(([key, { source }]) => {
    const r = compilePiece(source);
    return (r.takes ?? []).flatMap((t) =>
      !t.through && t.args && Object.keys(t.args).length && t.names?.length ? [{ key, source, r, names: (t.names ?? []).map((n) => n.replace(/^&/, '')), line: t.span.line }] : [],
    );
  });

  it('every head an example writes attributes on lists them all as its settings', () => {
    let written = 0;
    for (const { key, source, r, names, line } of lines) {
      for (const n of names) expect(isTemplateHead(r, n), `${key} &${n}`).toBe(true);
      // what the from line writes before `from`, word by word: each key=value is a row of one of its heads
      const before = source.split('\n')[line - 1]!.split(/\sfrom\s/)[0]!;
      const keys = [...before.matchAll(/(?:^|\s)([a-z]+)=/g)].map((m) => m[1]!);
      if (keys.length) written++;
      expect(names.flatMap((n) => [...attrsOf(source, n).keys()]).sort(), key).toEqual(keys.sort());
    }
    // (about 36 heads carried attributes over the 96 examples of #725: far fewer means the count tests nothing)
    expect(written).toBeGreaterThan(20);
  });
  it("an edit of a head's setting rewrites its from line alone, the other lines byte for byte", () => {
    for (const { source, names, line } of lines) {
      const next = setAttr(source, names[0]!, 'label', '"moved"').split('\n');
      const was = source.split('\n');
      expect(next.length).toBe(was.length);
      for (let i = 0; i < was.length; i++) if (i !== line - 1) expect(next[i]).toBe(was[i]);
      expect(next[line - 1]).toContain('label="moved"');
    }
  });
  it('a cell a collection gives, or one of its own, is no head', () => {
    const r = compilePiece(KIT);
    expect(isTemplateHead(r, 'bd')).toBe(false);
    expect(isTemplateHead(r, 'beat')).toBe(false);
  });
});
