// Editor de diseño y animatic: capas sobre un lienzo, exporta imagen (PNG) o video corto.
const LADO = 1000;
const SIMBOLOS = ['א','ב','ש','ל','י','ח','✡','✝','🕎','★','♥','🐑'];
const SILUETAS = {
    camiseta: 'M330 130 L430 100 Q500 170 570 100 L670 130 L880 270 L790 420 L700 370 L700 900 L300 900 L300 370 L210 420 L120 270 Z',
    sudadera: 'M330 170 Q370 40 500 40 Q630 40 670 170 L850 280 L900 760 L780 780 L720 450 L720 910 L280 910 L280 450 L220 780 L100 760 L150 280 Z',
    gorra: 'M180 620 Q190 260 500 260 Q810 260 820 620 Q960 640 940 720 Q700 670 500 690 Q300 670 180 620 Z',
};

function crearEditor(raiz, acciones = []) {
    raiz.innerHTML = `<div class="editor">
        <canvas width="${LADO}" height="${LADO}" aria-label="Lienzo de diseño"></canvas>
        <div class="editor-panel">
            <div class="fila"><label>Fondo <select data-c="fondo"><option value="camiseta">Camiseta</option><option value="sudadera">Sudadera</option><option value="gorra">Gorra</option><option value="liso">Cuadro liso</option><option value="nada">Transparente (logo)</option></select></label>
                <label>Color <input type="color" data-c="colorFondo" value="#111111"></label></div>
            <div class="fila"><label class="boton">📷 Subir imagen<input type="file" accept="image/*" data-c="imagen" hidden></label>
                <input data-c="texto" maxlength="40" placeholder="Escribe un texto"><button type="button" class="boton" data-a="texto">Añadir texto</button></div>
            <div class="fila">${SIMBOLOS.map(s => `<button type="button" class="boton simbolo" data-simbolo="${s}">${s}</button>`).join('')}</div>
            <div class="fila"><label>Color <input type="color" data-c="color" value="#d4af37"></label>
                <label>Letra <select data-c="letra"><option value="Cinzel">Clásica</option><option value="EB Garamond">Elegante</option><option value="Montserrat">Moderna</option></select></label></div>
            <label>Tamaño <input type="range" data-c="escala" min="0.2" max="4" step="0.05" value="1"></label>
            <label>Giro <input type="range" data-c="giro" min="-180" max="180" value="0"></label>
            <div class="fila"><button type="button" class="boton" data-a="subir">Traer al frente</button><button type="button" class="boton" data-a="quitar">Quitar capa</button></div>
            <div class="fila"><label>Animación <select data-c="efecto"><option value="aparecer">Aparecer</option><option value="caer">Caer</option><option value="girar">Girar</option><option value="latir">Latir</option></select></label>
                <button type="button" class="boton" data-a="ver">▶ Ver</button></div>
            <div class="fila"><button type="button" class="boton destacado" data-a="png">Guardar imagen</button><button type="button" class="boton" data-a="video">Guardar video</button>
                ${acciones.map((a, i) => `<button type="button" class="boton destacado" data-extra="${i}">${a.texto}</button>`).join('')}</div>
            <p class="ayuda">Arrastra cada elemento con el dedo para ubicarlo.</p>
        </div></div>`;

    const lienzo = $('canvas', raiz), ctx = lienzo.getContext('2d');
    const c = n => $(`[data-c="${n}"]`, raiz);
    let capas = [], actual = null, arrastre = null, animando = false;

    const medidas = capa => {
        if (capa.img) { const k = 350 / Math.max(capa.img.width, capa.img.height); return [capa.img.width * k, capa.img.height * k]; }
        ctx.font = `700 110px "${capa.letra}", serif`;
        return [ctx.measureText(capa.texto).width, 130];
    };

    // t va de 0 a 1 durante la animación; en reposo vale 1
    function pintar(t = 1, marco = true) {
        ctx.clearRect(0, 0, LADO, LADO);
        const fondo = c('fondo').value;
        if (fondo !== 'nada') {
            ctx.fillStyle = c('colorFondo').value;
            if (fondo === 'liso') ctx.fillRect(0, 0, LADO, LADO);
            else {
                const forma = new Path2D(SILUETAS[fondo]);
                ctx.fill(forma);
                ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 3; ctx.stroke(forma);
            }
        }
        capas.forEach((capa, i) => {
            const p = Math.min(1, Math.max(0, t * (capas.length + 1) - i)), suave = 1 - (1 - p) ** 3;
            const efecto = c('efecto').value;
            let dy = 0, giro = 0, escala = 1;
            if (efecto === 'caer') dy = -(1 - suave) * 600;
            if (efecto === 'girar') { giro = (1 - suave) * 360; escala = suave; }
            if (efecto === 'latir') escala = 1 + Math.sin(p * Math.PI * 3) * .18 * (1 - p);
            const [w, h] = medidas(capa);
            ctx.save();
            ctx.globalAlpha = p;
            ctx.translate(capa.x, capa.y + dy);
            ctx.rotate((capa.giro + giro) * Math.PI / 180);
            ctx.scale(capa.escala * escala, capa.escala * escala);
            if (capa.img) ctx.drawImage(capa.img, -w / 2, -h / 2, w, h);
            else {
                ctx.font = `700 110px "${capa.letra}", serif`;
                ctx.fillStyle = capa.color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                ctx.fillText(capa.texto, 0, 0);
            }
            if (marco && capa === actual) { ctx.strokeStyle = '#39ff14'; ctx.lineWidth = 4 / capa.escala; ctx.strokeRect(-w / 2, -h / 2, w, h); }
            ctx.restore();
        });
    }

    function agregarCapa(datos) {
        if (capas.length >= 20) return aviso('Máximo 20 elementos', 'warning');
        actual = { x: 500, y: 480, escala: 1, giro: 0, color: c('color').value, letra: c('letra').value, ...datos };
        capas.push(actual);
        c('escala').value = 1; c('giro').value = 0;
        pintar();
    }

    const animar = (duracion = 2500) => new Promise(listo => {
        if (!capas.length) return listo(aviso('Añade un elemento primero', 'warning'));
        animando = true;
        const inicio = performance.now();
        const paso = ahora => {
            const t = Math.min(1, (ahora - inicio) / duracion);
            pintar(t, false);
            if (t < 1) return requestAnimationFrame(paso);
            animando = false; pintar(); listo();
        };
        requestAnimationFrame(paso);
    });

    const imagenPNG = () => new Promise(listo => { pintar(1, false); lienzo.toBlob(b => { pintar(); listo(b); }, 'image/png'); });

    function descargar(blob, nombre) {
        const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: nombre });
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }

    async function video() {
        const tipo = ['video/mp4', 'video/webm'].find(t => window.MediaRecorder?.isTypeSupported(t));
        if (!tipo || !lienzo.captureStream) return aviso('Este navegador no puede guardar video', 'warning');
        if (!capas.length) return aviso('Añade un elemento primero', 'warning');
        const grabadora = new MediaRecorder(lienzo.captureStream(30), { mimeType: tipo });
        const partes = [];
        grabadora.ondataavailable = e => partes.push(e.data);
        const fin = new Promise(listo => grabadora.onstop = listo);
        pintar(0, false);
        grabadora.start();
        await animar(3000);
        pintar(1, false);
        await new Promise(listo => setTimeout(listo, 600));
        grabadora.stop();
        await fin;
        pintar();
        descargar(new Blob(partes, { type: tipo }), 'shield-sheep-animatic.' + tipo.split('/')[1]);
    }

    const punto = e => { const r = lienzo.getBoundingClientRect(); return [(e.clientX - r.left) * LADO / r.width, (e.clientY - r.top) * LADO / r.height]; };
    lienzo.addEventListener('pointerdown', e => {
        const [x, y] = punto(e);
        actual = [...capas].reverse().find(capa => {
            const [w, h] = medidas(capa);
            return Math.hypot(x - capa.x, y - capa.y) < Math.max(w, h) * capa.escala / 2 + 20;
        }) || null;
        if (actual) {
            arrastre = [x - actual.x, y - actual.y];
            lienzo.setPointerCapture(e.pointerId);
            c('escala').value = actual.escala; c('giro').value = actual.giro;
            if (!actual.img) c('color').value = actual.color;
        }
        pintar();
    });
    lienzo.addEventListener('pointermove', e => {
        if (!arrastre || !actual || animando) return;
        const [x, y] = punto(e);
        actual.x = x - arrastre[0]; actual.y = y - arrastre[1];
        pintar();
    });
    ['pointerup', 'pointercancel'].forEach(t => lienzo.addEventListener(t, () => arrastre = null));

    raiz.addEventListener('input', e => {
        const n = e.target.dataset.c;
        if (actual && (n === 'escala' || n === 'giro')) actual[n] = +e.target.value;
        if (actual && !actual.img && (n === 'color' || n === 'letra')) actual[n] = e.target.value;
        pintar();
    });
    c('imagen').addEventListener('change', async e => {
        const archivo = e.target.files[0];
        if (!archivo) return;
        try { agregarCapa({ img: await createImageBitmap(archivo) }); }
        catch { aviso('No se pudo abrir esa imagen', 'error'); }
        e.target.value = '';
    });
    raiz.addEventListener('click', async e => {
        const b = e.target.closest('button');
        if (!b || animando) return;
        if (b.dataset.simbolo) return agregarCapa({ texto: b.dataset.simbolo });
        if (b.dataset.extra) {
            if (!capas.length) return aviso('Añade un elemento primero', 'warning');
            b.disabled = true;
            try { await acciones[+b.dataset.extra].hacer(await imagenPNG()); }
            catch (err) { aviso(err.message, 'error'); }
            b.disabled = false;
            return;
        }
        const a = b.dataset.a;
        if (a === 'texto' && c('texto').value.trim()) agregarCapa({ texto: c('texto').value.trim() });
        if (a === 'quitar') { capas = capas.filter(x => x !== actual); actual = null; pintar(); }
        if (a === 'subir' && actual) { capas = [...capas.filter(x => x !== actual), actual]; pintar(); }
        if (a === 'ver') animar();
        if (a === 'video') video();
        if (a === 'png') {
            if (!capas.length) return aviso('Añade un elemento primero', 'warning');
            descargar(await imagenPNG(), 'shield-sheep-diseno.png');
        }
    });
    pintar();
}
