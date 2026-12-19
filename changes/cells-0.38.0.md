### Changed

- **The language moves to v0.38.0** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)), a minor: nothing a saved piece plays changes.
  - **In cells, not used here yet:** cells' live player plays notes laid from outside (decision 141): a followed Jambot session and a turntable turned while stopped can play through it, the last things the switch to cells' live player waited on (#755).
  - Vary reads a progression's cadence from the progression (cells#948), and `PHRASE_BARS` is gone; this app uses neither. A resonator's filters, grit and sends now sound in cells' render, and its `ring=` and `hard=` take knobs (cells#1185); no example writes either.
