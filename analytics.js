// Sunny Kids 英语乐园 - Lightweight anonymous analytics via Supabase
(function () {
  const SUPABASE_URL = 'https://lvuplskcyibehuqntgrg.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_51tfNqcFE-fCqdfVDdkTsQ_Auvd1FF-';
  const DEVICE_KEY = 'sunny_kids_device_id';

  function getDeviceId() {
    try {
      let id = localStorage.getItem(DEVICE_KEY);
      if (!id || id.length < 8) {
        const rand = (window.crypto && window.crypto.randomUUID)
          ? window.crypto.randomUUID().replace(/-/g, '')
          : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 14)}`;
        id = rand.slice(0, 24);
        localStorage.setItem(DEVICE_KEY, id);
      }
      return id;
    } catch (_) {
      return `mem_${Math.random().toString(36).slice(2, 14)}`;
    }
  }

  function detectPlatform() {
    const host = (location.hostname || '').toLowerCase();
    const proto = (location.protocol || '').toLowerCase();
    const ua = navigator.userAgent || '';
    if (window.Capacitor || proto === 'capacitor:' || proto === 'file:') return 'apk';
    if (host.includes('vercel.app')) return 'vercel';
    if (host.includes('github.io')) return 'pages';
    if (host === 'localhost' || host === '127.0.0.1' || host === '') {
      if (/; wv\)/i.test(ua) && /Android/i.test(ua)) return 'apk';
      return 'local';
    }
    return 'web';
  }

  function detectDeviceLabel() {
    const ua = navigator.userAgent || '';
    const isWeChat = /MicroMessenger/i.test(ua);
    const isQQ = /\bQQ\//i.test(ua);
    const isIPad = /iPad/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
    const isIPhone = /iPhone/i.test(ua);
    const isAndroid = /Android/i.test(ua);
    const isWv = /; wv\)/i.test(ua) || !!window.Capacitor;

    let os = 'Desktop';
    if (isIPad) os = 'iPad';
    else if (isIPhone) os = 'iPhone';
    else if (isAndroid) os = 'Android';
    else if (/Mac OS X/i.test(ua)) os = 'Mac';
    else if (/Windows/i.test(ua)) os = 'Windows';

    let browser = 'Browser';
    if (window.Capacitor || (isAndroid && isWv && !isWeChat && !isQQ)) browser = 'APK';
    else if (isWeChat) browser = '微信';
    else if (isQQ) browser = 'QQ';
    else if (/Edg\//i.test(ua)) browser = 'Edge';
    else if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) browser = 'Chrome';
    else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = 'Safari';
    else if (/Firefox\//i.test(ua)) browser = 'Firefox';

    return `${os} ${browser}`.slice(0, 64);
  }

  function getAgeLevel() {
    try {
      const v = localStorage.getItem('sunny_kids_age_level');
      return (v === 'explorer' || v === 'starter') ? v : 'starter';
    } catch (_) {
      return 'starter';
    }
  }

  function getReferrerHost() {
    try {
      if (!document.referrer) return '';
      const u = new URL(document.referrer);
      if (u.hostname === location.hostname) return '';
      return u.hostname.slice(0, 120);
    } catch (_) {
      return '';
    }
  }

  const deviceId = getDeviceId();
  const platform = detectPlatform();
  const deviceLabel = detectDeviceLabel();
  const referrer = getReferrerHost();

  function track(eventType, target) {
    try {
      if (!eventType || platform === 'local') return;
      const payload = {
        device_id: deviceId,
        platform,
        event_type: String(eventType).slice(0, 32),
        target: target ? String(target).slice(0, 80) : null,
        age_level: getAgeLevel(),
        referrer: referrer || null,
        device_label: deviceLabel
      };
      fetch(`${SUPABASE_URL}/rest/v1/sunny_kids_visits`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          Prefer: 'return=minimal'
        },
        body: JSON.stringify(payload),
        keepalive: true
      }).catch(() => {});
    } catch (_) {}
  }

  // ---------- 错误 / 崩溃上报 ----------
  // 只上报脱敏后的错误摘要：去掉 URL、邮箱、长数字、文件路径和宝宝/家庭档案名，
  // 不采集用户名或输入内容。
  function getProfileNames() {
    try {
      const family = window.SunnyFamily;
      if (!family) return [];
      const names = [];
      const push = (profile) => {
        if (!profile || !profile.name) return;
        const name = String(profile.name).trim();
        if (name.length >= 2) names.push(name);
      };
      if (typeof family.getActiveProfile === 'function') push(family.getActiveProfile());
      if (typeof family.getProfiles === 'function') {
        const list = family.getProfiles();
        if (Array.isArray(list)) list.forEach(push);
      }
      // 长的先替换，避免短名字先命中把长名字拆碎。
      return Array.from(new Set(names)).sort((a, b) => b.length - a.length);
    } catch (_) {
      return [];
    }
  }

  function sanitizeErrorText(value) {
    let text = String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
    if (!text) return '';
    text = text
      .replace(/https?:\/\/\S+/gi, '[url]')
      .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, '[email]')
      .replace(/\b(?:\d[ -]?){6,}\b/g, '[number]')
      .replace(/[A-Za-z]:\\[^\s]+/g, '[path]')
      .replace(/\/[\w./-]{12,}/g, '[path]');
    // 宝宝 / 家庭档案名：从 SunnyFamily 动态读取，取不到就跳过。
    getProfileNames().forEach((name) => {
      text = text.split(name).join('[name]');
    });
    return text.slice(0, 96);
  }

  const reportedErrors = new Set();
  const MAX_ERROR_REPORTS = 20;
  let errorReportCount = 0;

  function reportError(kind, message, context) {
    try {
      const type = kind === 'crash' ? 'crash' : 'error';
      const text = sanitizeErrorText(message);
      if (!text) return;
      const source = context && context.source
        ? String(context.source).split('/').pop().slice(0, 32)
        : '';
      const line = context && Number(context.line) > 0 ? `:${Number(context.line)}` : '';
      const signature = `${type}|${text}|${source}${line}`;
      if (reportedErrors.has(signature) || errorReportCount >= MAX_ERROR_REPORTS) return;
      reportedErrors.add(signature);
      errorReportCount += 1;
      api.track(type, source ? `${text} @${source}${line}` : text);
    } catch (_) {}
  }

  const api = {
    track,
    reportError,
    sanitizeErrorText,
    getDeviceId,
    getPlatform: () => platform,
    getDeviceLabel: () => deviceLabel
  };

  window.SunnyAnalytics = api;

  // Auto log pageview once on load
  track('pageview', location.pathname || '/');
})();
