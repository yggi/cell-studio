import { describe, expect, it } from 'vitest';
import { Piece } from './piece.svelte';
import { catalogue, codeShifts, compileSource, EXAMPLES, extract, pieceMeta, plan, readPiece, resolveSeed, shorten, windowAt } from '@yggi/cells';
import { fileName, pieceFile, textOf } from '../../library';
import { savedEntry } from '../entries';
import { miniature } from '../../layout/miniature';
import { mine } from '../../mine.svelte';
import { pointOf } from '../complete';

const SRC = `&bar step=free(120bpm, 60..180)
&tune step=&bar 0 2 4 shift=free(0, 0..7) over=&bar
&lead s=sine
&out [&tune * &lead]`;

describe('Piece: the code and what it compiles to', () => {
  it('compiles the code it holds, and follows edits', () => {
    const p = new Piece(SRC);
    expect(p.result.ok).toBe(true);
    expect(p.program.cells.has('tune')).toBe(true);
    p.code = `${SRC}\n&extra 1 2 3`;
    expect(p.program.cells.has('extra')).toBe(true);
  });

  it('keeps showing the last version that compiled while the code has errors', () => {
    const p = new Piece(SRC);
    const before = p.program;
    p.code = `${SRC}\n&broken [`;
    expect(p.stale).toBe(true);
    expect(p.errors).toBeGreaterThan(0);
    expect(p.program).toBe(before);
    p.code = SRC;
    expect(p.stale).toBe(false);
  });

  it('turns a cell through its free() value, and switches one off', () => {
    const p = new Piece(SRC);
    p.turn('tune', 3);
    expect(p.code).toContain('shift=free(3, 0..7)');
    p.toggle('cell:lead');
    expect(p.program.cells.get('lead')?.off).toBe(true);
    p.toggle('cell:lead');
    expect(p.program.cells.get('lead')?.off).toBe(false);
    // (a product's junction is not a cell: holding it switches nothing)
    const before = p.code;
    p.toggle('junction:out:0');
    expect(p.code).toBe(before);
  });

  it('switches a template’s head off before its from; a cell no line carries isn’t switched, and says why (yggi/cells#686)', () => {
    const text = '&bar from bar &tempo\n&tempo step=120bpm\n&tune step=8n 0 2 4\n&lead s=sine\n&out [&tune * &lead]';
    const p = new Piece(text);
    expect(p.toggle('cell:bar')).toBeNull();
    expect(p.code.split('\n')[0]).toBe('&bar off from bar &tempo');
    expect([p.stale, p.program.cells.get('bar')?.off]).toEqual([false, true]);
    expect(p.toggle('cell:bar')).toBeNull();
    expect(p.code).toBe(text);
    // (the meter's own text cell: no line of the piece's to carry it)
    expect(p.program.cells.has('bar_meter')).toBe(true);
    expect(p.toggle('cell:bar_meter')).toMatch(/bar_meter/);
    expect(p.code).toBe(text);
  });

  it('adds a cell and names it', () => {
    const p = new Piece(SRC);
    const name = p.add();
    expect(p.program.cells.has(name)).toBe(true);
  });

  it('holds a free() value moved by hand: it plays, the code keeps what is written until kept', () => {
    const p = new Piece(SRC);
    const tempo = p.program.cells.get('bar')!.frees[0];
    p.hold(tempo, 90);
    expect(p.held.size).toBe(1);
    expect(p.code).toContain('free(120bpm');
    expect(p.playedCode).toContain('free(90bpm');
    expect(p.good.source.code).toContain('free(90bpm');
    p.keep();
    expect(p.held.size).toBe(0);
    expect(p.code).toContain('free(90bpm');
  });

  it('lets go of what is held: by revert, or when an edit changes how many free()s there are', () => {
    const p = new Piece(SRC);
    const tempo = p.program.cells.get('bar')!.frees[0];
    p.hold(tempo, 90);
    p.revert();
    expect(p.held.size).toBe(0);

    p.hold(tempo, 90);
    p.code = `${SRC}\n&more 0 1`; // (the same free()s: still held)
    expect(p.held.size).toBe(1);
    p.code = `${SRC}\n&more 0 1 shift=free(0, 0..3)`;
    expect(p.held.size).toBe(0);
  });
});

