// ==================== MENÚ MÓVIL ====================
function toggleMobileMenu() {
    document.getElementById('mobile-nav').classList.toggle('open');
}

// ==================== NEWSLETTER ====================
function subscribeNewsletter() {
    const emailInput = document.getElementById('newsletter-email');
    const email      = emailInput.value.trim();
    if (!email)              { mostrarToast('Por favor ingresa tu email', 'warning'); return; }
    if (!validarEmail(email)){ mostrarToast('Por favor ingresa un email válido', 'warning'); return; }
    mostrarToast(`¡Gracias! Recibirás nuestras ofertas en ${email}`);
    emailInput.value = '';
}

function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
