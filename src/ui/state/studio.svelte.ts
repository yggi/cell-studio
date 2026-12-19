import { createContext, tick } from 'svelte';
import { shortVersion } from '../../buildInfo';
import { cellsFromMidi, codeShifts, type CompileResult, isMidi, pieceMidi, readMidi, writeMidi } from '@yggi/cells';
import { declLine } from '@yggi/cells/edit';
import { type Imported, midiText, type Smf } from '@yggi/cells/midi';
import { FIRST_FILE, loadExample, type ExampleKey } from '../../examples';
import { download, fileName, readFile, saveFile, savePiece } from '../../library';
import { mine } from '../../mine.svelte';
import { shortTitle } from '../../layout/library';
import { creditLines, loadMidiFile, MIDI_FILES } from '../../corpus';
import type { FoldAnswer, FoldJob } from '../fold.worker';
import { loudness, renderLength, renderPiece, wav } from '../../audio/render';
import { exportWav } from '../../audio/export';
import { ShellPlayer } from '../../audio/shell';
import { transportClock } from '../../audio/clock.svelte';
import { installDebugHook } from '../../debugHook';
import { decodeShared, sharedPart } from '../../shared';
import type { RunController } from '../perfrun';
import { Piece } from './piece.svelte';
import { Playback } from './playback.svelte';
import { Library, type Open } from './library.svelte';
import { View, type Tab } from './view.svelte';
import { Midi } from './midi.svelte';
import { Learn } from './learn.svelte';
import { Keys } from './keys.svelte';
import { Recorder } from './record.svelte';
import type { RowKeys } from '../context';
import { Dock } from './dock.svelte';
import { Conversion } from './convert.svelte';
import { NAME_KEY, SessionClient } from './session.svelte';
import { LobbyWatch } from './lobbyWatch.svelte';
import { barSeconds } from '../../session/follow';
import { SessionFeed } from './sessionFeed';
import { anotherName, browserStore, defaultPlayerName, keepPlayerName } from '../../session/name';
import { onFrames } from '../../audio/ticker';

/** What Convert to cells says it made. */
function convertedText({ notes, lines, perQuarter, moved, dropped, folded, inKey }: Imported): string {
  return `Converted to cells: ${notes} notes in ${lines} line${lines === 1 ? '' : 's'}, ${perQuarter} step${perQuarter === 1 ? '' : 's'} a quarter note${moved ? `, ${moved} moved onto that grid` : ''}${dropped ? `, ${dropped} drum notes with no drum voice left out` : ''}, ${folded ? `folded: what comes back written as cells of its own${inKey ? `, in degrees of ${inKey}` : ''}` : 'written out in full'}.`;
}

/** How often a session followed is read, in milliseconds: as often as the live views refresh. */
const FOLLOW_EVERY = 40;

/**
 * The app's state, in four parts — the piece (its code and what it compiles to), playing it, the
 * library, what's on screen — and what takes more than one of them: opening a piece, saving,
 * rendering. App.svelte makes one and shares it (`setStudio`); components read it (`getStudio`).
 */
