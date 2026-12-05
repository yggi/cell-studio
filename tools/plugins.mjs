// Builds each plugin's AssemblyScript source to its WASM module (#736, yggi/cells#691 rung 4): plugins/<name>/assembly/index.ts
// to plugins/<name>/<name>.wasm, with no imports (`--use abort=`), a garbage-collected heap and at most 16 MB of memory
// (256 pages: cells decision 085 §7). The module is committed; plugins.test.ts fails when it no longer matches a fresh build.
// Run: npm run plugins
import { readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import asc from 'assemblyscript/asc';

const ROOT = join(fileURLToPath(import.meta.url), '../../plugins');

/** The plugins with a source: their names. */
export const pluginNames = () => readdirSync(ROOT).filter((n) => existsSync(join(ROOT, n, 'assembly/index.ts')));

/** The flags every plugin is built with. */
export const FLAGS = ['-O3', '--runtime', 'incremental', '--use', 'abort=', '--maximumMemory', '256'];

/** Builds a plugin's module to `out` (its own place by default); throws with the compiler's words where it fails. */
export async function buildPlugin(name, out = join(ROOT, name, `${name}.wasm`)) {
  let errors = '';
  const { error } = await asc.main([join(ROOT, name, 'assembly/index.ts'), '-o', out, ...FLAGS], { stderr: { write: (s) => (errors += s) } });
  if (error) throw new Error(`${name}: ${errors || error.message}`);
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) for (const name of pluginNames()) console.log(await buildPlugin(name));
