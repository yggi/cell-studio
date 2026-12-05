import { describe, expect, it } from 'vitest';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildPlugin, pluginNames } from './plugins.mjs';

describe('the plugins’ WASM modules (#736)', () => {
  it('there is one, fiveto12', () => expect(pluginNames()).toEqual(['fiveto12']));

  for (const name of pluginNames())
    it(`${name}: the committed module is a fresh build’s, byte for byte, and imports nothing`, async () => {
      const out = await buildPlugin(name, join(mkdtempSync(join(tmpdir(), 'plugin-')), `${name}.wasm`));
      const committed = readFileSync(join('plugins', name, `${name}.wasm`));
      expect(Buffer.compare(readFileSync(out), committed), 'run npm run plugins and commit the module').toBe(0);
      expect(WebAssembly.Module.imports(new WebAssembly.Module(committed))).toEqual([]);
    }, 60_000);
});
