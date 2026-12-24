// Sunny Kids 英语乐园 - Multi-baby Profiles, Family Sync Code & Local Voice Replay
(function () {
  const SUPABASE_URL = 'https://lvuplskcyibehuqntgrg.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_51tfNqcFE-fCqdfVDdkTsQ_Auvd1FF-';

  const PROFILES_KEY = 'sunny_kids_profiles_v1';
  const ACTIVE_ID_KEY = 'sunny_kids_active_profile_v1';
  const DATA_PREFIX = 'sunny_kids_profile_data_';
  const SYNC_CODE_KEY = 'sunny_kids_sync_code';
  const SYNC_AT_KEY = 'sunny_kids_last_sync_at';
  /* P06-SYNC START */
  // 客户端有效期显示与最小间隔限速；真正的过期 / 限流 / RLS 必须在 Supabase 服务端做。
  const SYNC_META_KEY = 'sunny_kids_sync_meta_v1';
  const SYNC_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 建议有效期 30 天（仅客户端展示）
  const CREATE_MIN_GAP_MS = 60 * 1000; // 两次生成同步码至少间隔 60 秒
  const PULL_MIN_GAP_MS = 15 * 1000; // 两次使用同步码至少间隔 15 秒
  const MAX_PULL_FAILS = 5; // 连续失败 5 次后冷却
  const PULL_COOLDOWN_MS = 5 * 60 * 1000; // 冷却 5 分钟
  /* P06-SYNC END */

  const STATE_KEYS = {
    stars: 'sunny_kids_stars',
    ageLevel: 'sunny_kids_age_level',
    bookPassed: 'sunny_kids_book_passed',
    shadowDone: 'sunny_kids_shadow_done',
    mapStars: 'sunny_kids_map_stars',
    stickers: 'sunny_kids_stickers',
    streakDays: 'sunny_kids_streak_days',
    daily: 'sunny_kids_daily',
    /* B3-FAMILYSYNC START */
    // 分层学习进度（听音 / seed 计划 / SRS）也纳入家庭同步。
    listen2: 'sunny_listen2_v1',
    seedPlan: 'sunny_seed_plan_v1',
    lifeScenes: 'sunny_life_scenes_v1',
    phonics: 'sunny_phonics_v1',
    storyUnits: 'sunny_story_units_v1',
    dailyRitual: 'sunny_daily_ritual_v1',
    identity: 'sunny_identity_v1',
    srs: 'sunny_srs_v1'
    /* B3-FAMILYSYNC END */
  };

  /* B3-FAMILYSYNC START */
  // 所有新增进度 key 都是 JSON 对象；缺失时统一按空对象处理。
  const EXTRA_SNAPSHOT_FIELDS = ['listen2', 'seedPlan', 'lifeScenes', 'phonics', 'storyUnits', 'dailyRitual', 'identity', 'srs'];

  function emptyExtraSnapshot() {
    const out = {};
    EXTRA_SNAPSHOT_FIELDS.forEach((field) => { out[field] = {}; });
    return out;
  }
  /* B3-FAMILYSYNC END */

  const AVATARS = ['🌞', '🐻', '🐰', '🐱', '🐼', '🦊', '🦁', '🦄', '🐸', '🐧'];

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function snapshotActiveFromStorage() {
    return {
      stars: Number(localStorage.getItem(STATE_KEYS.stars) || 0),
      ageLevel: localStorage.getItem(STATE_KEYS.ageLevel) || 'starter',
      bookPassed: safeParse(localStorage.getItem(STATE_KEYS.bookPassed), {}),
      shadowDone: safeParse(localStorage.getItem(STATE_KEYS.shadowDone), {}),
      mapStars: safeParse(localStorage.getItem(STATE_KEYS.mapStars), {}),
      stickers: safeParse(localStorage.getItem(STATE_KEYS.stickers), []),
      streakDays: safeParse(localStorage.getItem(STATE_KEYS.streakDays), []),
      daily: safeParse(localStorage.getItem(STATE_KEYS.daily), null),
      /* B3-FAMILYSYNC START */
      listen2: safeParse(localStorage.getItem(STATE_KEYS.listen2), {}),
      seedPlan: safeParse(localStorage.getItem(STATE_KEYS.seedPlan), {}),
      lifeScenes: safeParse(localStorage.getItem(STATE_KEYS.lifeScenes), {}),
      phonics: safeParse(localStorage.getItem(STATE_KEYS.phonics), {}),
      storyUnits: safeParse(localStorage.getItem(STATE_KEYS.storyUnits), {}),
      dailyRitual: safeParse(localStorage.getItem(STATE_KEYS.dailyRitual), {}),
      identity: safeParse(localStorage.getItem(STATE_KEYS.identity), {}),
      srs: safeParse(localStorage.getItem(STATE_KEYS.srs), {}),
      /* B3-FAMILYSYNC END */
      updatedAt: Date.now()
    };
  }

  function writeSnapshotToStorage(snap, options) {
    const s = snap || {};
    localStorage.setItem(STATE_KEYS.stars, String(Number(s.stars || 0)));
    /* AGE-TIER-B0 START */
    localStorage.setItem(STATE_KEYS.ageLevel, ['seed', 'starter', 'explorer'].includes(s.ageLevel) ? s.ageLevel : 'starter');
    /* AGE-TIER-B0 END */
    localStorage.setItem(STATE_KEYS.bookPassed, JSON.stringify(s.bookPassed || {}));
    localStorage.setItem(STATE_KEYS.shadowDone, JSON.stringify(s.shadowDone || {}));
    localStorage.setItem(STATE_KEYS.mapStars, JSON.stringify(s.mapStars || {}));
    localStorage.setItem(STATE_KEYS.stickers, JSON.stringify(Array.isArray(s.stickers) ? s.stickers : []));
    localStorage.setItem(STATE_KEYS.streakDays, JSON.stringify(Array.isArray(s.streakDays) ? s.streakDays : []));
    if (s.daily) localStorage.setItem(STATE_KEYS.daily, JSON.stringify(s.daily));
    else localStorage.removeItem(STATE_KEYS.daily);
    /* B3-FAMILYSYNC START */
    // 旧快照没有这些字段时：普通场景按空进度处理；
    // 云端导入旧快照（preserveMissing）则保留本机已有进度，避免老快照覆盖新数据。
    const preserveMissing = Boolean(options && options.preserveMissing);
    EXTRA_SNAPSHOT_FIELDS.forEach((field) => {
      const key = STATE_KEYS[field];
      const value = s[field];
      if (value === undefined || value === null) {
        if (!preserveMissing) localStorage.setItem(key, '{}');
        return;
      }
      localStorage.setItem(key, JSON.stringify(value));
    });
    /* B3-FAMILYSYNC END */
  }

  function ensureInit() {
    let profiles = safeParse(localStorage.getItem(PROFILES_KEY), null);
    if (!Array.isArray(profiles) || profiles.length === 0) {
      const snap = snapshotActiveFromStorage();
      const def = {
        id: 'default',
        name: '小太阳宝贝',
        avatar: '🌞',
        ageLevel: snap.ageLevel || 'starter'
      };
      profiles = [def];
      localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
      localStorage.setItem(ACTIVE_ID_KEY, def.id);
      localStorage.setItem(`${DATA_PREFIX}${def.id}`, JSON.stringify(snap));
    }
    const activeId = localStorage.getItem(ACTIVE_ID_KEY);
    if (!profiles.some((p) => p.id === activeId)) {
      localStorage.setItem(ACTIVE_ID_KEY, profiles[0].id);
    }
    return profiles;
  }

  function getProfiles() {
    return ensureInit();
  }

  function getActiveId() {
    ensureInit();
    return localStorage.getItem(ACTIVE_ID_KEY) || 'default';
  }

  function getActiveProfile() {
    const profiles = ensureInit();
    const id = getActiveId();
    return profiles.find((p) => p.id === id) || profiles[0];
  }

  function saveCurrentSnapshot() {
    const id = getActiveId();
    const snap = snapshotActiveFromStorage();
    localStorage.setItem(`${DATA_PREFIX}${id}`, JSON.stringify(snap));
    const profiles = getProfiles();
    const idx = profiles.findIndex((p) => p.id === id);
    if (idx >= 0 && profiles[idx].ageLevel !== snap.ageLevel) {
      profiles[idx].ageLevel = snap.ageLevel;
      localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
    }
    return snap;
  }

  function getProfileStats(profileId) {
    if (profileId === getActiveId()) return snapshotActiveFromStorage();
    return safeParse(localStorage.getItem(`${DATA_PREFIX}${profileId}`), {
      stars: 0, ageLevel: 'starter', bookPassed: {}, shadowDone: {}, mapStars: {}, stickers: [], streakDays: [], daily: null,
      /* B3-FAMILYSYNC START */
      ...emptyExtraSnapshot()
      /* B3-FAMILYSYNC END */
    });
  }

  function getAllProgressMap() {
    saveCurrentSnapshot();
    const map = {};
    for (const p of getProfiles()) {
      map[p.id] = getProfileStats(p.id);
    }
    return map;
  }

  function switchProfile(nextId) {
    const profiles = getProfiles();
    if (!profiles.some((p) => p.id === nextId)) return null;
    saveCurrentSnapshot();
    localStorage.setItem(ACTIVE_ID_KEY, nextId);
    const snap = safeParse(localStorage.getItem(`${DATA_PREFIX}${nextId}`), {
      stars: 0,
      ageLevel: (profiles.find((p) => p.id === nextId) || {}).ageLevel || 'starter',
      bookPassed: {},
      shadowDone: {},
      mapStars: {},
      stickers: [],
      streakDays: [],
      daily: null,
      /* B3-FAMILYSYNC START */
      ...emptyExtraSnapshot()
      /* B3-FAMILYSYNC END */
    });
    writeSnapshotToStorage(snap);
    return getActiveProfile();
  }

  function addProfile({ name, avatar, ageLevel }) {
    const profiles = getProfiles();
    if (profiles.length >= 6) throw new Error('最多支持 6 个宝宝档案');
    const cleanName = String(name || '').trim().slice(0, 16);
    if (!cleanName) throw new Error('请输入宝宝昵称');
    saveCurrentSnapshot();
    const id = `kid_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    /* AGE-TIER-B0 START */
    const level = ['seed', 'starter', 'explorer'].includes(ageLevel) ? ageLevel : 'starter';
    /* AGE-TIER-B0 END */
    const profile = {
      id,
      name: cleanName,
      avatar: AVATARS.includes(avatar) ? avatar : '🐻',
      ageLevel: level
    };
    profiles.push(profile);
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
    localStorage.setItem(`${DATA_PREFIX}${id}`, JSON.stringify({
      stars: 0, ageLevel: level, bookPassed: {}, shadowDone: {}, mapStars: {}, stickers: [], streakDays: [], daily: null, updatedAt: Date.now(),
      /* B3-FAMILYSYNC START */
      ...emptyExtraSnapshot()
      /* B3-FAMILYSYNC END */
    }));
    scheduleAutoPush();
    return profile;
  }

  function deleteProfile(profileId) {
    const profiles = getProfiles();
    if (profiles.length <= 1) throw new Error('至少需要保留 1 个宝宝档案');
    const next = profiles.filter((p) => p.id !== profileId);
    if (next.length === profiles.length) return false;
    localStorage.setItem(PROFILES_KEY, JSON.stringify(next));
    localStorage.removeItem(`${DATA_PREFIX}${profileId}`);
    if (getActiveId() === profileId) {
      localStorage.setItem(ACTIVE_ID_KEY, next[0].id);
      const snap = getProfileStats(next[0].id);
      writeSnapshotToStorage(snap);
    }
    scheduleAutoPush();
    return true;
  }

  function generateSyncCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    for (let i = 0; i < 8; i++) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    return `${out.slice(0, 4)}-${out.slice(4)}`;
  }

  function getSyncCode() {
    return localStorage.getItem(SYNC_CODE_KEY) || '';
  }

  function getLastSyncAt() {
    return localStorage.getItem(SYNC_AT_KEY) || '';
  }

  /* P06-SYNC START */
  function formatGap(ms) {
    const sec = Math.max(0, Math.ceil(ms / 1000));
    if (sec < 60) return `${sec} 秒`;
    return `${Math.ceil(sec / 60)} 分钟`;
  }

  function loadSyncMeta() {
    const raw = safeParse(localStorage.getItem(SYNC_META_KEY), null);
    const meta = raw && typeof raw === 'object' ? raw : {};
    return {
      v: 1,
      code: typeof meta.code === 'string' ? meta.code : '',
      createdAt: Math.max(0, Number(meta.createdAt) || 0),
      lastCreateAt: Math.max(0, Number(meta.lastCreateAt) || 0),
      lastPullAt: Math.max(0, Number(meta.lastPullAt) || 0),
      pullFails: Math.max(0, Number(meta.pullFails) || 0),
      cooldownUntil: Math.max(0, Number(meta.cooldownUntil) || 0)
    };
  }

  function saveSyncMeta(meta) {
    try {
      localStorage.setItem(SYNC_META_KEY, JSON.stringify(meta));
    } catch (_) {}
  }

  function noteSyncCode(code) {
    const meta = loadSyncMeta();
    if (meta.code !== code || !meta.createdAt) {
      meta.code = code;
      meta.createdAt = Date.now();
    }
    saveSyncMeta(meta);
    return meta;
  }

  // 供 UI 展示：有效期（客户端建议值）、剩余天数、限速 / 冷却状态。
  function getSyncStatus() {
    const meta = loadSyncMeta();
    const code = getSyncCode();
    const lastSync = Date.parse(getLastSyncAt());
    const createdAt = code && meta.code === code && meta.createdAt
      ? meta.createdAt
      : (code && Number.isFinite(lastSync) ? lastSync : 0);
    const expiresAt = createdAt ? createdAt + SYNC_TTL_MS : 0;
    const now = Date.now();
    const cooldownMs = Math.max(0, meta.cooldownUntil - now);
    const pullWaitMs = Math.max(0, PULL_MIN_GAP_MS - (now - meta.lastPullAt));
    const createWaitMs = Math.max(0, CREATE_MIN_GAP_MS - (now - meta.lastCreateAt));
    return {
      code,
      createdAt,
      expiresAt,
      daysLeft: expiresAt ? Math.max(0, Math.ceil((expiresAt - now) / (24 * 60 * 60 * 1000))) : 0,
      expired: Boolean(expiresAt && expiresAt <= now),
      pullFails: meta.pullFails,
      failsLeft: Math.max(0, MAX_PULL_FAILS - meta.pullFails),
      cooldownMs,
      pullWaitMs,
      createWaitMs,
      ttlDays: Math.round(SYNC_TTL_MS / (24 * 60 * 60 * 1000))
    };
  }

  function assertCreateAllowed() {
    const meta = loadSyncMeta();
    const wait = CREATE_MIN_GAP_MS - (Date.now() - meta.lastCreateAt);
    if (meta.lastCreateAt && wait > 0) {
      throw new Error(`生成同步码太频繁，请 ${formatGap(wait)}后再试`);
    }
  }

  function assertPullAllowed() {
    const meta = loadSyncMeta();
    const now = Date.now();
    if (meta.cooldownUntil > now) {
      throw new Error(`失败次数过多，请 ${formatGap(meta.cooldownUntil - now)}后再试`);
    }
    const wait = PULL_MIN_GAP_MS - (now - meta.lastPullAt);
    if (meta.lastPullAt && wait > 0) {
      throw new Error(`操作太频繁，请 ${formatGap(wait)}后再试`);
    }
    meta.lastPullAt = now;
    saveSyncMeta(meta);
  }

  function notePullResult(ok) {
    const meta = loadSyncMeta();
    if (ok) {
      meta.pullFails = 0;
      meta.cooldownUntil = 0;
    } else {
      meta.pullFails = Math.max(0, Number(meta.pullFails) || 0) + 1;
      if (meta.pullFails >= MAX_PULL_FAILS) {
        meta.cooldownUntil = Date.now() + PULL_COOLDOWN_MS;
      }
    }
    saveSyncMeta(meta);
  }
  /* P06-SYNC END */

  async function callRpc(fnName, body) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fnName}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`
      },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      const text = await res.text();
      if (text.includes('family_not_found')) throw new Error('未找到该同步码，请检查是否输入正确');
      if (text.includes('sync_code_expired')) throw new Error('同步码已过期，请重新生成');
      if (text.includes('rate_limited')) throw new Error('操作太频繁，请稍后再试');
      if (text.includes('payload_too_large')) throw new Error('数据过大，无法同步');
      if (text.includes('invalid_sync_code')) throw new Error('同步码需为 6–16 位字母或数字');
      throw new Error(`同步失败 (${res.status})`);
    }
    const data = await res.json();
    if (data && data.ok === false) {
      if (data.error === 'family_not_found') throw new Error('未找到该同步码，请检查是否输入正确');
      if (data.error === 'sync_code_expired') throw new Error('同步码已过期，请重新生成');
      if (data.error === 'rate_limited') throw new Error('操作太频繁，请稍后再试');
      if (data.error === 'payload_too_large') throw new Error('数据过大，无法同步');
      if (data.error === 'invalid_sync_code') throw new Error('同步码需为 6–16 位字母或数字');
      throw new Error('同步失败，请稍后重试');
    }
    return data;
  }

  async function createAndUpload(customCode) {
    /* P06-SYNC START */
    assertCreateAllowed();
    const meta = loadSyncMeta();
    meta.lastCreateAt = Date.now();
    saveSyncMeta(meta);
    /* P06-SYNC END */
    const code = (customCode || generateSyncCode()).trim().toUpperCase();
    const profiles = getProfiles();
    const progress = getAllProgressMap();
    const res = await callRpc('sunny_kids_create_family', {
      p_sync_code: code,
      p_profiles: profiles,
      p_progress: progress
    });
    localStorage.setItem(SYNC_CODE_KEY, code);
    localStorage.setItem(SYNC_AT_KEY, res.updated_at || new Date().toISOString());
    /* P06-SYNC START */
    const done = loadSyncMeta();
    if (done.code !== code || !done.createdAt) {
      done.code = code;
      done.createdAt = Date.now();
    }
    done.pullFails = 0;
    done.cooldownUntil = 0;
    saveSyncMeta(done);
    /* P06-SYNC END */
    return { code, updatedAt: res.updated_at };
  }

  async function pushNow() {
    const code = getSyncCode();
    if (!code) return null;
    const profiles = getProfiles();
    const progress = getAllProgressMap();
    const res = await callRpc('sunny_kids_push_family', {
      p_sync_code: code,
      p_profiles: profiles,
      p_progress: progress
    });
    localStorage.setItem(SYNC_AT_KEY, res.updated_at || new Date().toISOString());
    return res;
  }

  async function pullByCode(inputCode) {
    const code = String(inputCode || '').trim().toUpperCase();
    if (!code) throw new Error('请输入家庭同步码');
    /* P06-SYNC START */
    assertPullAllowed();
    /* P06-SYNC END */
    let res;
    try {
      res = await callRpc('sunny_kids_pull_family', { p_sync_code: code });
    } catch (err) {
      /* P06-SYNC START */
      notePullResult(false);
      /* P06-SYNC END */
      throw err;
    }
    const profiles = Array.isArray(res.profiles) && res.profiles.length > 0 ? res.profiles : getProfiles();
    const progress = res.progress && typeof res.progress === 'object' ? res.progress : {};

    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
    for (const p of profiles) {
      if (progress[p.id]) {
        localStorage.setItem(`${DATA_PREFIX}${p.id}`, JSON.stringify(progress[p.id]));
      }
    }
    const currentId = getActiveId();
    const targetId = profiles.some((p) => p.id === currentId) ? currentId : profiles[0].id;
    localStorage.setItem(ACTIVE_ID_KEY, targetId);
    /* B3-FAMILYSYNC START */
    // 旧云端快照没有新进度字段：保留本机已有数据，不让老快照把它清空。
    writeSnapshotToStorage(progress[targetId] || safeParse(localStorage.getItem(`${DATA_PREFIX}${targetId}`), {}), { preserveMissing: true });
    /* B3-FAMILYSYNC END */

    localStorage.setItem(SYNC_CODE_KEY, code);
    localStorage.setItem(SYNC_AT_KEY, res.updated_at || new Date().toISOString());
    /* P06-SYNC START */
    noteSyncCode(code);
    notePullResult(true);
    /* P06-SYNC END */
    return { code, profiles, updatedAt: res.updated_at };
  }

  function unbindSync() {
    localStorage.removeItem(SYNC_CODE_KEY);
    localStorage.removeItem(SYNC_AT_KEY);
    /* P06-SYNC START */
    // 只清掉同步码与有效期信息，保留限速 / 冷却时间，避免解绑后立刻绕过限制。
    const meta = loadSyncMeta();
    meta.code = '';
    meta.createdAt = 0;
    saveSyncMeta(meta);
    /* P06-SYNC END */
  }

  let pushTimer = null;
  function scheduleAutoPush() {
    saveCurrentSnapshot();
    if (!getSyncCode()) return;
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      pushNow().catch(() => {});
    }, 2500);
  }

  // Local-only voice recorder & replay (audio NEVER leaves the device!)
  const recordings = new Map(); // key -> { url, createdAt }
  let activeRecorder = null;
  let activeStream = null;
  let activeRecKey = null;
  let activeRecTimer = null;
  let replayAudio = null;

  function stopReplay() {
    if (replayAudio) {
      try {
        replayAudio.pause();
        replayAudio.currentTime = 0;
      } catch (_) {}
    }
  }

  function stopLocalRecording() {
    if (activeRecTimer) {
      clearTimeout(activeRecTimer);
      activeRecTimer = null;
    }
    if (activeRecorder && activeRecorder.state !== 'inactive') {
      try { activeRecorder.stop(); } catch (_) {}
    }
    if (activeStream) {
      try { activeStream.getTracks().forEach((t) => t.stop()); } catch (_) {}
      activeStream = null;
    }
    activeRecorder = null;
    activeRecKey = null;
  }

  function isRecordingSupported() {
    return Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== 'undefined');
  }

  async function toggleLocalRecord(key, { onStart, onStop, onError } = {}) {
    if (activeRecKey === key && activeRecorder) {
      stopLocalRecording();
      return;
    }
    stopLocalRecording();
    stopReplay();

    if (!isRecordingSupported()) {
      if (onError) onError(new Error('当前浏览器不支持本地录音'));
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      const recorder = new MediaRecorder(stream);
      activeStream = stream;
      activeRecorder = recorder;
      activeRecKey = key;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      recorder.onstop = () => {
        if (chunks.length > 0) {
          const prev = recordings.get(key);
          if (prev && prev.url) {
            try { URL.revokeObjectURL(prev.url); } catch (_) {}
          }
          const mime = recorder.mimeType || 'audio/webm';
          const blob = new Blob(chunks, { type: mime });
          recordings.set(key, { url: URL.createObjectURL(blob), createdAt: Date.now() });
        }
        if (activeStream) {
          try { activeStream.getTracks().forEach((t) => t.stop()); } catch (_) {}
          activeStream = null;
        }
        const hadAudio = recordings.has(key);
        activeRecorder = null;
        activeRecKey = null;
        if (activeRecTimer) {
          clearTimeout(activeRecTimer);
          activeRecTimer = null;
        }
        if (onStop) onStop(hadAudio);
      };

      recorder.start();
      if (onStart) onStart();
      activeRecTimer = setTimeout(() => {
        if (activeRecorder && activeRecorder.state !== 'inactive') {
          try { activeRecorder.stop(); } catch (_) {}
        }
      }, 10000);
    } catch (err) {
      stopLocalRecording();
      if (onError) onError(err);
    }
  }

  function hasRecording(key) {
    return recordings.has(key);
  }

  function playRecording(key, onEnd) {
    const rec = recordings.get(key);
    if (!rec || !rec.url) {
      if (onEnd) onEnd(false);
      return false;
    }
    stopLocalRecording();
    stopReplay();
    if (!replayAudio) replayAudio = new Audio();
    replayAudio.onended = () => { if (onEnd) onEnd(true); };
    replayAudio.onerror = () => { if (onEnd) onEnd(false); };
    replayAudio.src = rec.url;
    const p = replayAudio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => { if (onEnd) onEnd(false); });
    }
    return true;
  }

  ensureInit();

  window.SunnyFamily = {
    AVATARS,
    getProfiles,
    getActiveId,
    getActiveProfile,
    getProfileStats,
    switchProfile,
    addProfile,
    deleteProfile,
    saveCurrentSnapshot,
    getSyncCode,
    getLastSyncAt,
    /* P06-SYNC START */
    getSyncStatus,
    SYNC_TTL_MS,
    /* P06-SYNC END */
    createAndUpload,
    pullByCode,
    pushNow,
    unbindSync,
    scheduleAutoPush,
    voice: {
      isSupported: isRecordingSupported,
      toggleRecord: toggleLocalRecord,
      stopRecord: stopLocalRecording,
      hasRecording,
      playRecording,
      stopReplay
    }
  };
})();
