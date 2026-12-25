// ── ESTADO ──────────────────────────────────────────────────────────
let productoActual = null;
let tallaSeleccionada = null;
const CATALOGO = cargarProductosDesdeAdmin().map(p => ({
    ...DETALLES.find(d => d.id === p.id),
    ...p,
    category: p.category.charAt(0).toUpperCase() + p.category.slice(1),
    images: [p.image]
}));

// ── INICIALIZACIÓN ───────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const id     = parseInt(params.get('id'));
    const prod   = CATALOGO.find(p => p.id === id);

    if (!prod) {
        // Producto no encontrado — redirigir a la tienda
        window.location.href = 'index.html#productos';
        return;
    }

    productoActual = prod;
    renderProduct(prod);
    renderRelated(prod);
    updateCartCounter();
});

function renderProduct(p) {
    // Meta dinámicos
    document.title = `${p.name} | Shield Sheep`;
    document.getElementById('pageDesc').content  = p.description;
    document.getElementById('ogTitle').content   = p.name;
    document.getElementById('ogDesc').content    = p.description;
    document.getElementById('ogImage').content   = p.images[0];
    document.getElementById('breadcrumbName').textContent = p.name;

    // Info básica
    document.getElementById('productName').textContent     = p.name;
    document.getElementById('productCategory').textContent = p.category;
    document.getElementById('productPrice').textContent    = '$' + p.price.toLocaleString('es-CO');
    document.getElementById('shortDesc').textContent       = p.description;
    document.getElementById('stockInfo').textContent       = p.stock > 0
        ? `${p.stock} unidades disponibles`
        : 'Agotado temporalmente';
    
    // Badge
    if (p.badge) {
        const b = document.getElementById('galleryBadge');
        b.textContent   = p.badge;
        b.style.display = 'block';
    }

    // Imagen principal
    document.getElementById('mainImage').src  = p.images[0];
    document.getElementById('mainImage').alt  = p.name;

    // Thumbnails
    const thumbsRow = document.getElementById('thumbsRow');
    thumbsRow.innerHTML = p.images.map((src, i) => `
        <div class="thumb ${i === 0 ? 'active' : ''}" onclick="switchImage('${src}', this)">
            <img src="${src}" alt="${p.name} vista ${i+1}"
                 onerror="this.onerror=null;this.src='https://via.placeholder.com/72x72/1a1a1a/d4af37?text=?'">
        </div>`).join('');

    // Historia
    document.getElementById('historiaTitulo').textContent = p.historiaTitle || p.name;
    document.getElementById('historiaTexto').innerHTML    = p.historiaTexto || '<p>Historia próximamente.</p>';
    document.getElementById('simboloHebreo').textContent  = p.simbolo       || '';
    document.getElementById('simboloNombre').textContent  = p.simboloNombre || '';

    // Timeline dinámico
    if (p.timeline) {
        const tl = document.querySelector('.timeline');
        if (tl) {
            tl.innerHTML = p.timeline.map(t => `
                <li>
                    <span class="timeline-year">${t.year}</span>
                    <span class="timeline-text">${t.text}</span>
                </li>`).join('');
        }
    }

    // Imagen héroe de historia
    if (p.images[0]) {
        document.getElementById('historiaHeroImg').src = p.images[0];
    }

    // Specs
    if (p.specs) {
        const s = p.specs;
        if (s.material) document.getElementById('specMaterial').textContent = s.material;
        if (s.gramaje)  document.getElementById('specGramaje').textContent  = s.gramaje;
        if (s.tejido)   document.getElementById('specTejido').textContent   = s.tejido;
        if (s.tecnica)  document.getElementById('specTecnica').textContent  = s.tecnica;
        if (s.colores)  document.getElementById('specColores').textContent  = s.colores;
        if (s.corte)    document.getElementById('specCorte').textContent    = s.corte;
        if (s.cuello)   document.getElementById('specCuello').textContent   = s.cuello;
    }

    // Tallas especiales para gorras/accesorios
    if (['Gorras', 'Accesorios'].includes(p.category)) {
        document.getElementById('tallaGrid').innerHTML =
            `<button class="talla-opt" onclick="selectTalla(this)">Única</button>`;
    }
}

function renderRelated(p) {
    const grid    = document.getElementById('relatedGrid');
    const related = CATALOGO.filter(x => x.id !== p.id && x.category === p.category).slice(0, 4);
    const fill    = related.length < 3
        ? [...related, ...CATALOGO.filter(x => x.id !== p.id && !related.includes(x))].slice(0, 4)
        : related;

    grid.innerHTML = fill.map(r => `
        <a href="product.html?id=${r.id}" class="related-card">
            <img src="${r.images[0]}" alt="${r.name}"
                 onerror="this.onerror=null;this.src='https://via.placeholder.com/300x200/1a1a1a/d4af37?text=${encodeURIComponent(r.name)}'">
            <div class="related-info">
                <div class="related-name">${r.name}</div>
                <div class="related-price">$${r.price.toLocaleString('es-CO')}</div>
            </div>
        </a>`).join('');
}

