// Sunny Kids 英语乐园 - 统一家长门（PIN）
// P-11：PIN 的存储 / 校验 / 锁定与验证弹层只在这里实现一次。
// 家长中心（parent.js）、重置数据、删除档案都通过 window.SunnyParentGate 共用。
// 数据结构仍保存在 sunny_parent_pin（不存明文，djb2 + 随机盐）。
(function () {
  'use strict';

  if (window.SunnyParentGate) return; // 重复加载时只初始化一次

  const PIN_KEY = 'sunny_parent_pin';
  const PIN_MIN = 4;
  const PIN_MAX = 6;
  const MAX_FAILS = 5;
  const LOCK_MS = 60000;
  // 一次验证成功后，同一会话内 5 分钟内不再重复要求 PIN（家长中心 / 重置 / 删除共用）。
  const SESSION_MS = 5 * 60 * 1000;

  let unlockedUntil = 0;

  // ===== 小工具 =====
  function readJson(key, fallback) {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(key) : null;
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      if (!window.localStorage) return false;
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      return false;
    }
  }

  function removeLocal(key) {
    try {
      if (window.localStorage) window.localStorage.removeItem(key);
    } catch (_) {}
  }

  function clampInt(value, min, max, fallback) {
    const n = Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, Math.round(n)));
  }

  function beep(kind) {
    try {
      if (kind === 'bad' && typeof window.sfxWrong === 'function') {
        window.sfxWrong();
        return;
      }
      if (kind === 'ok' && typeof window.sfxCorrect === 'function') {
        window.sfxCorrect();
        return;
      }
      if (typeof window.sfxPop === 'function') window.sfxPop();
    } catch (_) {}
    try {
      if (navigator.vibrate) navigator.vibrate(kind === 'bad' ? [30, 40, 30] : 12);
    } catch (_) {}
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

  // ===== PIN 记录 =====
  function getRecord() {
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

  function saveRecord(rec) {
    if (!rec || typeof rec !== 'object') return false;
    rec.updatedAt = new Date().toISOString();
    return writeJson(PIN_KEY, rec);
  }

  function hasPin() {
    return !!getRecord();
  }

  function setPin(pin) {
    const salt = makeSalt();
    saveRecord({
      v: 1,
      salt,
      hash: hashPin(pin, salt),
      len: String(pin).length,
      failCount: 0,
      lockUntil: 0
    });
  }

  function clearPin() {
    removeLocal(PIN_KEY);
    lockSession();
  }

  function isLocked() {
    const rec = getRecord();
    return !!(rec && rec.lockUntil > Date.now());
  }

  function lockRemainingMs() {
    const rec = getRecord();
    return rec && rec.lockUntil > Date.now() ? rec.lockUntil - Date.now() : 0;
  }

  function verifyPin(pin) {
    const rec = getRecord();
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
      saveRecord(rec);
      return { ok: true };
    }
    rec.failCount += 1;
    let locked = false;
    if (rec.failCount >= MAX_FAILS) {
      rec.lockUntil = now + LOCK_MS;
      locked = true;
    }
    saveRecord(rec);
    return {
      ok: false,
      locked,
      remainingMs: locked ? LOCK_MS : 0,
      attemptsLeft: Math.max(0, MAX_FAILS - rec.failCount)
    };
  }

  // ===== 会话解锁（三处功能共用） =====
  function markUnlocked(ms) {
    unlockedUntil = Date.now() + Math.max(0, Number(ms) || SESSION_MS);
  }

  function isUnlocked() {
    return unlockedUntil > Date.now();
  }

  function lockSession() {
    unlockedUntil = 0;
  }

  // ===== 验证弹层 =====
  const state = {
    el: null,
    open: false,
    mode: 'verify',
    entry: '',
    pendingPin: '',
    message: '',
    tone: '',
    shake: false,
    title: '',
    subtitle: '',
    danger: false,
    resolve: null,
    timer: null
  };

  function ensureEl() {
    if (state.el && document.body.contains(state.el)) return state.el;
    const el = document.createElement('div');
    el.id = 'sunnyParentGate';
    el.className = 'sp-overlay pg-overlay';
    el.hidden = true;
    el.innerHTML = `
      <div class="sp-backdrop" data-pg-cancel aria-hidden="true"></div>
      <div class="sp-sheet pg-sheet" role="dialog" aria-modal="true" aria-labelledby="pgTitle">
        <div class="sp-view" id="pgView"></div>
      </div>
    `;
    document.body.appendChild(el);
    state.el = el;
    el.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeyDown);
    return el;
  }

  function dotsHtml(slots, filled) {
    let dots = '';
    for (let i = 0; i < slots; i += 1) {
      dots += `<span class="sp-dot${i < filled ? ' filled' : ''}"></span>`;
    }
    return dots;
  }

  function render() {
    const el = ensureEl();
    const view = el.querySelector('#pgView');
    if (!view) return;
    const rec = getRecord();
    if (state.mode === 'verify' && !rec) state.mode = 'setup';

    const locked = isLocked();
    const lockRemain = locked ? Math.ceil(lockRemainingMs() / 1000) : 0;
    const maxLen = state.mode === 'verify' ? (rec ? rec.len : PIN_MIN) : PIN_MAX;
    const slots = state.mode === 'verify' ? maxLen : PIN_MAX;
    const filled = Math.min(state.entry.length, slots);

    const keypadKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clear', '0', 'back'];
    const keypad = keypadKeys.map((key) => {
      const disabled = locked ? ' disabled' : '';
      if (key === 'clear') return `<button type="button" class="sp-key sp-key-fn" data-pg-key="clear" aria-label="清空"${disabled}>C</button>`;
      if (key === 'back') return `<button type="button" class="sp-key sp-key-fn" data-pg-key="back" aria-label="删除"${disabled}>⌫</button>`;
      return `<button type="button" class="sp-key" data-pg-key="${key}"${disabled}>${key}</button>`;
    }).join('');

    const title = state.title || (state.mode === 'setup'
      ? '设置家长 PIN'
      : state.mode === 'confirm'
        ? '确认家长 PIN'
        : '家长验证');
    const sub = state.subtitle || (state.mode === 'setup'
      ? '首次使用家长功能，请设置 4-6 位数字 PIN'
      : state.mode === 'confirm'
        ? '请再次输入同样的 PIN 确认'
        : '请输入家长 PIN 继续');
    const message = state.message || (locked ? `尝试次数太多，请 ${lockRemain} 秒后再试` : '');
    const tone = state.tone || (locked ? 'err' : '');
    const submitDisabled = locked || state.entry.length < PIN_MIN;

    view.innerHTML = `
      <div class="sp-pin pg-pin">
        <div class="sp-pin-head">
          <div class="sp-pin-emoji" aria-hidden="true">${state.danger ? '⚠️' : state.mode === 'verify' ? '🔐' : '🛡️'}</div>
          <h3 id="pgTitle">${title}</h3>
          <p>${sub}</p>
        </div>
        <div class="sp-pin-card${state.shake ? ' sp-shake' : ''}">
          <div class="sp-pin-dots" aria-hidden="true">${dotsHtml(slots, filled)}</div>
          <div class="sp-pin-msg${tone ? ' ' + tone : ''}" role="status" aria-live="polite">${message}</div>
          <div class="sp-keypad">${keypad}</div>
          <button type="button" class="sp-pin-submit" data-pg-key="submit"${submitDisabled ? ' disabled' : ''}>确认 ✓</button>
        </div>
        <div class="sp-pin-links">
          <button type="button" class="sp-link" data-pg-cancel>取消</button>
        </div>
      </div>
    `;
    state.shake = false;
    if (locked) startLockTimer();
  }

  function startLockTimer() {
    if (state.timer) return;
    state.timer = setInterval(() => {
      if (!state.open) return;
      if (lockRemainingMs() <= 0) {
        clearInterval(state.timer);
        state.timer = null;
        const rec = getRecord();
        if (rec && rec.lockUntil && rec.lockUntil <= Date.now()) {
          rec.failCount = 0;
          rec.lockUntil = 0;
          saveRecord(rec);
        }
      }
      render();
    }, 1000);
  }

  function finish(result) {
    const resolve = state.resolve;
    state.resolve = null;
    state.open = false;
    state.entry = '';
    state.pendingPin = '';
    state.message = '';
    state.tone = '';
    state.shake = false;
    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }
    if (state.el) state.el.hidden = true;
    if (resolve) resolve(Boolean(result));
  }

  function submit() {
    const pin = state.entry;
    if (pin.length < PIN_MIN) {
      state.message = `请输入至少 ${PIN_MIN} 位数字 PIN`;
      state.tone = 'err';
      state.shake = true;
      beep('bad');
      render();
      return;
    }

    if (state.mode === 'setup') {
      state.pendingPin = pin;
      state.entry = '';
      state.mode = 'confirm';
      state.message = '';
      state.tone = '';
      render();
      return;
    }

    if (state.mode === 'confirm') {
      if (pin !== state.pendingPin) {
        state.entry = '';
        state.pendingPin = '';
        state.mode = 'setup';
        state.message = '两次 PIN 不一致，请重新设置';
        state.tone = 'err';
        state.shake = true;
        beep('bad');
        render();
        return;
      }
      setPin(pin);
      markUnlocked();
      beep('ok');
      finish(true);
      return;
    }

    const result = verifyPin(pin);
    state.entry = '';
    if (result.ok) {
      markUnlocked();
      beep('ok');
      finish(true);
      return;
    }
    state.shake = true;
    state.tone = 'err';
    if (result.locked) {
      state.message = '尝试次数太多，已锁定 1 分钟';
      beep('bad');
      render();
      startLockTimer();
    } else {
      state.message = `PIN 不正确，还可尝试 ${result.attemptsLeft} 次`;
      beep('bad');
      render();
    }
  }

  function handleKey(key) {
    if (isLocked()) {
      render();
      return;
    }
    state.message = '';
    state.tone = '';
    state.shake = false;
    if (key === 'submit') {
      submit();
      return;
    }
    if (key === 'clear') {
      state.entry = '';
    } else if (key === 'back') {
      state.entry = state.entry.slice(0, -1);
    } else if (/^\d$/.test(key)) {
      const rec = getRecord();
      const maxLen = state.mode === 'verify' ? (rec ? rec.len : PIN_MAX) : PIN_MAX;
      if (state.entry.length < maxLen) state.entry += key;
    }
    beep('tap');
    render();
  }

  function onClick(event) {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    if (target.closest('[data-pg-cancel]')) {
      finish(false);
      return;
    }
    const keyBtn = target.closest('[data-pg-key]');
    if (keyBtn) handleKey(keyBtn.dataset.pgKey);
  }

  function onKeyDown(event) {
    if (!state.open) return;
    if (event.key === 'Escape') {
      finish(false);
      return;
    }
    if (/^\d$/.test(event.key)) {
      handleKey(event.key);
      event.preventDefault();
    } else if (event.key === 'Backspace') {
      handleKey('back');
      event.preventDefault();
    } else if (event.key === 'Enter') {
      handleKey('submit');
      event.preventDefault();
    }
  }

  // 统一入口：已在本会话验证过则直接放行；否则弹出同一个 PIN 组件。
  // options: { title, subtitle, danger } -> Promise<boolean>
  function request(options) {
    const opts = options || {};
    if (isUnlocked()) return Promise.resolve(true);
    if (state.open) finish(false);
    ensureEl();
    state.open = true;
    state.mode = hasPin() ? 'verify' : 'setup';
    state.entry = '';
    state.pendingPin = '';
    state.message = '';
    state.tone = '';
    state.shake = false;
    state.title = opts.title || '';
    state.subtitle = opts.subtitle || '';
    state.danger = Boolean(opts.danger);
    state.el.hidden = false;
    render();
    return new Promise((resolve) => {
      state.resolve = resolve;
    });
  }

  window.SunnyParentGate = {
    version: '1.0.0',
    PIN_KEY,
    PIN_MIN,
    PIN_MAX,
    MAX_FAILS,
    LOCK_MS,
    hasPin,
    setPin,
    clearPin,
    getRecord,
    saveRecord,
    verifyPin,
    isLocked,
    lockRemainingMs,
    markUnlocked,
    isUnlocked,
    lockSession,
    request
  };
})();
