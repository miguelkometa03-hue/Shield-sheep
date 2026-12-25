
function handleInvestorSubmit(e) {
    e.preventDefault();

    const nombre  = document.getElementById('invNombre').value.trim();
    const empresa = document.getElementById('invEmpresa').value.trim();
    const email   = document.getElementById('invEmail').value.trim();
    const tel     = document.getElementById('invTel').value.trim();
    const tipo    = document.getElementById('invTipo').value;
    const ciudad  = document.getElementById('invCiudad').value.trim();
    const mensaje = document.getElementById('invMensaje').value.trim();

    if (!nombre || !email || !tel || !tipo || !mensaje) {
        showToast('Por favor completa todos los campos requeridos', 'warning');
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Por favor ingresa un email válido', 'warning');
        return;
    }

    const btn = document.getElementById('submitBtn');
    btn.disabled = true;
    btn.textContent = 'Enviando...';

    const msg = [
        '🐑 *CONSULTA DE INVERSIÓN — Shield Sheep*',
        '',
        `👤 *Nombre:* ${nombre}`,
        empresa ? `🏢 *Empresa:* ${empresa}` : '',
        `📧 *Email:* ${email}`,
        `📱 *Teléfono:* ${tel}`,
        ciudad  ? `📍 *Ubicación:* ${ciudad}` : '',
        '',
        `🤝 *Tipo de interés:* ${tipo}`,
        '',
        '💬 *Mensaje:*',
        mensaje,
        '',
        '─────────────────────',
        'Enviado desde shieldsheep.com/investors'
    ].filter(Boolean).join('%0A');

    const wa = window.open(
        `https://wa.me/573505424345?text=${encodeURIComponent(
            decodeURIComponent(msg.replace(/%0A/g, '\n'))
        ).replace(/\n/g,'%0A')}`,
        '_blank', 'noopener,noreferrer'
    );
    if (wa) wa.opener = null;

    showToast('¡Listo! WhatsApp abierto con tu mensaje. Responderemos pronto.', 'success');

    setTimeout(() => {
        btn.disabled    = false;
        btn.innerHTML   = '<i class="fas fa-paper-plane"></i> Enviar por WhatsApp';
        document.getElementById('investorForm').reset();
    }, 2000);
}

function showToast(msg, type = 'success') {
    const t = document.createElement('div');
    t.className   = `toast ${type}`;
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => {
        t.style.animation = 'slideOutR 0.3s ease-in forwards';
        setTimeout(() => t.remove(), 300);
    }, 4000);
}
