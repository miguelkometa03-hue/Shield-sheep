// Cada pestaña tiene su dirección (#tienda, #producto/3...) y entra con un telón.
const RUTAS = { inicio: 'א', tienda: 'ב', producto: 'ל', disena: 'ש', socios: '✡' };
let vistaActual = null;

function leerRuta() {
    const [vista, id] = location.hash.slice(1).split('/');
    return RUTAS[vista] ? { vista, id: +id, sub: id } : { vista: 'inicio' };
}

function mostrarVista({ vista, id, sub }) {
    if (vista === 'tienda') mostrarLinea(sub);
    if (vista === 'producto' && !pintarDetalle(id)) return location.replace('#tienda');
    $$('[data-view]').forEach(v => v.classList.toggle('active-view', v.dataset.view === vista));
    const tab = vista === 'producto' ? 'tienda' : vista;
    $$('#tabs a').forEach(a => a.dataset.tab === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    moverPildora();
    scrollTo({ top: 0, behavior: 'instant' });
}

function moverPildora() {
    const activo = $('#tabs [aria-current]');
    if (!activo) return;
    const p = $('#tabs .pildora');
    p.style.width = activo.offsetWidth + 'px';
    p.style.transform = `translateX(${activo.offsetLeft}px)`;
}

let turno = [];
function navegar() {
    const ruta = leerRuta();
    const orden = Object.keys(RUTAS);
    turno.forEach(clearTimeout); turno = [];
    const telon = $('#telon');
    telon.classList.remove('activo', 'atras');
    if (vistaActual === null || vistaActual === ruta.vista || sinMovimiento() || document.activeElement === $('#buscar')) mostrarVista(ruta);
    else {
        $('span', telon).textContent = RUTAS[ruta.vista];
        void telon.offsetWidth; // reinicia la animación
        telon.classList.add('activo');
        if (orden.indexOf(ruta.vista) < orden.indexOf(vistaActual)) telon.classList.add('atras');
        turno = [setTimeout(() => mostrarVista(ruta), 420), setTimeout(() => telon.classList.remove('activo', 'atras'), 920)];
    }
    vistaActual = ruta.vista;
}
