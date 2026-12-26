let carrito = [];
try { carrito = JSON.parse(localStorage.getItem('ss_cart')) || []; } catch { carrito = []; }

function guardarCarrito() {
    try { localStorage.setItem('ss_cart', JSON.stringify(carrito)); } catch {}
    pintarCarrito();
}

function agregar(producto, talla, cantidad, origen) {
    const clave = `${producto.id}-${talla}`;
    const linea = carrito.find(l => l.clave === clave);
    if (linea) linea.cantidad += cantidad;
    else carrito.push({ clave, nombre: producto.nombre, precio: producto.precio, talla, cantidad });
    guardarCarrito();
    volarAlCarrito(producto.imagen, origen);
    aviso(`${producto.nombre} (${talla}) añadido`);
}

function volarAlCarrito(src, origen) {
    const boton = $('#abrirCarrito');
    if (!origen || sinMovimiento()) return;
    const a = origen.getBoundingClientRect(), b = boton.getBoundingClientRect();
    const img = Object.assign(document.createElement('img'), { src, alt: '', className: 'vuela' });
    img.style.left = a.left + 'px'; img.style.top = a.top + 'px';
    document.body.appendChild(img);
    img.animate([{ transform: 'none' }, { transform: `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(.2) rotate(360deg)` }],
        { duration: 700, easing: 'cubic-bezier(.5,-.3,.7,1)' }).onfinish = () => {
        img.remove(); boton.classList.add('rebota'); setTimeout(() => boton.classList.remove('rebota'), 500);
    };
}

function pintarCarrito() {
    $('#contador').textContent = carrito.reduce((s, l) => s + l.cantidad, 0);
    $('#carritoLista').innerHTML = carrito.length ? carrito.map((l, i) => `
        <div style="display:flex;justify-content:space-between;margin-bottom:1rem;background:#222;padding:1rem;border-radius:8px;border-left:4px solid var(--rojo)">
            <div>${esc(l.nombre)}<div style="font-size:.78rem;color:var(--muted)">Talla: ${esc(l.talla)} | Cant: ${l.cantidad}</div></div>
            <div style="text-align:right;color:var(--oro)">${dinero(l.precio * l.cantidad)}<br><button data-quitar="${i}" aria-label="Quitar" style="background:none;border:none;color:var(--rojo);cursor:pointer">✕</button></div>
        </div>`).join('') : '<p style="text-align:center;padding:3rem;color:var(--muted)">Tu carrito está vacío</p>';
    $('#carritoTotal').textContent = 'Total: ' + dinero(carrito.reduce((s, l) => s + l.precio * l.cantidad, 0));
}

function alternarCarrito() {
    $('#cart-sidebar').classList.toggle('active');
    $('#velo').classList.toggle('active');
}

function iniciarCarrito() {
    ['#abrirCarrito', '#cerrarCarrito', '#velo'].forEach(s => $(s).addEventListener('click', alternarCarrito));
    $('#carritoLista').addEventListener('click', e => {
        const b = e.target.closest('[data-quitar]');
        if (b) { carrito.splice(+b.dataset.quitar, 1); guardarCarrito(); }
    });
    $('#envio').addEventListener('submit', e => {
        e.preventDefault();
        if (!carrito.length) return aviso('El carrito está vacío', 'warning');
        let total = 0;
        const lineas = carrito.map(l => { total += l.precio * l.cantidad; return `• ${l.nombre} | Talla: ${l.talla} | x${l.cantidad} = ${dinero(l.precio * l.cantidad)}`; });
        const nombre = $('#e-nombre').value.trim();
        const entrega = `${$('#e-ciudad').value.trim()}, ${$('#e-direccion').value.trim()}`;
        registrarPedido({ tipo: 'carrito', cliente: nombre, detalle: `${lineas.join('\n')}\nEntrega: ${entrega}`, total });
        whatsapp(`¡Hola Shield Sheep!\n\nQuiero comprar:\n${lineas.join('\n')}\n\nProductos: ${dinero(total)}\nEnvío: lo asumo yo (por confirmar)\n\nNombre: ${nombre}\nEntrega: ${entrega}`);
    });
    pintarCarrito();
}
