const CACHE_NAME = 'btp-pro-cache-v2';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './assets/icon.png',
  './assets/bg.jpg',
  './assets/vendor/bootstrap/bootstrap.min.css',
  './assets/vendor/bootstrap-icons/font/bootstrap-icons.min.css',
  './assets/vendor/bootstrap-icons/font/fonts/bootstrap-icons.woff2',
  './assets/vendor/bootstrap-icons/font/fonts/bootstrap-icons.woff',
  './assets/vendor/bootstrap/bootstrap.bundle.min.js',
  './assets/vendor/xlsx.bundle.js',
  './assets/vendor/chart.umd.min.js',
  './assets/vendor/jspdf.umd.min.js',
  './assets/vendor/jspdf.plugin.autotable.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map(k => (k !== CACHE_NAME ? caches.delete(k) : null)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // Offline-first for navigation/HTML (serve cache, then update in background)
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const fetchPromise = fetch(req).then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          return res;
        }).catch(() => cached || caches.match('./index.html'));
        return cached || fetchPromise;
      })
    );
    return;
  }

  // Cache-first for same-origin static assets
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        return res;
      }))
    );
  }
});
