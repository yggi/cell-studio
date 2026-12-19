### Changed
- **Render the piece to WAV through cells** (#755, #519): where the live player plays (`?player=cells`), Render the piece to WAV writes cells' own render of the piece, worked out in the background so the page stays free. The file sounds as the live player plays it. The app's own sound still renders through its own chain. Saved pieces are unchanged.
