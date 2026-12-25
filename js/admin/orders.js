// ==================== PEDIDOS ====================
const STATUS_COLORS = {
    pendiente:   '#f39c12',
    procesando:  '#3498db',
    entregado:   '#2ecc71',
    cancelado:   '#C1121F'
};

function renderOrdersTable(lista) {
    lista = lista || pedidos;
    const tbody = document.getElementById('ordersTable');

    if (lista.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--gris-texto);">
            No hay pedidos registrados</td></tr>`;
        return;
    }

    tbody.innerHTML = lista.map(o => `
        <tr>
            <td><strong>#${o.id}</strong></td>
            <td>${o.client}</td>
            <td style="color:var(--verde);">$${o.total.toLocaleString('es-CO')}</td>
            <td>${o.date}</td>
            <td>
                <span style="background:${STATUS_COLORS[o.status] || '#333'};
                             color:#fff;padding:0.3rem 0.8rem;
                             border-radius:20px;font-size:0.82rem;
                             text-transform:capitalize;">
                    ${o.status}
                </span>
            </td>
            <td>
                <select onchange="updateOrderStatus('${o.id}', this.value)"
                        style="background:#1a1a1a;border:1px solid #444;color:var(--blanco);
                               padding:0.4rem 0.6rem;border-radius:6px;font-size:0.82rem;
                               font-family:'Montserrat',sans-serif;cursor:pointer;">
                    <option value="pendiente"   ${o.status==='pendiente'   ?'selected':''}>Pendiente</option>
                    <option value="procesando"  ${o.status==='procesando'  ?'selected':''}>Procesando</option>
                    <option value="entregado"   ${o.status==='entregado'   ?'selected':''}>Entregado</option>
                    <option value="cancelado"   ${o.status==='cancelado'   ?'selected':''}>Cancelado</option>
                </select>
            </td>
        </tr>`).join('');
}

function updateOrderStatus(id, newStatus) {
    const o = pedidos.find(x => x.id === id);
    if (!o) return;
    o.status = newStatus;
    savePedidos();
    renderOrdersTable();
    updateDashboard();
    showToast(`Pedido #${id} → ${newStatus}`, 'info');
}

function filterOrders() {
    const status   = document.getElementById('filterOrderStatus').value;
    const filtered = status ? pedidos.filter(o => o.status === status) : pedidos;
    renderOrdersTable(filtered);
}

function openOrderModal() {
    document.getElementById('orderModal').classList.add('active');
    setTimeout(() => document.getElementById('orderClient').focus(), 100);
}

function closeOrderModal() {
    document.getElementById('orderModal').classList.remove('active');
}

function handleOrderSubmit(e) {
    e.preventDefault();
    const client = document.getElementById('orderClient').value.trim();
    const detail = document.getElementById('orderDetail').value.trim();
    const total  = parseInt(document.getElementById('orderTotal').value);
    const status = document.getElementById('orderStatus').value;

    const newId = 'SS' + String(pedidos.length + 1).padStart(3, '0');
    const today = new Date().toISOString().split('T')[0];

    pedidos.push({ id: newId, client, total, date: today, status, detail });
    savePedidos();
    renderOrdersTable();
    updateDashboard();
    closeOrderModal();
    showToast('✅ Pedido registrado correctamente', 'success');
    e.target.reset();
}
