iniciarProductos();
iniciarPublicar();

$('#entrar').addEventListener('submit', async e => {
    e.preventDefault();
    try {
        sesion = await supa('/auth/v1/token?grant_type=password', { metodo: 'POST', datos: { email: $('#correo').value, password: $('#clave').value } });
        const admin = await supa('/rest/v1/admins?select=user_id');
        if (!admin.length) throw new Error('Esta cuenta no es de administrador');
        await cargarAjustes();
        await cargarCatalogo();
        const [borrador] = await supa('/rest/v1/borradores?id=eq.1');
        if (borrador) {
            PRODUCTOS = borrador.productos;
            AJUSTES = borrador.ajustes;
            llenarAjustes();
            pintarLista();
        }
        await cargarPedidos();
        $('#clave').value = '';
        $('#acceso').style.display = 'none';
        $('#panel').classList.add('active');
        calcularRentabilidad();
    } catch (err) {
        sesion = null;
        aviso(err.message === 'Invalid login credentials' ? 'Correo o contraseña incorrectos' : err.message, 'error');
    }
});

$$('[data-seccion]').forEach(a => a.onclick = () => {
    $$('[data-seccion]').forEach(x => x.classList.toggle('active', x === a));
    $$('.content-section').forEach(s => s.classList.toggle('active', s.id === 'section-' + a.dataset.seccion));
});

$('#section-profit-lab').addEventListener('input', calcularRentabilidad);
$('#aplicarPrecio').onclick = aplicarPrecioAlCatalogo;

const publicarImagen = blob => guardarEnCubo(blob, 'png');

crearEditor($('#editorAdmin'), [
    { texto: 'Usar en producto nuevo', hacer: async blob => { const url = await publicarImagen(blob); abrirEditor(); $('#f-imagen').value = url; } },
    { texto: 'Usar como logo', hacer: async blob => {
        $('#a-logo').value = await publicarImagen(blob);
        $('#a-logo').dispatchEvent(new Event('input', { bubbles: true }));
        aviso('Logo en el borrador. Envíalo desde Publicar.');
    } },
    { texto: 'Guardar en la nube', hacer: async blob => { const url = await publicarImagen(blob); $('#enlaceSubido').textContent = url; aviso('Imagen guardada'); } },
]);

$('#cambiarClave').addEventListener('submit', async e => {
    e.preventDefault();
    try {
        await supa('/auth/v1/user', { metodo: 'PUT', datos: { password: $('#nuevaClave').value } });
        e.target.reset();
        aviso('Contraseña actualizada');
    } catch (err) { aviso(err.message, 'error'); }
});
