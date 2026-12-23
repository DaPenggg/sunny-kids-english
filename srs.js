/* Sunny SRS · 艾宾浩斯间隔复习引擎 (PHASE2-SRS)
 * 纯原生 JS，无网络请求，数据保存在 localStorage 的 sunny_srs_v1。
 * 对外接口：window.SunnySRS
 *   record({ id, correct })  记录一次学习/答题（correct 省略表示只听看一遍）
 *   getDueItems() / getDueCount() / getItem(id) / getStats() / init()
 * 条目 id 示例：word:cat、letter:A、sentence:I see a cat.、book:zoo:3
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'sunny_srs_v1';
  const VERSION = 1;
  // stage 0..5 对应间隔：当天、1 天、2 天、4 天、7 天、15 天
  const INTERVALS = [0, 1, 2, 4, 7, 15];
  const MAX_STAGE = INTERVALS.length - 1;
  const DAY_MS = 24 * 60 * 60 * 1000;
  const SESSION_CAP = 8;
  const PRAISE = ['Great job!', 'Awesome!', 'Super star!', 'Well done!', 'You did it!'];

  /* B2-SRSAGE START */
  // ===== SRS 分龄策略（M8） =====
  // seed:     3–4 岁不排队列、不显示复习入口与到期徽章（上限 0）。
  // starter:  4–5 岁每日最多 8 条，卡片只给 2 个选项。
  // explorer: 5–6 岁每日最多 15 条，卡片可给 4 个选项，间隔略微拉长。
  const AGE_TIERS = {
    seed:     { dailyCap: 0,  intervalScale: 0,   maxOptions: 2 },
    starter:  { dailyCap: 8,  intervalScale: 1,   maxOptions: 2 },
    explorer: { dailyCap: 15, intervalScale: 1.5, maxOptions: 4 }
  };
  const AGE_LEVEL_KEY = 'sunny_kids_age_level';

  function getAgeTierKey() {
    if (typeof window !== 'undefined' && window.SunnyAgeTier && typeof window.SunnyAgeTier.get === 'function') {
      try {
        const key = window.SunnyAgeTier.get();
        if (key && AGE_TIERS[key]) return key;
      } catch (_) {}
    }
    try {
      const stored = window.localStorage ? window.localStorage.getItem(AGE_LEVEL_KEY) : null;
      if (stored && AGE_TIERS[stored]) return stored;
    } catch (_) {}
    return 'starter';
  }

  function getAgePolicy() {
    return AGE_TIERS[getAgeTierKey()] || AGE_TIERS.starter;
  }

  function srsDisabled() {
    return getAgePolicy().dailyCap <= 0;
  }

  function capOptions(count) {
    const max = getAgePolicy().maxOptions;
    if (!max) return count;
    return Math.max(2, Math.min(count, max));
  }
  /* B2-SRSAGE END */

  let store = null;
  let session = null;
  let advanceTimer = null;
  let initialized = false;

  // ---------------------------------------------------------
  // Storage
  // ---------------------------------------------------------
  function emptyStore() {
    return { version: VERSION, items: {} };
  }

  function toCount(value) {
    const n = Math.floor(Number(value) || 0);
    return n > 0 ? n : 0;
  }

  function clampStage(value) {
    const n = Math.floor(Number(value) || 0);
    return Math.max(0, Math.min(MAX_STAGE, n));
  }

  function normalizeStoredItem(id, raw) {
    return {
      id,
      seen: toCount(raw.seen),
      correct: toCount(raw.correct),
      wrong: toCount(raw.wrong),
      stage: clampStage(raw.stage),
      dueAt: Number(raw.dueAt) || Date.now(),
      lastAt: Number(raw.lastAt) || Date.now()
    };
  }

  function load() {
    if (store) return store;
    store = emptyStore();
    try {
      const raw = window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null;
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object' && parsed.items && typeof parsed.items === 'object') {
        Object.keys(parsed.items).forEach((id) => {
          const item = parsed.items[id];
          if (item && typeof item === 'object') store.items[id] = normalizeStoredItem(id, item);
        });
      }
    } catch (_) {
      store = emptyStore();
    }
    return store;
  }

  function save() {
    try {
      if (window.localStorage) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) {
      // 隐私模式或空间不足时静默降级为内存存储
    }
  }

  function intervalMs(stage) {
    /* B2-SRSAGE START */
    const scale = getAgePolicy().intervalScale;
    return Math.round(INTERVALS[clampStage(stage)] * DAY_MS * (scale > 0 ? scale : 1));
    /* B2-SRSAGE END */
  }

  function normalizeId(raw) {
    const id = String(raw == null ? '' : raw).trim();
    if (!id) return '';
    if (id.indexOf('word:') === 0) return `word:${id.slice(5).trim().toLowerCase()}`;
    if (id.indexOf('letter:') === 0) return `letter:${id.slice(7).trim().toUpperCase()}`;
    return id;
  }

  // ---------------------------------------------------------
  // Core: record + due queue
  // ---------------------------------------------------------
  function record(payload) {
    load();
    /* B2-SRSAGE START */
    if (srsDisabled()) return null; // seed 档不新增条目
    /* B2-SRSAGE END */
    if (!payload) return null;
    const id = normalizeId(payload.id);
    if (!id) return null;

    const now = Date.now();
    const hasResult = payload.correct === true || payload.correct === false;
    let item = store.items[id];
    const isNew = !item;

    if (isNew) {
      item = { id, seen: 0, correct: 0, wrong: 0, stage: 0, dueAt: now, lastAt: now };
      store.items[id] = item;
    }

    item.seen += 1;
    item.lastAt = now;

    if (hasResult) {
      if (payload.correct) {
        item.correct += 1;
        item.stage = Math.min(MAX_STAGE, item.stage + 1);
        item.dueAt = now + intervalMs(item.stage);
      } else {
        item.wrong += 1;
        item.stage = Math.max(0, item.stage - 1);
        item.dueAt = now; // 答错：降一级，当天重排
      }
    } else if (isNew) {
      item.dueAt = now; // stage 0：当天即可复习
    }

    save();
    refreshBadge();
    return item;
  }

  function getDueItems() {
    load();
    /* B2-SRSAGE START */
    if (srsDisabled()) return []; // seed 档没有到期队列
    /* B2-SRSAGE END */
    const now = Date.now();
    return Object.keys(store.items)
      .map((id) => store.items[id])
      .filter((item) => item && Number(item.dueAt) <= now)
      .sort((a, b) => a.dueAt - b.dueAt || b.stage - a.stage || a.id.localeCompare(b.id));
  }

  function getDueCount() {
    return getDueItems().length;
  }

  function getItem(id) {
    load();
    return store.items[normalizeId(id)] || null;
  }

  function getStats() {
    load();
    const items = Object.keys(store.items).map((id) => store.items[id]);
    return {
      total: items.length,
      due: getDueItems().length,
      mastered: items.filter((item) => item.stage >= MAX_STAGE).length
    };
  }

  // ---------------------------------------------------------
  // Small helpers
  // ---------------------------------------------------------
  function el(id) {
    return typeof document !== 'undefined' ? document.getElementById(id) : null;
  }

  function esc(text) {
    return String(text == null ? '' : text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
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

  function pickOne(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function speakText(text, buttonEl) {
    const clean = String(text || '').trim();
    if (!clean) return;
    if (typeof window.speak === 'function') {
      try {
        window.speak(clean, null, buttonEl ? { buttonEl } : {});
        return;
      } catch (_) {
        // 继续尝试系统语音
      }
    }
    try {
      if (window.speechSynthesis && typeof window.SpeechSynthesisUtterance === 'function') {
        window.speechSynthesis.cancel();
        const utterance = new window.SpeechSynthesisUtterance(clean);
        utterance.lang = 'en-US';
        utterance.rate = 0.85;
        window.speechSynthesis.speak(utterance);
      }
    } catch (_) {
      // 无语音环境时静默
    }
  }

  function sfx(name) {
    const fn = window[name];
    if (typeof fn === 'function') {
      try { fn(); } catch (_) { /* noop */ }
    }
  }

  function confetti() {
    if (typeof window.launchConfetti === 'function') {
      try { window.launchConfetti(); } catch (_) { /* noop */ }
    }
  }

  // ---------------------------------------------------------
  // Content lookup (reuse app.js data when available)
  // ---------------------------------------------------------
  function findWordMeta(word) {
    const key = String(word || '').toLowerCase();
    if (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES)) {
      for (const cat of CATEGORIES) {
        for (const item of cat.items || []) {
          if (String(item.word || '').toLowerCase() === key) {
            return { en: item.word, zh: item.zh || '', emoji: item.emoji || '📘' };
          }
        }
      }
    }
    if (typeof ALPHABET !== 'undefined' && Array.isArray(ALPHABET)) {
      for (const item of ALPHABET) {
        if (String(item.word || '').toLowerCase() === key) {
          return { en: item.word, zh: item.zh || '', emoji: item.emoji || '📘' };
        }
      }
    }
    return { en: word, zh: '', emoji: '📘' };
  }

  function findSentenceMeta(text) {
    if (typeof SENTENCES !== 'undefined' && Array.isArray(SENTENCES)) {
      const found = SENTENCES.find((s) => String(s.text || '').toLowerCase() === String(text || '').toLowerCase());
      if (found) return found;
    }
    return null;
  }

  function findBookPage(setId, pageIdx) {
    if (typeof BOOK_SETS !== 'undefined' && Array.isArray(BOOK_SETS)) {
      const set = BOOK_SETS.find((s) => s.id === setId);
      if (set && set.pages && set.pages[pageIdx]) return { set, page: set.pages[pageIdx] };
    }
    return null;
  }

  function getWordPool() {
    const out = [];
    const seen = {};
    const push = (en, zh, emoji) => {
      const key = String(en || '').toLowerCase();
      if (!key || seen[key]) return;
      seen[key] = true;
      out.push({ en, zh: zh || '', emoji: emoji || '📘' });
    };
    if (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES)) {
      CATEGORIES.forEach((cat) => (cat.items || []).forEach((item) => push(item.word, item.zh, item.emoji)));
    }
    if (typeof ALPHABET !== 'undefined' && Array.isArray(ALPHABET)) {
      ALPHABET.forEach((item) => push(item.word, item.zh, item.emoji));
    }
    load();
    Object.keys(store.items).forEach((id) => {
      if (id.indexOf('word:') === 0) push(id.slice(5), '', '📘');
    });
    return out;
  }

  function getSentencePool() {
    const out = [];
    const seen = {};
    const push = (text, zh, emoji) => {
      const key = String(text || '').toLowerCase();
      if (!key || seen[key]) return;
      seen[key] = true;
      out.push({ en: text, zh: zh || '', emoji: emoji || '💬' });
    };
    if (typeof SENTENCES !== 'undefined' && Array.isArray(SENTENCES)) {
      SENTENCES.forEach((s) => push(s.text, s.zh, s.emoji));
    }
    load();
    Object.keys(store.items).forEach((id) => {
      if (id.indexOf('sentence:') === 0) push(id.slice(9), '', '💬');
    });
    return out;
  }

  function describeItem(item) {
    const id = String(item.id || '');
    const kind = id.split(':')[0];

    if (kind === 'word') {
      const meta = findWordMeta(id.slice(5));
      return {
        kind,
        id,
        en: meta.en,
        zh: meta.zh,
        emoji: meta.emoji,
        tag: '听一听，选出正确的英文单词 · Listen & pick the word',
        promptHtml: `
          <div class="review-prompt-emoji">${esc(meta.emoji)}</div>
          <div class="review-prompt-zh">${esc(meta.zh || '')}</div>
        `,
        optionPool: getWordPool().map((x) => x.en),
        optionCount: 4
      };
    }

    if (kind === 'letter') {
      const letter = id.slice(7);
      const alpha = (typeof ALPHABET !== 'undefined' && Array.isArray(ALPHABET))
        ? ALPHABET.find((a) => a.letter === letter)
        : null;
      return {
        kind,
        id,
        en: letter,
        zh: alpha ? alpha.zh : '',
        emoji: alpha ? alpha.emoji : '🔤',
        tag: '听一听，选出正确的字母 · Listen & pick the letter',
        promptHtml: `
          <div class="srs-prompt-letter">${esc(letter)}${esc(alpha ? alpha.lower : letter.toLowerCase())}</div>
          <div class="review-prompt-zh">${esc(alpha ? `${alpha.word} · ${alpha.zh}` : '')}</div>
        `,
        optionPool: (typeof ALPHABET !== 'undefined' && Array.isArray(ALPHABET)) ? ALPHABET.map((a) => a.letter) : ['A', 'B', 'C', 'D'],
        optionCount: 4
      };
    }

    if (kind === 'sentence') {
      const text = id.slice(9);
      const meta = findSentenceMeta(text);
      return {
        kind,
        id,
        en: meta ? meta.text : text,
        zh: meta ? meta.zh : '',
        emoji: meta ? meta.emoji : '💬',
        tag: '听一听，选出正确的英文句子 · Listen & pick the sentence',
        promptHtml: `
          <div class="review-prompt-emoji">${esc(meta ? meta.emoji : '💬')}</div>
          <div class="review-prompt-zh">${esc(meta ? meta.zh : '')}</div>
        `,
        optionPool: getSentencePool().map((x) => x.en),
        optionCount: 3
      };
    }

    if (kind === 'book') {
      const rest = id.slice(5);
      const sep = rest.lastIndexOf(':');
      const setId = sep >= 0 ? rest.slice(0, sep) : rest;
      const pageIdx = sep >= 0 ? Number(rest.slice(sep + 1)) : 0;
      const found = findBookPage(setId, pageIdx);
      const page = found ? found.page : null;
      const pageTexts = found ? found.set.pages.map((p) => p.text) : [];
      return {
        kind,
        id,
        en: page ? page.text : '',
        zh: page ? page.zh : '',
        emoji: page && page.scene ? page.scene.split(' ')[0] : '📖',
        tag: '绘本复习，选出正确的英文句子 · Pick the book sentence',
        promptHtml: `
          <div class="review-prompt-emoji">${esc(page && page.scene ? page.scene.split(' ')[0] : '📖')}</div>
          <div class="review-prompt-zh">${esc(page ? page.zh : '')}</div>
        `,
        optionPool: pageTexts,
        optionCount: 3
      };
    }

    const fallback = id.slice(id.indexOf(':') + 1);
    return {
      kind: 'item',
      id,
      en: fallback,
      zh: '',
      emoji: '📘',
      tag: '选出正确的内容 · Pick the right one',
      promptHtml: `<div class="review-prompt-emoji">📘</div>`,
      optionPool: [fallback],
      optionCount: 2
    };
  }

  function buildOptions(info) {
    const answer = String(info.en || '');
    const options = [answer];
    /* B2-SRSAGE START */
    // 低龄档最多 2 个选项，高龄档保留 3–4 个（见 AGE_TIERS.maxOptions）。
    const optionCount = capOptions(info.optionCount || 2);
    /* B2-SRSAGE END */
    const unique = shuffle(info.optionPool || []).filter((text) => {
      const value = String(text || '').trim();
      return value && options.every((o) => o.toLowerCase() !== value.toLowerCase());
    });
    unique.forEach((text) => {
      if (options.length < optionCount) options.push(text);
    });
    ['apple', 'cat', 'sun', 'book'].forEach((text) => {
      if (options.length < optionCount && options.every((o) => o.toLowerCase() !== text)) options.push(text);
    });
    return shuffle(options);
  }

  function stageDots(stage) {
    let html = '';
    for (let i = 0; i <= MAX_STAGE; i++) {
      html += `<span class="srs-stage-dot${i <= stage ? ' on' : ''}"></span>`;
    }
    return html;
  }

  // ---------------------------------------------------------
  // Review session UI
  // ---------------------------------------------------------
  function openReview() {
    load();
    /* B2-SRSAGE START */
    if (srsDisabled()) return; // seed 档不打开复习
    const dailyCap = getAgePolicy().dailyCap;
    const due = getDueItems().slice(0, dailyCap > 0 ? dailyCap : SESSION_CAP);
    /* B2-SRSAGE END */
    session = {
      queue: due,
      index: 0,
      correct: 0,
      wrong: 0,
      answeredCount: 0,
      answered: false,
      requeued: {}
    };
    const modal = el('srsModal');
    if (modal) modal.classList.remove('hidden');
    renderQuestion();
  }

  function closeReview() {
    if (advanceTimer) {
      clearTimeout(advanceTimer);
      advanceTimer = null;
    }
    const modal = el('srsModal');
    if (modal) modal.classList.add('hidden');
    if (typeof window.stopAllSpeech === 'function') {
      try { window.stopAllSpeech(); } catch (_) { /* noop */ }
    }
    session = null;
    refreshBadge();
  }

  function renderQuestion() {
    if (!session) return;
    const body = el('srsBody');
    const feedback = el('srsFeedback');
    const pill = el('srsProgressPill');
    if (!body) return;
    if (feedback) {
      feedback.textContent = '';
      feedback.className = 'quiz-feedback';
    }
    if (session.queue.length === 0) {
      renderEmpty();
      return;
    }
    if (session.index >= session.queue.length) {
      renderSummary();
      return;
    }

    if (pill) pill.textContent = `${session.index + 1} / ${session.queue.length}`;
    const item = session.queue[session.index];
    session.answered = false;
    const info = describeItem(item);

    body.innerHTML = `
      <div class="srs-question">
        ${info.promptHtml}
        <span class="review-prompt-tag">${esc(info.tag)}</span>
        <div class="review-options" id="srsOptions"></div>
        <div class="srs-question-actions">
          <button id="srsSpeakBtn" class="action-btn secondary small" type="button">🔊 再听一听 · Listen</button>
          <span class="srs-stage-dots" title="记忆等级 · Memory level">${stageDots(item.stage)}</span>
        </div>
      </div>
    `;

    const speakBtn = el('srsSpeakBtn');
    if (speakBtn) {
      speakBtn.addEventListener('click', () => {
        sfx('sfxPop');
        speakText(info.en, speakBtn);
      });
    }
    setTimeout(() => {
      if (session && session.queue[session.index] === item) speakText(info.en);
    }, 260);

    const optionsEl = el('srsOptions');
    buildOptions(info).forEach((text) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'review-option';
      btn.textContent = text;
      btn.addEventListener('click', () => answerQuestion(btn, text, info, item));
      optionsEl.appendChild(btn);
    });
  }

  function answerQuestion(btn, picked, info, item) {
    if (!session || session.answered) return;
    session.answered = true;
    session.answeredCount += 1;
    const isRight = String(picked).toLowerCase() === String(info.en).toLowerCase();
    const updated = record({ id: item.id, correct: isRight });

    const optionBtns = document.querySelectorAll('#srsOptions .review-option');
    optionBtns.forEach((b) => {
      b.disabled = true;
      if (String(b.textContent).toLowerCase() === String(info.en).toLowerCase()) b.classList.add('correct');
    });
    if (!isRight) btn.classList.add('wrong');

    const feedback = el('srsFeedback');
    if (isRight) {
      session.correct += 1;
      sfx('sfxCorrect');
      confetti();
      const praise = pickOne(PRAISE);
      const nextLabel = updated && updated.stage > 0 ? `${INTERVALS[updated.stage]} 天后再复习 · Next in ${INTERVALS[updated.stage]} days` : '今天再复习一次 · One more today';
      if (feedback) {
        feedback.className = 'quiz-feedback good';
        feedback.innerHTML = `🌟 ${esc(praise)} 太棒了！<span class="srs-next-hint">${esc(nextLabel)}</span> <button id="srsNextBtn" class="action-btn primary small" type="button">下一个 · Next ➡️</button>`;
      }
      speakText(praise);
    } else {
      session.wrong += 1;
      sfx('sfxWrong');
      if (!session.requeued[item.id]) {
        session.requeued[item.id] = true;
        session.queue.push(item); // 答错的内容本轮末尾再出现一次
      }
      if (feedback) {
        feedback.className = 'quiz-feedback try';
        feedback.innerHTML = `💪 没关系！正确答案是「${esc(info.en)}」 <button id="srsNextBtn" class="action-btn primary small" type="button">再试一次 · Try again ➡️</button>`;
      }
      speakText(info.en);
    }

    const nextBtn = el('srsNextBtn');
    if (nextBtn) nextBtn.addEventListener('click', goNext);
    if (advanceTimer) clearTimeout(advanceTimer);
    advanceTimer = setTimeout(goNext, isRight ? 2000 : 2800);
  }

  function goNext() {
    if (advanceTimer) {
      clearTimeout(advanceTimer);
      advanceTimer = null;
    }
    if (!session) return;
    session.index += 1;
    renderQuestion();
  }

  function renderEmpty() {
    const body = el('srsBody');
    const pill = el('srsProgressPill');
    if (pill) pill.textContent = '0 / 0';
    if (!body) return;
    body.innerHTML = `
      <div class="review-done srs-summary">
        <div class="review-done-emoji">🌞</div>
        <h4>今天没有到期的复习 · Nothing due today</h4>
        <p>先去学几个新单词或读一本绘本，明天再来复习吧！</p>
        <button id="srsDoneBtn" class="action-btn primary" type="button">继续学习 · Keep learning ✓</button>
      </div>
    `;
    const done = el('srsDoneBtn');
    if (done) done.addEventListener('click', closeReview);
  }

  function renderSummary() {
    if (!session) return;
    const body = el('srsBody');
    const feedback = el('srsFeedback');
    const pill = el('srsProgressPill');
    if (feedback) {
      feedback.textContent = '';
      feedback.className = 'quiz-feedback';
    }
    if (pill) pill.textContent = '完成 ✓ Done';
    const total = session.answeredCount;
    const rate = total ? Math.round((session.correct / total) * 100) : 0;
    const stars = Math.max(1, Math.min(5, Math.round(rate / 20)));
    if (body) {
      body.innerHTML = `
        <div class="review-done srs-summary">
          <div class="review-done-emoji">🎉</div>
          <h4>今日复习完成 · All done today!</h4>
          <p>答对 ${session.correct} / ${total} 题${session.wrong ? `，有 ${session.wrong} 个内容今天会再出现一次` : '，太厉害啦'}！</p>
          <div class="srs-summary-stars">${'⭐'.repeat(stars)}</div>
          <button id="srsDoneBtn" class="action-btn primary" type="button">太棒啦 · Great ✓</button>
        </div>
      `;
      const done = el('srsDoneBtn');
      if (done) done.addEventListener('click', closeReview);
    }
    sfx('sfxCorrect');
    confetti();
    speakText('Great job!');
    refreshBadge();
  }

  // ---------------------------------------------------------
  // Badge + init
  // ---------------------------------------------------------
  function refreshBadge() {
    /* B2-SRSAGE START */
    // seed 档：入口与到期徽章都不出现，徽章固定为 0。
    if (srsDisabled()) {
      const seedBadge = el('srsDueBadge');
      if (seedBadge) {
        seedBadge.textContent = '0';
        seedBadge.classList.add('is-zero');
      }
      const seedBtn = el('srsReviewBtn');
      if (seedBtn) {
        seedBtn.classList.add('hidden');
        seedBtn.classList.remove('has-due');
        seedBtn.setAttribute('aria-label', '复习 · Review');
      }
      return;
    }
    /* B2-SRSAGE END */
    const badge = el('srsDueBadge');
    if (!badge) return;
    const due = getDueCount();
    badge.textContent = String(due);
    badge.classList.toggle('is-zero', due === 0);
    const btn = el('srsReviewBtn');
    if (btn) {
      btn.classList.toggle('has-due', due > 0);
      btn.setAttribute('aria-label', due > 0 ? `复习 ${due} 个 · Review ${due}` : '复习 · Review');
    }
  }

  function bindUi() {
    const openBtn = el('srsReviewBtn');
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        sfx('sfxPop');
        openReview();
      });
    }
    const closeBtn = el('srsCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeReview);
    const backdrop = el('srsBackdrop');
    if (backdrop) backdrop.addEventListener('click', closeReview);

    if (typeof document !== 'undefined') {
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && session) closeReview();
      });
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) refreshBadge();
      });
      window.addEventListener('focus', refreshBadge);
      window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEY) {
          store = null;
          refreshBadge();
        }
      });
    }
  }

  function init() {
    load();
    if (initialized) {
      refreshBadge();
      return;
    }
    initialized = true;
    bindUi();
    refreshBadge();
  }

  window.SunnySRS = {
    STORAGE_KEY,
    INTERVALS: INTERVALS.slice(),
    init,
    record,
    getItem,
    getAllItems: () => {
      load();
      return Object.keys(store.items).map((id) => store.items[id]);
    },
    getDueItems,
    getDueCount,
    getStats,
    refreshBadge,
    openReview,
    closeReview
  };

  /* B2-SRSAGE START */
  // 供家长中心 / 调试读取当前年龄档的 SRS 策略。
  window.SunnySRS.getAgePolicy = () => Object.assign({ tier: getAgeTierKey() }, getAgePolicy());
  /* B2-SRSAGE END */

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})();
