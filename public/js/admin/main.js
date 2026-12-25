iniciarProductos();
iniciarPublicar();

$('#entrar').addEventListener('submit', async e => {
    e.preventDefault();
    clave = $('#clave').value;
    try {
        await api('entrar');
        await cargarAjustes();
        await cargarCatalogo();
        $('#acceso').style.display = 'none';
        $('#panel').classList.add('active');
        calcularRentabilidad();
    } catch (err) {
        aviso(err.message, 'error');
    }
});

$$('[data-seccion]').forEach(a => a.onclick = () => {
    $$('[data-seccion]').forEach(x => x.classList.toggle('active', x === a));
    $$('.content-section').forEach(s => s.classList.toggle('active', s.id === 'section-' + a.dataset.seccion));
});

$('#section-profit-lab').addEventListener('input', calcularRentabilidad);
$('#aplicarPrecio').onclick = aplicarPrecioAlCatalogo;
