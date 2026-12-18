### Changed

- **The language moves to v0.37.1** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)), a patch: nothing a saved piece plays changes.
  - **A sound tape's strip of recordings** (`&tape write=&mix length=8 sound(a) sound(b)`, a head at `at=sound(a)`, decision 117) and **a live input as a voice** (`s=input(EP-133)`, decision 118): both compile and are drawn with no diagnostic, but this app's own audio doesn't play them yet, so such a tape starts empty and such a voice plays no input (#755, as for `s=sound(…)` in #744).
  - **In cells, not used here yet:** resonators and sound tapes in cells' own render (every example now renders there), taps, the onset probe and a mix cell's tap: what the switch to cells' live player needs (#755).
