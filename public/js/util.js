const WHATSAPP = '573505424345';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const dinero = n => '$' + Number(n).toLocaleString('es-CO');
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function whatsapp(texto) {
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
    const ventana = window.open(url, '_blank');
    if (ventana) ventana.opener = null;
    else location.href = url;
}
const sinMovimiento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let PRODUCTOS = [];

function aviso(texto, tipo = 'success') {
    const t = document.createElement('div');
    t.className = `toast ${tipo}`;
    t.setAttribute('role', 'status');
    t.textContent = texto;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3000);
}

function descargar(blob, nombre) {
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: nombre });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
