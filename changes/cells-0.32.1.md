### Changed

- **The language moves to v0.32.1** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)), a patch: three of cells' entry points load when they are the first a program imports (yggi/cells#1001). Nothing a saved piece plays changes; the test setup that loaded cells' root entry first (`src/cellsFirst.setup.ts`) is gone.
