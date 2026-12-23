/* STORY-UNITS START */
// Sunny Kids 英语乐园 - 故事化单元（Story Units）
// 每个主题一个 4 步小故事：单词 → 绘本 → 句型 → 跟读，完成得贴纸。
// 数据在 data-story-units.js（window.SunnyStoryUnitsData），进度存 sunny_story_units_v1。
// 独立模块，对外暴露 window.SunnyStoryUnits；不改动其它模块的状态。
(function () {
  'use strict';

  const STORAGE_KEY = 'sunny_story_units_v1';
  const STEP_TYPES = ['words', 'book', 'sentences', 'say'];
  const STEP_META = {
    words: { icon: '🔤', title: '主题单词', titleEn: 'Theme Words', hint: '点一点每个单词，听一听发音。' },
    book: { icon: '📖', title: '绘本时间', titleEn: 'Story Book', hint: '翻开一本和主题有关的小绘本。' },
    sentences: { icon: '💬', title: '句型朗读', titleEn: 'Sentence Time', hint: '听一听，再大声读一遍。' },
    say: { icon: '🎤', title: '跟我读', titleEn: 'Say It', hint: '听一遍，然后自己大声说出来。' }
  };
  const TIER_MAX_LEVEL = { seed: 1, starter: 2, explorer: 3 };
  const TIER_LABEL = { seed: '3–4岁亲子', starter: '4–5岁启蒙', explorer: '5–6岁进阶' };
  const PRAISE_EN = ['Great job!', 'You did it!', 'Super star!', 'Well done!'];

  let store = null;
  let activeThemeId = null;
  let lastFocusedCard = null;
  let heard = { words: {}, sentences: {} };
  let pendingReturn = null;
  let initialized = false;
  /* UI-POLISH：从故事里跳去绘本时，记住主题 + 步骤，返回时自动重开。 */
  const RETURN_KEY = 'sunny_story_return_v1';

  // ---------- 基础工具 ----------
  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function wordKey(word) {
    return String(word == null ? '' : word).trim().replace(/\s+/g, ' ').toLowerCase();
  }

  function itemLevel(item) {
    const value = Number(item && item.level);
    return Number.isFinite(value) && value >= 1 ? value : 2;
  }

  function getDataUnits() {
    const data = window.SunnyStoryUnitsData;
    return data && Array.isArray(data.units) ? data.units : [];
  }

  function getUnitData(themeId) {
    return getDataUnits().find((unit) => unit && unit.themeId === themeId) || null;
  }

  function getCategories() {
    try {
      if (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES)) return CATEGORIES;
    } catch (_) { /* app.js 未加载 */ }
    if (Array.isArray(window.CATEGORIES)) return window.CATEGORIES;
    return [];
  }

  function getCategory(themeId) {
    return getCategories().find((cat) => cat && cat.id === themeId) || null;
  }

  function getBookSets() {
    try {
      if (typeof BOOK_SETS !== 'undefined' && Array.isArray(BOOK_SETS)) return BOOK_SETS;
    } catch (_) { /* app.js 未加载 */ }
    if (Array.isArray(window.BOOK_SETS)) return window.BOOK_SETS;
    return [];
  }

  // ---------- 年龄档 ----------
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

  function isAllowed(level) {
    if (typeof window.contentAllowed === 'function') {
      try { return window.contentAllowed(level); } catch (_) { /* fall through */ }
    }
    return itemLevel({ level }) <= getMaxLevel();
  }

  // ---------- 进度存储 ----------
  function loadStore() {
    let parsed = null;
    try {
      parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
    } catch (_) {
      parsed = null;
    }
    store = {};
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return;
    Object.keys(parsed).forEach((themeId) => {
      const entry = parsed[themeId];
      if (!entry || typeof entry !== 'object') return;
      const doneSteps = Array.isArray(entry.doneSteps)
        ? entry.doneSteps.filter((type, idx, list) => STEP_TYPES.indexOf(type) >= 0 && list.indexOf(type) === idx)
        : [];
      doneSteps.sort((a, b) => STEP_TYPES.indexOf(a) - STEP_TYPES.indexOf(b));
      store[themeId] = {
        doneSteps,
        completedAt: typeof entry.completedAt === 'string' ? entry.completedAt : null
      };
    });
  }

  function saveStore() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) { /* 隐私模式等场景忽略 */ }
    if (window.SunnyFamily && typeof window.SunnyFamily.scheduleAutoPush === 'function') {
      try { window.SunnyFamily.scheduleAutoPush(); } catch (_) { /* ignore */ }
    }
  }

  function getProgress(themeId) {
    if (!store) loadStore();
    if (!store[themeId]) return { doneSteps: [], completedAt: null };
    return store[themeId];
  }

  function ensureProgress(themeId) {
    if (!store) loadStore();
    if (!store[themeId]) store[themeId] = { doneSteps: [], completedAt: null };
    return store[themeId];
  }

  function isStepDone(themeId, type) {
    return getProgress(themeId).doneSteps.indexOf(type) >= 0;
  }

  function markStepDone(themeId, type) {
    if (!themeId || STEP_TYPES.indexOf(type) < 0) return false;
    const progress = ensureProgress(themeId);
    if (progress.doneSteps.indexOf(type) >= 0) return false;
    progress.doneSteps.push(type);
    progress.doneSteps.sort((a, b) => STEP_TYPES.indexOf(a) - STEP_TYPES.indexOf(b));
    let justCompleted = false;
    if (!progress.completedAt && STEP_TYPES.every((step) => progress.doneSteps.indexOf(step) >= 0)) {
      progress.completedAt = new Date().toISOString();
      justCompleted = true;
    }
    saveStore();
    renderMount();
    if (justCompleted) {
      window.setTimeout(celebrate, 320);
    }
    return true;
  }

  // ---------- 内容解析（缺数据时优雅跳过） ----------
  function sortByTier(items) {
    const target = getMaxLevel();
    return items
      .map((item, index) => ({ item, index }))
      .sort((a, b) => {
        const diff = Math.abs(itemLevel(a.item) - target) - Math.abs(itemLevel(b.item) - target);
        return diff !== 0 ? diff : a.index - b.index;
      })
      .map((entry) => entry.item);
  }

  function resolveWords(cat, preferred) {
    if (!cat || !Array.isArray(cat.items)) return [];
    const seen = {};
    const visible = [];
    cat.items.forEach((item) => {
      if (!item || !item.word || !isAllowed(itemLevel(item))) return;
      const key = wordKey(item.word);
      if (!key || seen[key]) return;
      seen[key] = true;
      visible.push(Object.assign({}, item, { level: itemLevel(item) }));
    });
    if (!visible.length) return [];

    const preferredItems = [];
    (Array.isArray(preferred) ? preferred : []).forEach((word) => {
      const key = wordKey(word);
      const match = visible.find((item) => wordKey(item.word) === key);
      if (match && preferredItems.indexOf(match) < 0) preferredItems.push(match);
    });

    const chosen = sortByTier(preferredItems).slice(0, 4);
    if (chosen.length < 4) {
      const rest = visible.filter((item) => chosen.indexOf(item) < 0);
      sortByTier(rest).forEach((item) => {
        if (chosen.length < 4) chosen.push(item);
      });
    }
    return chosen;
  }

  function resolveBook(bookIds) {
    const wanted = (Array.isArray(bookIds) ? bookIds : []).map(String);
    if (!wanted.length) return null;
    const sets = getBookSets().filter((set) => set && set.id && Array.isArray(set.pages) && set.pages.length && isAllowed(itemLevel(set)));
    const target = getMaxLevel();
    const candidates = [];
    wanted.forEach((id, order) => {
      const set = sets.find((entry) => entry.id === id);
      if (set) candidates.push({ set, order });
    });
    if (!candidates.length) return null;
    candidates.sort((a, b) => {
      const diff = Math.abs(itemLevel(a.set) - target) - Math.abs(itemLevel(b.set) - target);
      return diff !== 0 ? diff : a.order - b.order;
    });
    return candidates[0].set;
  }

  function resolveStep(raw, type, cat) {
    const rawStep = (Array.isArray(raw.steps) ? raw.steps : []).find((step) => step && step.type === type) || {};
    const meta = STEP_META[type];
    if (type === 'words') {
      const items = resolveWords(cat, rawStep.words);
      return { type, meta, available: items.length > 0, reason: items.length ? '' : '这个主题暂时没有适合本年龄档的单词。', items };
    }
    if (type === 'book') {
      const book = resolveBook(rawStep.bookIds);
      return { type, meta, available: !!book, reason: book ? '' : '这个主题暂时没有合适的绘本。', book };
    }
    if (type === 'sentences') {
      const items = (Array.isArray(rawStep.items) ? rawStep.items : []).filter((item) => item && item.en);
      return { type, meta, available: items.length > 0, reason: items.length ? '' : '暂时没有句型内容。', items };
    }
    const available = !!(rawStep && rawStep.en);
    return { type, meta, available, reason: available ? '' : '暂时没有跟读句子。', say: available ? rawStep : null };
  }

  function resolveUnit(raw) {
    if (!raw || !raw.themeId) return null;
    const cat = getCategory(raw.themeId);
    return {
      themeId: raw.themeId,
      title: raw.title || raw.themeId,
      titleZh: raw.titleZh || '',
      intro: raw.intro || { en: '', zh: '' },
      reward: raw.reward || { emoji: '⭐', name: '小星星贴纸' },
      icon: (cat && cat.icon) || '📚',
      name: (cat && cat.name) || raw.titleZh || raw.themeId,
      category: cat,
      steps: STEP_TYPES.map((type) => resolveStep(raw, type, cat))
    };
  }

  function getVisibleCategoryIds() {
    const ids = {};
    if (typeof window.getVisibleCategories === 'function') {
      try {
        window.getVisibleCategories().forEach((cat) => { ids[cat.id] = true; });
        return ids;
      } catch (_) { /* fall through */ }
    }
    getCategories().forEach((cat) => {
      const items = Array.isArray(cat.items) ? cat.items : [];
      if (items.some((item) => isAllowed(itemLevel(item)))) ids[cat.id] = true;
    });
    return ids;
  }

  function getVisibleUnits() {
    const ids = getVisibleCategoryIds();
    return getDataUnits()
      .filter((raw) => raw && ids[raw.themeId])
      .map(resolveUnit)
      .filter(Boolean);
  }

  // ---------- 朗读 / 音效（复用 app.js） ----------
  function speakSafe(text) {
    const clean = String(text == null ? '' : text).trim();
    if (!clean) return;
    if (typeof window.speak === 'function') {
      try { window.speak(clean); return; } catch (_) { /* fall through */ }
    }
    if ('speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function') {
      try {
        const utter = new window.SpeechSynthesisUtterance(clean);
        utter.lang = 'en-US';
        utter.rate = 0.85;
        window.speechSynthesis.speak(utter);
      } catch (_) { /* ignore */ }
    }
  }

  function playSfx(kind) {
    const fn = kind === 'correct' ? window.sfxCorrect : window.sfxPop;
    if (typeof fn === 'function') {
      try { fn(); } catch (_) { /* ignore */ }
    }
  }

  function celebrate() {
    playSfx('correct');
    if (typeof window.launchConfetti === 'function') {
      try { window.launchConfetti(); } catch (_) { /* ignore */ }
    }
    speakSafe(PRAISE_EN[Math.floor(Math.random() * PRAISE_EN.length)]);
  }

  // ---------- 打开现有绘本 tab ----------
  /* UI-POLISH START：记录返回位置，读完绘本回到「主题单词」时自动重开故事。 */
  function readPendingReturn() {
    try {
      const raw = window.sessionStorage ? window.sessionStorage.getItem(RETURN_KEY) : '';
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.themeId !== 'string' || !parsed.themeId) return null;
      return {
        themeId: parsed.themeId,
        stepType: typeof parsed.stepType === 'string' && parsed.stepType ? parsed.stepType : 'book'
      };
    } catch (_) {
      return null;
    }
  }

  function savePendingReturn(data) {
    pendingReturn = data;
    try {
      if (window.sessionStorage) window.sessionStorage.setItem(RETURN_KEY, JSON.stringify(data));
    } catch (_) { /* 隐私模式静默降级 */ }
  }

  function clearPendingReturn() {
    pendingReturn = null;
    try {
      if (window.sessionStorage) window.sessionStorage.removeItem(RETURN_KEY);
    } catch (_) { /* noop */ }
  }
  /* UI-POLISH END */

  function openBook(bookId) {
    try {
      if (typeof window.switchTab !== 'function') return false;
      if (typeof state === 'undefined') return false;
      const sets = typeof window.getVisibleBookSets === 'function' ? window.getVisibleBookSets() : getBookSets();
      const set = sets.find((entry) => entry && entry.id === bookId);
      if (!set) return false;
      state.bookSetId = set.id;
      state.bookPageIdx = 0;
      window.switchTab('book');
      if (typeof window.renderBookSetBar === 'function') window.renderBookSetBar();
      if (typeof window.renderBookPage === 'function') window.renderBookPage();
      return true;
    } catch (_) {
      return false;
    }
  }

  // ---------- 主题入口条 ----------
  function renderMount() {
    const mount = document.getElementById('storyUnitsMount');
    if (!mount) return;
    const units = getVisibleUnits();
    if (!units.length) {
      mount.innerHTML = '';
      return;
    }
    const cards = units.map((unit) => {
      const progress = getProgress(unit.themeId);
      const doneCount = STEP_TYPES.filter((type) => progress.doneSteps.indexOf(type) >= 0).length;
      const done = !!progress.completedAt;
      return `
        <button type="button" class="su-theme-card${done ? ' is-done' : ''}" data-su-theme="${escapeHtml(unit.themeId)}"
          aria-label="打开${escapeHtml(unit.name)}主题小故事">
          <span class="su-theme-icon" aria-hidden="true">${escapeHtml(unit.icon)}</span>
          <span class="su-theme-name">${escapeHtml(unit.name)}</span>
          <span class="su-theme-cta">📖 主题小故事</span>
          <span class="su-theme-progress">${doneCount}/4${done ? ' ⭐' : ''}</span>
        </button>`;
    }).join('');
    mount.innerHTML = `
      <div class="su-strip-head">
        <h3 class="su-strip-title">📖 主题小故事 <span class="su-strip-title-en">Theme Stories</span></h3>
        <p class="su-strip-sub zh-hint">选一个主题，听小故事，完成 4 个小任务，收集专属贴纸！</p>
      </div>
      <div class="su-strip-row" role="group" aria-label="主题小故事">${cards}</div>`;
  }

  // ---------- 故事单元弹层 ----------
  function ensureOverlay() {
    let overlay = document.getElementById('storyUnitOverlay');
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.id = 'storyUnitOverlay';
    overlay.className = 'su-overlay hidden';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'suTitle');
    overlay.innerHTML = `
      <div class="su-backdrop" data-su-action="close"></div>
      <div class="su-sheet" role="document">
        <div class="su-sheet-inner" id="suSheetInner"></div>
      </div>`;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', onOverlayClick);
    return overlay;
  }

  function stepStatus(step, progress) {
    if (progress.doneSteps.indexOf(step.type) >= 0) return 'done';
    return step.available ? 'ready' : 'skip';
  }

  function renderStepBody(step, done) {
    if (step.type === 'words') {
      if (!step.items.length) return '';
      const chips = step.items.map((item) => {
        const isHeard = !!heard.words[wordKey(item.word)];
        const visual = item.colorHex
          ? `<span class="su-word-swatch" style="background:${escapeHtml(item.colorHex)}"></span>`
          : `<span class="su-word-emoji" aria-hidden="true">${escapeHtml(item.emoji || '🔊')}</span>`;
        return `
          <button type="button" class="su-word-chip${isHeard ? ' is-heard' : ''}" data-su-action="speak-word"
            data-word="${escapeHtml(item.word)}">
            ${visual}
            <span class="su-word-en">${escapeHtml(item.word)}</span>
            <span class="su-word-zh zh-hint">${escapeHtml(item.zh || '')}</span>
          </button>`;
      }).join('');
      return `
        <div class="su-word-grid">${chips}</div>
        <p class="su-step-note">${done ? '✅ 这一步完成啦！' : '点一点每个单词，全部听完就会打勾 ✓'}</p>`;
    }

    if (step.type === 'book') {
      const book = step.book;
      if (!book || !Array.isArray(book.pages) || !book.pages.length) return '';
      const first = book.pages[0] || {};
      return `
        <div class="su-book-card">
          <span class="su-book-icon" aria-hidden="true">${escapeHtml(book.icon || '📖')}</span>
          <div class="su-book-info">
            <strong class="su-book-name">${escapeHtml(book.name || book.id)}</strong>
            <span class="su-book-meta">${book.pages.length} 页 · ${book.level ? `L${book.level}` : '绘本'}</span>
            <p class="su-book-line">${escapeHtml(first.text || '')} <span class="su-book-line-zh zh-hint">${escapeHtml(first.zh || '')}</span></p>
          </div>
          <div class="su-book-actions">
            <button type="button" class="su-btn su-btn-soft" data-su-action="speak-book" data-book="${escapeHtml(book.id)}">🔊 听第一页</button>
            <button type="button" class="su-btn su-btn-primary" data-su-action="open-book" data-book="${escapeHtml(book.id)}">📖 打开绘本</button>
          </div>
        </div>
        <p class="su-step-note">${done ? '✅ 这一步完成啦！' : '点「打开绘本」去读整本，回来继续下一步。'}</p>`;
    }

    if (step.type === 'sentences') {
      if (!step.items.length) return '';
      const rows = step.items.map((item, index) => {
        const isHeard = !!heard.sentences[index];
        return `
          <li class="su-sentence${isHeard ? ' is-heard' : ''}">
            <div class="su-sentence-text">
              <p class="su-sentence-en">${escapeHtml(item.en)}</p>
              <p class="su-sentence-zh zh-hint">${escapeHtml(item.zh || '')}</p>
            </div>
            <button type="button" class="su-btn su-btn-soft" data-su-action="speak-sentence" data-index="${index}">🔊 听一听</button>
          </li>`;
      }).join('');
      return `
        <ul class="su-sentence-list">${rows}</ul>
        <p class="su-step-note">${done ? '✅ 这一步完成啦！' : '两句都听完就会打勾 ✓，也可以跟着大声读。'}</p>`;
    }

    const say = step.say || {};
    if (!say.en) return '';
    return `
      <div class="su-say-card">
        <p class="su-say-en">${escapeHtml(say.en || '')}</p>
        <p class="su-say-zh zh-hint">${escapeHtml(say.zh || '')}</p>
        <p class="su-say-tip">💡 ${escapeHtml(say.tip || '')}</p>
        <div class="su-say-actions">
          <button type="button" class="su-btn su-btn-soft" data-su-action="speak-say">🔊 听一遍</button>
          <button type="button" class="su-btn su-btn-primary" data-su-action="done-step" data-step="say">🎤 我读好啦 ✓</button>
        </div>
      </div>
      <p class="su-step-note">${done ? '✅ 这一步完成啦！' : '大声读出来，然后点「我读好啦」。'}</p>`;
  }

  function renderStepCard(step, index, progress) {
    const status = stepStatus(step, progress);
    const done = status === 'done';
    const check = done ? '✓' : status === 'skip' ? '⏭' : '○';
    let body;
    if (status === 'skip') {
      body = `<div class="su-skip-box">
           <span class="su-skip-icon" aria-hidden="true">⏭</span>
           <p class="su-skip-text">${escapeHtml(step.reason)}</p>
           <button type="button" class="su-btn su-btn-ghost" data-su-action="skip-step" data-step="${step.type}">跳过这一步 · Skip</button>
         </div>`;
    } else if (done && !step.available) {
      // 之前跳过过，后来数据仍不可用：只显示已完成，避免去渲染不存在的内容。
      body = `<div class="su-skip-box is-done">
           <span class="su-skip-icon" aria-hidden="true">✅</span>
           <p class="su-skip-text">这一步已跳过 · Skipped</p>
         </div>`;
    } else {
      body = renderStepBody(step, done);
    }
    return `
      <article class="su-step su-step-${step.type} is-${status}" data-step="${step.type}">
        <header class="su-step-head">
          <span class="su-step-icon" aria-hidden="true">${step.meta.icon}</span>
          <div class="su-step-titles">
            <h3 class="su-step-title">${index + 1}. ${step.meta.title} <span class="su-step-title-en">${step.meta.titleEn}</span></h3>
            <p class="su-step-hint">${done ? '完成啦！Well done!' : step.meta.hint}</p>
          </div>
          <span class="su-step-check" aria-hidden="true">${check}</span>
        </header>
        <div class="su-step-body">${body}</div>
      </article>`;
  }

  function renderOverlay() {
    const overlay = ensureOverlay();
    const inner = overlay.querySelector('#suSheetInner');
    const raw = getUnitData(activeThemeId);
    if (!inner || !raw) return;
    const unit = resolveUnit(raw);
    if (!unit) return;
    const progress = getProgress(unit.themeId);
    const doneCount = STEP_TYPES.filter((type) => progress.doneSteps.indexOf(type) >= 0).length;
    const allDone = doneCount === STEP_TYPES.length;
    const sheet = overlay.querySelector('.su-sheet');
    const scrollTop = sheet ? sheet.scrollTop : 0;

    const stepsHtml = unit.steps.map((step, index) => renderStepCard(step, index, progress)).join('');
    const celebration = allDone
      ? `<section class="su-celebrate" aria-live="polite">
           <div class="su-celebrate-stars" aria-hidden="true">⭐ ⭐ ⭐ ⭐ ⭐</div>
           <div class="su-reward">
             <span class="su-reward-emoji" aria-hidden="true">${escapeHtml(unit.reward.emoji)}</span>
             <span class="su-reward-name">${escapeHtml(unit.reward.name)}</span>
           </div>
           <h3 class="su-celebrate-title">You did it! 你做到啦！</h3>
           <p class="su-celebrate-sub">Great job! 你完成了「${escapeHtml(unit.titleZh || unit.title)}」小故事！</p>
           <div class="su-celebrate-actions">
             <button type="button" class="su-btn su-btn-soft" data-su-action="speak-praise">🔊 听鼓励</button>
             <button type="button" class="su-btn su-btn-primary" data-su-action="close">回到单词 ➡️</button>
           </div>
         </section>`
      : '';

    inner.innerHTML = `
      <header class="su-head">
        <button type="button" class="su-close" data-su-action="close" aria-label="关闭故事单元">✕</button>
        <span class="su-head-icon" aria-hidden="true">${escapeHtml(unit.icon)}</span>
        <div class="su-head-text">
          <h2 id="suTitle" class="su-head-title">${escapeHtml(unit.title)} <span class="su-head-title-zh zh-hint">${escapeHtml(unit.titleZh)}</span></h2>
          <div class="su-head-meta">
            <span class="su-progress-pill">${doneCount} / ${STEP_TYPES.length}</span>
            <span class="su-tier-pill">${escapeHtml(TIER_LABEL[getTierKey()] || '')}</span>
            <span class="su-theme-pill">${escapeHtml(unit.name)}</span>
          </div>
        </div>
        <button type="button" class="su-btn su-btn-soft su-intro-speak" data-su-action="speak-intro">🔊 听故事</button>
      </header>
      <section class="su-intro">
        <p class="su-intro-en">${escapeHtml(unit.intro.en || '')}</p>
        <p class="su-intro-zh zh-hint">${escapeHtml(unit.intro.zh || '')}</p>
      </section>
      <div class="su-steps">${stepsHtml}</div>
      ${celebration}`;

    if (sheet) sheet.scrollTop = scrollTop;
  }

  function open(themeId, sourceEl) {
    if (!getUnitData(themeId)) return false;
    /* UI-POLISH START：如果是读完绘本回来，落回原来的步骤。 */
    const restore = pendingReturn && pendingReturn.themeId === themeId ? pendingReturn : null;
    if (pendingReturn && !restore) clearPendingReturn();
    /* UI-POLISH END */
    activeThemeId = themeId;
    heard = { words: {}, sentences: {} };
    lastFocusedCard = sourceEl || document.activeElement;
    const overlay = ensureOverlay();
    renderOverlay();
    overlay.classList.remove('hidden');
    document.body.classList.add('su-open');
    playSfx('pop');
    /* UI-POLISH START */
    if (restore) {
      clearPendingReturn();
      setTimeout(() => {
        const stepEl = overlay.querySelector(`.su-step-${restore.stepType}`);
        if (stepEl && typeof stepEl.scrollIntoView === 'function') {
          try { stepEl.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (_) { stepEl.scrollIntoView(); }
        }
      }, 80);
    }
    /* UI-POLISH END */
    const closeBtn = overlay.querySelector('.su-close');
    if (closeBtn && typeof closeBtn.focus === 'function') {
      try { closeBtn.focus({ preventScroll: true }); } catch (_) { closeBtn.focus(); }
    }
    return true;
  }

  function close() {
    const overlay = document.getElementById('storyUnitOverlay');
    if (overlay) overlay.classList.add('hidden');
    document.body.classList.remove('su-open');
    activeThemeId = null;
    heard = { words: {}, sentences: {} };
    const source = lastFocusedCard;
    lastFocusedCard = null;
    if (source && typeof source.focus === 'function') {
      try { source.focus({ preventScroll: true }); } catch (_) { source.focus(); }
    }
  }

  // ---------- 交互 ----------
  function handleWord(buttonEl) {
    const word = buttonEl.dataset.word || '';
    speakSafe(word);
    heard.words[wordKey(word)] = true;
    buttonEl.classList.add('is-heard');
    const raw = getUnitData(activeThemeId);
    if (!raw || isStepDone(activeThemeId, 'words')) return;
    const step = resolveUnit(raw).steps.find((entry) => entry.type === 'words');
    if (!step || !step.items.length) return;
    const allHeard = step.items.every((item) => heard.words[wordKey(item.word)]);
    if (allHeard) {
      markStepDone(activeThemeId, 'words');
      renderOverlay();
    }
  }

  function handleSentence(buttonEl) {
    const index = Number(buttonEl.dataset.index);
    const raw = getUnitData(activeThemeId);
    if (!raw) return;
    const step = resolveUnit(raw).steps.find((entry) => entry.type === 'sentences');
    const item = step && step.items[index];
    if (!item) return;
    speakSafe(item.en);
    heard.sentences[index] = true;
    buttonEl.closest('.su-sentence').classList.add('is-heard');
    if (isStepDone(activeThemeId, 'sentences')) return;
    const allHeard = step.items.every((_, idx) => heard.sentences[idx]);
    if (allHeard) {
      markStepDone(activeThemeId, 'sentences');
      renderOverlay();
    }
  }

  function handleOpenBook(buttonEl) {
    const bookId = buttonEl.dataset.book || '';
    const raw = getUnitData(activeThemeId);
    const themeId = activeThemeId;
    const ok = openBook(bookId);
    markStepDone(themeId, 'book');
    if (ok) {
      /* UI-POLISH：保存主题 + 步骤，回到主题单词页时自动重开。 */
      savePendingReturn({ themeId, stepType: 'book' });
      close();
    } else {
      const unit = raw ? resolveUnit(raw) : null;
      const step = unit && unit.steps.find((entry) => entry.type === 'book');
      if (step && step.book && step.book.pages[0]) speakSafe(step.book.pages[0].text);
      renderOverlay();
    }
  }

  function onOverlayClick(event) {
    const target = event.target;
    if (!target || !target.closest) return;
    const actionEl = target.closest('[data-su-action]');
    if (!actionEl) return;
    const action = actionEl.dataset.suAction;
    if (action === 'close') {
      close();
      return;
    }
    if (!activeThemeId) return;

    if (action === 'speak-intro') {
      const raw = getUnitData(activeThemeId);
      const unit = raw ? resolveUnit(raw) : null;
      if (unit) speakSafe(unit.intro.en);
      return;
    }
    if (action === 'speak-word') {
      handleWord(actionEl);
      return;
    }
    if (action === 'speak-book') {
      const raw = getUnitData(activeThemeId);
      const unit = raw ? resolveUnit(raw) : null;
      const step = unit && unit.steps.find((entry) => entry.type === 'book');
      if (step && step.book && step.book.pages[0]) speakSafe(step.book.pages[0].text);
      return;
    }
    if (action === 'speak-sentence') {
      handleSentence(actionEl);
      return;
    }
    if (action === 'speak-say') {
      const raw = getUnitData(activeThemeId);
      const unit = raw ? resolveUnit(raw) : null;
      const step = unit && unit.steps.find((entry) => entry.type === 'say');
      if (step && step.say) speakSafe(step.say.en);
      return;
    }
    if (action === 'open-book') {
      handleOpenBook(actionEl);
      return;
    }
    if (action === 'done-step') {
      markStepDone(activeThemeId, actionEl.dataset.step || 'say');
      renderOverlay();
      return;
    }
    if (action === 'skip-step') {
      markStepDone(activeThemeId, actionEl.dataset.step || '');
      renderOverlay();
      return;
    }
    if (action === 'speak-praise') {
      speakSafe(PRAISE_EN[Math.floor(Math.random() * PRAISE_EN.length)]);
    }
  }

  // 年龄档切换后刷新入口与已打开的故事。
  function refresh() {
    renderMount();
    if (activeThemeId) renderOverlay();
  }

  function patchAgeTier() {
    if (!window.SunnyAgeTier || typeof window.SunnyAgeTier.set !== 'function' || window.__sunnyStoryUnitsAgePatched) return;
    const original = window.SunnyAgeTier.set;
    window.__sunnyStoryUnitsAgePatched = true;
    window.SunnyAgeTier.set = function (key) {
      const result = original.call(window.SunnyAgeTier, key);
      refresh();
      return result;
    };
  }

  // ---------- 初始化 ----------
  function init() {
    if (initialized || typeof document === 'undefined') return;
    initialized = true;
    loadStore();
    pendingReturn = readPendingReturn();
    renderMount();
    patchAgeTier();

    document.addEventListener('click', (event) => {
      const target = event.target;
      if (!target || !target.closest) return;
      const themeBtn = target.closest('[data-su-theme]');
      if (themeBtn) {
        open(themeBtn.dataset.suTheme, themeBtn);
        return;
      }
      if (target.closest('.age-btn')) window.setTimeout(refresh, 0);
      /* UI-POLISH START：读完绘本回到主题单词页时，自动重开刚才的故事。 */
      const tabBtn = target.closest('.tab-btn');
      if (tabBtn && pendingReturn && tabBtn.dataset.tab === 'words') {
        const themeId = pendingReturn.themeId;
        window.setTimeout(() => open(themeId), 60);
        return;
      }
      /* UI-POLISH END */
      if (tabBtn && activeThemeId) close();
    }, false);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && activeThemeId) close();
    });
  }

  // ---------- 对外接口 ----------
  window.SunnyStoryUnits = {
    STORAGE_KEY,
    init,
    refresh,
    renderMount,
    open,
    close,
    getUnit: (themeId) => resolveUnit(getUnitData(themeId)),
    getUnits: () => getDataUnits().map(resolveUnit).filter(Boolean),
    getVisibleUnits,
    getProgress,
    isStepDone,
    markStepDone,
    getTierKey,
    getMaxLevel,
    isAllowed
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
/* STORY-UNITS END */
