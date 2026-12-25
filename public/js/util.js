const WHATSAPP = '573505424345';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const dinero = n => '$' + Number(n).toLocaleString('es-CO');
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const whatsapp = texto => window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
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
