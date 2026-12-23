#!/usr/bin/env node
// HTML 结构校验：用 parse5 解析每个页面，要求容器元素都有显式闭合标签。
// 背景：4a1c2e7 事故中 index.html 少了一个 </section>，导致所有 tab 面板被嵌进
// #tab-plan，非首页 tab 全部不可见。允许省略结束标签的元素（p/li/td…）与 void 元素除外。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// HTML 规范允许省略结束标签的元素。
const OPTIONAL_END = new Set([
  'html', 'head', 'body', 'p', 'li', 'dt', 'dd', 'option', 'optgroup',
  'td', 'th', 'tr', 'thead', 'tbody', 'tfoot', 'colgroup', 'caption', 'rt', 'rp'
]);
// HTML 规范中的 void 元素（没有结束标签）。
const VOID = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link',
  'meta', 'param', 'source', 'track', 'wbr'
]);

function findUnclosed(html) {
  const problems = [];
  const document = parse(html, {
    sourceCodeLocationInfo: true,
    onParseError: (err) => {
      const line = err.startLine || '';
      problems.push(`parse error ${err.code}${line ? ` @line ${line}` : ''}`);
    }
  });

  const walk = (node) => {
    if (node.tagName && node.sourceCodeLocation && !node.sourceCodeLocation.endTag &&
        !OPTIONAL_END.has(node.tagName) && !VOID.has(node.tagName)) {
      const id = (node.attrs || []).find((attr) => attr.name === 'id');
      const line = html.slice(0, node.sourceCodeLocation.startOffset).split('\n').length;
      problems.push(`<${node.tagName}${id ? `#${id.value}` : ''}> 未闭合 @line ${line}`);
    }
    for (const child of node.childNodes || []) walk(child);
  };
  walk(document);
  return problems;
}

// 自检：确认校验器能抓到「缺少 </section>」这类结构错误，避免解析器升级后静默失效。
const selfTest = findUnclosed('<main><section><div>hi</section></main>');
if (!selfTest.length) {
  console.error('FAIL  HTML 校验器自检失败：没有发现 <div> 未闭合');
  process.exit(1);
}

const pages = fs.readdirSync(root).filter((file) => file.endsWith('.html')).sort();
let failed = 0;
for (const page of pages) {
  const problems = findUnclosed(fs.readFileSync(path.join(root, page), 'utf8'));
  if (problems.length) {
    failed += 1;
    console.error(`FAIL  ${page}`);
    problems.forEach((problem) => console.error(`      - ${problem}`));
  } else {
    console.log(`PASS  ${page} 标签闭合完整`);
  }
}

console.log(`\n${pages.length - failed}/${pages.length} pages passed HTML structure check`);
if (failed) process.exit(1);
