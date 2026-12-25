// ==================== LABORATORIO DE RENTABILIDAD ====================
function formatearMoneda(valor) {
    return '$' + Math.round(valor).toLocaleString('es-CO');
}

function calcularRentabilidad() {
    // Guard: si los inputs del lab aún no existen en el DOM, salir silenciosamente
    const inputBase = document.getElementById('costoBase');
    if (!inputBase) return;

    const costoBase      = parseFloat(inputBase.value)                                    || 0;
    const costoDiseno    = parseFloat(document.getElementById('costoDiseno').value)       || 0;
    const costoEmpaque   = parseFloat(document.getElementById('costoEmpaque').value)      || 0;
    const costoEnvio     = parseFloat(document.getElementById('costoEnvio').value)        || 0;
    const costoAds       = parseFloat(document.getElementById('costoAds').value)          || 0;
    const costoWeb       = parseFloat(document.getElementById('costoWeb').value)          || 0;
    const margenDeseado  = parseFloat(document.getElementById('margenDeseado').value)     || 0;
    const unidadesLote   = Math.max(1, parseInt(document.getElementById('unidadesLote').value) || 1);

    const costoTotalUnitario = costoBase + costoDiseno + costoEmpaque + costoEnvio + costoAds;

    let divisor = (1 - ((margenDeseado + costoWeb) / 100));
    let precioSugerido = divisor <= 0 ? costoTotalUnitario * 2 : costoTotalUnitario / divisor;

    const valorComisionWeb = precioSugerido * (costoWeb / 100);
    const gananciaNeta     = precioSugerido - costoTotalUnitario - valorComisionWeb;
    const gananciLote      = gananciaNeta * unidadesLote;

    const porcentajeCostos = precioSugerido > 0 ? (costoTotalUnitario / precioSugerido) * 100 : 0;
    const roi              = costoTotalUnitario > 0 ? (gananciaNeta / costoTotalUnitario) * 100 : 0;
    // Punto de equilibrio: unidades mínimas para recuperar inversión del lote
    const equilibrio       = gananciaNeta > 0 ? Math.ceil(costoTotalUnitario / gananciaNeta) : '∞';

    const precioFinal = Math.ceil(precioSugerido / 100) * 100;

    document.getElementById('resPrecioSugerido').innerText   = formatearMoneda(precioFinal);
    document.getElementById('resCostoTotal').innerText       = formatearMoneda(costoTotalUnitario);
    document.getElementById('resGananciaNeta').innerText     = formatearMoneda(gananciaNeta);
    document.getElementById('resPorcentajeCostos').innerText = porcentajeCostos.toFixed(1) + '%';
    document.getElementById('resROI').innerText              = roi.toFixed(1) + '%';
    document.getElementById('resGananciLote').innerText      = formatearMoneda(gananciLote);
    document.getElementById('resEquilibrio').innerText       = (equilibrio === '∞' ? '∞' : equilibrio) + ' unid.';

    // Barra de rentabilidad: escala 0–60% ROI → 0–100% barra
    const pct = Math.min(100, Math.max(0, (roi / 60) * 100));
    document.getElementById('barraRentabilidad').style.width = pct.toFixed(1) + '%';

    let etiqueta = '';
    if (roi < 0)        etiqueta = '⚠️ Precio por debajo del costo';
    else if (roi < 15)  etiqueta = '⚡ Margen bajo — revisa tus costos';
    else if (roi < 35)  etiqueta = '✅ Margen aceptable';
    else if (roi < 60)  etiqueta = '🌟 Muy rentable';
    else                etiqueta = '🏆 Rentabilidad excelente';
    document.getElementById('resEtiquetaRentabilidad').innerText = etiqueta;

    // Desglose visual de costos
    const items = [
        { label: 'Prenda Base',         valor: costoBase,    color: '#3498db' },
        { label: 'Impresión / Bordado', valor: costoDiseno,  color: '#9b59b6' },
        { label: 'Empaque',             valor: costoEmpaque, color: '#1abc9c' },
        { label: 'Logística / Envío',   valor: costoEnvio,   color: '#e67e22' },
        { label: 'Publicidad (CAC)',    valor: costoAds,     color: '#e74c3c' },
    ].filter(i => i.valor > 0);

    const totalItems = items.reduce((s, i) => s + i.valor, 0);
    const desglose   = document.getElementById('desgloseCostos');
    if (desglose) {
        desglose.innerHTML = items.length === 0
            ? `<p style="color:var(--gris-texto);font-size:0.85rem;">Ingresa costos para ver el desglose.</p>`
            : items.map(i => {
                const pctItem = totalItems > 0 ? (i.valor / totalItems * 100).toFixed(1) : 0;
                return `
                <div>
                    <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:3px;">
                        <span style="color:var(--gris-claro);">${i.label}</span>
                        <span style="color:${i.color};font-weight:600;">${formatearMoneda(i.valor)} (${pctItem}%)</span>
                    </div>
                    <div style="background:#111;border-radius:4px;overflow:hidden;height:7px;">
                        <div style="height:100%;width:${pctItem}%;background:${i.color};border-radius:4px;transition:width 0.4s ease;"></div>
                    </div>
                </div>`;
            }).join('');
    }
}

function aplicarPrecioAlCatalogo() {
    const precio = parseInt(document.getElementById('resPrecioSugerido').innerText.replace(/[^0-9]/g, ''));
    if (precio > 0) {
        showToast('✅ Precio sugerido listo. Ahora puedes usarlo al crear tu producto.', 'success');
        document.getElementById('productPrice').value = precio;
        openProductModal();
    } else {
        showToast('⚠️ Primero ingresa tus costos para calcular el precio.', 'warning');
    }
}

// Inicializar el laboratorio al cargar la página (el cálculo se dispara también
// al entrar a la sección, pero esto garantiza que los valores se muestren correctos
// desde el primer render si el admin ya tiene sesión activa).
window.addEventListener('DOMContentLoaded', () => {
    calcularRentabilidad();
});
