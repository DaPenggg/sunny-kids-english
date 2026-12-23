import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));

// Top-level file types that make up the deployed app. Everything is copied
// verbatim so filenames (and the `?v=` query strings referenced by index.html
// and sw.js) stay exactly the same as in the source tree.
const STATIC_EXTENSIONS = new Set([
  '.html', '.css', '.js', '.json', '.png', '.svg', '.ico', '.webmanifest', '.txt'
]);

// Build/deploy metadata that must not be shipped to the browser.
const STATIC_EXCLUDE = new Set([
  'package.json',
  'package-lock.json',
  'capacitor.config.json',
  'vite.config.js'
]);

// Directories copied as-is (offline MP3 library).
const STATIC_DIRS = ['audio'];

function listStaticFiles() {
  return fs
    .readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => STATIC_EXTENSIONS.has(path.extname(name)))
    .filter((name) => !STATIC_EXCLUDE.has(name))
    .sort();
}

/**
 * Copies the classic app files into dist/ unchanged and drops the no-op entry
 * chunk. Vite still owns the dev server, preview server and build orchestration;
 * it just doesn't rewrite the app's global scripts or cache-busted URLs.
 */
function copyStaticApp() {
  let outDir;
  return {
    name: 'sunny-kids:copy-static-app',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(root, config.build.outDir);
    },
    closeBundle() {
      const entryChunk = path.join(outDir, 'vite-entry.js');
      if (fs.existsSync(entryChunk)) fs.rmSync(entryChunk);

      for (const file of listStaticFiles()) {
        fs.copyFileSync(path.join(root, file), path.join(outDir, file));
      }
      for (const dir of STATIC_DIRS) {
        const src = path.join(root, dir);
        if (fs.existsSync(src)) {
          fs.cpSync(src, path.join(outDir, dir), { recursive: true });
        }
      }
    }
  };
}

export default defineConfig({
  // Relative base keeps GitHub Pages project subpaths and Capacitor file:// working.
  base: './',
  publicDir: false,
  plugins: [copyStaticApp()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // No module preload / polyfill injection: the app is plain classic scripts.
    modulePreload: false,
    // Keep hashing off; filenames are stable because nothing is bundled.
    rollupOptions: {
      input: path.join(root, 'scripts/vite-entry.js'),
      output: {
        entryFileNames: 'vite-entry.js',
        chunkFileNames: 'vite-entry.js',
        assetFileNames: '[name][extname]'
      }
    }
  }
});
