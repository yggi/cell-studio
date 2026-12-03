// Loads cells' root entry before a test file's own imports. At cells v0.32.0, `@yggi/cells/inspect`, `/midi` and `/time`
// can't be the first of cells a module graph loads: engine/realize.ts reaches engine/sameness.ts, which reads realize's
// `SILENT` as it loads, before realize has set it (yggi/cells#1001). The root entry loads them in an order that works, and
// the app's bundle already does. Goes when the pin carries the fix.
import '@yggi/cells';
