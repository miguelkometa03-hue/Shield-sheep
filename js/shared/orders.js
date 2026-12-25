function registrarPedidoEnAdmin(total) {
    try {
        const pedidos = JSON.parse(localStorage.getItem('ss_pedidos')) || [];
        const nextNum = pedidos.length + 1;
        const newId   = 'SS' + String(nextNum).padStart(3, '0');
        const today   = new Date().toISOString().split('T')[0];
        const detalle = carrito.map(i => `${i.name} (${i.talla}) x${i.qty}`).join(', ');

        pedidos.push({
            id:     newId,
            client: 'Cliente Web',
            total,
            date:   today,
            status: 'pendiente',
            detail: detalle
        });

        localStorage.setItem('ss_pedidos', JSON.stringify(pedidos));
    } catch (e) {
        // No interrumpir el flujo si falla el registro
        console.warn('No se pudo registrar el pedido en el admin:', e);
    }
}
