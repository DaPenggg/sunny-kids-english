// Sunny Kids 英语乐园 - 世界路径（World Path）
// 独立模块：对外暴露 window.SunnyWorldPath，不复制任何学习业务逻辑。
// 进度只读取既有数据：
//   sunny_kids_map_stars   -> 主题闯关星星（app.js 的 state.mapStars）
//   sunny_kids_book_passed -> 已通过绘本页（app.js 的 state.bookPassed）
//   sunny_srs_v1           -> 已接触过的单词（srs.js，seed 档不排队）
//   sunny_kids_stars       -> 星星总数（顶部小徽章）
// 本模块自己只保存「上次所在站点 + 滚动位置」到 sunny_world_path_v1。
(function () {
  'use strict';

  const STORAGE_KEY = 'sunny_world_path_v1';
  const STORAGE_VERSION = 1;
  const MAX_STATIONS = 24;
  /* UI-POLISH：世界路径 / 今日计划两个子视图的持久化键。 */
  const VIEW_KEY = 'sunny_plan_view_v1';

  const EN_NAMES = {
    animals: 'Animals',
    fruits: 'Fruits',
    colors: 'Colors',
    numbers: 'Numbers',
    school: 'School',
    actions: 'Actions',
    food: 'Food',
    vehicles: 'Vehicles',
    body: 'My Body',
    family: 'Family',
    weather: 'Weather',
    clothes: 'Clothes',
    home: 'My Home',
    feelings: 'Feelings'
  };

  const ISLAND_TINTS = [
    '#ffe8cc', '#ffd9e2', '#fff3b0', '#d8f3dc', '#dbeafe', '#ede9fe', '#fde2e4',
    '#cffafe', '#fef3c7', '#e0e7ff', '#dcfce7', '#fae8ff', '#ffedd5', '#e2f0d9'
  ];

  const DECOS = ['☁️', '🌳', '⭐', '🌈', '🪁', '🌼', '🐦', '🍄', '🦋', '🌻'];

  const state = {
    initialized: false,
    islands: [],
    currentIndex: -1,
    allCleared: false,
    planView: 'world',
    saved: loadSaved(),
    scrollTimer: null,
    hintTimer: null,
    continueTimer: null,
    els: {}
  };

  // ---------- 基础工具 ----------
  function bridge() {
    return window.SunnyWorldPathBridge || null;
  }

  function storageGet(key) {
    try {
      return window.localStorage ? window.localStorage.getItem(key) : null;
    } catch (_) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      if (!window.localStorage) return false;
      window.localStorage.setItem(key, value);
      return true;
    } catch (_) {
      return false;
    }
  }

  function loadSaved() {
    const fallback = { v: STORAGE_VERSION, lastStationId: '', scrollTop: 0, updatedAt: '' };
    const raw = storageGet(STORAGE_KEY);
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return fallback;
      const scrollTop = Number(parsed.scrollTop);
      return {
        v: STORAGE_VERSION,
        lastStationId: typeof parsed.lastStationId === 'string' ? parsed.lastStationId : '',
        scrollTop: Number.isFinite(scrollTop) && scrollTop > 0 ? Math.round(scrollTop) : 0,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : ''
      };
    } catch (_) {
      return fallback;
    }
  }

  function saveSaved(patch) {
    state.saved = Object.assign({}, state.saved, patch, {
      v: STORAGE_VERSION,
      updatedAt: new Date().toISOString()
    });
    storageSet(STORAGE_KEY, JSON.stringify(state.saved));
  }

  function englishName(id) {
    return EN_NAMES[id] || String(id || '').replace(/^\w/, (c) => c.toUpperCase());
  }

  // ---------- 岛与进度（全部来自既有数据） ----------
  function computeIslands() {
    const b = bridge();
    if (!b) return { islands: [], currentIndex: -1, allCleared: false };

    const categories = (b.categories() || []).slice(0, MAX_STATIONS);
    const mapStars = b.mapStars() || {};
    const bookPassed = b.bookPassed() || {};
    const bookPageWords = b.bookPageWords() || {};
    const srsItems = b.srsItems() || [];
    const passedKeys = Object.keys(bookPassed).filter((key) => bookPassed[key]);

    const islands = categories.map((cat, idx) => {
      const words = new Set((cat.words || []).map((w) => String(w).toLowerCase()));
      const practiced = new Set();

      srsItems.forEach((item) => {
        if (!item || typeof item.id !== 'string' || item.id.indexOf('word:') !== 0) return;
        const word = item.id.slice(5).trim().toLowerCase();
        if (words.has(word)) practiced.add(word);
      });

      passedKeys.forEach((key) => {
        const word = bookPageWords[key];
        if (word && words.has(String(word).toLowerCase())) practiced.add(String(word).toLowerCase());
      });

      const stars = Math.max(0, Math.min(3, Number(mapStars[cat.id]) || 0));
      const practicedCount = practiced.size;
      const wordCount = (cat.words || []).length;
      const progressPercent = wordCount > 0 ? Math.min(100, Math.round((practicedCount / wordCount) * 100)) : 0;
      return {
        id: cat.id,
        idx,
        name: cat.name,
        en: englishName(cat.id),
        icon: cat.icon,
        wordCount,
        stars,
        practicedCount,
        progressPercent,
        // 「有星」或「有内容完成」都算走过；不用另一套进度。
        cleared: stars > 0 || practicedCount > 0
      };
    });

    let currentIndex = islands.findIndex((island) => !island.cleared);
    const allCleared = islands.length > 0 && currentIndex === -1;

    islands.forEach((island, idx) => {
      if (island.cleared) island.status = 'cleared';
      else if (idx === currentIndex) island.status = 'current';
      else island.status = 'locked';
    });

    return { islands, currentIndex, allCleared };
  }

  // ---------- 「继续」：优先今日计划里未完成的任务，其次当前岛 ----------
  function getPlanNextTask() {
    const b = bridge();
    const tier = b && typeof b.ageTier === 'function' ? b.ageTier() : '';
    if (tier === 'seed' && window.SunnySeedPlan && typeof window.SunnySeedPlan.getTasks === 'function') {
      let tasks = [];
      try {
        tasks = window.SunnySeedPlan.getTasks() || [];
      } catch (_) {
        tasks = [];
      }
      const task = tasks.find((item) => item && !item.done && typeof item.action === 'function');
      return task ? { label: task.title || '亲子小任务', run: () => task.action() } : null;
    }

    const cards = document.querySelectorAll('#dailyTasksGrid .task-card');
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      if (card.classList.contains('done')) continue;
      const btn = card.querySelector('.task-go-btn');
      if (!btn) continue;
      const title = card.querySelector('.task-title');
      return {
        label: title ? title.textContent.trim() : '今日计划',
        run: () => btn.click()
      };
    }
    return null;
  }

  function currentIsland() {
    if (!state.islands.length) return null;
    if (state.currentIndex >= 0) return state.islands[state.currentIndex];
    return state.islands[state.islands.length - 1];
  }

  function updateContinue() {
    const nextEl = state.els.continueNext;
    if (!nextEl) return;
    const planTask = getPlanNextTask();
    if (planTask) {
      nextEl.textContent = `当前一步：${planTask.label}`;
      return;
    }
    const island = currentIsland();
    nextEl.textContent = island ? `当前一步：「${island.name}」岛 · ${island.en}` : '当前一步：今日计划 · Today Plan';
  }

  function handleContinueClick() {
    const b = bridge();
    if (b && typeof b.sfxPop === 'function') b.sfxPop();
    const planTask = getPlanNextTask();
    if (planTask) {
      planTask.run();
      return;
    }
    const island = currentIsland();
    if (island && b) {
      saveSaved({ lastStationId: island.id, scrollTop: state.els.track ? state.els.track.scrollTop : 0 });
      if (typeof b.openCategory === 'function') b.openCategory(island.id);
      if (typeof b.speak === 'function') b.speak(island.en);
      return;
    }
    if (b && typeof b.showTab === 'function') b.showTab('plan');
  }

  function watchPlanChanges() {
    if (typeof MutationObserver === 'undefined') return;
    const targets = [document.getElementById('planOverallText'), document.getElementById('dailyTasksGrid')];
    const observer = new MutationObserver(() => {
      if (state.continueTimer) clearTimeout(state.continueTimer);
      state.continueTimer = setTimeout(updateContinue, 160);
    });
    targets.forEach((el) => {
      if (el) {
        observer.observe(el, {
          childList: true,
          subtree: true,
          characterData: true,
          attributes: true,
          attributeFilter: ['class']
        });
      }
    });
    state.planObserver = observer;
  }

  // ---------- 渲染 ----------
  // UI-POLISH：卡片只展示星星与进度（进度环在 .wp-island-icon 上）。
  function badgeText(island) {
    if (island.status === 'locked') return '🔒';
    return `⭐ ${island.stars}/3`;
  }

  function ariaFor(island) {
    const learned = `已学习 ${island.practicedCount}/${island.wordCount} 个单词`;
    if (island.status === 'locked') {
      return `${island.name}岛 ${island.en}，还没有解锁，${learned}`;
    }
    const suffix = island.stars > 0 ? `，闯关获得 ${island.stars} 颗星` : '，已经走过';
    if (island.status === 'current') {
      return `${island.name}岛 ${island.en}，现在在这里，${learned}，点击出发`;
    }
    return `${island.name}岛 ${island.en}${suffix}，${learned}，点击重玩`;
  }

  function buildSun() {
    const sun = document.createElement('div');
    sun.className = 'wp-sun';
    sun.setAttribute('aria-hidden', 'true');
    const face = document.createElement('span');
    face.className = 'wp-sun-face';
    face.textContent = '😊';
    sun.appendChild(face);
    return sun;
  }

  function buildRow(island) {
    const row = document.createElement('div');
    row.className = `wp-row wp-row--${island.idx % 2 === 0 ? 'left' : 'right'}`;
    row.setAttribute('role', 'listitem');
    row.dataset.islandId = island.id;

    const deco = document.createElement('span');
    deco.className = `wp-deco wp-deco--${island.idx % 2 === 0 ? 'right' : 'left'}`;
    deco.setAttribute('aria-hidden', 'true');
    deco.style.top = `${16 + (island.idx % 3) * 20}%`;
    deco.style.animationDelay = `${(island.idx % 5) * -1.3}s`;
    deco.textContent = DECOS[island.idx % DECOS.length];
    row.appendChild(deco);

    const wrap = document.createElement('div');
    wrap.className = 'wp-island-wrap';

    if (island.status === 'current') wrap.appendChild(buildSun());

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `wp-island wp-island--${island.status}`;
    btn.dataset.islandId = island.id;
    btn.setAttribute('aria-label', ariaFor(island));
    if (island.status === 'locked') btn.setAttribute('aria-disabled', 'true');

    const icon = document.createElement('span');
    icon.className = 'wp-island-icon';
    icon.style.setProperty('--wp-tint', ISLAND_TINTS[island.idx % ISLAND_TINTS.length]);
    icon.style.setProperty('--wp-progress', String(island.progressPercent));
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = island.icon;

    const text = document.createElement('span');
    text.className = 'wp-island-text';
    const name = document.createElement('span');
    name.className = 'wp-island-name';
    name.textContent = island.name;
    const en = document.createElement('span');
    en.className = 'wp-island-en';
    en.textContent = island.en;

    // 学习完成度：来自已接触单词（SRS / 已通过绘本页），与闯关星星并列展示。
    const meter = document.createElement('span');
    meter.className = 'wp-island-meter';
    const meterBar = document.createElement('span');
    meterBar.className = 'wp-island-meter-bar';
    const meterFill = document.createElement('span');
    meterFill.className = 'wp-island-meter-fill';
    meterFill.style.width = `${island.progressPercent}%`;
    meterBar.appendChild(meterFill);
    const meterText = document.createElement('span');
    meterText.className = 'wp-island-meter-text';
    meterText.textContent = `${island.practicedCount}/${island.wordCount}`;
    meter.appendChild(meterBar);
    meter.appendChild(meterText);

    text.appendChild(name);
    text.appendChild(en);
    text.appendChild(meter);

    const badge = document.createElement('span');
    badge.className = 'wp-island-badge';
    badge.textContent = badgeText(island);

    btn.appendChild(icon);
    btn.appendChild(text);
    btn.appendChild(badge);
    wrap.appendChild(btn);
    row.appendChild(wrap);
    return row;
  }

  function buildFinishRow() {
    const row = document.createElement('div');
    row.className = 'wp-row wp-row--finish';
    row.setAttribute('role', 'listitem');

    const finish = document.createElement('div');
    finish.className = 'wp-finish';
    finish.appendChild(buildSun());

    const flag = document.createElement('div');
    flag.className = 'wp-finish-flag';
    flag.innerHTML = '<span class="wp-finish-emoji" aria-hidden="true">🏁</span>' +
      '<span class="wp-finish-text">全部走完啦！<small>All islands explored!</small></span>';
    finish.appendChild(flag);
    row.appendChild(finish);
    return row;
  }

  function restoreScroll(saved) {
    const track = state.els.track;
    if (!track) return;
    let top = Number(saved && saved.scrollTop) || 0;
    const lastId = saved && saved.lastStationId;
    if (lastId) {
      const row = track.querySelector(`[data-island-id="${lastId}"]`);
      if (row) top = Math.max(0, row.offsetTop - 12);
    }
    track.scrollTop = top;
  }

  function renderTrack(options) {
    const opts = options || {};
    const track = state.els.track;
    if (!track) return;
    const prevScroll = track.scrollTop;
    track.innerHTML = '';

    if (!state.islands.length) {
      /* UI-POLISH：空状态 = 小太阳 + 一句话 + 一个可点击的大按钮。 */
      const empty = document.createElement('div');
      empty.className = 'wp-empty';
      empty.innerHTML = `
        <span class="wp-empty-sun" aria-hidden="true">🌞</span>
        <p class="wp-empty-text">今天还没有小岛，先去今日计划看看吧。</p>
        <button type="button" class="wp-empty-btn">📅 去今日计划</button>
      `;
      track.appendChild(empty);
      return;
    }

    state.islands.forEach((island) => track.appendChild(buildRow(island)));
    if (state.allCleared) track.appendChild(buildFinishRow());

    if (opts.restore) restoreScroll(state.saved);
    else track.scrollTop = prevScroll;
  }

  function updateHeader() {
    const b = bridge();
    const cleared = state.islands.filter((island) => island.cleared).length;
    if (state.els.progress) {
      state.els.progress.textContent = `你已经走过 ${cleared} 个岛 · ${cleared} islands explored`;
    }
    if (state.els.stars) {
      const total = b && typeof b.stars === 'function' ? Number(b.stars()) || 0 : 0;
      state.els.stars.textContent = String(total);
    }
  }

  function refresh(options) {
    if (!state.initialized) return;
    const result = computeIslands();
    state.islands = result.islands;
    state.currentIndex = result.currentIndex;
    state.allCleared = result.allCleared;
    updateHeader();
    updateContinue();
    renderTrack(options);
  }

  // ---------- 交互 ----------
  function showHint(message) {
    const hint = state.els.hint;
    if (!hint) return;
    hint.textContent = message;
    hint.classList.add('is-visible');
    if (state.hintTimer) clearTimeout(state.hintTimer);
    state.hintTimer = setTimeout(() => {
      hint.classList.remove('is-visible');
    }, 2800);
  }

  function handleTrackClick(event) {
    const target = event.target;
    /* UI-POLISH：空状态按钮直接去今日计划。 */
    if (target && target.closest && target.closest('.wp-empty-btn')) {
      handleTodayClick();
      return;
    }
    const btn = target && target.closest ? target.closest('.wp-island') : null;
    if (!btn) return;
    const id = btn.dataset.islandId;
    const island = state.islands.find((item) => item.id === id);
    if (!island) return;
    const b = bridge();

    if (island.status === 'locked') {
      if (b && typeof b.sfxPop === 'function') b.sfxPop();
      btn.classList.remove('wp-island--nudge');
      void btn.offsetWidth;
      btn.classList.add('wp-island--nudge');
      showHint('先走过前面的小岛吧 · Walk the path first');
      return;
    }

    saveSaved({ lastStationId: island.id, scrollTop: state.els.track ? state.els.track.scrollTop : 0 });
    if (b) {
      if (typeof b.sfxPop === 'function') b.sfxPop();
      if (typeof b.openCategory === 'function') b.openCategory(island.id);
      if (typeof b.speak === 'function') b.speak(island.en);
    }
  }

  function handleTodayClick() {
    const b = bridge();
    if (b && typeof b.sfxPop === 'function') b.sfxPop();
    /* UI-POLISH：切到「今日计划」子视图（不再滚动高亮）。 */
    setPlanView('plan', { focusBack: true });
  }

  /* UI-POLISH START
     世界路径 = 默认首页视图；今日计划 = 第二个视图。
     同一个 tab 内用 hidden 切换，状态存 localStorage，刷新后恢复。 */
  function getViewEls() {
    return {
      world: document.getElementById('worldPathView'),
      plan: document.getElementById('planDetailView')
    };
  }

  function readSavedView() {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(VIEW_KEY) : '';
      return raw === 'plan' ? 'plan' : 'world';
    } catch (_) {
      return 'world';
    }
  }

  function setPlanView(view, options) {
    const opts = options || {};
    const els = getViewEls();
    if (!els.world || !els.plan) return;
    const next = view === 'plan' ? 'plan' : 'world';
    els.world.hidden = next !== 'world';
    els.plan.hidden = next !== 'plan';
    state.planView = next;
    if (opts.persist !== false) {
      try {
        if (window.localStorage) window.localStorage.setItem(VIEW_KEY, next);
      } catch (_) { /* 隐私模式静默降级 */ }
    }
    if (next === 'plan' && opts.focusBack) {
      const back = document.getElementById('planBackToWorldBtn');
      if (back && typeof back.focus === 'function') {
        try { back.focus({ preventScroll: true }); } catch (_) { back.focus(); }
      }
    }
  }

  function getPlanView() {
    return state.planView;
  }
  /* UI-POLISH END */

  function handleTrackScroll() {
    if (state.scrollTimer) clearTimeout(state.scrollTimer);
    state.scrollTimer = setTimeout(() => {
      saveSaved({ scrollTop: state.els.track ? state.els.track.scrollTop : 0 });
    }, 220);
  }

  // ---------- 初始化 ----------
  function buildSkeleton(root) {
    root.innerHTML = '';
    const section = document.createElement('section');
    section.className = 'world-path';
    section.setAttribute('aria-labelledby', 'wpTitle');
    section.innerHTML = `
      <div class="wp-head">
        <div class="wp-heading">
          <h2 class="wp-title" id="wpTitle"><span class="wp-title-globe" aria-hidden="true">🌍</span>世界路径<span class="wp-title-en">World Path</span></h2>
          <p class="wp-progress" id="wpProgress">你已经走过 0 个岛 · 0 islands explored</p>
        </div>
        <div class="wp-head-actions">
          <span class="wp-star-pill" title="我的星星 · My stars">⭐ <span class="wp-star-num" id="wpStarCount">0</span></span>
          <button class="wp-today-btn" id="wpTodayBtn" type="button">📅 今日计划<span class="wp-today-en">Today Plan</span></button>
        </div>
      </div>
      <button class="wp-continue-btn" id="wpContinueBtn" type="button">
        <span class="wp-continue-icon" aria-hidden="true">▶</span>
        <span class="wp-continue-copy">
          <span class="wp-continue-main">继续 <span class="wp-continue-en">Continue</span></span>
          <span class="wp-continue-next" id="wpContinueNext">下一个：今日计划 · Today Plan</span>
        </span>
        <span class="wp-continue-arrow" aria-hidden="true">➜</span>
      </button>
      <div class="wp-track-wrap">
        <div class="wp-track" id="wpTrack" role="list" aria-label="世界路径地图 · World Path map" tabindex="0"></div>
      </div>
      <p class="wp-hint" id="wpHint" role="status" aria-live="polite"></p>
    `;
    root.appendChild(section);

    state.els = {
      root,
      section,
      progress: section.querySelector('#wpProgress'),
      stars: section.querySelector('#wpStarCount'),
      track: section.querySelector('#wpTrack'),
      hint: section.querySelector('#wpHint'),
      todayBtn: section.querySelector('#wpTodayBtn'),
      continueBtn: section.querySelector('#wpContinueBtn'),
      continueNext: section.querySelector('#wpContinueNext')
    };
  }

  function init() {
    if (state.initialized) return;
    const root = document.getElementById('worldPathRoot');
    if (!root) return;
    buildSkeleton(root);
    state.els.track.addEventListener('click', handleTrackClick);
    state.els.track.addEventListener('scroll', handleTrackScroll, { passive: true });
    state.els.todayBtn.addEventListener('click', handleTodayClick);
    state.els.continueBtn.addEventListener('click', handleContinueClick);
    /* UI-POLISH START：恢复上次子视图，并绑定「返回世界」。 */
    setPlanView(readSavedView(), { persist: false });
    const backBtn = document.getElementById('planBackToWorldBtn');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        const b = bridge();
        if (b && typeof b.sfxPop === 'function') b.sfxPop();
        setPlanView('world');
      });
    }
    /* UI-POLISH END */
    state.initialized = true;
    refresh({ restore: true });
    watchPlanChanges();
  }

  window.SunnyWorldPath = {
    STORAGE_KEY,
    VIEW_KEY,
    init,
    refresh,
    setPlanView,
    getPlanView,
    // 调试 / 自动化测试读取用（不参与渲染逻辑）。
    getIslands: () => state.islands.map((island) => ({
      id: island.id,
      name: island.name,
      en: island.en,
      status: island.status,
      stars: island.stars,
      practiced: island.practicedCount,
      wordCount: island.wordCount,
      progress: island.progressPercent,
      cleared: island.cleared
    })),
    getSavedPosition: () => Object.assign({}, state.saved)
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})();
