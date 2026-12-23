/* Sunny Songs · 儿歌磨耳朵模块 (B1-SONGS)
 * 纯原生 JS，无外部库、无网络请求；听过次数保存在 localStorage 的 sunny_songs_v1。
 * 数据来自 data-songs.js 的 window.SONGS，按年龄档的 maxLevel 过滤。
 * 对外接口：window.SunnySongs
 *   open() / close()            打开、关闭儿歌面板
 *   openSong(idOrSong)          直接打开某一首
 *   playAll() / nextSong()      逐句唱、下一首
 *   getVisibleSongs()           当前年龄档可见的儿歌
 *   getMaxLevel()               当前年龄档的最高内容级
 *   getStoredPlays()            每首歌的听过次数
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'sunny_songs_v1';
  const VERSION = 1;
  const STICKER_EMOJIS = ['🎤', '🎵', '🌟', '🎈', '🐣', '🎶'];

  const player = {
    song: null,
    line: -1,
    playing: false,
    slow: true,
    token: 0
  };

  let store = null;
  let initialized = false;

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

  function songList() {
    return Array.isArray(window.SONGS) ? window.SONGS : [];
  }

  // ---------------------------------------------------------
  // Age tier / level filtering (reuse app.js AGE_TIER state)
  // ---------------------------------------------------------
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
    const tier = getTierKey();
    return tier === 'seed' ? 1 : tier === 'explorer' ? 3 : 2;
  }

  function getVisibleSongs() {
    const max = getMaxLevel();
    return songList().filter((song) => {
      const level = Number(song && song.level);
      return !Number.isFinite(level) || level <= max;
    });
  }

  // ---------------------------------------------------------
  // Storage: sunny_songs_v1 { version, plays: { songId: count } }
  // ---------------------------------------------------------
  function emptyStore() {
    return { version: VERSION, plays: {} };
  }

  function loadStore() {
    if (store) return store;
    store = emptyStore();
    try {
      const raw = window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null;
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object' && parsed.plays && typeof parsed.plays === 'object') {
        Object.keys(parsed.plays).forEach((id) => {
          const count = Math.floor(Number(parsed.plays[id]) || 0);
          if (count > 0) store.plays[id] = count;
        });
      }
    } catch (_) {
      store = emptyStore();
    }
    return store;
  }

  function saveStore() {
    try {
      if (window.localStorage) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) {
      // 隐私模式或空间不足时静默降级为内存记录
    }
  }

  function getPlayCount(id) {
    loadStore();
    return store.plays[id] || 0;
  }

  function getHeardCount() {
    loadStore();
    return Object.keys(store.plays).length;
  }

  function recordPlay(id) {
    if (!id) return 0;
    loadStore();
    store.plays[id] = (store.plays[id] || 0) + 1;
    saveStore();
    return store.plays[id];
  }

  function getStoredPlays() {
    loadStore();
    return Object.assign({}, store.plays);
  }

  // ---------------------------------------------------------
  // Speech: reuse app.js speak() when available
  // ---------------------------------------------------------
  // 临时切换 app.js 的慢速开关，读完立即恢复，不改动全局设置。
  function applySlow(slow) {
    try {
      if (typeof state !== 'undefined' && state && typeof state.slowSpeech === 'boolean') {
        const prev = state.slowSpeech;
        state.slowSpeech = !!slow;
        return () => { state.slowSpeech = prev; };
      }
    } catch (_) { /* app.js 未加载时忽略 */ }
    return () => {};
  }

  function speakLine(text) {
    const clean = String(text || '').trim();
    if (!clean) return Promise.resolve();
    const restore = applySlow(player.slow);
    const done = () => restore();

    if (typeof window.speak === 'function') {
      try {
        return Promise.resolve(window.speak(clean)).then(done, done);
      } catch (_) {
        done();
      }
    }

    return new Promise((resolve) => {
      try {
        if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
          done();
          resolve();
          return;
        }
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(clean);
        utter.lang = 'en-US';
        utter.rate = player.slow ? 0.72 : 0.95;
        utter.onend = () => { done(); resolve(); };
        utter.onerror = () => { done(); resolve(); };
        window.speechSynthesis.speak(utter);
      } catch (_) {
        done();
        resolve();
      }
    });
  }

  // ---------------------------------------------------------
  // Rendering
  // ---------------------------------------------------------
  function renderTierTip() {
    const tip = el('songsTierTip');
    if (!tip) return;
    const tier = getTierKey();
    if (tier === 'seed') {
      tip.textContent = '🧸 3–4 岁亲子：只显示最简单的 L1 儿歌，请家长陪着一起做动作～';
    } else if (tier === 'explorer') {
      tip.textContent = '🚀 5–6 岁进阶：L1–L3 儿歌都有，试着大声跟着唱！';
    } else {
      tip.textContent = '🌱 4–5 岁启蒙：L1–L2 儿歌，边唱边做动作～';
    }
  }

  function renderStickerPill() {
    const pill = el('songsStickerPill');
    if (!pill) return;
    pill.textContent = `🎵 听过 ${getHeardCount()} 首`;
  }

  function renderList() {
    const grid = el('songsGrid');
    if (!grid) return;
    const songs = getVisibleSongs();
    grid.innerHTML = '';
    if (!songs.length) {
      grid.innerHTML = '<p class="songs-empty zh-hint">这个年龄档还没有儿歌哦～</p>';
      return;
    }
    songs.forEach((song) => {
      const count = getPlayCount(song.id);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'song-card';
      card.dataset.songId = song.id;
      card.innerHTML = `
        <span class="song-card-cover" aria-hidden="true">${esc(song.cover || '🎵')}</span>
        <span class="song-card-title">${esc(song.title)}</span>
        <span class="song-card-title-zh zh-hint">${esc(song.titleZh || '')}</span>
        <span class="song-card-meta">
          <span class="songs-level-pill level-${Number(song.level) || 1}">L${Number(song.level) || 1}</span>
          <span class="song-card-count">${count > 0 ? `🎵 听过 ${count} 次` : '🎵 还没听过'}</span>
        </span>`;
      card.addEventListener('click', () => {
        sfx('sfxPop');
        openSong(song);
      });
      grid.appendChild(card);
    });
  }

  function setActiveLine(index) {
    player.line = index;
    const wrap = el('songsLyrics');
    if (!wrap || typeof wrap.querySelectorAll !== 'function') return;
    wrap.querySelectorAll('.song-line').forEach((lineEl) => {
      lineEl.classList.toggle('active', Number(lineEl.dataset.index) === index);
    });
    const active = typeof wrap.querySelector === 'function' ? wrap.querySelector('.song-line.active') : null;
    if (active && typeof active.scrollIntoView === 'function') {
      try {
        active.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } catch (_) {
        active.scrollIntoView();
      }
    }
  }

  function renderLyrics() {
    const wrap = el('songsLyrics');
    if (!wrap || !player.song) return;
    const song = player.song;
    wrap.innerHTML = song.lyrics.map((line, i) => {
      const action = (song.actions && song.actions[i]) || '';
      return `
        <div class="song-line" data-index="${i}" role="button" tabindex="0">
          <span class="song-line-num" aria-hidden="true">${i + 1}</span>
          <div class="song-line-body">
            <p class="song-line-en">${esc(line.en)}</p>
            <p class="song-line-zh zh-hint">${esc(line.zh || '')}</p>
            ${action ? `<p class="song-line-action">${esc(action)}</p>` : ''}
          </div>
          <span class="song-line-play" aria-hidden="true">🔊</span>
        </div>`;
    }).join('');
    if (typeof wrap.querySelectorAll === 'function') {
      wrap.querySelectorAll('.song-line').forEach((lineEl) => {
        const playLine = () => {
          const idx = Number(lineEl.dataset.index);
          stopPlayback();
          setActiveLine(idx);
          speakLine(song.lyrics[idx].en);
        };
        lineEl.addEventListener('click', playLine);
        lineEl.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            playLine();
          }
        });
      });
    }
    setActiveLine(-1);
  }

  function showFeedback(text, pop) {
    const box = el('songsFeedback');
    if (!box) return;
    box.textContent = text;
    box.className = pop ? 'songs-feedback pop' : 'songs-feedback';
  }

  function updateSpeedBtn() {
    const btn = el('songsSpeedBtn');
    if (!btn) return;
    btn.textContent = player.slow ? '🐢 慢速' : '🐇 正常';
    btn.classList.toggle('active', player.slow);
  }

  function updatePlayAllBtn() {
    const btn = el('songsPlayAllBtn');
    if (!btn) return;
    btn.textContent = player.playing ? '⏹ 停一停' : '▶️ 逐句唱';
    btn.classList.toggle('playing', player.playing);
  }

  function openSong(idOrSong) {
    const song = typeof idOrSong === 'string'
      ? getVisibleSongs().find((item) => item.id === idOrSong) || songList().find((item) => item.id === idOrSong)
      : idOrSong;
    if (!song) return;
    stopPlayback();
    player.song = song;
    player.line = -1;

    const listView = el('songsListView');
    const playerView = el('songsPlayerView');
    if (listView) listView.classList.add('hidden');
    if (playerView) playerView.classList.remove('hidden');

    const cover = el('songsPlayerCover');
    if (cover) cover.textContent = song.cover || '🎵';
    const title = el('songsPlayerTitle');
    if (title) title.textContent = song.title;
    const titleZh = el('songsPlayerTitleZh');
    if (titleZh) titleZh.textContent = song.titleZh || '';
    const level = el('songsLevelPill');
    if (level) {
      level.textContent = `L${Number(song.level) || 1}`;
      level.className = `songs-level-pill level-${Number(song.level) || 1}`;
    }
    showFeedback('');
    renderLyrics();
    updateSpeedBtn();
    updatePlayAllBtn();
  }

  function showList() {
    stopPlayback();
    const listView = el('songsListView');
    const playerView = el('songsPlayerView');
    if (listView) listView.classList.remove('hidden');
    if (playerView) playerView.classList.add('hidden');
    renderList();
    renderStickerPill();
  }

  // ---------------------------------------------------------
  // Playback (karaoke: highlight each line while it is spoken)
  // ---------------------------------------------------------
  function stopPlayback() {
    player.playing = false;
    player.token += 1;
    if (typeof window.stopAllSpeech === 'function') {
      try { window.stopAllSpeech(); } catch (_) { /* noop */ }
    }
    updatePlayAllBtn();
  }

  async function playFrom(start) {
    const song = player.song;
    if (!song || !Array.isArray(song.lyrics) || !song.lyrics.length) return;
    stopPlayback();
    const token = player.token;
    player.playing = true;
    updatePlayAllBtn();

    for (let i = Math.max(0, start); i < song.lyrics.length; i++) {
      if (token !== player.token) return;
      setActiveLine(i);
      await speakLine(song.lyrics[i].en);
      if (token !== player.token) return;
    }

    player.playing = false;
    updatePlayAllBtn();
    if (token === player.token) finishSong();
  }

  function finishSong() {
    const song = player.song;
    if (!song) return;
    const count = recordPlay(song.id);
    const sticker = STICKER_EMOJIS[getHeardCount() % STICKER_EMOJIS.length];
    showFeedback(`🎉 太棒啦！《${song.title}》听过 ${count} 次，获得 ${sticker} 小歌手贴纸！`, true);
    sfx('sfxCorrect');
    confetti();
    renderStickerPill();
    renderList();
  }

  function playAll() {
    if (!player.song) return Promise.resolve();
    if (player.playing) {
      stopPlayback();
      return Promise.resolve();
    }
    const total = player.song.lyrics.length;
    const start = player.line >= 0 && player.line < total - 1 ? player.line + 1 : 0;
    return playFrom(start);
  }

  function replay() {
    if (!player.song) return Promise.resolve();
    showFeedback('');
    return playFrom(0);
  }

  function nextSong() {
    const list = getVisibleSongs();
    if (!list.length) return;
    const idx = player.song ? list.findIndex((song) => song.id === player.song.id) : -1;
    openSong(list[(idx + 1) % list.length]);
  }

  // ---------------------------------------------------------
  // Open / close
  // ---------------------------------------------------------
  function open() {
    const view = el('songsView');
    if (!view) return;
    view.classList.remove('hidden');
    if (typeof document !== 'undefined' && document.body) document.body.classList.add('songs-open');
    renderTierTip();
    showList();
    const back = el('songsBackBtn');
    if (back && typeof back.focus === 'function') {
      try { back.focus(); } catch (_) { /* noop */ }
    }
  }

  function close() {
    stopPlayback();
    const view = el('songsView');
    if (view) view.classList.add('hidden');
    if (typeof document !== 'undefined' && document.body) document.body.classList.remove('songs-open');
  }

  function onBack() {
    const playerView = el('songsPlayerView');
    if (playerView && !playerView.classList.contains('hidden')) {
      showList();
    } else {
      close();
    }
  }

  // ---------------------------------------------------------
  // Init
  // ---------------------------------------------------------
  function bindUi() {
    // 整张入口卡片都可点击（不只是按钮），并用事件委托兜底，
    // 避免入口被重新渲染后丢失监听。
    const openFromEvent = (event) => {
      const target = event && event.target;
      if (!target || typeof target.closest !== 'function') return;
      if (!target.closest('#songsEntryBtn, .songs-entry-card')) return;
      sfx('sfxPop');
      open();
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('click', openFromEvent);
    }

    const pairs = [
      ['songsBackBtn', onBack],
      ['songsSpeedBtn', () => {
        player.slow = !player.slow;
        updateSpeedBtn();
        sfx('sfxPop');
      }],
      ['songsPlayAllBtn', () => { playAll(); }],
      ['songsAgainBtn', () => { replay(); }],
      ['songsNextBtn', () => {
        sfx('sfxPop');
        nextSong();
      }]
    ];
    pairs.forEach(([id, handler]) => {
      const btn = el(id);
      if (btn) btn.addEventListener('click', handler);
    });

    const view = el('songsView');
    if (view) {
      view.addEventListener('click', (event) => {
        if (event.target === view) close();
      });
    }

    if (typeof document !== 'undefined') {
      document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        const box = el('songsView');
        if (box && !box.classList.contains('hidden')) close();
      });
    }
  }

  function init() {
    loadStore();
    if (initialized) {
      renderStickerPill();
      return;
    }
    initialized = true;
    bindUi();
    renderStickerPill();
  }

  window.SunnySongs = {
    STORAGE_KEY,
    init,
    open,
    close,
    openSong,
    playAll,
    nextSong,
    getMaxLevel,
    getVisibleSongs,
    getStoredPlays
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})();
