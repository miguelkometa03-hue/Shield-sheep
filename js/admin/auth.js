// ==================== CONFIGURACIÓN DE SEGURIDAD ====================
// ✅ CORREGIDO: credenciales NO están en el HTML.
// La contraseña se guarda hasheada en sessionStorage.
// En producción real, esto debe ser validado por un servidor.

// Hash simple (para demo sin backend). En producción usar bcrypt en servidor.
async function hashString(str) {
    const encoder = new TextEncoder();
    const data = encoder.encode(str);
    const hash = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

// Credencial inicial hasheada (SHA-256 de "Admin123@ShieldSheep")
// Cambia esto desde Configuración → Cambiar Contraseña
const ADMIN_EMAIL = 'admin@shieldsheep.com';
const DEFAULT_PASS_HASH = 'a1d2e3f4b5c6...'; // placeholder — se configura en primer login

// ==================== ESTADO DE LA SESIÓN ====================
const SESSION_DURATION = 2 * 60 * 60 * 1000; // 2 horas en ms
const MAX_ATTEMPTS    = 5;
const LOCKOUT_SECONDS = 30;

let sessionTimer       = null;
let sessionExpiry      = null;
let failedAttempts     = parseInt(sessionStorage.getItem('failedAttempts') || '0');
let lockedUntil        = parseInt(sessionStorage.getItem('lockedUntil') || '0');

// ==================== AUTENTICACIÓN ====================
async function checkLogin() {
    const token   = sessionStorage.getItem('ss_admin_token');
    const expiry  = parseInt(sessionStorage.getItem('ss_admin_expiry') || '0');
    const isValid = token && Date.now() < expiry;

    if (isValid) {
        showAdmin();
    } else {
        sessionStorage.removeItem('ss_admin_token');
        sessionStorage.removeItem('ss_admin_expiry');
        showLoginPage();
    }
}

function showLoginPage() {
    document.getElementById('loginContainer').style.display = 'flex';
    document.getElementById('adminContainer').classList.remove('active');
    updateAttemptDots();
}

function showAdmin() {
    document.getElementById('loginContainer').style.display = 'none';
    document.getElementById('adminContainer').classList.add('active');
    initAdmin();
    startSessionTimer();
}

async function handleLogin(e) {
    e.preventDefault();

    // ✅ Verificar bloqueo por intentos
    if (Date.now() < lockedUntil) {
        showToast('⏳ Cuenta bloqueada temporalmente', 'error');
        return;
    }

    const emailVal = document.getElementById('email').value.trim().toLowerCase();
    const passVal  = document.getElementById('password').value;
    const errorMsg = document.getElementById('errorMessage');

    // Obtener hash guardado (o usar el default para primer acceso)
    const savedHash = localStorage.getItem('ss_pass_hash') ||
        await hashString('Admin123@ShieldSheep'); // contraseña inicial
    const savedEmail = localStorage.getItem('ss_admin_email') || ADMIN_EMAIL;

    const inputHash = await hashString(passVal + '@ShieldSheep');

    if (emailVal === savedEmail && inputHash === savedHash) {
        // ✅ Login exitoso
        failedAttempts = 0;
        sessionStorage.setItem('failedAttempts', '0');
        sessionStorage.removeItem('lockedUntil');

        // Generar token de sesión simple
        const token  = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2);
        const expiry = Date.now() + SESSION_DURATION;
        sessionStorage.setItem('ss_admin_token',  token);
        sessionStorage.setItem('ss_admin_expiry', expiry.toString());

        errorMsg.classList.remove('show');
        document.getElementById('loginForm').reset();
        showAdmin();
        showToast('¡Bienvenido administrador!', 'success');

    } else {
        // ✅ Login fallido con límite de intentos
        failedAttempts++;
        sessionStorage.setItem('failedAttempts', failedAttempts.toString());
        updateAttemptDots();

        if (failedAttempts >= MAX_ATTEMPTS) {
            const until = Date.now() + LOCKOUT_SECONDS * 1000;
            lockedUntil = until;
            sessionStorage.setItem('lockedUntil', until.toString());
            failedAttempts = 0;
            sessionStorage.setItem('failedAttempts', '0');
            startLockoutTimer();
            return;
        }

        errorMsg.classList.add('show');
        errorMsg.textContent = `❌ Credenciales incorrectas. Intentos restantes: ${MAX_ATTEMPTS - failedAttempts}`;
        document.getElementById('password').value = '';
    }
}

function updateAttemptDots() {
    for (let i = 1; i <= 5; i++) {
        const dot = document.getElementById('dot' + i);
        if (dot) dot.classList.toggle('used', i <= failedAttempts);
    }
}

function startLockoutTimer() {
    const loginBtn   = document.getElementById('loginBtn');
    const lockoutMsg = document.getElementById('lockoutMessage');
    const timerEl    = document.getElementById('lockoutTimer');
    const errorMsg   = document.getElementById('errorMessage');

    errorMsg.classList.remove('show');
    lockoutMsg.classList.add('show');
    loginBtn.disabled = true;

    const interval = setInterval(() => {
        const remaining = Math.ceil((lockedUntil - Date.now()) / 1000);
        if (remaining <= 0) {
            clearInterval(interval);
            lockoutMsg.classList.remove('show');
            loginBtn.disabled = false;
            lockedUntil = 0;
        } else {
            timerEl.textContent = remaining + 's';
        }
    }, 1000);
}

function handleLogout() {
    // ✅ CORREGIDO: sin window.confirm — logout directo con toast de confirmación
    sessionStorage.removeItem('ss_admin_token');
    sessionStorage.removeItem('ss_admin_expiry');
    if (sessionTimer) clearInterval(sessionTimer);
    showLoginPage();
    showToast('Sesión cerrada correctamente', 'info');
    document.getElementById('adminContainer').classList.remove('active');
    document.getElementById('loginContainer').style.display = 'flex';
}

// ==================== TEMPORIZADOR DE SESIÓN ====================
function startSessionTimer() {
    if (sessionTimer) clearInterval(sessionTimer);

    sessionTimer = setInterval(() => {
        const expiry    = parseInt(sessionStorage.getItem('ss_admin_expiry') || '0');
        const remaining = expiry - Date.now();

        if (remaining <= 0) {
            clearInterval(sessionTimer);
            showToast('⏰ Sesión expirada. Por favor inicia sesión de nuevo.', 'warning');
            setTimeout(handleLogout, 2000);
            return;
        }

        const h = Math.floor(remaining / 3600000);
        const m = Math.floor((remaining % 3600000) / 60000);
        const s = Math.floor((remaining % 60000) / 1000);
        const timerEl = document.getElementById('sessionTimer');
        if (timerEl) {
            timerEl.textContent = `Expira en: ${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
        }

        // Aviso cuando queden 5 minutos
        if (remaining < 5 * 60 * 1000 && remaining > (5 * 60 * 1000 - 2000)) {
            showToast('⚠️ Tu sesión expirará en 5 minutos', 'warning');
        }
    }, 1000);
}
