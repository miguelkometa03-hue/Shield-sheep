
// ── DATOS ────────────────────────────────────────────────────────────
const SIMBOLOS = [
    { letra: 'א', nom: 'Aleph' },   { letra: 'ב', nom: 'Bet' },
    { letra: 'ג', nom: 'Gimel' },   { letra: 'ד', nom: 'Dalet' },
    { letra: 'ה', nom: 'He' },      { letra: 'ו', nom: 'Vav' },
    { letra: 'ז', nom: 'Zayin' },   { letra: 'ח', nom: 'Jet' },
    { letra: 'ט', nom: 'Tet' },     { letra: 'י', nom: 'Yod' },
    { letra: 'כ', nom: 'Kaf' },     { letra: 'ל', nom: 'Lamed' },
    { letra: 'מ', nom: 'Mem' },     { letra: 'נ', nom: 'Nun' },
    { letra: 'ס', nom: 'Samej' },   { letra: 'ע', nom: 'Ayin' },
    { letra: 'פ', nom: 'Pe' },      { letra: 'צ', nom: 'Tzadi' },
    { letra: 'ק', nom: 'Qof' },     { letra: 'ר', nom: 'Resh' },
    { letra: 'שׁ', nom: 'Shin' },   { letra: 'ת', nom: 'Tav' },
    { letra: '✡', nom: 'Magen David' }, { letra: '🕎', nom: 'Menorah' }
];

const COLORES_PRENDA = [
    { hex: '#1a1a1a', nom: 'Negro' },    { hex: '#ffffff', nom: 'Blanco' },
    { hex: '#1c3a6e', nom: 'Azul marino' }, { hex: '#c0392b', nom: 'Rojo' },
    { hex: '#2c3e50', nom: 'Grafito' },  { hex: '#7f8c8d', nom: 'Gris' },
    { hex: '#1a6b3c', nom: 'Verde militar' }, { hex: '#6c3483', nom: 'Morado' },
    { hex: '#d4af37', nom: 'Dorado' },   { hex: '#e67e22', nom: 'Naranja' }
];

const COLORES_DISENO = [
    { hex: '#d4af37', nom: 'Dorado' },   { hex: '#ffffff', nom: 'Blanco' },
    { hex: '#c0392b', nom: 'Rojo' },     { hex: '#1c3a6e', nom: 'Azul' },
    { hex: '#1a1a1a', nom: 'Negro' },    { hex: '#2ecc71', nom: 'Verde' },
    { hex: '#e67e22', nom: 'Naranja' },  { hex: '#c0c0c0', nom: 'Plateado' }
];

// ── ESTADO ────────────────────────────────────────────────────────────
const pedido = {
    prenda:        '',
    talla:         '',
    cantidad:      1,
    simbolo:       '',
    colorPrenda:   '',
    colorDisenio:  '',
    posicion:      '',
    nota:          '',
    nombre:        '',
    telefono:      '',
    ciudad:        '',
    tieneImagen:   false
};

let currentStep = 1;
const TOTAL_STEPS = 4;

// ── RENDER INICIAL ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    renderSimbolos();
    renderColores('coloresRow',        COLORES_PRENDA,  'colorPrenda');
    renderColores('coloresDisenioRow', COLORES_DISENO,  'colorDisenio');
});

function renderSimbolos() {
    document.getElementById('simbolosGrid').innerHTML = SIMBOLOS.map(s => `
        <div class="simbolo-card" onclick="selectSimboloCard(this, '${s.letra}')">
            <span class="simbolo-letra">${s.letra}</span>
            <div class="simbolo-nom">${s.nom}</div>
        </div>`).join('');
}

function renderColores(containerId, colores, campo) {
    document.getElementById(containerId).innerHTML = colores.map(c => `
        <div class="color-opt" title="${c.nom}"
             style="background:${c.hex};border-color:${c.hex === '#ffffff' ? '#555' : 'transparent'};"
             onclick="selectColor(this, '${c.nom}', '${campo}')">
        </div>`).join('');
}

