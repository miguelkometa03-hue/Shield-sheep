// ✅ Carga configuración de la tienda del admin
function cargarSettingsDesdeAdmin() {
    try {
        const raw = localStorage.getItem('ss_public_settings') || localStorage.getItem('ss_settings');
        if (!raw) return null;
        return JSON.parse(raw);
    } catch (e) { return null; }
}

// ✅ Aplica la configuración de la tienda en el DOM
function aplicarSettings() {
    const s = cargarSettingsDesdeAdmin();
    if (!s) return;

    // Logo y hero
    if (s.nombre) {
        const logo = document.getElementById('store-logo');
        if (logo) logo.textContent = '🐑 ' + s.nombre;
        const heroNombre = document.getElementById('hero-nombre');
        if (heroNombre) heroNombre.textContent = s.nombre.toUpperCase();
        document.title = s.nombre + ' | Wear Your Faith';
    }

    // Hero descripción
    if (s.descripcion) {
        const heroDesc = document.getElementById('hero-descripcion');
        if (heroDesc) heroDesc.textContent = s.descripcion;
    }

    // Footer
    if (s.nombre) {
        const fn = document.getElementById('footer-nombre');
        if (fn) fn.textContent = 'Sobre ' + s.nombre;
        const fc = document.getElementById('footer-copy');
        if (fc) fc.textContent = '© ' + new Date().getFullYear() + ' ' + s.nombre + ' | Todos los derechos reservados | Bogotá, Colombia';
    }
    if (s.descripcion) {
        const fd = document.getElementById('footer-descripcion');
        if (fd) fd.textContent = s.descripcion;
    }
    if (s.telefono) {
        const ft = document.getElementById('footer-telefono');
        const tel = s.telefono.replace(/\D/g, '');
        if (ft) { ft.href = 'tel:+' + tel; ft.textContent = '📱 ' + s.telefono; }
        const wa = document.getElementById('whatsapp-link');
        if (wa) wa.href = 'https://wa.me/' + tel;
    }
    if (s.email) {
        const fe = document.getElementById('footer-email');
        if (fe) { fe.href = 'mailto:' + s.email; fe.textContent = '📧 ' + s.email; }
    }
    if (s.direccion) {
        const fdir = document.getElementById('footer-direccion');
        if (fdir) fdir.textContent = '📍 ' + s.direccion;
    }
}
