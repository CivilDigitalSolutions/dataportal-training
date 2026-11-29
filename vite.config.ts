import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

/** Lists every file under `public/` so the service worker can precache it. */
function listPublic(dir: string, root = dir): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? listPublic(p, root) : [relative(root, p).split('\\').join('/')];
  });
}

/**
 * Emits `sw.js` at build time with the full list of built assets, so the whole app
 * works offline after the first visit. The cache name changes whenever any asset does.
 */
function serviceWorker(): Plugin {
  return {
    name: 'training-service-worker',
    apply: 'build',
    generateBundle(_options, bundle) {
      const built = Object.keys(bundle).filter((f) => !f.endsWith('.map'));
      const assets = ['./', 'index.html', ...built.filter((f) => f !== 'index.html'), ...listPublic('public')].map((f) => (f === './' ? f : `./${f}`));
      const version = createHash('sha256').update(built.sort().join('|')).digest('hex').slice(0, 12);
      const source = readFileSync('sw/sw.template.js', 'utf8')
        .replace('__VERSION__', version)
        .replace('__ASSETS__', JSON.stringify(assets, null, 2));
      this.emitFile({ type: 'asset', fileName: 'sw.js', source });
    },
  };
}

// Relative base so the build works from any path (GitHub Pages, an intranet folder, a USB stick behind a static server).
export default defineConfig({
  base: './',
  plugins: [react(), serviceWorker()],
  build: { sourcemap: false },
  test: { include: ['test/**/*.test.ts'] },
} as any);
