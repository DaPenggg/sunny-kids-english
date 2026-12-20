import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'www');
const files = [
  'index.html',
  'admin.html',
  'styles.css',
  'audio-map.js',
  'analytics.js',
  'family-sync.js',
  'app.js',
  'manifest.json',
  'sw.js',
  'icon-192.png',
  'icon-512.png'
];

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

for (const file of files) {
  const src = path.join(root, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(outDir, file));
  }
}
const audioSrc = path.join(root, 'audio');
if (fs.existsSync(audioSrc)) {
  fs.cpSync(audioSrc, path.join(outDir, 'audio'), { recursive: true });
}
console.log(`Copied web assets + audio/ to www/`);
