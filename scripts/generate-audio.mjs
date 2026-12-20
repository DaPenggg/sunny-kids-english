import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const root = process.cwd();
const outDir = path.join(root, 'audio');
fs.mkdirSync(outDir, { recursive: true });

const code = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const dataPart = code.split('// App State')[0];
const fn = new Function(
  dataPart + '; return { ALPHABET, CATEGORIES, SPELLING_WORDS, SENTENCES, BOOK_SETS, SHADOW_SCENES, PRAISE_WORDS };'
);
const d = fn();

const mapByNorm = new Map();
function add(text) {
  const clean = String(text || '').trim();
  if (!clean) return;
  const norm = clean.toLowerCase();
  if (!mapByNorm.has(norm)) mapByNorm.set(norm, clean);
}

d.ALPHABET.forEach((a) => {
  add(a.letter);
  add(a.word);
  add(`${a.letter}. ${a.word}`);
  add(`${a.letter} is for ${a.word}`);
});
d.CATEGORIES.forEach((c) => c.items.forEach((it) => add(it.word)));
Object.values(d.SPELLING_WORDS).forEach((arr) => arr.forEach((it) => add(it.word)));
d.SENTENCES.forEach((s) => add(s.text));
d.BOOK_SETS.forEach((b) => b.pages.forEach((p) => {
  add(p.word);
  add(p.text);
}));
if (Array.isArray(d.SHADOW_SCENES)) {
  d.SHADOW_SCENES.forEach((sc) => sc.items.forEach((it) => add(it.text)));
}
d.PRAISE_WORDS.forEach((p) => add(p));
add('Try again');
add('Slow speed');
add('Normal speed');

const entries = Array.from(mapByNorm.entries());
console.log(`Unique normalized phrases to generate: ${entries.length}`);

function fileHash(norm) {
  return crypto.createHash('sha1').update(norm).digest('hex').slice(0, 12);
}

async function fetchToFile(url, absPath) {
  const tmpPath = `${absPath}.tmp`;
  try {
    await execFileAsync('curl', ['-fsSL', '-m', '12', '-A', 'Mozilla/5.0', '-o', tmpPath, url]);
    const st = fs.statSync(tmpPath);
    if (st.size < 500) {
      fs.unlinkSync(tmpPath);
      throw new Error(`Audio too small: ${st.size}`);
    }
    fs.renameSync(tmpPath, absPath);
  } catch (err) {
    if (fs.existsSync(tmpPath)) {
      try { fs.unlinkSync(tmpPath); } catch (_) {}
    }
    throw err;
  }
}

async function downloadOne(norm, text) {
  const hash = fileHash(norm);
  const relPath = `audio/${hash}.mp3`;
  const absPath = path.join(root, relPath);
  if (fs.existsSync(absPath) && fs.statSync(absPath).size > 500) {
    return { norm, relPath, status: 'cached' };
  }

  const isSingleWord = /^[A-Za-z]+(-[A-Za-z]+)?$/.test(text) && text.length > 1;
  const googleUrl = `https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=en-US&q=${encodeURIComponent(text)}`;
  const youdaoUrl = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&type=2`;
  const urls = isSingleWord ? [youdaoUrl, googleUrl] : [googleUrl];

  let lastErr = null;
  for (const url of urls) {
    try {
      await fetchToFile(url, absPath);
      return { norm, relPath, status: 'ok' };
    } catch (err) {
      lastErr = err;
    }
  }
  return { norm, relPath: null, status: 'fail', error: String(lastErr) };
}

const mapPath = path.join(root, 'audio-map.js');
const existingMap = {};
if (fs.existsSync(mapPath)) {
  try {
    const existingCode = fs.readFileSync(mapPath, 'utf8');
    const parsed = new Function('window', existingCode + '; return window.AUDIO_MAP || {};')({});
    Object.assign(existingMap, parsed);
  } catch (_) {}
}

const audioMap = { ...existingMap };
let okCount = 0;
let cachedCount = 0;
let failCount = 0;

const CONCURRENCY = 8;
let cursor = 0;

async function worker() {
  while (cursor < entries.length) {
    const idx = cursor++;
    const [norm, text] = entries[idx];
    const res = await downloadOne(norm, text);
    if (res.relPath) {
      audioMap[norm] = res.relPath;
      if (res.status === 'cached') cachedCount++;
      else okCount++;
    } else {
      failCount++;
      console.error(`FAIL [${text}]: ${res.error}`);
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

const sortedMap = {};
for (const key of Object.keys(audioMap).sort()) {
  sortedMap[key] = audioMap[key];
}

const outJs = `// Auto-generated local MP3 audio manifest (works offline & on iPad/China networks)\nwindow.AUDIO_MAP = ${JSON.stringify(sortedMap, null, 2)};\n`;
fs.writeFileSync(mapPath, outJs, 'utf8');
console.log(`Done! ok=${okCount}, cached=${cachedCount}, fail=${failCount}, totalMapped=${Object.keys(sortedMap).length}`);