export class Studio {
  readonly piece = new Piece(FIRST_FILE);
  readonly playback = new Playback(this.piece);
  readonly library = new Library();
  readonly view = new View();
  readonly midi = new Midi();
  /** MIDI learn: a controller's knobs moving the piece's free() values. */
  readonly learn = new Learn(this.piece, this.midi, { opened: () => this.library.opened });
  /** Keys playing the armed voice live: MIDI in, the computer keys, the on-screen keys (`press`, `release`, `held`). */
  readonly keys = new Keys(this.piece, this.playback.player, this.midi, { claimed: (data) => this.learn.claims(data) });
  /** Recording a braid left free (free(0 2 4 ~)): a pass of the armed cell's loop from the keys, held until Keep. */
  readonly recorder = new Recorder(this.piece, this.playback, this.keys);
  /** A cell's rows played live (the piano roll's keys, #251): through the keys, as the cell plays them, whatever is armed. */
  readonly rows: RowKeys = {
    press: (cell, value) => this.keys.pressRow(cell, value),
    release: (cell, value) => this.keys.releaseRow(cell, value),
    held: (cell) => this.keys.heldRows(cell),
  };
  /** The dock of on-screen keys and drum pads along the bottom (#255): open or not, its tab; it plays through `keys`. */
  readonly dock = new Dock();
  /** The code editor (App binds it): showing a cell's line in it. */
  editor = $state<{ showLine(line: number): void; selectedLines(): number[] } | undefined>();
  rendering = $state(false);
  /** Convert to cells, watched (#390): folding, then its story replayed a frame at a time (state/convert.svelte.ts). */
  readonly conversion = new Conversion(
    (source) => {
      this.piece.code = source;
      this.foldFrames++;
    },
    () => this.piece.code,
    () => {
      if (this.#converted) this.view.message = convertedText(this.#converted);
    },
  );
  /** Counts the conversion's frames shown: the graph framed again as it grows (it follows the fold). */
  foldFrames = $state(0);
  #folder: Worker | null = null;
  #converted: Imported | null = null;

  /** A Jambot session followed (#478): its host's section, the piece (read only), turning with the host's transport. */
  readonly session = new SessionClient();
  /** The sessions the lobby lists as open, while the library shows its lobby cell (#478, rung 2). */
  readonly listed = new LobbyWatch();
  /** The piece open when the session's text replaced it: back when the session is left or ends (null: none to go back to). */
  #had: { open: Open; file: string; any: boolean } | null = null;
  /** Where the session's song is heard, as the views show it: the bar, and why no text states it (or null); null while not following. */
  heard = $state.raw<{ bar: number; before: boolean; unstated: string | null } | null>(null);
  /** Whether the piece open is the session's: its host's text, followed. */
  following = $state(false);
  // (a bar of the followed text's own time, by the program it was worked out for)
  #bar: { program: CompileResult; seconds: number | null } | null = null;
  // (the timer that turns the text at its bar, when that falls between two frames)
  #turning: ReturnType<typeof setTimeout> | null = null;
  // (the session's song as the player's feed, while following: what Play sounds)
  #feed: SessionFeed | null = null;

  // the piece last asked for (a card or a file): one still being fetched or read gives way to a later choice
  #choice = 0;

  constructor() {
    // (the person's own fragments kept in this browser: every compile reads through them once they are read, #626)
    void mine.load();
    // (a text the address carries, from cells' docs site: opened, and the address left without it, #761)
    if (typeof location !== 'undefined') void this.#openShared(location.hash);
    // `window.cellStudio`, for measuring from outside (docs/testing.md): the open piece as written
    installDebugHook(
      () => this.piece.result,
      this.playback.player,
      this.recorder,
      (source, name) => this.openSource(source, name),
      {
        join: (lobby, session, name) => this.session.join(lobby, session, name),
        leave: () => this.session.leave(),
        state: () => {
          const now = performance.now();
          const h = this.session.heading(now / 1000);
          return {
            status: this.session.status,
            version: this.session.version,
            ended: this.session.ended,
            hostPlaying: this.session.hostPlaying,
            clock: this.session.clock,
            trip: this.session.trip,
            dropped: this.session.dropped,
            notice: this.session.notice,
            rejoins: this.session.rejoins,
            name: this.session.name,
            now,
            heading: h && { bar: h.bar, bars: h.bars, before: h.before, textBar: h.text.bar, text: h.text.text },
            shown: { code: this.piece.code, readOnly: this.piece.readOnly, cursor: this.playback.cursor, tab: this.view.tab },
            listed: { sessions: this.listed.sessions, problem: this.listed.problem, answered: this.listed.answered },
            sound: this.#feed && {
              playing: this.playback.playing,
              played: this.#feed.played,
              unread: this.#feed.unread,
              lacked: this.#feed.lacked,
              lacks: this.#feed.lacks,
              silent: this.#feed.silent,
              bars: this.playback.player.barsLaid,
            },
          };
        },
        played: (from) => this.#feed?.log.since(from) ?? { events: [], next: 0 },
      },
      (id) => {
        const opened = this.openFragment(id);
        const why = opened ? this.piece.audition?.why : undefined;
        return why ? { opened, why } : { opened };
      },
    );
    // MIDI out: the notes the player plays go to the output chosen too
    this.midi.attach(this.playback.player, this.piece);
    // a session joined: its song followed on the frame loop, as the transport's clock is, through a dropped link and
    // its rejoin too (#482); left, the piece is the user's
    $effect(() => {
      if (!this.session.live) return;
      const stop = onFrames(
        () => this.#follow(),
        () => FOLLOW_EVERY,
        'clock',
      );
      return () => {
        stop();
        this.#unfollow();
      };
    });
  }

