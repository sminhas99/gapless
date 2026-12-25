// Lets the computer version open without a connection. Pages are fetched fresh when online, so updates arrive straight away.
const CACHE = 'gapless';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== 'GET' || url.origin !== location.origin) return;
  const keep = res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); } return res; };
  if (r.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/') || url.pathname.endsWith('.webmanifest')) e.respondWith(fetch(r).then(keep).catch(() => caches.match(r).then(x => x || caches.match('./'))));
  else e.respondWith(caches.match(r).then(x => x || fetch(r).then(keep)));
});
