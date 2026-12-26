const TALLAS = ['XS', 'S', 'M', 'L', 'XL', '2XL'];

function pintarDetalle(id) {
    const p = PRODUCTOS.find(x => x.id === id);
    if (!p) return false;
    const tallas = p.tallas?.length ? p.tallas : ['camisetas', 'sudaderas', 'chaquetas'].includes(p.categoria) ? TALLAS : ['Única'];
    $('#detalle').innerHTML = `
    <div class="product-layout">
        <div class="gallery-col"><div class="main-image-wrap"><img id="foto" src="${esc(p.imagen)}" alt="${esc(p.nombre)}">${p.etiqueta ? `<span class="product-badge">${esc(p.etiqueta)}</span>` : ''}</div></div>
        <div class="info-col">
            <p><a href="#tienda/${esc(p.linea || 'fe')}" style="color:var(--oro)">‹ Volver a la tienda</a></p>
            <span class="product-category-tag">${esc(p.categoria)}</span>
            <h1 class="product-title">${esc(p.nombre)}</h1>
            <span class="price-main">${dinero(p.precio)}</span>
            <p style="margin:1.5rem 0">${esc(p.descripcion)}</p>
            <p>Selecciona tu talla</p>
            <div class="talla-grid">${tallas.map(t => `<button class="talla-opt" type="button">${esc(t)}</button>`).join('')}</div>
            <div style="display:flex;gap:1rem;flex-wrap:wrap">
                <div class="qty-ctrl"><button class="qty-btn" data-paso="-1" aria-label="Menos">−</button><input class="qty-num" id="cantidad" value="1" readonly aria-label="Cantidad"><button class="qty-btn" data-paso="1" aria-label="Más">+</button></div>
                <button class="btn-add-cart-main" id="anadir" ${p.stock > 0 ? '' : 'disabled'}>${p.stock > 0 ? 'Añadir al carrito' : 'Agotado'}</button>
            </div>
        </div>
    </div>
    <div class="container" style="padding-bottom:5rem">
        <div class="tabs-nav"><button class="tab-btn active" data-panel="historia">📜 Historia</button><button class="tab-btn" data-panel="specs">📋 Detalles</button></div>
        <div class="tab-panel active" id="panel-historia"><div class="historia-body"><div class="historia-text">${(p.historia || []).map(t => `<p>${esc(t)}</p>`).join('')}${p.cita ? `<blockquote>${esc(p.cita)}</blockquote>` : ''}</div>
            <div class="spec-card" style="text-align:center"><div style="font-size:4rem;color:var(--oro)">${esc(p.simbolo)}</div><em>${esc(p.simboloNombre)}</em></div></div></div>
        <div class="tab-panel" id="panel-specs"><div class="spec-card">${Object.entries(p.specs || {}).map(([k, v]) => `<div class="spec-row"><span class="spec-key">${esc(k)}</span><span class="spec-value">${esc(v)}</span></div>`).join('')}</div></div>
    </div>`;

    let talla = tallas.length === 1 ? tallas[0] : null;
    if (talla) $('#detalle .talla-opt').classList.add('selected');
    $$('#detalle .talla-opt').forEach(b => b.onclick = () => {
        $$('#detalle .talla-opt').forEach(x => x.classList.remove('selected'));
        b.classList.add('selected'); talla = b.textContent;
    });
    $$('#detalle [data-paso]').forEach(b => b.onclick = () => {
        const c = $('#cantidad');
        c.value = Math.min(Math.max(1, +c.value + +b.dataset.paso), Math.max(1, p.stock));
    });
    $$('#detalle .tab-btn').forEach(b => b.onclick = () => {
        $$('#detalle .tab-btn, #detalle .tab-panel').forEach(x => x.classList.remove('active'));
        b.classList.add('active'); $('#panel-' + b.dataset.panel).classList.add('active');
    });
    $('#anadir').onclick = () => talla ? agregar(p, talla, +$('#cantidad').value, $('#foto')) : aviso('Selecciona una talla', 'warning');
    return true;
}
