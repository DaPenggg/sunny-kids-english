// Sunny Kids 英语乐园 - 护眼锁（连续使用 20 分钟 → 20 秒休息倒计时）
// 独立模块：配置保存在 sunny_eyecare_v1，对外暴露 window.SunnyEyeCare。
(function () {
  'use strict';

  const STORAGE_KEY = 'sunny_eyecare_v1';
  const DEFAULT_CONFIG = { enabled: true, minutes: 20 };
  const MIN_MINUTES = 5;
  const MAX_MINUTES = 60;
  const IDLE_LIMIT_MS = 2 * 60 * 1000; // 空闲 2 分钟暂停计时
  const BREAK_SECONDS = 20;
  // 调试参数 ?eyecare_test=1：10 秒触发休息、倒计时 5 秒，方便自测
  const TEST_USE_SECONDS = 10;
  const TEST_BREAK_SECONDS = 5;
  const RING_RADIUS = 52;
  const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
  const ANIMALS = ['🐻', '🐰', '🐼', '🦊', '🐱', '🐨', '🐯', '🦄'];
  const INTERACTION_EVENTS = ['pointerdown', 'touchstart', 'keydown', 'wheel', 'mousemove', 'scroll'];

  let config = { ...DEFAULT_CONFIG };
  let initialized = false;
  let secondsUsed = 0;
  let lastInteractionAt = 0;
  let tickTimer = null;
  let breakActive = false;
  let countdownRemaining = 0;
  let countdownTotal = 0;
  let countdownTimer = null;
  let lastCountdownAt = 0;
  let overlay = null;
  let ringFill = null;
  let ringNumber = null;
  let continueBtn = null;

  loadConfig();

  // ---------- 配置（家长中心可读写） ----------
  function isTestMode() {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('eyecare_test') === '1';
    } catch (_) {
      return false;
    }
  }

  function clampMinutes(value) {
    const num = Math.round(Number(value));
    if (!Number.isFinite(num)) return DEFAULT_CONFIG.minutes;
    return Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, num));
  }

  function loadConfig() {
    const next = { ...DEFAULT_CONFIG };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          if (typeof parsed.enabled === 'boolean') next.enabled = parsed.enabled;
          if (parsed.minutes !== undefined && parsed.minutes !== null) next.minutes = clampMinutes(parsed.minutes);
        }
      }
    } catch (_) {}
    config = next;
    return config;
  }

  function saveConfig() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ enabled: config.enabled, minutes: config.minutes }));
    } catch (_) {}
  }

  function getConfig() {
    return { enabled: config.enabled, minutes: config.minutes };
  }

  function configure(patch) {
    const next = patch && typeof patch === 'object' ? patch : {};
    if (typeof next.enabled === 'boolean') config.enabled = next.enabled;
    if (next.minutes !== undefined && next.minutes !== null) config.minutes = clampMinutes(next.minutes);
    saveConfig();
    secondsUsed = 0;
    if (!config.enabled && breakActive) closeBreak();
    try {
      window.dispatchEvent(new CustomEvent('sunny-eyecare-change', { detail: getConfig() }));
    } catch (_) {}
    return getConfig();
  }

  function useLimitSeconds() {
    return isTestMode() ? TEST_USE_SECONDS : Math.max(1, config.minutes) * 60;
  }

  function breakSeconds() {
    return isTestMode() ? TEST_BREAK_SECONDS : BREAK_SECONDS;
  }

  // ---------- 连续使用计时 ----------
  function markInteraction() {
    lastInteractionAt = Date.now();
  }

  function isActiveNow() {
    if (document.hidden) return false;
    if (!lastInteractionAt) return false;
    return Date.now() - lastInteractionAt <= IDLE_LIMIT_MS;
  }

  function otherEyeRestOpen() {
    // app.js 自带的护眼/每日时长提醒，避免两个休息弹层同时出现
    const modal = document.getElementById('eyeRestModal');
    return !!(modal && !modal.classList.contains('hidden'));
  }

  function tick() {
    if (breakActive || !config.enabled) return;
    if (!isActiveNow() || otherEyeRestOpen()) return;
    secondsUsed += 1;
    if (secondsUsed >= useLimitSeconds()) showBreak();
  }

  function watchOtherEyeRest() {
    const modal = document.getElementById('eyeRestModal');
    if (!modal || typeof MutationObserver === 'undefined') return;
    let wasOpen = !modal.classList.contains('hidden');
    const observer = new MutationObserver(() => {
      const isOpen = !modal.classList.contains('hidden');
      if (isOpen === wasOpen) return;
      wasOpen = isOpen;
      // 自带的护眼提醒结束后，视为已经休息过，重新开始连续计时
      if (!isOpen) secondsUsed = 0;
    });
    observer.observe(modal, { attributes: true, attributeFilter: ['class'] });
  }

  // ---------- 全屏休息遮罩 ----------
  function buildOverlay() {
    if (overlay || !document.body) return;
    overlay = document.createElement('div');
    overlay.id = 'sunnyEyeCareOverlay';
    overlay.className = 'sunny-eyecare-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'sunnyEyeCareTitle');
    overlay.setAttribute('tabindex', '-1');
    overlay.innerHTML = `
      <div class="sunny-eyecare-card">
        <div class="sunny-eyecare-scene" aria-hidden="true">
          <span class="sunny-eyecare-cloud one">☁️</span>
          <span class="sunny-eyecare-cloud two">☁️</span>
          <span class="sunny-eyecare-sun">🌞</span>
          <span class="sunny-eyecare-animal">🐻</span>
          <span class="sunny-eyecare-leaf">🌿</span>
        </div>
        <h2 id="sunnyEyeCareTitle" class="sunny-eyecare-title">让眼睛休息一下 · Time for a break!</h2>
        <p class="sunny-eyecare-zh">闭上眼睛，慢慢数到 20，再看看窗外远处的大树～</p>
        <p class="sunny-eyecare-en">Close your eyes and count to 20. Look far away!</p>
        <div class="sunny-eyecare-ring-wrap">
          <svg class="sunny-eyecare-ring" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
            <circle class="sunny-eyecare-ring-track" cx="60" cy="60" r="${RING_RADIUS}"></circle>
            <circle class="sunny-eyecare-ring-fill" cx="60" cy="60" r="${RING_RADIUS}" stroke-dasharray="${RING_CIRCUMFERENCE.toFixed(2)}" stroke-dashoffset="0"></circle>
          </svg>
          <div class="sunny-eyecare-ring-num" aria-live="polite">${BREAK_SECONDS}</div>
        </div>
        <p class="sunny-eyecare-count-hint">一起数一数：1、2、3 … 20</p>
        <button class="sunny-eyecare-continue" type="button" disabled>继续学习</button>
        <p class="sunny-eyecare-foot">休息一下，眼睛会更亮哦 ✨</p>
      </div>
    `;
    document.body.appendChild(overlay);
    ringFill = overlay.querySelector('.sunny-eyecare-ring-fill');
    ringNumber = overlay.querySelector('.sunny-eyecare-ring-num');
    continueBtn = overlay.querySelector('.sunny-eyecare-continue');
    if (continueBtn) continueBtn.addEventListener('click', closeBreak);
  }

  function renderRing() {
    const total = countdownTotal || 1;
    const ratio = Math.max(0, Math.min(1, countdownRemaining / total));
    if (ringFill) ringFill.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));
    if (ringNumber && countdownRemaining > 0) ringNumber.textContent = String(Math.ceil(countdownRemaining));
  }

  function stepCountdown() {
    if (!breakActive) return;
    const now = Date.now();
    // 页面切到后台时定时器可能被节流，这里限制单步时长，回来后不会瞬间跳完
    const delta = Math.min(0.3, Math.max(0, (now - lastCountdownAt) / 1000));
    lastCountdownAt = now;
    if (!document.hidden) countdownRemaining = Math.max(0, countdownRemaining - delta);
    renderRing();
    if (countdownRemaining <= 0) finishCountdown();
  }

  function finishCountdown() {
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
    countdownRemaining = 0;
    renderRing();
    if (ringNumber) ringNumber.textContent = '🎉';
    if (continueBtn) {
      continueBtn.disabled = false;
      continueBtn.textContent = '继续学习 ▶';
      try {
        continueBtn.focus({ preventScroll: true });
      } catch (_) {}
    }
    if (typeof window.sfxCorrect === 'function') {
      try {
        window.sfxCorrect();
      } catch (_) {}
    }
  }

  function showBreak() {
    if (breakActive) return;
    init();
    if (!overlay) return;
    breakActive = true;
    secondsUsed = 0;
    const animal = overlay.querySelector('.sunny-eyecare-animal');
    if (animal) animal.textContent = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
    if (typeof window.stopAllSpeech === 'function') {
      try {
        window.stopAllSpeech();
      } catch (_) {}
    }
    document.body.classList.add('sunny-eyecare-lock');
    overlay.classList.add('sunny-eyecare-open');
    countdownTotal = breakSeconds();
    countdownRemaining = countdownTotal;
    if (continueBtn) {
      continueBtn.disabled = true;
      continueBtn.textContent = '继续学习';
    }
    renderRing();
    lastCountdownAt = Date.now();
    if (countdownTimer) clearInterval(countdownTimer);
    countdownTimer = setInterval(stepCountdown, 100);
    try {
      overlay.focus({ preventScroll: true });
    } catch (_) {}
  }

  function closeBreak() {
    if (!breakActive) return;
    breakActive = false;
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
    document.body.classList.remove('sunny-eyecare-lock');
    if (overlay) overlay.classList.remove('sunny-eyecare-open');
    if (continueBtn) {
      continueBtn.disabled = true;
      continueBtn.textContent = '继续学习';
    }
    secondsUsed = 0;
    lastInteractionAt = Date.now();
  }

  function resetTimer() {
    secondsUsed = 0;
  }

  // ---------- 初始化 ----------
  function init() {
    if (initialized) return;
    if (document.readyState === 'loading' || !document.body) {
      document.addEventListener('DOMContentLoaded', init, { once: true });
      return;
    }
    initialized = true;
    loadConfig();
    buildOverlay();
    lastInteractionAt = Date.now();
    INTERACTION_EVENTS.forEach((name) => {
      window.addEventListener(name, markInteraction, { passive: true, capture: true });
    });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) markInteraction();
    });
    window.addEventListener('storage', (event) => {
      if (event && event.key === STORAGE_KEY) loadConfig();
    });
    document.addEventListener('focusin', (event) => {
      if (!breakActive || !overlay) return;
      if (overlay.contains(event.target)) return;
      try {
        overlay.focus({ preventScroll: true });
      } catch (_) {}
    });
    watchOtherEyeRest();
    if (tickTimer) clearInterval(tickTimer);
    tickTimer = setInterval(tick, 1000);
    if (isTestMode()) console.info('[SunnyEyeCare] 测试模式：10 秒后进入 5 秒休息倒计时');
  }

  window.SunnyEyeCare = {
    init,
    configure,
    getConfig,
    showBreakNow: () => {
      showBreak();
    },
    resetTimer
  };
})();
