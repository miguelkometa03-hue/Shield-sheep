// ==================== INICIALIZACIÓN ====================
aplicarSettings();   // ← Aplica nombre, contacto, descripción del admin
renderProductos();   // ← Renderiza productos del admin (o defaults)
actualizarContador();

// Recargar productos si el admin actualizó mientras esta pestaña estaba abierta
window.addEventListener('storage', e => {
    if (e.key === 'ss_productos') {
        productos = cargarProductosDesdeAdmin();
        renderProductos();
    }
    if (e.key === 'ss_settings' || e.key === 'ss_public_settings') {
        aplicarSettings();
    }
});

// Cerrar con ESC
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        if (document.getElementById('cart-sidebar').classList.contains('active')) toggleCart();
        if (document.getElementById('modal-talla').classList.contains('active')) cerrarModal();
    }
});
