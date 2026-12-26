async function iniciar() {
    iniciarCarrito();
    iniciarTienda();
    iniciarDiseno();
    try {
        const r = await fetch('data/productos.json', { cache: 'no-cache' });
        if (!r.ok) throw new Error(r.status);
        PRODUCTOS = await r.json();
    } catch {
        aviso('No se pudo cargar el catálogo', 'error');
    }
    pintarCategorias();
    const ajustes = await fetch('data/ajustes.json', { cache: 'no-cache' }).then(r => r.json()).catch(() => ({}));
    aplicarMarca(ajustes);
    iniciarMenu();
    intro();
    mostrarLinea('fe');
    crearEditor($('#editorCliente'), [{ texto: 'Enviar por WhatsApp', hacer: enviarDiseno }]);
    revelar();
    addEventListener('hashchange', navegar);
    addEventListener('resize', moverPildora);
    document.fonts.ready.then(moverPildora);
    addEventListener('keydown', e => { if (e.key === 'Escape' && $('#cart-sidebar').classList.contains('active')) alternarCarrito(); });
    navegar();
}
iniciar();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    const boton = $('#instalar');
    boton.hidden = false;
    boton.onclick = () => { e.prompt(); boton.hidden = true; };
});
