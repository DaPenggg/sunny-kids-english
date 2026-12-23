// Sunny Kids 英语乐园 - 2 选项听音选图（Module M4）
// 3–4 岁 seed 亲子档：听一个英文单词，从 2 张大图卡里点出正确的一张。
// 题库来自 app.js 的 CATEGORIES（遵守当前年龄档的 level 过滤），
// 干扰项只从「同级或更低 level」中选。一次 5 题，结束显示小结。
// 独立模块：进度保存在 sunny_listen2_v1，对外暴露 window.SunnyListen2。
(function () {
  'use strict';

  const STORAGE_KEY = 'sunny_listen2_v1';
  const QUESTIONS_PER_ROUND = 5;
  const PRAISE = ['Great job!', 'You did it!', 'Super star!', 'Well done!', 'Awesome!'];
  const TIER_MAX_LEVEL = { seed: 1, starter: 2, explorer: 3 };

  let store = null;
  let round = null;
  let els = null;
  let initialized = false;
  let advanceTimer = null;
  let speakTimer = null;
  let wrongTimer = null;

  // ---------- 日期 / 年龄档 ----------
  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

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

  function isSeedTier() {
    return getTierKey() === 'seed';
  }

  // ---------- 题库（复用 app.js 的 CATEGORIES） ----------
  function getCategories() {
    try {
      if (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES)) return CATEGORIES;
    } catch (_) { /* app.js 未加载 */ }
    if (Array.isArray(window.CATEGORIES)) return window.CATEGORIES;
    return [];
  }

  function itemLevel(item) {
    const value = Number(item && item.level);
    // 未标注 level 的内容按 L2 处理，与 app.js 的 contentAllowed 保持一致。
    return Number.isFinite(value) && value >= 1 ? value : 2;
  }

  // 当前年龄档可见的全部单词（seed 档只有 L1）。
  function getAllowedItems() {
    const max = getMaxLevel();
    const list = [];
    getCategories().forEach((cat) => {
      (Array.isArray(cat.items) ? cat.items : []).forEach((item) => {
        if (!item || !item.word) return;
        if (itemLevel(item) <= max) {
          list.push(Object.assign({}, item, { catId: cat.id, level: itemLevel(item) }));
        }
      });
    });
    return list;
  }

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

  // 干扰项只能从同级或更低 level 中选；优先同一主题，保证图片风格接近。
  function buildChoices(answer) {
    const answerLevel = itemLevel(answer);
    const allowed = getAllowedItems().filter((item) =>
      item.word !== answer.word && itemLevel(item) <= answerLevel
    );
    const sameCat = shuffle(allowed.filter((item) => item.catId === answer.catId));
    const otherCat = shuffle(allowed.filter((item) => item.catId !== answer.catId));
    const distractor = sameCat[0] || otherCat[0] || null;
    if (!distractor) return [answer];
    return shuffle([answer, distractor]);
  }

  // ---------- 进度存储 sunny_listen2_v1 ----------
  // { version, totalRounds, totalCorrect, totalQuestions,
  //   days: { 'YYYY-MM-DD': { questions, correct, rounds } },
  //   words: { cat: { seen, correct } } }
  function emptyStore() {
    return { version: 1, totalRounds: 0, totalCorrect: 0, totalQuestions: 0, days: {}, words: {} };
  }

  function loadStore() {
    if (store) return store;
    store = emptyStore();
    try {
      const raw = window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null;
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        store.totalRounds = Math.max(0, Math.floor(Number(parsed.totalRounds) || 0));
        store.totalCorrect = Math.max(0, Math.floor(Number(parsed.totalCorrect) || 0));
        store.totalQuestions = Math.max(0, Math.floor(Number(parsed.totalQuestions) || 0));
        if (parsed.days && typeof parsed.days === 'object' && !Array.isArray(parsed.days)) {
          Object.keys(parsed.days).forEach((key) => {
            const day = parsed.days[key];
            if (!day || typeof day !== 'object') return;
            store.days[key] = {
              questions: Math.max(0, Math.floor(Number(day.questions) || 0)),
              correct: Math.max(0, Math.floor(Number(day.correct) || 0)),
              rounds: Math.max(0, Math.floor(Number(day.rounds) || 0))
            };
          });
        }
        if (parsed.words && typeof parsed.words === 'object' && !Array.isArray(parsed.words)) {
          Object.keys(parsed.words).forEach((key) => {
            const entry = parsed.words[key];
            if (!entry || typeof entry !== 'object') return;
            store.words[key] = {
              seen: Math.max(0, Math.floor(Number(entry.seen) || 0)),
              correct: Math.max(0, Math.floor(Number(entry.correct) || 0))
            };
          });
        }
      }
    } catch (_) {
      store = emptyStore();
    }
    return store;
  }

  function saveStore() {
    try {
      if (window.localStorage) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) { /* 隐私模式或空间不足时静默降级 */ }
    if (window.SunnyFamily && typeof window.SunnyFamily.scheduleAutoPush === 'function') {
      window.SunnyFamily.scheduleAutoPush();
    }
  }

  function ensureDay() {
    loadStore();
    const key = todayKey();
    if (!store.days[key]) store.days[key] = { questions: 0, correct: 0, rounds: 0 };
    return store.days[key];
  }

  function recordQuestion(word, firstTryCorrect) {
    loadStore();
    const day = ensureDay();
    const key = String(word || '').toLowerCase();
    day.questions += 1;
    if (firstTryCorrect) day.correct += 1;
    store.totalQuestions += 1;
    if (firstTryCorrect) store.totalCorrect += 1;
    if (key) {
      const entry = store.words[key] || { seen: 0, correct: 0 };
      entry.seen += 1;
      if (firstTryCorrect) entry.correct += 1;
      store.words[key] = entry;
    }
    saveStore();
  }

  function recordRound() {
    loadStore();
    const day = ensureDay();
    day.rounds += 1;
    store.totalRounds += 1;
    saveStore();
  }

  function getTodayStats() {
    loadStore();
    const day = store.days[todayKey()] || {};
    return {
      questions: Math.max(0, Math.floor(Number(day.questions) || 0)),
      correct: Math.max(0, Math.floor(Number(day.correct) || 0)),
      rounds: Math.max(0, Math.floor(Number(day.rounds) || 0))
    };
  }

  function getProgress() {
    loadStore();
    return JSON.parse(JSON.stringify(store));
  }

  // ---------- 发音 / 音效 ----------
  function speakText(text) {
    if (typeof window.speak === 'function') {
      window.speak(text);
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
    } catch (_) { /* ignore */ }
  }

  function playCorrectSound() {
    if (typeof window.sfxCorrect === 'function') window.sfxCorrect();
  }

  function playTapSound() {
    if (typeof window.sfxPop === 'function') window.sfxPop();
  }

  function addStar() {
    if (typeof window.addStars === 'function') window.addStars(1);
  }

  // ---------- 本轮题目 ----------
  function buildRound() {
    const pool = getAllowedItems();
    if (pool.length < 2) return null;
    // 同一轮不重复同一个单词。
    const seen = new Set();
    const unique = [];
    shuffle(pool).forEach((item) => {
      const key = String(item.word).toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      unique.push(item);
    });
    const answers = [];
    for (let i = 0; i < QUESTIONS_PER_ROUND; i += 1) {
      answers.push(unique[i % unique.length]);
    }
    return {
      questions: answers.map((answer) => ({
        answer,
        choices: buildChoices(answer),
        attempts: 0,
        solved: false,
        firstTry: false
      })),
      index: 0,
      firstTryCorrect: 0,
      stars: 0,
      locked: false,
      finished: false
    };
  }

  function renderDots() {
    if (!els || !els.dots) return;
    els.dots.innerHTML = '';
    round.questions.forEach((q, i) => {
      const dot = document.createElement('span');
      dot.className = 'listen2-dot';
      if (q.solved) dot.classList.add(q.firstTry ? 'star' : 'done');
      else if (i === round.index) dot.classList.add('current');
      dot.textContent = q.solved ? (q.firstTry ? '⭐' : '💛') : '•';
      els.dots.appendChild(dot);
    });
  }

  function renderQuestion() {
    const q = round.questions[round.index];
    if (!q) return;
    round.locked = false;
    els.play.classList.remove('hidden');
    els.summary.classList.add('hidden');
    els.progress.textContent = `第 ${round.index + 1} / ${round.questions.length} 题`;
    els.stars.textContent = `⭐ ${round.stars}`;
    els.feedback.textContent = '';
    els.feedback.className = 'listen2-feedback';
    els.options.innerHTML = '';
    /* UI-POLISH：新题清掉上一题的提示态。 */
    if (els.speakBtn) els.speakBtn.classList.remove('is-hint');

    q.choices.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'listen2-option';
      btn.dataset.correct = String(item.word).toLowerCase() === String(q.answer.word).toLowerCase() ? '1' : '0';
      btn.setAttribute('aria-label', `${item.word}${item.zh ? ` ${item.zh}` : ''}`);
      btn.innerHTML = `
        <span class="listen2-option-emoji" aria-hidden="true">${item.emoji || '🖼️'}</span>
        <span class="listen2-option-word">${item.word}</span>
      `;
      btn.addEventListener('click', () => chooseOption(btn, item));
      els.options.appendChild(btn);
    });

    renderDots();
    clearTimeout(speakTimer);
    speakTimer = setTimeout(() => speakText(q.answer.word), 260);
  }

  function chooseOption(btn, item) {
    if (!round || round.finished || round.locked) return;
    const q = round.questions[round.index];
    if (!q) return;
    const isRight = String(item.word).toLowerCase() === String(q.answer.word).toLowerCase();

    if (isRight) {
      round.locked = true;
      q.solved = true;
      const firstTry = q.attempts === 0;
      q.firstTry = firstTry;
      if (firstTry) round.firstTryCorrect += 1;
      recordQuestion(q.answer.word, firstTry);
      round.stars += 1;
      addStar();

      btn.classList.add('correct');
      Array.prototype.forEach.call(els.options.querySelectorAll('button'), (b) => {
        b.disabled = true;
      });
      if (els.speakBtn) els.speakBtn.classList.remove('is-hint');
      const praise = PRAISE[Math.floor(Math.random() * PRAISE.length)];
      els.feedback.textContent = `🌟 ${praise} +1 星星`;
      els.feedback.className = 'listen2-feedback good';
      els.stars.textContent = `⭐ ${round.stars}`;
      renderDots();
      playCorrectSound();
      if (typeof window.launchConfetti === 'function') window.launchConfetti();
      speakText(`${praise} ${q.answer.word}`);

      clearTimeout(advanceTimer);
      advanceTimer = setTimeout(nextQuestion, 1400);
    } else {
      q.attempts += 1;
      playTapSound();
      btn.classList.add('wrong');
      /* UI-POLISH START：连错两次后高亮正确答案，并强调「再听一遍」。 */
      if (q.attempts >= 2) {
        Array.prototype.forEach.call(els.options.querySelectorAll('button'), (b) => {
          if (b.dataset.correct === '1') b.classList.add('is-hint');
        });
        if (els.speakBtn) els.speakBtn.classList.add('is-hint');
        els.feedback.textContent = '看，发光的就是答案！点「再听一遍」再试试 💡';
      } else {
        els.feedback.textContent = '再听一次，试试另一张图哦～ 💛';
      }
      /* UI-POLISH END */
      els.feedback.className = 'listen2-feedback try';
      clearTimeout(wrongTimer);
      wrongTimer = setTimeout(() => btn.classList.remove('wrong'), 700);
      clearTimeout(speakTimer);
      speakTimer = setTimeout(() => speakText(q.answer.word), 420);
    }
  }

  function nextQuestion() {
    if (!round) return;
    if (round.index + 1 >= round.questions.length) {
      finishRound();
      return;
    }
    round.index += 1;
    renderQuestion();
  }

  function finishRound() {
    clearTimeout(advanceTimer);
    round.finished = true;
    recordRound();
    els.play.classList.add('hidden');
    els.summary.classList.remove('hidden');

    const total = round.questions.length;
    const score = round.firstTryCorrect;
    const cheer = score >= 4
      ? '你太棒了！'
      : score >= 2
        ? '真不错，再来一次吧！'
        : '慢慢来，你一定可以的！';
    els.summaryTitle.textContent = `答对 ${score} / ${total} 题！${cheer}`;
    els.summaryStars.textContent = `⭐ +${round.stars} 星星`;
    if (typeof window.launchConfetti === 'function') window.launchConfetti();
    speakText(`Great job! You got ${score} out of ${total}.`);
  }

  function startRound() {
    clearTimeout(advanceTimer);
    clearTimeout(speakTimer);
    clearTimeout(wrongTimer);
    if (!initialized) init();
    if (!ensureInlineDom()) return;
    round = buildRound();
    if (!round) {
      els.play.classList.remove('hidden');
      els.summary.classList.add('hidden');
      els.progress.textContent = '0 / 0';
      els.options.innerHTML = '';
      els.feedback.textContent = '还没有可用的单词卡，请稍后再来。';
      els.feedback.className = 'listen2-feedback try';
      return;
    }
    renderQuestion();
  }

  // ---------- 挂在「趣味闯关 → 听音选图」里 ----------
  function ensureInlineDom() {
    const host = document.getElementById('quizClassicArea');
    if (!host) return null;
    if (!document.getElementById('listen2Inline')) {
      const box = document.createElement('div');
      box.id = 'listen2Inline';
      box.className = 'listen2-inline';
      box.innerHTML = inlineMarkup();
      host.appendChild(box);
      cacheInlineEls();
      bindInlineEvents();
    }
    host.classList.add('listen2-active');
    return host;
  }

  function inlineMarkup() {
    return `
      <div id="listen2Play" class="listen2-play">
        <div class="listen2-topbar">
          <button id="listen2BackBtn" class="listen2-back-btn" type="button" aria-label="返回今日计划">📅 今日计划</button>
          <span id="listen2Progress" class="listen2-pill">第 1 / 5 题</span>
          <span id="listen2Dots" class="listen2-dots" aria-hidden="true"></span>
          <span id="listen2Stars" class="listen2-stars">⭐ 0</span>
        </div>
        <p class="listen2-prompt zh-hint">听一听，点出正确的图片吧！Listen and tap the right picture.</p>
        <button id="listen2SpeakBtn" class="listen2-speak-btn" type="button">
          <span aria-hidden="true">🔊</span><strong>再听一遍</strong>
        </button>
        <div id="listen2Options" class="listen2-options" role="group" aria-label="图片选项 Picture choices"></div>
        <div id="listen2Feedback" class="listen2-feedback" aria-live="polite"></div>
      </div>
      <div id="listen2Summary" class="listen2-summary hidden">
        <div class="listen2-summary-emoji" aria-hidden="true">🎉</div>
        <div id="listen2SummaryTitle" class="listen2-summary-title">答对 4 / 5 题！你太棒了！</div>
        <div id="listen2SummaryStars" class="listen2-summary-stars">⭐ +4 星星</div>
        <p class="listen2-summary-tip zh-hint">和爸爸妈妈一起再玩一次吧～</p>
        <div class="listen2-summary-actions">
          <button id="listen2AgainBtn" class="listen2-btn again" type="button">再玩一次 🔁</button>
          <button id="listen2PlanBtn" class="listen2-btn plan" type="button">去今日计划 📅</button>
        </div>
      </div>
    `;
  }

  function cacheInlineEls() {
    els = {
      play: document.getElementById('listen2Play'),
      progress: document.getElementById('listen2Progress'),
      dots: document.getElementById('listen2Dots'),
      stars: document.getElementById('listen2Stars'),
      speakBtn: document.getElementById('listen2SpeakBtn'),
      options: document.getElementById('listen2Options'),
      feedback: document.getElementById('listen2Feedback'),
      summary: document.getElementById('listen2Summary'),
      summaryTitle: document.getElementById('listen2SummaryTitle'),
      summaryStars: document.getElementById('listen2SummaryStars'),
      againBtn: document.getElementById('listen2AgainBtn'),
      planBtn: document.getElementById('listen2PlanBtn')
    };
  }

  function bindInlineEvents() {
    const backBtn = document.getElementById('listen2BackBtn');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        if (typeof window.switchTab === 'function') window.switchTab('plan');
      });
    }
    els.speakBtn.addEventListener('click', () => {
      if (!round || round.finished) return;
      const q = round.questions[round.index];
      if (q) speakText(q.answer.word);
    });
    els.againBtn.addEventListener('click', startRound);
    els.planBtn.addEventListener('click', () => {
      if (typeof window.switchTab === 'function') window.switchTab('plan');
    });
  }

  // 由 app.js 的 generateQuestion() 调用：
  // seed 档 + 听音选图时接管题目区，返回 true 表示已处理。
  function syncQuiz() {
    if (!isSeedTier()) {
      deactivate();
      return false;
    }
    let mode = 'listen';
    try {
      if (typeof state !== 'undefined' && state && state.quizMode) mode = state.quizMode;
    } catch (_) { /* ignore */ }
    if (mode !== 'listen') {
      deactivate();
      return false;
    }
    if (!initialized) init();
    if (!ensureInlineDom()) return false;
    if (!round) startRound();
    return true;
  }

  function deactivate() {
    const host = document.getElementById('quizClassicArea');
    if (host) host.classList.remove('listen2-active');
    clearTimeout(speakTimer);
    clearTimeout(advanceTimer);
    clearTimeout(wrongTimer);
  }

  function init() {
    if (initialized) return;
    initialized = true;
    loadStore();
  }

  // ---------- 对外接口 ----------
  window.SunnyListen2 = {
    STORAGE_KEY,
    init,
    syncQuiz,
    startRound,
    deactivate,
    getTodayStats,
    getProgress,
    getAllowedItems,
    getMaxLevel,
    isSeedTier
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
