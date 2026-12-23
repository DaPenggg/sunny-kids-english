// Sunny Kids 英语乐园 - 稳定性兜底（全局错误 / 音频失败 / 离线提示）
// 独立模块：只监听并给出友好提示，不修改现有业务逻辑。
(function () {
  'use strict';

  const MAX_DETAIL = 140;
  const AUDIO_TOAST_DELAY = 1200;

  let initialized = false;
  let layer = null;
  let offlineEl = null;
  let errorEl = null;
  let errorDetailEl = null;
  let audioEl = null;
  let lastFailedAudio = null;
  let audioTimer = null;
  let pendingError = '';
  let pendingAudio = false;

  function shorten(text) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    return clean.length > MAX_DETAIL ? `${clean.slice(0, MAX_DETAIL)}…` : clean;
  }

  // 错误上报：走现有 analytics 通道（失败时静默，不影响兜底提示）。
  function report(kind, message, context) {
    try {
      if (window.SunnyAnalytics && typeof window.SunnyAnalytics.reportError === 'function') {
        window.SunnyAnalytics.reportError(kind, message, context);
      }
    } catch (_) {}
  }

  // ---------- 全局错误兜底 ----------
  function showError(message) {
    const detail = shorten(message);
    if (!errorEl) {
      pendingError = detail || '未知错误';
      return;
    }
    try {
      if (errorDetailEl) errorDetailEl.textContent = detail ? `技术信息：${detail}` : '技术信息：未知错误';
      errorEl.classList.remove('is-hidden');
    } catch (_) {}
  }

  function bindGlobalErrors() {
    window.addEventListener('error', (event) => {
      try {
        if (!event || !event.message) return; // 资源加载失败由音频兜底处理
        if (event.target && event.target !== window) return;
        if (/ResizeObserver loop/i.test(event.message)) return;
        const where = event.lineno ? `（第 ${event.lineno} 行）` : '';
        showError(`${event.message}${where}`);
        report('error', event.message, { source: event.filename, line: event.lineno });
      } catch (_) {}
    });
    window.addEventListener('unhandledrejection', (event) => {
      try {
        const reason = event ? event.reason : null;
        const message = reason && reason.message ? reason.message : String(reason || 'Promise 错误');
        showError(message);
        report('crash', message);
      } catch (_) {}
    });
  }

  // ---------- 音频播放失败兜底 ----------
  const watchedMedia = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
  let audioPatched = false;

  function watchAudioElement(el) {
    if (!el || el.tagName !== 'AUDIO') return;
    if (watchedMedia) {
      if (watchedMedia.has(el)) return;
      watchedMedia.add(el);
    }
    // app.js 里的音频是 new Audio() 创建、不挂在文档上，只能挂在元素本身
    el.addEventListener('error', () => {
      lastFailedAudio = el;
      scheduleAudioToast();
      report('error', 'audio_load_failed');
    });
    el.addEventListener('playing', () => {
      if (audioTimer) {
        clearTimeout(audioTimer);
        audioTimer = null;
      }
      hideAudioToast();
    });
  }

  function patchAudioConstructor() {
    const NativeAudio = window.Audio;
    if (audioPatched || typeof NativeAudio !== 'function') return;
    audioPatched = true;
    function SunnyAudio(...args) {
      const el = new NativeAudio(...args);
      watchAudioElement(el);
      return el;
    }
    SunnyAudio.prototype = NativeAudio.prototype;
    window.Audio = SunnyAudio;
  }

  function bindAudioErrors() {
    patchAudioConstructor();
    // 捕获阶段监听，覆盖挂在文档里的 <audio>
    document.addEventListener('error', (event) => {
      const target = event.target;
      if (!target || target.tagName !== 'AUDIO') return;
      lastFailedAudio = target;
      scheduleAudioToast();
      report('error', 'audio_load_failed');
    }, true);
    document.addEventListener('playing', (event) => {
      const target = event.target;
      if (!target || target.tagName !== 'AUDIO') return;
      if (audioTimer) {
        clearTimeout(audioTimer);
        audioTimer = null;
      }
      hideAudioToast();
    }, true);
  }

  function scheduleAudioToast() {
    if (audioTimer) clearTimeout(audioTimer);
    audioTimer = setTimeout(() => {
      audioTimer = null;
      if (!audioEl) {
        pendingAudio = true;
        return;
      }
      audioEl.classList.remove('is-hidden');
    }, AUDIO_TOAST_DELAY);
  }

  function hideAudioToast() {
    if (audioEl) audioEl.classList.add('is-hidden');
  }

  function retryAudio() {
    hideAudioToast();
    const audio = lastFailedAudio;
    if (!audio) return;
    try {
      audio.currentTime = 0;
    } catch (_) {}
    let result = null;
    try {
      result = audio.play();
    } catch (_) {
      scheduleAudioToast();
      return;
    }
    if (result && typeof result.catch === 'function') {
      result.catch(() => scheduleAudioToast());
    }
  }

  // ---------- 网络状态提示 ----------
  function updateNetwork() {
    if (!offlineEl) return;
    if (navigator.onLine === false) offlineEl.classList.remove('is-hidden');
    else offlineEl.classList.add('is-hidden');
  }

  // ---------- 提示条 DOM ----------
  function buildLayer() {
    layer = document.createElement('div');
    layer.id = 'sunnyStabilityLayer';
    layer.className = 'sunny-stability-layer';
    layer.innerHTML = `
      <div id="sunnyStabilityOffline" class="sunny-stability-toast sunny-stability-offline is-hidden" role="status">📴 离线模式 · 仍可继续学习</div>
      <div id="sunnyStabilityAudio" class="sunny-stability-toast sunny-stability-audio is-hidden" role="status">
        <span class="sunny-stability-text">🔈 声音加载失败，请检查网络后重试</span>
        <button type="button" class="sunny-stability-btn sunny-stability-retry">重试</button>
        <button type="button" class="sunny-stability-close" aria-label="关闭">✕</button>
      </div>
      <div id="sunnyStabilityError" class="sunny-stability-toast sunny-stability-error is-hidden" role="alert">
        <div class="sunny-stability-error-body">
          <strong>哎呀，出了点小状况，学习进度已保护</strong>
          <span class="sunny-stability-detail"></span>
        </div>
        <button type="button" class="sunny-stability-close" aria-label="关闭">✕</button>
      </div>
    `;
    document.body.appendChild(layer);

    offlineEl = document.getElementById('sunnyStabilityOffline');
    errorEl = document.getElementById('sunnyStabilityError');
    errorDetailEl = errorEl ? errorEl.querySelector('.sunny-stability-detail') : null;
    audioEl = document.getElementById('sunnyStabilityAudio');

    if (audioEl) {
      const retryBtn = audioEl.querySelector('.sunny-stability-retry');
      const closeBtn = audioEl.querySelector('.sunny-stability-close');
      if (retryBtn) retryBtn.addEventListener('click', retryAudio);
      if (closeBtn) closeBtn.addEventListener('click', hideAudioToast);
    }
    if (errorEl) {
      const closeBtn = errorEl.querySelector('.sunny-stability-close');
      if (closeBtn) closeBtn.addEventListener('click', () => errorEl.classList.add('is-hidden'));
    }
  }

  function init() {
    if (initialized) return;
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', init, { once: true });
      return;
    }
    initialized = true;
    buildLayer();
    window.addEventListener('offline', updateNetwork);
    window.addEventListener('online', updateNetwork);
    updateNetwork();
    if (pendingError) {
      const message = pendingError;
      pendingError = '';
      showError(message);
    }
    if (pendingAudio) {
      pendingAudio = false;
      scheduleAudioToast();
    }
  }

  // 立即挂上错误监听（此时 app.js 可能还没执行），DOM 提示条在解析完成后创建
  bindGlobalErrors();
  bindAudioErrors();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }

  window.SunnyStability = { init, showError };
})();
