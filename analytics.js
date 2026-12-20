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

  window.SunnyAnalytics = {
    track,
    getDeviceId,
    getPlatform: () => platform,
    getDeviceLabel: () => deviceLabel
  };

  // Auto log pageview once on load
  track('pageview', location.pathname || '/');
})();
