/* Stock Exchange — Tabletop Edition v5.9b (Cloudflare-Safe Bridge Service Worker) */
const APP_VERSION = '5.9.1';
const CACHE_NAME = 'stock-exchange-v5.9b.0';
const RUNTIME_CACHE = 'stock-exchange-runtime-v5.9b.0';

// NOTE: Cache './' (canonical root) instead of './index.html' because Cloudflare Pages
// Pretty URLs returns a 308 redirect for '/index.html', which Chrome rejects on SW navigate.
const CORE_ASSETS = [
  './',
  './tailwind-static.css?v=5.9.1',
  './styles.css?v=5.9.1',
  './engine.js?v=5.9.1',
  './meta.js?v=5.9.1',
  './ui.js?v=5.9.1',
  './manifest.json',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

// Strip 'redirected' flag from any Response so Chrome never throws ERR_FAILED on navigate
async function cleanResponse(res) {
  if (!res || !res.redirected) return res;
  const body = await res.clone().arrayBuffer();
  return new Response(body, {
    status: res.status,
    statusText: res.statusText,
    headers: res.headers
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.all(
        CORE_ASSETS.map(async (asset) => {
          const res = await fetch(asset, { cache: 'no-cache' });
          if (res && res.ok) {
            const cleaned = await cleanResponse(res);
            await cache.put(asset, cleaned);
          }
        })
      );
    }).then(() => self.skipWaiting())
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

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // 1. version.json: ALWAYS bypass cache (tiny ~45-byte launch check)
  if (url.origin === self.location.origin && url.pathname.endsWith('/version.json')) {
    event.respondWith(fetch(req, { cache: 'no-store' }));
    return;
  }

  // 2. Navigation requests: Cache-First on canonical './' with redirect-safe fallback
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cached = await caches.match('./');
      if (cached && !cached.redirected) return cached;
      try {
        const netRes = await fetch('./', { cache: 'no-cache' });
        if (netRes && netRes.ok) {
          const cleaned = await cleanResponse(netRes);
          const cache = await caches.open(CACHE_NAME);
          cache.put('./', cleaned.clone());
          return cleaned;
        }
        return netRes;
      } catch (err) {
        if (cached) return cleanResponse(cached);
        throw err;
      }
    })());
    return;
  }

  // 3. Same-origin assets: Cache-First (Bridge Mode — zero gameplay network traffic)
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then(async (res) => {
          if (res && res.ok) {
            const cleaned = await cleanResponse(res);
            const copy = cleaned.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
            return cleaned;
          }
          return res;
        });
      })
    );
    return;
  }

  // 4. External CDN (Tailwind, Google Fonts): stale-while-revalidate for offline visuals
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
