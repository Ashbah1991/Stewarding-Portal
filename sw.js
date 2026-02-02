/* PWA Service Worker: Villa Haven Stewarding System Portal */

const CACHE_NAME = 'vh-stewarding-cache-v42';
const PRECACHE_URLS = [
  './',
  'index.html',
  'dashboard.html',
  'inventory.html',
  'stocks-receiving.html',
  'issue-requests.html',
  'duty-roster.html',
  'hygiene.html',
  'food-wastage.html',
  'thermometer-registration.html',
  'training-record.html',
  'profile.html',
  'messages.html',
  'how-to-use.html',
  'cost-centers.html',
  'users.html',
  'reports.html',
  'settings.html',
  'manifest.json',
  'icon-192.png',
  'icon-512.png',
  'logo-stewarding-vh.png',
  'logo-stewarding-portal-vh.png',
  'styles/main.css',
  'styles/components.css',
  'styles/animations.css',
  'partials/header.html',
  'partials/nav.html',
  'partials/footer.html',
  'js/pwa.js',
  'js/data.js',
  'js/notify.js',
  'js/print.js',
  'js/auth.js',
  'js/layout.js',
  'js/include-partials.js',
  'js/app.js',
  'js/dashboard.js',
  'js/inventory.js',
  'js/grn.js',
  'js/requests.js',
  'js/reports.js',
  'js/food-wastage.js',
  'js/thermometer-registration.js',
  'js/training-record.js',
  'js/cost-centers.js',
  'js/users.js',
  'js/settings.js',
  'js/duty-roster.js',
  'js/hygiene.js',
  'js/profile.js',
  'js/messages.js',
  'js/download.js',
  'js/gsheets.js',
  'StewardingPortalVH-OneDrive-Link.html',
  'open-stewarding.html',
  'open-stewarding-link.txt',
  'open-stewarding-link.md',
  'favicon.png',
  'favicon.ico',
  'supabase-config.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
      .catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((k) => (k !== CACHE_NAME ? caches.delete(k) : Promise.resolve())))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  const msg = event && event.data ? event.data : null;
  if (msg && msg.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  const isSameOrigin = url.origin === self.location.origin;

  // Always fetch fresh firebase-config.json / supabase-config.json (do not cache)
  if (isSameOrigin && url.pathname.endsWith('/firebase-config.json')) {
    event.respondWith(fetch(req, { cache: 'no-store' }));
    return;
  }
  if (isSameOrigin && url.pathname.endsWith('/supabase-config.json')) {
    event.respondWith(fetch(req, { cache: 'no-store' }));
    return;
  }

  // Navigation: try network first, fall back to cached shell
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then((c) => c || caches.match('index.html')))
    );
    return;
  }

  // Static assets: cache-first (same-origin)
  if (isSameOrigin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req)
          .then((res) => {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
            return res;
          })
          .catch(() => cached);
      })
    );
  }
});

