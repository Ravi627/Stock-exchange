/* Dalal Street — Tabletop Edition v5.9i (Cloudflare-Safe Bridge Service Worker) */
const APP_VERSION = '5.9.8';
const CACHE_NAME = 'dalal-street-v5.9.8';
const RUNTIME_CACHE = 'dalal-street-runtime-v5.9.8';
const MEDIA_CACHE = 'dalal-street-media-v1';

// NOTE: Cache './' (canonical root) instead of './index.html' because Cloudflare Pages
// Pretty URLs returns a 308 redirect for '/index.html', which Chrome rejects on SW navigate.
// assets/splash.mp4 is cached lazily (non-blocking) with Range/206 support for iOS Safari.
const CORE_ASSETS = [
  './',
  './tailwind-static.css?v=5.9.8',
  './styles.css?v=5.9.8',
  './engine.js?v=5.9.8',
  './meta.js?v=5.9.8',
  './ui.js?v=5.9.8',
  './assets/splash-poster.jpg',
  './manifest.json',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

async function cleanResponse(res) {
  if (!res || !res.redirected) return res;
  const body = await res.clone().arrayBuffer();
  return new Response(body, {
    status: res.status,
    statusText: res.statusText,
    headers: res.headers
  });
}

async function serveCachedVideoRange(cachedRes, rangeHeader) {
  const buf = await cachedRes.arrayBuffer();
  const total = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(rangeHeader || '');
  let start = m && m[1] ? parseInt(m[1], 10) : 0;
  let end = m && m[2] ? parseInt(m[2], 10) : total - 1;
  if (isNaN(start) || start < 0) start = 0;
  if (isNaN(end) || end >= total) end = total - 1;
  if (start > end || start >= total) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${total}` }
    });
  }
  const chunk = buf.slice(start, end + 1);
  return new Response(chunk, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cachedRes.headers.get('Content-Type') || 'video/mp4',
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': String(chunk.byteLength)
    }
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
          .filter((k) => k !== CACHE_NAME && k !== RUNTIME_CACHE && k !== MEDIA_CACHE)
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

  // 1. version.json: ALWAYS bypass cache
  if (url.origin === self.location.origin && url.pathname.endsWith('/version.json')) {
    event.respondWith(fetch(req, { cache: 'no-store' }));
    return;
  }

  // 2. Splash MP4: Range-request-safe offline cache (critical for iOS Safari <video>)
  if (url.origin === self.location.origin && url.pathname.endsWith('/assets/splash.mp4')) {
    const rangeHeader = req.headers.get('range');
    event.respondWith((async () => {
      const cache = await caches.open(MEDIA_CACHE);
      const cached = await cache.match('./assets/splash.mp4', { ignoreSearch: true });
      if (cached) {
        return rangeHeader ? serveCachedVideoRange(cached, rangeHeader) : cached;
      }
      const netRes = await fetch(req);
      if (!rangeHeader && netRes && netRes.status === 200) {
        const cleaned = await cleanResponse(netRes);
        cache.put('./assets/splash.mp4', cleaned.clone());
        return cleaned;
      }
      return netRes;
    })());
    return;
  }

  // 3. Navigation requests: Cache-First on canonical './'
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

  // 4. Same-origin assets: Cache-First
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

  // 5. External CDN (Google Fonts): stale-while-revalidate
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
