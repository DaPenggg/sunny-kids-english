/* Sunny Kids 英语乐园 - 每日仪式（Daily Ritual）
 * 一个有开头、有结尾的 5 分钟固定流程：
 *   1 问候 → 2 复习 3 个词 → 3 学 1 个新词 → 4 读 1 页绘本 → 5 说 1 句 → 6 收尾奖励
 * 17:00 前是「早安仪式 · Good morning」，之后是「晚安仪式 · Good night」。
 * 独立模块：window.SunnyDailyRitual；进度保存在 sunny_daily_ritual_v1。
 * 可选依赖（缺失时自动降级/跳过）：app.js 的 speak / launchConfetti / addStars /
 * CATEGORIES / BOOK_SETS / SENTENCES / getVisible*，以及 srs.js 的 window.SunnySRS。
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'sunny_daily_ritual_v1';
  const SRS_KEY = 'sunny_srs_v1';
  const BOOK_PASSED_KEY = 'sunny_kids_book_passed';
  const TOTAL_STEPS = 6;
  const NIGHT_HOUR = 17;
  const STAR_REWARD = 3;
  const STICKER_POOL = ['🌟', '🦄', '🐥', '🌈', '🎈', '🍦', '🐼', '🚀', '🦋', '🍓'];

  let overlay = null;
  let session = null;
  let lastFocus = null;
  let autoSpeakTimer = null;
  let initialized = false;
  // localStorage 不可用（隐私模式等）时的内存兜底
  let memoryProgress = null;

  // ---------------------------------------------------------
  // 基础工具
  // ---------------------------------------------------------
  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function dateSeed() {
    return Math.abs(todayKey().split('-').reduce((acc, part) => acc * 31 + Number(part), 7));
  }

  function modeKey() {
    return new Date().getHours() >= NIGHT_HOUR ? 'evening' : 'morning';
  }

  function isNightMode() {
    return (session ? session.mode : modeKey()) === 'evening';
  }

  function readJson(key, fallback) {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(key) : null;
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed === null || parsed === undefined ? fallback : parsed;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(key, JSON.stringify(value));
        return true;
      }
    } catch (_) { /* 隐私模式静默降级 */ }
    return false;
  }

  function esc(text) {
    return String(text == null ? '' : text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escAttr(text) {
    return esc(text).replace(/`/g, '&#96;');
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function firstEmoji(scene) {
    const parts = String(scene || '').trim().split(/\s+/);
    return parts[0] || '';
  }

  function sfx(name) {
    const fn = window[name];
    if (typeof fn === 'function') {
      try { fn(); } catch (_) { /* noop */ }
    }
  }

  function speakText(text, buttonEl) {
    const clean = String(text || '').trim();
    if (!clean) return;
    if (typeof window.speak === 'function') {
      try {
        window.speak(clean, null, buttonEl ? { buttonEl } : {});
        return;
      } catch (_) { /* 继续尝试系统语音 */ }
    }
    try {
      if (window.speechSynthesis && typeof window.SpeechSynthesisUtterance === 'function') {
        window.speechSynthesis.cancel();
        const utter = new window.SpeechSynthesisUtterance(clean);
        utter.lang = 'en-US';
        utter.rate = 0.85;
        window.speechSynthesis.speak(utter);
      }
    } catch (_) { /* 无语音环境时静默 */ }
  }

  function stopSpeech() {
    if (autoSpeakTimer) {
      clearTimeout(autoSpeakTimer);
      autoSpeakTimer = null;
    }
    try {
      if (typeof window.stopAllSpeech === 'function') window.stopAllSpeech();
      else if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (_) { /* noop */ }
  }

  function recordSrs(payload) {
    try {
      if (window.SunnySRS && typeof window.SunnySRS.record === 'function') {
        window.SunnySRS.record(payload);
      }
    } catch (_) { /* SRS 缺失时跳过 */ }
  }

  // ---------------------------------------------------------
  // 进度存储：{ dateKey, morningDone, eveningDone, lastStep, lastMode }
  // ---------------------------------------------------------
  function emptyProgress() {
    return { dateKey: todayKey(), morningDone: false, eveningDone: false, lastStep: 0, lastMode: '' };
  }

  function clampStep(value) {
    const n = Math.floor(Number(value) || 0);
    return Math.max(0, Math.min(TOTAL_STEPS, n));
  }

  function loadProgress() {
    const raw = readJson(STORAGE_KEY, null) || memoryProgress;
    if (!raw || typeof raw !== 'object' || raw.dateKey !== todayKey()) return emptyProgress();
    return {
      dateKey: raw.dateKey,
      morningDone: Boolean(raw.morningDone),
      eveningDone: Boolean(raw.eveningDone),
      lastStep: clampStep(raw.lastStep),
      lastMode: raw.lastMode === 'evening' ? 'evening' : raw.lastMode === 'morning' ? 'morning' : ''
    };
  }

  function saveProgress(next) {
    const data = {
      dateKey: next.dateKey || todayKey(),
      morningDone: Boolean(next.morningDone),
      eveningDone: Boolean(next.eveningDone),
      lastStep: clampStep(next.lastStep),
      lastMode: next.lastMode === 'evening' ? 'evening' : next.lastMode === 'morning' ? 'morning' : ''
    };
    memoryProgress = data;
    writeJson(STORAGE_KEY, data);
    return data;
  }

  function patchProgress(patch) {
    return saveProgress(Object.assign(loadProgress(), patch));
  }

  // ---------------------------------------------------------
  // 现有应用数据（全部可选，缺失时降级）
  // ---------------------------------------------------------
  function getAppState() {
    try {
      if (typeof state !== 'undefined' && state) return state;
    } catch (_) { /* app.js 未加载 */ }
    return null;
  }

  function getTierKey() {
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

  function getTierProfile() {
    try {
      if (window.SunnyAgeTier && typeof window.SunnyAgeTier.profile === 'function') {
        return window.SunnyAgeTier.profile() || null;
      }
    } catch (_) { /* fall through */ }
    return null;
  }

  function getMaxLevel() {
    const profile = getTierProfile();
    const n = profile ? Number(profile.maxLevel) : 2;
    return Number.isFinite(n) && n > 0 ? n : 2;
  }

  /* POLISH START */
  // seed（3–4 岁亲子）4 步：问候 → 复习 2 词 → 新词 + 绘本（合并一屏）→ 奖励收尾。
  // starter / explorer 保持 6 步：问候 → 复习 3 词 → 新词 → 绘本 → 说一句 → 收尾。
  const SEED_STEPS = ['greet', 'review', 'wordbook', 'finish'];
  const FULL_STEPS = ['greet', 'review', 'word', 'book', 'sentence', 'finish'];

  function isSeedTier() {
    return getTierKey() === 'seed';
  }

  function stepSequence() {
    return isSeedTier() ? SEED_STEPS : FULL_STEPS;
  }

  function stepCount() {
    return stepSequence().length;
  }

  function stepKind(step) {
    return stepSequence()[step] || 'finish';
  }

  function reviewCount() {
    return isSeedTier() ? 2 : 3;
  }
  /* POLISH END */

  // 与 app.js 的 contentAllowed 保持一致：未标注 level 的内容按 L2 处理。
  function allowed(level) {
    const value = Number(level);
    const normalized = Number.isFinite(value) && value >= 1 ? value : 2;
    return normalized <= getMaxLevel();
  }

  function getAnyCategories() {
    try {
      if (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES)) return CATEGORIES;
    } catch (_) { /* noop */ }
    return [];
  }

  function getVisibleCategories() {
    try {
      if (typeof window.getVisibleCategories === 'function') {
        return window.getVisibleCategories() || [];
      }
    } catch (_) { /* fall through */ }
    return getAnyCategories()
      .map((cat) => Object.assign({}, cat, { items: (cat.items || []).filter((item) => allowed(item.level)) }))
      .filter((cat) => (cat.items || []).length > 0);
  }

  function getVisibleBooks() {
    try {
      if (typeof window.getVisibleBookSets === 'function') {
        return window.getVisibleBookSets() || [];
      }
    } catch (_) { /* fall through */ }
    try {
      if (typeof BOOK_SETS !== 'undefined' && Array.isArray(BOOK_SETS)) {
        return BOOK_SETS.filter((set) => allowed(set.level));
      }
    } catch (_) { /* noop */ }
    return [];
  }

  function getVisibleSentences() {
    try {
      if (typeof window.getVisibleSentences === 'function') {
        return window.getVisibleSentences() || [];
      }
    } catch (_) { /* fall through */ }
    try {
      if (typeof SENTENCES !== 'undefined' && Array.isArray(SENTENCES)) {
        return SENTENCES.filter((item) => allowed(item.level));
      }
    } catch (_) { /* noop */ }
    return [];
  }

  function findWordMeta(raw) {
    const key = String(raw || '').toLowerCase();
    for (const cat of getAnyCategories()) {
      for (const item of cat.items || []) {
        if (String(item.word || '').toLowerCase() === key) {
          return {
            word: item.word,
            zh: item.zh || '',
            emoji: item.emoji || '📘',
            level: item.level,
            catId: cat.id,
            catName: cat.name
          };
        }
      }
    }
    try {
      if (typeof ALPHABET !== 'undefined' && Array.isArray(ALPHABET)) {
        const alpha = ALPHABET.find((a) => String(a.word || '').toLowerCase() === key);
        if (alpha) return { word: alpha.word, zh: alpha.zh || '', emoji: alpha.emoji || '🔤', level: 1 };
      }
    } catch (_) { /* noop */ }
    for (const set of getVisibleBooks()) {
      for (const page of set.pages || []) {
        if (String(page.word || '').toLowerCase() === key) {
          return { word: page.word, zh: '', emoji: firstEmoji(page.scene) || '📘', level: set.level };
        }
      }
    }
    return { word: String(raw || ''), zh: '', emoji: '📘', level: 1 };
  }

  // ---------------------------------------------------------
  // 仪式内容
  // ---------------------------------------------------------
  // 复习词：优先 SRS 到期词，其次学过的词，最后随机 L1 词。
  function getReviewWords(count) {
    const out = [];
    const seen = {};
    const push = (meta) => {
      if (!meta || !meta.word || out.length >= count) return;
      const key = String(meta.word).toLowerCase();
      if (seen[key]) return;
      seen[key] = true;
      out.push(meta);
    };

    const srs = readJson(SRS_KEY, null);
    const items = srs && srs.items && typeof srs.items === 'object' ? srs.items : {};
    const now = Date.now();
    const wordItems = Object.keys(items)
      .filter((key) => key.indexOf('word:') === 0)
      .map((key) => items[key])
      .filter((item) => item && typeof item === 'object');
    const due = wordItems.filter((item) => Number(item.dueAt) <= now)
      .sort((a, b) => Number(a.dueAt) - Number(b.dueAt));
    const rest = wordItems.filter((item) => Number(item.dueAt) > now)
      .sort((a, b) => (Number(b.seen) || 0) - (Number(a.seen) || 0));

    due.concat(rest).forEach((item) => {
      const id = String(item.id || '');
      if (id.indexOf('word:') === 0) push(findWordMeta(id.slice(5)));
    });

    if (out.length < count) {
      const l1 = [];
      getVisibleCategories().forEach((cat) => {
        (cat.items || []).forEach((item) => {
          if (Number(item.level) === 1) l1.push(findWordMeta(item.word));
        });
      });
      const pool = l1.length ? l1 : getVisibleCategories()
        .reduce((acc, cat) => acc.concat((cat.items || []).map((item) => findWordMeta(item.word))), []);
      shuffle(pool).forEach(push);
    }
    return out.slice(0, count);
  }

  // 新词：当前主题里第一个没在 SRS 里出现过的词；没有主题时用第一个可见主题。
  function getNewWord() {
    const cats = getVisibleCategories();
    if (!cats.length) return null;
    const appState = getAppState();
    const activeId = appState ? appState.activeCategory : '';
    const cat = cats.find((c) => c.id === activeId) || cats[0];
    const items = (cat.items || []).filter((item) => allowed(item.level));
    if (!items.length) return null;

    const srs = readJson(SRS_KEY, null);
    const learned = srs && srs.items ? srs.items : {};
    const hasLearned = Object.keys(learned).some((key) => key.indexOf('word:') === 0);
    const unlearned = items.filter((item) => !learned[`word:${String(item.word).toLowerCase()}`]);
    const item = !hasLearned
      ? items[dateSeed() % items.length]
      : unlearned.length ? unlearned[0] : items[dateSeed() % items.length];

    return {
      word: item.word,
      zh: item.zh || '',
      emoji: item.emoji || '📘',
      catId: cat.id,
      catName: cat.name,
      catIcon: cat.icon || ''
    };
  }

  // 绘本页：当前档位可见绘本里，优先没读过的页面。
  function getBookPage() {
    const sets = getVisibleBooks();
    if (!sets.length) return null;
    const seed = dateSeed();
    const set = sets[seed % sets.length];
    const pages = set.pages || [];
    if (!pages.length) return null;

    let passed = {};
    const appState = getAppState();
    if (appState && appState.bookPassed && typeof appState.bookPassed === 'object') passed = appState.bookPassed;
    else passed = readJson(BOOK_PASSED_KEY, {}) || {};

    let index = -1;
    for (let i = 0; i < pages.length; i++) {
      if (!passed[`${set.id}:${i}`]) { index = i; break; }
    }
    if (index < 0) index = (seed + 3) % pages.length;
    return { set, page: pages[index], index, total: pages.length };
  }

  // 句型：优先 L1 简单句。
  function getRitualSentence() {
    const list = getVisibleSentences();
    if (!list.length) return null;
    const simple = list.filter((item) => (Number(item.level) || 2) <= 1);
    const pool = simple.length ? simple : list;
    return pool[dateSeed() % pool.length];
  }

  function greetingLine() {
    return isNightMode() ? "Good evening! Let's play!" : "Good morning! Let's play!";
  }

  function greetingZh() {
    return isNightMode() ? '晚上好！我们一起玩吧！' : '早上好！我们一起玩吧！';
  }

  /* POLISH START */
  function charLine(kind) {
    switch (kind) {
      case 'review': return ["Let's review!", '复习时间到！'];
      case 'word': return ['A new word for you!', '认识一个新单词！'];
      case 'book': return ["Let's read together!", '一起读一页绘本！'];
      case 'sentence': return ['Say it with me!', '跟我大声说！'];
      case 'wordbook': return ['A new word and a story!', '认识新词，再读一页绘本！'];
      case 'finish': return ['See you tomorrow!', '明天见！'];
      default: return [greetingLine(), greetingZh()];
    }
  }
  /* POLISH END */

  // ---------------------------------------------------------
  // 入口按钮（今日计划页顶部）
  // ---------------------------------------------------------
  function renderEntry() {
    if (typeof document === 'undefined') return;
    const panel = document.getElementById('tab-plan');
    if (!panel) return;

    /* UI-POLISH START
       入口放到世界路径顶部，并降级为轻量小按钮，让「继续」成为唯一主 CTA。 */
    const pathHost = document.querySelector('#worldPathRoot .wp-heading');
    let wrap = document.getElementById('dailyRitualEntry');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'dailyRitualEntry';
      wrap.className = 'sdr-entry-wrap';
      if (pathHost) pathHost.appendChild(wrap);
      else {
        const header = panel.querySelector('.panel-header');
        if (header && header.parentNode === panel) panel.insertBefore(wrap, header);
        else panel.insertBefore(wrap, panel.firstChild);
      }
    }
    if (pathHost && wrap.parentNode !== pathHost) pathHost.appendChild(wrap);
    wrap.classList.toggle('sdr-entry-wrap--compact', Boolean(pathHost));
    const compact = Boolean(pathHost);

    const progress = loadProgress();
    const mode = modeKey();
    const night = mode === 'evening';
    const done = night ? progress.eveningDone : progress.morningDone;
    const sameMode = progress.lastMode === mode;
    /* POLISH START */
    const steps = stepCount();
    const step = done ? steps : sameMode ? Math.min(steps, progress.lastStep) : 0;
    /* POLISH END */
    const isSeed = getTierKey() === 'seed';
    const profile = getTierProfile();
    const tierLabel = profile && profile.label ? profile.label : '';

    let dots = '';
    /* POLISH START */
    for (let i = 0; i < steps; i++) {
      dots += `<span class="sdr-entry-dot${i < step ? ' on' : ''}"></span>`;
    }
    /* POLISH END */

    const fullLabel = done
      ? '✅ 今天完成啦 · Play again'
      : step > 0
        ? '▶️ 继续今天的 5 分钟 · Continue'
        : "▶️ 开始今天的 5 分钟 · Start today's 5 minutes";
    const compactLabel = done
      ? '✅ 仪式完成'
      : step > 0
        ? '⏱ 继续仪式'
        : '⏱ 5 分钟仪式';
    const mainLabel = compact ? compactLabel : fullLabel;
    const ariaLabel = done
      ? '每日仪式今天已完成，再玩一次'
      : step > 0
        ? '继续今天的 5 分钟每日仪式'
        : '开始今天的 5 分钟每日仪式';

    wrap.innerHTML = `
      <button id="dailyRitualStartBtn" class="sdr-entry-btn${isSeed ? ' is-seed' : ''}${done ? ' is-done' : ''}" type="button" aria-label="${ariaLabel}">
        <span class="sdr-entry-icon" aria-hidden="true">${done ? '✅' : night ? '🌙' : '🌞'}</span>
        <span class="sdr-entry-copy">
          <span class="sdr-entry-main">${mainLabel}</span>
          <span class="sdr-entry-meta">
            <span class="sdr-entry-mode">${night ? '晚安仪式 · Good night' : '早安仪式 · Good morning'}${tierLabel ? ` · ${esc(tierLabel)}` : ''}</span>
            <span class="sdr-entry-dots" aria-hidden="true">${dots}</span>
          </span>
        </span>
        <span class="sdr-entry-arrow" aria-hidden="true">${done ? '🎉' : '→'}</span>
      </button>
    `;

    const btn = wrap.querySelector('#dailyRitualStartBtn');
    if (btn) {
      btn.addEventListener('click', () => {
        sfx('sfxPop');
        open();
      });
    }
    /* UI-POLISH END */
  }

  // ---------------------------------------------------------
  // 仪式浮层
  // ---------------------------------------------------------
  function ensureOverlay() {
    if (overlay && document.body.contains(overlay)) return overlay;
    overlay = document.createElement('div');
    overlay.id = 'dailyRitualOverlay';
    overlay.className = 'sdr-overlay hidden';
    overlay.innerHTML = `
      <div class="sdr-sheet" role="dialog" aria-modal="true" aria-labelledby="sdrTitle">
        <header class="sdr-head">
          <div class="sdr-head-info">
            <span class="sdr-head-icon" aria-hidden="true">🌞</span>
            <div>
              <h2 id="sdrTitle" class="sdr-title">早安仪式 · Good morning</h2>
              <p class="sdr-sub">每天 5 分钟 · 6 个小环节</p>
            </div>
          </div>
          <button id="sdrExitBtn" class="sdr-exit" type="button" aria-label="退出仪式">✕</button>
        </header>
        <div id="sdrDots" class="sdr-dots" aria-hidden="true"></div>
        <div id="sdrStage" class="sdr-stage"></div>
        <footer class="sdr-foot">
          <button id="sdrNextBtn" class="sdr-next" type="button">下一步 · Next ▶</button>
        </footer>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelector('#sdrExitBtn').addEventListener('click', close);
    overlay.querySelector('#sdrNextBtn').addEventListener('click', next);
    overlay.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        close();
      }
    });
    return overlay;
  }

  function isOpen() {
    return Boolean(overlay && session && !overlay.classList.contains('hidden'));
  }

  function open() {
    ensureOverlay();
    const progress = loadProgress();
    const mode = modeKey();
    const doneKey = mode === 'morning' ? 'morningDone' : 'eveningDone';
    const alreadyDone = Boolean(progress[doneKey]);
    let step = 0;
    /* POLISH START */
    const steps = stepCount();
    if (alreadyDone) step = steps - 1;
    else if (progress.lastMode === mode && progress.lastStep > 0) step = Math.min(steps - 1, progress.lastStep);
    /* POLISH END */

    session = {
      mode,
      step,
      openedAtFinish: alreadyDone,
      review: null,
      newWord: null,
      book: null,
      sentence: null,
      newWordSeen: false
    };
    lastFocus = document.activeElement;
    overlay.classList.remove('hidden');
    document.body.classList.add('sdr-lock');
    renderStep();
    const nextBtn = overlay.querySelector('#sdrNextBtn');
    if (nextBtn) {
      setTimeout(() => {
        try { nextBtn.focus({ preventScroll: true }); } catch (_) { /* noop */ }
      }, 40);
    }
  }

  function close() {
    if (!overlay) return;
    stopSpeech();
    overlay.classList.add('hidden');
    overlay.classList.remove('is-night');
    document.body.classList.remove('sdr-lock');
    session = null;
    const refocusEntry = Boolean(lastFocus && lastFocus.closest && lastFocus.closest('#dailyRitualEntry'));
    renderEntry();
    try {
      if (refocusEntry) {
        const entryBtn = document.getElementById('dailyRitualStartBtn');
        if (entryBtn) entryBtn.focus({ preventScroll: true });
      } else if (lastFocus && document.contains(lastFocus) && typeof lastFocus.focus === 'function') {
        lastFocus.focus({ preventScroll: true });
      }
    } catch (_) { /* noop */ }
  }

  function next() {
    if (!session) return;
    /* POLISH START */
    if (session.step >= stepCount() - 1) {
      close();
      return;
    }
    /* POLISH END */
    session.step += 1;
    if (!session.openedAtFinish) {
      patchProgress({ lastStep: session.step, lastMode: session.mode });
    }
    renderStep();
  }

  function renderDots() {
    const dots = overlay.querySelector('#sdrDots');
    if (!dots || !session) return;
    dots.innerHTML = '';
    /* POLISH START */
    const steps = stepCount();
    for (let i = 0; i < steps; i++) {
      const dot = document.createElement('span');
      dot.className = `sdr-dot${i < session.step ? ' done' : ''}${i === session.step ? ' active' : ''}`;
      dots.appendChild(dot);
    }
    /* POLISH END */
  }

  function renderStep() {
    if (!session || !overlay) return;
    stopSpeech();
    const night = session.mode === 'evening';
    overlay.classList.toggle('is-night', night);

    const title = overlay.querySelector('#sdrTitle');
    const headIcon = overlay.querySelector('.sdr-head-icon');
    if (title) title.textContent = night ? '晚安仪式 · Good night' : '早安仪式 · Good morning';
    if (headIcon) headIcon.textContent = night ? '🌙' : '🌞';

    /* POLISH START */
    const kind = stepKind(session.step);
    const total = stepCount();
    const sub = overlay.querySelector('.sdr-sub');
    if (sub) sub.textContent = `每天 5 分钟 · ${total} 个小环节`;
    /* POLISH END */

    renderDots();

    const stage = overlay.querySelector('#sdrStage');
    if (stage) {
      stage.innerHTML = buildStepHtml(session.step);
      stage.scrollTop = 0;
      bindStepEvents(stage);
      /* POLISH START */
      if (kind === 'review') renderReviewBody(false);
      /* POLISH END */
    }

    const nextBtn = overlay.querySelector('#sdrNextBtn');
    if (nextBtn) {
      /* POLISH START */
      nextBtn.textContent = session.step >= total - 1 ? '完成 · Done 🎉' : '下一步 · Next ▶';
      nextBtn.classList.toggle('is-finish', session.step >= total - 1);
      /* POLISH END */
    }

    /* POLISH START */
    if (session.step === total - 1) enterFinish();
    /* POLISH END */
    autoSpeakStep();
  }

  function autoSpeakStep() {
    if (!session) return;
    if (autoSpeakTimer) clearTimeout(autoSpeakTimer);
    const step = session.step;
    /* POLISH START */
    const kind = stepKind(step);
    /* POLISH END */
    autoSpeakTimer = setTimeout(() => {
      autoSpeakTimer = null;
      if (!isOpen() || !session || session.step !== step) return;
      /* POLISH START */
      if (kind === 'greet') {
        speakText(greetingLine());
      } else if (kind === 'review') {
        const current = currentReviewWord();
        if (current) speakText(current.word);
      } else if (kind === 'word' || kind === 'wordbook') {
        if (session.newWord) {
          speakText(session.newWord.word);
          if (!session.newWordSeen) {
            session.newWordSeen = true;
            recordSrs({ id: `word:${session.newWord.word}` });
          }
        }
      } else if (kind === 'book') {
        if (session.book) speakText(session.book.page.text);
      } else if (kind === 'sentence') {
        if (session.sentence) speakText(session.sentence.text);
      } else if (kind === 'finish') {
        speakText(getRecap().en);
      }
      /* POLISH END */
    }, 260);
  }

  /* POLISH START */
  function charBubble(kind) {
    const line = charLine(kind);
    return `
      <div class="sdr-char-row">
        <div class="sdr-char" aria-hidden="true">${isNightMode() ? '🌙' : '🌞'}</div>
        <div class="sdr-bubble">
          <div class="sdr-bubble-en">${esc(line[0])}</div>
          <div class="sdr-bubble-zh zh-hint">${esc(line[1])}</div>
        </div>
      </div>
    `;
  }
  /* POLISH END */

  function skipHtml(message) {
    return `
      <div class="sdr-skip-card">
        <span class="sdr-skip-emoji" aria-hidden="true">🌤️</span>
        <span>${esc(message)}</span>
        <span class="zh-hint">这一关今天先休息，点下一步继续。</span>
      </div>
    `;
  }

  /* POLISH START */
  function wordCardHtml(word, compact) {
    return `
      <div class="sdr-word-card${compact ? ' is-compact' : ''}">
        <span class="sdr-word-emoji" aria-hidden="true">${esc(word.emoji)}</span>
        <span class="sdr-word-en">${esc(word.word)}</span>
        <span class="sdr-word-zh zh-hint">${esc(word.zh)}</span>
        ${word.catName ? `<span class="sdr-word-cat">${esc(word.catIcon)} ${esc(word.catName)}</span>` : ''}
      </div>
      <button type="button" class="sdr-listen-btn" data-action="say-word">🔊 听一听 · Listen</button>
    `;
  }

  function bookPageHtml(book) {
    const bg = book.page.bg || 'linear-gradient(145deg,#fff4d6,#ffe3ec)';
    return `
      <div class="sdr-book-art" style="background:${escAttr(bg)}">
        <span class="sdr-book-badge">${esc(book.set.icon || '📖')} ${esc(book.set.name || '')} · ${book.index + 1}/${book.total}</span>
        <span class="sdr-book-scene" aria-hidden="true">${esc(book.page.scene || book.page.word || '📖')}</span>
      </div>
      <p class="sdr-book-text">${esc(book.page.text || '')}</p>
      <p class="sdr-book-zh zh-hint">${esc(book.page.zh || '')}</p>
      <button type="button" class="sdr-listen-btn" data-action="say-book">🔊 听它讲 · Listen</button>
    `;
  }

  function joinWordsZh(words) {
    return words.join('、');
  }

  function joinWordsEn(words) {
    if (words.length <= 1) return words[0] || '';
    return `${words.slice(0, -1).join(', ')} and ${words[words.length - 1]}`;
  }

  // 本次仪式里实际学过的词：复习完成的词 + 新词（去重）。
  function learnedWords() {
    const out = [];
    const push = (value) => {
      const word = String(value || '').trim();
      if (!word) return;
      if (out.some((item) => item.toLowerCase() === word.toLowerCase())) return;
      out.push(word);
    };
    if (session && session.review && Array.isArray(session.review.words)) {
      const done = Math.max(0, Math.min(session.review.words.length, session.review.index || 0));
      session.review.words.slice(0, done).forEach((item) => push(item && item.word));
    }
    if (session && session.newWord) push(session.newWord.word);
    return out;
  }

  // 具体的收尾回顾：只用本次真正出现的内容拼句子，没有的项就省略。
  function getRecap() {
    const words = learnedWords();
    const rawBook = session && session.book && session.book.page ? String(session.book.page.text || '').trim() : '';
    const bookText = rawBook.replace(/[.!?。！？]+$/, '');
    let zh = '';
    let en = '';
    if (words.length) {
      zh += `今天你学会了 ${joinWordsZh(words)}`;
      en += `Today you learned ${joinWordsEn(words)}`;
    }
    if (bookText) {
      zh += `${zh ? '，还' : '今天你'}读了 ${bookText}`;
      en += `${en ? ', and read' : 'Today you read'} ${bookText}`;
    }
    zh += zh ? '。明天见！' : '明天见！';
    en += en ? '. See you tomorrow!' : 'See you tomorrow!';
    return { zh, en };
  }

  function buildStepHtml(step) {
    const kind = stepKind(step);

    if (kind === 'greet') {
      return `
        ${charBubble('greet')}
        <div class="sdr-welcome-card">
          <div class="sdr-welcome-emoji" aria-hidden="true">${isNightMode() ? '🌙✨' : '🌞🌈'}</div>
          <p class="sdr-welcome-text">今天也来玩 5 分钟英语吧！</p>
          <p class="sdr-welcome-sub zh-hint">跟着小太阳，一步一步来，马上就好～</p>
        </div>
      `;
    }

    if (kind === 'review') {
      const count = reviewCount();
      if (!session.review) {
        session.review = { words: getReviewWords(count), index: 0 };
      }
      return `
        ${charBubble('review')}
        <h3 class="sdr-step-title">🔁 复习 ${count} 个词 <span class="sdr-step-tag">Review</span></h3>
        <div id="sdrReviewBody" class="sdr-review-body"></div>
      `;
    }

    if (kind === 'word') {
      if (!session.newWord) session.newWord = getNewWord();
      const word = session.newWord;
      if (!word) return `${charBubble('word')}<h3 class="sdr-step-title">✨ 学 1 个新词 <span class="sdr-step-tag">New word</span></h3>${skipHtml('今天没有新单词')}`;
      return `
        ${charBubble('word')}
        <h3 class="sdr-step-title">✨ 学 1 个新词 <span class="sdr-step-tag">New word</span></h3>
        ${wordCardHtml(word, false)}
      `;
    }

    if (kind === 'book') {
      if (!session.book) session.book = getBookPage();
      const book = session.book;
      if (!book) return `${charBubble('book')}<h3 class="sdr-step-title">📖 读 1 页绘本 <span class="sdr-step-tag">Read</span></h3>${skipHtml('今天没有可读的绘本')}`;
      return `
        ${charBubble('book')}
        <h3 class="sdr-step-title">📖 读 1 页绘本 <span class="sdr-step-tag">Read</span></h3>
        ${bookPageHtml(book)}
      `;
    }

    if (kind === 'sentence') {
      if (!session.sentence) session.sentence = getRitualSentence();
      const sentence = session.sentence;
      if (!sentence) return `${charBubble('sentence')}<h3 class="sdr-step-title">💬 说 1 句 <span class="sdr-step-tag">Say it</span></h3>${skipHtml('今天没有可跟读的句子')}`;
      return `
        ${charBubble('sentence')}
        <h3 class="sdr-step-title">💬 说 1 句 <span class="sdr-step-tag">Say it</span></h3>
        <div class="sdr-sent-card">
          <span class="sdr-sent-emoji" aria-hidden="true">${esc(sentence.emoji || '💬')}</span>
          <div class="sdr-sent-en">${esc(sentence.text)}</div>
          <div class="sdr-sent-zh zh-hint">${esc(sentence.zh || '')}</div>
        </div>
        <button type="button" class="sdr-listen-btn" data-action="say-sentence">🎤 跟我读 · Say it</button>
        <p class="sdr-tip zh-hint">大声读出来就好，不打分哦～ Just say it!</p>
      `;
    }

    if (kind === 'wordbook') {
      if (!session.newWord) session.newWord = getNewWord();
      if (!session.book) session.book = getBookPage();
      const word = session.newWord;
      const book = session.book;
      return `
        ${charBubble('wordbook')}
        <h3 class="sdr-step-title">✨ 新词 + 绘本 <span class="sdr-step-tag">New word & book</span></h3>
        <div class="sdr-combo">
          <div class="sdr-combo-block">
            ${word ? wordCardHtml(word, true) : skipHtml('今天没有新单词')}
          </div>
          <div class="sdr-combo-block">
            ${book ? bookPageHtml(book) : skipHtml('今天没有可读的绘本')}
          </div>
        </div>
      `;
    }

    // 收尾
    const progress = loadProgress();
    const doneKey = session.mode === 'morning' ? 'morningDone' : 'eveningDone';
    const alreadyDone = session.openedAtFinish || Boolean(progress[doneKey]);
    const sticker = STICKER_POOL[dateSeed() % STICKER_POOL.length];
    const recap = getRecap();
    return `
      ${charBubble('finish')}
      <div class="sdr-finish">
        <div class="sdr-finish-stars" aria-hidden="true">
          <span>⭐</span><span>✨</span><span>🌟</span><span>💫</span>
        </div>
        <div class="sdr-finish-sticker" aria-hidden="true">${sticker}</div>
        <h3 class="sdr-finish-title">${alreadyDone ? '✅ 今天已经完成啦！' : '🎉 完成啦！Great job!'}</h3>
        <p class="sdr-finish-sub">${alreadyDone ? '今天的 5 分钟英语仪式已经打卡成功。' : '今天的 5 分钟英语打卡成功！'}</p>
        <div class="sdr-finish-recap" aria-live="polite">
          <p class="sdr-finish-recap-zh">${esc(recap.zh)}</p>
          <p class="sdr-finish-recap-en">${esc(recap.en)}</p>
        </div>
        <div class="sdr-finish-reward">${alreadyDone ? `已获得 ⭐ 奖励` : `+${STAR_REWARD} ⭐ 星星奖励`}</div>
        <div class="sdr-finish-extra">
          <button type="button" class="sdr-mini-btn" data-action="replay">🔁 再玩一次</button>
          <button type="button" class="sdr-mini-btn ghost" data-action="close">🏠 回家</button>
        </div>
      </div>
    `;
  }
  /* POLISH END */

  function enterFinish() {
    if (!session) return;
    const progress = loadProgress();
    const doneKey = session.mode === 'morning' ? 'morningDone' : 'eveningDone';
    const alreadyDone = Boolean(progress[doneKey]);
    if (!alreadyDone) {
      /* POLISH START */
      const patch = { lastStep: stepCount(), lastMode: session.mode };
      /* POLISH END */
      patch[doneKey] = true;
      patchProgress(patch);
      if (typeof window.addStars === 'function') {
        try { window.addStars(STAR_REWARD); } catch (_) { /* noop */ }
      }
      sfx('sfxCorrect');
    }
    if (!session.openedAtFinish) {
      if (typeof window.launchConfetti === 'function') {
        try { window.launchConfetti(); } catch (_) { /* noop */ }
      }
    }
  }

  // ---------------------------------------------------------
  // 复习环节（听音 → 点图确认）
  // ---------------------------------------------------------
  function currentReviewWord() {
    if (!session || !session.review) return null;
    return session.review.words[session.review.index] || null;
  }

  function buildReviewOptions(current) {
    const count = getTierKey() === 'seed' ? 2 : 3;
    const seen = { [String(current.word).toLowerCase()]: true };
    const pool = [];
    const collect = (cats) => {
      cats.forEach((cat) => {
        (cat.items || []).forEach((item) => {
          if (!allowed(item.level)) return;
          const key = String(item.word || '').toLowerCase();
          if (!key || seen[key]) return;
          seen[key] = true;
          pool.push({ word: item.word, emoji: item.emoji || '📘' });
        });
      });
    };
    collect(getVisibleCategories());
    if (pool.length < count - 1) collect(getAnyCategories());
    shuffle(pool);
    const options = [{ word: current.word, emoji: current.emoji || '📘' }].concat(pool.slice(0, count - 1));
    return shuffle(options);
  }

  function renderReviewBody(shouldSpeak) {
    if (!session || !session.review) return;
    const body = document.getElementById('sdrReviewBody');
    if (!body) return;
    const words = session.review.words;
    const index = session.review.index;
    const current = words[index];
    if (!words.length) {
      body.innerHTML = `
        <div class="sdr-skip-card">
          <span class="sdr-skip-emoji" aria-hidden="true">🌤️</span>
          <span>今天没有要复习的单词</span>
          <span class="zh-hint">这一关今天先休息，点下一步继续。</span>
        </div>
      `;
      return;
    }
    if (!current) {
      body.innerHTML = `
        <div class="sdr-review-done">
          <span class="sdr-review-done-emoji" aria-hidden="true">✅</span>
          <span>${words.length} 个词都复习完啦！</span>
          <span class="zh-hint">点「下一步」继续吧～</span>
        </div>
      `;
      return;
    }

    const options = buildReviewOptions(current);
    const two = getTierKey() === 'seed';
    session.review.locked = false;
    body.innerHTML = `
      <div class="sdr-review-top">
        <span class="sdr-review-count">${index + 1} / ${words.length}</span>
        <span class="sdr-review-tip zh-hint">听一听，点出正确的图片</span>
      </div>
      <button type="button" class="sdr-listen-btn" data-action="say-review">🔊 再听一遍 · Listen</button>
      <div class="sdr-options${two ? ' is-two' : ''}" data-current-word="${escAttr(current.word)}">
        ${options.map((option) => `
          <button type="button" class="sdr-option" data-action="option" data-word="${escAttr(option.word)}" aria-label="${escAttr(option.word)}">
            <span aria-hidden="true">${esc(option.emoji)}</span>
          </button>
        `).join('')}
      </div>
      <div id="sdrReviewFeedback" class="sdr-feedback" aria-live="polite"></div>
    `;
    if (shouldSpeak) speakText(current.word);
  }

  function answerReview(btn) {
    if (!session || !session.review || session.review.locked) return;
    const current = currentReviewWord();
    if (!current) return;
    const feedback = document.getElementById('sdrReviewFeedback');
    const picked = String(btn.dataset.word || '').toLowerCase();
    if (picked === String(current.word).toLowerCase()) {
      session.review.locked = true;
      btn.classList.add('correct');
      btn.disabled = true;
      if (feedback) {
        feedback.className = 'sdr-feedback good';
        feedback.textContent = `✅ Yes! ${current.word}`;
      }
      sfx('sfxCorrect');
      speakText(current.word);
      recordSrs({ id: `word:${current.word}`, correct: true });
      session.review.index += 1;
      setTimeout(() => {
        if (!isOpen() || !session || !session.review) return;
        renderReviewBody(true);
      }, 900);
    } else {
      btn.classList.add('wrong');
      if (feedback) {
        feedback.className = 'sdr-feedback try';
        feedback.textContent = '再试一次 · Try again';
      }
      sfx('sfxWrong');
      setTimeout(() => btn.classList.remove('wrong'), 420);
    }
  }

  // ---------------------------------------------------------
  // 事件绑定
  // ---------------------------------------------------------
  function bindStepEvents(stage) {
    // 阶段内容会局部重渲染，用事件委托保证新按钮也能响应。
    if (stage.dataset.sdrBound === '1') return;
    stage.dataset.sdrBound = '1';
    stage.addEventListener('click', (event) => {
      const target = event.target;
      const el = target && target.closest ? target.closest('[data-action]') : null;
      if (!el || !stage.contains(el)) return;
      handleAction(el.dataset.action, el);
    });
  }

  function handleAction(action, el) {
    if (!session) return;
    if (action === 'option') {
      answerReview(el);
      return;
    }
    if (action === 'say-review') {
      const current = currentReviewWord();
      if (current) speakText(current.word, el);
      return;
    }
    if (action === 'say-word') {
      if (session.newWord) speakText(session.newWord.word, el);
      return;
    }
    if (action === 'say-book') {
      if (session.book) speakText(session.book.page.text, el);
      return;
    }
    if (action === 'say-sentence') {
      if (session.sentence) speakText(session.sentence.text, el);
      return;
    }
    if (action === 'replay') {
      session.step = 0;
      session.openedAtFinish = false;
      session.review = null;
      session.newWord = null;
      session.book = null;
      session.sentence = null;
      session.newWordSeen = false;
      renderStep();
      return;
    }
    if (action === 'close') close();
  }

  // ---------------------------------------------------------
  // 初始化
  // ---------------------------------------------------------
  function init() {
    if (initialized) return;
    initialized = true;
    ensureOverlay();
    renderEntry();
    // 年龄档切换后重新计算入口的醒目程度（seed 更大）
    document.addEventListener('click', (event) => {
      const target = event.target;
      if (target && target.closest && target.closest('.age-btn')) {
        setTimeout(renderEntry, 0);
      }
    }, true);
  }

  window.SunnyDailyRitual = {
    STORAGE_KEY,
    TOTAL_STEPS,
    /* POLISH START */
    getStepCount: stepCount,
    /* POLISH END */
    init,
    renderEntry,
    open,
    close,
    getProgress: loadProgress,
    getMode: modeKey,
    isOpen
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
