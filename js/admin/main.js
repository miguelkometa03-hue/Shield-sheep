// ==================== ATAJOS DE TECLADO ====================
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        closeProductModal();
        closeConfirmModal();
        closeOrderModal();
        closeSidebar();
    }
});

// ==================== INICIALIZAR ====================
checkLogin();