describe('Piece: a braid left free, held (#210)', () => {
  const RIFF = `&key scan(2 2 1 2 2 2 1)
&bar scan(1 1 1 1) step=free(120bpm, 60..180)
&riff over=&key step=16n free(0 2 4 ~)
&lead s=sine
&out map=sample [&riff * &lead]`;
  it('holds a take: it plays, the code keeps the braid written; Keep writes that one, the tempo held stays held', () => {
    const p = new Piece(RIFF);
    const [tempo, braid] = [p.program.cells.get('bar')!.frees[0], p.program.cells.get('riff')!.frees[0]];
    p.hold(tempo, 90);
    p.hold(braid, '7 ~ [0,4]@2');
    expect(p.code).toContain('free(0 2 4 ~)');
    expect(p.program.cells.get('riff')!.frees[0].braid).toBe('7 ~ [0,4]@2');
    p.keep(p.program.cells.get('riff')!.frees[0]);
    expect(p.code).toContain('&riff over=&key step=16n free(7 ~ [0,4]@2)');
    expect(p.code).toContain('free(120bpm');
    expect([...p.held.values()]).toEqual([90]);
  });
  it('Revert one lets go of that one; all of them, of everything', () => {
    const p = new Piece(RIFF);
    const braid = p.program.cells.get('riff')!.frees[0];
    p.hold(p.program.cells.get('bar')!.frees[0], 90);
    p.hold(braid, '7 7 7 7');
    p.revert(p.program.cells.get('riff')!.frees[0]);
    expect(p.program.cells.get('riff')!.frees[0].braid).toBe('0 2 4 ~');
    expect(p.held.size).toBe(1);
    p.hold(braid, '7 7 7 7');
    p.revert();
    expect(p.held.size).toBe(0);
  });
});

describe('Piece: a MIDI file, as it is', () => {
  const MIDI = `midi format=1 ppq=96 name="Two notes"
tempo 1:1:0 120
track "lead"
1:1:0 ch1 C4 96 v100
1:2:0 ch1 E4 96 v100`;

  it('plays its notes, written out as cells behind the scenes, and keeps its text', () => {
    const p = new Piece(MIDI);
    expect(p.midi).not.toBeNull();
    expect(p.title).toBe('Two notes');
    expect(p.result.ok).toBe(true);
    expect(p.program.cells.has('lead')).toBe(true);
    expect(p.result.diagnostics).toEqual([]);
    p.toggle('cell:lead');
    p.turn('lead', 2);
    expect(p.code).toBe(MIDI);
  });

  it('says which lines of its text it cannot read, and plays the last version that could', () => {
    const p = new Piece(MIDI);
    const before = p.program;
    p.code = `${MIDI}\n1:3:0 ch1 nope`;
    expect(p.result.diagnostics.map((d) => d.span.line)).toEqual([6]);
    expect(p.stale).toBe(true);
    expect(p.program).toBe(before);
  });

  it('opens a drum track and plays it (the voices cells names each note by: its midiimport.test.ts, #500)', () => {
    const drums = [41, 45, 48, 49, 51, 56, 54].map((n, i) => `1:${(i % 4) + 1}:0 ch10 ${n} 24 v100`).join('\n');
    const p = new Piece(`midi format=1 ppq=96 name="Kit"\ntempo 1:1:0 120\ntrack "drums"\n${drums}`);
    expect(p.result.diagnostics).toEqual([]);
    expect(p.stale).toBe(false);
    expect(p.program.cells.size).toBeGreaterThan(0);
  });
});

