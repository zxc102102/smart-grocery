const CACHE = 'smart-grocery-v15';
const SHELL = ['./', './index.html', './styles.css', './manifest.json', './icon.svg'];
const CDN = [
  'https://fonts.googleapis.com/css2?family=Heebo:wght@400;600;700;800&display=swap'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(SHELL);
    await Promise.all(CDN.map(u =>
      fetch(u, { mode: 'no-cors' }).then(r => c.put(u, r)).catch(() => {})
    ));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

// Stale-while-revalidate: מגיש מהמטמון מיד ומעדכן ברקע
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(handle(e.request));
});

async function handle(req) {
  const c = await caches.open(CACHE);
  const hit = await c.match(req, { ignoreSearch: true });
  const net = fetch(req)
    .then(r => {
      if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()).catch(() => {});
      return r;
    })
    .catch(() => null);
  if (hit) return hit;
  return (await net) || (await c.match('./index.html')) || Response.error();
}
