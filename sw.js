/* Stock Exchange — Tabletop Edition v5.6.1 Service Worker */
const CACHE_NAME = 'stock-exchange-v5.6.1';
const RUNTIME_CACHE = 'stock-exchange-runtime-v5.6.1';

const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './engine.js',
  './meta.js',
  './ui.js',
  './manifest.json',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k !== RUNTIME_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Network fetch with fast timeout fallback so flaky mobile data never hangs
function fetchWithTimeout(req, ms = 2500) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    fetch(req, { cache: 'no-cache' })
      .then((res) => { clearTimeout(timer); resolve(res); })
      .catch((err) => { clearTimeout(timer); reject(err); });
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // 1. Navigation requests: network-first when online -> cached index.html offline
  if (req.mode === 'navigate') {
    event.respondWith(
      fetchWithTimeout(req, 2500)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put('./index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // 2. Same-origin assets
  if (url.origin === self.location.origin) {
    const isCodeOrDoc = /\.(html|js|css|json)$/i.test(url.pathname) || url.pathname.endsWith('/');
    if (isCodeOrDoc) {
      // Network-first so GitHub/Cloudflare updates reach installed phones automatically
      event.respondWith(
        fetchWithTimeout(req, 2500)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(req, copy));
            }
            return res;
          })
          .catch(() => caches.match(req))
      );
      return;
    }

    // Icons & static media: cache-first
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // 3. External CDN (Tailwind, Google Fonts): stale-while-revalidate for full offline visuals
  event.respondWith(
    caches.open(RUNTIME_CACHE).then((cache) =>
      cache.match(req).then((cached) => {
        const netFetch = fetch(req).then((res) => {
          if (res && (res.ok || res.type === 'opaque')) {
            cache.put(req, res.clone());
          }
          return res;
        }).catch(() => cached);
        return cached || netFetch;
      })
    )
  );
});
