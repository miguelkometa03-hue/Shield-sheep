// Lectura de datos compartidos entre la tienda y el admin (localStorage).
// ✅ Carga productos del admin o usa los defaults
function cargarProductosDesdeAdmin() {
    try {
        const raw = localStorage.getItem('ss_productos');
        if (!raw) return PRODUCTOS_DEFAULT;
        const adminProductos = JSON.parse(raw);
        // Normalizar campo category/categoria por si el admin usa 'category'
        return adminProductos.map(p => ({
            ...p,
            categoria: p.categoria || p.category || 'otros',
            category:  p.category  || p.categoria || 'otros',
            stock:     (p.stock !== undefined) ? p.stock : 99,
            badge:     p.badge || ''
        }));
    } catch (e) {
        return PRODUCTOS_DEFAULT;
    }
}