describe('Piece: a piece file (decision 047)', () => {
  const OLD = `&piece title="Old way" tags="tutorial, diatonic" tier=2 label="A piece saved before files." about=&out
&bar scan(1 1 1 1) step=120bpm
&tune step=4n 0 2 4 7
&lead s=sine loop=C4
&out map=sample [&tune * &lead]`;

  it('opens an example’s file: the code is its cells block, the title its frontmatter’s, the file the same bytes', () => {
    // (an example that takes nothing by `use`: one that does gains its lockfile's `uses:` as it opens)
    const p = new Piece(EXAMPLES.lullaby.file);
    expect(p.code).toBe(EXAMPLES.lullaby.source);
    expect(p.title).toBe(pieceMeta(EXAMPLES.lullaby.file)?.title);
    expect(p.file).toBe(EXAMPLES.lullaby.file);
    expect(p.result.diagnostics).toEqual([]);
    // (an edit is the code's: the frontmatter stays)
    p.code = `${p.code}\n&extra 1 2 3`;
    expect(p.title).toBe(pieceMeta(EXAMPLES.lullaby.file)?.title);
    expect(pieceFile(p.file)?.text).toBe(p.code);
    // (a bare text opened after it has no frontmatter)
    p.open(SRC);
    expect(p.frontmatter).toBeNull();
    expect(p.file).toBe(SRC);
  });

  it('a text whose card still says what the piece is: an error on the card, saying the frontmatter holds it, and no suggestion to move it (cells v0.29.0, yggi/cells#891)', () => {
    // (the card's title= and tier= are retired before 1.0.0: an error says where each is written now; Shorten no
    // longer moves a card, since cells reads none)
    const p = new Piece(OLD);
    const errors = p.result.diagnostics.filter((d) => d.severity === 'error').map((d) => d.message);
    expect(errors.some((m) => m.includes('title= is retired'))).toBe(true);
    expect(shorten(p.code).map((s) => s.kind)).not.toContain('card');
  });
});

describe('Piece: its loudness, the file’s trim (cells #1215)', () => {
  it('is every example’s trim:, as pieceMeta reads it, handed on with what plays and renders', () => {
    const trims = Object.values(EXAMPLES).map((e) => [new Piece(e.file).trim, pieceMeta(e.file)?.trim ?? 1]);
    for (const [ours, theirs] of trims) expect(ours).toBe(theirs);
    // (the library is trimmed: most examples carry one)
    expect(trims.filter(([t]) => t !== 1).length).toBeGreaterThan(trims.length / 2);
    const metronome = new Piece(EXAMPLES.metronome!.file);
    expect(metronome.trim).toBeCloseTo(4.04);
    expect(metronome.good.source.trim).toBe(metronome.trim);
    expect(metronome.program.trim).toBe(metronome.trim);
  });

  it('stays while the code is edited, and is 1 for a bare text', () => {
    const p = new Piece(EXAMPLES.metronome!.file);
    p.code = `${p.code}
&extra 1 2 3`;
    expect(p.good.source.trim).toBeCloseTo(4.04);
    const bare = new Piece(SRC);
    expect(bare.trim).toBe(1);
    expect(bare.good.source.trim).toBeUndefined();
    expect(bare.program.trim).toBeUndefined();
    bare.open(EXAMPLES.metronome!.file);
    expect(bare.good.source.trim).toBeCloseTo(4.04);
  });
});

describe('Piece: a literate piece file (cells decision 051)', () => {
  // three cells blocks with prose before, between and after them: the code is their join
  const LITERATE = `---
title: Three blocks
tags: [tutorial]
---

# A piece in three blocks

The clock first.

\`\`\`cells
&bar meter("4/4") step=120bpm
\`\`\`

Then the line and its voice.

\`\`\`cells
&t step=4n 0 2 4 7
&lead s=sine loop=A4
\`\`\`

And what hears them.

\`\`\`cells
&out map=sample [&t * &lead]
\`\`\`

That is all.
`;

  it('opens with its prose kept; an edit in the graph rewrites one line of the second block, and the file differs only there', () => {
    const p = new Piece(LITERATE);
    expect(p.result.diagnostics).toEqual([]);
    // (the editor shows the code: the blocks joined)
    expect(p.code).toBe('&bar meter("4/4") step=120bpm\n&t step=4n 0 2 4 7\n&lead s=sine loop=A4\n&out map=sample [&t * &lead]');
    expect(p.file).toBe(LITERATE);
    p.turn('t', 2);
    const before = LITERATE.split('\n');
    const after = p.file.split('\n');
    expect(after).toHaveLength(before.length);
    const changed = after.flatMap((l, i) => (l === before[i] ? [] : [i]));
    expect(changed).toEqual([before.indexOf('&t step=4n 0 2 4 7')]);
    expect(after[changed[0]!]).toMatch(/^&t .*shift=2/);
    // (opened again, it reads as it was written)
    expect(new Piece(p.file).code).toBe(p.code);
  });

  it('opens a Markdown file of cells blocks with no frontmatter as a piece, and saves it without one (cells #212)', () => {
    const BARE = LITERATE.slice(LITERATE.indexOf('# A piece'));
    const p = new Piece(BARE);
    expect(p.result.diagnostics).toEqual([]);
    expect(p.code).toBe('&bar meter("4/4") step=120bpm\n&t step=4n 0 2 4 7\n&lead s=sine loop=A4\n&out map=sample [&t * &lead]');
    expect(p.file).toBe(BARE);
    p.turn('t', 2);
    expect(p.file.startsWith('# A piece in three blocks\n')).toBe(true);
    expect(p.file.split('\n').filter((l, i) => l !== BARE.split('\n')[i])).toEqual([expect.stringMatching(/^&t .*shift=2/)]);
  });
});

