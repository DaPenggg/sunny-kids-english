// Sunny Kids 英语乐园 - 生活场景（Life scenes）
// 与主题分类并存的新入口：按「起床 / 吃饭 / 公园 / 睡前 / 洗澡刷牙 / 超市」组织单词，
// 帮助 3–6 岁孩子做情境迁移。单词全部取自 app.js 的 CATEGORIES，按当前年龄档过滤。
// 进度保存在 sunny_life_scenes_v1；独立模块，对外暴露 window.SunnyLifeScenes。
// 数据在 data-life-scenes.js（window.SunnyLifeScenesData）。
(function () {
  'use strict';

  const STORAGE_KEY = 'sunny_life_scenes_v1';
  const TIER_MAX_LEVEL = { seed: 1, starter: 2, explorer: 3 };

  let committedStore = null;
  let resolvedScenes = null;
  let initialized = false;
  let activeSceneId = null;
  let lastFocusedCard = null;

  // ---------- 基础工具 ----------
  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeWord(word) {
    return String(word == null ? '' : word).trim().replace(/\s+/g, ' ');
  }

  function wordKey(word) {
    return normalizeWord(word).toLowerCase();
  }

  function getScenesData() {
    const data = window.SunnyLifeScenesData;
    return data && Array.isArray(data.scenes) ? data.scenes : [];
  }

  function getCategories() {
    try {
      if (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES)) return CATEGORIES;
    } catch (_) { /* app.js 未加载 */ }
    if (Array.isArray(window.CATEGORIES)) return window.CATEGORIES;
    return [];
  }

  // 与 app.js 一致：未标注 level 的内容按 L2 处理。
  function itemLevel(item) {
    const value = Number(item && item.level);
    return Number.isFinite(value) && value >= 1 ? value : 2;
  }

  // ---------- 年龄档（复用 app.js 的 level 过滤机制） ----------
  function getTierKey() {
    if (window.SunnyAgeTier && typeof window.SunnyAgeTier.get === 'function') {
      try {
        const key = window.SunnyAgeTier.get();
        if (key) return key;
      } catch (_) { /* fall through */ }
    }
    try {
      return window.localStorage.getItem('sunny_kids_age_level') || 'starter';
    } catch (_) {
      return 'starter';
    }
  }

  function getMaxLevel() {
    if (window.SunnyAgeTier && typeof window.SunnyAgeTier.profile === 'function') {
      try {
        const profile = window.SunnyAgeTier.profile();
        const max = Number(profile && profile.maxLevel);
        if (max >= 1) return max;
      } catch (_) { /* fall through */ }
    }
    return TIER_MAX_LEVEL[getTierKey()] || 2;
  }

  // 优先调用 app.js 的 contentAllowed（同一套分级口径），拿不到时按档位上限兜底。
  function isAllowed(level) {
    if (typeof window.contentAllowed === 'function') {
      try {
        return window.contentAllowed(level);
      } catch (_) { /* fall through */ }
    }
    return itemLevel({ level }) <= getMaxLevel();
  }

  // ---------- 场景词解析（校验 CATEGORIES，缺失的词跳过） ----------
  function buildWordIndex() {
    const index = {};
    getCategories().forEach((cat) => {
      (Array.isArray(cat.items) ? cat.items : []).forEach((item) => {
        if (!item || !item.word) return;
        const key = wordKey(item.word);
        if (!key) return;
        const normalized = Object.assign({}, item, { level: itemLevel(item), catId: cat.id });
        // 同名词（如 Orange 既是水果又是颜色）保留 level 更低的一份，对幼儿更友好。
        if (!index[key] || normalized.level < index[key].level) index[key] = normalized;
      });
    });
    return index;
  }

  function resolveSceneList(rawScenes, index) {
    return (Array.isArray(rawScenes) ? rawScenes : []).map((scene) => {
      const seen = {};
      const words = [];
      (Array.isArray(scene.words) ? scene.words : []).forEach((raw) => {
        const key = wordKey(raw);
        if (!key || seen[key]) return;
        const item = index[key];
        if (!item) {
          console.warn(
            `[SunnyLifeScenes] 场景「${scene.nameZh || scene.id}」里的词「${raw}」不在 CATEGORIES 中，已跳过。`
          );
          return;
        }
        seen[key] = true;
        words.push(item);
      });
      return Object.assign({}, scene, { words });
    });
  }

  function resolveScenes() {
    if (resolvedScenes) return resolvedScenes;
    const resolved = resolveSceneList(getScenesData(), buildWordIndex());
    // 数据脚本尚未加载时不要缓存空结果。
    if (resolved.length) resolvedScenes = resolved;
    return resolved;
  }

  // 供测试 / 后台校验任意场景配置，不影响已缓存的正式数据。
  function validateScenes(rawScenes) {
    return resolveSceneList(rawScenes, buildWordIndex());
  }

  function getVisibleWords(scene) {
    return (scene && Array.isArray(scene.words) ? scene.words : []).filter((item) => isAllowed(item.level));
  }

  function getVisibleScenes() {
    return resolveScenes()
      .map((scene) => Object.assign({}, scene, { visibleWords: getVisibleWords(scene) }))
      .filter((scene) => scene.visibleWords.length > 0);
  }

  // ---------- 进度存储 sunny_life_scenes_v1 ----------
  // 结构：{ version: 1, scenes: { morning: ['wake up', 'sun'], ... } }
  function emptyStore() {
    return { version: 1, scenes: {} };
  }

  function loadStore() {
    if (committedStore) return committedStore;
    committedStore = emptyStore();
    try {
      const raw = window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null;
      const parsed = raw ? JSON.parse(raw) : null;
      const scenes = parsed && parsed.scenes && typeof parsed.scenes === 'object'
        ? parsed.scenes
        : (parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {});
      Object.keys(scenes).forEach((id) => {
        const list = scenes[id];
        if (!Array.isArray(list)) return;
        committedStore.scenes[id] = list.map(wordKey).filter(Boolean);
      });
    } catch (_) {
      committedStore = emptyStore();
    }
    return committedStore;
  }

  function saveStore() {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(committedStore));
      }
    } catch (_) { /* 隐私模式或空间不足时静默降级 */ }
    if (window.SunnyFamily && typeof window.SunnyFamily.scheduleAutoPush === 'function') {
      try { window.SunnyFamily.scheduleAutoPush(); } catch (_) { /* ignore */ }
    }
  }

  function seenSet(sceneId) {
    const store = loadStore();
    const list = Array.isArray(store.scenes[sceneId]) ? store.scenes[sceneId] : [];
    return new Set(list);
  }

  function markSeen(sceneId, word) {
    const key = wordKey(word);
    if (!sceneId || !key) return false;
    const store = loadStore();
    if (!Array.isArray(store.scenes[sceneId])) store.scenes[sceneId] = [];
    if (store.scenes[sceneId].indexOf(key) !== -1) return false;
    store.scenes[sceneId].push(key);
    saveStore();
    return true;
  }

  function getProgress(sceneId) {
    const scene = resolveScenes().find((item) => item.id === sceneId);
    if (!scene) return { seen: 0, total: 0, pct: 0 };
    const visible = getVisibleWords(scene);
    const set = seenSet(sceneId);
    const seen = visible.filter((item) => set.has(wordKey(item.word))).length;
    const total = visible.length;
    return { seen, total, pct: total ? Math.round((seen / total) * 100) : 0 };
  }

  // ---------- 声音 ----------
  function popSound() {
    if (typeof window.sfxPop === 'function') {
      try { window.sfxPop(); } catch (_) { /* ignore */ }
    }
  }

  function speakText(text) {
    const clean = String(text || '').trim();
    if (!clean) return;
    if (typeof window.speak === 'function') {
      try { window.speak(clean); return; } catch (_) { /* fall through */ }
    }
    if ('speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function') {
      try {
        const utter = new window.SpeechSynthesisUtterance(clean);
        utter.lang = 'en-US';
        window.speechSynthesis.speak(utter);
      } catch (_) { /* ignore */ }
    }
  }

  // ---------- 主题单词页顶部的生活场景卡片区 ----------
  function ensureStrip() {
    let mount = document.getElementById('lifeScenesMount');
    if (mount) return mount;
    const wordsPanel = document.getElementById('tab-words');
    if (!wordsPanel) return null;
    mount = document.createElement('div');
    mount.id = 'lifeScenesMount';
    mount.className = 'life-scenes-mount';
    wordsPanel.insertBefore(mount, wordsPanel.firstChild);
    return mount;
  }

  function renderStrip() {
    const mount = ensureStrip();
    if (!mount) return;
    const scenes = getVisibleScenes();
    if (!scenes.length) {
      mount.innerHTML = '';
      return;
    }

    mount.innerHTML = `
      <div class="life-scenes-head">
        <h3 class="life-scenes-title">🏠 生活场景 · Life scenes</h3>
        <span class="life-scenes-sub zh-hint">把单词放进生活里，点一点进入场景</span>
      </div>
      <div class="life-scenes-row" role="list"></div>
    `;

    const row = mount.querySelector('.life-scenes-row');
    scenes.forEach((scene) => {
      const progress = getProgress(scene.id);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'life-scene-card';
      card.dataset.scene = scene.id;
      card.setAttribute('role', 'listitem');
      card.setAttribute('aria-label', `${scene.name} ${scene.nameZh}，已认识 ${progress.seen}/${progress.total}`);
      card.style.setProperty('--scene-bg', scene.bg || 'linear-gradient(160deg,#ffe6a7,#ffb347)');
      card.innerHTML = `
        <span class="life-scene-card-emoji" aria-hidden="true">${escapeHtml(scene.emoji || '🏠')}</span>
        <span class="life-scene-card-name">${escapeHtml(scene.name)}</span>
        <span class="life-scene-card-zh zh-hint">${escapeHtml(scene.nameZh)}</span>
        <span class="life-scene-card-progress">已认识 ${progress.seen}/${progress.total}</span>
      `;
      card.addEventListener('click', () => {
        popSound();
        open(scene.id, card);
      });
      row.appendChild(card);
    });
  }

  function updateStripProgress(sceneId) {
    const progress = getProgress(sceneId);
    document.querySelectorAll('.life-scene-card').forEach((card) => {
      if (card.dataset.scene !== sceneId) return;
      const pill = card.querySelector('.life-scene-card-progress');
      if (pill) pill.textContent = `已认识 ${progress.seen}/${progress.total}`;
      const name = card.querySelector('.life-scene-card-name');
      const zh = card.querySelector('.life-scene-card-zh');
      card.setAttribute(
        'aria-label',
        `${name ? name.textContent : ''} ${zh ? zh.textContent : ''}，已认识 ${progress.seen}/${progress.total}`
      );
    });
  }

  // ---------- 场景页 ----------
  function ensurePage() {
    let page = document.getElementById('lifeScenePage');
    if (page) return page;

    page = document.createElement('section');
    page.id = 'lifeScenePage';
    page.className = 'life-scene-page hidden';
    page.setAttribute('role', 'dialog');
    page.setAttribute('aria-modal', 'true');
    page.setAttribute('aria-labelledby', 'lifeSceneTitle');
    page.innerHTML = `
      <div class="life-scene-page-inner">
        <div class="life-scene-hero" id="lifeSceneHero">
          <div class="life-scene-hero-deco" id="lifeSceneHeroDeco" aria-hidden="true"></div>
          <div class="life-scene-hero-top">
            <button type="button" class="life-scene-back" data-life-back>← 返回 Back</button>
            <button type="button" class="life-scene-say-btn" data-life-say aria-label="朗读场景短句">🔊</button>
          </div>
          <div class="life-scene-hero-main" id="lifeSceneHeroEmoji" aria-hidden="true"></div>
          <h2 id="lifeSceneTitle" class="life-scene-title"></h2>
          <p id="lifeSceneDesc" class="life-scene-desc"></p>
          <p id="lifeSceneDescZh" class="life-scene-desc zh-hint"></p>
          <button type="button" class="life-scene-line" data-life-say>
            <span id="lifeSceneLineEn" class="life-scene-line-en"></span>
            <span id="lifeSceneLineZh" class="life-scene-line-zh zh-hint"></span>
            <span class="life-scene-line-tag">🔊 点我朗读</span>
          </button>
          <div class="life-scene-progress">
            <span id="lifeSceneProgressText" class="life-scene-progress-text">已认识 0/0</span>
            <div class="life-scene-progress-track" aria-hidden="true">
              <div id="lifeSceneProgressFill" class="life-scene-progress-fill"></div>
            </div>
          </div>
        </div>
        <div id="lifeSceneWords" class="words-grid life-scene-words"></div>
      </div>
    `;
    document.body.appendChild(page);

    page.querySelector('[data-life-back]').addEventListener('click', () => close());
    page.querySelectorAll('[data-life-say]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const scene = activeScene();
        if (!scene) return;
        popSound();
        speakText(scene.line && scene.line.en);
      });
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && activeSceneId) close();
    });
    return page;
  }

  function activeScene() {
    if (!activeSceneId) return null;
    return getVisibleScenes().find((scene) => scene.id === activeSceneId) || null;
  }

  function heroDeco(scene) {
    const emojis = (scene.visibleWords || [])
      .map((item) => item.emoji)
      .filter(Boolean)
      .slice(0, 5);
    return emojis
      .map((emoji, index) => `<span class="life-scene-deco life-scene-deco-${index + 1}">${escapeHtml(emoji)}</span>`)
      .join('');
  }

  function renderSceneWords(scene) {
    const grid = document.getElementById('lifeSceneWords');
    if (!grid) return;
    grid.innerHTML = '';
    const set = seenSet(scene.id);

    scene.visibleWords.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'word-card life-scene-word';
      if (set.has(wordKey(item.word))) btn.classList.add('seen');
      const visual = item.colorHex
        ? `<span class="color-blob" style="background:${escapeHtml(item.colorHex)}"></span>`
        : `<span class="word-visual">${escapeHtml(item.emoji || '🔊')}</span>`;
      btn.innerHTML = `
        ${visual}
        <span class="word-en">${escapeHtml(item.word)}</span>
        <span class="word-zh zh-hint">${escapeHtml(item.zh || '')}</span>
        <span class="speak-tag">🔊 点我发音</span>
        <span class="life-scene-word-check" aria-hidden="true">✓</span>
      `;
      btn.addEventListener('click', () => onWordClick(scene, item, btn));
      grid.appendChild(btn);
    });
  }

  function onWordClick(scene, item, btn) {
    btn.classList.remove('bounce');
    void btn.offsetWidth;
    btn.classList.add('bounce');
    popSound();
    speakText(item.word);
    if (markSeen(scene.id, item.word)) {
      btn.classList.add('seen');
      updateSceneProgress(scene.id);
      updateStripProgress(scene.id);
    }
  }

  function updateSceneProgress(sceneId) {
    const progress = getProgress(sceneId);
    const text = document.getElementById('lifeSceneProgressText');
    if (text) text.textContent = `已认识 ${progress.seen}/${progress.total}`;
    const fill = document.getElementById('lifeSceneProgressFill');
    if (fill) fill.style.width = `${progress.pct}%`;
  }

  function open(sceneId, sourceCard) {
    const scene = getVisibleScenes().find((item) => item.id === sceneId);
    if (!scene) return false;
    const page = ensurePage();
    activeSceneId = sceneId;
    lastFocusedCard = sourceCard || null;

    const hero = document.getElementById('lifeSceneHero');
    if (hero) {
      hero.style.background = scene.bg || '';
      hero.dataset.scene = scene.id;
    }
    const heroEmoji = document.getElementById('lifeSceneHeroEmoji');
    if (heroEmoji) heroEmoji.textContent = scene.emoji || '🏠';
    const deco = document.getElementById('lifeSceneHeroDeco');
    if (deco) deco.innerHTML = heroDeco(scene);

    const title = document.getElementById('lifeSceneTitle');
    if (title) {
      title.innerHTML = `${escapeHtml(scene.name)} <span class="life-scene-title-zh zh-hint">${escapeHtml(scene.nameZh)}</span>`;
    }
    const desc = document.getElementById('lifeSceneDesc');
    if (desc) desc.textContent = scene.desc || '';
    const descZh = document.getElementById('lifeSceneDescZh');
    if (descZh) descZh.textContent = scene.descZh || '';
    const lineEn = document.getElementById('lifeSceneLineEn');
    if (lineEn) lineEn.textContent = scene.line && scene.line.en ? scene.line.en : '';
    const lineZh = document.getElementById('lifeSceneLineZh');
    if (lineZh) lineZh.textContent = scene.line && scene.line.zh ? scene.line.zh : '';

    renderSceneWords(scene);
    updateSceneProgress(scene.id);

    page.classList.remove('hidden');
    document.body.classList.add('life-scene-open');
    const back = page.querySelector('[data-life-back]');
    if (back && typeof back.focus === 'function') {
      try { back.focus({ preventScroll: true }); } catch (_) { back.focus(); }
    }
    return true;
  }

  function close() {
    const page = document.getElementById('lifeScenePage');
    if (page) page.classList.add('hidden');
    document.body.classList.remove('life-scene-open');
    const source = lastFocusedCard;
    activeSceneId = null;
    lastFocusedCard = null;
    if (source && typeof source.focus === 'function') {
      try { source.focus({ preventScroll: true }); } catch (_) { source.focus(); }
    }
  }

  // 年龄档切换后同时刷新卡片区和已打开的场景页。
  function refresh() {
    renderStrip();
    if (!activeSceneId) return;
    if (getVisibleScenes().some((scene) => scene.id === activeSceneId)) {
      open(activeSceneId, lastFocusedCard);
    } else {
      close();
    }
  }

  // ---------- 初始化 ----------
  function init() {
    if (initialized || typeof document === 'undefined') return;
    initialized = true;
    loadStore();
    renderStrip();

    // 今日计划页的年龄按钮。
    document.addEventListener('click', (event) => {
      const target = event.target;
      if (!target || !target.closest) return;
      if (target.closest('.age-btn')) setTimeout(refresh, 0);
      if (target.closest('.tab-btn') && activeSceneId) close();
    }, false);

    // 家长中心通过 SunnyAgeTier.set 切档时也刷新。
    if (window.SunnyAgeTier && typeof window.SunnyAgeTier.set === 'function' && !window.__sunnyLifeScenesAgePatched) {
      const originalSet = window.SunnyAgeTier.set;
      window.__sunnyLifeScenesAgePatched = true;
      window.SunnyAgeTier.set = function (key) {
        const result = originalSet.call(window.SunnyAgeTier, key);
        refresh();
        return result;
      };
    }
  }

  // ---------- 对外接口 ----------
  window.SunnyLifeScenes = {
    STORAGE_KEY,
    init,
    refresh,
    renderStrip,
    open,
    close,
    getScenes: resolveScenes,
    getVisibleScenes,
    getVisibleWords,
    getProgress,
    validateScenes,
    getTierKey,
    getMaxLevel,
    isAllowed,
    markSeen
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
