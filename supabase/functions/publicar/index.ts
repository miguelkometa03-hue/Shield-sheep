// @ts-nocheck
// Valida el catálogo y abre un pull request. Solo para administradores.
// Secreto GITHUB_TOKEN: se configura en Supabase, nunca en el repositorio.
const RUTA = 'public/data/productos.json';
const RUTA_AJUSTES = 'public/data/ajustes.json';
const LINEAS = ['fe', 'judaica', 'secular'];
const env = {
    GITHUB_REPO: 'miguelkometa03-hue/Shield-sheep',
    GITHUB_BASE: 'main',
    GITHUB_TOKEN: Deno.env.get('GITHUB_TOKEN'),
};
const CORS = {
    'access-control-allow-origin': '*',
    'access-control-allow-headers': 'authorization, apikey, content-type',
    'access-control-allow-methods': 'POST, OPTIONS',
};
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { ...CORS, 'content-type': 'application/json' } });

// La base de datos solo devuelve la fila de admins a su propio usuario.
async function esAdmin(autorizacion) {
    const r = await fetch(`${Deno.env.get('SUPABASE_URL')}/rest/v1/admins?select=user_id`, {
        headers: { apikey: Deno.env.get('SUPABASE_ANON_KEY'), authorization: autorizacion },
    });
    return r.ok && (await r.json()).length === 1;
}

const texto = (v, max) => String(v ?? '').trim().slice(0, max);
const entero = v => Number.isInteger(v) && v >= 0 && v <= 100_000_000;

function limpiar(lista) {
    if (!Array.isArray(lista) || !lista.length || lista.length > 200) throw new Error('El catálogo debe tener entre 1 y 200 productos');
    const ids = new Set();
    return lista.map(p => {
        const nombre = texto(p?.nombre, 80);
        const donde = nombre || 'sin nombre';
        if (!nombre) throw new Error('Hay un producto sin nombre');
        if (!Number.isInteger(p.id) || p.id < 1 || ids.has(p.id)) throw new Error(`Id inválido o repetido: ${donde}`);
        ids.add(p.id);
        if (!entero(p.precio) || !entero(p.stock)) throw new Error(`Precio o stock inválido: ${donde}`);
        const categoria = texto(p.categoria, 30).toLowerCase();
        if (!categoria) throw new Error(`Falta la categoría: ${donde}`);
        const imagen = texto(p.imagen, 500);
        if (!/^https:\/\/[^\s"'<>]+$/.test(imagen)) throw new Error(`La imagen debe ser un enlace https: ${donde}`);
        return {
            id: p.id, nombre, precio: p.precio, stock: p.stock, categoria, linea: LINEAS.includes(p.linea) ? p.linea : 'fe',
            tallas: (Array.isArray(p.tallas) ? p.tallas : []).slice(0, 20).map(t => texto(t, 20)).filter(Boolean),
            etiqueta: texto(p.etiqueta, 20), descripcion: texto(p.descripcion, 400), imagen,
            historia: (Array.isArray(p.historia) ? p.historia : []).slice(0, 10).map(t => texto(t, 1500)),
            cita: texto(p.cita, 400), simbolo: texto(p.simbolo, 8), simboloNombre: texto(p.simboloNombre, 80),
            specs: Object.fromEntries(Object.entries(p.specs || {}).slice(0, 12).map(([k, v]) => [texto(k, 40), texto(v, 120)])),
        };
    });
}

function limpiarAjustes(a) {
    const enlace = (v, donde) => {
        const u = texto(v, 500);
        if (u && !/^https:\/\/[^\s"'<>]+$/.test(u)) throw new Error(`El enlace debe empezar por https: ${donde}`);
        return u;
    };
    return {
        logo: /^img\/[\w.-]+$/.test(a?.logo) ? a.logo : enlace(a?.logo, 'logo'),
        colorAcento: /^#[0-9a-f]{6}$/i.test(a?.colorAcento) ? a.colorAcento : '#39ff14',
        videos: (Array.isArray(a?.videos) ? a.videos : []).slice(0, 8).map(v => enlace(v, 'video')).filter(Boolean),
        redes: Object.fromEntries(['instagram', 'tiktok', 'facebook', 'youtube'].map(r => [r, enlace(a?.redes?.[r], r)])),
    };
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

async function abrirPR(env, archivos, mensaje) {
    const base = await github(env, `/git/ref/heads/${env.GITHUB_BASE}`);
    const cambios = [];
    for (const [ruta, datos] of archivos) {
        const actual = await github(env, `/contents/${ruta}?ref=${base.object.sha}`);
        const nuevo = base64(JSON.stringify(datos, null, 2) + '\n');
        if (actual.content?.replace(/\n/g, '') !== nuevo) cambios.push({ ruta, sha: actual.sha, content: nuevo });
    }
    if (!cambios.length) throw new Error('No hay cambios respecto a lo publicado');
    const rama = `admin/cambios-${Date.now()}`;
    await github(env, '/git/refs', { method: 'POST', body: JSON.stringify({ ref: `refs/heads/${rama}`, sha: base.object.sha }) });
    for (const c of cambios) await github(env, `/contents/${c.ruta}`, { method: 'PUT', body: JSON.stringify({ message: mensaje, branch: rama, sha: c.sha, content: c.content }) });
    const pr = await github(env, '/pulls', { method: 'POST', body: JSON.stringify({ title: mensaje, head: rama, base: env.GITHUB_BASE, body: 'Cambios enviados desde el panel administrativo.' }) });
    return pr.html_url;
}

Deno.serve(async request => {
    if (request.method === 'OPTIONS') return new Response('ok', { headers: CORS });
    if (request.method !== 'POST') return json({ error: 'Método no permitido' }, 405);
    if (!await esAdmin(request.headers.get('authorization') || '')) return json({ error: 'No tienes permiso de administrador' }, 403);
    if (!env.GITHUB_TOKEN) return json({ error: 'Falta configurar GITHUB_TOKEN en Supabase' }, 503);
    const cuerpo = await request.json().catch(() => null);
    let archivos;
    try { archivos = [[RUTA, limpiar(cuerpo?.productos)], [RUTA_AJUSTES, limpiarAjustes(cuerpo?.ajustes)]]; }
    catch (e) { return json({ error: e.message }, 400); }
    try { return json({ url: await abrirPR(env, archivos, texto(cuerpo.mensaje, 100) || 'Actualiza la tienda') }); }
    catch (e) { return json({ error: e.message }, 502); }
});
