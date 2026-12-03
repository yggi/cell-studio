import { defineConfig } from 'vitest/config';
import { runnerImport, type Plugin } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { VitePWA } from 'vite-plugin-pwa';
import { execSync } from 'node:child_process';
import { buildInfo } from './tools/build-info';

// what this build is: its commit, branch and date, and the dependencies it ships (tools/build-info.ts; every one of them is listed)
const build = buildInfo({
  dir: process.cwd(),
  env: process.env,
  git: (args) => {
    try {
      return execSync(`git ${args.join(' ')}`, { stdio: ['ignore', 'pipe', 'ignore'] })
        .toString()
        .trim();
    } catch {
      return '';
    }
  },
  now: new Date(),
});

/** `virtual:examples-index`: the library's listing of examples (tools/examples-index.ts), made when the build starts; rebuilt when a file in examples/ changes. */
const examplesIndex = (): Plugin => {
  const id = 'virtual:examples-index';
  return {
    name: 'examples-index',
    resolveId: (source) => (source === id ? `\0${id}` : undefined),
    async load(loaded) {
      if (loaded !== `\0${id}`) return undefined;
      // (the generator is TypeScript over src/engine: loaded through vite, not as part of this config)
      const { module } = await runnerImport<typeof import('./tools/examples-index')>('./tools/examples-index.ts', { configFile: false });
      // (kept by what it is made from: tools/examples-index.ts, cachedExamplesIndexModule)
      return module.cachedExamplesIndexModule();
    },
    configureServer(server) {
      server.watcher.add('examples');
      server.watcher.on('all', (_, file) => {
        if (!file.endsWith('.md')) return;
        const mod = server.moduleGraph.getModuleById(`\0${id}`);
        if (mod) server.reloadModule(mod);
      });
    },
  };
};

export default defineConfig({
  define: { __BUILD__: JSON.stringify(build) },
  // relative base: the app works under any path (the Pages URL /cell-studio/, a preview subfolder, a local server)
  base: './',
  // the language ships TypeScript (its `module` condition) and has no dependencies of its own: the dev server serves it as
  // it serves src/, not pre-bundled, since the optimizer reads each entry's exports with a JavaScript lexer that a
  // TypeScript `x! / y` throws off, and then falls back to a JSX parse that fails on `import type` (#627; tools/devserver.test.ts)
  optimizeDeps: { exclude: ['@yggi/cells'] },
  plugins: [
    examplesIndex(),
    svelte(),
    VitePWA({
      // 'prompt': a new service worker waits until the user accepts (UpdateToast), so a piece is never cut off by a reload
      registerType: 'prompt',
      includeAssets: ['icon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Cell studio',
        short_name: 'Cell studio',
        description: 'A minimal music language where everything is a cell.',
        display: 'standalone',
        // theme-color (index.html) and the surface colour of src/app.css
        theme_color: '#2f3652',
        background_color: '#1f222b',
        start_url: './',
        scope: './',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml' },
        ],
      },
      // precache the app shell and the lazily loaded Tone chunk: the whole app works offline after the first visit
      // (but not a PR preview's page, `pr-<n>/` inside the app's folder and so inside its worker's scope: it would be
      // answered with the app's own index.html; the preview's page registers its own worker for its folder)
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2}'], navigateFallback: 'index.html', navigateFallbackDenylist: [/\/pr-\d+\//] },
    }),
  ],
  test: {
    environment: 'node',
    // (cells' root entry first, src/cellsFirst.setup.ts says why)
    setupFiles: ['src/cellsFirst.setup.ts'],
    isolate: false,
    fsModuleCache: true,
    // (a test past 5 s shows its time in the report: in the quick project, a candidate for the slow one)
    slowTestThreshold: 5_000,
    // (`--changed` runs every test when one of these moves: what tests read from disk, not import; vitest's own defaults too)
    // (matched against absolute paths: the folders of this repository, not src/midi/)
    forceRerunTriggers: ['**/package.json/**', '**/package-lock.json/**', '**/vite.config.*/**', ...['node_modules/@yggi/cells/**'].map((f) => `${import.meta.dirname}/${f}`)],
    // Two projects (docs/testing.md): `quick`, every test but the heavy sweeps, in every `npm test`; `slow` (`*.slow.test.ts`:
    // the folder over whole pieces and libraries, a minute or two), run by `npm test` only when the change reaches them
    // (tools/test.mjs), and always by `npm run test:all` (CI runs it by hand only).
    projects: [
      {
        extends: true,
        test: {
          name: 'quick',
          include: ['src/**/*.test.ts', 'tools/**/*.test.ts'],
          exclude: ['**/*.slow.test.ts', '**/node_modules/**'],
          // (the layout tests of the largest pieces run near the default 5 s when the suite runs in parallel: #215)
          testTimeout: 20_000,
        },
      },
      {
        extends: true,
        test: {
          name: 'slow',
          // (tools/test.mjs narrows it to the files a change reaches)
          include: process.env.SLOW_TESTS ? (JSON.parse(process.env.SLOW_TESTS) as string[]) : ['src/**/*.slow.test.ts', 'tools/**/*.slow.test.ts'],
          // (a budget for a loaded machine, not a measure: each takes 15–60 s idle, and a slow test fails on what it finds)
          testTimeout: 600_000,
        },
      },
    ],
  },
});
