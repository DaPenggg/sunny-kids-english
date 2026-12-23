// Sunny Kids 英语乐园 - 「我的小世界」贴纸沙箱（P0 UI 创新 B）
// 独立模块：对外暴露 window.SunnyStickerWorld，不改动共享状态。
// 数据：
//   sunny_sticker_world_v1      布局 { version, items: [{ id, emoji, x, y, scale, z }] }
//   sunny_sticker_world_seen_v1 已提示过「新贴纸」的贴纸 id 列表（摆放后消掉提示）
// 贴纸目录复用 app.js 的 STICKERS；读取失败时用 ⭐ 兜底，不抛错。
(function () {
  'use strict';

  const LAYOUT_KEY = 'sunny_sticker_world_v1';
  const SEEN_KEY = 'sunny_sticker_world_seen_v1';
  const OWNED_KEY = 'sunny_kids_stickers';
  const LAYOUT_VERSION = 1;
  const MAX_ITEMS = 120;
  const MAX_UNDO = 30;
  const SCALE_MIN = 0.6;
  const SCALE_MAX = 2.2;
  const SCALE_STEP = 0.15;
  const LONG_PRESS_MS = 650;
  const DOUBLE_TAP_MS = 380;
  const DRAG_THRESHOLD = 6;
  const CLEAR_CONFIRM_MS = 3200;

  const ENCOURAGEMENTS = [
    '你把新朋友安家啦，小世界更热闹了！🌈',
    'Wow, what a lovely world! 布置得真好看 ✨',
    '新贴纸找到位置啦，真会安排！🌟'
  ];

  const state = {
    items: [],
    ownedIds: [],
    seenIds: new Set(),
    newStickerIds: new Set(),
    selectedItemId: null,
    selectedStickerId: null,
    undoStack: [],
    zCounter: 1,
    initialized: false,
    clearArmed: false,
    clearTimer: null,
    drag: null,
    lastTap: { id: null, at: 0 },
    placedNewThisVisit: false,
    els: {}
  };

  // ---------- 存储工具（隐私模式 / 坏数据都静默降级） ----------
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

  // ---------- 贴纸目录 / 已收集列表 ----------
  function getCatalog() {
    try {
      if (typeof STICKERS !== 'undefined' && Array.isArray(STICKERS)) return STICKERS;
    } catch (_) {
      /* app.js 未加载时静默兜底 */
    }
    return [];
  }

  function catalogEntry(id) {
    const list = getCatalog();
    for (let i = 0; i < list.length; i += 1) {
      if (list[i] && list[i].id === id) return list[i];
    }
    return null;
  }

  function readOwnedIds() {
    const raw = readJson(OWNED_KEY, []);
    if (!Array.isArray(raw)) return [];
    const out = [];
    raw.forEach((id) => {
      if (typeof id === 'string' && id && out.indexOf(id) === -1) out.push(id);
    });
    return out;
  }

  function readSeenIds() {
    const raw = readJson(SEEN_KEY, []);
    const set = new Set();
    if (Array.isArray(raw)) {
      raw.forEach((id) => {
        if (typeof id === 'string' && id) set.add(id);
      });
    }
    return set;
  }

  function saveSeenIds() {
    storageSet(SEEN_KEY, JSON.stringify(Array.from(state.seenIds)));
  }

  // ---------- 布局校验 / 持久化 ----------
  function makeItemId() {
    return 'sw' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function clampNum(value, min, max, fallback) {
    const n = Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function sanitizeEmoji(value) {
    if (typeof value !== 'string') return '⭐';
    const trimmed = value.trim();
    if (!trimmed) return '⭐';
    return Array.from(trimmed).slice(0, 8).join('');
  }

  function sanitizeLayout(raw) {
    const out = [];
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.items)) return out;
    const usedIds = new Set();
    raw.items.slice(0, MAX_ITEMS).forEach((it, idx) => {
      if (!it || typeof it !== 'object') return;
      let id = typeof it.id === 'string' && it.id ? it.id.slice(0, 60) : makeItemId();
      while (usedIds.has(id)) id = makeItemId();
      usedIds.add(id);
      out.push({
        id,
        emoji: sanitizeEmoji(it.emoji),
        x: clampNum(it.x, 0, 100, 50),
        y: clampNum(it.y, 0, 100, 50),
        scale: clampNum(it.scale, SCALE_MIN, SCALE_MAX, 1),
        z: Math.round(clampNum(it.z, 1, 100000, idx + 1))
      });
    });
    return out;
  }

  function loadLayout() {
    state.items = sanitizeLayout(readJson(LAYOUT_KEY, null));
    state.zCounter = state.items.reduce((max, it) => Math.max(max, it.z), 0) + 1;
  }

  let saveTimer = null;

  function flashSaveState(ok) {
    const el = state.els.saveState;
    if (!el) return;
    el.textContent = ok ? '已自动保存 ✓' : '本设备无法保存';
    el.classList.toggle('is-error', !ok);
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      el.textContent = '自动保存';
      el.classList.remove('is-error');
    }, 1800);
  }

  function saveLayout() {
    const payload = {
      version: LAYOUT_VERSION,
      items: state.items.map((it) => ({
        id: it.id,
        emoji: it.emoji,
        x: Math.round(it.x * 100) / 100,
        y: Math.round(it.y * 100) / 100,
        scale: Math.round(it.scale * 100) / 100,
        z: it.z
      }))
    };
    const ok = storageSet(LAYOUT_KEY, JSON.stringify(payload));
    flashSaveState(ok);
    return ok;
  }

  // ---------- 元素缓存 / 小提示 ----------
  function cacheElements() {
    state.els = {
      root: document.getElementById('stickerWorld'),
      stage: document.getElementById('swStage'),
      canvas: document.getElementById('swCanvas'),
      drawer: document.getElementById('swDrawer'),
      empty: document.getElementById('swEmpty'),
      undo: document.getElementById('swUndoBtn'),
      clear: document.getElementById('swClearBtn'),
      scaleTools: document.getElementById('swScaleTools'),
      scaleDown: document.getElementById('swScaleDown'),
      scaleUp: document.getElementById('swScaleUp'),
      scaleValue: document.getElementById('swScaleValue'),
      saveState: document.getElementById('swSaveState'),
      newBadge: document.getElementById('swNewBadge'),
      hint: document.getElementById('swHint')
    };
    return Boolean(
      state.els.root && state.els.stage && state.els.canvas && state.els.drawer
    );
  }

  let hintTimer = null;

  function setHint(text) {
    const el = state.els.hint;
    if (!el) return;
    el.textContent = text;
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => {
      if (el.textContent === text) el.textContent = '';
    }, 3200);
  }

  function showToast(text) {
    const el = document.createElement('div');
    el.className = 'sw-toast';
    el.textContent = text;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('is-show'));
    setTimeout(() => {
      el.classList.remove('is-show');
      setTimeout(() => el.remove(), 320);
    }, 2600);
  }

  // ---------- 渲染 ----------
  function getSelectedItem() {
    if (!state.selectedItemId) return null;
    return state.items.find((it) => it.id === state.selectedItemId) || null;
  }

  function renderItems() {
    const canvas = state.els.canvas;
    if (!canvas) return;
    canvas.textContent = '';
    state.items.forEach((it) => {
      const el = document.createElement('span');
      el.className = 'sw-item';
      el.dataset.itemId = it.id;
      el.textContent = it.emoji;
      el.style.left = it.x + '%';
      el.style.top = it.y + '%';
      el.style.zIndex = String(it.z);
      el.style.setProperty('--sw-scale', String(it.scale));
      el.setAttribute('role', 'img');
      el.setAttribute('aria-label', '贴纸 ' + it.emoji);
      el.tabIndex = 0;
      if (it.id === state.selectedItemId) el.classList.add('is-selected');
      canvas.appendChild(el);
    });
  }

  function renderDrawer() {
    const drawer = state.els.drawer;
    if (!drawer) return;
    drawer.textContent = '';
    if (!state.ownedIds.length) {
      const empty = document.createElement('div');
      empty.className = 'sw-drawer-empty';
      empty.textContent = '先去闯关收集贴纸吧';
      drawer.appendChild(empty);
    } else {
      state.ownedIds.forEach((id) => {
        const entry = catalogEntry(id);
        const emoji = entry && entry.emoji ? entry.emoji : '⭐';
        const name = entry && entry.name ? entry.name : id;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sw-drawer-item';
        btn.dataset.stickerId = id;
        btn.setAttribute('aria-label', name + (state.newStickerIds.has(id) ? '（新贴纸）' : ''));
        if (state.selectedStickerId === id) btn.classList.add('is-selected');
        if (state.newStickerIds.has(id)) btn.classList.add('is-new');
        const em = document.createElement('span');
        em.className = 'sw-drawer-emoji';
        em.textContent = emoji;
        btn.appendChild(em);
        if (state.newStickerIds.has(id)) {
          const badge = document.createElement('span');
          badge.className = 'sw-new-dot';
          badge.textContent = '✨';
          btn.appendChild(badge);
        }
        drawer.appendChild(btn);
      });
    }
    if (state.els.newBadge) {
      const hasNew = state.newStickerIds.size > 0;
      state.els.newBadge.classList.toggle('hidden', !hasNew);
      state.els.newBadge.textContent = hasNew
        ? `✨ 新贴纸 ×${state.newStickerIds.size}`
        : '✨ 新贴纸';
    }
  }

  function renderEmptyState() {
    const empty = state.els.empty;
    if (!empty) return;
    empty.classList.toggle('hidden', state.ownedIds.length > 0);
  }

  function renderToolbar() {
    const { undo, clear, scaleTools, scaleValue } = state.els;
    if (undo) undo.disabled = state.undoStack.length === 0;
    if (clear) {
      clear.disabled = state.items.length === 0;
      clear.textContent = state.clearArmed ? '⚠️ 确定清空？' : '🧹 清空';
      clear.classList.toggle('is-armed', state.clearArmed);
    }
    const selected = getSelectedItem();
    if (scaleTools) scaleTools.classList.toggle('hidden', !selected);
    if (selected && scaleValue) scaleValue.textContent = Math.round(selected.scale * 100) + '%';
  }

  function render() {
    if (!state.els.canvas) return;
    renderItems();
    renderDrawer();
    renderEmptyState();
    renderToolbar();
  }

  // ---------- 新贴纸同步（由 app.js 的 renderStickerHouse 调用） ----------
  function sync() {
    if (!state.initialized) return;
    state.ownedIds = readOwnedIds();
    const ownedSet = new Set(state.ownedIds);
    Array.from(state.newStickerIds).forEach((id) => {
      if (!ownedSet.has(id)) state.newStickerIds.delete(id);
    });
    state.ownedIds.forEach((id) => {
      if (!state.seenIds.has(id)) state.newStickerIds.add(id);
    });
    if (state.selectedStickerId && !ownedSet.has(state.selectedStickerId)) {
      state.selectedStickerId = null;
    }
    render();
  }

  // ---------- 撤销 / 清空 / 缩放 ----------
  function pushUndoSnapshot(snapshot) {
    const copy = snapshot || state.items.map((it) => Object.assign({}, it));
    state.undoStack.push(copy);
    if (state.undoStack.length > MAX_UNDO) state.undoStack.shift();
  }

  function undo() {
    if (!state.undoStack.length) return;
    state.items = state.undoStack.pop();
    state.selectedItemId = null;
    state.selectedStickerId = null;
    state.zCounter = state.items.reduce((max, it) => Math.max(max, it.z), 0) + 1;
    saveLayout();
    render();
    setHint('撤销好啦');
  }

  function resetClearArm() {
    clearTimeout(state.clearTimer);
    state.clearTimer = null;
    if (!state.clearArmed) return;
    state.clearArmed = false;
    renderToolbar();
  }

  function onClearClick() {
    if (!state.items.length) return;
    if (!state.clearArmed) {
      state.clearArmed = true;
      clearTimeout(state.clearTimer);
      state.clearTimer = setTimeout(resetClearArm, CLEAR_CONFIRM_MS);
      renderToolbar();
      setHint('再点一次「确定清空」才会清空哦');
      return;
    }
    pushUndoSnapshot();
    state.items = [];
    state.selectedItemId = null;
    state.clearArmed = false;
    clearTimeout(state.clearTimer);
    saveLayout();
    render();
    setHint('小世界清空啦，可以重新布置');
  }

  function changeScale(delta) {
    const item = getSelectedItem();
    if (!item) return;
    const next = clampNum(item.scale + delta, SCALE_MIN, SCALE_MAX, item.scale);
    if (next === item.scale) return;
    pushUndoSnapshot();
    item.scale = next;
    saveLayout();
    render();
  }

  // ---------- 放置 / 移除 ----------
  function addItem(stickerId, xPct, yPct) {
    if (state.items.length >= MAX_ITEMS) {
      setHint('小世界满啦，先移除一些贴纸吧');
      return;
    }
    const entry = catalogEntry(stickerId);
    const emoji = entry && entry.emoji ? entry.emoji : '⭐';
    pushUndoSnapshot();
    const item = {
      id: makeItemId(),
      emoji,
      x: clampNum(xPct, 3, 97, 50),
      y: clampNum(yPct, 5, 95, 50),
      scale: 1,
      z: state.zCounter++
    };
    state.items.push(item);
    state.selectedItemId = item.id;
    if (state.newStickerIds.has(stickerId)) {
      state.newStickerIds.delete(stickerId);
      state.seenIds.add(stickerId);
      saveSeenIds();
      state.placedNewThisVisit = true;
    }
    state.selectedStickerId = null;
    saveLayout();
    render();
    setHint('放进小世界啦！拖一拖可以换位置');
  }

  function removeItem(id) {
    const idx = state.items.findIndex((it) => it.id === id);
    if (idx < 0) return;
    pushUndoSnapshot();
    state.items.splice(idx, 1);
    if (state.selectedItemId === id) state.selectedItemId = null;
    saveLayout();
    render();
    setHint('贴纸回到抽屉里啦');
  }

  // ---------- 坐标 ----------
  function canvasRect() {
    return state.els.canvas ? state.els.canvas.getBoundingClientRect() : null;
  }

  function pointInCanvas(clientX, clientY) {
    const rect = canvasRect();
    if (!rect || !rect.width || !rect.height) return false;
    return (
      clientX >= rect.left &&
      clientX <= rect.right &&
      clientY >= rect.top &&
      clientY <= rect.bottom
    );
  }

  function canvasPercent(clientX, clientY) {
    const rect = canvasRect();
    if (!rect || !rect.width || !rect.height) return null;
    return {
      x: clampNum(((clientX - rect.left) / rect.width) * 100, 0, 100, 50),
      y: clampNum(((clientY - rect.top) / rect.height) * 100, 0, 100, 50)
    };
  }

  // ---------- 从抽屉拖出 / 点选 ----------
  function createGhost(stickerId) {
    const entry = catalogEntry(stickerId);
    const ghost = document.createElement('div');
    ghost.className = 'sw-ghost';
    ghost.textContent = entry && entry.emoji ? entry.emoji : '⭐';
    document.body.appendChild(ghost);
    return ghost;
  }

  function moveGhost(ghost, x, y) {
    if (!ghost) return;
    ghost.style.left = x + 'px';
    ghost.style.top = y + 'px';
  }

  function setDropHighlight(on) {
    if (state.els.stage) state.els.stage.classList.toggle('is-drop-target', Boolean(on));
  }

  function selectDrawerSticker(stickerId) {
    state.selectedStickerId = state.selectedStickerId === stickerId ? null : stickerId;
    state.selectedItemId = null;
    render();
    if (state.selectedStickerId) setHint('再点一下小世界的空地，就能放下贴纸');
  }

  function onDrawerPointerDown(e) {
    const chip = e.target && e.target.closest ? e.target.closest('.sw-drawer-item') : null;
    if (!chip || e.button > 0 || state.drag) return;
    const stickerId = chip.dataset.stickerId;
    if (!stickerId) return;
    e.preventDefault();
    const pointerId = e.pointerId;
    const startX = e.clientX;
    const startY = e.clientY;
    let ghost = null;
    let moved = false;
    state.drag = { pointerId, kind: 'drawer' };

    const onMove = (ev) => {
      if (ev.pointerId !== pointerId) return;
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      if (!moved) {
        moved = true;
        ghost = createGhost(stickerId);
      }
      moveGhost(ghost, ev.clientX, ev.clientY);
      setDropHighlight(pointInCanvas(ev.clientX, ev.clientY));
    };

    const finish = (ev) => {
      if (ev.pointerId !== pointerId) return;
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', finish);
      document.removeEventListener('pointercancel', finish);
      state.drag = null;
      if (ghost) ghost.remove();
      setDropHighlight(false);
      if (!moved) {
        selectDrawerSticker(stickerId);
        return;
      }
      if (pointInCanvas(ev.clientX, ev.clientY)) {
        const pt = canvasPercent(ev.clientX, ev.clientY);
        if (pt) addItem(stickerId, pt.x, pt.y);
      }
    };

    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', finish);
    document.addEventListener('pointercancel', finish);
  }

  // ---------- 画布上的贴纸：拖动 / 双击 / 长按 ----------
  function onItemPointerDown(e, el) {
    const id = el.dataset.itemId;
    const item = state.items.find((it) => it.id === id);
    if (!item || e.button > 0 || state.drag) return;
    e.preventDefault();
    const pointerId = e.pointerId;
    const startX = e.clientX;
    const startY = e.clientY;
    const startItemX = item.x;
    const startItemY = item.y;
    const rect = canvasRect();
    const before = state.items.map((it) => Object.assign({}, it));
    let moved = false;
    let longPressed = false;
    let snapshotPushed = false;

    state.selectedItemId = id;
    state.selectedStickerId = null;
    Array.from(state.els.canvas.querySelectorAll('.sw-item.is-selected')).forEach((node) => {
      node.classList.remove('is-selected');
    });
    el.classList.add('is-selected');
    renderToolbar();
    state.drag = { pointerId, kind: 'item' };

    const longTimer = setTimeout(() => {
      if (moved) return;
      longPressed = true;
      removeItem(id);
    }, LONG_PRESS_MS);

    const onMove = (ev) => {
      if (ev.pointerId !== pointerId) return;
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      if (!moved) {
        moved = true;
        clearTimeout(longTimer);
        if (!snapshotPushed) {
          pushUndoSnapshot(before);
          snapshotPushed = true;
        }
        item.z = state.zCounter++;
        el.style.zIndex = String(item.z);
      }
      if (!rect || !rect.width || !rect.height) return;
      item.x = clampNum(startItemX + (dx / rect.width) * 100, 2, 98, item.x);
      item.y = clampNum(startItemY + (dy / rect.height) * 100, 3, 97, item.y);
      el.style.left = item.x + '%';
      el.style.top = item.y + '%';
    };

    const finish = (ev) => {
      if (ev.pointerId !== pointerId) return;
      clearTimeout(longTimer);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', finish);
      document.removeEventListener('pointercancel', finish);
      state.drag = null;
      if (longPressed) return;
      if (moved) {
        saveLayout();
        renderToolbar();
        setHint('位置记下来啦');
        return;
      }
      const now = Date.now();
      if (state.lastTap.id === id && now - state.lastTap.at < DOUBLE_TAP_MS) {
        state.lastTap = { id: null, at: 0 };
        removeItem(id);
        return;
      }
      state.lastTap = { id, at: now };
      render();
    };

    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', finish);
    document.addEventListener('pointercancel', finish);
  }

  function onCanvasPointerDown(e) {
    const target = e.target;
    const itemEl = target && target.closest ? target.closest('.sw-item') : null;
    if (itemEl) {
      onItemPointerDown(e, itemEl);
      return;
    }
    if (e.button > 0) return;
    if (state.selectedStickerId) {
      const pt = canvasPercent(e.clientX, e.clientY);
      if (pt) {
        e.preventDefault();
        addItem(state.selectedStickerId, pt.x, pt.y);
      }
      return;
    }
    if (state.selectedItemId) {
      state.selectedItemId = null;
      render();
    }
  }

  function onCanvasKeyDown(e) {
    const item = getSelectedItem();
    if (!item) return;
    if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      removeItem(item.id);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      pushUndoSnapshot();
      if (e.key === 'ArrowLeft') item.x = clampNum(item.x - 2, 2, 98, item.x);
      if (e.key === 'ArrowRight') item.x = clampNum(item.x + 2, 2, 98, item.x);
      if (e.key === 'ArrowUp') item.y = clampNum(item.y - 2, 3, 97, item.y);
      if (e.key === 'ArrowDown') item.y = clampNum(item.y + 2, 3, 97, item.y);
      saveLayout();
      render();
    } else if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      changeScale(SCALE_STEP);
    } else if (e.key === '-') {
      e.preventDefault();
      changeScale(-SCALE_STEP);
    }
  }

  // ---------- 离开贴纸屋时给一句鼓励 ----------
  function onDocumentClick(e) {
    const target = e.target;
    const tabBtn = target && target.closest ? target.closest('.tab-btn') : null;
    if (!tabBtn) return;
    if (tabBtn.dataset.tab === 'stickers') return;
    if (!state.placedNewThisVisit) return;
    state.placedNewThisVisit = false;
    showToast(ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)]);
  }

  // ---------- 初始化 ----------
  function bindEvents() {
    const els = state.els;
    els.drawer.addEventListener('pointerdown', onDrawerPointerDown);
    els.canvas.addEventListener('pointerdown', onCanvasPointerDown);
    els.canvas.addEventListener('keydown', onCanvasKeyDown);
    els.canvas.addEventListener('focusin', (e) => {
      const itemEl = e.target && e.target.closest ? e.target.closest('.sw-item') : null;
      if (!itemEl) return;
      state.selectedItemId = itemEl.dataset.itemId;
      state.selectedStickerId = null;
      renderToolbar();
    });
    if (els.undo) els.undo.addEventListener('click', undo);
    if (els.clear) els.clear.addEventListener('click', onClearClick);
    if (els.scaleDown) els.scaleDown.addEventListener('click', () => changeScale(-SCALE_STEP));
    if (els.scaleUp) els.scaleUp.addEventListener('click', () => changeScale(SCALE_STEP));
    if (els.stage) els.stage.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('click', onDocumentClick);
    window.addEventListener('pagehide', () => {
      state.placedNewThisVisit = false;
    });
  }

  function init() {
    if (state.initialized) return;
    if (!cacheElements()) return;
    state.seenIds = readSeenIds();
    const hasSeenKey = storageGet(SEEN_KEY) !== null;
    state.ownedIds = readOwnedIds();
    if (!hasSeenKey) {
      // 第一次启用沙箱：把已有贴纸视为已看过，避免全部标成「新贴纸」。
      state.ownedIds.forEach((id) => state.seenIds.add(id));
      saveSeenIds();
    }
    state.ownedIds.forEach((id) => {
      if (!state.seenIds.has(id)) state.newStickerIds.add(id);
    });
    loadLayout();
    bindEvents();
    state.initialized = true;
    render();
  }

  window.SunnyStickerWorld = {
    init,
    sync,
    render,
    getLayout: () => ({
      version: LAYOUT_VERSION,
      items: state.items.map((it) => Object.assign({}, it))
    }),
    getNewStickerIds: () => Array.from(state.newStickerIds)
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
