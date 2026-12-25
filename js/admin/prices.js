// ==================== PRECIOS ====================
function renderPriceTable() {
    const tbody = document.getElementById('priceTable');
    if (productos.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:2rem;color:var(--gris-texto);">
            No hay productos</td></tr>`;
        return;
    }
    tbody.innerHTML = productos.map(p => `
        <tr>
            <td><strong>${p.name}</strong></td>
            <td style="color:var(--verde);">$${p.price.toLocaleString('es-CO')}</td>
            <td>
                <input class="price-input-table" type="number"
                       id="price_${p.id}" value="${p.price}" min="1000">
            </td>
            <td>
                <button class="btn-save-price" onclick="updatePrice(${p.id})">
                    <i class="fas fa-save"></i> Guardar
                </button>
            </td>
        </tr>`).join('');
}

function updatePrice(id) {
    const input    = document.getElementById('price_' + id);
    const newPrice = parseInt(input.value);

    if (isNaN(newPrice) || newPrice < 1000) {
        showToast('⚠️ El precio mínimo es $1.000', 'warning');
        return;
    }

    const p = productos.find(x => x.id === id);
    if (!p) return;

    if (newPrice === p.price) {
        showToast('ℹ️ El precio no cambió', 'info');
        return;
    }

    p.price = newPrice;
    saveProductos();
    renderProducts();
    renderPriceTable();
    updateDashboard();
    showToast(`✅ Precio actualizado: $${newPrice.toLocaleString('es-CO')}`, 'success');
}
