// Sunny Kids 英语乐园 - 小太阳角色化身（P0 UI 创新 A）
// 独立模块：纯 DOM + CSS 绘制小太阳，表情随情境变化，状态保存在 sunny_char_v1。
// 对外接口：window.SunnyChar
//   getState() / getMood() / setMood(mood, opts) / say(text, opts) / celebrate(text) / refresh()
(function () {
  'use strict';

  const STORAGE_KEY = 'sunny_char_v1';
  const MOODS = ['happy', 'cheer', 'think', 'sleep'];
  const DEFAULT_MOOD = 'happy';
  const NIGHT_START_HOUR = 20;
  const NIGHT_END_HOUR = 6;

  const TAP_PHRASES = [
    '嗨！我们一起学英语吧！Let us learn together!',
    '你今天真棒！You are great!',
    '我在这里陪着你～ I am here with you!',
    '点一点单词卡，听听它们怎么读吧！'
  ];

  let initialized = false;
  let state = loadState();
  let currentMood = DEFAULT_MOOD;
  let moodTimer = null;
  let bubbleTimer = null;
  let bubbleHideAt = 0;
  let toastTimer = null;
  let slot = null;
  let bubbleEl = null;
  let toastEl = null;
  let toastTextEl = null;
  let restActive = false;
  let moodBeforeRest = null;

  // ---------- 基础工具 ----------
  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function isNight() {
    const hour = new Date().getHours();
    return hour >= NIGHT_START_HOUR || hour < NIGHT_END_HOUR;
  }

  function getTier() {
    try {
      if (window.SunnyAgeTier && typeof window.SunnyAgeTier.get === 'function') {
        const key = window.SunnyAgeTier.get();
        if (key) return key;
      }
    } catch (_) { /* fall through */ }
    try {
      return localStorage.getItem('sunny_kids_age_level') || 'starter';
    } catch (_) {
      return 'starter';
    }
  }

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function baseMood() {
    return !restActive && isNight() ? 'sleep' : 'happy';
  }

  // ---------- 状态持久化（sunny_char_v1） ----------
  function loadState() {
    const fallback = { v: 1, mood: '', interactions: 0, dateKey: '', updatedAt: '' };
    try {
      const raw = window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null;
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return fallback;
      return {
        v: 1,
        mood: MOODS.indexOf(parsed.mood) >= 0 ? parsed.mood : '',
        interactions: Math.max(0, Math.floor(Number(parsed.interactions) || 0)),
        dateKey: typeof parsed.dateKey === 'string' ? parsed.dateKey : '',
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : ''
      };
    } catch (_) {
      return fallback;
    }
  }

  function saveState() {
    try {
      if (!window.localStorage) return;
      state.v = 1;
      state.updatedAt = new Date().toISOString();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) { /* 隐私模式静默降级 */ }
  }

  function bumpInteractions() {
    state.interactions = Math.max(0, Number(state.interactions) || 0) + 1;
    state.dateKey = todayKey();
    saveState();
  }

  function resolveInitialMood() {
    if (state.dateKey === todayKey() && MOODS.indexOf(state.mood) >= 0) return state.mood;
    return isNight() ? 'sleep' : DEFAULT_MOOD;
  }

  // ---------- 表情渲染 ----------
  function applyMood(mood, options) {
    const opts = options || {};
    if (MOODS.indexOf(mood) < 0) return currentMood;
    currentMood = mood;
    document.querySelectorAll('.sunny-char').forEach((el) => {
      el.setAttribute('data-mood', mood);
    });
    if (opts.persist !== false) {
      state.mood = mood;
      state.dateKey = todayKey();
      saveState();
    }
    return currentMood;
  }

  function setMood(mood, options) {
    const opts = options || {};
    if (MOODS.indexOf(mood) < 0) return currentMood;
    clearTimeout(moodTimer);
    moodTimer = null;
    if (opts.temporary) {
      moodTimer = setTimeout(() => {
        moodTimer = null;
        applyMood(baseMood(), { persist: false });
      }, Math.max(400, Number(opts.temporary) || 0));
    }
    return applyMood(mood, opts);
  }

  function enterRest() {
    if (restActive) return;
    restActive = true;
    moodBeforeRest = currentMood;
    clearTimeout(moodTimer);
    moodTimer = null;
    applyMood('sleep', { persist: false });
  }

  function exitRest() {
    if (!restActive) return;
    restActive = false;
    const next = moodBeforeRest && MOODS.indexOf(moodBeforeRest) >= 0 ? moodBeforeRest : baseMood();
    moodBeforeRest = null;
    applyMood(next, { persist: false });
  }

  // ---------- 说话（复用 app.js 的 speak） ----------
  function speakText(text) {
    try {
      if (typeof window.speak === 'function') {
        const result = window.speak(text);
        if (result && typeof result.catch === 'function') result.catch(() => {});
        return true;
      }
    } catch (_) { /* 静默降级为只显示气泡 */ }
    return false;
  }

  function say(text, options) {
    const opts = options || {};
    const msg = String(text || '').trim();
    if (!msg) return false;
    showBubble(msg, Math.max(1200, Number(opts.duration) || 4400), { forceToast: !!opts.forceToast });
    let spoke = false;
    if (opts.speak !== false) spoke = speakText(msg);
    if (opts.count !== false) bumpInteractions();
    return spoke;
  }

  // ---------- 气泡 / 浮动提示 ----------
  function hideBubble() {
    if (bubbleEl) bubbleEl.classList.remove('is-visible');
  }

  function hideToast() {
    if (!toastEl) return;
    toastEl.classList.remove('is-visible');
    setTimeout(() => {
      if (toastEl && !toastEl.classList.contains('is-visible')) toastEl.hidden = true;
    }, 260);
  }

  function showBubble(text, duration, options) {
    const opts = options || {};
    const plan = document.getElementById('tab-plan');
    const planVisible = !!(plan && plan.classList.contains('active'));
    const eyeOverlay = document.getElementById('sunnyEyeCareOverlay');
    const modalOpen = !!document.querySelector('.modal:not(.hidden)') ||
      !!(eyeOverlay && eyeOverlay.classList.contains('sunny-eyecare-open'));

    if (planVisible && bubbleEl && !modalOpen && !opts.forceToast) {
      hideToast();
      bubbleEl.textContent = text;
      bubbleEl.classList.add('is-visible');
      bubbleHideAt = Date.now() + duration;
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => {
        if (Date.now() >= bubbleHideAt) hideBubble();
      }, duration);
      return;
    }

    ensureToast();
    if (!toastEl || !toastTextEl) return;
    toastTextEl.textContent = text;
    toastEl.hidden = false;
    const reveal = () => toastEl.classList.add('is-visible');
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(reveal);
    else setTimeout(reveal, 16);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, duration + 400);
  }

  function charMarkup(mood, extraClass) {
    const rays = [];
    for (let i = 0; i < 8; i += 1) rays.push(`<span class="sunny-char-ray" style="--i:${i}"></span>`);
    return `<span class="sunny-char ${extraClass || ''}" data-mood="${mood}" aria-hidden="true">` +
      `<span class="sunny-char-rays">${rays.join('')}</span>` +
      '<span class="sunny-char-face">' +
      '<span class="sc-brow sc-brow-l"></span><span class="sc-brow sc-brow-r"></span>' +
      '<span class="sc-eye sc-eye-l"></span><span class="sc-eye sc-eye-r"></span>' +
      '<span class="sc-blush sc-blush-l"></span><span class="sc-blush sc-blush-r"></span>' +
      '<span class="sc-mouth"></span>' +
      '</span><span class="sc-zzz">z z</span></span>';
  }

  function ensureToast() {
    if (toastEl) return;
    toastEl = document.createElement('div');
    toastEl.id = 'sunnyCharToast';
    toastEl.className = 'sunny-char-toast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    toastEl.hidden = true;
    toastEl.innerHTML = `${charMarkup(currentMood, 'sunny-char--mini')}<span class="sunny-char-toast-text"></span>`;
    document.body.appendChild(toastEl);
    toastTextEl = toastEl.querySelector('.sunny-char-toast-text');
    toastEl.addEventListener('click', hideToast);
  }

  // ---------- 今日计划页的角色 ----------
  function mount() {
    const header = document.querySelector('#tab-plan .panel-header');
    if (!header) return;
    let wrap = header.querySelector('[data-sunny-char-slot]');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'sunny-char-slot';
      wrap.setAttribute('data-sunny-char-slot', '');
      wrap.innerHTML = '<button type="button" class="sunny-char-btn" aria-label="和小太阳打个招呼 · Say hi to Sunny">' +
        charMarkup(currentMood, 'sunny-char--sm') +
        '</button><div class="sunny-char-bubble" role="status" aria-live="polite"></div>';
      header.appendChild(wrap);
    }
    slot = wrap;
    bubbleEl = wrap.querySelector('.sunny-char-bubble');
    const btn = wrap.querySelector('.sunny-char-btn');
    if (btn && !btn.__sunnyCharBound) {
      btn.__sunnyCharBound = true;
      btn.addEventListener('click', onCharTap);
    }
  }

  function onCharTap() {
    setMood('cheer', { temporary: 2400 });
    say(pick(TAP_PHRASES));
  }

  function applyTier() {
    if (!slot) return;
    const tier = getTier();
    slot.classList.toggle('sunny-char-slot--seed', tier === 'seed');
    slot.setAttribute('data-tier', tier);
  }

  // ---------- 情境监听 ----------
  function watchPlanProgress() {
    const el = document.getElementById('planOverallText');
    if (!el || typeof MutationObserver === 'undefined') return;
    let last = el.textContent.trim();
    const observer = new MutationObserver(() => {
      const text = el.textContent.trim();
      if (text === last) return;
      last = text;
      const match = text.match(/(\d+)\s*\/\s*(\d+)/);
      if (!match) return;
      const done = Number(match[1]);
      const total = Number(match[2]);
      if (total <= 0 || done < total) return;
      setMood('cheer');
      setTimeout(() => {
        say('全部完成啦！你太棒了！All done, great job!', { duration: 6500 });
      }, 2400);
    });
    observer.observe(el, { childList: true, characterData: true, subtree: true });
  }

  function watchStars() {
    const el = document.getElementById('starCount');
    if (!el || typeof MutationObserver === 'undefined') return;
    let last = Number(el.textContent) || 0;
    const observer = new MutationObserver(() => {
      const value = Number(el.textContent) || 0;
      if (value === last) return;
      if (value > last) setMood('cheer', { temporary: 2800 });
      last = value;
    });
    observer.observe(el, { childList: true, characterData: true, subtree: true });
  }

  function watchReview() {
    if (typeof MutationObserver === 'undefined') return;
    let reviewPending = false;
    document.addEventListener('click', (event) => {
      const target = event.target;
      const btn = target && target.closest ? target.closest('#srsReviewBtn') : null;
      if (!btn || btn.classList.contains('hidden')) return;
      if (!window.SunnySRS || typeof window.SunnySRS.openReview !== 'function') return;
      const modal = document.getElementById('srsModal');
      if (modal && !modal.classList.contains('hidden')) return;
      event.preventDefault();
      event.stopPropagation();
      if (reviewPending) return;
      reviewPending = true;
      try {
        if (typeof window.sfxPop === 'function') window.sfxPop();
      } catch (_) { /* ignore */ }
      setMood('think');
      let opened = false;
      const open = () => {
        if (opened) return;
        opened = true;
        reviewPending = false;
        try {
          window.SunnySRS.openReview();
        } catch (_) { /* ignore */ }
      };
      const line = '复习时间到！我们一起回忆一下吧！';
      showBubble(line, 4200, { forceToast: true });
      bumpInteractions();
      let chained = false;
      try {
        if (typeof window.speak === 'function') {
          const result = window.speak(line, open);
          chained = true;
          if (result && typeof result.catch === 'function') result.catch(() => {});
        }
      } catch (_) { /* fall through */ }
      if (!chained) open();
      // 安全兜底：发音被其他声音打断时也照常进入复习。
      setTimeout(open, 3200);
    }, true);

    const modal = document.getElementById('srsModal');
    if (modal) {
      new MutationObserver(() => {
        if (modal.classList.contains('hidden') && currentMood === 'think') {
          applyMood(baseMood(), { persist: false });
        }
      }).observe(modal, { attributes: true, attributeFilter: ['class'] });
    }
  }

  function restOpen() {
    if (document.body && document.body.classList.contains('sunny-eyecare-lock')) return true;
    const overlay = document.getElementById('sunnyEyeCareOverlay');
    if (overlay && overlay.classList.contains('sunny-eyecare-open')) return true;
    const parentRest = document.getElementById('sunnyParentRest');
    return !!(parentRest && !parentRest.hidden);
  }

  function watchRest() {
    if (typeof MutationObserver === 'undefined' || !document.body) return;
    const sync = () => {
      if (restOpen()) enterRest();
      else exitRest();
    };
    new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    sync();
  }

  function watchTier() {
    applyTier();
    document.addEventListener('click', (event) => {
      const target = event.target;
      if (target && target.closest && target.closest('.age-btn')) setTimeout(applyTier, 0);
    }, true);
    const ageToggle = document.querySelector('.age-toggle');
    if (ageToggle && typeof MutationObserver !== 'undefined') {
      new MutationObserver(applyTier).observe(ageToggle, { subtree: true, attributes: true, attributeFilter: ['class'] });
    }
    window.addEventListener('storage', (event) => {
      if (event && event.key === 'sunny_kids_age_level') applyTier();
    });
  }

  // ---------- 初始化 ----------
  function init() {
    if (initialized) return;
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', init, { once: true });
      return;
    }
    initialized = true;
    currentMood = resolveInitialMood();
    state.mood = currentMood;
    if (!state.dateKey) state.dateKey = todayKey();
    mount();
    applyMood(currentMood, { persist: false });
    applyTier();
    watchPlanProgress();
    watchStars();
    watchReview();
    watchRest();
    watchTier();
  }

  function refresh() {
    if (!initialized) {
      init();
      return;
    }
    mount();
    applyMood(currentMood, { persist: false });
    applyTier();
  }

  window.SunnyChar = {
    STORAGE_KEY,
    MOODS: MOODS.slice(),
    init,
    refresh,
    getMood: () => currentMood,
    getState: () => ({
      mood: currentMood,
      storedMood: state.mood,
      interactions: state.interactions,
      dateKey: state.dateKey
    }),
    setMood: (mood, options) => setMood(mood, options || {}),
    say: (text, options) => say(text, options || {}),
    celebrate: (text) => {
      setMood('cheer');
      return say(text || '太棒了！Great job!');
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