// ── SELECTORES ───────────────────────────────────────────────────────
function selectPrenda(el, val) {
    document.querySelectorAll('.prenda-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    pedido.prenda = val;
}

function selectSimboloCard(el, letra) {
    document.querySelectorAll('.simbolo-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    pedido.simbolo = letra;
    document.getElementById('simboloCustom').value = '';
}

function selectColor(el, nom, campo) {
    const parent = el.parentElement;
    parent.querySelectorAll('.color-opt').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    pedido[campo] = nom;
}

// ── UPLOAD IMAGEN ─────────────────────────────────────────────────────
function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
        showToast('La imagen no debe superar 5MB', 'warning');
        return;
    }

    const reader = new FileReader();
    reader.onload = ev => {
        document.getElementById('previewImg').src  = ev.target.result;
        document.getElementById('uploadPreview').style.display = 'block';
        document.getElementById('uploadZone').style.display    = 'none';
        pedido.tieneImagen = true;
    };
    reader.readAsDataURL(file);
}

function removeImage(e) {
    e.stopPropagation();
    document.getElementById('refImage').value                   = '';
    document.getElementById('uploadPreview').style.display      = 'none';
    document.getElementById('uploadZone').style.display         = 'block';
    pedido.tieneImagen = false;
}

// ── NAVEGACIÓN DE PASOS ───────────────────────────────────────────────
function goToStep(n) {
    if (n > currentStep && !validateStep(currentStep)) return;

    // Recoger datos del paso actual antes de avanzar
    collectStep(currentStep);

    // Ocultar paso actual
    document.getElementById(`form-step-${currentStep}`).classList.remove('active');
    updateStepIndicator(currentStep, 'done');

    currentStep = n;

    // Mostrar nuevo paso
    document.getElementById(`form-step-${n}`).classList.add('active');
    updateStepIndicator(n, 'active');

    // Scroll al formulario
    document.querySelector('.form-container').scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Si llegamos al resumen, construirlo
    if (n === 4) buildResumen();
}

function updateStepIndicator(step, state) {
    const el = document.getElementById(`step-ind-${step}`);
    if (!el) return;
    el.classList.remove('active', 'done');
    if (state) el.classList.add(state);

    // Marcar líneas previas como done
    if (state === 'done') {
        for (let i = 1; i < step; i++) {
            const prev = document.getElementById(`step-ind-${i}`);
            if (prev) { prev.classList.remove('active'); prev.classList.add('done'); }
        }
    }
}

function collectStep(step) {
    if (step === 1) {
        pedido.talla    = document.getElementById('talla').value;
        pedido.cantidad = parseInt(document.getElementById('cantidad').value) || 1;
    }
    if (step === 2) {
        const custom = document.getElementById('simboloCustom').value.trim();
        if (custom) pedido.simbolo = custom;
    }
    if (step === 3) {
        pedido.posicion = document.getElementById('posicion').value;
        pedido.nota     = document.getElementById('nota').value.trim();
        pedido.nombre   = document.getElementById('clienteNombre').value.trim();
        pedido.telefono = document.getElementById('clienteTel').value.trim();
        pedido.ciudad   = document.getElementById('clienteCiudad').value.trim();
    }
}

function validateStep(step) {
    if (step === 1) {
        if (!pedido.prenda) {
            showToast('Por favor selecciona el tipo de prenda', 'warning');
            return false;
        }
        const talla = document.getElementById('talla').value;
        if (!talla) {
            showToast('Por favor selecciona una talla', 'warning');
            return false;
        }
        const qty = parseInt(document.getElementById('cantidad').value);
        if (!qty || qty < 1) {
            showToast('La cantidad debe ser al menos 1', 'warning');
            return false;
        }
    }

    if (step === 2) {
        const custom = document.getElementById('simboloCustom').value.trim();
        if (!pedido.simbolo && !custom) {
            showToast('Por favor selecciona o escribe un símbolo', 'warning');
            return false;
        }
        if (!pedido.colorPrenda) {
            showToast('Por favor selecciona el color de la prenda', 'warning');
            return false;
        }
        if (!pedido.colorDisenio) {
            showToast('Por favor selecciona el color del diseño', 'warning');
            return false;
        }
    }

    if (step === 3) {
        const nombre = document.getElementById('clienteNombre').value.trim();
        const tel    = document.getElementById('clienteTel').value.trim();
        if (!nombre) {
            showToast('Por favor escribe tu nombre', 'warning');
            return false;
        }
        if (!tel) {
            showToast('Por favor escribe tu número de WhatsApp', 'warning');
            return false;
        }
    }

    return true;
}

