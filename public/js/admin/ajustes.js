let AJUSTES = {}, AJUSTES_PUBLICADOS = {};
const REDES = ['instagram', 'tiktok', 'facebook', 'youtube'];

function llenarAjustes() {
    $('#a-logo').value = AJUSTES.logo || '';
    $('#a-color').value = AJUSTES.colorAcento || '#d4af37';
    $('#a-videos').value = (AJUSTES.videos || []).join('\n');
    REDES.forEach(r => $('#a-' + r).value = AJUSTES.redes?.[r] || '');
}

async function cargarAjustes() {
    AJUSTES_PUBLICADOS = await (await fetch('data/ajustes.json', { cache: 'no-cache' })).json();
    let borrador = null;
    try { borrador = JSON.parse(localStorage.getItem('ss_ajustes')); } catch {}
    AJUSTES = borrador || structuredClone(AJUSTES_PUBLICADOS);
    llenarAjustes();
}

$('#section-ajustes').addEventListener('input', () => {
    AJUSTES = {
        logo: $('#a-logo').value.trim(),
        colorAcento: $('#a-color').value,
        videos: $('#a-videos').value.split('\n').map(v => v.trim()).filter(Boolean),
        redes: Object.fromEntries(REDES.map(r => [r, $('#a-' + r).value.trim()])),
    };
    try { localStorage.setItem('ss_ajustes', JSON.stringify(AJUSTES)); } catch {}
    pintarLista();
});
