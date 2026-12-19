// What the on-screen keys and pads say (cell-ui's `Keys` and `Pads`, its decision 011: a finger each, a slide striking
// each key it crosses), played on `studio.keys`, the path MIDI in and the computer keys take: the keys on the armed cell,
// the pads on the piece's kit.
import type { Struck } from '@yggi/cell-ui/ui';
import type { Keys } from './state/keys.svelte';

/** The keys' notes on the armed cell. */
export const playKeys =
  (keys: Pick<Keys, 'press' | 'release'>) =>
  (e: Struck): void =>
    e.on ? keys.press(e.note, e.velocity) : keys.release(e.note);

/** The pads' notes on the piece's kit, by General MIDI note. */
export const playPads =
  (keys: Pick<Keys, 'pressPad' | 'releasePad'>) =>
  (e: Struck): void =>
    e.on ? keys.pressPad(e.note, e.velocity) : keys.releasePad(e.note);