// ── RESUMEN ───────────────────────────────────────────────────────────
function buildResumen() {
    const card = document.getElementById('resumenCard');
    const rows = [
        ['Prenda',            pedido.prenda       || '—'],
        ['Talla',             pedido.talla        || '—'],
        ['Cantidad',          pedido.cantidad + ' unidad(es)'],
        ['Símbolo',           pedido.simbolo      || '—'],
        ['Color prenda',      pedido.colorPrenda  || '—'],
        ['Color diseño',      pedido.colorDisenio || '—'],
        ['Posición',          pedido.posicion     || 'A definir'],
        ['Imagen adjunta',    pedido.tieneImagen ? 'Sí ✓' : 'No'],
        ['Notas adicionales', pedido.nota         || 'Sin notas'],
        ['Tu nombre',         pedido.nombre       || '—'],
        ['WhatsApp',          pedido.telefono     || '—'],
        ['Ciudad',            pedido.ciudad       || '—']
    ];

    card.innerHTML = `<h3>📋 Resumen del Pedido</h3>` +
        rows.map(([k, v]) => `
        <div class="resumen-row">
            <span class="resumen-key">${k}</span>
            <span class="resumen-value">${v}</span>
        </div>`).join('');
}

// ── ENVÍO POR WHATSAPP ────────────────────────────────────────────────
function sendOrder() {
    const msg = [
        '🐑 *PEDIDO PERSONALIZADO — Shield Sheep*',
        '',
        `👤 *Cliente:* ${pedido.nombre}`,
        `📱 *Contacto:* ${pedido.telefono}`,
        `📍 *Ciudad:* ${pedido.ciudad || 'No especificada'}`,
        '',
        '━━━━━━━━━━━━━━━━━━━━',
        '🎨 *DETALLES DEL DISEÑO*',
        '━━━━━━━━━━━━━━━━━━━━',
        `👕 *Prenda:* ${pedido.prenda}`,
        `📏 *Talla:* ${pedido.talla}`,
        `🔢 *Cantidad:* ${pedido.cantidad}`,
        `🔤 *Símbolo:* ${pedido.simbolo}`,
        `🎨 *Color prenda:* ${pedido.colorPrenda}`,
        `✒️ *Color diseño:* ${pedido.colorDisenio}`,
        `📌 *Posición:* ${pedido.posicion || 'A definir'}`,
        `🖼️ *Imagen de referencia:* ${pedido.tieneImagen ? 'Sí (adjunta en conversación)' : 'No'}`,
        '',
        '📝 *Notas:*',
        pedido.nota || 'Sin notas adicionales',
        '',
        '━━━━━━━━━━━━━━━━━━━━',
        '¿Cuál es el precio y tiempo de entrega para este pedido?'
    ].join('%0A');

    const wa = window.open(
        `https://wa.me/573505424345?text=${msg}`,
        '_blank', 'noopener,noreferrer'
    );
    if (wa) wa.opener = null;
}

// ── TOAST ─────────────────────────────────────────────────────────────
function showToast(msg, type = 'success') {
    const t = document.createElement('div');
    t.className   = `toast ${type}`;
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => {
        t.style.animation = 'slideOutR 0.3s ease-in forwards';
        setTimeout(() => t.remove(), 300);
    }, 3000);
}