// ── GALERÍA ──────────────────────────────────────────────────────────
function switchImage(src, thumbEl) {
    document.getElementById('mainImage').src = src;
    document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
    thumbEl.classList.add('active');
}

// ── TALLA ────────────────────────────────────────────────────────────
function selectTalla(btn) {
    if (btn.classList.contains('agotada')) return;
    document.querySelectorAll('.talla-opt').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    tallaSeleccionada = btn.textContent.trim();
}

// ── CANTIDAD ─────────────────────────────────────────────────────────
function changeQty(delta) {
    const input = document.getElementById('qtyInput');
    const val   = parseInt(input.value) + delta;
    const max   = productoActual ? productoActual.stock : 99;
    if (val >= 1 && val <= max) input.value = val;
}

// ── CARRITO ──────────────────────────────────────────────────────────
function addToCart() {
    if (!tallaSeleccionada) {
        mostrarToast('Por favor selecciona una talla', 'warning');
        document.getElementById('tallaGrid').scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    const qty = parseInt(document.getElementById('qtyInput').value);
    const key = `${productoActual.id}-${tallaSeleccionada}`;
    const existing = carrito.find(i => i.key === key);

    if (existing) {
        existing.qty += qty;
    } else {
        carrito.push({
            key,
            id:    productoActual.id,
            name:  productoActual.name,
            price: productoActual.price,
            talla: tallaSeleccionada,
            qty
        });
    }

    guardarCarrito();
    updateCartCounter();
    mostrarToast(`✓ ${productoActual.name} (${tallaSeleccionada}) añadido`, 'success');
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
    document.getElementById('cartOverlay').classList.toggle('active');
    renderCart();
}

function updateCartCounter() {
    const total = carrito.reduce((s, i) => s + i.qty, 0);
    document.getElementById('cartCount').textContent = total;
    const badge = document.getElementById('cartBadge');
    badge.textContent   = total;
    badge.style.display = total > 0 ? 'flex' : 'none';
}

function renderCart() {
    const list = document.getElementById('cartItemsList');
    let total  = 0;

    if (carrito.length === 0) {
        list.innerHTML = `<div class="empty-cart-msg">
            <div style="font-size:2.5rem;margin-bottom:0.8rem;">🛒</div>
            <p>Tu carrito está vacío</p>
        </div>`;
        document.getElementById('cartTotal').textContent = 'Total: $0';
        return;
    }

    list.innerHTML = carrito.map((item, i) => {
        total += item.price * item.qty;
        return `
        <div class="cart-item-row">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-sub">Talla: ${item.talla}</div>
                <div class="cart-qty-ctrl">
                    <button class="cqb" onclick="changeCartQty(${i}, -1)">−</button>
                    <span class="cqn">${item.qty}</span>
                    <button class="cqb" onclick="changeCartQty(${i}, 1)">+</button>
                </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:0.3rem;">
                <div class="cart-item-price">$${(item.price * item.qty).toLocaleString('es-CO')}</div>
                <button class="cart-remove" onclick="removeFromCart(${i})">✕</button>
            </div>
        </div>`;
    }).join('');

    document.getElementById('cartTotal').textContent = `Total: $${total.toLocaleString('es-CO')}`;
}

function changeCartQty(i, delta) {
    carrito[i].qty += delta;
    if (carrito[i].qty <= 0) carrito.splice(i, 1);
    guardarCarrito();
    updateCartCounter();
    renderCart();
}

function removeFromCart(i) {
    carrito.splice(i, 1);
    guardarCarrito();
    updateCartCounter();
    renderCart();
}

function clearCart() {
    carrito = [];
    guardarCarrito();
    updateCartCounter();
    renderCart();
    mostrarToast('Carrito vaciado', 'warning');
}

function checkout() {
    if (carrito.length === 0) { mostrarToast('El carrito está vacío', 'warning'); return; }
    let total = 0;
    const texto = carrito.map(item => {
        const sub = item.price * item.qty;
        total += sub;
        return `• ${item.name} | Talla: ${item.talla} | x${item.qty} = $${sub.toLocaleString('es-CO')}`;
    }).join('%0A');
    const msg = `¡Hola Shield Sheep!%0A%0AQuiero comprar:%0A%0A${texto}%0A%0A💰 TOTAL: $${total.toLocaleString('es-CO')}%0A%0A¿Cuál es el siguiente paso?`;
    registrarPedidoEnAdmin(total);
    const wa  = window.open(`https://wa.me/573505424345?text=${msg}`, '_blank', 'noopener,noreferrer');
    if (wa) wa.opener = null;
}

// ── TABS ─────────────────────────────────────────────────────────────
function switchTab(id, btn) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('tab-' + id).classList.add('active');
    btn.classList.add('active');
}

// ── ESC cierra carrito ────────────────────────────────────────────────
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.getElementById('cart-sidebar').classList.contains('active')) {
        toggleCart();
    }
});
