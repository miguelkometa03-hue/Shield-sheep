// ==================== INICIALIZACIÓN ADMIN ====================
function initAdmin() {
    loadSettings();
    renderProducts();
    renderPriceTable();
    renderImageProductSelect();
    renderOrdersTable();
    updateDashboard();
}

// ==================== SECCIONES ====================
const SECTION_TITLES = {
    dashboard:   'Dashboard',
    products:    'Productos',
    prices:      'Precios',
    images:      'Imágenes',
    orders:      'Pedidos',
    'profit-lab':'Laboratorio de Rentabilidad',
    settings:    'Configuración'
};

function showSection(id, linkEl) {
    document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
    const section = document.getElementById('section-' + id);
    if (section) section.classList.add('active');

    document.querySelectorAll('.sidebar-menu a').forEach(a => a.classList.remove('active'));
    if (linkEl) linkEl.classList.add('active');

    const titleEl = document.getElementById('sectionTitle');
    if (titleEl) titleEl.textContent = SECTION_TITLES[id] || id;

    // Cerrar sidebar en móvil al navegar
    closeSidebar();
}

// ==================== SIDEBAR MÓVIL ====================
function toggleSidebar() {
    const sidebar  = document.getElementById('sidebar');
    const overlay  = document.getElementById('sidebarOverlay');
    sidebar.classList.toggle('mobile-open');
    overlay.classList.toggle('active');
}

function closeSidebar() {
    document.getElementById('sidebar').classList.remove('mobile-open');
    document.getElementById('sidebarOverlay').classList.remove('active');
}