describe('a piece’s file name and what compiles', () => {
  it('names a piece file .md and a bare text .cells, from its title', () => {
    expect(fileName(EXAMPLES.royal.file)).toBe(`${fileName(EXAMPLES.royal.file, '')}.md`);
    expect(fileName(EXAMPLES.royal.file, '.mid')).toMatch(/^royal-theme.*\.mid$/);
    expect(fileName('# A sketch\n&a loop=A4')).toBe('a-sketch.cells');
    expect(textOf(EXAMPLES.royal.file)).toBe(EXAMPLES.royal.source);
    expect(textOf(SRC)).toBe(SRC);
  });
});

describe('Piece: a session host’s text, followed (#478)', () => {
  it('shows the text as it is, and refuses every edit until it is let go', () => {
    const p = new Piece(SRC);
    p.follow('&bar meter("4/4") step=120bpm\n&a step=16n 0 2 4\n&lead s=sine\n&out [&a * &lead]');
    expect([p.readOnly, p.program.cells.has('a')]).toEqual([true, true]);
    const shown = p.code;
    p.code = `${shown}\n&extra 1 2 3`;
    p.turn('a', 2);
    p.toggle('cell:a');
    p.take('&b 1');
    expect(p.add()).toBe('');
    expect(p.code).toBe(shown);
    p.follow('&a loop=A4');
    expect(p.code).toBe('&a loop=A4');
    p.open(SRC);
    expect(p.readOnly).toBe(false);
    p.code = `${SRC}\n&extra 1 2 3`;
    expect(p.program.cells.has('extra')).toBe(true);
  });
});

