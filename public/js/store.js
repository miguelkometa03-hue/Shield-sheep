const titulo = t => t.charAt(0).toUpperCase() + t.slice(1);

function pintarProductos(lista = PRODUCTOS) {
    $('#productos').innerHTML = lista.length ? lista.map((p, i) => `
        <article class="product-card revela" style="transition-delay:${(i % 3) * 90}ms">
            <a class="product-image-container" style="display:block" href="#producto/${p.id}">
                <img src="${esc(p.imagen)}" class="product-image" alt="${esc(p.nombre)}" loading="lazy">
                ${p.etiqueta ? `<span class="product-badge">${esc(p.etiqueta)}</span>` : ''}
            </a>
            <div class="product-info"><h3>${esc(p.nombre)}</h3><p class="product-description">${esc(p.descripcion)}</p>
                <div class="product-footer"><div class="product-price">${dinero(p.precio)}</div>
                <a class="btn-add-cart" href="#producto/${p.id}">${p.stock > 0 ? 'Elegir talla' : 'Agotado'}</a></div>
            </div>
        </article>`).join('') : '<p style="text-align:center;grid-column:1/-1;color:var(--muted)">No se encontraron productos.</p>';
    revelar($('#productos'));
}

function pintarCategorias() {
    const cats = [...new Set(PRODUCTOS.map(p => p.categoria))];
    $('#categorias').innerHTML = cats.map(c => `
        <a class="category-card revela" href="#tienda" data-categoria="${esc(c)}">
            <img src="${esc(PRODUCTOS.find(p => p.categoria === c).imagen)}" alt="" loading="lazy">
            <div class="category-info"><h3>${esc(titulo(c))}</h3><p>Explorar colección</p></div>
        </a>`).join('');
    revelar($('#categorias'));
}

function revelar(el = document) {
    const ver = new IntersectionObserver(entradas => entradas.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visto'); ver.unobserve(e.target); }
    }), { threshold: .1 });
    $$('.revela', el).forEach(n => ver.observe(n));
}

function iniciarTienda() {
    $('#buscar').addEventListener('input', e => {
        const q = e.target.value.trim().toLowerCase();
        pintarProductos(PRODUCTOS.filter(p => `${p.nombre} ${p.descripcion} ${p.categoria}`.toLowerCase().includes(q)));
    });
    $('#categorias').addEventListener('click', e => {
        const c = e.target.closest('[data-categoria]');
        if (!c) return;
        $('#buscar').value = c.dataset.categoria;
        $('#buscar').dispatchEvent(new Event('input'));
    });
}
