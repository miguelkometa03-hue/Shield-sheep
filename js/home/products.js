// ==================== PRODUCTOS EN MEMORIA ====================
let productos = cargarProductosDesdeAdmin();
let categoriaActiva = '';

// ==================== RENDER PRODUCTOS ====================
function renderProductos(lista) {
    const grid = document.getElementById('products-grid');
    if (!lista) lista = categoriaActiva
        ? productos.filter(p => (p.category || p.categoria) === categoriaActiva)
        : productos;

    if (lista.length === 0) {
        grid.innerHTML = '<p class="no-results">No se encontraron productos para tu búsqueda.</p>';
        return;
    }

    grid.innerHTML = lista.map(p => {
        const precioFmt   = p.price.toLocaleString('es-CO');
        const sinStock    = (p.stock !== undefined && p.stock <= 0);
        const badgeHtml   = p.badge
            ? `<span class="product-badge ${sinStock ? 'badge-agotado' : ''}">${sinStock ? 'Agotado' : p.badge}</span>`
            : sinStock ? `<span class="product-badge badge-agotado">Agotado</span>` : '';

        return `
        <div class="product-card">
            <div class="product-image-container">
                <a href="product.html?id=${p.id}"><img src="${p.image}" class="product-image" alt="${p.name}" loading="lazy"
                     onerror="this.onerror=null;this.src='https://via.placeholder.com/400x350/1a1a1a/d4af37?text=${encodeURIComponent(p.name)}'">
                </a>
                ${badgeHtml}
            </div>
            <div class="product-info">
                <h3><a href="product.html?id=${p.id}" style="color:inherit;text-decoration:none">${p.name}</a></h3>
                <p class="product-description">${p.description || ''}</p>
                <div class="product-footer">
                    <div class="product-price">
                        <span class="price">$${precioFmt}</span>
                        <span class="price-note">IVA incluido</span>
                    </div>
                    <button class="btn-add-cart" onclick="abrirModal(${p.id})" ${sinStock ? 'disabled' : ''}>
                        ${sinStock ? 'Agotado' : 'Añadir'}
                    </button>
                </div>
            </div>
        </div>`;
    }).join('');
}

// ==================== FILTROS ====================
function filtrarProductos(query) {
    const q = query.trim().toLowerCase();
    if (!q) { categoriaActiva = ''; renderProductos(); return; }
    const filtrados = productos.filter(p =>
        p.name.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (p.category || p.categoria || '').toLowerCase().includes(q)
    );
    renderProductos(filtrados);
}

function filtrarPorCategoria(cat) {
    categoriaActiva = cat;
    document.getElementById('search-input').value = '';
    renderProductos();
    document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
}
