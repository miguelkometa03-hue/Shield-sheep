// ==================== DASHBOARD ====================
function updateDashboard() {
    document.getElementById('statProductos').textContent = productos.length;

    const totalCatalogo = productos.reduce((sum, p) => sum + (p.price * p.stock), 0);
    document.getElementById('statIngresos').textContent =
        '$' + totalCatalogo.toLocaleString('es-CO');

    document.getElementById('statPedidos').textContent = pedidos.length;

    const totalStock = productos.reduce((sum, p) => sum + p.stock, 0);
    document.getElementById('statStock').textContent = totalStock;

    renderLowStockTable();
}

function renderLowStockTable() {
    const tbody  = document.getElementById('lowStockTable');
    const bajos  = productos.filter(p => p.stock <= 3);

    if (bajos.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:var(--verde);padding:1.5rem;">
            ✅ Todos los productos tienen stock suficiente</td></tr>`;
        return;
    }

    tbody.innerHTML = bajos.map(p => `
        <tr>
            <td><strong>${p.name}</strong></td>
            <td style="color:var(--gris-texto);">${p.category}</td>
            <td style="color:${p.stock === 0 ? 'var(--rojo)' : 'var(--naranja)'};">
                <strong>${p.stock}</strong> ${p.stock === 0 ? '⚠️ Agotado' : ''}
            </td>
            <td>$${p.price.toLocaleString('es-CO')}</td>
        </tr>`).join('');
}
