async function cargarPedidos() {
    const lista = await supa('/rest/v1/pedidos?select=*&order=creado.desc&limit=100');
    $('#pedidos').innerHTML = lista.length ? lista.map(p => `
        <div class="form-container" style="margin-bottom:1rem">
            <strong>${esc(p.cliente || 'Compra del carrito')}</strong> · ${esc(new Date(p.creado).toLocaleString('es-CO'))}
            <p style="white-space:pre-line;margin:.7rem 0">${esc(p.detalle)}</p>
            ${p.total ? `<p style="color:var(--oro)">${dinero(p.total)}</p>` : ''}
            ${p.estado === 'nuevo' ? `<button class="btn-edit" style="padding:.6rem 1rem" data-atender="${p.id}">Marcar atendido</button>` : '<em>Atendido</em>'}
        </div>`).join('') : '<p>Todavía no hay pedidos.</p>';
}

$('#pedidos').addEventListener('click', async e => {
    const id = e.target.dataset.atender;
    if (!id) return;
    try {
        await supa(`/rest/v1/pedidos?id=eq.${+id}`, { metodo: 'PATCH', datos: { estado: 'atendido' } });
        await cargarPedidos();
    } catch (err) { aviso(err.message, 'error'); }
});

// El borrador se guarda en la base para seguirlo desde cualquier dispositivo.
let espera;
function guardarEnLaNube() {
    if (!sesion) return;
    clearTimeout(espera);
    espera = setTimeout(() => supa('/rest/v1/borradores', {
        metodo: 'POST', prefer: 'resolution=merge-duplicates,return=minimal',
        datos: { id: 1, productos: PRODUCTOS, ajustes: AJUSTES, actualizado: new Date().toISOString() },
    }).catch(() => aviso('No se pudo guardar el borrador en la nube', 'warning')), 800);
}
