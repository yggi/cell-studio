### Added
- **`{lap}` in a label** (#29): how many times the cell has come round, from 0 (`label="lap {lap}"`; another cell's, `{&tune:lap}`), as it plays. Until the next move of cells' pin the editor still warns that `{lap}` isn't a label field.

### Fixed
- **A section's playheads show its own time** (#29): what a selector switches on shows where it plays, from its top, or with `restart=resume` where it stopped, on its notes, levels, parameters and harmonies, and in the steps that travel along its wires. They showed the global clock. No piece sounds different.
