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

const LINEAS = {
    fe: { nombre: 'Ropa de fe', titulo: 'Nuestra Armadura', texto: 'Productos seleccionados con cuidado para reflejar tu fe', icono: 'ש' },
    judaica: { nombre: 'Judaica', titulo: 'Judaica', texto: 'Talit, shofar, tzitzit y otros objetos', icono: '✡' },
    secular: { nombre: 'Secular', titulo: 'Colección Secular', texto: 'Ropa sin mensaje religioso', icono: '★' },
};
let lineaActual = 'fe';
const lineaDe = p => p.linea || 'fe';

function pintarCategorias() {
    $('#categorias').innerHTML = Object.entries(LINEAS).map(([id, l]) => {
        const muestra = PRODUCTOS.find(p => lineaDe(p) === id);
        return `<a class="category-card revela ${muestra ? '' : 'sin-foto'}" href="#tienda/${id}">
            ${muestra ? `<img src="${esc(muestra.imagen)}" alt="" loading="lazy">` : `<span aria-hidden="true">${l.icono}</span>`}
            <div class="category-info"><h3>${l.nombre}</h3><p>${l.texto}</p></div></a>`;
    }).join('');
    revelar($('#categorias'));
}

function mostrarLinea(id) {
    lineaActual = LINEAS[id] ? id : 'fe';
    $('#lineaTitulo').textContent = LINEAS[lineaActual].titulo;
    $('#lineaTexto').textContent = LINEAS[lineaActual].texto;
    $('#lineas').innerHTML = Object.entries(LINEAS).map(([i, l]) => `<a href="#tienda/${i}" ${i === lineaActual ? 'aria-current="page"' : ''}>${l.icono} ${l.nombre}</a>`).join('');
    filtrar();
}

function revelar(el = document) {
    const ver = new IntersectionObserver(entradas => entradas.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visto'); ver.unobserve(e.target); }
    }), { threshold: .1 });
    $$('.revela', el).forEach(n => ver.observe(n));
}

const plano = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

function filtrar() {
    const q = plano($('#buscar').value);
    const lista = q
        ? PRODUCTOS.filter(p => plano(`${p.nombre} ${p.descripcion} ${p.categoria} ${p.simboloNombre} ${LINEAS[lineaDe(p)]?.nombre}`).includes(q))
        : PRODUCTOS.filter(p => lineaDe(p) === lineaActual);
    pintarProductos(lista);
    if (!q && !lista.length) $('#productos').innerHTML = `<p style="text-align:center;grid-column:1/-1;color:var(--muted)">Muy pronto. <a style="color:var(--oro)" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola, pregunto por la sección ' + LINEAS[lineaActual].nombre)}">Pregúntanos por WhatsApp</a></p>`;
}

function filtrarCategoria(e) {
    const c = e.target.closest('[data-categoria]');
    if (!c) return;
    $('#buscar').value = c.dataset.categoria;
    filtrar();
}

function iniciarTienda() {
    $('#buscar').addEventListener('input', () => {
        if (!location.hash.startsWith('#tienda')) location.hash = '#tienda';
        filtrar();
    });
}
