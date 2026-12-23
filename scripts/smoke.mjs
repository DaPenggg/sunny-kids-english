#!/usr/bin/env node
// 三档 smoke 回归（打开 / 切 tab / 完成一个任务 / 家长中心 / 周报）
// 外加三档 × 三视口的页面级可见性探针。
// 仅测试使用：Playwright + 本地静态服务器，不进入应用运行依赖。
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json'
};

function startServer() {
  const server = http.createServer((req, res) => {
    try {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(root, urlPath === '/' ? 'index.html' : urlPath);
      if (!filePath.startsWith(root)) {
        res.writeHead(403);
        res.end('forbidden');
        return;
      }
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
        res.writeHead(404);
        res.end('not found');
        return;
      }
      res.writeHead(200, {
        'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
        'Cache-Control': 'no-store'
      });
      fs.createReadStream(filePath).pipe(res);
    } catch (err) {
      res.writeHead(500);
      res.end(String(err));
    }
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, base: `http://127.0.0.1:${port}/` });
    });
  });
}

const TIERS = [
  { key: 'seed', label: '3–4 岁亲子', tabs: 4 },
  { key: 'starter', label: '4–5 岁启蒙', tabs: 9 },
  { key: 'explorer', label: '5–6 岁进阶', tabs: 9 }
];

// 页面级可见性探针：手机 / iPad 竖屏 / 桌面三种视口。
// 背景：4a1c2e7 事故中 tab 面板被嵌套进隐藏容器，DOM 存在但页面不可见。
const VIEWPORTS = [
  { key: '390x844', width: 390, height: 844 },
  { key: '768x1024', width: 768, height: 1024 },
  { key: '1024x768', width: 1024, height: 768 }
];

const results = [];
function check(name, ok, detail = '') {
  results.push({ name, ok: Boolean(ok), detail });
  const line = `${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`;
  if (ok) console.log(line);
  else console.error(line);
}

function attachCollectors(page) {
  const errors = [];
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    // 被拦截的外部 TTS 请求会打印资源加载失败；本地资源失败已由 response/requestfailed 覆盖。
    if (/Failed to load resource/i.test(msg.text())) return;
    errors.push(`console.error: ${msg.text()}`);
  });
  page.on('requestfailed', (req) => {
    const url = req.url();
    if (!url.startsWith('http://127.0.0.1')) return; // 外部 TTS 请求在测试里被拦截，不算回归
    // 切标签 / 暂停播放会让进行中的音频请求以 ERR_ABORTED 结束，这是正常的取消，不是加载失败。
    if (req.failure()?.errorText === 'net::ERR_ABORTED') return;
    errors.push(`requestfailed: ${url} ${req.failure()?.errorText || ''}`);
  });
  page.on('response', (res) => {
    if (res.url().startsWith('http://127.0.0.1') && res.status() >= 400) {
      errors.push(`http ${res.status()}: ${res.url()}`);
    }
  });
  return errors;
}

async function newTierPage(browser, base, tier, viewport = VIEWPORTS[2]) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    serviceWorkers: 'block'
  });
  await context.addInitScript((tierKey) => {
    localStorage.setItem('sunny_kids_age_level', tierKey);
  }, tier);
  // 不允许测试访问外网：音频缺失时应用会走 TTS 兜底，这里直接中断请求。
  await context.route('**/*', (route) => {
    const url = route.request().url();
    if (url.startsWith('http://127.0.0.1')) route.continue();
    else route.abort();
  });
  const page = await context.newPage();
  const errors = attachCollectors(page);
  await page.goto(base, { waitUntil: 'load' });
  await page.waitForFunction(() => {
    const grid = document.getElementById('dailyTasksGrid');
    return Boolean(window.SunnyWorldPathBridge && grid && grid.children.length > 0);
  }, null, { timeout: 15000 });
  return { context, page, errors };
}