  /**
   * One frame of a session followed: the host's text the piece (opened as a file is, the first time), and the cursor
   * where the host's song is heard in it. A text that gives way to another before the next frame does so on time: a
   * timer at the bar where it turns, so the text shown is the host's from that bar's first moment, not a frame late.
   */
  #follow(): void {
    const now = performance.now() / 1000;
    const h = this.session.heading(now);
    if (!h) return;
    const turn = this.session.nextTurn(now);
    if (this.#turning) clearTimeout(this.#turning);
    this.#turning = turn !== null && turn - now < (2 * FOLLOW_EVERY) / 1000 ? setTimeout(() => this.#follow(), Math.max(0, (turn - now) * 1000) + 1) : null;
    if (!this.following) {
      this.#had = { open: this.library.open, file: this.piece.file, any: this.library.anyOpen };
      this.#opened({ kind: 'file', name: `${this.session.session ?? 'session'}.cells` }, '', true);
      this.following = true;
      // (and sounded, from the start: Play pauses it and plays it again)
      this.#feed = new SessionFeed(this.session);
      this.playback.feed = this.#feed;
      void this.playback.toggle();
      // (the text's own first read, its compile, is this frame's: it is shown, and compiled again for the graph, on the next, a task
      // of its own, #672)
      return;
    }
    // (a section's switch holds the page a while: what is to play is laid first, the feed's whole lead ahead, #496)
    if (h.text.text !== this.piece.code && this.playback.playing) this.playback.player.layAhead();
    this.piece.follow(h.text.text);
    if (this.heard?.bar !== h.bar || this.heard.before !== h.before || this.heard.unstated !== h.text.unstated)
      this.heard = { bar: h.bar, before: h.before, unstated: h.text.unstated };
    const program = this.piece.program;
    if (this.#bar?.program !== program) this.#bar = { program, seconds: barSeconds(program) };
    const cursor = (this.#bar.seconds ?? 0) * h.bars;
    // (sounding, the transport's clock is where the song is heard; else the cursor)
    if (this.playback.playing) transportClock.seconds = cursor;
    else if (cursor !== this.playback.cursor) this.playback.cursor = cursor;
  }

  /**
   * The session left or ended: the piece you had is open again, as it was (its file, edits not saved included), where
   * you were (the library, if it is open; else the graph, or the library when no piece was open before).
   */
  #unfollow(): void {
    if (this.#turning) clearTimeout(this.#turning);
    this.#turning = null;
    this.piece.readOnly = false;
    this.following = false;
    this.heard = null;
    this.#bar = null;
    this.#feed = null;
    this.playback.feed = null;
    const had = this.#had;
    this.#had = null;
    if (!had) return this.playback.stop();
    const tab = this.view.tab;
    this.#opened(had.open, had.file, true);
    if (tab === 'select' || !had.any) this.view.tab = 'select';
  }

  /**
   * Join a session the library's lobby cell lists, through the lobby it lists (`session.lobby`), by this browser's
   * name; a name the host refuses as taken, once more by another (the Jam page offers it; here it is taken). Nothing,
   * while the lobby lists its host away (`LobbyWatch.joinable`).
   */
  joinListed(session: string): Promise<void> {
    if (!this.listed.joinable(session)) return Promise.resolve();
    const store = browserStore();
    return this.session.join(this.session.lobby, session, defaultPlayerName(store, NAME_KEY), (taken) => {
      const other = anotherName(taken);
      keepPlayerName(store, NAME_KEY, other);
      return other;
    });
  }

  /**
   * What a fragment was opened from, nearest last (#623): each piece as it was (its file, edits not saved included), with
   * its name for the breadcrumb. ◂ (`back`) opens the last again; opening anything else empties it.
   */
  trail = $state.raw<readonly { readonly open: Open; readonly file: string; readonly title: string }[]>([]);

  /**
   * Open a fragment of the seed library by its id (a part's too, `kinderlied/twinkle`), from the piece open now: read only,
   * heard through its host, and ◂ back to the piece. `text`, where given, is what opens in place of the library's (a part
   * heard in its document: `openPart`). False for an id the library doesn't hold and no text.
   */
  openFragment(id: string, text?: string): boolean {
    // (the seed's, or one the person filed: #626)
    const entry = mine.entries.find((e) => e.id === id);
    const source = text ?? entry?.text;
    if (source === undefined) return false;
    ++this.#choice;
    const trail = this.library.anyOpen ? [...this.trail, { open: this.library.open, file: this.piece.file, title: this.#titleOfOpen() }] : this.trail;
    this.#opened({ kind: 'fragment', id }, source);
    this.trail = trail;
    return true;
  }
  /**
   * Hear a part of the document open now (its parts page's ▶, #623): opened as a fragment, its document's own line for its
   * main parameter with it (the document's key, not a host's), and played; ◂ back to the document.
   */
  openPart(head: string): void {
    const part = this.piece.parts.find((p) => p.heads[0] === head);
    if (!part) return;
    const open = this.library.open;
    const doc = open.kind === 'example' || open.kind === 'midi' ? open.key : open.kind === 'saved' || open.kind === 'fragment' ? open.id : open.name.replace(/\.[^.]*$/, '');
    if (!this.openFragment(`${doc}/${head}`, part.heard)) return;
    void this.playback.toggle();
  }
  /** Follow a link in the code (#624): its fragment, opened from the piece (◂ back), and played where asked. */
  follow(id: string, play: boolean): void {
    if (this.following || !this.openFragment(id)) return;
    if (play) void this.playback.toggle();
  }
  /** Back to the piece a fragment was opened from (◂), as it was. */
  back(): void {
    const last = this.trail.at(-1);
    if (!last) return;
    ++this.#choice;
    const rest = this.trail.slice(0, -1);
    this.#opened(last.open, last.file);
    this.trail = rest;
  }
  /** The open piece's name, as the breadcrumb shows it: a fragment's id, else its title. */
  #titleOfOpen(): string {
    const open = this.library.open;
    if (open.kind === 'fragment') return open.id;
    // (a file with no title of its own, `titleOf`'s Untitled: its file's name)
    const title = shortTitle(this.piece.title);
    if (open.kind === 'file' && (!title || title === 'Untitled')) return open.name.replace(/\.[^.]*$/, '') || 'Untitled';
    return title || 'Untitled';
  }

  /** A piece's source, now open: laid out afresh, from rest, its graph shown. */
  #opened(open: Open, source: string, followed = false): void {
    // (another piece opened leaves the session joined, and is the piece from then on)
    if (!followed) {
      this.#had = null;
      this.session.leave();
    }
    this.stopFolding(false);
    this.library.open = open;
    this.trail = [];
    if (open.kind === 'fragment') this.piece.openFragment(open.id, mine.entries.find((e) => e.id === open.id)?.facets ?? [], source);
    else this.piece.open(source);
    this.view.tab = 'graph';
    this.view.message = null;
    this.library.opened++;
    this.playback.stop();
    // (a cell chosen to play in the last piece: the keys follow this one's sheet again)
    this.keys.chosen = '';
  }

  /** A MIDI file, open as it is: as text (engine/miditext.ts), playing, its machine in the graph (decision 034); Convert
   * to cells writes it as a piece. */
  #openedMidi(open: Open, smf: Smf, name: string): void {
    this.#opened(open, midiText(smf, name));
    const notes = smf.tracks.reduce((n, t) => n + t.notes.length, 0);
    this.view.message = `Opened ${name}: ${notes} notes in ${smf.tracks.length} track${smf.tracks.length === 1 ? '' : 's'}, as it is. Convert it to cells to fold it into a piece.`;
  }

  /** Where a file came from and on what terms, as lines for the cells it converts to: a file of the MIDI library's
   * credit; another's copyright notice, if it has one. */
  #credit(open: Open, smf: Smf): string[] {
    const m = open.kind === 'midi' ? MIDI_FILES.find((f) => f.key === open.key) : undefined;
    return m ? creditLines(m) : smf.copyright ? [`Copyright: ${smf.copyright}`] : [];
  }

