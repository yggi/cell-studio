/**
 * What the player is fed from outside and feeds out: a song another clock lays (a Jambot session's, #478 rung 3, through
 * cells' laid notes, decision 141), and where the notes played also go (MIDI out, #205). The player is `shell.ts`.
 */
import type { Plan, Played, Window } from '@yggi/cells';
import type { ClockTicks } from '@yggi/cells/midi';

/** How often a feed is asked what to play next (transport quarters: seconds at 60 bpm), and how far ahead of now it is asked to. */
export const FEED_EVERY = 0.125;
// (a host tells a bar's start a beat before it, 0.33 s at 180 bpm: a note laid within that has its bar's end)
export const FEED_LEAD = 0.35;
/**
 * How far ahead a section's switch is laid, through the bars the host has told (#513): past the work that holds the page
 * at a switch (its longest task 1.5 s with Jambot's performer-spelled texts), and at most the bar the switch starts.
 */
export const SWITCH_LEAD = 2;

/**
 * A song another clock lays (a Jambot session's, #478 rung 3), played in place of the transport's run: asked, every
 * FEED_EVERY on the audio clock, what to play from where it left off to `horizon`, both on the page's clock; and, before
 * a switch, on to `beyond` where what it plays is already known (`layAhead`).
 */
export interface Feed {
  next(now: number, horizon: number, beyond?: number): readonly Fed[];
}

/** A window of a plan, and where its start is heard on the page's clock (`performance.now()`, in seconds), stretched by `scale`. */
export interface Fed {
  readonly plan: Plan;
  /** The text the plan was compiled from: what cells' live player loads to sound it (decision 141). */
  readonly code: string;
  /** The fragments its `from` lines read by their lock, where a session sent them (a version 2 score's): the live player reads them first. */
  readonly fragments?: readonly { readonly id: string; readonly text: string }[];
  readonly window: Window;
  readonly time: number;
  readonly scale: number;
  /** The bar it starts, if it starts one, and whether that bar's text is another than the bar's before (a switch). */
  readonly starts?: { readonly bar: number; readonly switched: boolean };
}

/** A bar a feed laid: where it starts on the audio clock (AudioContext seconds), and whether its text switched there. */
export interface BarLaid {
  readonly bar: number;
  readonly at: number;
  readonly switched: boolean;
}

/** How many of the latest bars laid are kept (`Player.barsLaid`): minutes of them, for measuring from outside. */
const BARS_KEPT = 256;

/**

/** Where the notes played also go (MIDI out, #205): each window's notes and MIDI clock ticks (#206), retimed onto the audio clock, and the stops. */
export interface NoteSink {
  /** A window's notes and clock ticks (seconds on `context`'s clock) and where that window ends: nothing later starts before it. */
  play(context: AudioContext, events: readonly Played[], until: number, ticks: ClockTicks | null): void;
  /** Stopped now: what was sent ahead and is still held is let go, and nothing later is sent that could cut a resume. */
  stop(context: AudioContext): void;
}
