#!/usr/bin/env node
// 内容覆盖矩阵校验（无浏览器依赖）：
//   1) 每个主题 × 三档（seed≤L1 / starter≤L2 / explorer≤L3，与 app.js 的 maxLevel 过滤一致）都有可玩内容；
//   2) audio-map.js 的每条映射都指向存在且合法的 MP3；
//   3) 所有需要离线音频的文本 100% 有映射。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  loadAppData,
  collectSpeakableTexts,
  loadAudioMap,
  isValidMp3
} from './lib/app-data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TIERS = [
  { key: 'seed', maxLevel: 1 },
  { key: 'starter', maxLevel: 2 },
  { key: 'explorer', maxLevel: 3 }
];
// P0 验收基线（docs/content-taxonomy.md §4）：至少 14 个主题 × 3 档。
const P0_MIN_THEMES = 14;
// README / 课程文档里的 14 个核心主题，必须始终存在。
const CORE_THEME_IDS = [
  'animals', 'fruits', 'colors', 'numbers', 'school', 'actions', 'food',
  'vehicles', 'body', 'family', 'weather', 'clothes', 'home', 'feelings'
];

const failures = [];
const notes = [];
function fail(message) {
  failures.push(message);
  console.error(`FAIL  ${message}`);
}
function ok(message) {
  console.log(`PASS  ${message}`);
}
function note(message) {
  notes.push(message);
  console.log(`NOTE  ${message}`);
}

// ---------- 1. 主题 × 三档矩阵 ----------
const { data } = loadAppData(root);
const categories = Array.isArray(data.CATEGORIES) ? data.CATEGORIES : [];

console.log('\n== 主题覆盖矩阵（该档可见词数） ==');
console.log('theme'.padEnd(14) + TIERS.map((t) => t.key.padStart(10)).join('') + '   L1/L2/L3');

const emptyCells = [];
for (const cat of categories) {
  const items = Array.isArray(cat.items) ? cat.items : [];
  const counts = TIERS.map((tier) => items.filter((item) => Number(item.level) <= tier.maxLevel).length);
  const exact = [1, 2, 3].map((level) => items.filter((item) => Number(item.level) === level).length);
  const rowOk = counts.every((n) => n > 0);
  if (!rowOk) emptyCells.push(`${cat.id}(${TIERS.filter((_, i) => counts[i] === 0).map((t) => t.key).join(',')})`);
  console.log(
    String(cat.id).padEnd(14) +
    counts.map((n) => String(n).padStart(10)).join('') +
    `   ${exact.join('/')} ${rowOk ? 'OK' : 'GAP'}`
  );
}

if (categories.length < P0_MIN_THEMES) {
  fail(`主题数 ${categories.length} < P0 基线 ${P0_MIN_THEMES}`);
} else {
  ok(`主题数 ${categories.length} ≥ P0 基线 ${P0_MIN_THEMES}`);
}
const missingCore = CORE_THEME_IDS.filter((id) => !categories.some((cat) => cat.id === id));
if (missingCore.length) fail(`缺少核心主题: ${missingCore.join(', ')}`);
else ok(`核心 14 主题齐全`);

if (emptyCells.length) fail(`存在空档（主题 × 档位）: ${emptyCells.join(', ')}`);
else ok(`主题 × 三档无空档（${categories.length} × ${TIERS.length} = ${categories.length * TIERS.length} 格）`);

// 精确级别分布只作提示：explorer 仍可玩 L1/L2 内容，不视为空档。
const noL3 = categories.filter((cat) => !(cat.items || []).some((item) => Number(item.level) === 3)).map((cat) => cat.id);
if (noL3.length) note(`以下主题没有 L3 词（explorer 仍可玩 L1/L2）: ${noL3.join(', ')}`);

// ---------- 2. 音频映射完整性 ----------
console.log('\n== 音频映射 ==');
const audioMap = loadAudioMap(root);
const entries = Object.entries(audioMap);
const brokenFiles = entries.filter(([, rel]) => !isValidMp3(path.join(root, rel)));
if (brokenFiles.length) {
  fail(`audio-map 指向缺失/非法 MP3: ${brokenFiles.length} 条（如 ${brokenFiles[0][0]} -> ${brokenFiles[0][1]}）`);
} else {
  ok(`audio-map ${entries.length} 条映射全部指向合法 MP3`);
}

// ---------- 3. 内容 → 音频 100% 覆盖 ----------
const need = collectSpeakableTexts(data);
const missing = [];
for (const [key, item] of need) {
  if (!audioMap[key]) missing.push(`${item.text}  <- ${item.sources.join(',')}`);
}
const coverage = need.size ? ((need.size - missing.length) / need.size) * 100 : 100;
if (missing.length) {
  fail(`音频覆盖 ${coverage.toFixed(1)}%（${need.size - missing.length}/${need.size}），缺 ${missing.length} 条`);
  missing.slice(0, 20).forEach((line) => console.error(`      - ${line}`));
  if (missing.length > 20) console.error(`      ... 其余 ${missing.length - 20} 条`);
} else {
  ok(`音频映射 100% 覆盖（${need.size}/${need.size} 条可发音文本）`);
}

// 多余的旧映射只提示，不影响结果（共享音频 / 历史遗留）。
const neededKeys = new Set(need.keys());
const unused = entries.map(([key]) => key).filter((key) => !neededKeys.has(key));
if (unused.length) note(`audio-map 有 ${unused.length} 条当前内容未引用的旧映射`);

const orphanFiles = fs.readdirSync(path.join(root, 'audio'))
  .filter((file) => file.endsWith('.mp3'))
  .filter((file) => !entries.some(([, rel]) => rel === `audio/${file}`));
if (orphanFiles.length) note(`audio/ 有 ${orphanFiles.length} 个未被 audio-map 引用的 MP3`);

// ---------- 汇总 ----------
console.log('\n== 汇总 ==');
console.log(`themes=${categories.length} tiers=${TIERS.length} phrases=${need.size} audioEntries=${entries.length} coverage=${coverage.toFixed(1)}%`);
if (failures.length) {
  console.error(`\n${failures.length} 项校验失败`);
  process.exit(1);
}
console.log('全部校验通过');
