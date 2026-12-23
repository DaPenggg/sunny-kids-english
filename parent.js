// Sunny Kids 英语乐园 - 家长中心（PIN 保护）
// PHASE2-PARENT 模块：样式全部在 parent.css，数据全部在 sunny_parent_* 存储键。
// 对外接口：window.SunnyParent
(function () {
  'use strict';

  if (window.SunnyParent) return; // 避免脚本被重复加载时重复初始化

  // ===== 常量 =====
  const PIN_KEY = 'sunny_parent_pin';
  const SETTINGS_KEY = 'sunny_parent_settings';
  const USAGE_KEY = 'sunny_parent_usage';
  const STREAK_KEY = 'sunny_parent_streak';

  const PIN_MIN = 4;
  const PIN_MAX = 6;
  const MAX_FAILS = 5;
  const LOCK_MS = 60000;
  const TICK_MS = 30000;
  const REST_SECONDS = 60;
  const HOLD_MS = 3000;
  const LIMIT_OPTIONS = [0, 15, 30, 45, 60];
  /* AGE-TIER-B0 START */
  const AGE_LEVEL_KEY = 'sunny_kids_age_level';
  const AGE_LEVEL_OPTIONS = [
    { key: 'seed', label: '3–4岁亲子' },
    { key: 'starter', label: '4–5岁启蒙' },
    { key: 'explorer', label: '5–6岁进阶' }
  ];
  // 分龄每日时长上限默认值（M10）：3–4 岁 15 / 4–5 岁 20 / 5–6 岁 30 分钟。
  const AGE_DAILY_LIMIT = { seed: 15, starter: 20, explorer: 30 };
  /* AGE-TIER-B0 END */

  // 重置学习进度时需要清除的 key（保留家长 PIN 与设置）
  const RESET_KEYS = [
    'sunny_kids_stars',
    'sunny_kids_book_passed',
    'sunny_kids_shadow_done',
    'sunny_kids_map_stars',
    'sunny_kids_stickers',
    'sunny_kids_streak_days',
    'sunny_kids_daily',
    'sunny_kids_srs',
    'sunny_kids_usage',
    'sunny_parent_usage',
    'sunny_parent_streak',
    /* IDENTITY START */
    'sunny_identity_v1',
    /* IDENTITY END */
  ];
  const RESET_PREFIXES = ['sunny_kids_profile_data_'];

  // ===== 小工具 =====
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function dateKey(d) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function todayKey() {
    return dateKey(new Date());
  }

  function clampInt(value, min, max, fallback) {
    const n = Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, Math.round(n)));
  }

  function parseJson(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function readRaw(key) {
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function readJson(key, fallback) {
    return parseJson(readRaw(key), fallback);
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      return false;
    }
  }

  function removeLocal(key) {
    try {
      localStorage.removeItem(key);
    } catch (_) {}
  }

  /* AGE-TIER-B0 START */
  function normalizeAgeLevel(value) {
    return AGE_LEVEL_OPTIONS.some((x) => x.key === value) ? value : 'starter';
  }

  function getAgeLevel() {
    if (window.SunnyAgeTier && typeof window.SunnyAgeTier.get === 'function') {
      try {
        return normalizeAgeLevel(window.SunnyAgeTier.get());
      } catch (_) {}
    }
    return normalizeAgeLevel(readRaw(AGE_LEVEL_KEY));
  }

  function ageLevelLabel(key) {
    const found = AGE_LEVEL_OPTIONS.find((x) => x.key === normalizeAgeLevel(key));
    return found ? found.label : AGE_LEVEL_OPTIONS[1].label;
  }

  function getEffectiveDailyLimit(settings) {
    const s = settings || getSettings();
    if (s.dailyLimitSet) return s.dailyLimitMin;
    /* AGE-TIER-B0 START */
    // 优先读 app.js 的年龄档配置，保持默认上限只有一个数据源。
    if (window.SunnyAgeTier && typeof window.SunnyAgeTier.profile === 'function') {
      try {
        const profile = window.SunnyAgeTier.profile();
        if (profile && Number.isFinite(Number(profile.dailyCap))) return Number(profile.dailyCap);
      } catch (_) {}
    }
    /* AGE-TIER-B0 END */
    return AGE_DAILY_LIMIT[getAgeLevel()] || 0;
  }
  /* AGE-TIER-B0 END */

  function formatDuration(sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    if (s < 60) return `${s} 秒`;
    const m = Math.floor(s / 60);
    if (m < 60) return `${m} 分钟`;
    const h = Math.floor(m / 60);
    return `${h} 小时 ${m % 60} 分`;
  }

  function countTruthy(value) {
    if (!value) return 0;
    if (Array.isArray(value)) return value.filter(Boolean).length;
    if (typeof value === 'object') return Object.keys(value).filter((k) => value[k]).length;
    const n = Number(value);
    return Number.isFinite(n) ? n : 0;
  }

  function weekKeys() {
    const now = new Date();
    const day = (now.getDay() + 6) % 7; // 周一 = 0
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day);
    const keys = [];
    for (let i = 0; i < 7; i += 1) {
      keys.push(dateKey(new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)));
    }
    return keys;
  }

  // ===== PIN 哈希（djb2 + 随机盐，不存明文） =====
  function djb2(str) {
    let h = 5381;
    for (let i = 0; i < str.length; i += 1) {
      h = (((h << 5) + h) ^ str.charCodeAt(i)) >>> 0;
    }
    return h >>> 0;
  }

  function hashPin(pin, salt) {
    let h = djb2(`sunny|${salt}|${pin}`);
    for (let i = 0; i < 200; i += 1) {
      h = djb2(`${h.toString(16)}|${salt}|${pin}|${i}`);
    }
    const tail = djb2(`${salt}|${pin}|${h}`);
    return h.toString(16).padStart(8, '0') + tail.toString(16).padStart(8, '0');
  }

  function makeSalt() {
    const parts = [];
    try {
      if (window.crypto && window.crypto.getRandomValues) {
        const buf = new Uint32Array(3);
        window.crypto.getRandomValues(buf);
        for (let i = 0; i < buf.length; i += 1) parts.push(buf[i].toString(36));
      }
    } catch (_) {}
    parts.push(Date.now().toString(36), Math.random().toString(36).slice(2, 10));
    return parts.join('');
  }

  function loadPinRecord() {
    const rec = readJson(PIN_KEY, null);
    if (!rec || typeof rec !== 'object' || !rec.hash || !rec.salt) return null;
    return {
      v: 1,
      salt: String(rec.salt),
      hash: String(rec.hash),
      len: clampInt(rec.len, PIN_MIN, PIN_MAX, 4),
      failCount: Math.max(0, Number(rec.failCount) || 0),
      lockUntil: Math.max(0, Number(rec.lockUntil) || 0),
      updatedAt: rec.updatedAt || ''
    };
  }

  function savePinRecord(rec) {
    rec.updatedAt = new Date().toISOString();
    writeJson(PIN_KEY, rec);
  }

  function hasPin() {
    return !!loadPinRecord();
  }

  function setPin(pin) {
    const salt = makeSalt();
    savePinRecord({
      v: 1,
      salt,
      hash: hashPin(pin, salt),
      len: pin.length,
      failCount: 0,
      lockUntil: 0
    });
  }

  function clearPin() {
    removeLocal(PIN_KEY);
  }

  function verifyPin(pin) {
    const rec = loadPinRecord();
    if (!rec) return { ok: false, noPin: true };
    const now = Date.now();
    if (rec.lockUntil > now) {
      return { ok: false, locked: true, remainingMs: rec.lockUntil - now };
    }
    if (rec.lockUntil && rec.lockUntil <= now) {
      rec.failCount = 0;
      rec.lockUntil = 0;
    }
    if (hashPin(pin, rec.salt) === rec.hash) {
      rec.failCount = 0;
      rec.lockUntil = 0;
      savePinRecord(rec);
      return { ok: true };
    }
    rec.failCount += 1;
    let locked = false;
    if (rec.failCount >= MAX_FAILS) {
      rec.lockUntil = now + LOCK_MS;
      locked = true;
    }
    savePinRecord(rec);
    return {
      ok: false,
      locked,
      remainingMs: locked ? LOCK_MS : 0,
      attemptsLeft: Math.max(0, MAX_FAILS - rec.failCount)
    };
  }

  // ===== 家长设置 =====
  function getSettings() {
    const raw = readJson(SETTINGS_KEY, {}) || {};
    const extraByDate = raw.extraByDate && typeof raw.extraByDate === 'object' ? raw.extraByDate : {};
    const hasLimit = raw.dailyLimitMin !== undefined && raw.dailyLimitMin !== null;
    return {
      dailyLimitMin: Math.max(0, Number(raw.dailyLimitMin) || 0),
      /* AGE-TIER-B0 START */
      // 只有家长真正设置过（正数上限或点过「不限」）才算自定义；否则使用分龄默认值。
      dailyLimitSet: raw.dailyLimitByUser === true || (hasLimit && Number(raw.dailyLimitMin) > 0),
      /* AGE-TIER-B0 END */
      slowSpeech: raw.slowSpeech !== false,
      // 主人已决定 3–6 岁内容默认只显示英文；只有家长明确设置过才保留中文显示。
      showZh: raw.showZhByUser === true && raw.showZh === true,
      extraByDate,
      updatedAt: raw.updatedAt || ''
    };
  }

  function saveSettings(patch) {
    /* AGE-TIER-B0 START */
    const next = Object.assign({}, getSettings(), patch || {});
    next.updatedAt = new Date().toISOString();
    const stored = {
      dailyLimitMin: next.dailyLimitMin,
      slowSpeech: next.slowSpeech,
      showZh: next.showZh,
      extraByDate: next.extraByDate,
      updatedAt: next.updatedAt
    };
    if (next.dailyLimitSet) stored.dailyLimitByUser = true;
    if (patch && Object.prototype.hasOwnProperty.call(patch, 'showZh')) stored.showZhByUser = true;
    writeJson(SETTINGS_KEY, stored);
    return next;
    /* AGE-TIER-B0 END */
  }

  // ===== 使用时长（每 30 秒累加，按日期分桶） =====
  let lastTickAt = Date.now();
  let tickTimer = null;
  let pageVisible = !document.hidden;
  let restActive = false;

  function getUsage() {
    const raw = readJson(USAGE_KEY, {}) || {};
    const byDate = raw.byDate && typeof raw.byDate === 'object' ? raw.byDate : {};
    return { v: 1, byDate, updatedAt: raw.updatedAt || '' };
  }

  function saveUsage(usage) {
    usage.updatedAt = new Date().toISOString();
    writeJson(USAGE_KEY, usage);
  }

  function usageSecondsToday() {
    return Math.max(0, Math.round(Number(getUsage().byDate[todayKey()]) || 0));
  }

  function usageSecondsWeek() {
    const usage = getUsage();
    return weekKeys().reduce((sum, key) => sum + Math.max(0, Number(usage.byDate[key]) || 0), 0);
  }

  function pruneUsage(usage) {
    const keys = Object.keys(usage.byDate).sort();
    if (keys.length <= 180) return;
    keys.slice(0, keys.length - 180).forEach((key) => delete usage.byDate[key]);
  }

  function addUsageSeconds(sec) {
    if (sec <= 0) return;
    const usage = getUsage();
    const key = todayKey();
    usage.byDate[key] = Math.max(0, Math.round(Number(usage.byDate[key]) || 0)) + sec;
    pruneUsage(usage);
    saveUsage(usage);
    noteStudyDay();
    refreshOpenStats();
    checkDailyLimit();
  }

  function accrueUsage() {
    const now = Date.now();
    const sec = Math.round((now - lastTickAt) / 1000);
    lastTickAt = now;
    if (!pageVisible || sec <= 0 || restActive || isParentOpen()) return;
    addUsageSeconds(Math.min(sec, 90));
  }

  // ===== 连续学习天数 =====
  function loadStreak() {
    const raw = readJson(STREAK_KEY, {}) || {};
    const days = Array.isArray(raw.days)
      ? raw.days.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(String(d)))
      : [];
    return {
      v: 1,
      days: Array.from(new Set(days)).sort(),
      best: Math.max(0, Number(raw.best) || 0),
      updatedAt: raw.updatedAt || ''
    };
  }

  function currentStreakLength(days) {
    const set = new Set(days);
    const cursor = new Date();
    if (!set.has(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    let count = 0;
    while (set.has(dateKey(cursor))) {
      count += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  }

  function noteStudyDay() {
    const today = todayKey();
    if (usageSecondsToday() < 60) return;
    const streak = loadStreak();
    if (streak.days.includes(today)) return;
    streak.days.push(today);
    streak.days = streak.days.slice(-400);
    streak.best = Math.max(streak.best, currentStreakLength(streak.days));
    streak.updatedAt = new Date().toISOString();
    writeJson(STREAK_KEY, streak);
  }

  // ===== 每日上限 =====
  function getLimitInfo() {
    const settings = getSettings();
    /* AGE-TIER-B0 START */
    const base = getEffectiveDailyLimit(settings);
    /* AGE-TIER-B0 END */
    const usedSec = usageSecondsToday();
    if (base <= 0) return { enabled: false, base: 0, extra: 0, limitSec: 0, usedSec };
    const extra = Math.max(0, Number(settings.extraByDate[todayKey()]) || 0);
    return { enabled: true, base, extra, limitSec: (base + extra) * 60, usedSec };
  }

  function grantExtraMinutes(min) {
    const settings = getSettings();
    const today = todayKey();
    settings.extraByDate[today] = Math.max(0, Number(settings.extraByDate[today]) || 0) + min;
    Object.keys(settings.extraByDate).forEach((key) => {
      if (key !== today) delete settings.extraByDate[key];
    });
    saveSettings({ extraByDate: settings.extraByDate });
  }

  function checkDailyLimit() {
    const info = getLimitInfo();
    if (!info.enabled || restActive || isParentOpen() || document.hidden) return;
    if (info.usedSec < info.limitSec) return;
    showRest(info);
  }

  // ===== 与现有 app 的 state 集成 =====
  function getAppState() {
    try {
      if (typeof state !== 'undefined' && state && typeof state === 'object') return state;
    } catch (_) {}
    return null;
  }

  function applySettingToApp(name, value) {
    const appState = getAppState();
    if (appState) appState[name] = value;
    if (name === 'showZh') {
      document.body.classList.toggle('hide-zh', !value);
      const label = document.getElementById('zhState');
      if (label) label.textContent = value ? '开' : '关';
      const btn = document.getElementById('toggleZhBtn');
      if (btn) btn.classList.toggle('active', value);
    } else if (name === 'slowSpeech') {
      const label = document.getElementById('speedState');
      if (label) label.textContent = value ? '慢速' : '正常';
      const btn = document.getElementById('toggleSpeedBtn');
      if (btn) btn.classList.toggle('active', !value);
    }
  }

  function applyAllStoredDefaults() {
    const settings = getSettings();
    applySettingToApp('slowSpeech', settings.slowSpeech);
    applySettingToApp('showZh', settings.showZh);
  }

  function syncLiveToggles() {
    const appState = getAppState();
    if (!appState) return;
    const settings = getSettings();
    let changed = false;
    if (typeof appState.slowSpeech === 'boolean' && settings.slowSpeech !== appState.slowSpeech) {
      settings.slowSpeech = appState.slowSpeech;
      changed = true;
    }
    if (typeof appState.showZh === 'boolean' && settings.showZh !== appState.showZh) {
      settings.showZh = appState.showZh;
      changed = true;
    }
    if (changed) saveSettings(settings);
  }

  // ===== 声音反馈（复用 app.js 的音效，缺失时静默降级） =====
  function beep(kind) {
    try {
      if (kind === 'bad' && typeof sfxWrong === 'function') {
        sfxWrong();
        return;
      }
      if (kind === 'ok' && typeof sfxCorrect === 'function') {
        sfxCorrect();
        return;
      }
      if (typeof sfxPop === 'function') sfxPop();
    } catch (_) {}
    try {
      if (navigator.vibrate) navigator.vibrate(kind === 'bad' ? [30, 40, 30] : 12);
    } catch (_) {}
  }

  // ===== DOM =====
  const dom = {
    root: null,
    view: null,
    rest: null,
    restText: null,
    restCountdown: null,
    restContinue: null
  };

  const pinState = {
    mode: 'verify',
    entry: '',
    pendingPin: '',
    forgotStage: 0,
    message: '',
    tone: '',
    shake: false
  };

  let currentView = 'pin';
  let parentReadOnly = false;
  let lockTimer = null;
  let restTimer = null;
  let restRemain = 0;
  let restUnlockPending = false;
  let hold = null;
  let toastTimer = null;

  function isParentOpen() {
    return !!(dom.root && !dom.root.hidden);
  }

  function updateScrollLock() {
    const locked = isParentOpen() || !!(dom.rest && !dom.rest.hidden);
    document.body.classList.toggle('sp-no-scroll', locked);
  }

  function ensureDom() {
    if (dom.root) return;

    const root = document.createElement('div');
    root.className = 'sp-overlay';
    root.id = 'sunnyParentOverlay';
    root.hidden = true;
    root.innerHTML = `
      <div class="sp-backdrop" data-sp-close aria-hidden="true"></div>
      <div class="sp-sheet" role="dialog" aria-modal="true" aria-labelledby="spSheetTitle">
        <header class="sp-head">
          <div class="sp-head-icon" aria-hidden="true">👨‍👩‍👧</div>
          <div class="sp-head-text">
            <h2 id="spSheetTitle">家长中心</h2>
            <p>Parent Center · 家长专属</p>
          </div>
          <button id="spCloseBtn" class="sp-close" type="button" data-sp-close aria-label="关闭家长中心">✕</button>
        </header>
        <div id="spView" class="sp-view"></div>
      </div>
    `;
    document.body.appendChild(root);

    const rest = document.createElement('div');
    rest.className = 'sp-rest';
    rest.id = 'sunnyParentRest';
    rest.hidden = true;
    rest.innerHTML = `
      <div class="sp-rest-backdrop" aria-hidden="true"></div>
      <div class="sp-rest-card" role="dialog" aria-modal="true" aria-labelledby="spRestTitle">
        <div class="sp-rest-emoji" aria-hidden="true">🌈</div>
        <h2 id="spRestTitle">休息一下，眼睛和大脑都喜欢～</h2>
        <p id="spRestText">今天已经学习很久啦，先喝口水、看看远处吧。</p>
        <div id="spRestCountdown" class="sp-rest-countdown">60</div>
        <button type="button" class="sp-btn sp-btn-primary sp-rest-btn" data-sp-rest="continue" disabled>我休息好啦，继续学习</button>
        <button type="button" class="sp-btn sp-btn-ghost sp-rest-btn" data-sp-rest="parent">🔓 家长解锁 +10 分钟</button>
        <p class="sp-rest-note">家长可以随时在「家长中心」调整每日时长上限。</p>
      </div>
    `;
    document.body.appendChild(rest);

    dom.root = root;
    dom.view = root.querySelector('#spView');
    dom.rest = rest;
    dom.restText = rest.querySelector('#spRestText');
    dom.restCountdown = rest.querySelector('#spRestCountdown');
    dom.restContinue = rest.querySelector('[data-sp-rest="continue"]');

    root.addEventListener('click', onRootClick);
    root.addEventListener('change', onRootChange);
    root.addEventListener('pointerdown', onRootPointerDown);
    root.addEventListener('pointerup', cancelHold);
    root.addEventListener('pointercancel', cancelHold);
    document.addEventListener('keydown', onKeyDown);
    rest.addEventListener('click', onRestClick);
  }

  // ===== PIN 视图 =====
  function pinLocked() {
    const rec = loadPinRecord();
    return !!(rec && rec.lockUntil > Date.now());
  }

  function renderPinView() {
    const rec = loadPinRecord();
    if (pinState.mode === 'verify' && !rec) pinState.mode = 'setup';
    if (pinState.mode === 'forgot') {
      renderForgotView();
      return;
    }
    currentView = 'pin';

    const locked = pinLocked();
    const lockRemain = locked && rec ? Math.ceil((rec.lockUntil - Date.now()) / 1000) : 0;
    const maxLen = pinState.mode === 'verify' ? (rec ? rec.len : PIN_MIN) : PIN_MAX;
    const slots = pinState.mode === 'verify' ? maxLen : PIN_MAX;
    const filled = Math.min(pinState.entry.length, slots);
    let dots = '';
    for (let i = 0; i < slots; i += 1) {
      dots += `<span class="sp-dot${i < filled ? ' filled' : ''}"></span>`;
    }

    const keypadKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clear', '0', 'back'];
    const keypad = keypadKeys.map((key) => {
      const disabled = locked ? ' disabled' : '';
      if (key === 'clear') {
        return `<button type="button" class="sp-key sp-key-fn" data-sp-key="clear" aria-label="清空"${disabled}>C</button>`;
      }
      if (key === 'back') {
        return `<button type="button" class="sp-key sp-key-fn" data-sp-key="back" aria-label="删除"${disabled}>⌫</button>`;
      }
      return `<button type="button" class="sp-key" data-sp-key="${key}"${disabled}>${key}</button>`;
    }).join('');

    const title = pinState.mode === 'setup'
      ? '设置家长 PIN'
      : pinState.mode === 'confirm'
        ? '确认家长 PIN'
        : '家长验证';
    const sub = pinState.mode === 'setup'
      ? '首次使用家长中心，请设置 4-6 位数字 PIN'
      : pinState.mode === 'confirm'
        ? '请再次输入同样的 PIN 确认'
        : '请输入家长 PIN 解锁家长中心';
    const message = pinState.message || (locked ? `尝试次数太多，请 ${lockRemain} 秒后再试` : '');
    const tone = pinState.tone || (locked ? 'err' : '');
    const submitDisabled = locked || pinState.entry.length < PIN_MIN;

    dom.view.innerHTML = `
      <div class="sp-pin">
        <div class="sp-pin-head">
          <div class="sp-pin-emoji" aria-hidden="true">${pinState.mode === 'verify' ? '🔐' : '🛡️'}</div>
          <h3>${title}</h3>
          <p>${sub}</p>
        </div>
        <div class="sp-pin-card${pinState.shake ? ' sp-shake' : ''}">
          <div class="sp-pin-dots" aria-hidden="true">${dots}</div>
          <div class="sp-pin-msg${tone ? ' ' + tone : ''}" role="status" aria-live="polite">${message}</div>
          <div class="sp-keypad">${keypad}</div>
          <button type="button" class="sp-pin-submit" data-sp-key="submit"${submitDisabled ? ' disabled' : ''}>确认 ✓</button>
        </div>
        <div class="sp-pin-links">
          ${pinState.mode === 'verify' ? '<button type="button" class="sp-link" data-sp-action="forgot">忘记 PIN？</button>' : ''}
          ${pinState.mode === 'confirm' ? '<button type="button" class="sp-link" data-sp-action="pin-restart">重新输入</button>' : ''}
          ${pinState.mode === 'setup' ? '<button type="button" class="sp-link" data-sp-action="pin-later">稍后设置（只读查看）</button>' : ''}
          <button type="button" class="sp-link" data-sp-close>取消</button>
        </div>
      </div>
    `;
    pinState.shake = false;
    if (locked) startLockCountdown();
  }

  function startLockCountdown() {
    if (lockTimer) return;
    lockTimer = setInterval(() => {
      const rec = loadPinRecord();
      const remain = rec && rec.lockUntil > Date.now() ? Math.ceil((rec.lockUntil - Date.now()) / 1000) : 0;
      if (remain <= 0) {
        clearInterval(lockTimer);
        lockTimer = null;
        const latest = loadPinRecord();
        if (latest && latest.lockUntil && latest.lockUntil <= Date.now()) {
          latest.failCount = 0;
          latest.lockUntil = 0;
          savePinRecord(latest);
        }
        if (isParentOpen() && pinState.mode === 'verify') renderPinView();
        return;
      }
      if (isParentOpen() && pinState.mode === 'verify') renderPinView();
    }, 1000);
  }

  function renderForgotView() {
    currentView = 'forgot';
    const stage = pinState.forgotStage || 1;
    dom.view.innerHTML = `
      <div class="sp-forgot">
        <div class="sp-forgot-emoji" aria-hidden="true">🔐</div>
        <h3>${stage === 1 ? '忘记家长 PIN？' : '确定要重置 PIN 吗？'}</h3>
        <p>${stage === 1
          ? '为了宝宝的数据安全，重置 PIN 需要二次确认。学习数据不会被删除，只会清除旧 PIN。'
          : '旧 PIN 将立即失效，之后可以设置新的 4-6 位 PIN。宝宝的学习进度不受影响。'}</p>
        <div class="sp-forgot-actions">
          <button type="button" class="sp-btn sp-btn-ghost" data-sp-action="forgot-cancel">取消</button>
          ${stage === 1
            ? '<button type="button" class="sp-btn sp-btn-primary" data-sp-action="forgot-next">继续重置</button>'
            : '<button type="button" class="sp-btn sp-btn-danger" data-sp-action="forgot-confirm">确认重置 PIN</button>'}
        </div>
      </div>
    `;
  }

  function handlePinKey(key) {
    const rec = loadPinRecord();
    if (rec && rec.lockUntil > Date.now()) {
      renderPinView();
      return;
    }
    pinState.message = '';
    pinState.tone = '';
    pinState.shake = false;

    if (key === 'submit') {
      submitPinEntry();
      return;
    }
    if (key === 'clear') {
      pinState.entry = '';
    } else if (key === 'back') {
      pinState.entry = pinState.entry.slice(0, -1);
    } else if (/^\d$/.test(key)) {
      const maxLen = pinState.mode === 'verify' ? (rec ? rec.len : PIN_MAX) : PIN_MAX;
      if (pinState.entry.length < maxLen) pinState.entry += key;
    }
    beep('tap');
    renderPinView();
  }

  function submitPinEntry() {
    const pin = pinState.entry;
    if (pin.length < PIN_MIN) {
      pinState.message = '请输入至少 4 位数字 PIN';
      pinState.tone = 'err';
      pinState.shake = true;
      beep('bad');
      renderPinView();
      return;
    }

    if (pinState.mode === 'setup') {
      pinState.pendingPin = pin;
      pinState.entry = '';
      pinState.mode = 'confirm';
      pinState.message = '';
      pinState.tone = '';
      renderPinView();
      return;
    }

    if (pinState.mode === 'confirm') {
      if (pin !== pinState.pendingPin) {
        pinState.entry = '';
        pinState.pendingPin = '';
        pinState.mode = 'setup';
        pinState.message = '两次 PIN 不一致，请重新设置';
        pinState.tone = 'err';
        pinState.shake = true;
        beep('bad');
        renderPinView();
        return;
      }
      setPin(pin);
      pinState.entry = '';
      pinState.pendingPin = '';
      pinState.message = '';
      beep('ok');
      parentReadOnly = false;
      onParentAuthSuccess();
      renderPanelView('✅ 家长 PIN 已设置');
      return;
    }

    // 验证模式
    const result = verifyPin(pin);
    pinState.entry = '';
    if (result.ok) {
      pinState.message = '';
      pinState.tone = '';
      beep('ok');
      onParentAuthSuccess();
      renderPanelView();
      return;
    }
    pinState.shake = true;
    pinState.tone = 'err';
    if (result.locked) {
      pinState.message = '尝试次数太多，已锁定 1 分钟';
      beep('bad');
      renderPinView();
      startLockCountdown();
    } else {
      pinState.message = `PIN 不正确，还可尝试 ${result.attemptsLeft} 次`;
      beep('bad');
      renderPinView();
    }
  }

  function onParentAuthSuccess() {
    if (!restUnlockPending) return;
    restUnlockPending = false;
    grantExtraMinutes(10);
    hideRest();
  }

  // ===== 家长面板 =====
  function collectStats() {
    const stars = Math.max(0, Number(readRaw('sunny_kids_stars')) || 0);
    const books = countTruthy(readJson('sunny_kids_book_passed', {}));
    const stickers = countTruthy(readJson('sunny_kids_stickers', []));
    const srs = readJson('sunny_kids_srs', {});
    const reviewCount = srs && srs.items ? Object.keys(srs.items).length : 0;
    const streak = loadStreak();
    return {
      stars,
      books,
      stickers,
      reviewCount,
      todaySec: usageSecondsToday(),
      weekSec: usageSecondsWeek(),
      streak: currentStreakLength(streak.days)
    };
  }

  function statTile(key, icon, label, value) {
    return `
      <div class="sp-stat">
        <span class="sp-stat-icon" aria-hidden="true">${icon}</span>
        <span class="sp-stat-label">${label}</span>
        <strong class="sp-stat-value" data-sp-stat="${key}">${value}</strong>
      </div>
    `;
  }

  function getLimitOptions(current) {
    const options = LIMIT_OPTIONS.slice();
    const value = Math.max(0, Number(current) || 0);
    if (!options.includes(value)) options.push(value);
    return options.sort((a, b) => a - b);
  }

  /* B2-PARENTCOACH START */
  // ===== 家长共读小贴士（数据在 coach-tips.js） =====
  function coachEsc(text) {
    return String(text == null ? '' : text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getCoachData() {
    return window.SUNNY_COACH_TIPS && typeof window.SUNNY_COACH_TIPS === 'object'
      ? window.SUNNY_COACH_TIPS
      : null;
  }

  function getCoachTip(entry, tier) {
    if (!entry || !entry.tips || typeof entry.tips !== 'object') return null;
    return entry.tips[tier] || entry.tips.starter || entry.tips.seed || null;
  }

  function getL1BookList() {
    if (window.SunnyL1Books && Array.isArray(window.SunnyL1Books.books)) {
      return window.SunnyL1Books.books;
    }
    if (typeof BOOK_SETS !== 'undefined' && Array.isArray(BOOK_SETS)) {
      return BOOK_SETS.filter((set) => Number(set.level) === 1);
    }
    return [];
  }

  function getL1ThemeWords(categoryId) {
    if (typeof CATEGORIES === 'undefined' || !Array.isArray(CATEGORIES)) return [];
    const cat = CATEGORIES.find((c) => c.id === categoryId);
    if (!cat || !Array.isArray(cat.items)) return [];
    return cat.items
      .filter((item) => Number(item.level) === 1)
      .slice(0, 6)
      .map((item) => item.word);
  }

  function coachCard(icon, title, tip, meta) {
    if (!tip) return '';
    const zh = tip.zh ? `<p class="sp-coach-zh">${coachEsc(tip.zh)}</p>` : '';
    const en = tip.en ? `<p class="sp-coach-en">${coachEsc(tip.en)}</p>` : '';
    const tag = meta ? `<span class="sp-coach-meta">${coachEsc(meta)}</span>` : '';
    return `
      <div class="sp-coach-card">
        <div class="sp-coach-card-head">
          <span class="sp-coach-icon" aria-hidden="true">${coachEsc(icon)}</span>
          <strong>${coachEsc(title)}</strong>
          ${tag}
        </div>
        ${zh}
        ${en}
      </div>
    `;
  }

  function renderCoachSection() {
    const data = getCoachData();
    if (!data) return '';
    const tier = getAgeLevel();
    const tierInfo = data.tiers && data.tiers[tier] ? data.tiers[tier] : null;

    const bookCards = getL1BookList().map((book) => {
      const entry = data.books && data.books[book.id];
      const tip = getCoachTip(entry, tier);
      const pages = Array.isArray(book.pages) ? book.pages.length : 0;
      return coachCard(book.icon || '📖', book.name || book.id, tip, pages ? `${pages} 页` : '');
    }).join('');

    const themeCards = Object.keys(data.themes || {}).map((id) => {
      const theme = data.themes[id] || {};
      const tip = getCoachTip(theme, tier);
      const words = getL1ThemeWords(id);
      return coachCard(theme.icon || '📚', theme.name || id, tip, words.join(' · '));
    }).join('');

    const intro = tierInfo
      ? `<div class="sp-coach-intro">
           <strong>${coachEsc(tierInfo.title || '')}</strong>
           <p>${coachEsc(tierInfo.zh || '')}</p>
           <small>${coachEsc(tierInfo.en || '')}</small>
         </div>`
      : '';

    return `
      <section class="sp-section sp-coach">
        <h3>📖 共读小贴士 · Co-reading tips</h3>
        <p class="sp-hint">当前年龄档：${ageLevelLabel(tier)}${tierInfo && tierInfo.style ? ` · ${coachEsc(tierInfo.style)}` : ''}。一次只读一本，跟着孩子的节奏走。</p>
        ${intro}
        ${bookCards ? `<div class="sp-coach-group"><h4>亲子绘本 L1 · Picture books</h4>${bookCards}</div>` : ''}
        ${themeCards ? `<div class="sp-coach-group"><h4>主题词 L1 · Theme words</h4>${themeCards}</div>` : ''}
      </section>
    `;
  }
  /* B2-PARENTCOACH END */

  function renderPanelView(toast) {
    syncLiveToggles();
    currentView = 'panel';
    const stats = collectStats();
    const settings = getSettings();
    const info = getLimitInfo();
    /* AGE-TIER-B0 START */
    const ageLevel = getAgeLevel();
    const effectiveLimit = getEffectiveDailyLimit(settings);
    const options = getLimitOptions(effectiveLimit);
    /* AGE-TIER-B0 END */

    dom.view.innerHTML = `
      <div class="sp-panel">
        <div class="sp-stats-grid">
          ${statTile('stars', '⭐', '总星星数', stats.stars)}
          ${statTile('books', '📖', '已通过绘本', stats.books)}
          ${statTile('today', '⏱️', '今日学习', formatDuration(stats.todaySec))}
          ${statTile('week', '📅', '本周学习', formatDuration(stats.weekSec))}
          ${statTile('streak', '🔥', '连续学习', `${stats.streak} 天`)}
          ${statTile('stickers', '🎁', '贴纸收集', stats.stickers)}
        </div>

        <div id="spLimitMeter" class="sp-limit-meter"${info.enabled ? '' : ' hidden'}>
          <div class="sp-limit-meter-top">
            <span>今日已用 ${formatDuration(info.usedSec)}</span>
            <span>上限 ${info.base + info.extra} 分钟</span>
          </div>
          <div class="sp-limit-bar"><span style="width:${info.enabled ? Math.min(100, Math.round((info.usedSec / info.limitSec) * 100)) : 0}%"></span></div>
        </div>

        ${parentReadOnly ? `
        <div class="sp-readonly-banner" role="status">
          <span>👀 只读模式：现在只能查看数据，不能修改设置。</span>
          <button type="button" class="sp-btn sp-btn-primary" data-sp-action="pin-setup">🔐 设置 PIN 以修改</button>
        </div>` : ''}

        <section class="sp-section${parentReadOnly ? ' sp-readonly-section' : ''}">
          <!-- AGE-TIER-B0 START -->
          <h3>👶 宝宝年龄档</h3>
          <p class="sp-hint">当前：${ageLevelLabel(ageLevel)}。切换后会同步调整儿童端可见模块、内容难度与默认护眼时长。</p>
          <div class="sp-segmented" role="group" aria-label="宝宝年龄档">
            ${AGE_LEVEL_OPTIONS.map((x) => `<button type="button" class="sp-chip${x.key === ageLevel ? ' active' : ''}" data-sp-age="${x.key}">${x.label}</button>`).join('')}
          </div>
          <!-- AGE-TIER-B0 END -->
        </section>

        <!-- B2-PARENTCOACH START -->
        ${renderCoachSection()}
        <!-- B2-PARENTCOACH END -->

        <section class="sp-section${parentReadOnly ? ' sp-readonly-section' : ''}">
          <h3>⏱ 每日使用时长上限</h3>
          <p class="sp-hint">${settings.dailyLimitSet ? '0 表示不限；到达上限后会弹出友好的休息提醒，而不是惩罚。' : `当前按「${ageLevelLabel(ageLevel)}」默认 ${effectiveLimit} 分钟；点选后以你的选择为准。`}</p>
          <div class="sp-segmented" role="group" aria-label="每日使用时长上限">
            ${options.map((v) => `<button type="button" class="sp-chip${v === effectiveLimit ? ' active' : ''}" data-sp-limit="${v}">${v === 0 ? '不限' : v + ' 分钟'}</button>`).join('')}
          </div>
        </section>

        <section class="sp-section${parentReadOnly ? ' sp-readonly-section' : ''}">
          <h3>🎛 学习偏好</h3>
          <label class="sp-switch-row">
            <span class="sp-switch-text"><strong>默认慢速发音</strong><small>打开时英语发音更慢，更适合启蒙</small></span>
            <input type="checkbox" data-sp-toggle="slowSpeech"${settings.slowSpeech ? ' checked' : ''} />
            <span class="sp-switch" aria-hidden="true"></span>
          </label>
          <label class="sp-switch-row">
            <span class="sp-switch-text"><strong>默认显示中文</strong><small>关闭后隐藏中文提示，只保留英语</small></span>
            <input type="checkbox" data-sp-toggle="showZh"${settings.showZh ? ' checked' : ''} />
            <span class="sp-switch" aria-hidden="true"></span>
          </label>
        </section>

        <section class="sp-section sp-danger${parentReadOnly ? ' sp-readonly-section' : ''}">
          <h3>🧹 数据管理</h3>
          <p class="sp-hint">重置会清除所有宝宝档案的星星、绘本通过、复习记录、贴纸与学习时长；家长 PIN 和设置会保留。</p>
          <div id="spResetZone"></div>
        </section>

        <div class="sp-footer">
          <button type="button" class="sp-btn sp-btn-ghost" data-sp-action="lock">🔒 锁定并关闭</button>
        </div>
        <div id="spToast" class="sp-toast" role="status"></div>
      </div>
    `;
    renderResetZone(false);
    if (toast) showToast(toast);
    /* IDENTITY START */
    // 成长小节由 identity.js 注入（等级 / XP / 掌握词数 / 印章 / 近 7 天活跃）。
    if (window.SunnyIdentity && typeof window.SunnyIdentity.renderParent === 'function') {
      window.SunnyIdentity.renderParent(dom.view);
    }
    /* IDENTITY END */
  }

  function renderLimitMeter() {
    const wrap = document.getElementById('spLimitMeter');
    if (!wrap) return;
    const info = getLimitInfo();
    if (!info.enabled) {
      wrap.hidden = true;
      return;
    }
    wrap.hidden = false;
    const top = wrap.querySelector('.sp-limit-meter-top');
    if (top) {
      top.innerHTML = `<span>今日已用 ${formatDuration(info.usedSec)}</span><span>上限 ${info.base + info.extra} 分钟</span>`;
    }
    const fill = wrap.querySelector('.sp-limit-bar span');
    if (fill) fill.style.width = `${Math.min(100, Math.round((info.usedSec / info.limitSec) * 100))}%`;
  }

  function refreshOpenStats() {
    if (!isParentOpen() || currentView !== 'panel') return;
    const stats = collectStats();
    const values = {
      stars: String(stats.stars),
      books: String(stats.books),
      today: formatDuration(stats.todaySec),
      week: formatDuration(stats.weekSec),
      streak: `${stats.streak} 天`,
      stickers: String(stats.stickers)
    };
    Object.keys(values).forEach((key) => {
      const el = dom.view.querySelector(`[data-sp-stat="${key}"]`);
      if (el) el.textContent = values[key];
    });
    renderLimitMeter();
  }

  function showToast(text) {
    const el = document.getElementById('spToast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2000);
  }

  function renderResetZone(confirming) {
    const zone = document.getElementById('spResetZone');
    if (!zone) return;
    if (!confirming) {
      zone.innerHTML = '<button type="button" class="sp-btn sp-btn-danger" data-sp-action="reset-start">🧹 重置学习进度</button>';
      return;
    }
    zone.innerHTML = `
      <div class="sp-reset-confirm">
        <p><strong>确定要清除全部学习进度吗？</strong>此操作不可撤销。</p>
        <div class="sp-reset-actions">
          <button type="button" class="sp-btn sp-btn-ghost" data-sp-action="reset-cancel">取消</button>
          <button type="button" class="sp-btn sp-btn-danger sp-hold-btn" data-sp-hold="reset">
            <span class="sp-hold-fill" aria-hidden="true"></span>
            <span class="sp-hold-text">按住 3 秒确认重置</span>
          </button>
        </div>
      </div>
    `;
  }

  function performReset() {
    cancelHold();
    RESET_KEYS.forEach(removeLocal);
    try {
      const pending = [];
      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        if (key && RESET_PREFIXES.some((prefix) => key.indexOf(prefix) === 0)) pending.push(key);
      }
      pending.forEach(removeLocal);
    } catch (_) {}
    beep('ok');
    const zone = document.getElementById('spResetZone');
    if (zone) zone.innerHTML = '<div class="sp-reset-done">✅ 学习进度已清除，页面即将刷新…</div>';
    showToast('已清除学习进度，正在刷新…');
    setTimeout(() => {
      try {
        location.reload();
      } catch (_) {}
    }, 1200);
  }

  // ===== 长按确认 =====
  function onRootPointerDown(e) {
    const btn = e.target.closest('[data-sp-hold]');
    if (!btn || hold) return;
    e.preventDefault();
    try {
      btn.setPointerCapture(e.pointerId);
    } catch (_) {}

    const fill = btn.querySelector('.sp-hold-fill');
    const text = btn.querySelector('.sp-hold-text');
    const startedAt = Date.now();
    hold = { btn, fill, text, startedAt, raf: null };
    btn.classList.add('holding');

    const step = () => {
      if (!hold) return;
      const elapsed = Date.now() - hold.startedAt;
      const pct = Math.min(100, (elapsed / HOLD_MS) * 100);
      if (hold.fill) hold.fill.style.width = `${pct}%`;
      if (hold.text) {
        hold.text.textContent = pct >= 100
          ? '✅ 正在清除…'
          : `继续按住… ${Math.ceil((HOLD_MS - elapsed) / 1000)} 秒`;
      }
      if (pct >= 100) {
        hold = null;
        btn.classList.remove('holding');
        performReset();
        return;
      }
      hold.raf = requestAnimationFrame(step);
    };
    hold.raf = requestAnimationFrame(step);
  }

  function cancelHold() {
    if (!hold) return;
    if (hold.raf) cancelAnimationFrame(hold.raf);
    if (hold.fill) hold.fill.style.width = '0%';
    if (hold.text) hold.text.textContent = '按住 3 秒确认重置';
    hold.btn.classList.remove('holding');
    hold = null;
  }

  // ===== 事件 =====
  function onRootClick(e) {
    if (e.target.closest('[data-sp-close]')) {
      closeCenter();
      return;
    }
    const keyBtn = e.target.closest('[data-sp-key]');
    if (keyBtn) {
      handlePinKey(keyBtn.dataset.spKey);
      return;
    }
    if (parentReadOnly) {
      if (e.target.closest('[data-sp-action="pin-setup"]')) {
        handleAction('pin-setup');
        return;
      }
      if (e.target.closest('[data-sp-limit], [data-sp-age], [data-sp-toggle], [data-sp-action="reset-start"]')) {
        showToast('请先设置家长 PIN 再修改设置');
        return;
      }
    }
    const limitBtn = e.target.closest('[data-sp-limit]');
    if (limitBtn) {
      handleLimitChange(Number(limitBtn.dataset.spLimit));
      return;
    }
    /* AGE-TIER-B0 START */
    const ageBtn = e.target.closest('[data-sp-age]');
    if (ageBtn) {
      handleAgeChange(ageBtn.dataset.spAge);
      return;
    }
    /* AGE-TIER-B0 END */
    const actionBtn = e.target.closest('[data-sp-action]');
    if (actionBtn) handleAction(actionBtn.dataset.spAction);
  }

  function onRootChange(e) {
    const input = e.target.closest('[data-sp-toggle]');
    if (!input) return;
    if (parentReadOnly) {
      input.checked = !input.checked;
      showToast('请先设置家长 PIN 再修改设置');
      return;
    }
    const name = input.dataset.spToggle;
    const value = !!input.checked;
    saveSettings({ [name]: value });
    applySettingToApp(name, value);
    beep('tap');
    showToast(name === 'slowSpeech'
      ? `慢速发音已${value ? '开启' : '关闭'}`
      : `中文提示已${value ? '开启' : '关闭'}`);
  }

  function handleAction(action) {
    if (action === 'forgot') {
      pinState.mode = 'forgot';
      pinState.forgotStage = 1;
      renderPinView();
    } else if (action === 'pin-later') {
      /* UI-POLISH：不设 PIN 也能看数据，但不能改设置。 */
      parentReadOnly = true;
      renderPanelView();
    } else if (action === 'pin-setup') {
      parentReadOnly = false;
      pinState.mode = hasPin() ? 'verify' : 'setup';
      pinState.entry = '';
      pinState.pendingPin = '';
      pinState.message = '';
      pinState.tone = '';
      renderPinView();
    } else if (action === 'forgot-next') {
      pinState.forgotStage = 2;
      renderPinView();
    } else if (action === 'forgot-cancel') {
      pinState.mode = hasPin() ? 'verify' : 'setup';
      pinState.forgotStage = 0;
      pinState.entry = '';
      pinState.message = '';
      pinState.tone = '';
      renderPinView();
    } else if (action === 'forgot-confirm') {
      clearPin();
      pinState.mode = 'setup';
      pinState.forgotStage = 0;
      pinState.entry = '';
      pinState.pendingPin = '';
      pinState.message = '旧 PIN 已清除，请设置新的家长 PIN';
      pinState.tone = 'ok';
      renderPinView();
    } else if (action === 'pin-restart') {
      pinState.mode = 'setup';
      pinState.pendingPin = '';
      pinState.entry = '';
      renderPinView();
    } else if (action === 'reset-start') {
      renderResetZone(true);
    } else if (action === 'reset-cancel') {
      renderResetZone(false);
    } else if (action === 'lock') {
      closeCenter();
    }
  }

  function handleLimitChange(value) {
    const minutes = Math.max(0, Number(value) || 0);
    /* AGE-TIER-B0 START */
    saveSettings({ dailyLimitMin: minutes, dailyLimitSet: true });
    /* AGE-TIER-B0 END */
    if (minutes === 0) saveSettings({ extraByDate: {} });
    /* AGE-TIER-B0 START */
    const settings = getSettings();
    const effective = getEffectiveDailyLimit(settings);
    document.querySelectorAll('[data-sp-limit]').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.spLimit) === effective);
    });
    /* AGE-TIER-B0 END */
    renderLimitMeter();
    beep('tap');
    showToast(minutes === 0 ? '已设置为：不限制时长' : `已设置为：每天 ${minutes} 分钟`);
    if (restActive) {
      const info = getLimitInfo();
      if (!info.enabled || info.usedSec < info.limitSec) hideRest();
    }
  }

  /* AGE-TIER-B0 START */
  function handleAgeChange(value) {
    const level = normalizeAgeLevel(value);
    if (window.SunnyAgeTier && typeof window.SunnyAgeTier.set === 'function') {
      window.SunnyAgeTier.set(level);
    } else {
      try {
        localStorage.setItem(AGE_LEVEL_KEY, level);
      } catch (_) {}
    }
    beep('tap');
    renderPanelView(`已切换到：${ageLevelLabel(level)}`);
  }
  /* AGE-TIER-B0 END */

  function onKeyDown(e) {
    if (!isParentOpen()) return;
    if (e.key === 'Escape') {
      closeCenter();
      return;
    }
    if (currentView !== 'pin') return;
    if (/^\d$/.test(e.key)) {
      handlePinKey(e.key);
      e.preventDefault();
    } else if (e.key === 'Backspace') {
      handlePinKey('back');
      e.preventDefault();
    } else if (e.key === 'Enter') {
      handlePinKey('submit');
      e.preventDefault();
    }
  }

  function onRestClick(e) {
    const btn = e.target.closest('[data-sp-rest]');
    if (!btn) return;
    const action = btn.dataset.spRest;
    if (action === 'continue') {
      grantExtraMinutes(5);
      hideRest();
      beep('ok');
    } else if (action === 'parent') {
      restUnlockPending = true;
      openCenter();
    }
  }

  // ===== 休息遮罩 =====
  function showRest(info) {
    if (restActive) return;
    ensureDom();
    restActive = true;
    dom.rest.hidden = false;
    updateScrollLock();
    const usedMin = Math.max(1, Math.round(info.usedSec / 60));
    dom.restText.textContent = `今天已经学习 ${usedMin} 分钟啦，和英语玩得很开心！先喝口水、看看远处，再回来吧。`;
    restRemain = REST_SECONDS;
    dom.restContinue.disabled = true;
    dom.restContinue.textContent = '我休息好啦，继续学习';
    renderRestCountdown();
    if (restTimer) clearInterval(restTimer);
    restTimer = setInterval(() => {
      restRemain -= 1;
      renderRestCountdown();
      if (restRemain <= 0) {
        clearInterval(restTimer);
        restTimer = null;
        dom.restContinue.disabled = false;
        beep('ok');
      }
    }, 1000);
  }

  function renderRestCountdown() {
    if (!dom.restCountdown) return;
    if (restRemain > 0) {
      dom.restCountdown.hidden = false;
      dom.restCountdown.textContent = String(restRemain);
    } else {
      dom.restCountdown.hidden = true;
    }
  }

  function hideRest() {
    restActive = false;
    if (restTimer) {
      clearInterval(restTimer);
      restTimer = null;
    }
    if (dom.rest) dom.rest.hidden = true;
    updateScrollLock();
  }

  // ===== 打开 / 关闭 =====
  function openCenter() {
    ensureDom();
    if (!isParentOpen()) {
      pinState.mode = hasPin() ? 'verify' : 'setup';
      pinState.entry = '';
      pinState.pendingPin = '';
      pinState.forgotStage = 0;
      pinState.message = '';
      pinState.tone = '';
      pinState.shake = false;
      renderPinView();
    }
    dom.root.hidden = false;
    updateScrollLock();
    beep('tap');
  }

  function closeCenter() {
    if (!isParentOpen()) return;
    parentReadOnly = false;
    dom.root.hidden = true;
    updateScrollLock();
    if (restActive) {
      const info = getLimitInfo();
      if (!info.enabled || info.usedSec < info.limitSec) hideRest();
    } else {
      checkDailyLimit();
    }
  }

  // ===== 时钟 =====
  function startUsageClock() {
    lastTickAt = Date.now();
    if (tickTimer) clearInterval(tickTimer);
    tickTimer = setInterval(accrueUsage, TICK_MS);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        accrueUsage();
        pageVisible = false;
      } else {
        pageVisible = true;
        lastTickAt = Date.now();
      }
    });
    window.addEventListener('pagehide', accrueUsage);
    setTimeout(() => {
      if (!document.hidden) checkDailyLimit();
    }, 1200);
  }

  function bindEntry() {
    let btn = document.getElementById('sunnyParentEntryBtn');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'sunnyParentEntryBtn';
      btn.type = 'button';
      btn.className = 'sunny-parent-entry';
      btn.innerHTML = '<span aria-hidden="true">👨‍👩‍👧</span> 家长 · Parent';
      document.body.appendChild(btn);
    }
    btn.addEventListener('click', openCenter);
  }

  // ===== 初始化 =====
  function init() {
    ensureDom();
    bindEntry();
    applyAllStoredDefaults();
    startUsageClock();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // ===== 对外接口 =====
  window.SunnyParent = {
    version: '2.0.0',
    open: openCenter,
    close: closeCenter,
    hasPin,
    getSettings,
    saveSettings,
    getUsage: () => getUsage().byDate,
    getStreak: () => currentStreakLength(loadStreak().days),
    applyDefaults: applyAllStoredDefaults,
    resetLearningProgress: performReset
  };

  /* B2-PARENTCOACH START */
  // 供家长中心内部与自动化测试读取共读贴士区。
  window.SunnyParent.getCoachSection = renderCoachSection;
  /* B2-PARENTCOACH END */
})();