describe('Piece: a piece that uses a fragment (cells decision 054)', () => {
  const USES = `&bd, &rim, &sd, &cp, &lt, &hh, &ph, &mt, &oh, &ht, &cr, &rd, &claves from gm_kit
&bar meter("4/4") step=100bpm
&beat step=8n &bd ~ &hh ~ &sd ~ &hh [&bd,&hh]`;
  const FILE = `---\ntitle: Kit groove\n---\n\n\`\`\`cells\n${USES}\n\`\`\`\n`;

  it('compiles its use through the seed library: the kit’s voices are there, and it plays', () => {
    const p = new Piece(USES);
    expect(p.result.diagnostics).toEqual([]);
    expect(p.result.takes?.map((u) => [u.id, u.hash?.startsWith('e3:')])).toEqual([['gm_kit', true]]);
    expect(['bd', 'hh', 'sd'].every((n) => p.program.cells.has(n))).toBe(true);
    const events = windowAt(plan(p.program, codeShifts(p.program), p.muted), 0, 2.4).events;
    expect(events.length).toBeGreaterThan(0);
    // (the code is the piece's own: the kit's lines are not written into it)
    expect(p.code).toBe(USES);
    // (an id the library doesn't hold is an error, on its use line)
    p.code = USES.replace('gm_kit', 'no_such_kit');
    expect(p.result.diagnostics.find((d) => d.span.line === 1)?.message).toBe('No fragment "no_such_kit" to use');
  });

  it('records what a use resolved to in its file’s lockfile, and keeps an entry already recorded', () => {
    const p = new Piece(FILE);
    const hash = p.result.takes![0]!.hash!;
    const saved = readPiece(p.file);
    if ('problems' in saved) throw new Error('unread');
    expect(saved.frontmatter.uses).toEqual([{ id: 'gm_kit', hash }]);
    expect(saved.text).toBe(USES);
    // (saved with an older version: it plays the current one, says so, and the file keeps what it was saved with)
    const older = p.file.replace(hash, 'e1:0000000000000000');
    p.open(older);
    expect(p.result.diagnostics.map((d) => [d.severity, d.span.line])).toEqual([['warning', 1]]);
    expect(p.file).toBe(older);
    // (the use gone, its entry goes)
    p.code = USES.split('\n').slice(1).join('\n') + '\n&bd note=36 s=sine loop=A1\n&hh note=42 s=white\n&sd note=38 s=white';
    expect(p.file).not.toContain('uses:');
  });

  it('draws its card and its miniature in the library', () => {
    const entry = savedEntry({ id: 'k', title: 'Kit groove', source: FILE, saved: '2026-10-22T00:00:00Z' });
    // (its bar, its beat and the kit its beat plays: the General MIDI kit's voices it doesn't read are folded into its use's
    // name, #480)
    expect([entry.time !== undefined, entry.size]).toEqual([true, 3]);
    expect(miniature(USES)?.nodes.length).toBeGreaterThanOrEqual(entry.size!);
  });

  it('edits a given cell by writing its line into the code, under its from line, which stops asking for it (#480, #610)', () => {
    const p = new Piece(USES);
    const events = () => windowAt(plan(p.program, codeShifts(p.program), p.muted), 0, 2.4).events.length;
    const before = events();
    p.toggle('cell:hh');
    expect(p.code.split('\n')).toEqual([USES.split('\n')[0]!.replace('&hh, ', ''), '&hh off note=42 s=white hpf=8000 env=&(map=adsr 0 .04 0 .02)', ...USES.split('\n').slice(1)]);
    expect(p.program.cells.get('hh')?.off).toBe(true);
    expect(events()).toBeLessThan(before);
    // (now the piece's own: its next edit is of that line, no other is added)
    p.toggle('cell:hh');
    p.turn('rim', 3);
    expect(p.code.split('\n')).toHaveLength(USES.split('\n').length + 2);
    expect(p.code.split('\n')[0]).not.toMatch(/&rim|&hh/);
    expect(p.code.split('\n')[1]).toMatch(/^&rim .*shift=3/);
    expect(p.code.split('\n')[2]).toMatch(/^&hh note=42 s=white/);
    p.code = USES;
    expect(events()).toBe(before);
  });

  it("holds a template's slider as its copy's control, and keeps it on the copy's from line (cells decision 143, point 7)", () => {
    const LANE = '&bar meter("4/4") step=120bpm\n&bd s=white\n&kick from lane(voice=&bd)';
    const p = new Piece(LANE);
    expect(p.result.diagnostics).toEqual([]);
    const notes = p.program.cells.get('kick_notes')!.frees.find((f) => f.key === 'braid')!;
    const shift = p.program.cells.get('kick_shift')!.frees[0]!;
    p.hold(notes, '0 ~ 0 ~');
    p.hold(shift, 5);
    // (it plays, and the code is as written until kept)
    expect(p.held.size).toBe(2);
    expect(p.code).toBe(LANE);
    p.keep();
    expect(p.code.split('\n')[2]).toBe('&kick from lane(voice=&bd, shift=free(5, -48..48), notes=free(0 ~ 0 ~))');
    expect(p.result.diagnostics).toEqual([]);
  });
});

