// Dirección y clave pública del proyecto. Lo que protege los datos son las políticas de la base.
const SUPABASE_URL = 'https://ewrrbkprdhpsvstjzvve.supabase.co';
const SUPABASE_KEY = 'sb_publishable_sce2dEAEZn6cWFTa1qvVkA_dmwelFgE';
let sesion = null;

async function supa(ruta, { metodo = 'GET', datos, prefer } = {}) {
    const cabeceras = { apikey: SUPABASE_KEY, 'content-type': 'application/json' };
    if (sesion) cabeceras.authorization = `Bearer ${sesion.access_token}`;
    if (prefer) cabeceras.prefer = prefer;
    const r = await fetch(SUPABASE_URL + ruta, { method: metodo, headers: cabeceras, body: datos && JSON.stringify(datos) });
    const texto = await r.text();
    let cuerpo = null;
    try { cuerpo = JSON.parse(texto); } catch {}
    if (!r.ok) throw new Error(cuerpo?.error_description || cuerpo?.error || cuerpo?.msg || cuerpo?.message || 'El servidor no respondió');
    return cuerpo;
}

// Si el registro falla, el pedido igual sale por WhatsApp.
const registrarPedido = pedido => supa('/rest/v1/pedidos', { metodo: 'POST', datos: pedido, prefer: 'return=minimal' }).catch(() => {});
