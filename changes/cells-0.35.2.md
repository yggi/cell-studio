### Changed

- **The language moves to v0.35.2** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)), a patch: nothing a saved piece plays here changes.
  - **Live playback in cells** (its decisions 122 to 124): a played `free()` and an instrument's knobs move without compiling, controls carry addresses (`controlsOf`), a live player swaps a piece in while what rings goes on, and a host shell (`@yggi/cells/web`) plays it in a browser. This app doesn't use them yet; it plays through its own chain.
  - cells' own renderer now plays a ramp that the next note cuts up to that note. This app doesn't play through that renderer, so nothing here sounds different.
  - A `free()` written inside a fragment's body now warns on the line that takes it.
