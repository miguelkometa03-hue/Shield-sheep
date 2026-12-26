// Los cambios quedan como borrador en este navegador hasta enviar el pull request.
let PUBLICADOS = [];
let editando = null;
const CAMPOS = ['nombre', 'precio', 'stock', 'linea', 'categoria', 'tallas', 'etiqueta', 'descripcion', 'imagen'];

function guardarBorrador() {
    pintarLista();
    guardarEnLaNube();
}

async function cargarCatalogo() {
    const r = await fetch('data/productos.json', { cache: 'no-cache' });
    PUBLICADOS = await r.json();
    PRODUCTOS = structuredClone(PUBLICADOS);
    pintarLista();
}

function pintarLista() {
    $('#lista').innerHTML = PRODUCTOS.map(p => `
        <div class="product-item"><img src="${esc(p.imagen)}" alt="">
            <div class="product-details"><h3>${esc(p.nombre)}</h3><div class="product-price-admin">${dinero(p.precio)}</div>
            <div class="product-meta">${esc(p.linea || 'fe')} · ${esc(p.categoria)} · stock ${p.stock}</div>
            <div class="product-actions"><button class="btn-edit" data-editar="${p.id}">Editar</button><button class="btn-delete" data-borrar="${p.id}">Eliminar</button></div></div></div>`).join('');
    const cambiado = JSON.stringify(PRODUCTOS) !== JSON.stringify(PUBLICADOS) || JSON.stringify(AJUSTES) !== JSON.stringify(AJUSTES_PUBLICADOS);
    $('#resumen').textContent = cambiado ? 'Tienes cambios sin publicar.' : 'No hay cambios pendientes.';
    $('#publicar').disabled = !cambiado;
}

function abrirEditor(id) {
    editando = PRODUCTOS.find(p => p.id === id) || null;
    $('#formulario').reset();
    if (editando) CAMPOS.forEach(c => $('#f-' + c).value = (c === 'tallas' ? (editando.tallas || []).join(', ') : c === 'linea' ? editando.linea || 'fe' : editando[c] ?? ''));
    $('#editorTitulo').textContent = editando ? 'Editar producto' : 'Nuevo producto';
    $('#editor').classList.add('active');
}

function iniciarProductos() {
    $('#nuevo').onclick = () => abrirEditor();
    $('#cancelar').onclick = () => $('#editor').classList.remove('active');
    $('#lista').addEventListener('click', e => {
        const { editar, borrar } = e.target.dataset;
        if (editar) abrirEditor(+editar);
        if (borrar && confirm('¿Eliminar este producto del borrador?')) {
            PRODUCTOS = PRODUCTOS.filter(p => p.id !== +borrar);
            guardarBorrador();
        }
    });
    $('#formulario').addEventListener('submit', e => {
        e.preventDefault();
        const datos = Object.fromEntries(CAMPOS.map(c => [c, $('#f-' + c).value.trim()]));
        datos.precio = parseInt(datos.precio, 10);
        datos.stock = parseInt(datos.stock, 10);
        datos.categoria = datos.categoria.toLowerCase();
        datos.tallas = datos.tallas.split(',').map(t => t.trim()).filter(Boolean);
        if (editando) Object.assign(editando, datos);
        else PRODUCTOS.push({ id: Math.max(0, ...PRODUCTOS.map(p => p.id)) + 1, ...datos, historia: [], cita: '', simbolo: '', simboloNombre: '', specs: {} });
        $('#editor').classList.remove('active');
        guardarBorrador();
    });
}
