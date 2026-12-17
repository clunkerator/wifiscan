// WiFiScan offline cache: serve the saved page instantly, refresh it in the background.
const CACHE = 'wifiscan-v2';
const PAGE = './';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([PAGE, './index.html', './guide.html'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const cached = await c.match(req, { ignoreSearch: true });          // ?v=15 etc. -> same page
    const fresh = fetch(req).then(r => { if (r.ok) c.put(req.url.split('?')[0], r.clone()); return r; })
                            .catch(() => null);
    return cached || (await fresh) || new Response('Offline and no saved copy yet', { status: 503 });
  }));
});
