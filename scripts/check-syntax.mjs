#!/usr/bin/env node
// 对所有 JS 源文件执行 `node --check`（语法检查），跳过依赖与构建产物。
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'www', 'audio', 'android', '.gradle']);
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(path.join(dir, entry.name));
      continue;
    }
    if (/\.(js|mjs)$/.test(entry.name)) files.push(path.join(dir, entry.name));
  }
}

walk(root);
files.sort();

let failed = 0;
for (const file of files) {
  const rel = path.relative(root, file);
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
    console.log(`PASS  node --check ${rel}`);
  } catch (err) {
    failed += 1;
    console.error(`FAIL  node --check ${rel}`);
    console.error(String(err.stderr || err.message).trim());
  }
}

console.log(`\n${files.length - failed}/${files.length} files passed node --check`);
if (failed) process.exit(1);
