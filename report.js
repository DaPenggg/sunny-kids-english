// Sunny Kids 英语乐园 - Weekly Learning Report Poster (Phase 2)
// Self-contained module: snapshot, stats, canvas poster, preview overlay.
// Exposes a single namespace: window.SunnyReport
(function () {
  'use strict';

  const SNAPSHOT_KEY = 'sunny_weekly_v1';
  const SNAPSHOT_VERSION = 1;
  const KEEP_DAYS = 40;
  const POSTER_W = 1080;
  const POSTER_H = 1440;

  const FONT_STACK = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, -apple-system, sans-serif';
  const EMOJI_STACK = '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';

  // ---------- small utilities ----------
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function formatDateKey(d) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function todayKey() {
    return formatDateKey(new Date());
  }

  function parseDateKey(key) {
    const parts = String(key || '').split('-').map(Number);
    if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function addDaysToKey(key, days) {
    const d = parseDateKey(key) || new Date();
    d.setDate(d.getDate() + days);
    return formatDateKey(d);
  }

  function safeGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeSet(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (_) {
      return false;
    }
  }

  function safeParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function toNumber(value, fallback) {
    const n = Number(value);
    return Number.isFinite(n) ? n : fallback;
  }

  function clampInt(value, min, max) {
    return Math.min(max, Math.max(min, Math.round(toNumber(value, 0))));
  }

  function getProfile() {
    try {
      if (window.SunnyFamily && typeof window.SunnyFamily.getActiveProfile === 'function') {
        const p = window.SunnyFamily.getActiveProfile();
        if (p) return { id: p.id || 'default', name: p.name || '小太阳宝贝', avatar: p.avatar || '🌞' };
      }
    } catch (_) {}
    return { id: 'default', name: '小太阳宝贝', avatar: '🌞' };
  }

  function getWeekRange(baseDate) {
    const today = baseDate ? new Date(baseDate) : new Date();
    today.setHours(0, 0, 0, 0);
    const diffToMon = (today.getDay() + 6) % 7;
    const start = new Date(today);
    start.setDate(today.getDate() - diffToMon);
    const keys = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      keys.push(formatDateKey(d));
    }
    return { start: keys[0], end: keys[6], keys };
  }

  // ---------- reading existing app data (all optional, never throws) ----------
  function readTotalStars() {
    return Math.max(0, clampInt(safeGet('sunny_kids_stars'), 0, 1000000));
  }

  function readBookPassedMap() {
    const raw = safeParse(safeGet('sunny_kids_book_passed'), {});
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  }

  // Count distinct picture-book sets that have at least one passed page.
  function readPassedBookSets() {
    const map = readBookPassedMap();
    const sets = new Set();
    Object.keys(map).forEach((key) => {
      if (map[key]) sets.add(String(key).split(':')[0]);
    });
    return sets.size;
  }

  function readStreakDays() {
    const raw = safeParse(safeGet('sunny_kids_streak_days'), []);
    if (!Array.isArray(raw)) return [];
    return raw.filter((k) => typeof k === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(k));
  }

  function readSrsItems() {
    const srs = safeParse(safeGet('sunny_kids_srs'), null);
    if (!srs || typeof srs !== 'object' || !srs.items || typeof srs.items !== 'object') return [];
    return Object.keys(srs.items).map((k) => srs.items[k]).filter((it) => it && typeof it === 'object');
  }

  function readDaily() {
    const daily = safeParse(safeGet('sunny_kids_daily'), null);
    return daily && typeof daily === 'object' ? daily : null;
  }

  function readUsage() {
    const usage = safeParse(safeGet('sunny_kids_usage'), null);
    if (!usage || typeof usage !== 'object' || !usage.byDate || typeof usage.byDate !== 'object') return null;
    return usage;
  }

  // ---------- weekly snapshot (sunny_weekly_v1) ----------
  // Shape:
  // { v: 1, profiles: { [profileId]: { days: { 'YYYY-MM-DD': {
  //   starsBase, booksBase, starsEarned, booksPassed, lastStars, lastBooks,
  //   words, sentences, visits, firstAt, lastVisitAt } } } } }
  function emptySnapshot() {
    return { v: SNAPSHOT_VERSION, profiles: {} };
  }

  function loadSnapshot() {
    const raw = safeParse(safeGet(SNAPSHOT_KEY), null);
    if (!raw || typeof raw !== 'object') return emptySnapshot();
    if (raw.v === SNAPSHOT_VERSION && raw.profiles && typeof raw.profiles === 'object') {
      return raw;
    }
    // Tolerate an older/simple { days: {...} } shape.
    if (raw.days && typeof raw.days === 'object') {
      return { v: SNAPSHOT_VERSION, profiles: { default: { days: raw.days } } };
    }
    return emptySnapshot();
  }

  function saveSnapshot(snap) {
    safeSet(SNAPSHOT_KEY, JSON.stringify(snap));
  }

  function getBucket(snap, profileId) {
    const id = profileId || 'default';
    if (!snap.profiles[id] || typeof snap.profiles[id] !== 'object') snap.profiles[id] = {};
    const bucket = snap.profiles[id];
    if (!bucket.days || typeof bucket.days !== 'object') bucket.days = {};
    return bucket;
  }

  function pruneDays(days) {
    const cutoff = addDaysToKey(todayKey(), -KEEP_DAYS);
    Object.keys(days).forEach((key) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || key < cutoff) delete days[key];
    });
  }

  // Records today's baseline on first visit and accumulates positive deltas afterwards.
  function syncToday() {
    const snap = loadSnapshot();
    const profile = getProfile();
    const bucket = getBucket(snap, profile.id);
    const days = bucket.days;
    const key = todayKey();
    const totalStars = readTotalStars();
    const totalBooks = readPassedBookSets();

    let day = days[key];
    if (!day || typeof day !== 'object') {
      day = days[key] = {
        starsBase: totalStars,
        booksBase: totalBooks,
        starsEarned: 0,
        booksPassed: 0,
        lastStars: totalStars,
        lastBooks: totalBooks,
        words: 0,
        sentences: 0,
        visits: 0,
        firstAt: Date.now(),
        lastVisitAt: 0
      };
    }

    const lastStars = toNumber(day.lastStars, totalStars);
    if (totalStars > lastStars) day.starsEarned = toNumber(day.starsEarned, 0) + (totalStars - lastStars);
    day.lastStars = totalStars;

    const lastBooks = toNumber(day.lastBooks, totalBooks);
    if (totalBooks > lastBooks) day.booksPassed = toNumber(day.booksPassed, 0) + (totalBooks - lastBooks);
    day.lastBooks = totalBooks;

    const daily = readDaily();
    if (daily && daily.dateKey === key) {
      const words = Array.isArray(daily.words) ? daily.words.length : 0;
      const sentences = Array.isArray(daily.shadowItems) ? daily.shadowItems.length : 0;
      day.words = Math.max(toNumber(day.words, 0), words);
      day.sentences = Math.max(toNumber(day.sentences, 0), sentences);
    }

    day.visits = toNumber(day.visits, 0) + 1;
    day.lastVisitAt = Date.now();

    pruneDays(days);
    saveSnapshot(snap);
    return { snap, bucket, day };
  }

  // ---------- weekly stats ----------
  function countSrsCreatedInWeek(weekKeys) {
    const items = readSrsItems();
    const keys = new Set(weekKeys);
    let words = 0;
    let sentences = 0;
    items.forEach((it) => {
      if (!it.createdAt) return;
      const d = new Date(it.createdAt);
      if (Number.isNaN(d.getTime())) return;
      if (!keys.has(formatDateKey(d))) return;
      if (it.type === 'sentence') sentences += 1;
      else words += 1;
    });
    return { words, sentences, total: words + sentences };
  }

  function computeStreak(activeKeys) {
    const active = activeKeys instanceof Set ? activeKeys : new Set(activeKeys || []);
    let cursor = new Date();
    if (!active.has(todayKey())) cursor.setDate(cursor.getDate() - 1);
    let streak = 0;
    while (active.has(formatDateKey(cursor))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }

  function collectStats() {
    const profile = getProfile();
    const snap = loadSnapshot();
    const bucket = getBucket(snap, profile.id);
    const days = bucket.days || {};
    const week = getWeekRange();
    const usage = readUsage();
    const streakDays = readStreakDays();

    let stars = 0;
    let books = 0;
    let contentFromDays = 0;
    let activeDays = 0;
    const activeKeys = new Set();
    const streakKeys = new Set();

    week.keys.forEach((key) => {
      const d = days[key];
      if (!d) return;
      const earned = Math.max(0, toNumber(d.starsEarned, 0));
      const passed = Math.max(0, toNumber(d.booksPassed, 0));
      const words = Math.max(0, toNumber(d.words, 0));
      const sentences = Math.max(0, toNumber(d.sentences, 0));
      stars += earned;
      books += passed;
      contentFromDays += words + sentences;
      if (earned > 0 || passed > 0 || words > 0 || sentences > 0) {
        activeDays += 1;
        activeKeys.add(key);
      }
    });

    // Streak may reach back past this week, so use the whole snapshot history.
    Object.keys(days).forEach((key) => {
      const d = days[key] || {};
      if (toNumber(d.starsEarned, 0) > 0 || toNumber(d.booksPassed, 0) > 0 ||
          toNumber(d.words, 0) > 0 || toNumber(d.sentences, 0) > 0) {
        streakKeys.add(key);
      }
    });

    // Other modules may not exist yet: degrade to whatever is available.
    const srs = countSrsCreatedInWeek(week.keys);
    streakDays.forEach((k) => streakKeys.add(k));
    if (usage) {
      Object.keys(usage.byDate).forEach((key) => {
        const d = usage.byDate[key];
        if (d && toNumber(d.seconds, 0) > 0) streakKeys.add(key);
      });
      week.keys.forEach((key) => {
        if (streakKeys.has(key)) activeKeys.add(key);
      });
    }

    const checkDays = week.keys.filter((k) => streakKeys.has(k)).length;
    const learningDays = Math.max(activeDays, checkDays);

    let content = srs.total > 0 ? srs.total : contentFromDays;
    let contentEstimated = false;
    if (content <= 0 && stars > 0) {
      content = Math.max(1, Math.round(stars / 2));
      contentEstimated = true;
    }

    return {
      profile,
      week,
      stars,
      books,
      content,
      contentEstimated,
      words: srs.words,
      sentences: srs.sentences,
      learningDays,
      streak: computeStreak(streakKeys)
    };
  }

  // ---------- poster drawing ----------
  function roundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function setFont(ctx, size, weight, family) {
    ctx.font = `${weight || 'bold'} ${size}px ${family || FONT_STACK}`;
  }

  function fitFontSize(ctx, text, maxWidth, startSize, weight, family) {
    let size = startSize;
    while (size > 12) {
      setFont(ctx, size, weight, family);
      if (ctx.measureText(text).width <= maxWidth) break;
      size -= 2;
    }
    return size;
  }

  function drawSparkle(ctx, x, y, size, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.quadraticCurveTo(size * 0.22, -size * 0.22, size, 0);
    ctx.quadraticCurveTo(size * 0.22, size * 0.22, 0, size);
    ctx.quadraticCurveTo(-size * 0.22, size * 0.22, -size, 0);
    ctx.quadraticCurveTo(-size * 0.22, -size * 0.22, 0, -size);
    ctx.fill();
    ctx.restore();
  }

  function drawCloud(ctx, x, y, scale, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x, y, 34 * scale, 0, Math.PI * 2);
    ctx.arc(x + 34 * scale, y - 14 * scale, 28 * scale, 0, Math.PI * 2);
    ctx.arc(x + 66 * scale, y, 30 * scale, 0, Math.PI * 2);
    ctx.rect(x - 2 * scale, y, 72 * scale, 30 * scale);
    ctx.fill();
    ctx.restore();
  }

  function drawSunMascot(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    for (let i = 0; i < 12; i++) {
      ctx.rotate((Math.PI * 2) / 12);
      ctx.beginPath();
      ctx.moveTo(-12, -r - 6);
      ctx.lineTo(0, -r - 38);
      ctx.lineTo(12, -r - 6);
      ctx.closePath();
      ctx.fillStyle = '#FFC93C';
      ctx.fill();
    }
    ctx.restore();

    const grad = ctx.createRadialGradient(cx - 24, cy - 28, 8, cx, cy, r);
    grad.addColorStop(0, '#FFF6B0');
    grad.addColorStop(0.6, '#FFD84D');
    grad.addColorStop(1, '#FFB703');
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.fillStyle = '#7A4E00';
    ctx.beginPath();
    ctx.arc(cx - 26, cy - 10, 7, 0, Math.PI * 2);
    ctx.arc(cx + 26, cy - 10, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#7A4E00';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy + 6, 28, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 122, 89, 0.42)';
    ctx.beginPath();
    ctx.arc(cx - 48, cy + 16, 10, 0, Math.PI * 2);
    ctx.arc(cx + 48, cy + 16, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawStatCard(ctx, x, y, w, h, card) {
    ctx.save();
    ctx.shadowColor = 'rgba(43, 52, 69, 0.08)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    roundRect(ctx, x, y, w, h, 34);
    ctx.fillStyle = card.bg;
    ctx.fill();
    ctx.restore();

    roundRect(ctx, x, y, w, h, 34);
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `44px ${EMOJI_STACK}`;
    ctx.fillStyle = '#1f2d42';
    ctx.fillText(card.emoji, x + 28, y + 62);

    setFont(ctx, 27, 'bold');
    ctx.fillStyle = card.accent;
    ctx.fillText(card.label, x + 86, y + 58);

    const valueText = String(card.value);
    const valueSize = fitFontSize(ctx, valueText, w - 120, 84, 'bold');
    setFont(ctx, valueSize, 'bold');
    ctx.fillStyle = '#1f2d42';
    ctx.fillText(valueText, x + 28, y + h - 30);
    const valueWidth = ctx.measureText(valueText).width;

    if (card.unit) {
      setFont(ctx, 26, 'bold');
      ctx.fillStyle = '#64748b';
      ctx.fillText(card.unit, x + 36 + valueWidth, y + h - 32);
    }
  }

  function motivationFor(stats) {
    if (stats.learningDays >= 5) {
      return ['坚持了这么多天，你真是小小英语家！', 'Amazing consistency, keep shining!'];
    }
    if (stats.stars >= 20) {
      return ['这一周收获满满，小星星闪闪发光！', 'What a star-studded week!'];
    }
    if (stats.learningDays >= 1) {
      return ['每一点进步都算数，下周继续加油！', 'Little by little, you grow!'];
    }
    return ['新的旅程开始啦，一起点亮第一颗星！', "Let's start a bright new week!"];
  }

  function renderPoster(canvas, stats) {
    if (!canvas || !canvas.getContext) return;
    const data = stats || collectStats();
    canvas.width = POSTER_W;
    canvas.height = POSTER_H;
    const ctx = canvas.getContext('2d');
    const W = POSTER_W;
    const H = POSTER_H;

    // Bright child-friendly background.
    const bg = ctx.createLinearGradient(0, 0, W * 0.35, H);
    bg.addColorStop(0, '#FFF7DA');
    bg.addColorStop(0.45, '#FFE9D2');
    bg.addColorStop(1, '#DFF4FF');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(255, 209, 102, 0.28)';
    ctx.beginPath();
    ctx.arc(80, 110, 150, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(78, 168, 222, 0.16)';
    ctx.beginPath();
    ctx.arc(W - 60, H - 120, 190, 0, Math.PI * 2);
    ctx.fill();

    drawCloud(ctx, 70, 230, 1.2, 0.75);
    drawCloud(ctx, W - 220, 330, 0.9, 0.6);
    drawSparkle(ctx, 120, 520, 16, 'rgba(255, 183, 3, 0.55)');
    drawSparkle(ctx, W - 110, 620, 20, 'rgba(155, 135, 245, 0.4)');
    drawSparkle(ctx, 90, 1150, 14, 'rgba(78, 168, 222, 0.45)');
    drawSparkle(ctx, W - 100, 1040, 18, 'rgba(255, 122, 89, 0.4)');

    // Main rounded card.
    const cardX = 44;
    const cardY = 44;
    const cardW = W - 88;
    const cardH = H - 88;
    ctx.save();
    ctx.shadowColor = 'rgba(255, 159, 28, 0.2)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 14;
    roundRect(ctx, cardX, cardY, cardW, cardH, 56);
    ctx.fillStyle = '#FFFDF8';
    ctx.fill();
    ctx.restore();
    roundRect(ctx, cardX, cardY, cardW, cardH, 56);
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#FFD166';
    ctx.stroke();

    const left = 84;
    const contentW = W - left * 2;
    const centerX = W / 2;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    // Header.
    ctx.font = `28px ${EMOJI_STACK}`;
    ctx.fillText('🌞', centerX - 150, 136);
    setFont(ctx, 28, 'bold');
    ctx.fillStyle = '#FF9F1C';
    ctx.textAlign = 'left';
    ctx.fillText('SUNNY KIDS', centerX - 112, 134);
    ctx.textAlign = 'center';

    setFont(ctx, 66, 'bold');
    ctx.fillStyle = '#1F2D42';
    ctx.fillText('本周学习报告', centerX, 214);
    setFont(ctx, 30, 'bold');
    ctx.fillStyle = '#94A3B8';
    ctx.fillText('W E E K L Y   R E P O R T', centerX, 260);

    // Date range pill.
    const dateText = `${data.week.start}  ~  ${data.week.end}`;
    setFont(ctx, 25, 'bold');
    const dateW = Math.min(contentW - 40, ctx.measureText(dateText).width + 76);
    const dateX = centerX - dateW / 2;
    roundRect(ctx, dateX, 286, dateW, 56, 28);
    ctx.fillStyle = '#FFF3D6';
    ctx.fill();
    ctx.strokeStyle = '#FFE0A3';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#B45309';
    ctx.fillText(dateText, centerX, 322);

    // Profile line.
    ctx.font = `34px ${EMOJI_STACK}`;
    ctx.textAlign = 'left';
    ctx.fillText(data.profile.avatar || '🌞', centerX - 160, 390);
    setFont(ctx, 30, 'bold');
    ctx.fillStyle = '#FF7A59';
    const name = String(data.profile.name || '小太阳宝贝').slice(0, 16);
    ctx.fillText(name, centerX - 108, 388);
    ctx.textAlign = 'center';

    // Stat cards.
    const gap = 28;
    const statW = (contentW - gap) / 2;
    const statH = 208;
    const statY = 418;
    const cards = [
      { emoji: '⭐', label: '本周星星', value: data.stars, unit: '颗', bg: '#FFF4CC', accent: '#B45309' },
      { emoji: '📚', label: '通过的绘本', value: data.books, unit: '本', bg: '#E0F2FE', accent: '#0369A1' },
      { emoji: '🔥', label: '连续学习', value: data.streak, unit: '天', bg: '#FFE4E6', accent: '#BE123C' },
      { emoji: '📅', label: '学习天数', value: data.learningDays, unit: '天', bg: '#DCFCE7', accent: '#15803D' }
    ];
    cards.forEach((card, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      drawStatCard(ctx, left + col * (statW + gap), statY + row * (statH + gap), statW, statH, card);
    });

    // Learned content strip.
    const stripY = statY + statH * 2 + gap + 34;
    roundRect(ctx, left, stripY, contentW, 100, 30);
    ctx.fillStyle = '#F0F9FF';
    ctx.fill();
    ctx.strokeStyle = '#BAE6FD';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.font = `40px ${EMOJI_STACK}`;
    ctx.fillText('📖', left + 30, stripY + 64);
    setFont(ctx, 25, 'bold');
    ctx.fillStyle = '#64748B';
    ctx.fillText('本周学过', left + 94, stripY + 38);
    const contentText = `${data.contentEstimated ? '≈ ' : ''}${data.content} 个`;
    setFont(ctx, 36, 'bold');
    ctx.fillStyle = '#0C4A6E';
    ctx.fillText(contentText, left + 94, stripY + 82);
    ctx.textAlign = 'right';
    setFont(ctx, 22, 'bold');
    ctx.fillStyle = '#94A3B8';
    ctx.fillText(data.contentEstimated ? '由星星估算' : '单词 / 句子', left + contentW - 28, stripY + 60);
    ctx.textAlign = 'center';

    // Motivation card.
    const msg = motivationFor(data);
    const msgY = stripY + 128;
    roundRect(ctx, left, msgY, contentW, 116, 30);
    ctx.fillStyle = '#FFF8E7';
    ctx.fill();
    ctx.strokeStyle = '#FCD34D';
    ctx.lineWidth = 3;
    ctx.stroke();
    setFont(ctx, 31, 'bold');
    ctx.fillStyle = '#B45309';
    ctx.fillText(msg[0], centerX, msgY + 48);
    setFont(ctx, 25, 'bold');
    ctx.fillStyle = '#D97706';
    ctx.fillText(msg[1], centerX, msgY + 88);

    // Sun mascot + clouds.
    drawCloud(ctx, 250, 1252, 0.8, 0.55);
    drawCloud(ctx, W - 310, 1232, 0.7, 0.5);
    drawSunMascot(ctx, centerX, 1250, 68);

    // Footer.
    setFont(ctx, 21, 'bold');
    ctx.fillStyle = '#94A3B8';
    ctx.fillText(`Sunny Kids 英语乐园 · 生成于 ${todayKey()}`, centerX, H - 78);
  }

  // ---------- overlay / interaction ----------
  let overlayEl = null;
  let canvasEl = null;
  let msgEl = null;
  let lastFocus = null;

  function ensureOverlay() {
    if (overlayEl && document.body.contains(overlayEl)) return overlayEl;
    overlayEl = document.createElement('div');
    overlayEl.id = 'sunnyReportOverlay';
    overlayEl.className = 'sunny-report-overlay hidden';
    overlayEl.setAttribute('role', 'dialog');
    overlayEl.setAttribute('aria-modal', 'true');
    overlayEl.setAttribute('aria-labelledby', 'sunnyReportTitle');
    overlayEl.innerHTML = `
      <div class="sunny-report-backdrop" data-sunny-report-close></div>
      <div class="sunny-report-modal">
        <button class="sunny-report-close" type="button" aria-label="关闭" data-sunny-report-close>✕</button>
        <div class="sunny-report-head">
          <h3 id="sunnyReportTitle">📊 本周学习报告</h3>
          <span>Weekly Report</span>
        </div>
        <div class="sunny-report-canvas-wrap">
          <canvas id="sunnyReportCanvas" width="${POSTER_W}" height="${POSTER_H}" aria-label="本周学习报告海报预览"></canvas>
        </div>
        <div class="sunny-report-actions">
          <button id="sunnyReportSaveBtn" class="sunny-report-btn primary" type="button">💾 保存图片</button>
          <button id="sunnyReportShareBtn" class="sunny-report-btn secondary hidden" type="button">📤 分享</button>
        </div>
        <div id="sunnyReportMsg" class="sunny-report-msg" aria-live="polite"></div>
        <p class="sunny-report-tip">长按海报也可以保存到相册 · Touch and hold to save</p>
      </div>
    `;
    document.body.appendChild(overlayEl);
    canvasEl = overlayEl.querySelector('#sunnyReportCanvas');
    msgEl = overlayEl.querySelector('#sunnyReportMsg');

    overlayEl.addEventListener('click', (ev) => {
      if (ev.target.closest('[data-sunny-report-close]')) close();
    });
    const saveBtn = overlayEl.querySelector('#sunnyReportSaveBtn');
    if (saveBtn) saveBtn.addEventListener('click', savePoster);
    const shareBtn = overlayEl.querySelector('#sunnyReportShareBtn');
    if (shareBtn) shareBtn.addEventListener('click', sharePoster);

    const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
    if (shareBtn && canShare) shareBtn.classList.remove('hidden');
    return overlayEl;
  }

  function setMsg(text, kind) {
    if (!msgEl) return;
    msgEl.textContent = text || '';
    msgEl.className = `sunny-report-msg${kind ? ` ${kind}` : ''}`;
  }

  function open() {
    ensureOverlay();
    try {
      syncToday();
    } catch (_) {}
    try {
      renderPoster(canvasEl, collectStats());
    } catch (err) {
      setMsg('海报生成失败，请刷新后重试。', 'err');
      if (window.console) console.warn('[SunnyReport] render failed', err);
    }
    setMsg('', '');
    lastFocus = document.activeElement;
    overlayEl.classList.remove('hidden');
    document.body.classList.add('sunny-report-lock');
    const closeBtn = overlayEl.querySelector('.sunny-report-close');
    if (closeBtn) {
      try {
        closeBtn.focus();
      } catch (_) {}
    }
  }

  function close() {
    if (!overlayEl) return;
    overlayEl.classList.add('hidden');
    document.body.classList.remove('sunny-report-lock');
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try {
        lastFocus.focus();
      } catch (_) {}
    }
  }

  function posterFilename() {
    return `sunny-kids-weekly-${todayKey()}.png`;
  }

  function canvasToBlob(canvas) {
    return new Promise((resolve, reject) => {
      if (!canvas) {
        reject(new Error('no canvas'));
        return;
      }
      try {
        if (typeof canvas.toBlob === 'function') {
          canvas.toBlob((blob) => {
            if (blob) resolve(blob);
            else reject(new Error('empty blob'));
          }, 'image/png');
          return;
        }
        const dataUrl = canvas.toDataURL('image/png');
        const parts = dataUrl.split(',');
        const raw = atob(parts[1]);
        const bytes = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
        resolve(new Blob([bytes], { type: 'image/png' }));
      } catch (err) {
        reject(err);
      }
    });
  }

  async function savePoster() {
    if (!canvasEl) return;
    try {
      const blob = await canvasToBlob(canvasEl);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = posterFilename();
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      setMsg('✅ 海报已保存！若没有自动下载，请长按图片保存。', 'ok');
    } catch (err) {
      setMsg('保存失败，请长按海报图片保存到相册。', 'err');
      if (window.console) console.warn('[SunnyReport] save failed', err);
    }
  }

  async function sharePoster() {
    if (!canvasEl || typeof navigator.share !== 'function') return;
    const shareData = {
      title: '本周学习报告 · Weekly Report',
      text: '看看我这一周的英语学习成果吧！'
    };
    try {
      const blob = await canvasToBlob(canvasEl);
      if (typeof File === 'function') {
        const file = new File([blob], posterFilename(), { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          shareData.files = [file];
        }
      }
    } catch (_) {
      // Fall back to sharing text only.
    }
    try {
      await navigator.share(shareData);
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      setMsg('分享没有成功，可以先保存图片再发给家人～', 'err');
    }
  }

  // ---------- init ----------
  function init() {
    try {
      syncToday();
    } catch (err) {
      if (window.console) console.warn('[SunnyReport] snapshot failed', err);
    }

    const entryBtn = document.getElementById('weeklyReportBtn');
    if (entryBtn) entryBtn.addEventListener('click', open);

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && overlayEl && !overlayEl.classList.contains('hidden')) close();
    });

    // Keep today's snapshot fresh when the tab is left open across midnight.
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        try {
          syncToday();
        } catch (_) {}
      }
    });
  }

  window.SunnyReport = {
    open,
    close,
    syncToday,
    collectStats,
    renderPoster,
    SNAPSHOT_KEY
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
