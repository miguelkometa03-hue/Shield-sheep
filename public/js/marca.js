// Logo, color, redes, videos y menú. Todo sale de data/ajustes.json.
const RED = { instagram: 'fab fa-instagram', tiktok: 'fab fa-tiktok', facebook: 'fab fa-facebook', youtube: 'fab fa-youtube' };
const enlaceSeguro = u => typeof u === 'string' && u.startsWith('https://');

function aplicarMarca(a) {
    if (/^#[0-9a-f]{6}$/i.test(a.colorAcento || '')) document.documentElement.style.setProperty('--oro', a.colorAcento);
    if (enlaceSeguro(a.logo)) $$('[data-logo]').forEach(el => {
        const img = Object.assign(new Image(), { src: a.logo, alt: 'Shield Sheep', className: 'logo-img' });
        img.onload = () => el.replaceChildren(img);
    });
    const redes = Object.entries(a.redes || {}).filter(([n, u]) => RED[n] && enlaceSeguro(u)).concat([['whatsapp', 'https://wa.me/' + WHATSAPP]]);
    $$('[data-redes]').forEach(c => c.innerHTML = redes.map(([n, u]) =>
        `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${n}"><i class="${RED[n] || 'fab fa-whatsapp'}"></i></a>`).join(''));
    fondoEnMovimiento((a.videos || []).filter(enlaceSeguro));
}

// Videos sin sonido; si no hay ninguno (o fallan), las fotos del catálogo en movimiento.
function fondoEnMovimiento(videos) {
    const fondo = $('#fondo');
    const fotos = () => {
        fondo.innerHTML = PRODUCTOS.slice(0, 6).map(p => `<div class="toma" style="background-image:url('${encodeURI(p.imagen)}')"></div>`).join('');
        const tomas = $$('.toma', fondo);
        let i = 0;
        tomas[0]?.classList.add('viva');
        if (!sinMovimiento() && tomas.length > 1) setInterval(() => {
            tomas[i].classList.remove('viva');
            i = (i + 1) % tomas.length;
            tomas[i].classList.add('viva');
        }, 4000);
    };
    if (!videos.length || sinMovimiento()) return fotos();
    const v = Object.assign(document.createElement('video'), { muted: true, autoplay: true, playsInline: true, loop: videos.length === 1 });
    let n = 0, fallos = 0;
    const poner = () => { v.src = videos[n % videos.length]; v.play().catch(() => {}); };
    v.onended = () => { n++; poner(); };
    v.onplaying = () => { fallos = 0; };
    v.onerror = () => { if (++fallos >= videos.length) return fotos(); n++; poner(); };
    fondo.replaceChildren(v);
    poner();
}

function iniciarMenu() {
    const abrir = si => {
        $('#menu').classList.toggle('abierto', si);
        $('#veloMenu').classList.toggle('abierto', si);
        $('#abrirMenu').classList.toggle('abierto', si);
        $('#abrirMenu').setAttribute('aria-expanded', si);
    };
    $('#abrirMenu').onclick = () => abrir(!$('#menu').classList.contains('abierto'));
    $('#veloMenu').onclick = () => abrir(false);
    $('#menu').addEventListener('click', e => { if (e.target.closest('a, button')) abrir(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });
    $('#menuCategorias').innerHTML = [...new Set(PRODUCTOS.map(p => p.categoria))]
        .map(c => `<a href="#tienda" data-categoria="${esc(c)}">${esc(titulo(c))}</a>`).join('');
    $('#menuCategorias').addEventListener('click', filtrarCategoria);
}

// Primera impresión: una vez por visita, se salta con un toque.
function intro() {
    let visto = false;
    try { visto = sessionStorage.getItem('ss_intro'); sessionStorage.setItem('ss_intro', '1'); } catch {}
    const el = $('#intro');
    if (visto || sinMovimiento()) return;
    el.hidden = false;
    el.onclick = () => el.remove();
    setTimeout(() => el.remove(), 2600);
}
