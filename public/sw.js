// Guarda la tienda completa al instalar. Primero la red y, sin conexión, la copia.
const CACHE = 'shield-sheep-v4';
const ARCHIVOS = ["./", "admin.html", "css/admin.css", "css/animations.css", "css/base.css", "css/cart.css", "css/editor.css", "css/marca.css", "css/product.css", "css/store.css", "data/ajustes.json", "data/productos.json", "editor.html", "img/icono-192.png", "img/icono-512.png", "img/logo-blanco.png", "img/logo-dorado.png", "index.html", "js/admin/ajustes.js", "js/admin/fotos.js", "js/admin/main.js", "js/admin/pedidos.js", "js/admin/productos.js", "js/admin/publicar.js", "js/admin/rentabilidad.js", "js/cart.js", "js/design.js", "js/editor-pagina.js", "js/editor.js", "js/main.js", "js/marca.js", "js/product.js", "js/router.js", "js/store.js", "js/supabase.js", "js/util.js", "manifest.webmanifest"];
const FOTOS = ['res.cloudinary.com', 'ewrrbkprdhpsvstjzvve.supabase.co'];

self.addEventListener('install', e => e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ARCHIVOS);
    const productos = await (await cache.match('data/productos.json')).json();
    await Promise.allSettled(productos.map(async p => cache.put(p.imagen, await fetch(p.imagen, { mode: 'no-cors' }))));
    await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
    for (const nombre of await caches.keys()) if (nombre !== CACHE) await caches.delete(nombre);
    await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
    const { request } = e;
    const url = new URL(request.url);
    const foto = request.destination === 'image' && FOTOS.includes(url.hostname);
    if (request.method !== 'GET' || (url.origin !== location.origin && !foto)) return;
    e.respondWith(fetch(request).then(r => {
        if (r.ok || (foto && r.type === 'opaque')) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(request, copia)); }
        return r;
    }).catch(() => caches.match(request, { ignoreSearch: url.origin === location.origin })));
});
