/* P0-PHONICS START */
// Sunny Kids 英语乐园 - P0 自然拼读线（字母音 → 拼读 blending → CVC 词族）
// 独立模块：对外暴露 window.SunnyPhonics。
// 不改 app.js 的渲染逻辑：只在「主题单词」页注入入口卡片，并创建一个独立 overlay 面板。
// 发音复用 app.js 的全局 speak()；进度保存在 sunny_phonics_v1。
// 年龄分层：seed 不显示入口；starter 只开放字母音卡；explorer 开放全部。
(function () {
  'use strict';

  const STORAGE_KEY = 'sunny_phonics_v1';
  const MODE_LETTERS = 'letters';
  const MODE_BLEND = 'blend';
  const MODE_FAMILY = 'family';
  const ALL_MODES = [MODE_LETTERS, MODE_BLEND, MODE_FAMILY];

  const state = {
    initialized: false,
    open: false,
    mode: MODE_LETTERS,
    blendIndex: 0,
    blendTapped: [],
    blendStarred: false,
    family: '-at',
    progress: null
  };

  // ---------- 基础工具 ----------
  function $(id) {
    return document.getElementById(id);
  }

  function getData() {
    const raw = window.SUNNY_PHONICS_DATA || {};
    return {
      letters: Array.isArray(raw.LETTER_SOUNDS) ? raw.LETTER_SOUNDS : [],
      words: Array.isArray(raw.CVC_WORDS) ? raw.CVC_WORDS : []
    };
  }

  function findLetter(letter) {
    return getData().letters.find((item) => item.letter === letter) || null;
  }

  function findWord(word) {
    return getData().words.find((item) => item.word === word) || null;
  }

  function getTierKey() {
    if (window.SunnyAgeTier && typeof window.SunnyAgeTier.get === 'function') {
      try {
        const key = window.SunnyAgeTier.get();
        if (key) return key;
      } catch (_) { /* fall through */ }
    }
    try {
      return window.localStorage ? window.localStorage.getItem('sunny_kids_age_level') || 'starter' : 'starter';
    } catch (_) {
      return 'starter';
    }
  }

  function isSeed() {
    return getTierKey() === 'seed';
  }

  function isExplorer() {
    return getTierKey() === 'explorer';
  }

  function allowedModes() {
    return isExplorer() ? ALL_MODES.slice() : [MODE_LETTERS];
  }

  function popSound() {
    try {
      if (typeof sfxPop === 'function') sfxPop();
    } catch (_) { /* 音频不可用时静默 */ }
  }

  function correctSound() {
    try {
      if (typeof sfxCorrect === 'function') sfxCorrect();
    } catch (_) { /* 音频不可用时静默 */ }
  }

  // 复用 app.js 的全局 speak()；测试或降级环境里没有它时直接回调。
  function speakText(text, onEnd) {
    const clean = String(text || '').trim();
    if (!clean) {
      if (onEnd) onEnd();
      return false;
    }
    try {
      if (typeof speak === 'function') {
        speak(clean, onEnd);
        return true;
      }
    } catch (_) { /* 降级为静默 */ }
    if (onEnd) onEnd();
    return false;
  }

  // ---------- 进度（sunny_phonics_v1） ----------
  function defaultProgress() {
    return { v: 1, stars: 0, letters: {}, words: {}, updatedAt: 0 };
  }

  function loadProgress() {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null;
      if (!raw) return defaultProgress();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return defaultProgress();
      return {
        v: 1,
        stars: Math.max(0, Math.floor(Number(parsed.stars) || 0)),
        letters: parsed.letters && typeof parsed.letters === 'object' ? parsed.letters : {},
        words: parsed.words && typeof parsed.words === 'object' ? parsed.words : {},
        updatedAt: Number(parsed.updatedAt) || 0
      };
    } catch (_) {
      return defaultProgress();
    }
  }

  function saveProgress() {
    if (!state.progress) state.progress = defaultProgress();
    state.progress.updatedAt = Date.now();
    try {
      if (window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
      }
    } catch (_) { /* 隐私模式静默降级 */ }
    updateStarPill();
  }

  function letterCount(letter) {
    const n = Number(state.progress && state.progress.letters[letter]);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  }

  function wordStats(word) {
    const entry = state.progress && state.progress.words[word];
    if (!entry || typeof entry !== 'object') return { plays: 0, stars: 0 };
    return {
      plays: Math.max(0, Math.floor(Number(entry.plays) || 0)),
      stars: Math.max(0, Math.floor(Number(entry.stars) || 0))
    };
  }

  function recordLetter(letter) {
    if (!state.progress) state.progress = defaultProgress();
    state.progress.letters[letter] = letterCount(letter) + 1;
    saveProgress();
  }

  function recordWord(word, withStar) {
    if (!state.progress) state.progress = defaultProgress();
    const cur = wordStats(word);
    state.progress.words[word] = {
      plays: cur.plays + 1,
      stars: cur.stars + (withStar ? 1 : 0)
    };
    if (withStar) state.progress.stars += 1;
    saveProgress();
  }

  function countLabel(count) {
    return count > 0 ? `×${count}` : '';
  }

  function updateStarPill() {
    const pill = $('phonicsStarPill');
    if (pill) pill.textContent = `⭐ ${state.progress ? state.progress.stars : 0}`;
  }

  // ---------- 入口卡片 ----------
  function ensureEntry() {
    if ($('phonicsEntryCard')) return;
    const wordsSection = $('tab-words');
    if (!wordsSection) return;

    const card = document.createElement('button');
    card.id = 'phonicsEntryCard';
    card.type = 'button';
    card.className = 'ph-entry-card hidden';
    card.innerHTML = `
      <span class="ph-entry-icon" aria-hidden="true">🔤</span>
      <span class="ph-entry-text">
        <span class="ph-entry-title">自然拼读 · Phonics</span>
        <span class="ph-entry-sub">从字母音开始，学会拼读小单词</span>
      </span>
      <span class="ph-entry-go" aria-hidden="true">去玩 →</span>
    `;
    card.addEventListener('click', () => {
      popSound();
      openOverlay();
    });

    const header = wordsSection.querySelector('.panel-header');
    if (header && header.nextSibling) {
      wordsSection.insertBefore(card, header.nextSibling);
    } else {
      wordsSection.insertBefore(card, wordsSection.firstChild);
    }
  }

  function renderEntry() {
    ensureEntry();
    const card = $('phonicsEntryCard');
    if (!card) return;
    card.classList.toggle('hidden', isSeed());

    const sub = card.querySelector('.ph-entry-sub');
    if (sub) {
      sub.textContent = isExplorer()
        ? '字母音 · 拼一拼 · 词族，全部开放'
        : '先从 26 个字母音开始';
    }
    const go = card.querySelector('.ph-entry-go');
    if (go) go.textContent = isExplorer() ? '三合一 →' : '去听字母音 →';
  }

  // ---------- Overlay 面板 ----------
  function ensureOverlay() {
    if ($('phonicsOverlay')) return;

    const overlay = document.createElement('div');
    overlay.id = 'phonicsOverlay';
    overlay.className = 'ph-overlay hidden';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'phonicsPanelTitle');
    overlay.innerHTML = `
      <div class="ph-sheet">
        <div class="ph-head">
          <button id="phonicsBackBtn" class="ph-back-btn" type="button">⬅️ 返回</button>
          <h3 id="phonicsPanelTitle" class="ph-title">🔤 自然拼读 · Phonics</h3>
          <span id="phonicsStarPill" class="ph-star-pill" aria-live="polite">⭐ 0</span>
        </div>
        <div class="ph-mode-bar" role="tablist" aria-label="拼读玩法">
          <button class="ph-mode-btn" data-ph-mode="${MODE_LETTERS}" type="button" role="tab">🔤 字母音</button>
          <button class="ph-mode-btn" data-ph-mode="${MODE_BLEND}" type="button" role="tab">🧩 拼一拼</button>
          <button class="ph-mode-btn" data-ph-mode="${MODE_FAMILY}" type="button" role="tab">🏠 词族</button>
        </div>
        <div id="phonicsBody" class="ph-body"></div>
      </div>
    `;
    document.body.appendChild(overlay);

    overlay.addEventListener('click', onOverlayClick);
    const back = $('phonicsBackBtn');
    if (back) back.addEventListener('click', closeOverlay);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && state.open) closeOverlay();
    });
  }

  function openOverlay(mode) {
    if (!state.initialized) init();
    if (isSeed()) return;
    ensureOverlay();
    const overlay = $('phonicsOverlay');
    if (!overlay) return;
    state.open = true;
    overlay.classList.remove('hidden');
    document.body.classList.add('ph-overlay-open');
    setMode(mode || state.mode);
    updateStarPill();
    const back = $('phonicsBackBtn');
    if (back && typeof back.focus === 'function') back.focus();
  }

  function closeOverlay() {
    state.open = false;
    const overlay = $('phonicsOverlay');
    if (overlay) overlay.classList.add('hidden');
    document.body.classList.remove('ph-overlay-open');
    const entry = $('phonicsEntryCard');
    if (entry && !entry.classList.contains('hidden') && typeof entry.focus === 'function') entry.focus();
  }

  function setMode(mode) {
    const allowed = allowedModes();
    state.mode = allowed.includes(mode) ? mode : MODE_LETTERS;
    document.querySelectorAll('.ph-mode-btn').forEach((btn) => {
      const isAllowed = allowed.includes(btn.dataset.phMode);
      btn.classList.toggle('hidden', !isAllowed);
      btn.classList.toggle('active', btn.dataset.phMode === state.mode);
      btn.setAttribute('aria-selected', btn.dataset.phMode === state.mode ? 'true' : 'false');
    });
    renderBody();
  }

  function renderBody() {
    if (state.mode === MODE_BLEND && isExplorer()) {
      renderBlend();
    } else if (state.mode === MODE_FAMILY && isExplorer()) {
      renderFamily();
    } else {
      renderLetters();
    }
  }

  function setBody(html) {
    const body = $('phonicsBody');
    if (body) body.innerHTML = html;
  }

  function onOverlayClick(event) {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;

    if (target === $('phonicsOverlay')) {
      closeOverlay();
      return;
    }

    const modeBtn = target.closest('.ph-mode-btn');
    if (modeBtn) {
      popSound();
      setMode(modeBtn.dataset.phMode);
      return;
    }

    const letterCard = target.closest('.ph-letter-card');
    if (letterCard) {
      onLetterTap(letterCard.dataset.letter, letterCard);
      return;
    }

    const block = target.closest('.ph-sound-block');
    if (block) {
      onBlockTap(Number(block.dataset.idx), block);
      return;
    }

    if (target.closest('#phBlendBtn')) {
      onBlend();
      return;
    }

    if (target.closest('#phNextWordBtn')) {
      popSound();
      nextWord();
      return;
    }

    const familyChip = target.closest('.ph-family-chip');
    if (familyChip) {
      popSound();
      state.family = familyChip.dataset.family;
      renderFamily();
      return;
    }

    const familyWord = target.closest('.ph-family-word');
    if (familyWord) {
      onFamilyWordTap(familyWord.dataset.word, familyWord);
    }
  }

  function playBounce(el, cls) {
    if (!el) return;
    const name = cls || 'ph-bounce';
    el.classList.remove(name);
    // 强制重排，保证连续点击也能重新播放动画。
    void el.offsetWidth;
    el.classList.add(name);
    window.setTimeout(() => el.classList.remove(name), 900);
  }

  // ---------- 字母音卡 ----------
  function renderLetters() {
    const data = getData();
    const total = data.letters.reduce((sum, item) => sum + letterCount(item.letter), 0);
    const note = isExplorer()
      ? '点一个字母，先听字母音，再听例词！'
      : '点一个字母，听字母音和例词。拼一拼和词族会在 5–6 岁解锁哦！';

    setBody(`
      <div class="ph-section-tip">
        <span>${note}</span>
        <span class="ph-progress-pill">已练 ${total} 次</span>
      </div>
      <div class="ph-letter-grid">
        ${data.letters
          .map(
            (item, index) => `
          <button class="ph-letter-card ph-tone-${index % 6}" type="button" data-letter="${item.letter}"
            aria-label="字母 ${item.letter}，发音 ${item.sound}，例词 ${item.word}">
            <span class="ph-letter-pair">${item.letter.toUpperCase()}${item.letter}</span>
            <span class="ph-letter-emoji" aria-hidden="true">${item.emoji}</span>
            <span class="ph-letter-word">${item.word}</span>
            <span class="ph-letter-zh zh-hint">${item.wordZh}</span>
            <span class="ph-letter-sound">${item.sound}</span>
            <span class="ph-letter-count">${countLabel(letterCount(item.letter))}</span>
          </button>`
          )
          .join('')}
      </div>
    `);
  }

  function onLetterTap(letter, cardEl) {
    const item = findLetter(letter);
    if (!item) return;
    popSound();
    playBounce(cardEl);
    recordLetter(letter);
    const countEl = cardEl.querySelector('.ph-letter-count');
    if (countEl) countEl.textContent = countLabel(letterCount(letter));
    speakText(`${item.letter.toUpperCase()} says ${item.say}, as in ${item.word}`);
  }

  // ---------- 拼读练习（blending） ----------
  function currentWord() {
    const words = getData().words;
    if (!words.length) return null;
    if (state.blendIndex >= words.length || state.blendIndex < 0) state.blendIndex = 0;
    return words[state.blendIndex];
  }

  function renderBlend() {
    const words = getData().words;
    const item = currentWord();
    if (!item) {
      setBody('<p class="ph-empty">拼读词库还没有准备好…</p>');
      return;
    }
    const letters = item.word.split('');
    const ready = state.blendTapped.length >= letters.length;
    const stats = wordStats(item.word);

    setBody(`
      <div class="ph-section-tip">
        <span>先点每个字母块听音，再点「拼起来」！</span>
        <span class="ph-progress-pill">第 ${state.blendIndex + 1} / ${words.length} 词</span>
      </div>
      <div class="ph-blend-card">
        <div class="ph-blend-visual">
          <span class="ph-blend-emoji" aria-hidden="true">${item.emoji}</span>
          <span class="ph-blend-word">${item.word}</span>
          <span class="ph-blend-zh zh-hint">${item.zh}</span>
          <span class="ph-blend-family">${item.family}</span>
        </div>
        <div class="ph-blend-blocks" role="group" aria-label="字母块">
          ${letters
            .map((ch, idx) => {
              const letterItem = findLetter(ch);
              return `
              <button class="ph-sound-block ${state.blendTapped.includes(idx) ? 'is-tapped' : ''}" type="button" data-idx="${idx}"
                aria-label="字母 ${ch}">
                <span class="ph-block-letter">${ch}</span>
                <span class="ph-block-say">${letterItem ? letterItem.sound : ''}</span>
              </button>`;
            })
            .join('<span class="ph-block-plus" aria-hidden="true">+</span>')}
        </div>
        <div class="ph-blend-actions">
          <button id="phBlendBtn" class="ph-big-btn ${ready ? '' : 'is-disabled'}" type="button" ${ready ? '' : 'disabled'}>🔗 拼起来</button>
          <button id="phNextWordBtn" class="ph-secondary-btn" type="button">下一个 ➡️</button>
        </div>
        <div id="phBlendFeedback" class="ph-feedback" aria-live="polite">
          ${stats.stars > 0 ? `这个词已经拿到 ⭐ ×${stats.stars}` : '拼对了就能拿到 ⭐ 哦'}
        </div>
      </div>
    `);
  }

  function onBlockTap(idx, el) {
    const item = currentWord();
    if (!item) return;
    const letters = item.word.split('');
    const ch = letters[idx];
    if (!ch) return;

    if (!state.blendTapped.includes(idx)) state.blendTapped.push(idx);
    el.classList.add('is-tapped');
    playBounce(el);
    popSound();

    const letterItem = findLetter(ch);
    if (letterItem) speakText(`${ch.toUpperCase()} says ${letterItem.say}`);
    else speakText(ch);

    const blendBtn = $('phBlendBtn');
    if (blendBtn && state.blendTapped.length >= letters.length) {
      blendBtn.disabled = false;
      blendBtn.classList.remove('is-disabled');
    }
  }

  function onBlend() {
    const item = currentWord();
    if (!item) return;
    const letters = item.word.split('');
    if (state.blendTapped.length < letters.length) return;

    const earnedStar = !state.blendStarred;
    state.blendStarred = true;
    recordWord(item.word, earnedStar);
    speakText(item.word);

    const feedback = $('phBlendFeedback');
    if (feedback) {
      feedback.innerHTML = earnedStar
        ? `⭐ 太棒了！${item.emoji} ${item.word}`
        : `${item.emoji} 再拼一次：${letters.join('-')} → ${item.word}`;
    }

    if (earnedStar) {
      correctSound();
      burstStars();
    }
  }

  function nextWord() {
    const words = getData().words;
    if (!words.length) return;
    state.blendIndex = (state.blendIndex + 1) % words.length;
    state.blendTapped = [];
    state.blendStarred = false;
    renderBlend();
  }

  function burstStars() {
    const overlay = $('phonicsOverlay');
    if (!overlay) return;
    const layer = document.createElement('div');
    layer.className = 'ph-star-burst';
    layer.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 7; i += 1) {
      const star = document.createElement('span');
      star.textContent = '⭐';
      star.style.left = `${15 + Math.random() * 70}%`;
      star.style.animationDelay = `${i * 0.07}s`;
      layer.appendChild(star);
    }
    overlay.appendChild(layer);
    window.setTimeout(() => layer.remove(), 1500);

    const pill = $('phonicsStarPill');
    if (pill) {
      pill.classList.remove('ph-star-pop');
      void pill.offsetWidth;
      pill.classList.add('ph-star-pop');
    }
  }

  // ---------- 词族分类 ----------
  function getFamilies() {
    const map = new Map();
    getData().words.forEach((item) => {
      const family = item.family || '-?';
      if (!map.has(family)) map.set(family, []);
      map.get(family).push(item);
    });
    return map;
  }

  function renderFamily() {
    const families = getFamilies();
    const keys = Array.from(families.keys());
    if (!keys.length) {
      setBody('<p class="ph-empty">词族库还没有准备好…</p>');
      return;
    }
    if (!families.has(state.family)) state.family = keys[0];
    const current = families.get(state.family) || [];

    setBody(`
      <div class="ph-section-tip">
        <span>结尾发音一样的词住在一起，成组记更快！</span>
        <span class="ph-progress-pill">${keys.length} 个词族</span>
      </div>
      <div class="ph-family-bar" role="group" aria-label="选择词族">
        ${keys
          .map(
            (family) =>
              `<button class="ph-family-chip ${family === state.family ? 'active' : ''}" type="button" data-family="${family}">${family}</button>`
          )
          .join('')}
      </div>
      <div class="ph-family-grid">
        ${current
          .map((item) => {
            const stats = wordStats(item.word);
            return `
            <button class="ph-family-word" type="button" data-word="${item.word}" aria-label="${item.word}，${item.zh}">
              <span class="ph-family-emoji" aria-hidden="true">${item.emoji}</span>
              <span class="ph-family-text">${item.word}</span>
              <span class="ph-family-zh zh-hint">${item.zh}</span>
              ${stats.stars > 0 ? `<span class="ph-family-star">⭐${stats.stars}</span>` : ''}
            </button>`;
          })
          .join('')}
      </div>
    `);
  }

  function onFamilyWordTap(word, el) {
    const item = findWord(word);
    if (!item) return;
    popSound();
    playBounce(el);
    recordWord(word, false);
    speakText(item.word);
  }

  // ---------- 年龄档联动 ----------
  function refreshForAge() {
    renderEntry();
    if (isSeed()) {
      closeOverlay();
      return;
    }
    if (state.open) setMode(state.mode);
  }

  function bindAgeWatchers() {
    document.addEventListener('click', (event) => {
      const target = event.target;
      if (!target || typeof target.closest !== 'function') return;
      if (
        target.closest('.age-btn') ||
        target.closest('.tab-btn') ||
        target.closest('#profileBtn') ||
        target.closest('#profileList')
      ) {
        window.setTimeout(refreshForAge, 0);
      }
    });

    // 家长中心通过 window.SunnyAgeTier.set() 切档时也同步刷新入口。
    if (window.SunnyAgeTier && typeof window.SunnyAgeTier.set === 'function' && !window.__sunnyPhonicsAgePatched) {
      const originalSet = window.SunnyAgeTier.set;
      window.SunnyAgeTier.set = function (key) {
        const result = originalSet.call(window.SunnyAgeTier, key);
        refreshForAge();
        return result;
      };
      window.__sunnyPhonicsAgePatched = true;
    }
  }

  // ---------- 初始化 ----------
  function init() {
    if (state.initialized) return;
    state.initialized = true;
    state.progress = loadProgress();
    ensureEntry();
    ensureOverlay();
    renderEntry();
    bindAgeWatchers();
    updateStarPill();
  }

  window.SunnyPhonics = {
    init,
    open: openOverlay,
    close: closeOverlay,
    refresh: refreshForAge,
    getProgress: () => JSON.parse(JSON.stringify(state.progress || loadProgress()))
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
/* P0-PHONICS END */
