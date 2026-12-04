// The gallery: mock up what the graph draws, and take pictures of it (contact sheets, design mock-ups).
// One tool, one subject at a time; the `gallery` skill (.claude/skills/gallery/SKILL.md) says how to read the pictures.
//
//   node tools/gallery.mjs wheels [--fast] [secs] [pieces…]   every kind of wheel (--fast: set up directly, no build)
//   node tools/gallery.mjs edges [secs] [pieces…]             every kind of edge in every state, on bare nodes
//   node tools/gallery.mjs golden                            the golden graph: every wheel and edge, in one real graph
//   node tools/gallery.mjs zoom [secs] pieces…               close-ups of cells in the real graph (ZOOM=parts,teile; default: every wheel with bulbs)
//   node tools/gallery.mjs edge-mockups                      the edge styles' options on the real Graph (docs/notes/edge-styles.md)
//   node tools/gallery.mjs labels                            how edges, nets, sub-wheels, nodes and belts could be labelled (#137, #274)
//   node tools/gallery.mjs mockups                            the wheel design questions (#107)
//   node tools/gallery.mjs uses                               how a `use` line's group is drawn: options side by side (#480)
//   node tools/gallery.mjs bulbs                              a meter's own cells as nodes or carried by its wheel: options side by side (#597, #701)
//   node tools/gallery.mjs bulb-detail                        the meter's wheel with bulb room: where its bulbs sit, three ways (#597, #701)
//   node tools/gallery.mjs modules                            how a module and a voice's jacks are drawn: a mock-up of Patchbay (#554)
//   node tools/gallery.mjs roll [secs]                        a cell's piano roll in each state (#211)
//   node tools/gallery.mjs keys                               the dock's on-screen keys and drum pads in each state (#255)
//   node tools/gallery.mjs graphs                             every example's graph as the library's miniature (tools/graphs.mjs)
//   node tools/gallery.mjs time [pieces…]                     the time view of each piece in the real app, in each state (#286)
//   node tools/gallery.mjs browser                            the fragment browser in the real app, a phone's and a desktop's: map, cards, a fragment opened
//   node tools/gallery.mjs sky [secs] [pieces…]              the tower layout's audible sky, playing: stills, filmstrips, flicker and lag
//   node tools/gallery.mjs play [secs] titles…                pieces in the built app, playing: the graph and every node's and edge's state (#11)
//   node tools/gallery.mjs shot <selector> [secs] pieces…     any element of the built app in the states asked for, with its computed styles
//   node tools/gallery.mjs pair <before> <after>               two runs of a subject, before and after, as one sheet
//
// `wheels` plays every piece in the built app (npm run build first) unless --fast; the others are always set up
// directly (tools/gallery/fast.mjs, from the working tree). A new subject: a folder in tools/gallery/ with a Sheet
// component, and a line in tools/gallery/harness.ts.
const [subject, ...args] = process.argv.slice(2);
const SUBJECTS = [
  'wheels',
  'edges',
  'edge-mockups',
  'golden',
  'zoom',
  'mockups',
  'uses',
  'bulbs',
  'bulb-detail',
  'modules',
  'fragments',
  'roll',
  'keys',
  'labels',
  'graphs',
  'time',
  'browser',
  'play',
  'sky',
  'shot',
  'pair',
];
if (!SUBJECTS.includes(subject)) {
  console.error(`usage: node tools/gallery.mjs <${SUBJECTS.join('|')}> [--fast] [secs] [pieces…]`);
  process.exit(2);
}
if (subject === 'graphs') {
  await import('./graphs.mjs');
  process.exit(0);
}
if (subject === 'play') {
  process.argv = [process.argv[0], process.argv[1], ...args];
  await import('./gallery/play.mjs');
  process.exit(0);
}
if (subject === 'sky') {
  process.argv = [process.argv[0], process.argv[1], ...args];
  await import('./gallery/sky.mjs');
  process.exit(0);
}
// (the subjects that run on their own: the built app, or two runs' folders)
for (const [name, script] of [
  ['shot', './gallery/shot.mjs'],
  ['pair', './gallery/pair.mjs'],
]) {
  if (subject !== name) continue;
  process.argv = [process.argv[0], process.argv[1], ...args];
  await import(script);
  process.exit(process.exitCode ?? 0);
}
for (const [name, script] of [
  ['time', './gallery/time.mjs'],
  ['browser', './gallery/browser.mjs'],
]) {
  if (subject !== name) continue;
  process.argv = [process.argv[0], process.argv[1], ...args];
  await import(script);
  process.exit(process.exitCode ?? 0);
}
const fast = args.includes('--fast') || subject !== 'wheels';
process.argv = [process.argv[0], process.argv[1], ...args.filter((a) => a !== '--fast')];
if (fast) process.env.GALLERY_SUBJECT = subject;
await import(fast ? './gallery/fast.mjs' : './gallery/real.mjs');
