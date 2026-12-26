function iniciarPublicar() {
    $('#publicar').onclick = async () => {
        const boton = $('#publicar');
        boton.disabled = true;
        $('#resultado').textContent = 'Enviando…';
        try {
            const { url } = await supa('/functions/v1/publicar', { metodo: 'POST', datos: { productos: PRODUCTOS, ajustes: AJUSTES, mensaje: $('#mensaje').value } });
            $('#resultado').innerHTML = `Pull request creado. <a href="${esc(url)}" target="_blank" rel="noopener" style="color:var(--oro)">Revisarlo en GitHub</a>. La tienda cambia cuando lo apruebes.`;
        } catch (e) {
            $('#resultado').textContent = e.message;
            boton.disabled = false;
        }
    };
    $('#descartar').onclick = () => {
        if (!confirm('¿Descartar los cambios sin publicar?')) return;
        PRODUCTOS = structuredClone(PUBLICADOS);
        AJUSTES = structuredClone(AJUSTES_PUBLICADOS);
        llenarAjustes();
        pintarLista();
        guardarEnLaNube();
    };
}
