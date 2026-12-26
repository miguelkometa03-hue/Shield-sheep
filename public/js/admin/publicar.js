let clave = '';

async function api(ruta, datos) {
    const r = await fetch('/api/' + ruta, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ clave, ...datos }) });
    const cuerpo = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(cuerpo.error || 'El servidor no respondió');
    return cuerpo;
}

function iniciarPublicar() {
    $('#publicar').onclick = async () => {
        const boton = $('#publicar');
        boton.disabled = true;
        $('#resultado').textContent = 'Enviando…';
        try {
            const { url } = await api('publicar', { productos: PRODUCTOS, ajustes: AJUSTES, mensaje: $('#mensaje').value });
            $('#resultado').innerHTML = `Pull request creado. <a href="${esc(url)}" target="_blank" rel="noopener" style="color:var(--oro)">Revisarlo en GitHub</a>. La tienda cambia cuando lo apruebes.`;
        } catch (e) {
            $('#resultado').textContent = e.message;
            boton.disabled = false;
        }
    };
    $('#descartar').onclick = () => {
        if (!confirm('¿Descartar los cambios sin publicar?')) return;
        localStorage.removeItem('ss_borrador');
        localStorage.removeItem('ss_ajustes');
        AJUSTES = structuredClone(AJUSTES_PUBLICADOS);
        llenarAjustes();
        PRODUCTOS = structuredClone(PUBLICADOS);
        pintarLista();
    };
}
