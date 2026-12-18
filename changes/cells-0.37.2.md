### Changed

- **The language moves to v0.37.2** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)), a patch: nothing a saved piece plays changes.
  - **In cells, not used here yet:** the hands on the live player (strike, damp, bow, scrub, grab) and a pause that holds the root clock still while the player renders on (decision 138). These were the last things the switch to cells' live player waited on (#755).
  - The core text cells writes (decisions 135 and 136), and the hashes of three ensemble instruments (`range=` is not heard), change. Nothing plays differently.