  /** Open a card: an example (fetched: its own chunk), a file of the MIDI library (fetched) or a piece saved here. */
  async pick(id: string): Promise<void> {
    const mine = ++this.#choice;
    const [kind, key] = [id.slice(0, id.indexOf(':')), id.slice(id.indexOf(':') + 1)];
    if (kind === 'example') {
      let source: string;
      try {
        source = await loadExample(key as ExampleKey);
      } catch {
        if (mine === this.#choice) this.view.message = 'This piece could not be loaded (offline?).';
        return;
      }
      if (mine !== this.#choice) return;
      this.#opened({ kind: 'example', key: key as ExampleKey }, source);
    } else if (kind === 'fragment') {
      // (from the library: a fragment of its own, nothing to go back to)
      if (this.openFragment(key)) this.trail = [];
    } else if (kind === 'midi') {
      let smf: Smf;
      try {
        smf = await loadMidiFile(key);
      } catch {
        if (mine === this.#choice) this.view.message = 'This MIDI file could not be loaded (offline?).';
        return;
      }
      if (mine !== this.#choice) return;
      this.#openedMidi({ kind: 'midi', key }, smf, `${key}.mid`);
    } else {
      const p = this.library.saved.find((x) => x.id === key);
      if (!p) return;
      this.#opened({ kind: 'saved', id: p.id }, p.source);
    }
  }

  async openFile(file: File): Promise<void> {
    const mine = ++this.#choice;
    try {
      // a MIDI file opens as it is: as text (engine/miditext.ts), playing; Convert to cells writes it as a piece
      if (isMidi(new Uint8Array(await file.slice(0, 4).arrayBuffer()))) {
        const smf = readMidi(new Uint8Array(await file.arrayBuffer()));
        if (mine !== this.#choice) return;
        this.#openedMidi({ kind: 'file', name: file.name }, smf, file.name);
        return;
      }
      const text = await readFile(file);
      if (mine !== this.#choice) return;
      this.#opened({ kind: 'file', name: file.name }, text);
    } catch {
      if (mine === this.#choice) this.view.message = `Couldn’t read ${file.name}.`;
    }
  }

  /**
   * A piece's code from outside, as a string (`cellStudio.open`: a jam's client, #406), opened as a file of that
   * `name` is: the piece open now, laid out afresh, stopped; what was open is replaced as a file replaces it, unasked
   * and unsaved (a piece saved here stays saved). A card or a file still being read gives way to it.
   */
  /** The text an address's `#cells=` carries, opened as a piece (#761); a part that isn't one opens nothing, said. */
  async #openShared(hash: string): Promise<void> {
    const part = sharedPart(hash);
    if (part === null) return;
    history.replaceState(null, '', location.pathname + location.search);
    const mine = this.#choice;
    const text = await decodeShared(part);
    if (mine !== this.#choice) return;
    if (text === null) this.view.message = 'The link carries no text this can read.';
    else this.openSource(text, 'shared.cells');
  }

  openSource(source: string, name = fileName(source)): void {
    ++this.#choice;
    this.#opened({ kind: 'file', name }, source);
  }

  /** Save the piece as a file (a piece file, .md, when it came from one; else its code, .cells); a MIDI file's text as the MIDI file. */
  saveFile(): void {
    const midi = this.piece.midi;
    // (the person's own fragments written out, so the file plays anywhere: #626)
    if (!midi) return saveFile(this.piece.exportFile());
    const open = this.library.open;
    const name = open.kind === 'file' && /\.(midi?|smf)$/i.test(open.name) ? open.name : open.kind === 'midi' ? `${open.key}.mid` : fileName(this.piece.file, '.mid');
    download(new Blob([writeMidi(midi.smf).buffer as ArrayBuffer], { type: 'audio/midi' }), name);
  }

  /**
   * A MIDI file's text, converted: its notes as cells (engine/midiimport.ts), folded where that plays the same
   * (engine/fold: figures, phrases, transpositions), the piece open now. The folder works in a worker (fold.worker.ts);
   * then its story is replayed (`conversion`, #390): the code set a frame at a time, from the notes written out to the
   * piece folded, a cell coming in each, the graph forming as it goes.
   */
  convert(): void {
    const midi = this.piece.midi;
    if (!midi || this.conversion.phase) return;
    const open = this.library.open;
    const name = open.kind === 'file' ? open.name.replace(/\.(midi?|smf)$/i, '') : open.kind === 'midi' ? open.key : 'MIDI file';
    const job: FoldJob = { smf: midi.smf, title: midi.smf.name?.trim() || name, credit: this.#credit(open, midi.smf) };
    this.view.tab = 'graph';
    this.view.message = null;
    const play = (made: Imported) => {
      // (the file now a piece: its name .md, from the first frame on)
      if (open.kind === 'file' || open.kind === 'midi') this.library.open = { kind: 'file', name: `${name}.md` };
      this.#converted = made;
      // (what the piece is, its title, tags and description, is the file's frontmatter from the first frame on: the
      // folder writes no card, cells #191)
      this.piece.frontmatter = made.frontmatter;
      this.conversion.play(made.story ?? [{ source: made.source, says: '' }]);
    };
    let worker: Worker;
    try {
      worker = new Worker(new URL('../fold.worker.ts', import.meta.url), { type: 'module' });
    } catch {
      // (no workers: folded here, at once, then replayed)
      return play(cellsFromMidi(job.smf, job.title, { shorten: true, credit: job.credit, story: true }));
    }
    this.#folder = worker;
    this.conversion.folding();
    const done = () => {
      if (this.#folder === worker) this.#folder = null;
      worker.terminate();
    };
    worker.onmessage = (e: MessageEvent<FoldAnswer>) => {
      if (this.#folder !== worker) return;
      done();
      play(e.data.made);
    };
    worker.onerror = () => {
      if (this.#folder !== worker) return;
      done();
      this.conversion.stop();
      this.view.message = 'The folder stopped with an error: the MIDI file is as it was.';
    };
    worker.postMessage(job);
  }

  /** Stop a conversion on its way (`convert`): while folding, the MIDI file as it was; while replaying, the piece as far as it got (`say`: told so). */
  stopFolding(say = true): void {
    const phase = this.conversion.phase;
    if (!phase) return;
    this.#folder?.terminate();
    this.#folder = null;
    this.conversion.stop();
    if (say) this.view.message = phase === 'folding' ? 'Stopped: the MIDI file is as it was.' : 'Stopped converting: the piece is as far as it got, and plays the same.';
  }

  /** Save the piece's notes as a MIDI file (#307): as MIDI out sends them, a track a channel, its tempo map as tempos. */
  saveMidi(): void {
    const result = this.piece.result;
    if (!result.ok) return;
    const { smf, dropped } = pieceMidi(result, codeShifts(result), result.off, this.piece.title);
    const bytes = writeMidi(smf);
    download(new Blob([bytes.buffer as ArrayBuffer], { type: 'audio/midi' }), fileName(this.piece.file, '.mid'));
    const notes = smf.tracks.reduce((n, t) => n + t.notes.length, 0);
    this.view.message = `Saved as MIDI: ${notes} notes on ${smf.tracks.length} channel${smf.tracks.length === 1 ? '' : 's'}${dropped ? `; ${dropped} out of MIDI’s range left out` : ''}.`;
  }

  /** Save the piece in this browser (as a file when it came from one); it's then the piece open. */
  saveHere(): void {
    const r = savePiece(this.piece.file);
    if ('error' in r) this.view.message = r.error;
    else {
      this.library.refresh();
      this.library.open = { kind: 'saved', id: r.piece.id };
      this.view.message = `Saved “${r.piece.title}” in this browser.`;
    }
  }

  /**
   * Render the piece as written to a WAV (offline: faster than it plays) and download it: through cells' render where
   * the live player plays (`?player=cells`, #755), else through the own chain's.
   */
  async render(): Promise<void> {
    const result = this.piece.result;
    if (this.rendering || !result.ok) return;
    this.rendering = true;
    this.view.message = `Rendering ${Math.round(renderLength(result))} s…`;
    try {
      let file: Blob;
      let said: string;
      if (this.playback.player instanceof ShellPlayer) {
        const filed = mine.layer.filed;
        const r = await exportWav({
          code: this.piece.code,
          env: this.piece.env,
          locked: this.piece.locked,
          ...(filed.length ? { mine: filed.map((f) => [f.fragment.id, f.fragment.text] as const) } : {}),
        });
        if (!r.ok) throw new Error(r.why);
        file = new Blob([r.bytes as Uint8Array<ArrayBuffer>], { type: 'audio/wav' });
        said = `Rendered by cells: ${r.seconds.toFixed(0)} s, ${r.rms.toFixed(1)} dB average, peak ${r.peak.toFixed(1)} dB.`;
      } else {
        const buf = await renderPiece(result, codeShifts(result));
        const l = loudness(buf);
        file = wav(buf);
        said = `Rendered: ${buf.duration.toFixed(0)} s, ${l.rms.toFixed(1)} dB average, peak ${l.peak.toFixed(1)} dB.`;
      }
      const url = URL.createObjectURL(file);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName(this.piece.file, '.wav');
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      this.view.message = said;
    } catch (e) {
      this.view.message = `Couldn’t render: ${(e as Error).message}`;
    } finally {
      this.rendering = false;
    }
  }

  /** Add a new cell: it opens in its sheet. */
  add(): void {
    if (this.piece.midi) return;
    this.view.focusOn(this.piece.add());
  }

  /** A rename (the new source): the sheet follows the cell to its new name. */
  rename(source: string, to: string): void {
    this.piece.code = source;
    this.view.focusOn(to);
  }

  /** Show a cell's line in the code. */
  async showInCode(name: string): Promise<void> {
    this.view.tab = 'code';
    this.view.code = true;
    await tick(); // the code view has to be visible before it can take focus
    // an unnamed cell lives inside the line it's written on: λ<line>_<column>
    const lambda = /^λ(\d+)_/.exec(name);
    const i = lambda ? +lambda[1]! - 1 : declLine(this.piece.code, name);
    // (a cell a `use` line gave: that line, #480)
    const use = i < 0 ? this.piece.result.takes?.find((u) => u.gave.includes(`&${name}`)) : undefined;
    if (i >= 0 || use) this.editor?.showLine(use ? use.span.line : i + 1);
  }

  // ---- the performance overlay (ui/PerfOverlay.svelte)
  readonly perfSources = {
    playing: () => transportClock.state === 'playing',
    audio: () => this.playback.player.audioInfo(),
  };
  readonly perfMeta = () => ({
    version: `${__BUILD__.version} (${shortVersion(__BUILD__)})`,
    piece: { title: this.piece.title ?? null, graphNodes: this.piece.graph.nodes.length, cells: this.piece.program.cells.size },
  });
  // what the overlay's full test does to the page: open a piece, play it, tune the audio anew; and puts it all back
  #beforeTest: { open: Open; file: string; tab: Tab } | null = null;
  #retuned = false;
  readonly perfTest: RunController = {
    open: async (key) => {
      this.#beforeTest ??= { open: this.library.open, file: this.piece.file, tab: this.view.tab };
      await this.pick(`example:${key}`);
      const open = this.library.open;
      return open.kind === 'example' && open.key === key;
    },
    retune: async (t) => {
      this.#retuned = true;
      await this.playback.player.retune(t);
    },
    play: () => this.playback.toggle(),
    stop: () => this.playback.pause(),
    audioState: () => this.playback.player.audioInfo().state,
    hidden: () => document.hidden,
    finish: async () => {
      if (this.#retuned) await this.playback.player.retune(null);
      this.#retuned = false;
      const before = this.#beforeTest;
      if (before) {
        this.library.open = before.open;
        this.piece.open(before.file);
        this.view.tab = before.tab;
        this.library.opened++;
        this.playback.stop();
      }
      this.#beforeTest = null;
    },
  };

  dispose(): void {
    this.playback.dispose();
    this.midi.dispose();
    this.learn.dispose();
    this.recorder.dispose();
    this.keys.dispose();
  }
}

export const [getStudio, setStudio] = createContext<Studio>();
