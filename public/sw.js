// Primero la red (para ver cambios al instante) y, sin conexión, la copia guardada.
const CACHE = 'shield-sheep-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
    const { request } = e;
    if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
    e.respondWith(fetch(request).then(r => {
        if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(request, copia)); }
        return r;
    }).catch(() => caches.match(request, { ignoreSearch: true })));
});
