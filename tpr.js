// Sunny Kids 英语乐园 - TPR 动作卡（Module M5）
// 全身反应法：孩子听英语指令做动作，完成后得星星。
// 独立模块：进度保存在 sunny_tpr_v1，对外暴露 window.SunnyTPR。
(function () {
  'use strict';

  const STORAGE_KEY = 'sunny_tpr_v1';
  const SESSION_SIZE = 5;
  const TIER_MAX_LEVEL = { seed: 1, starter: 2, explorer: 3 };
  const CATEGORY_LABELS = {
    body: '身体 Body',
    move: '动作 Move',
    family: '家人 Family',
    daily: '日常 Daily',
    animal: '动物 Animal'
  };
  const PRAISE = ['Great job!', 'You did it!', 'Super star!', 'Well done!', 'Awesome!'];
  const SPARKLE_ICONS = ['✨', '⭐', '🌟', '💫', '🎉'];

  let commands = [];
  let progress = {};
  let session = [];
  let sessionDone = [];
  let cardIndex = 0;
  let doneCount = 0;
  let starsEarned = 0;
  let forcedTier = null;
  let initialized = false;
  let advancing = false;
  let advanceTimer = null;
  let speakTimer = null;
  let els = {};

  // ---------- 数据与年龄档 ----------
  function getCommands() {
    return Array.isArray(window.TPR_COMMANDS) ? window.TPR_COMMANDS : [];
  }

  function getTier() {
    if (forcedTier) return forcedTier;
    if (window.SunnyAgeTier && typeof window.SunnyAgeTier.get === 'function') {
      try {
        const tier = window.SunnyAgeTier.get();
        if (tier) return tier;
      } catch (_) {}
    }
    try {
      const stored = localStorage.getItem('sunny_kids_age_level');
      if (stored) return stored;
    } catch (_) {}
    return 'starter';
  }

  function maxLevelForTier(tier) {
    return TIER_MAX_LEVEL[tier] || 2;
  }

  function allowedCommands() {
    const maxLevel = maxLevelForTier(getTier());
    return commands.filter((cmd) => Number(cmd.level) <= maxLevel);
  }

  // ---------- 完成记录（localStorage sunny_tpr_v1） ----------
  // 存储结构：{ [指令 id]: { count: 完成次数, lastDone: 'YYYY-MM-DD' } }
  // 家长中心 / SRS 以后可以直接读取这一份数据。
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      progress = parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (_) {
      progress = {};
    }
    return progress;
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {}
  }

  function countFor(id) {
    const entry = progress[id];
    if (!entry) return 0;
    return typeof entry === 'number' ? entry : Number(entry.count) || 0;
  }

  function recordDone(id) {
    const count = countFor(id) + 1;
    progress[id] = {
      count,
      lastDone: new Date().toISOString().slice(0, 10)
    };
    saveProgress();
    if (window.SunnyFamily && typeof window.SunnyFamily.scheduleAutoPush === 'function') {
      window.SunnyFamily.scheduleAutoPush();
    }
    return count;
  }

  function totalDoneCount() {
    return Object.keys(progress).reduce((sum, id) => sum + countFor(id), 0);
  }

  // ---------- 本次会话 ----------
  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  // 优先挑完成次数最少的指令，同次数内随机，兼顾新鲜感和轻量复习。
  function buildSession() {
    const pool = allowedCommands();
    const sorted = pool.slice().sort((a, b) => countFor(a.id) - countFor(b.id));
    const ordered = [];
    let i = 0;
    while (i < sorted.length) {
      let j = i;
      while (j < sorted.length && countFor(sorted[j].id) === countFor(sorted[i].id)) j += 1;
      ordered.push(...shuffle(sorted.slice(i, j)));
      i = j;
    }
    return ordered.slice(0, SESSION_SIZE);
  }

  function renderDots() {
    els.dots.innerHTML = '';
    session.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.className = 'tpr-dot';
      if (sessionDone[i]) dot.classList.add('done');
      else if (i === cardIndex) dot.classList.add('current');
      els.dots.appendChild(dot);
    });
  }

  function renderCard(autoSpeak) {
    const cmd = session[cardIndex];
    if (!cmd) return;
    advancing = false;
    els.emoji.textContent = cmd.emoji || '🕺';
    els.en.textContent = cmd.en;
    els.zh.textContent = cmd.zh;
    els.tags.innerHTML = '';
    const catTag = document.createElement('span');
    catTag.className = 'tpr-tag';
    catTag.textContent = CATEGORY_LABELS[cmd.category] || cmd.category;
    const levelTag = document.createElement('span');
    levelTag.className = 'tpr-tag level';
    levelTag.textContent = `L${cmd.level}`;
    els.tags.appendChild(catTag);
    els.tags.appendChild(levelTag);
    els.progress.textContent = `${cardIndex + 1} / ${session.length}`;
    els.feedback.textContent = '';
    els.doneBtn.disabled = false;
    els.doneBtn.classList.remove('cheered');
    els.doneBtn.textContent = '我做到了 ✓';
    els.card.classList.remove('cheer');
    els.card.classList.remove('is-new');
    void els.card.offsetWidth; // 重新触发入场动画
    els.card.classList.add('is-new');
    renderDots();
    if (autoSpeak) speakCurrent(260);
  }

  function startSession() {
    clearTimeout(advanceTimer);
    clearTimeout(speakTimer);
    advancing = false;
    session = buildSession();
    sessionDone = session.map(() => false);
    cardIndex = 0;
    doneCount = 0;
    starsEarned = 0;
    els.summary.classList.add('hidden');
    els.card.classList.remove('hidden');
    els.actions.classList.remove('hidden');
    els.dots.classList.remove('hidden');
    if (session.length === 0) {
      els.progress.textContent = '0 / 0';
      els.en.textContent = 'No actions yet.';
      els.zh.textContent = '还没有动作卡，请稍后再来。';
      els.feedback.textContent = '';
      return;
    }
    renderCard(true);
  }

  function completeCurrent() {
    if (advancing) return;
    const cmd = session[cardIndex];
    if (!cmd) return;
    advancing = true;
    sessionDone[cardIndex] = true;
    doneCount += 1;
    starsEarned += 1;
    recordDone(cmd.id);
    renderDots();
    if (typeof window.addStars === 'function') window.addStars(1);
    const praise = PRAISE[Math.floor(Math.random() * PRAISE.length)];
    els.feedback.textContent = `${praise} 太棒了！`;
    els.card.classList.add('cheer');
    els.doneBtn.classList.add('cheered');
    els.doneBtn.textContent = '做得真好 ⭐';
    els.doneBtn.disabled = true;
    burstSparkles();
    speakText(praise);
    advanceTimer = setTimeout(() => {
      if (cardIndex + 1 >= session.length) {
        showSummary();
      } else {
        cardIndex += 1;
        renderCard(true);
      }
    }, 1150);
  }

  function nextCard() {
    if (advancing) return;
    if (cardIndex + 1 >= session.length) {
      showSummary();
      return;
    }
    cardIndex += 1;
    renderCard(true);
  }

  function showSummary() {
    clearTimeout(advanceTimer);
    clearTimeout(speakTimer);
    advancing = false;
    els.card.classList.add('hidden');
    els.actions.classList.add('hidden');
    els.feedback.textContent = '';
    els.summary.classList.remove('hidden');
    els.summaryTitle.textContent = doneCount > 0
      ? `今天做了 ${doneCount} 个动作！`
      : '下次再来动一动吧！';
    els.summaryStars.textContent = starsEarned > 0 ? `⭐ +${starsEarned} 星星` : '🌟 动一动，英语记得更牢';
    els.progress.textContent = `${session.length} / ${session.length}`;
    if (typeof window.launchConfetti === 'function') window.launchConfetti();
    speakText('Great job! You did it!');
  }

  function burstSparkles() {
    for (let i = 0; i < 8; i += 1) {
      const sparkle = document.createElement('span');
      sparkle.className = 'tpr-sparkle';
      sparkle.textContent = SPARKLE_ICONS[i % SPARKLE_ICONS.length];
      sparkle.style.left = `${15 + Math.random() * 70}%`;
      sparkle.style.top = `${20 + Math.random() * 50}%`;
      sparkle.style.setProperty('--dx', `${Math.round(Math.random() * 80 - 40)}px`);
      sparkle.style.animationDelay = `${Math.random() * 0.15}s`;
      els.card.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 1300);
    }
  }

  // ---------- 发音（复用 app.js 的 speak，失败时退回浏览器语音合成） ----------
  function speakText(text, buttonEl) {
    if (typeof window.speak === 'function') {
      window.speak(text, null, buttonEl ? { buttonEl } : {});
      return;
    }
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = 0.72;
      utter.pitch = 1.08;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  function speakCurrent(delay) {
    const cmd = session[cardIndex];
    if (!cmd) return;
    clearTimeout(speakTimer);
    speakTimer = setTimeout(() => speakText(cmd.en, els.listenBtn), delay || 0);
  }

  // ---------- 打开 / 关闭 ----------
  function open() {
    if (!initialized) init();
    loadProgress();
    els.overlay.classList.remove('hidden');
    els.overlay.classList.toggle('is-seed', getTier() === 'seed');
    document.body.classList.add('tpr-open');
    startSession();
  }

  function close() {
    clearTimeout(advanceTimer);
    clearTimeout(speakTimer);
    advancing = false;
    if (els.overlay) els.overlay.classList.add('hidden');
    document.body.classList.remove('tpr-open');
    if (typeof window.stopAllSpeech === 'function') window.stopAllSpeech();
    else if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  // ---------- DOM ----------
  function overlayMarkup() {
    return `
      <div class="tpr-backdrop" data-tpr-close></div>
      <div class="tpr-panel" role="dialog" aria-modal="true" aria-labelledby="tprTitle">
        <button id="tprCloseBtn" class="tpr-close" type="button" aria-label="关闭">✕</button>
        <div class="tpr-head">
          <div id="tprTitle" class="tpr-title">🕺 动作时间 · Move with me</div>
          <span id="tprProgress" class="tpr-progress">1 / 5</span>
        </div>
        <div id="tprDots" class="tpr-dots" aria-hidden="true"></div>
        <div id="tprCard" class="tpr-card">
          <div id="tprEmoji" class="tpr-emoji">👃</div>
          <div id="tprEn" class="tpr-en">Touch your nose.</div>
          <div id="tprZh" class="tpr-zh zh-hint">摸摸小鼻子。</div>
          <div id="tprTags" class="tpr-tags"></div>
        </div>
        <div id="tprFeedback" class="tpr-feedback" aria-live="polite"></div>
        <div id="tprActions" class="tpr-actions">
          <button id="tprListenBtn" class="tpr-btn listen" type="button">🔊 听一听</button>
          <button id="tprDoneBtn" class="tpr-btn done" type="button">我做到了 ✓</button>
          <button id="tprNextBtn" class="tpr-btn next" type="button">下一条 →</button>
        </div>
        <p class="tpr-parent-note">👨‍👩‍👧 请家长先做动作示范 · Please play together</p>
        <div id="tprSummary" class="tpr-summary hidden">
          <div class="tpr-summary-emoji">🎉</div>
          <div id="tprSummaryTitle" class="tpr-summary-title">今天做了 5 个动作！</div>
          <div id="tprSummaryStars" class="tpr-summary-stars">⭐ +5 星星</div>
          <p class="tpr-summary-tip zh-hint">动一动，英语记得更牢！</p>
          <div class="tpr-summary-actions">
            <button id="tprAgainBtn" class="tpr-btn again" type="button">再来一组 🔁</button>
            <button id="tprFinishBtn" class="tpr-btn finish" type="button">完成</button>
          </div>
        </div>
      </div>
    `;
  }

  function cacheElements() {
    els = {
      overlay: document.getElementById('tprOverlay'),
      closeBtn: document.getElementById('tprCloseBtn'),
      progress: document.getElementById('tprProgress'),
      dots: document.getElementById('tprDots'),
      card: document.getElementById('tprCard'),
      emoji: document.getElementById('tprEmoji'),
      en: document.getElementById('tprEn'),
      zh: document.getElementById('tprZh'),
      tags: document.getElementById('tprTags'),
      feedback: document.getElementById('tprFeedback'),
      actions: document.getElementById('tprActions'),
      listenBtn: document.getElementById('tprListenBtn'),
      doneBtn: document.getElementById('tprDoneBtn'),
      nextBtn: document.getElementById('tprNextBtn'),
      summary: document.getElementById('tprSummary'),
      summaryTitle: document.getElementById('tprSummaryTitle'),
      summaryStars: document.getElementById('tprSummaryStars'),
      againBtn: document.getElementById('tprAgainBtn'),
      finishBtn: document.getElementById('tprFinishBtn')
    };
  }

  function bindEvents() {
    const entry = document.getElementById('tprEntryBtn');
    if (entry) entry.addEventListener('click', open);
    els.closeBtn.addEventListener('click', close);
    els.overlay.querySelector('[data-tpr-close]').addEventListener('click', close);
    els.listenBtn.addEventListener('click', () => speakCurrent(0));
    els.doneBtn.addEventListener('click', completeCurrent);
    els.nextBtn.addEventListener('click', nextCard);
    els.againBtn.addEventListener('click', startSession);
    els.finishBtn.addEventListener('click', close);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !els.overlay.classList.contains('hidden')) close();
    });
  }

  function init() {
    if (initialized) return;
    commands = getCommands();
    loadProgress();
    if (!document.getElementById('tprOverlay')) {
      const overlay = document.createElement('div');
      overlay.id = 'tprOverlay';
      overlay.className = 'tpr-overlay hidden';
      overlay.innerHTML = overlayMarkup();
      document.body.appendChild(overlay);
    }
    cacheElements();
    bindEvents();
    initialized = true;
  }

  // ---------- 对外接口 ----------
  window.SunnyTPR = {
    init,
    open,
    close,
    setTier: (tier) => {
      forcedTier = tier || null;
    },
    getTier,
    getCommands: () => allowedCommands().slice(),
    getProgress: () => JSON.parse(JSON.stringify(progress)),
    getCount: countFor,
    getTotalDone: totalDoneCount
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
