// Sunny Kids 英语乐园 - seed（3–4 岁亲子档）今日计划模板
// 4 个短任务：儿歌 1 首、TPR 3 个动作、亲子绘本 1 页、听音选图 5 题。
// 完成状态从各模块自己的 localStorage 读取：
//   sunny_songs_v1 / sunny_tpr_v1 / sunny_kids_book_passed / sunny_listen2_v1
// 今日基线保存在 sunny_seed_plan_v1（跨刷新恢复，第二天自动重置）。
// 独立模块：对外暴露 window.SunnySeedPlan；starter / explorer 不走这里。
(function () {
  'use strict';

  const STORAGE_KEY = 'sunny_seed_plan_v1';
  const SONGS_KEY = 'sunny_songs_v1';
  const TPR_KEY = 'sunny_tpr_v1';
  const BOOK_KEY = 'sunny_kids_book_passed';
  const LISTEN2_KEY = 'sunny_listen2_v1';

  let baselineState = null;
  let observersBound = false;

  // ---------- 基础工具 ----------
  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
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
      if (window.localStorage) window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_) { /* 隐私模式静默降级 */ }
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

  function isSeed() {
    return getTierKey() === 'seed';
  }

  function getAppState() {
    try {
      if (typeof state !== 'undefined' && state) return state;
    } catch (_) { /* app.js 未加载 */ }
    return null;
  }

  // ---------- 各模块进度读取 ----------
  function songsTotal() {
    const data = readJson(SONGS_KEY, null);
    if (!data || typeof data !== 'object') return 0;
    const plays = data.plays && typeof data.plays === 'object' ? data.plays : data;
    return Object.keys(plays).reduce((sum, key) => {
      const value = plays[key];
      if (typeof value === 'number') return sum + Math.max(0, Number(value) || 0);
      if (value && typeof value === 'object') return sum + Math.max(0, Number(value.count) || 0);
      return sum;
    }, 0);
  }

  function tprTotal() {
    const data = readJson(TPR_KEY, null);
    if (!data || typeof data !== 'object') return 0;
    return Object.keys(data).reduce((sum, key) => {
      const value = data[key];
      if (typeof value === 'number') return sum + Math.max(0, Number(value) || 0);
      if (value && typeof value === 'object') return sum + Math.max(0, Number(value.count) || 0);
      return sum;
    }, 0);
  }

  function bookTotal() {
    const data = readJson(BOOK_KEY, null);
    if (!data || typeof data !== 'object') return 0;
    return Object.keys(data).filter((key) => Boolean(data[key])).length;
  }

  function listen2Stats() {
    const data = readJson(LISTEN2_KEY, null);
    const day = data && data.days && typeof data.days === 'object' ? data.days[todayKey()] : null;
    return {
      questions: Math.max(0, Math.floor(Number(day && day.questions) || 0)),
      correct: Math.max(0, Math.floor(Number(day && day.correct) || 0)),
      rounds: Math.max(0, Math.floor(Number(day && day.rounds) || 0))
    };
  }

  // ---------- 今日基线（完成状态持久化） ----------
  function loadBaseline() {
    const today = todayKey();
    const raw = readJson(STORAGE_KEY, null);
    if (raw && raw.dateKey === today && raw.baseline && typeof raw.baseline === 'object') {
      baselineState = {
        dateKey: today,
        baseline: {
          songs: Math.max(0, Number(raw.baseline.songs) || 0),
          tpr: Math.max(0, Number(raw.baseline.tpr) || 0),
          book: Math.max(0, Number(raw.baseline.book) || 0)
        },
        bonusClaimed: Boolean(raw.bonusClaimed)
      };
      return baselineState;
    }
    baselineState = {
      dateKey: today,
      baseline: { songs: songsTotal(), tpr: tprTotal(), book: bookTotal() },
      bonusClaimed: false
    };
    writeJson(STORAGE_KEY, baselineState);
    return baselineState;
  }

  function saveBaseline() {
    if (baselineState) writeJson(STORAGE_KEY, baselineState);
  }

  // ---------- 4 个任务 ----------
  function getTasks() {
    loadBaseline();
    const base = baselineState.baseline;
    const songsDelta = Math.max(0, songsTotal() - base.songs);
    const tprDelta = Math.max(0, tprTotal() - base.tpr);
    const bookDelta = Math.max(0, bookTotal() - base.book);
    const l2 = listen2Stats();

    return [
      {
        id: 'songs',
        icon: '🎵',
        title: '儿歌时间 · Sing along',
        desc: '和宝宝一起听 1 首 L1 儿歌',
        cur: Math.min(songsDelta, 1),
        target: 1,
        unit: ' 首',
        done: songsDelta >= 1,
        action: openSongs
      },
      {
        id: 'tpr',
        icon: '🕺',
        title: '动作时间 · Move with me',
        desc: '跟着英语指令做 3 个动作',
        cur: Math.min(tprDelta, 3),
        target: 3,
        unit: ' 个',
        done: tprDelta >= 3,
        action: openTpr
      },
      {
        id: 'book',
        icon: '📖',
        title: '亲子绘本 · Read together',
        desc: '一起读 1 页 L1 亲子小绘本',
        cur: Math.min(bookDelta, 1),
        target: 1,
        unit: ' 页',
        done: bookDelta >= 1,
        action: openBook
      },
      {
        id: 'listen2',
        icon: '👂',
        title: '听音选图 · Listen & tap',
        desc: '听单词，点出正确的大图卡（5 题）',
        cur: Math.min(l2.questions, 5),
        target: 5,
        unit: ' 题',
        done: l2.questions >= 5,
        action: openListen2
      }
    ];
  }

  // ---------- 入口动作 ----------
  function openSongs() {
    if (window.SunnySongs && typeof window.SunnySongs.open === 'function') {
      window.SunnySongs.open();
      return;
    }
    const btn = document.getElementById('songsEntryBtn');
    if (btn) btn.click();
  }

  function openTpr() {
    if (window.SunnyTPR && typeof window.SunnyTPR.open === 'function') {
      window.SunnyTPR.open();
      return;
    }
    const btn = document.getElementById('tprEntryBtn');
    if (btn) btn.click();
  }

  function openBook() {
    let sets = [];
    if (typeof window.getVisibleBookSets === 'function') sets = window.getVisibleBookSets() || [];
    const l1 = sets.filter((set) => Number(set.level) === 1);
    const target = l1[0] || sets[0];
    const appState = getAppState();
    if (target && appState) {
      appState.bookSetId = target.id;
      appState.bookPageIdx = 0;
    }
    if (typeof window.switchTab === 'function') window.switchTab('book');
  }

  function openListen2() {
    if (typeof window.switchTab === 'function') window.switchTab('quiz');
    if (typeof window.setQuizMode === 'function') window.setQuizMode('listen');
  }

  // ---------- 渲染 ----------
  function markStreakToday() {
    const today = todayKey();
    let days = readJson('sunny_kids_streak_days', []);
    if (!Array.isArray(days)) days = [];
    if (!days.includes(today)) {
      days.push(today);
      writeJson('sunny_kids_streak_days', days);
    }
    const appState = getAppState();
    if (appState && Array.isArray(appState.streakDays) && !appState.streakDays.includes(today)) {
      appState.streakDays.push(today);
    }
  }

  function celebrateAllDone() {
    if (!baselineState || baselineState.bonusClaimed) return;
    baselineState.bonusClaimed = true;
    saveBaseline();
    if (typeof window.addStars === 'function') window.addStars(5);
    if (typeof window.launchConfetti === 'function') window.launchConfetti();
    if (typeof window.speak === 'function') window.speak('Super star!');
    markStreakToday();
  }

  function renderCard(task) {
    const pct = Math.min(100, Math.round((task.cur / Math.max(1, task.target)) * 100));
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `seed-task-card ${task.done ? 'done' : ''}`;
    card.innerHTML = `
      <span class="seed-task-top">
        <span class="seed-task-icon" aria-hidden="true">${task.icon}</span>
        <span class="seed-task-badge">${task.done ? '已完成 ✓' : `${task.cur} / ${task.target}${task.unit}`}</span>
      </span>
      <span class="seed-task-title">${task.title}</span>
      <span class="seed-task-desc zh-hint">${task.desc}</span>
      <span class="seed-task-bar"><span class="seed-task-bar-fill" style="width:${pct}%"></span></span>
      <span class="seed-task-go">${task.done ? '再去玩一次 →' : '去完成 →'}</span>
    `;
    card.addEventListener('click', () => {
      if (typeof window.sfxPop === 'function') window.sfxPop();
      task.action();
    });
    return card;
  }

  function render() {
    if (!isSeed()) return false;

    const tasks = getTasks();
    const doneCount = tasks.filter((task) => task.done).length;
    const allDone = doneCount === tasks.length;

    // 日期 + 当前档位标签（原 renderPlanPanel 的这部分会被本模板提前接管）
    const dateLabel = document.getElementById('planDateLabel');
    if (dateLabel) {
      const now = new Date();
      const weekNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
      let planLabel = '3–4岁亲子模式';
      if (window.SunnyAgeTier && typeof window.SunnyAgeTier.profile === 'function') {
        try {
          planLabel = window.SunnyAgeTier.profile().planLabel || planLabel;
        } catch (_) { /* ignore */ }
      }
      dateLabel.textContent = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 · ${weekNames[now.getDay()]} · ${planLabel}`;
    }

    // Hero 进度
    const fill = document.getElementById('planOverallFill');
    const overall = document.getElementById('planOverallText');
    if (fill) fill.style.width = `${Math.round((doneCount / tasks.length) * 100)}%`;
    if (overall) overall.textContent = `${doneCount} / ${tasks.length}`;

    const titleEl = document.getElementById('planStatusTitle');
    const subEl = document.getElementById('planStatusSub');
    if (titleEl) {
      titleEl.textContent = allDone
        ? '🎉 今天的亲子小任务全部完成！'
        : doneCount > 0
          ? `真棒！已经完成 ${doneCount} 个亲子小任务`
          : '今天和宝宝一起玩 4 个小任务吧！';
    }
    if (subEl) {
      subEl.textContent = allDone
        ? '已点亮今日打卡并获得 +5 星星，去贴纸屋看看吧～'
        : `完成全部 ${tasks.length} 个任务点亮今日打卡，还差 ${tasks.length - doneCount} 个`;
    }

    // 任务卡
    const grid = document.getElementById('dailyTasksGrid');
    if (grid) {
      grid.classList.add('seed-plan-grid');
      grid.innerHTML = '';
      if (allDone) {
        const celebrate = document.createElement('div');
        celebrate.className = 'seed-plan-celebrate';
        celebrate.innerHTML = `
          <span class="seed-plan-celebrate-emoji" aria-hidden="true">🎉</span>
          <span>
            <strong>全部完成啦！</strong>
            <span class="zh-hint">你和宝宝今天都太棒了！</span>
          </span>
        `;
        grid.appendChild(celebrate);
      }
      tasks.forEach((task) => grid.appendChild(renderCard(task)));
    }

    if (allDone) celebrateAllDone();

    if (typeof window.renderStreakCalendar === 'function') window.renderStreakCalendar();
    if (typeof window.renderStickerHouse === 'function') window.renderStickerHouse();

    bindObservers();
    return true;
  }

  // ---------- 从儿歌 / TPR 浮层返回时自动刷新 ----------
  function refreshIfVisible() {
    if (!isSeed()) return;
    const panel = document.getElementById('tab-plan');
    if (!panel || !panel.classList.contains('active')) return;
    if (typeof window.renderPlanPanel === 'function') window.renderPlanPanel();
  }

  function bindObservers() {
    if (observersBound || typeof MutationObserver === 'undefined') return;
    observersBound = true;
    ['songsView', 'tprOverlay'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new MutationObserver(() => {
        if (el.classList.contains('hidden')) refreshIfVisible();
      });
      observer.observe(el, { attributes: true, attributeFilter: ['class'] });
    });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) refreshIfVisible();
    });
  }

  // ---------- 对外接口 ----------
  window.SunnySeedPlan = {
    STORAGE_KEY,
    render,
    getTasks,
    songsTotal,
    tprTotal,
    bookTotal,
    listen2Stats
  };
})();
