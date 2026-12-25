// Giữ bản chạy được khi mất mạng. Sửa app thì tăng số V.
const V = 'quet-xinh-6';
const TEP = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(TEP))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('quet-xinh-') && k !== V).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const b = r.clone(); caches.open(V).then(c => c.put(e.request, b)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
