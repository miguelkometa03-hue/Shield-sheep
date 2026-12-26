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
