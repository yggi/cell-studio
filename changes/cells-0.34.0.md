### Changed
- **The language moves to v0.34.0** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)):
  - **A ramp comes round**: its last step ramps to the next lap's first value, where it held its last value and jumped. **`edge`** after `ramp` keeps the hold (a one-way fade, a riser, an envelope a note restarts), and **`wrap` is gone**: an error that says to write `ramp` alone, or `ramp edge`. A control's knob reads `ramp edge .5` as it reads `ramp .5`.
  - **A ramp on a line that starts notes warns**: notes that glide take `glide=` on their voice.
  - **`mirror`** plays a line there and back, each lap the other way; **digits by name** read where the piece is (`&bar.beat`, `&bar.pulse`, `&tune.step`).
  - **Guides**: lines a frontend plays beside a score, read back by their card (cells' decision 112); this app plays none yet.
  - **New in the library**: the tutorial's *Digits: where in the bar*; *Mirrors* gains a bass that goes there and back; four example ramps (in *Style*, *Noises* and *Cellscape*) now come round.

  A saved piece that writes `ramp wrap` opens as an error: drop `wrap`. One whose ramp ends away from where it starts now glides back at the end of each lap, and so does one still written `map=lin`, which opens as `ramp` (Migrate); write `ramp edge` to keep the hold. A ramp that ends where it starts sounds the same.
