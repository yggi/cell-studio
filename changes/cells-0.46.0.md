### Changed

- **The language moves to v0.46.0** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)), a minor. Every example plays the same notes. What can change a saved `.cells` piece:
  - A ratchet a cell counts, alone in its brackets (`[[7*&r] 5]`) or on a level line (`[1 .5]*&r`), strikes as often as `&r` says, where it struck once. To keep that, take the `*&r` off.
  - A ramp through an alternation (`ramp step=1 <.4 .1 .2>`) passes through each option's value, where it read 0 on all but one. To keep that, write 0 in the options that were silent.
  - A filter envelope's moving times are read (`attack=0..2 * &a`). To keep the time as it was, write it as a number.
  - `swing=` on a line that taps a meter or steps on another swings that line by itself, where it was ignored with a warning. To keep the line as it played, take it off.
- **Every number moves:** a line's length, its count and a generator's arguments at each lap, a level for each note of a chord, filters that follow the note (`lpkey=`), two voices multiplied (`&a * &b`), a three-band equalizer (`low=` `mid=` `high=`), and knobs live through a curve, a depth or an envelope's times. A new tutorial piece, *Filters that follow, and an equalizer*.
- **The graph shows them:** of two voices multiplied both light while they sound, and their mix's wheel at rest shows the sums and differences they make; a cell's details name a line's own swing in place of its meter's; an equalizer's depth slider spans ±15 dB.
