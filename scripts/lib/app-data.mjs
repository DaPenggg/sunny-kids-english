// 在 Node 中加载 app.js 的纯数据段与各内容扩充包（不启动 DOM / 业务逻辑）。
// 供 generate-audio.mjs 与 content-check.mjs 共用，保证「需要音频的内容」只有一份口径。
import fs from 'node:fs';
import path from 'node:path';

// 与 index.html 的加载顺序一致（只列会扩充可发音内容的纯数据文件）。
export const CONTENT_SCRIPTS = [
  'data-words.js',
  'data-spelling.js',
  'books-l1.js',
  'data-shadow.js',
  'data-sentences.js',
  'data-books-more.js'
];

export function loadAppData(root = process.cwd()) {
  const appCode = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  const dataPart = appCode.split('// App State')[0];
  const extras = CONTENT_SCRIPTS
    .map((file) => fs.readFileSync(path.join(root, file), 'utf8'))
    .join('\n;\n');
  const win = {};
  const factory = new Function(
    'window',
    `${dataPart}\n;\n${extras}\n;
     return { ALPHABET, CATEGORIES, SPELLING_WORDS, SENTENCES, BOOK_SETS, SHADOW_SCENES, PRAISE_WORDS };`
  );
  return { data: factory(win), window: win };
}

// 应用里所有应该由 audio-map.js 提供离线音频的文本（统一小写去重）。
// 返回 Map<normalizedText, { text, sources: string[] }>。
export function collectSpeakableTexts(data) {
  const need = new Map();
  const add = (value, source) => {
    const text = String(value == null ? '' : value).trim();
    if (!text) return;
    const key = text.toLowerCase();
    const entry = need.get(key);
    if (entry) {
      if (!entry.sources.includes(source)) entry.sources.push(source);
    } else {
      need.set(key, { text, sources: [source] });
    }
  };

  (data.ALPHABET || []).forEach((item) => {
    add(item.letter, 'alphabet');
    add(item.word, 'alphabet');
    add(`${item.letter}. ${item.word}`, 'alphabet');
    add(`${item.letter} is for ${item.word}`, 'alphabet');
  });
  (data.CATEGORIES || []).forEach((cat) => {
    (cat.items || []).forEach((item) => add(item.word, `theme:${cat.id}`));
  });
  Object.values(data.SPELLING_WORDS || {}).forEach((list) => {
    (Array.isArray(list) ? list : []).forEach((item) => add(item.word, 'spelling'));
  });
  (data.SENTENCES || []).forEach((item) => add(item.text, 'sentence'));
  (data.BOOK_SETS || []).forEach((set) => {
    (set.pages || []).forEach((page) => {
      add(page.word, `book:${set.id}`);
      add(page.text, `book:${set.id}`);
    });
  });
  (data.SHADOW_SCENES || []).forEach((scene) => {
    (scene.items || []).forEach((item) => add(item.text, `shadow:${scene.id}`));
  });
  (data.PRAISE_WORDS || []).forEach((word) => add(word, 'praise'));
  add('Try again', 'ui');
  add('Slow speed', 'ui');
  add('Normal speed', 'ui');

  return need;
}

export function loadAudioMap(root = process.cwd()) {
  const file = path.join(root, 'audio-map.js');
  if (!fs.existsSync(file)) return {};
  const win = {};
  new Function('window', fs.readFileSync(file, 'utf8'))(win);
  return win.AUDIO_MAP || {};
}

// 与 generate-audio.mjs 相同的 MP3 合法性判断（拒绝 WAV 伪装）。
export function isValidMp3(filePath) {
  if (!fs.existsSync(filePath)) return false;
  const stat = fs.statSync(filePath);
  if (!stat.isFile() || stat.size < 500) return false;
  const fd = fs.openSync(filePath, 'r');
  const buf = Buffer.alloc(4);
  try {
    fs.readSync(fd, buf, 0, 4, 0);
  } finally {
    fs.closeSync(fd);
  }
  if (buf.toString('ascii') === 'RIFF') return false;
  if (buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33) return true; // ID3
  if (buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0) return true; // MPEG frame sync
  return false;
}
