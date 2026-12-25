// ==================== MODAL TALLA ====================
let productoSeleccionado = null;
let tallaSeleccionada    = null;

function abrirModal(id) {
    productoSeleccionado = productos.find(p => p.id === id);
    if (!productoSeleccionado) return;
    tallaSeleccionada = null;

    document.getElementById('modal-product-name').textContent = productoSeleccionado.name;

    const cat = (productoSeleccionado.category || productoSeleccionado.categoria || '');
    const esAccesorio = ['gorras', 'accesorios'].includes(cat);

    document.querySelectorAll('.talla-btn').forEach(btn => {
        const esUnica = btn.id === 'talla-unica';
        btn.style.display = (esAccesorio ? esUnica : !esUnica) ? 'block' : 'none';
        btn.classList.remove('selected');
    });

    // Auto-seleccionar "Única" para accesorios/gorras
    if (esAccesorio) {
        const unicaBtn = document.getElementById('talla-unica');
        if (unicaBtn) { selectTalla(unicaBtn); }
    }

    document.getElementById('modal-talla').classList.add('active');
}

function selectTalla(btn) {
    tallaSeleccionada = btn.dataset.talla;
    document.querySelectorAll('.talla-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
}

function cerrarModal() {
    document.getElementById('modal-talla').classList.remove('active');
    productoSeleccionado = null;
    tallaSeleccionada    = null;
}

function confirmarTalla() {
    if (!tallaSeleccionada) {
        mostrarToast('Por favor selecciona una talla', 'warning');
        return;
    }
    agregarAlCarrito(productoSeleccionado, tallaSeleccionada);
    cerrarModal();
}
