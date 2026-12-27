/* Browser TeX Studio Offline Service Worker */
const SHELL_CACHE = 'bts-shell-v10';
const PDFJS_CDN = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174';

const LOCAL_SHELL_URLS = [
  './',
  './index.html',
  './compiler_worker.js',
  './compiler_worker.js?v=tl2026-v15',
  './favicon.ico',
  './icons/favicon-32.png',
  './icons/favicon-64.png',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './manifest.webmanifest',
  './assets/manifest.json',
  './assets/busytex.js',
  './assets/euptex.js',
  './assets/texlive-basic.js',
];

const EXTERNAL_PDFJS_URLS = [
  `${PDFJS_CDN}/build/pdf.min.js`,
  `${PDFJS_CDN}/build/pdf.worker.min.js`,
  `${PDFJS_CDN}/cmaps/Adobe-Japan1-UCS2.bcmap`,
  `${PDFJS_CDN}/cmaps/Adobe-Japan1-6.bcmap`,
  `${PDFJS_CDN}/cmaps/UniJIS-UTF16-H.bcmap`,
  `${PDFJS_CDN}/cmaps/UniJIS-UTF16-V.bcmap`,
  `${PDFJS_CDN}/cmaps/UniJIS-UCS2-H.bcmap`,
  `${PDFJS_CDN}/cmaps/Identity-H.bcmap`,
  `${PDFJS_CDN}/cmaps/Identity-V.bcmap`,
  `${PDFJS_CDN}/standard_fonts/LiberationSans-Regular.ttf`,
];

async function precacheAll() {
  const cache = await caches.open(SHELL_CACHE);
  const all = [...LOCAL_SHELL_URLS, ...EXTERNAL_PDFJS_URLS];
  let okCount = 0;
  await Promise.all(all.map(async (url) => {
    try {
      const req = new Request(url, { mode: url.startsWith('http') ? 'cors' : 'same-origin' });
      const resp = await fetch(req);
      if (resp && resp.ok) {
        await cache.put(url, resp.clone());
        okCount++;
      }
    } catch (_) {}
  }));
  return { okCount, total: all.length };
}

self.addEventListener('install', (event) => {
  event.waitUntil(precacheAll().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== SHELL_CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  const msg = event.data || {};
  if (msg.type === 'PRECACHE_SHELL') {
    event.waitUntil(
      precacheAll().then((res) => {
        if (event.ports && event.ports[0]) {
          event.ports[0].postMessage({ ok: true, ...res });
        }
      })
    );
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Never intercept GitHub API calls
  if (url.hostname === 'api.github.com') return;

  // Heavy TeX Live WASM / font / package chunks are cached in IndexedDB (avoid double storage)
  if (url.origin === self.location.origin && /\.(gz|part\d+|fmt|cfg)$/i.test(url.pathname)) {
    return;
  }

  // PDF.js & CMaps on jsDelivr: Cache-first, dynamically caching any newly requested CMap/font
  if (url.href.startsWith(PDFJS_CDN)) {
    event.respondWith(
      caches.open(SHELL_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const resp = await fetch(req);
        if (resp && resp.ok) cache.put(req, resp.clone());
        return resp;
      })
    );
    return;
  }

  // Same-origin App Shell & JS loaders: Network-first with Cache fallback (ignore query params on offline fallback)
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.open(SHELL_CACHE).then(async (cache) => {
        try {
          const resp = await fetch(req, { cache: 'no-cache' });
          if (resp && resp.ok) {
            cache.put(req, resp.clone());
            // Also keep clean-path copy for offline reloads with different query strings
            if (url.search) {
              const cleanUrl = url.origin + url.pathname;
              cache.put(cleanUrl, resp.clone());
            }
          }
          return resp;
        } catch (_) {
          const exact = await cache.match(req);
          if (exact) return exact;
          const clean = await cache.match(url.origin + url.pathname);
          if (clean) return clean;
          if (req.mode === 'navigate') {
            const idx = await cache.match('./index.html') || await cache.match('./');
            if (idx) return idx;
          }
          throw new Error('Offline and not in cache: ' + url.pathname);
        }
      })
    );
  }
});
