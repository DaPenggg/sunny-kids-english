// Sunny Kids 英语乐园 - 图标化语音导航（P0 UI 创新 B）
// 独立模块：点按导航图标朗读中英文名称，长按 500ms 朗读完整说明。
// 开关保存在 sunny_voice_nav_v1（默认开），家长中心里可以关闭。
// 对外接口：window.SunnyVoiceNav
(function () {
  'use strict';

  const STORAGE_KEY = 'sunny_voice_nav_v1';
  const LONG_PRESS_MS = 500;

  const TAB_INFO = {
    plan: { zh: '今日计划', en: 'Today', desc: '今日计划：今天的小任务都在这里' },
    alphabet: { zh: 'ABC 字母', en: 'ABC letters', desc: 'ABC 字母：点一点字母，听发音，练描红' },
    words: { zh: '主题单词', en: 'Words', desc: '主题单词：选一个主题，点卡片跟读' },
    book: { zh: '绘本跟读', en: 'Books', desc: '绘本跟读：看绘本，听它讲，大声跟读' },
    shadow: { zh: '场景跟读', en: 'Speak', desc: '场景跟读：日常场景，开口说英语' },
    quiz: { zh: '趣味闯关', en: 'Games', desc: '趣味闯关：玩游戏，越玩越聪明' },
    spelling: { zh: '拼写工坊', en: 'Spelling', desc: '拼写工坊：看图听音，把字母拼成单词' },
    sentence: { zh: '句型造句', en: 'Sentences', desc: '句型造句：排好单词，读出完整句子' },
    stickers: { zh: '贴纸收集屋', en: 'Stickers', desc: '贴纸收集屋：用星星换可爱贴纸' }
  };

  let initialized = false;
  let enabled = true;
  let lastSpoken = { text: '', at: 0 };
  let appliedTier = '';

  // ---------- 开关持久化（sunny_voice_nav_v1） ----------
  function readEnabled() {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null;
      if (raw === null) return true;
      if (raw === '0' || raw === 'false') return false;
      if (raw === '1' || raw === 'true') return true;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && 'enabled' in parsed) return !!parsed.enabled;
    } catch (_) { /* 解析失败按默认开启 */ }
    return true;
  }

  function writeEnabled(value) {
    enabled = !!value;
    try {
      if (window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ enabled: enabled, updatedAt: new Date().toISOString() }));
      }
    } catch (_) { /* 隐私模式静默降级 */ }
    syncToggleUi();
    return enabled;
  }

  function setEnabled(value) {
    return writeEnabled(value);
  }

  function isEnabled() {
    return enabled;
  }

  // ---------- 年龄档 ----------
  function getTier() {
    try {
      if (window.SunnyAgeTier && typeof window.SunnyAgeTier.get === 'function') {
        const key = window.SunnyAgeTier.get();
        if (key) return key;
      }
    } catch (_) { /* fall through */ }
    try {
      return window.localStorage.getItem('sunny_kids_age_level') || 'starter';
    } catch (_) {
      return 'starter';
    }
  }

  function applyTier() {
    const tabs = document.querySelector('.tabs');
    const tier = getTier();
    if (tabs) {
      tabs.classList.toggle('sunny-nav-seed', tier === 'seed');
      tabs.setAttribute('data-sunny-tier', tier);
    }
    document.body.classList.toggle('sunny-tier-seed', tier === 'seed');
    appliedTier = tier;
  }

  function watchTier() {
    document.addEventListener('click', (event) => {
      const target = event.target;
      if (target && target.closest && target.closest('.age-btn')) setTimeout(applyTier, 0);
    }, true);

    const ageToggle = document.querySelector('.age-toggle');
    if (ageToggle && typeof MutationObserver !== 'undefined') {
      new MutationObserver(() => {
        if (getTier() !== appliedTier) applyTier();
      }).observe(ageToggle, { subtree: true, attributes: true, attributeFilter: ['class'] });
    }

    patchAgeTierApi();
    window.addEventListener('storage', (event) => {
      if (event && event.key === 'sunny_kids_age_level') applyTier();
      if (event && event.key === STORAGE_KEY) {
        enabled = readEnabled();
        syncToggleUi();
      }
    });
  }

  function patchAgeTierApi() {
    const api = window.SunnyAgeTier;
    if (!api || typeof api.set !== 'function' || api.__sunnyVoiceNavPatched) return;
    const original = api.set;
    api.set = function () {
      const result = original.apply(this, arguments);
      setTimeout(applyTier, 0);
      return result;
    };
    api.__sunnyVoiceNavPatched = true;
  }

  // ---------- 朗读 ----------
  function infoFor(btn) {
    const key = btn && btn.dataset ? btn.dataset.tab : '';
    if (key && TAB_INFO[key]) return TAB_INFO[key];
    const text = btn ? String(btn.textContent || '').replace(/\s+/g, ' ').trim() : '';
    return { zh: text, en: '', desc: text };
  }

  function labelFor(info) {
    return info.en ? `${info.zh}, ${info.en}` : info.zh;
  }

  function say(text, options) {
    if (!enabled) return false;
    const opts = options || {};
    const msg = String(text || '').trim();
    if (!msg) return false;
    const now = Date.now();
    if (!opts.full && msg === lastSpoken.text && now - lastSpoken.at < 700) return false;
    lastSpoken = { text: msg, at: now };
    try {
      if (typeof window.speak === 'function') {
        const result = window.speak(msg);
        if (result && typeof result.catch === 'function') result.catch(() => {});
        return true;
      }
    } catch (_) { /* 静默降级 */ }
    return false;
  }

  // ---------- 视觉反馈：图标轻轻弹一下 ----------
  function bounce(btn, soft) {
    if (!btn) return;
    const icon = btn.querySelector('.tab-emoji') || btn;
    icon.classList.remove('voice-nav-bounce', 'voice-nav-bounce-soft');
    // 强制重排，让同一动画可以连续触发
    void icon.offsetWidth;
    icon.classList.add(soft ? 'voice-nav-bounce-soft' : 'voice-nav-bounce');
    setTimeout(() => icon.classList.remove('voice-nav-bounce', 'voice-nav-bounce-soft'), 720);
  }

  // ---------- 长按 500ms 朗读完整说明 ----------
  function bindLongPress(btn, info) {
    let timer = null;
    const clear = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    };
    const start = () => {
      clear();
      timer = setTimeout(() => {
        timer = null;
        btn.__sunnyLongPress = true;
        bounce(btn);
        say(info.desc, { full: true });
      }, LONG_PRESS_MS);
    };

    const hasPointer = typeof window.PointerEvent === 'function';
    if (hasPointer) {
      btn.addEventListener('pointerdown', start);
      btn.addEventListener('pointerup', clear);
      btn.addEventListener('pointerleave', clear);
      btn.addEventListener('pointercancel', clear);
    } else {
      btn.addEventListener('mousedown', start);
      btn.addEventListener('mouseup', clear);
      btn.addEventListener('mouseleave', clear);
      btn.addEventListener('touchstart', start, { passive: true });
      btn.addEventListener('touchend', clear);
      btn.addEventListener('touchcancel', clear);
    }
  }

  function bindTab(btn) {
    if (!btn || btn.__sunnyVoiceNavBound) return;
    btn.__sunnyVoiceNavBound = true;
    const info = infoFor(btn);
    btn.classList.add('voice-nav-tab');
    if (!btn.getAttribute('aria-label')) btn.setAttribute('aria-label', labelFor(info));
    if (info.en) btn.setAttribute('title', `${info.zh} · ${info.en}`);

    btn.addEventListener('click', () => {
      bounce(btn);
      say(labelFor(info));
    });

    btn.addEventListener('focusin', () => {
      let keyboard = true;
      try {
        keyboard = btn.matches(':focus-visible');
      } catch (_) { /* 老浏览器不支持时按键盘处理 */ }
      if (!keyboard) return;
      bounce(btn, true);
      say(labelFor(info));
    });

    bindLongPress(btn, info);
  }

  function bindTabs() {
    document.querySelectorAll('.tab-btn').forEach(bindTab);
  }

  // 长按后松手会触发 click，这里拦掉，避免听说明时误切页面。
  function watchLongPressClick() {
    document.addEventListener('click', (event) => {
      const target = event.target;
      const btn = target && target.closest ? target.closest('.tab-btn') : null;
      if (!btn || !btn.__sunnyLongPress) return;
      btn.__sunnyLongPress = false;
      event.preventDefault();
      event.stopPropagation();
      if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
    }, true);
  }

  // ---------- 家长中心里的开关 ----------
  function syncToggleUi() {
    document.querySelectorAll('#sunnyVoiceNavToggle').forEach((input) => {
      input.checked = enabled;
    });
  }

  function ensureParentToggle() {
    const view = document.getElementById('spView');
    if (!view) return;
    const existing = view.querySelector('#sunnyVoiceNavToggle');
    if (existing) {
      existing.checked = enabled;
      return;
    }
    let target = null;
    view.querySelectorAll('.sp-section').forEach((section) => {
      const heading = section.querySelector('h3');
      if (heading && heading.textContent.indexOf('学习偏好') >= 0) target = section;
    });
    if (!target) return;
    const row = document.createElement('label');
    row.className = 'sp-switch-row sunny-voice-nav-row';
    row.innerHTML =
      '<span class="sp-switch-text">' +
      '<strong>导航语音朗读</strong>' +
      '<small>点按导航图标会读出中英文名称，长按可听完整说明</small>' +
      '</span>' +
      `<input type="checkbox" id="sunnyVoiceNavToggle"${enabled ? ' checked' : ''} />` +
      '<span class="sp-switch" aria-hidden="true"></span>';
    target.appendChild(row);
  }

  function onDocumentChange(event) {
    const input = event.target;
    if (!input || input.id !== 'sunnyVoiceNavToggle') return;
    writeEnabled(!!input.checked);
    if (input.checked) say('导航语音已打开！点图标就会读名字啦！', { full: true });
  }

  function watchParentCenter() {
    const hook = () => {
      const view = document.getElementById('spView');
      if (!view) return false;
      if (!view.__sunnyVoiceNavWatched && typeof MutationObserver !== 'undefined') {
        view.__sunnyVoiceNavWatched = true;
        new MutationObserver(() => ensureParentToggle()).observe(view, { childList: true, subtree: true });
      }
      ensureParentToggle();
      return true;
    };

    document.addEventListener('click', (event) => {
      const target = event.target;
      if (target && target.closest && target.closest('#sunnyParentEntryBtn')) setTimeout(hook, 60);
    }, true);
    setTimeout(hook, 0);
  }

  // ---------- 初始化 ----------
  function init() {
    if (initialized) return;
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', init, { once: true });
      return;
    }
    initialized = true;
    enabled = readEnabled();
    bindTabs();
    applyTier();
    watchTier();
    watchLongPressClick();
    watchParentCenter();
    document.addEventListener('change', onDocumentChange);
  }

  function refresh() {
    if (!initialized) {
      init();
      return;
    }
    bindTabs();
    applyTier();
    patchAgeTierApi();
    ensureParentToggle();
  }

  window.SunnyVoiceNav = {
    STORAGE_KEY,
    TAB_INFO,
    init,
    refresh,
    isEnabled,
    setEnabled,
    toggle: () => setEnabled(!enabled),
    speakTab: (key, full) => {
      const info = TAB_INFO[key];
      if (!info) return false;
      return say(full ? info.desc : labelFor(info), { full: !!full });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
