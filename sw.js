// Sunny Kids 英语乐园 - Service Worker (offline cache for app shell)
const CACHE_NAME = 'sunny-kids-v41';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css?v=13',
  './audio-map.js?v=13',
  './analytics.js?v=13',
  './family-sync.js?v=13',
  './app.js?v=13',
  './srs.js?v=1',
  './srs.css?v=1',
  './parent.js?v=1',
  './parent.css?v=1',
  './report.js?v=1',
  './report.css?v=1',
  './eyecare.js?v=13',
  './eyecare.css?v=13',
  './stability.js?v=13',
  './stability.css?v=13',
  './books-l1.js?v=1',
  './listen2.js?v=1',
  './listen2.css?v=1',
  './word-anim.js?v=1',
  './word-anim.css?v=1',
  './data-shadow.js?v=1',
  './data-sentences.js?v=1',
  './data-books-more.js?v=1',
  './data-stickers.js?v=1',
  './data-words.js?v=1',
  './data-spelling.js?v=1',
  './data-life-scenes.js?v=1',
  './life-scenes.js?v=1',
  './life-scenes.css?v=1',
  './data-phonics.js?v=1',
  './phonics.js?v=1',
  './phonics.css?v=1',
  './world-path.js?v=1',
  './world-path.css?v=1',
  './data-story-units.js?v=1',
  './story-units.js?v=1',
  './story-units.css?v=1',
  './daily-ritual.js?v=1',
  './daily-ritual.css?v=1',
  './data-badges.js?v=1',
  './identity.js?v=1',
  './identity.css?v=1',
  './sunny-char.js?v=1',
  './sunny-char.css?v=1',
  './voice-nav.js?v=2',
  './voice-nav.css?v=1',
  './sticker-world.js?v=1',
  './sticker-world.css?v=1',
  './plan-seed.js?v=1',
  './plan-seed.css?v=1',
  './coach-tips.js?v=1',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Do not intercept cross-origin audio/TTS requests
  if (url.origin !== self.location.origin) return;

  // Icons and MP3 audio: cache-first
  if (url.pathname.endsWith('.png') || url.pathname.endsWith('.mp3')) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // App shell (HTML/CSS/JS/manifest): network-first with offline cache fallback
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
  );
});
