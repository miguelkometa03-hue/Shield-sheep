// ==================== CARRITO ====================
function agregarAlCarrito(producto, talla) {
    const key      = `${producto.id}-${talla}`;
    const existente = carrito.find(i => i.key === key);

    if (existente) {
        existente.qty++;
    } else {
        carrito.push({
            key,
            id:    producto.id,
            name:  producto.name,
            price: producto.price,
            talla,
            qty:   1
        });
    }

    guardarCarrito();
    actualizarContador();
    mostrarToast(`${producto.name} (${talla}) añadido ✓`);
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
    document.getElementById('overlay').classList.toggle('active');
    renderCarrito();
}

function actualizarContador() {
    const total = carrito.reduce((sum, i) => sum + i.qty, 0);
    document.getElementById('cart-count').textContent = total;
}

function renderCarrito() {
    const lista = document.getElementById('cart-items-list');
    let total   = 0;

    if (carrito.length === 0) {
        lista.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Tu carrito está vacío</p>
                <p style="font-size:0.8rem;color:var(--gris-texto);margin-top:0.5rem;">Añade productos para comenzar</p>
            </div>`;
        document.getElementById('cart-total').textContent = 'Total: $0';
        return;
    }

    lista.innerHTML = carrito.map((item, i) => {
        total += item.price * item.qty;
        return `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-talla">Talla: ${item.talla}</div>
                <div class="cart-qty">
                    <button class="qty-btn" onclick="cambiarQty(${i}, -1)">−</button>
                    <span class="qty-num">${item.qty}</span>
                    <button class="qty-btn" onclick="cambiarQty(${i},  1)">+</button>
                </div>
            </div>
            <div>
                <div class="cart-item-price">$${(item.price * item.qty).toLocaleString('es-CO')}</div>
                <button class="remove-btn" onclick="removerDelCarrito(${i})">✕</button>
            </div>
        </div>`;
    }).join('');

    document.getElementById('cart-total').textContent =
        `Total: $${total.toLocaleString('es-CO')}`;
}

function cambiarQty(i, delta) {
    carrito[i].qty += delta;
    if (carrito[i].qty <= 0) carrito.splice(i, 1);
    guardarCarrito();
    actualizarContador();
    renderCarrito();
}

function removerDelCarrito(i) {
    const nombre = carrito[i].name;
    carrito.splice(i, 1);
    guardarCarrito();
    actualizarContador();
    renderCarrito();
    mostrarToast(`${nombre} removido del carrito`);
}

function clearCart() {
    if (carrito.length === 0) { mostrarToast('El carrito ya está vacío', 'warning'); return; }
    carrito = [];
    guardarCarrito();
    actualizarContador();
    renderCarrito();
    mostrarToast('Carrito vaciado');
}

// ==================== CHECKOUT → WHATSAPP + REGISTRA PEDIDO EN ADMIN ====================
function checkout() {
    if (carrito.length === 0) { mostrarToast('El carrito está vacío', 'warning'); return; }

    let total = 0;
    const lineas = carrito.map(item => {
        const sub = item.price * item.qty;
        total += sub;
        return `• ${item.name} | Talla: ${item.talla} | x${item.qty} = $${sub.toLocaleString('es-CO')}`;
    }).join('%0A');

    // ✅ CONECTADO: registra el pedido en localStorage para que el admin lo vea
    registrarPedidoEnAdmin(total);

    const s = cargarSettingsDesdeAdmin();
    const tel = s && s.telefono ? s.telefono.replace(/\D/g, '') : '573505424345';

    const mensaje =
        `¡Hola Shield Sheep!%0A%0A` +
        `Quiero comprar los siguientes productos:%0A%0A${lineas}%0A%0A` +
        `💰 TOTAL: $${total.toLocaleString('es-CO')}%0A%0A` +
        `¿Cuál es el proceso siguiente para el envío del pedido? ¿esta incluido el IVA? ¿donde son las instalaciones?`;

    const wa = window.open(`https://wa.me/${tel}?text=${mensaje}`, '_blank', 'noopener,noreferrer');
    if (wa) wa.opener = null;
}