async function runTier(browser, base, tier) {
  const { context, page, errors } = await newTierPage(browser, base, tier.key, VIEWPORTS[2]);
  try {
    check(`${tier.key}: 打开首页`, (await page.title()).length > 0);

    const visibleTabs = await page.locator('.tab-btn:not(.hidden)').count();
    check(`${tier.key}: 可见 tab 数 = ${tier.tabs}`, visibleTabs === tier.tabs, `实际 ${visibleTabs}`);

    // 切 tab：逐个点击可见 tab，确认对应 panel 激活
    const tabKeys = await page.locator('.tab-btn:not(.hidden)').evaluateAll((els) => els.map((el) => el.dataset.tab));
    for (const key of tabKeys) {
      await page.click(`.tab-btn[data-tab="${key}"]`);
      const active = await page.evaluate((k) => {
        const panel = document.getElementById(`tab-${k}`);
        if (!panel || !panel.classList.contains('active')) return false;
        const rect = panel.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      }, key);
      check(`${tier.key}: 切换到 ${key}`, active);
    }

    // 完成一个任务（今日计划默认收在世界路径的第二个子视图里）
    await page.click('.tab-btn[data-tab="plan"]');
    await page.click('#wpTodayBtn');
    await page.waitForSelector('#planDetailView:not([hidden])');
    if (tier.key === 'seed') {
      await page.click('#dailyTasksGrid .seed-task-card');
      await page.waitForFunction(() => document.getElementById('tab-book').classList.contains('active'));
      await page.click('#bookSelfCheckBtn');
      await page.click('.tab-btn[data-tab="plan"]');
      await page.waitForFunction(() => document.querySelectorAll('#dailyTasksGrid .seed-task-card.done').length >= 1);
      check('seed: 完成 1 个亲子任务', true);
    } else {
      await page.click('.tab-btn[data-tab="words"]');
      const target = tier.key === 'explorer' ? 6 : 4;
      const cards = page.locator('#wordsGrid .word-card');
      const count = await cards.count();
      const clicks = Math.min(target, count);
      for (let i = 0; i < clicks; i += 1) await cards.nth(i).click();
      const dailyWords = await page.evaluate(() => {
        try {
          return JSON.parse(localStorage.getItem('sunny_kids_daily') || '{}').words || [];
        } catch (_) {
          return [];
        }
      });
      check(`${tier.key}: 点读 ${target} 张词卡`, dailyWords.length >= target, `已记录 ${dailyWords.length}`);
      await page.click('.tab-btn[data-tab="plan"]');
      await page.waitForFunction(() => document.querySelectorAll('#dailyTasksGrid .task-card.done').length >= 1);
      check(`${tier.key}: 今日任务 1 标记完成`, true);
    }

    // 家长中心：首次进入设置 PIN 1234 → 确认 → 面板打开
    await page.click('#sunnyParentEntryBtn');
    await page.waitForSelector('#sunnyParentOverlay:not([hidden]) .sp-pin');
    for (const digit of ['1', '2', '3', '4']) await page.click(`[data-sp-key="${digit}"]`);
    await page.click('[data-sp-key="submit"]');
    await page.waitForSelector('.sp-pin');
    for (const digit of ['1', '2', '3', '4']) await page.click(`[data-sp-key="${digit}"]`);
    await page.click('[data-sp-key="submit"]');
    await page.waitForSelector('#sunnyParentOverlay:not([hidden]) .sp-panel');
    const ageChips = await page.locator('[data-sp-age]').count();
    check('家长中心: PIN 设置后打开面板', ageChips === 3, `年龄档按钮 ${ageChips}`);
    await page.click('[data-sp-action="lock"]');

    // 周报
    await page.click('#weeklyReportBtn');
    await page.waitForSelector('#sunnyReportOverlay:not(.hidden)');
    const report = await page.evaluate(() => {
      const canvas = document.getElementById('sunnyReportCanvas');
      let painted = false;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        for (let i = 3; i < data.length; i += 4) {
          if (data[i] !== 0) { painted = true; break; }
        }
      }
      return {
        painted,
        width: canvas ? canvas.width : 0,
        height: canvas ? canvas.height : 0,
        template: window.SunnyReport ? window.SunnyReport.getTemplate() : null
      };
    });
    check(`${tier.key}: 周报海报生成`, report.painted, `${report.width}x${report.height}`);
    check(`${tier.key}: 周报模板 = ${tier.key === 'seed' ? 'seed' : 'classic'}`,
      report.template === (tier.key === 'seed' ? 'seed' : 'classic'), String(report.template));
    await page.click('.sunny-report-close');

    check(`${tier.key}: 全程无 JS 异常`, errors.length === 0, errors.slice(0, 3).join(' | '));
  } finally {
    await context.close();
  }
}

