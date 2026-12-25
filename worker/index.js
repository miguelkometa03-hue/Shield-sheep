// API del admin: valida el catálogo y abre un pull request en GitHub.
// Secretos (se configuran en Cloudflare, nunca en el repo): ADMIN_PASSWORD, GITHUB_TOKEN.
const RUTA = 'public/data/productos.json';
const CATEGORIAS = ['camisetas', 'sudaderas', 'gorras', 'accesorios'];

const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

async function claveCorrecta(dada, real) {
    if (!real || typeof dada !== 'string') return false;
    const h = async t => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
    const [a, b] = await Promise.all([h(dada), h(real)]);
    return a.reduce((d, x, i) => d | (x ^ b[i]), 0) === 0;
}

const texto = (v, max) => String(v ?? '').trim().slice(0, max);
const entero = v => Number.isInteger(v) && v >= 0 && v <= 100_000_000;

export function limpiar(lista) {
    if (!Array.isArray(lista) || !lista.length || lista.length > 200) throw new Error('El catálogo debe tener entre 1 y 200 productos');
    const ids = new Set();
    return lista.map(p => {
        const nombre = texto(p?.nombre, 80);
        const donde = nombre || 'sin nombre';
        if (!nombre) throw new Error('Hay un producto sin nombre');
        if (!Number.isInteger(p.id) || p.id < 1 || ids.has(p.id)) throw new Error(`Id inválido o repetido: ${donde}`);
        ids.add(p.id);
        if (!entero(p.precio) || !entero(p.stock)) throw new Error(`Precio o stock inválido: ${donde}`);
        if (!CATEGORIAS.includes(p.categoria)) throw new Error(`Categoría inválida: ${donde}`);
        const imagen = texto(p.imagen, 500);
        if (!/^https:\/\/[^\s"'<>]+$/.test(imagen)) throw new Error(`La imagen debe ser un enlace https: ${donde}`);
        return {
            id: p.id, nombre, precio: p.precio, stock: p.stock, categoria: p.categoria,
            etiqueta: texto(p.etiqueta, 20), descripcion: texto(p.descripcion, 400), imagen,
            historia: (Array.isArray(p.historia) ? p.historia : []).slice(0, 10).map(t => texto(t, 1500)),
            cita: texto(p.cita, 400), simbolo: texto(p.simbolo, 8), simboloNombre: texto(p.simboloNombre, 80),
            specs: Object.fromEntries(Object.entries(p.specs || {}).slice(0, 12).map(([k, v]) => [texto(k, 40), texto(v, 120)])),
        };
    });
}

const base64 = t => { let s = ''; for (const b of new TextEncoder().encode(t)) s += String.fromCharCode(b); return btoa(s); };

async function github(env, ruta, opciones = {}) {
    const r = await fetch(`https://api.github.com/repos/${env.GITHUB_REPO}${ruta}`, {
        ...opciones,
        headers: { authorization: `Bearer ${env.GITHUB_TOKEN}`, accept: 'application/vnd.github+json', 'user-agent': 'shield-sheep-admin' },
    });
    if (!r.ok) throw new Error(`GitHub respondió ${r.status} en ${ruta.split('?')[0]}`);
    return r.json();
}

async function abrirPR(env, productos, mensaje) {
    const rama = `admin/catalogo-${Date.now()}`;
    const base = await github(env, `/git/ref/heads/${env.GITHUB_BASE}`);
    const actual = await github(env, `/contents/${RUTA}?ref=${base.object.sha}`);
    await github(env, '/git/refs', { method: 'POST', body: JSON.stringify({ ref: `refs/heads/${rama}`, sha: base.object.sha }) });
    await github(env, `/contents/${RUTA}`, { method: 'PUT', body: JSON.stringify({ message: mensaje, branch: rama, sha: actual.sha, content: base64(JSON.stringify(productos, null, 2) + '\n') }) });
    const pr = await github(env, '/pulls', { method: 'POST', body: JSON.stringify({ title: mensaje, head: rama, base: env.GITHUB_BASE, body: 'Cambios de catálogo enviados desde el panel administrativo.' }) });
    return pr.html_url;
}

export default {
    async fetch(request, env) {
        const { pathname } = new URL(request.url);
        if (!pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
        if (request.method !== 'POST') return json({ error: 'Método no permitido' }, 405);
        if (!env.ADMIN_PASSWORD) return json({ error: 'Falta configurar ADMIN_PASSWORD en Cloudflare' }, 503);
        const cuerpo = await request.json().catch(() => null);
        if (!await claveCorrecta(cuerpo?.clave, env.ADMIN_PASSWORD)) return json({ error: 'Contraseña incorrecta' }, 401);
        if (pathname === '/api/entrar') return json({ ok: true });
        if (pathname !== '/api/publicar') return json({ error: 'No existe' }, 404);
        if (!env.GITHUB_TOKEN) return json({ error: 'Falta configurar GITHUB_TOKEN en Cloudflare' }, 503);
        let productos;
        try { productos = limpiar(cuerpo.productos); } catch (e) { return json({ error: e.message }, 400); }
        try {
            return json({ url: await abrirPR(env, productos, texto(cuerpo.mensaje, 100) || 'Actualiza el catálogo') });
        } catch (e) {
            return json({ error: e.message }, 502);
        }
    },
};