describe('Piece: a fragment opened (#623)', () => {
  // (cells' audition.test.ts names the two that are silent alone: the band plays a score's parts, a style only through what reads it)
  const SILENT_ALONE = ['band', 'styles'];

  it('opens every fragment of the seed library, a document’s parts too, read only and heard through its host: 0 errors', () => {
    const p = new Piece('');
    const failed: string[] = [];
    for (const e of catalogue()) {
      p.openFragment(e.id, e.facets, e.text);
      const errors = p.result.diagnostics.filter((d) => d.severity === 'error');
      if (SILENT_ALONE.includes(e.id) ? !p.audition?.why : errors.length || p.audition?.why) failed.push(`${e.id}: ${p.audition?.why ?? errors[0]?.message}`);
    }
    expect(failed).toEqual([]);
    expect(catalogue().length).toBeGreaterThan(150);
  });

  it('shows its own text, plays it with the host’s lines after it, and refuses an edit', () => {
    const p = new Piece('');
    const twinkle = catalogue().find((e) => e.id === 'kinderlied/twinkle')!;
    p.openFragment(twinkle.id, twinkle.facets, twinkle.text);
    expect(p.code).toBe(twinkle.text);
    expect(p.cells.startsWith(`${twinkle.text}\n`)).toBe(true);
    expect(p.audition?.host.find((h) => h.fills === '&key')?.line).toMatch(/^&key /);
    expect(p.readOnly).toBe(true);
    p.code = '&x 1';
    expect(p.code).toBe(twinkle.text);
    // (a piece opened after it is a piece again: written, its own text played)
    p.open('&a step=4n 0 2');
    expect([p.fragment, p.audition, p.readOnly, p.cells]).toEqual([null, null, false, '&a step=4n 0 2']);
  });
});

describe('Piece: a piece taking a person’s own fragment (#626)', () => {
  const PIECE = [
    '&bar from bar &tempo',
    '&tempo step=100bpm',
    '&key from diatonic(mode=ionian) C',
    '&harm over=&key step=1m%8 [0,2,4]!4 [4,6,8]!4',
    '&bassline over=&harm step=2n 0 0',
    '&v s=sine loop=C3',
    '&out map=sample [&bassline * &v]',
  ].join('\n');

  it('compiles through it once filed, and exports as the lines it was, playing with the seed library alone', async () => {
    const r = extract(PIECE, [4, 5], { id: 'my_bassline_test', resolve: mine.resolve });
    if ('why' in r) throw new Error(r.why);
    const p = new Piece(PIECE);
    p.code = r.piece;
    expect(p.result.ok).toBe(false);
    // (at the centre, as the dialog files a piece that names no style)
    await mine.file({ text: r.fragment, point: pointOf([]), source: 'me', created: '2026-11-15T00:00:00Z', id: 'my_bassline_test' });
    // (the layer read: the piece compiles again, through it)
    expect(p.result.diagnostics.filter((d) => d.severity === 'error')).toEqual([]);
    expect(p.exportFile()).toBe(PIECE);
    expect(compileSource(p.exportFile(), undefined, { resolve: resolveSeed }).ok).toBe(true);
  });
});

describe('a piece opened with the spellings cells keeps one release of grace (#651)', () => {
  /** Ramps and read heads as cells v0.32.1 wrote them (`map=lin`, `play=&tape`): both compile, so Migrate finds them (a label's prose is left as it is). */
  const ramps = (text: string) =>
    text
      .split('\n')
      .map((line) => (/\blabel=/.test(line) ? line : line.replace(/ ramp /g, ' map=lin ')))
      .join('\n');
  const heads = (text: string) => text.replace(/ read=&/g, ' play=&');

  it('opens a ramp rewritten as cells writes it, whether it is made or opened', () => {
    const text = ramps(EXAMPLES.ramps.source);
    expect(text).toMatch(/map=lin/);
    const made = new Piece(text);
    const opened = new Piece('&a 1 2');
    opened.open(text);
    for (const p of [made, opened]) {
      expect(p.code).toMatch(/&swell ramp step=1m\/2/);
      expect(p.code).not.toMatch(/map=lin/);
    }
  });

  it('opens a read head’s play= as read=, and the piece as it was written now', () => {
    const now = EXAMPLES.echotape.source;
    const text = heads(now);
    expect(text).toMatch(/play=&tape/);
    const p = new Piece(text);
    expect(p.code).toBe(pieceFile(now)?.text ?? now);
    expect(p.program.diagnostics.filter((d) => d.severity === 'error')).toEqual([]);
  });

  it('opens a piece with neither byte for byte as it was saved', () => {
    const text = EXAMPLES.pop.source;
    expect(new Piece(text).code).toBe(pieceFile(text)?.text ?? text);
  });
});