// 页面级可见性探针：三档 × 三视口，逐个点击所有可见 tab，断言内容区真实可见（高度 > 50）。
async function runVisibilityProbe(browser, base, tier, viewport) {
  const tag = `${tier.key}@${viewport.key}`;
  const { context, page, errors } = await newTierPage(browser, base, tier.key, viewport);
  try {
    const tabKeys = await page.locator('.tab-btn:not(.hidden)').evaluateAll((els) => els.map((el) => el.dataset.tab));
    for (const key of tabKeys) {
      await page.click(`.tab-btn[data-tab="${key}"]`);
      const box = await page.evaluate((k) => {
        const panel = document.getElementById(`tab-${k}`);
        if (!panel || !panel.classList.contains('active')) return null;
        const rect = panel.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      }, key);
      check(`${tag}: ${key} 内容区可见 (height>50)`,
        box && box.width > 0 && box.height > 50,
        box ? `${Math.round(box.width)}x${Math.round(box.height)}` : 'missing');
    }
    check(`${tag}: 0 JS 错误`, errors.length === 0, errors.slice(0, 2).join(' | '));
  } finally {
    await context.close();
  }
}

// 错误监控：模拟 JS 异常与未处理 Promise，确认上报通道收到 error / crash 事件
async function runErrorReporting(browser, base) {
  const context = await browser.newContext({ viewport: { width: 800, height: 600 }, serviceWorkers: 'block' });
  await context.addInitScript(() => localStorage.setItem('sunny_kids_age_level', 'starter'));
  await context.route('**/*', (route) => {
    if (route.request().url().startsWith('http://127.0.0.1')) route.continue();
    else route.abort();
  });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: 'load' });
  await page.waitForFunction(() => Boolean(window.SunnyStability));
  await page.evaluate(() => {
    window.__errorEvents = [];
    if (window.SunnyAnalytics) {
      window.SunnyAnalytics.track = (type, target) => window.__errorEvents.push([type, target]);
      window.SunnyAnalytics.reportError('error', 'failed at https://example.test/p?q=1 email kid@example.com code 123456789');
    }
    setTimeout(() => { throw new Error('smoke-test-error'); }, 0);
    Promise.reject(new Error('smoke-test-rejection'));
  });
  await page.waitForTimeout(300);
  const events = await page.evaluate(() => window.__errorEvents || []);
  const types = events.map((e) => e[0]);
  check('错误监控: 捕获 error 事件', types.includes('error'), JSON.stringify(events));
  check('错误监控: 捕获 crash 事件', types.includes('crash'), JSON.stringify(events));
  const noPii = events.every(([, target]) => !/https?:\/\/|@|\b\d{6,}\b/.test(String(target)));
  check('错误监控: 上报内容不含 URL/邮箱/长数字', noPii, JSON.stringify(events));
  await context.close();
}

const { server, base } = await startServer();
const browser = await chromium.launch({ headless: true });
try {
  for (const tier of TIERS) await runTier(browser, base, tier);
  for (const tier of TIERS) {
    for (const viewport of VIEWPORTS) await runVisibilityProbe(browser, base, tier, viewport);
  }
  await runErrorReporting(browser, base);
} finally {
  await browser.close();
  server.close();
}

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
if (failed.length) {
  console.error(`\n${failed.length} failed:`);
  failed.forEach((f) => console.error(`- ${f.name}${f.detail ? `: ${f.detail}` : ''}`));
  process.exit(1);
}
