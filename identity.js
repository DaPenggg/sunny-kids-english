// Sunny Kids 英语乐园 - 身份与成长（等级 / 护照 / 证书）
// 独立模块：对外暴露 window.SunnyIdentity，不改动共享学习状态。
// 只读取现有学习进度，把「展示状态」保存在 sunny_identity_v1：
//   { version, profiles: { [profileId]: { stamps: { 'theme:animals': '2026-12-24', ... },
//     certificates: [{ id, title, date, level, stamps, xp, name }], seenLevel } } }
// 读取的现有 key（只读）：
//   sunny_kids_stars / sunny_kids_map_stars / sunny_kids_book_passed / sunny_kids_stickers
//   sunny_srs_v1（或旧版 sunny_kids_srs）/ sunny_kids_streak_days / sunny_kids_daily
//   sunny_parent_streak / sunny_kids_age_level / sunny_kids_profiles_v1 / sunny_kids_active_profile_v1
// 等级表与 XP 规则在 data-badges.js（window.SUNNY_LEVELS / SUNNY_XP_RULES / SUNNY_MILESTONES）。
(function () {
  'use strict';

  if (window.SunnyIdentity) return; // 重复加载时只初始化一次

  // ===== 常量 =====
  const IDENTITY_KEY = 'sunny_identity_v1';
  const IDENTITY_VERSION = 1;

  const STARS_KEY = 'sunny_kids_stars';
  const AGE_KEY = 'sunny_kids_age_level';
  const MAP_STARS_KEY = 'sunny_kids_map_stars';
  const BOOK_PASSED_KEY = 'sunny_kids_book_passed';
  const STICKERS_KEY = 'sunny_kids_stickers';
  const STREAK_DAYS_KEY = 'sunny_kids_streak_days';
  const DAILY_KEY = 'sunny_kids_daily';
  const PARENT_STREAK_KEY = 'sunny_parent_streak';
  const SRS_KEYS = ['sunny_srs_v1', 'sunny_kids_srs'];
  const PROFILES_KEY = 'sunny_kids_profiles_v1';
  const ACTIVE_PROFILE_KEY = 'sunny_kids_active_profile_v1';

  const DEFAULT_NAME = '小太阳宝贝';
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

  // data-badges.js 未加载时的兜底（正常情况下不会用到）。
  const FALLBACK_LEVELS = [{ level: 1, zh: '小芽', en: 'Sprout', emoji: '🌱', xp: 0 }];
  const FALLBACK_XP_RULES = { star: 1, mapStar: 5, bookPage: 3, bookSet: 10, word: 1, reviewCorrect: 1, sticker: 4 };

  const els = {
    passport: null,
    cert: null,
    certStage: null,
    certMsg: null,
    certList: null
  };
  let currentCertId = '';
  let lastFocus = null;
  let refreshTimer = null;

  // ===== 小工具 =====
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function dateKey(d) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function todayKey() {
    return dateKey(new Date());
  }

  function esc(text) {
    return String(text == null ? '' : text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toCount(value) {
    const n = Math.floor(Number(value) || 0);
    return n > 0 ? n : 0;
  }

  // ===== 存储（隐私模式 / 坏数据都静默降级） =====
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

  function readJson(key, fallback) {
    const raw = storageGet(key);
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch (_) {
      return fallback;
    }
  }

  function readNumber(key) {
    const n = Number(storageGet(key));
    return Number.isFinite(n) && n > 0 ? n : 0;
  }

  function readPlainObject(key) {
    const value = readJson(key, null);
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  }

  function readList(key) {
    const value = readJson(key, null);
    return Array.isArray(value) ? value : [];
  }

  function countTruthy(map) {
    return Object.keys(map || {}).reduce((sum, key) => sum + (map[key] ? 1 : 0), 0);
  }

  function sumValues(map) {
    return Object.keys(map || {}).reduce((sum, key) => sum + Math.max(0, Math.floor(Number(map[key]) || 0)), 0);
  }

  // ===== sunny_identity_v1（仅展示状态，按当前宝宝档案分开保存） =====
  // 结构：{ version: 1, profiles: { [profileId]: { stamps, certificates, seenLevel } } }
  function getActiveProfileId() {
    return storageGet(ACTIVE_PROFILE_KEY) || 'default';
  }

  function loadIdentity() {
    const raw = readJson(IDENTITY_KEY, null);
    const root = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    const profileId = getActiveProfileId();
    let profiles = root.profiles && typeof root.profiles === 'object' && !Array.isArray(root.profiles) ? root.profiles : null;
    if (!profiles) {
      // 兼容早期扁平结构 { stamps, certificates, seenLevel }。
      profiles = root.stamps || root.certificates || root.seenLevel ? { [profileId]: root } : {};
    }
    const mine = profiles[profileId] && typeof profiles[profileId] === 'object' ? profiles[profileId] : {};
    const stamps = mine.stamps && typeof mine.stamps === 'object' && !Array.isArray(mine.stamps) ? mine.stamps : {};
    const certificates = Array.isArray(mine.certificates)
      ? mine.certificates.filter((c) => c && typeof c === 'object' && c.id)
      : [];
    return {
      version: IDENTITY_VERSION,
      profileId,
      stamps,
      certificates,
      seenLevel: toCount(mine.seenLevel)
    };
  }

  function saveIdentity(data) {
    const profileId = data.profileId || getActiveProfileId();
    const raw = readJson(IDENTITY_KEY, null);
    const root = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    let profiles = root.profiles && typeof root.profiles === 'object' && !Array.isArray(root.profiles) ? root.profiles : null;
    if (!profiles) profiles = root.stamps || root.certificates || root.seenLevel ? { [profileId]: root } : {};
    profiles[profileId] = {
      stamps: data.stamps || {},
      certificates: Array.isArray(data.certificates) ? data.certificates : [],
      seenLevel: toCount(data.seenLevel)
    };
    return storageSet(IDENTITY_KEY, JSON.stringify({ version: IDENTITY_VERSION, profiles }));
  }

  function markSeenLevel(level) {
    const data = loadIdentity();
    if (data.seenLevel >= level) return;
    data.seenLevel = level;
    saveIdentity(data);
  }

  // ===== 内容目录（复用 app.js / 内容包的全局数据） =====
  function getCatalog() {
    const categories = [];
    if (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES)) {
      CATEGORIES.forEach((cat) => {
        if (cat && cat.id) categories.push(cat);
      });
    }
    const books = [];
    if (typeof BOOK_SETS !== 'undefined' && Array.isArray(BOOK_SETS)) {
      BOOK_SETS.forEach((set) => {
        if (set && set.id && Array.isArray(set.pages) && set.pages.length) books.push(set);
      });
    }
    return { categories, books };
  }

  function contentLevel(item) {
    const n = Number(item && item.level);
    return Number.isFinite(n) && n >= 1 ? n : 2;
  }

  function getMaxContentLevel() {
    try {
      if (window.SunnyAgeTier && typeof window.SunnyAgeTier.profile === 'function') {
        const profile = window.SunnyAgeTier.profile();
        const n = Number(profile && profile.maxLevel);
        if (Number.isFinite(n) && n > 0) return n;
      }
    } catch (_) {}
    return 3;
  }

  function getAgeTierKey() {
    try {
      if (window.SunnyAgeTier && typeof window.SunnyAgeTier.get === 'function') {
        return window.SunnyAgeTier.get() || 'starter';
      }
    } catch (_) {}
    const stored = storageGet(AGE_KEY);
    return ['seed', 'starter', 'explorer'].includes(stored) ? stored : 'starter';
  }

  function getChildName() {
    try {
      const profiles = readJson(PROFILES_KEY, null);
      if (Array.isArray(profiles) && profiles.length) {
        const activeId = storageGet(ACTIVE_PROFILE_KEY);
        const found = profiles.find((p) => p && p.id === activeId) || profiles[0];
        if (found && found.name) return String(found.name);
      }
    } catch (_) {}
    return DEFAULT_NAME;
  }

  // 星星余额会因兑换贴纸而减少；用「余额 + 已兑换贴纸花费」还原累计获得的星星，
  // 保证兑换奖励不会让等级倒退。
  function getLifetimeStars(balance, ownedIds) {
    let catalog = [];
    if (typeof STICKERS !== 'undefined' && Array.isArray(STICKERS)) catalog = STICKERS;
    if (!catalog.length) return balance;
    const costById = {};
    catalog.forEach((sticker) => {
      if (sticker && sticker.id) costById[sticker.id] = Math.max(0, Number(sticker.cost) || 0);
    });
    const spent = (Array.isArray(ownedIds) ? ownedIds : []).reduce((sum, id) => sum + (costById[id] || 0), 0);
    return balance + spent;
  }

  // 合并新旧两个 SRS 存储（旧版 sunny_kids_srs 由 report.js/parent.js 读取）。
  function readSrsItems() {
    const merged = {};
    SRS_KEYS.forEach((key) => {
      const store = readJson(key, null);
      if (!store || typeof store !== 'object' || !store.items || typeof store.items !== 'object') return;
      Object.keys(store.items).forEach((id) => {
        const raw = store.items[id];
        if (!raw || typeof raw !== 'object') return;
        const prev = merged[id] || { seen: 0, correct: 0, wrong: 0, stage: 0 };
        merged[id] = {
          seen: Math.max(prev.seen, toCount(raw.seen)),
          correct: Math.max(prev.correct, toCount(raw.correct)),
          wrong: Math.max(prev.wrong, toCount(raw.wrong)),
          stage: Math.max(prev.stage, toCount(raw.stage))
        };
      });
    });
    return merged;
  }

  // ===== 等级 =====
  function getLevels() {
    const list = Array.isArray(window.SUNNY_LEVELS) && window.SUNNY_LEVELS.length ? window.SUNNY_LEVELS : FALLBACK_LEVELS;
    return list.slice().sort((a, b) => Number(a.xp) - Number(b.xp));
  }

  function getXpRules() {
    const rules = window.SUNNY_XP_RULES && typeof window.SUNNY_XP_RULES === 'object' ? window.SUNNY_XP_RULES : FALLBACK_XP_RULES;
    const out = {};
    Object.keys(FALLBACK_XP_RULES).forEach((key) => {
      const n = Number(rules[key]);
      out[key] = Number.isFinite(n) && n >= 0 ? n : FALLBACK_XP_RULES[key];
    });
    return out;
  }

  function getLevelInfo(xp) {
    const levels = getLevels();
    let current = levels[0];
    levels.forEach((lv) => {
      if (xp >= Number(lv.xp)) current = lv;
    });
    const idx = levels.indexOf(current);
    const next = levels[idx + 1] || null;
    const base = Number(current.xp) || 0;
    const span = next ? Number(next.xp) - base : 0;
    const progress = next ? Math.max(0, Math.min(100, Math.round(((xp - base) / span) * 100))) : 100;
    return {
      level: current,
      number: Number(current.level) || 1,
      next,
      progress,
      toNext: next ? Math.max(0, Number(next.xp) - xp) : 0,
      maxed: !next
    };
  }

  // ===== 快照：全部由现有数据计算 =====
  function getSnapshot() {
    const data = loadIdentity();
    const catalog = getCatalog();
    const stars = readNumber(STARS_KEY);
    const mapStars = readPlainObject(MAP_STARS_KEY);
    const bookPassed = readPlainObject(BOOK_PASSED_KEY);
    const stickers = readList(STICKERS_KEY);
    const srsItems = readSrsItems();

    // 护照印章：主题（闯关地图有星级）+ 绘本（整套每一页都通过）。
    // 只展示当前年龄档可见的项目；已完成的即使换了年龄档也保留印章。
    const maxLevel = getMaxContentLevel();
    const stamps = [];
    catalog.categories.forEach((cat) => {
      const done = Number(mapStars[cat.id]) > 0;
      const visible = (cat.items || []).some((item) => contentLevel(item) <= maxLevel);
      if (!visible && !done) return;
      stamps.push({
        key: `theme:${cat.id}`,
        group: 'theme',
        emoji: cat.icon || '📚',
        name: cat.name || cat.id,
        done,
        date: ''
      });
    });
    catalog.books.forEach((set) => {
      const done = set.pages.every((_, idx) => Boolean(bookPassed[`${set.id}:${idx}`]));
      const visible = contentLevel(set) <= maxLevel;
      if (!visible && !done) return;
      stamps.push({
        key: `book:${set.id}`,
        group: 'book',
        emoji: set.icon || '📖',
        name: set.name || set.id,
        done,
        date: ''
      });
    });

    // 新完成的主题第一次被看到时记下日期（只保存展示状态，不记录学习进度）。
    let dirty = false;
    const today = todayKey();
    stamps.forEach((stamp) => {
      if (!stamp.done) return;
      if (!DATE_RE.test(String(data.stamps[stamp.key] || ''))) {
        data.stamps[stamp.key] = today;
        dirty = true;
      }
      stamp.date = data.stamps[stamp.key];
    });
    if (dirty) saveIdentity(data);

    const rules = getXpRules();
    const mapStarTotal = sumValues(mapStars);
    const bookPages = countTruthy(bookPassed);
    const bookSetsDone = stamps.filter((s) => s.group === 'book' && s.done).length;
    let wordsSeen = 0;
    let reviewCorrect = 0;
    Object.keys(srsItems).forEach((id) => {
      const item = srsItems[id];
      if (id.indexOf('word:') === 0 && item.seen > 0) wordsSeen += 1;
      reviewCorrect += item.correct;
    });
    const stickerCount = stickers.length;
    // 兑换贴纸会花掉星星余额，XP 用累计获得的星星，等级不会因为兑换而下降。
    const lifetimeStars = getLifetimeStars(stars, stickers);

    const xpParts = {
      stars: lifetimeStars * rules.star,
      mapStars: mapStarTotal * rules.mapStar,
      bookPages: bookPages * rules.bookPage,
      bookSets: bookSetsDone * rules.bookSet,
      words: wordsSeen * rules.word,
      review: reviewCorrect * rules.reviewCorrect,
      stickers: stickerCount * rules.sticker
    };
    const xp = Object.keys(xpParts).reduce((sum, key) => sum + xpParts[key], 0);
    const levelInfo = getLevelInfo(xp);

    const masteredWords = Object.keys(srsItems).filter((id) => {
      const item = srsItems[id];
      return id.indexOf('word:') === 0 && (item.stage >= 2 || item.correct >= 2);
    }).length;

    return {
      xp,
      xpParts,
      level: levelInfo.level,
      levelNumber: levelInfo.number,
      nextLevel: levelInfo.next,
      progress: levelInfo.progress,
      xpToNext: levelInfo.toNext,
      maxed: levelInfo.maxed,
      stamps,
      stampCount: stamps.filter((s) => s.done).length,
      stampTotal: stamps.length,
      masteredWords,
      wordsSeen,
      reviewCorrect,
      mapStars,
      mapStarTotal,
      bookPages,
      bookSetsDone,
      stickerCount,
      stars,
      lifetimeStars,
      activeDays: getActiveDays(),
      childName: getChildName(),
      ageTier: getAgeTierKey(),
      certificates: data.certificates,
      seenLevel: data.seenLevel
    };
  }

  // 最近 7 天（含今天）的活跃天数：打卡日历 / 今日计划 / 家长中心学习记录。
  function getActiveDays() {
    const active = new Set();
    const add = (value) => {
      const key = String(value || '');
      if (DATE_RE.test(key)) active.add(key);
    };
    readList(STREAK_DAYS_KEY).forEach(add);
    const daily = readJson(DAILY_KEY, null);
    if (daily && typeof daily === 'object') add(daily.dateKey);
    const parentStreak = readJson(PARENT_STREAK_KEY, null);
    if (parentStreak && Array.isArray(parentStreak.days)) parentStreak.days.forEach(add);

    const days = [];
    const now = new Date();
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = dateKey(d);
      days.push({ key, active: active.has(key) });
    }
    return { count: days.filter((d) => d.active).length, days };
  }

  // ===== 证书里程碑 =====
  function getMilestones(snapshot) {
    const snap = snapshot || getSnapshot();
    const defs = Array.isArray(window.SUNNY_MILESTONES) ? window.SUNNY_MILESTONES : [];
    const catalog = getCatalog();
    const maxLevel = getMaxContentLevel();
    const visibleCats = catalog.categories.filter((cat) => (cat.items || []).some((item) => contentLevel(item) <= maxLevel));
    const allThemesCleared = visibleCats.length > 0 && visibleCats.every((cat) => Number(snap.mapStars[cat.id]) > 0);

    return defs.map((def) => {
      let reached = false;
      if (def.type === 'level') reached = snap.levelNumber >= Number(def.value);
      else if (def.type === 'tierThemes') reached = allThemesCleared;
      const certificate = snap.certificates.find((c) => c && c.id === def.id) || null;
      return Object.assign({}, def, { reached, earned: Boolean(certificate), certificate });
    });
  }

  function claimCertificate(milestoneId) {
    const snap = getSnapshot();
    const milestone = getMilestones(snap).find((m) => m.id === milestoneId);
    if (!milestone || !milestone.reached) return null;
    if (milestone.certificate) return milestone.certificate;

    const data = loadIdentity();
    const cert = {
      id: milestone.id,
      emoji: milestone.emoji || '🏅',
      title: milestone.title || '学习证书',
      titleEn: milestone.titleEn || 'Learning Certificate',
      date: todayKey(),
      at: new Date().toISOString(),
      name: snap.childName,
      level: snap.levelNumber,
      levelEmoji: snap.level.emoji,
      levelName: `${snap.level.zh} ${snap.level.en}`,
      stamps: snap.stampCount,
      stampTotal: snap.stampTotal,
      xp: snap.xp
    };
    data.certificates.push(cert);
    saveIdentity(data);
    return cert;
  }

  // ===== 孩子端：等级徽章 + 进度条 =====
  function renderPill(snap) {
    const btn = document.getElementById('identityLevelPill');
    if (!btn) return;
    btn.innerHTML = `
      <span class="identity-pill-emoji" aria-hidden="true">${snap.level.emoji}</span>
      <span class="identity-pill-stack">
        <span class="identity-pill-text">Lv.${snap.levelNumber} · ${esc(snap.level.zh)}</span>
        <span class="identity-pill-bar" aria-hidden="true"><span style="width:${snap.progress}%"></span></span>
      </span>
    `;
    btn.title = `${snap.level.zh} ${snap.level.en} · ${snap.xp} XP · 我的护照 Passport`;
    btn.setAttribute('aria-label', `我的成长护照，当前等级 ${snap.levelNumber} ${snap.level.zh} ${snap.level.en}，${snap.xp} 成长值`);
  }

  function renderLevelUp(snap) {
    if (!snap.seenLevel || snap.levelNumber <= snap.seenLevel) return '';
    return `<div class="identity-levelup" role="status">🎉 升级啦！你现在是 ${snap.level.emoji} ${esc(snap.level.zh)} Lv.${snap.levelNumber} · Level up!</div>`;
  }

  function renderHome(snap) {
    const mount = document.getElementById('identityHomeMount');
    if (!mount) return;
    const pending = getMilestones(snap).filter((m) => m.reached && !m.earned).length;
    const hint = snap.maxed
      ? '已是最高等级，超级棒！ · Max level!'
      : `再得 <strong>${snap.xpToNext}</strong> XP 就升级！ · ${snap.xpToNext} XP to Lv.${snap.nextLevel.level}`;
    mount.innerHTML = `
      <section class="identity-card" aria-label="我的成长 My growth">
        <div class="identity-card-main">
          <div class="identity-badge" aria-hidden="true">${snap.level.emoji}</div>
          <div class="identity-card-info">
            <div class="identity-card-title">
              <strong>Lv.${snap.levelNumber} ${esc(snap.level.zh)}</strong>
              <span>${esc(snap.level.en)}</span>
            </div>
            <div class="identity-xp-row">
              <div class="identity-xp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${snap.progress}" aria-label="升级进度">
                <span style="width:${snap.progress}%"></span>
              </div>
              <span class="identity-xp-num">${snap.xp} XP</span>
            </div>
            <p class="identity-xp-hint">${hint}</p>
          </div>
        </div>
        <div class="identity-card-actions">
          <button type="button" class="identity-btn primary" data-identity-action="passport">
            📔 我的护照 <span class="identity-btn-sub">${snap.stampCount} / ${snap.stampTotal}</span>
          </button>
          <button type="button" class="identity-btn gold${pending ? ' pulse' : ''}" data-identity-action="certificate">
            🏅 学习证书${pending ? ' · 领取' : ''}
          </button>
        </div>
        ${renderLevelUp(snap)}
      </section>
    `;
  }

  function refresh() {
    const snap = getSnapshot();
    // 第一次看到某个宝宝档案时，把当前等级记为「已看过」，避免一上来就提示升级。
    if (!snap.seenLevel) {
      markSeenLevel(snap.levelNumber);
      snap.seenLevel = snap.levelNumber;
    }
    renderPill(snap);
    renderHome(snap);
  }

  function scheduleRefresh() {
    if (refreshTimer) return;
    refreshTimer = setTimeout(() => {
      refreshTimer = null;
      refresh();
    }, 60);
  }

  // ===== Overlay 公共部分 =====
  function anyOverlayOpen() {
    return [els.passport, els.cert].some((el) => el && !el.classList.contains('hidden'));
  }

  function openOverlay(el) {
    if (!el) return;
    lastFocus = document.activeElement;
    el.classList.remove('hidden');
    document.body.classList.add('identity-lock');
    const closeBtn = el.querySelector('.identity-close');
    if (closeBtn) {
      try {
        closeBtn.focus();
      } catch (_) {}
    }
  }

  function closeOverlay(el) {
    if (!el) return;
    el.classList.add('hidden');
    if (!anyOverlayOpen()) document.body.classList.remove('identity-lock');
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try {
        lastFocus.focus();
      } catch (_) {}
    }
  }

  function closeAll() {
    closeOverlay(els.passport);
    closeOverlay(els.cert);
  }

  // ===== 护照 =====
  function ensurePassport() {
    if (els.passport && document.body.contains(els.passport)) return els.passport;
    const el = document.createElement('div');
    el.id = 'identityPassportOverlay';
    el.className = 'identity-overlay hidden';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'identityPassportTitle');
    el.innerHTML = `
      <div class="identity-backdrop" data-identity-close></div>
      <div class="identity-sheet identity-passport-sheet">
        <button class="identity-close" type="button" data-identity-close aria-label="关闭护照">✕</button>
        <header class="identity-passport-head">
          <div class="identity-passport-cover" aria-hidden="true">📔</div>
          <div class="identity-passport-headtext">
            <h2 id="identityPassportTitle">我的护照 · My Passport</h2>
            <p>每完成一个主题就盖一枚印章 · One stamp for every theme</p>
          </div>
          <div class="identity-passport-count" data-identity-passport-count>0 / 0</div>
        </header>
        <div class="identity-passport-level" data-identity-passport-level></div>
        <div class="identity-passport-body" data-identity-passport-body></div>
      </div>
    `;
    document.body.appendChild(el);
    els.passport = el;
    return el;
  }

  function renderPassport() {
    const el = ensurePassport();
    const snap = getSnapshot();
    const countEl = el.querySelector('[data-identity-passport-count]');
    if (countEl) countEl.textContent = `${snap.stampCount} / ${snap.stampTotal}`;
    const levelEl = el.querySelector('[data-identity-passport-level]');
    if (levelEl) {
      levelEl.innerHTML = `
        <span class="identity-passport-badge" aria-hidden="true">${snap.level.emoji}</span>
        <span class="identity-passport-leveltext">Lv.${snap.levelNumber} ${esc(snap.level.zh)} · ${esc(snap.level.en)}</span>
        <span class="identity-passport-xp">${snap.xp} XP</span>
      `;
    }

    const groups = [
      { id: 'theme', emoji: '🎨', title: '主题印章 · Theme stamps' },
      { id: 'book', emoji: '📖', title: '绘本印章 · Picture book stamps' }
    ];
    const body = el.querySelector('[data-identity-passport-body]');
    if (body) {
      const html = groups.map((group) => {
        const list = snap.stamps.filter((s) => s.group === group.id);
        if (!list.length) return '';
        const got = list.filter((s) => s.done).length;
        const stamps = list.map((stamp, idx) => `
          <div class="identity-stamp ${stamp.done ? 'got' : 'empty'}" style="--stamp-tilt:${(idx % 4) - 1.5}deg" title="${esc(stamp.name)}${stamp.done ? '' : ' · 待收集'}">
            <div class="identity-stamp-mark" aria-hidden="true">${stamp.emoji}</div>
            <div class="identity-stamp-name">${esc(stamp.name)}</div>
            <div class="identity-stamp-date">${stamp.done ? esc(stamp.date || '已收集') : '待收集'}</div>
          </div>
        `).join('');
        return `
          <section class="identity-stamp-group">
            <h3>${group.emoji} ${group.title} <span>${got} / ${list.length}</span></h3>
            <div class="identity-stamp-grid">${stamps}</div>
          </section>
        `;
      }).join('');
      body.innerHTML = html || '<p class="identity-empty">还没有可收集的主题，先去学习吧！</p>';
    }
    markSeenLevel(snap.levelNumber);
    return el;
  }

  function openPassport() {
    renderPassport();
    openOverlay(els.passport);
    refresh();
  }

  // ===== 证书 =====
  function ensureCert() {
    if (els.cert && document.body.contains(els.cert)) return els.cert;
    const el = document.createElement('div');
    el.id = 'identityCertOverlay';
    el.className = 'identity-overlay hidden';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'identityCertHeading');
    el.innerHTML = `
      <div class="identity-backdrop" data-identity-close></div>
      <div class="identity-sheet identity-cert-sheet">
        <button class="identity-close" type="button" data-identity-close aria-label="关闭证书">✕</button>
        <h2 id="identityCertHeading" class="identity-cert-heading">🏅 我的学习证书 · My certificates</h2>
        <div class="identity-cert-stage" data-identity-cert-stage></div>
        <div class="identity-cert-actions">
          <button id="identityCertSaveBtn" class="identity-btn primary" type="button" data-identity-save>💾 保存图片 · Save</button>
          <button class="identity-btn ghost" type="button" data-identity-close>关闭 · Close</button>
        </div>
        <div class="identity-cert-msg" data-identity-cert-msg aria-live="polite"></div>
        <div class="identity-cert-list" data-identity-cert-list></div>
      </div>
    `;
    document.body.appendChild(el);
    els.cert = el;
    els.certStage = el.querySelector('[data-identity-cert-stage]');
    els.certMsg = el.querySelector('[data-identity-cert-msg]');
    els.certList = el.querySelector('[data-identity-cert-list]');
    return el;
  }

  function certCardHtml(cert) {
    return `
      <article class="identity-cert-card">
        <div class="identity-cert-sun" aria-hidden="true">🌞</div>
        <div class="identity-cert-kicker">Sunny Kids 英语乐园</div>
        <h3 class="identity-cert-title">${esc(cert.title)}</h3>
        <div class="identity-cert-en">${esc(cert.titleEn || 'Certificate of Learning')}</div>
        <div class="identity-cert-award">恭喜 · Congratulations</div>
        <div class="identity-cert-name">${esc(cert.name || DEFAULT_NAME)}</div>
        <p class="identity-cert-line">你已经成长为 <strong>${esc(`${cert.levelEmoji || ''} ${cert.levelName || ''} · Lv.${cert.level || 1}`)}</strong></p>
        <p class="identity-cert-line">护照印章 <strong>${toCount(cert.stamps)}</strong> 枚 · 成长值 <strong>${toCount(cert.xp)}</strong> XP</p>
        <div class="identity-cert-stars" aria-hidden="true">⭐ ⭐ ⭐</div>
        <div class="identity-cert-foot">
          <span>${esc(cert.date || '')}</span>
          <span>Sunny Kids · 陪你慢慢长大</span>
        </div>
      </article>
    `;
  }

  function setCertMsg(text, kind) {
    if (!els.certMsg) return;
    els.certMsg.textContent = text || '';
    els.certMsg.className = `identity-cert-msg${kind ? ` ${kind}` : ''}`;
    /* UI-POLISH START：导出失败时高亮证书区域，提示长按保存。 */
    if (els.certStage) {
      els.certStage.querySelectorAll('.identity-cert-card').forEach((card) => {
        card.classList.toggle('is-export-error', kind === 'err');
      });
    }
    /* UI-POLISH END */
  }

  function findCert(id) {
    return loadIdentity().certificates.find((c) => c && c.id === id) || null;
  }

  function renderCertificate() {
    const el = ensureCert();
    const snap = getSnapshot();
    const milestones = getMilestones(snap);
    const pendingList = milestones.filter((m) => m.reached && !m.earned);

    let cert = currentCertId ? findCert(currentCertId) : null;
    if (!cert && pendingList.length) {
      // 优先展示最高的待领取里程碑，其余在下方列表里点选。
      const highest = pendingList[pendingList.length - 1];
      cert = claimCertificate(highest.id);
      if (cert) currentCertId = cert.id;
    }
    if (!cert) {
      const all = loadIdentity().certificates;
      cert = all.length ? all[all.length - 1] : null;
      currentCertId = cert ? cert.id : '';
    }

    if (els.certStage) {
      els.certStage.innerHTML = cert
        ? certCardHtml(cert)
        : `<div class="identity-empty identity-cert-empty">
             <div class="identity-empty-sun" aria-hidden="true">🌱</div>
             <p>继续学习，很快就能领取第一张学习证书！</p>
             <p class="identity-empty-en">Keep learning, your first certificate is on the way!</p>
           </div>`;
    }
    const saveBtn = el.querySelector('[data-identity-save]');
    if (saveBtn) saveBtn.disabled = !cert;

    if (els.certList) {
      const fresh = getMilestones(getSnapshot());
      const earnedChips = fresh.filter((m) => m.earned).map((m) => `
        <button type="button" class="identity-cert-chip${m.id === currentCertId ? ' active' : ''}" data-identity-cert="${esc(m.id)}">
          ${esc(m.emoji || '🏅')} ${esc(m.title || '学习证书')}
        </button>`).join('');
      const pendingChips = fresh.filter((m) => m.reached && !m.earned).map((m) => `
        <button type="button" class="identity-cert-chip pending" data-identity-cert-claim="${esc(m.id)}">
          ✨ ${esc(m.title || '学习证书')} · 领取
        </button>`).join('');
      const chips = earnedChips + pendingChips;
      els.certList.innerHTML = chips
        ? `<span class="identity-cert-list-label">我的证书 · My certificates</span>${chips}`
        : '';
    }
    setCertMsg('', '');
    return el;
  }

  function openCertificate() {
    currentCertId = '';
    renderCertificate();
    openOverlay(els.cert);
  }

  // 证书导出 PNG：与 HTML 卡片同样的暖色风格。
  function buildCertificateCanvas(cert) {
    const W = 1000;
    const H = 700;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext ? canvas.getContext('2d') : null;
    if (!ctx || !cert) return canvas;

    const fontFamily = '"Fredoka", "Nunito", "PingFang SC", "Microsoft YaHei", sans-serif';
    const gradient = ctx.createLinearGradient(0, 0, 0, H);
    gradient.addColorStop(0, '#fff8e7');
    gradient.addColorStop(0.55, '#fff1d6');
    gradient.addColorStop(1, '#ffe3c2');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, W, H);

    const rounded = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    ctx.strokeStyle = '#ffb86b';
    ctx.lineWidth = 10;
    rounded(26, 26, W - 52, H - 52, 30);
    ctx.stroke();
    ctx.strokeStyle = '#ffd9a8';
    ctx.lineWidth = 3;
    rounded(44, 44, W - 88, H - 88, 22);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#ff7a59';
    ctx.fillText('🌞', W / 2, 118);

    ctx.fillStyle = '#e55f3f';
    ctx.font = `bold 50px ${fontFamily}`;
    ctx.fillText('学习证书', W / 2, 190);

    ctx.fillStyle = '#c98a4b';
    ctx.font = `600 21px ${fontFamily}`;
    ctx.fillText('Certificate of Learning · Sunny Kids 英语乐园', W / 2, 224);

    ctx.fillStyle = '#8a6a4a';
    ctx.font = `500 23px ${fontFamily}`;
    ctx.fillText('恭喜 · Congratulations', W / 2, 286);

    ctx.fillStyle = '#2b3445';
    ctx.font = `bold 46px ${fontFamily}`;
    ctx.fillText(cert.name || DEFAULT_NAME, W / 2, 342);

    ctx.fillStyle = '#5b6472';
    ctx.font = `500 24px ${fontFamily}`;
    const levelText = `${cert.levelEmoji || ''} ${cert.levelName || ''} · Lv.${cert.level || 1}`;
    ctx.fillText(`你已经成长为 ${levelText}`, W / 2, 400);

    ctx.fillText(`护照印章 ${toCount(cert.stamps)} 枚 · 成长值 ${toCount(cert.xp)} XP`, W / 2, 440);

    ctx.fillStyle = '#ffb703';
    ctx.font = `28px ${fontFamily}`;
    ctx.fillText('⭐ ⭐ ⭐', W / 2, 500);

    ctx.fillStyle = '#8a6a4a';
    ctx.font = `500 20px ${fontFamily}`;
    ctx.fillText(cert.date || '', W / 2, 588);
    ctx.fillText('Sunny Kids · 陪你慢慢长大', W / 2, 618);

    return canvas;
  }

  function saveCertificateImage() {
    const cert = findCert(currentCertId);
    if (!cert) {
      setCertMsg('还没有可保存的证书。', 'err');
      return;
    }
    const filename = `sunny-certificate-${cert.id}-${cert.date || todayKey()}.png`;
    try {
      const canvas = buildCertificateCanvas(cert);
      const download = (href, revoke) => {
        const a = document.createElement('a');
        a.href = href;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        if (revoke) setTimeout(() => URL.revokeObjectURL(href), 4000);
      };
      if (typeof canvas.toBlob === 'function') {
        canvas.toBlob((blob) => {
          if (!blob) {
            setCertMsg('保存失败，请长按证书截图保存。', 'err');
            return;
          }
          download(URL.createObjectURL(blob), true);
          setCertMsg('✅ 证书已保存！ · Saved!', 'ok');
        }, 'image/png');
      } else {
        download(canvas.toDataURL('image/png'), false);
        setCertMsg('✅ 证书已保存！ · Saved!', 'ok');
      }
    } catch (_) {
      setCertMsg('保存失败，请长按证书截图保存。', 'err');
    }
  }

  // ===== 家长中心「成长」小节 =====
  function renderParent(root) {
    if (!root) return;
    const old = root.querySelector('.identity-parent-section');
    if (old) old.remove();

    const snap = getSnapshot();
    const tile = (emoji, label, value) => `
      <div class="identity-parent-tile">
        <span class="identity-parent-icon" aria-hidden="true">${emoji}</span>
        <span class="identity-parent-label">${label}</span>
        <strong class="identity-parent-value">${value}</strong>
      </div>
    `;
    const dots = snap.activeDays.days.map((d) => `<span class="identity-parent-dot${d.active ? ' on' : ''}" title="${esc(d.key)}"></span>`).join('');

    const section = document.createElement('section');
    section.className = 'sp-section identity-parent-section';
    section.innerHTML = `
      <h3>🌱 成长 · Growth</h3>
      <p class="sp-hint">只看自己的进步，不和别人比较 · Your own progress only</p>
      <div class="identity-parent-grid">
        ${tile(snap.level.emoji, '当前等级', `${esc(snap.level.zh)} Lv.${snap.levelNumber}`)}
        ${tile('✨', '成长值 XP', String(snap.xp))}
        ${tile('🧠', '掌握词数', `${snap.masteredWords} 词`)}
        ${tile('📔', '护照印章', `${snap.stampCount} / ${snap.stampTotal}`)}
        ${tile('🔥', '近 7 天活跃', `${snap.activeDays.count} 天`)}
      </div>
      <div class="identity-parent-week" aria-hidden="true">${dots}</div>
    `;

    const stats = root.querySelector('.sp-stats-grid');
    if (stats && stats.parentNode) stats.parentNode.insertBefore(section, stats.nextSibling);
    else root.appendChild(section);
  }

  // ===== 事件 =====
  function onDocumentClick(ev) {
    const target = ev.target;
    if (!target || typeof target.closest !== 'function') return;

    if (target.closest('[data-identity-close]')) {
      const overlay = target.closest('.identity-overlay');
      if (overlay) closeOverlay(overlay);
      return;
    }
    if (target.closest('[data-identity-save]')) {
      saveCertificateImage();
      return;
    }
    const certChip = target.closest('[data-identity-cert]');
    if (certChip) {
      currentCertId = certChip.getAttribute('data-identity-cert') || '';
      renderCertificate();
      return;
    }
    const claimChip = target.closest('[data-identity-cert-claim]');
    if (claimChip) {
      const id = claimChip.getAttribute('data-identity-cert-claim') || '';
      const claimed = claimCertificate(id);
      if (claimed) currentCertId = claimed.id;
      renderCertificate();
      return;
    }
    const action = target.closest('[data-identity-action]');
    if (action) {
      const name = action.getAttribute('data-identity-action');
      if (name === 'passport') openPassport();
      else if (name === 'certificate') openCertificate();
      return;
    }
    if (target.closest('#identityLevelPill')) {
      openPassport();
      return;
    }
    const tabBtn = target.closest('.tab-btn');
    if (tabBtn && tabBtn.getAttribute('data-tab') === 'stickers') scheduleRefresh();
  }

  function onKeyDown(ev) {
    if (ev.key === 'Escape' || ev.key === 'Esc') {
      if (anyOverlayOpen()) closeAll();
    }
  }

  function observeStars() {
    const starEl = document.getElementById('starCount');
    if (!starEl || typeof MutationObserver !== 'function') return;
    const observer = new MutationObserver(scheduleRefresh);
    observer.observe(starEl, { childList: true, characterData: true, subtree: true });
  }

  // ===== 初始化 =====
  function init() {
    document.addEventListener('click', onDocumentClick);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('storage', scheduleRefresh);
    observeStars();
    refresh();
  }

  // ===== 对外接口 =====
  window.SunnyIdentity = {
    version: '1.0.0',
    refresh,
    getSnapshot,
    getMilestones: () => getMilestones(getSnapshot()),
    openPassport,
    openCertificate,
    renderParent,
    buildCertificateCanvas,
    getActiveDays
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
