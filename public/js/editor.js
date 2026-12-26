// Editor de diseño: capas (letras, símbolos, formas, ondas, imágenes) sobre una prenda que se mueve.
const LADO = 1000;
const SILUETAS = {
    camiseta: 'M340 130 L425 105 Q500 175 575 105 L660 130 L870 255 L800 415 L700 370 L705 900 Q500 925 295 900 L300 370 L200 415 L130 255 Z',
    camisa: 'M340 125 L435 95 L500 165 L565 95 L660 125 L815 210 L880 700 L785 720 L705 400 L712 905 Q500 930 288 905 L295 400 L215 720 L120 700 L185 210 Z',
    sudadera: 'M345 175 Q355 40 500 40 Q645 40 655 175 L815 255 L900 770 L790 795 L710 440 L715 885 L680 930 L320 930 L285 885 L290 440 L210 795 L100 770 L185 255 Z',
    gorra: 'M190 610 Q200 270 500 270 Q800 270 810 610 Q965 635 945 720 Q700 665 500 690 Q300 665 190 610 Z',
    bolso: 'M250 360 L380 360 Q380 190 500 190 Q620 190 620 360 L750 360 L790 900 L210 900 Z M420 360 L580 360 Q580 235 500 235 Q420 235 420 360 Z',
};
const DETALLES = {
    camiseta: 'M425 105 Q500 175 575 105 M300 370 L340 260 M700 370 L660 260',
    camisa: 'M435 95 L465 205 L500 165 L535 205 L565 95 M500 165 L500 915',
    sudadera: 'M405 170 Q500 290 595 170 M360 690 L640 690 L680 800 L320 800 Z M460 265 L450 380 M540 265 L550 380',
    gorra: 'M190 610 Q500 560 810 610 M500 270 L500 582',
    bolso: '',
};
const COLORES = ['#000000','#1a1a1a','#444444','#808080','#bfbfbf','#ffffff','#f5ecd7','#d4af37','#7a5c1e','#3b0a12','#7b1120','#c1121f','#ff4d4d','#ff7a00','#ffb703','#ffe600','#39ff14','#2e8b57','#0b3d2e','#00c2a8','#00e5ff','#4cc9f0','#1e6bff','#1c3a6e','#0a1033','#3a0ca3','#7209b7','#9d4edd','#c77dff','#ff2d95','#ff9ecb','#8d5a3b'];
const DEGRADADOS = [['Azul a morado','#1e6bff','#9d4edd'],['Fuego','#ffe600','#c1121f'],['Oro','#fff1b8','#b8860b'],['Océano','#00e5ff','#1c3a6e'],['Aurora','#39ff14','#00e5ff'],['Atardecer','#ff7a00','#ff2d95'],['Plata','#ffffff','#808080'],['Noche','#7209b7','#0a1033']];
const SIMBOLOS = {
    'Alefato': [...'אבגדהוזחטיכךלמםנןסעפףצץקרשת'],
    'Judaica y fe': ['✡','🕎','📜','🕯','✝','☧','🕊','👑','🛡','🦁','🐑','🌿','🔥','⚓','∞','☀','☾','✋'],
    'Música': ['♩','♪','♫','♬','𝄞','𝄢','♭','♯','🎵','🎶','🎺','🥁'],
    'Adornos': ['★','✦','✧','✺','❖','♥','⚡','☁','❄','✿','➤','▲','●','■','◆','◯'],
    'Palabras': ['שלום','חי','אמונה','תקוה','אהבה','מגן','ישראל','שמע'],
};
const FORMAS = { circulo: 'Círculo', anillo: 'Anillo', estrella: 'Estrella', david: 'Magen David', escudo: 'Escudo', rayos: 'Rayos', linea: 'Línea' };
const ONDAS = { sonido: 'Ondas de sonido', vibracion: 'Vibración', ecualizador: 'Ecualizador', arcos: 'Ecos en arco', pentagrama: 'Pentagrama' };
const LETRAS = ['Frank Ruhl Libre','Suez One','Secular One','Noto Serif Hebrew','Cinzel','EB Garamond','Montserrat','Bebas Neue','Pacifico','Permanent Marker'];
const MATERIALES = { algodon: 'Algodón', terry: 'French terry', poliester: 'Poliéster', lino: 'Lino', denim: 'Denim', saten: 'Satín' };

function crearEditor(raiz, acciones = []) {
    const opciones = o => Object.entries(o).map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
    const muestras = campo => `<div class="muestras">${COLORES.map(x => `<button type="button" class="muestra" data-campo="${campo}" data-valor="${x}" style="background:${x}" aria-label="${x}"></button>`).join('')}<input type="color" data-c="${campo}" aria-label="Otro color"></div>`;
    const rango = (c, t, min, max, paso, valor) => `<label>${t}<input type="range" data-c="${c}" min="${min}" max="${max}" step="${paso}" value="${valor}"></label>`;
    const boton = (a, t) => `<button type="button" class="boton" data-a="${a}">${t}</button>`;
    const paneles = {
        Prenda: `<label>Prenda<select data-g="prenda">${opciones({ camiseta: 'Camiseta', camisa: 'Camisa', sudadera: 'Sudadera', gorra: 'Gorra', bolso: 'Bolso', nada: 'Sin prenda (logo)' })}</select></label>
            <label>Material<select data-g="material">${opciones(MATERIALES)}</select></label><span>Color de la prenda</span>${muestras('tela')}`,
        Añadir: `<div class="fila"><label class="boton">📷 Subir imagen<input type="file" accept="image/*" data-c="imagen" hidden></label>${boton('plantilla', '✨ Ejemplo: Shin vibrante')}</div>
            <div class="fila"><input data-c="nuevoTexto" maxlength="40" placeholder="Escribe un texto">${boton('texto', 'Añadir texto')}</div>
            <span>Ondas y vibraciones</span><div class="fila">${Object.entries(ONDAS).map(([v, t]) => `<button type="button" class="boton" data-onda="${v}">${t}</button>`).join('')}</div>
            <span>Formas</span><div class="fila">${Object.entries(FORMAS).map(([v, t]) => `<button type="button" class="boton" data-forma="${v}">${t}</button>`).join('')}</div>
            ${Object.entries(SIMBOLOS).map(([g, l]) => `<span>${g}</span><div class="fila">${l.map(s => `<button type="button" class="boton simbolo" data-simbolo="${s}">${s}</button>`).join('')}</div>`).join('')}`,
        Color: `<label>Relleno<select data-c="relleno">${opciones({ solido: 'Un color', lineal: 'Degradado', radial: 'Degradado circular', nada: 'Sin relleno (solo borde)' })}</select></label>
            <div class="fila">${DEGRADADOS.map(([n, a, b]) => `<button type="button" class="boton" data-degradado="${a},${b}" style="background:linear-gradient(135deg,${a},${b})">${n}</button>`).join('')}</div>
            <span>Color 1</span>${muestras('color1')}<span>Color 2 (degradado)</span>${muestras('color2')}${rango('angulo', 'Dirección del degradado', 0, 360, 5, 90)}`,
        Efectos: `${rango('borde', 'Grosor del borde', 0, 30, 1, 0)}<span>Color del borde</span>${muestras('colorBorde')}
            ${rango('brillo', 'Resplandor', 0, 80, 2, 0)}<span>Color del resplandor</span>${muestras('colorBrillo')}
            ${rango('sombra', 'Sombra', 0, 40, 2, 0)}${rango('eco', 'Eco (copias)', 0, 6, 1, 0)}${rango('opacidad', 'Opacidad', 0.1, 1, 0.05, 1)}<label>Tipo de letra<select data-c="letra">${LETRAS.map(l => `<option>${l}</option>`).join('')}</select></label>`,
        Ajustar: `${rango('escala', 'Tamaño', 0.1, 5, 0.05, 1)}${rango('ancho', 'Estirar a lo ancho', 0.3, 3, 0.05, 1)}${rango('giro', 'Inclinación', -180, 180, 1, 0)}
            ${rango('amplitud', 'Altura de la onda', 2, 140, 2, 40)}${rango('frecuencia', 'Cantidad de ondas', 1, 14, 0.5, 4)}${rango('lineas', 'Número de líneas', 1, 12, 1, 5)}${rango('grosor', 'Grosor de líneas', 1, 20, 1, 4)}
            <div class="fila">${boton('centrar', 'Centrar')}${boton('espejo', 'Espejo')}${boton('duplicar', 'Duplicar')}${boton('subir', 'Subir capa')}${boton('bajar', 'Bajar capa')}${boton('quitar', 'Borrar')}</div><span>Capas</span><div class="capas"></div>`,
        Animar: `<label>Efecto de entrada<select data-g="entrada">${opciones({ aparecer: 'Aparecer', caer: 'Caer', girar: 'Girar', crecer: 'Crecer' })}</select></label>
            <label>Vida del diseño<select data-g="vida">${opciones({ vibrar: 'Ondas en movimiento', latir: 'Latir', temblar: 'Temblar', quieto: 'Quieto' })}</select></label>
            <label>Movimiento de la prenda<select data-g="movimiento">${opciones({ quieta: 'Quieta', brisa: 'Brisa', caminar: 'Al caminar', giro: 'Giro de vitrina' })}</select></label>
            <div class="fila">${boton('ver', '▶ Reproducir / parar')}${boton('video', 'Guardar video')}</div>`,
    };
    raiz.innerHTML = `<div class="editor">
        <div class="editor-vista"><canvas width="${LADO}" height="${LADO}" aria-label="Lienzo de diseño"></canvas>
            <div class="fila">${boton('deshacer', '↶ Deshacer')}${boton('rehacer', '↷ Rehacer')}${boton('nuevo', 'Limpiar')}</div></div>
        <div class="editor-panel">
            <nav class="pestanas">${Object.keys(paneles).map((n, i) => `<button type="button" data-pestana="${i}" ${i ? '' : 'aria-current="true"'}>${n}</button>`).join('')}</nav>
            ${Object.values(paneles).map((h, i) => `<div class="hoja" ${i ? 'hidden' : ''}>${h}</div>`).join('')}
            <div class="fila guardar"><button type="button" class="boton destacado" data-a="png">Guardar imagen</button><button type="button" class="boton" data-a="solo">Solo el diseño (para imprimir)</button>
                ${acciones.map((a, i) => `<button type="button" class="boton destacado" data-extra="${i}">${a.texto}</button>`).join('')}</div>
        </div></div>`;

    const lienzo = $('canvas', raiz), ctx = lienzo.getContext('2d');
    const escena = Object.assign(document.createElement('canvas'), { width: LADO, height: LADO });
    const g = escena.getContext('2d');
    const c = n => $(`[data-c="${n}"]`, raiz);
    const imagenes = new Map();
    const inicial = () => ({ prenda: 'camiseta', material: 'algodon', tela: '#111111', entrada: 'aparecer', vida: 'vibrar', movimiento: 'quieta', capas: [] });
    let nitidez = 1; // escala de exportación: las sombras no siguen la transformación del lienzo
    let e = inicial(), sel = null, pasado = [], futuro = [], reproduciendo = false, cuadro = 0, inicio = 0;
    try { const g0 = JSON.parse(localStorage.getItem('ss_editor')); if (g0?.capas) e = { ...e, ...g0, capas: g0.capas.filter(x => x.tipo !== 'imagen') }; } catch {}

    const nueva = datos => ({ id: Date.now() + Math.random(), x: 500, y: 450, escala: 1, ancho: 1, giro: 0, espejo: 1, relleno: 'solido', color1: '#d4af37', color2: '#9d4edd', angulo: 90,
        borde: 0, colorBorde: '#ffffff', brillo: 0, colorBrillo: '#ffffff', sombra: 0, eco: 0, opacidad: 1, letra: 'Frank Ruhl Libre', amplitud: 40, frecuencia: 4, lineas: 5, grosor: 4, ...datos });
    const actual = () => e.capas.find(x => x.id === sel);

    function medidas(capa) {
        if (capa.tipo === 'imagen') { const img = imagenes.get(capa.id), k = 350 / Math.max(img.width, img.height); return [img.width * k, img.height * k]; }
        if (capa.tipo === 'texto') { g.font = `700 160px "${capa.letra}", serif`; return [g.measureText(capa.texto).width + 10, 190]; }
        if (capa.tipo === 'onda') return [440, capa.forma === 'arcos' ? 440 : capa.amplitud * 2 + capa.lineas * (capa.grosor + 12)];
        return capa.forma === 'linea' ? [360, 40] : [300, 300];
    }

    function relleno(ctx2, capa, w, h) {
        if (capa.relleno === 'solido') return capa.color1;
        const a = capa.angulo * Math.PI / 180, r = Math.max(w, h) / 2;
        const d = capa.relleno === 'radial' ? ctx2.createRadialGradient(0, 0, 0, 0, 0, r) : ctx2.createLinearGradient(-Math.cos(a) * r, -Math.sin(a) * r, Math.cos(a) * r, Math.sin(a) * r);
        d.addColorStop(0, capa.color1); d.addColorStop(1, capa.color2);
        return d;
    }

    function trazoForma(capa) {
        const p = new Path2D();
        const poligono = (puntas, r1, r2, giro = -Math.PI / 2) => {
            for (let i = 0; i < puntas * 2; i++) {
                const r = i % 2 ? r2 : r1, a = giro + i * Math.PI / puntas;
                p[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
            }
            p.closePath();
        };
        if (capa.forma === 'circulo') p.arc(0, 0, 150, 0, Math.PI * 2);
        if (capa.forma === 'anillo') { p.arc(0, 0, 150, 0, Math.PI * 2); p.moveTo(122, 0); p.arc(0, 0, 122, 0, Math.PI * 2, true); }
        if (capa.forma === 'estrella') poligono(5, 150, 62);
        if (capa.forma === 'david') for (const giro of [-Math.PI / 2, Math.PI / 2]) for (let i = 0; i <= 3; i++) p[i ? 'lineTo' : 'moveTo'](Math.cos(giro + i * 2.0944) * 150, Math.sin(giro + i * 2.0944) * 150);
        if (capa.forma === 'escudo') { p.moveTo(-130, -140); p.lineTo(130, -140); p.lineTo(130, 10); p.quadraticCurveTo(110, 110, 0, 155); p.quadraticCurveTo(-110, 110, -130, 10); p.closePath(); }
        if (capa.forma === 'rayos') poligono(18, 150, 45);
        if (capa.forma === 'linea') p.roundRect ? p.roundRect(-180, -6, 360, 12, 6) : p.rect(-180, -6, 360, 12);
        return p;
    }

    function trazoOnda(capa, fase) {
        const p = new Path2D(), { amplitud: A, frecuencia: F, lineas: N, grosor } = capa, sep = grosor + 12;
        if (capa.forma === 'arcos') {
            for (let i = 0; i < N; i++) {
                const r = 60 + i * (160 / N) + (fase * 6) % (160 / N);
                for (const lado of [0, Math.PI]) { p.moveTo(Math.cos(lado - .8) * r, Math.sin(lado - .8) * r); p.arc(0, 0, r, lado - .8, lado + .8); }
            }
        } else if (capa.forma === 'ecualizador') {
            const barras = N * 5;
            for (let i = 0; i < barras; i++) {
                const x = -220 + i * 440 / (barras - 1), alto = 8 + Math.abs(Math.sin(i * F * .37 + fase) * Math.cos(i * .53 - fase * .7)) * A * 1.6;
                p.moveTo(x, -alto); p.lineTo(x, alto);
            }
        } else for (let l = 0; l < N; l++) {
            const base = (l - (N - 1) / 2) * sep;
            for (let i = 0; i <= 110; i++) {
                const u = i / 110, x = -220 + u * 440, envolvente = Math.sin(u * Math.PI);
                let y = base;
                if (capa.forma === 'sonido') y += Math.sin(u * F * Math.PI * 2 + fase + l * .7) * A * envolvente;
                if (capa.forma === 'vibracion') y += Math.sin(u * F * 9 + fase * 2 + l) * Math.sin(u * F * 2.3 - fase) * A * envolvente ** 2;
                if (capa.forma === 'pentagrama') y += Math.sin(u * F * Math.PI + fase) * A * .6;
                p[i ? 'lineTo' : 'moveTo'](x, y);
            }
        }
        return p;
    }

    // Dibuja una capa en coordenadas propias
    function contenido(k, capa, fase) {
        const [w, h] = medidas(capa);
        const color = relleno(k, capa, w, h);
        k.lineJoin = k.lineCap = 'round';
        if (capa.tipo === 'imagen') return k.drawImage(imagenes.get(capa.id), -w / 2, -h / 2, w, h);
        if (capa.tipo === 'onda') {
            const trazo = trazoOnda(capa, fase);
            if (capa.borde) { k.strokeStyle = capa.colorBorde; k.lineWidth = capa.grosor + capa.borde; k.stroke(trazo); }
            k.strokeStyle = color; k.lineWidth = capa.grosor; k.stroke(trazo);
            if (capa.forma === 'pentagrama') {
                k.fillStyle = color; k.font = '54px serif'; k.textAlign = 'center';
                ['♪', '♫', '♬', '♩'].forEach((n, i) => k.fillText(n, -150 + i * 100, Math.sin(i * 1.7 + fase) * capa.amplitud));
            }
            return;
        }
        const texto = capa.tipo === 'texto';
        const forma = texto ? null : trazoForma(capa);
        if (texto) { k.font = `700 160px "${capa.letra}", serif`; k.textAlign = 'center'; k.textBaseline = 'middle'; }
        if (capa.borde || capa.relleno === 'nada') {
            k.strokeStyle = capa.relleno === 'nada' ? (capa.borde ? capa.colorBorde : capa.color1) : capa.colorBorde;
            k.lineWidth = (capa.borde || 4) * (capa.relleno === 'nada' ? 1 : 2);
            texto ? k.strokeText(capa.texto, 0, 0) : k.stroke(forma);
        }
        if (capa.relleno !== 'nada') { k.fillStyle = color; texto ? k.fillText(capa.texto, 0, 0) : k.fill(forma, 'nonzero'); }
    }

    function pintarCapa(k, capa, i, t, fase) {
        const p = Math.min(1, Math.max(0, t * (e.capas.length + 1) - i)), s = 1 - (1 - p) ** 3;
        let dx = 0, dy = 0, giro = 0, escala = 1;
        if (e.entrada === 'caer') dy = -(1 - s) * 500;
        if (e.entrada === 'girar') { giro = (1 - s) * 360; escala = s; }
        if (e.entrada === 'crecer') escala = s;
        if (reproduciendo && capa.tipo !== 'onda') {
            if (e.vida === 'latir') escala *= 1 + Math.max(0, Math.sin(fase * 1.6)) * .08;
            if (e.vida === 'temblar') { dx = Math.sin(fase * 9 + i) * 4; dy += Math.cos(fase * 11 + i) * 3; }
        }
        k.save();
        k.translate(capa.x + dx, capa.y + dy);
        k.rotate((capa.giro + giro) * Math.PI / 180);
        k.scale(capa.escala * capa.ancho * capa.espejo * escala, capa.escala * escala);
        const faseOnda = e.vida === 'vibrar' ? fase * 3 : 0;
        for (let n = capa.eco; n >= 0; n--) {
            k.save();
            k.translate(0, n * 16);
            k.globalAlpha = p * capa.opacidad * (n ? .5 / n : 1);
            if (!n && capa.brillo) { k.shadowColor = capa.colorBrillo; k.shadowBlur = capa.brillo * nitidez; contenido(k, capa, faseOnda); }
            if (!n && capa.sombra) { k.shadowColor = 'rgba(0,0,0,.8)'; k.shadowBlur = capa.sombra * nitidez; k.shadowOffsetX = k.shadowOffsetY = capa.sombra * nitidez / 2; }
            contenido(k, capa, faseOnda);
            k.restore();
        }
        k.restore();
    }

    function textura(k) {
        const t = Object.assign(document.createElement('canvas'), { width: 12, height: 12 }), q = t.getContext('2d');
        q.fillStyle = q.strokeStyle = 'rgba(255,255,255,.09)'; q.lineWidth = 1;
        const linea = (a, b, x, y) => { q.beginPath(); q.moveTo(a, b); q.lineTo(x, y); q.stroke(); };
        if (e.material === 'algodon') [[1,2],[7,4],[4,9],[10,10]].forEach(([x, y]) => q.fillRect(x, y, 2, 2));
        if (e.material === 'terry') [[3,3],[9,9]].forEach(([x, y]) => { q.beginPath(); q.arc(x, y, 2.4, 0, 7); q.fill(); });
        if (e.material === 'lino') { linea(0, 3, 12, 3); linea(0, 9, 12, 9); linea(4, 0, 4, 12); }
        if (e.material === 'denim') { linea(0, 12, 12, 0); linea(-6, 6, 6, -6); linea(6, 18, 18, 6); }
        if (e.material === 'poliester') linea(0, 0, 0, 12);
        k.fillStyle = k.createPattern(t, 'repeat'); k.fillRect(0, 0, LADO, LADO);
    }

    function prenda(k) {
        if (e.prenda === 'nada') return;
        const forma = new Path2D(SILUETAS[e.prenda]);
        k.save();
        k.fillStyle = e.tela; k.fill(forma, 'evenodd');
        k.clip(forma, 'evenodd');
        textura(k);
        const luz = k.createLinearGradient(100, 0, 900, 0);
        const fuerte = e.material === 'saten' ? .35 : .12;
        [[0, 'rgba(0,0,0,.45)'], [.3, `rgba(255,255,255,${fuerte})`], [.55, 'rgba(0,0,0,.08)'], [.75, `rgba(255,255,255,${fuerte / 2})`], [1, 'rgba(0,0,0,.45)']].forEach(([p, col]) => luz.addColorStop(p, col));
        k.fillStyle = luz; k.fillRect(0, 0, LADO, LADO);
        k.restore();
        k.strokeStyle = 'rgba(212,175,55,.75)'; k.lineWidth = 3; k.stroke(forma);
        k.strokeStyle = 'rgba(160,160,160,.55)'; k.stroke(new Path2D(DETALLES[e.prenda]));
    }

    function pintar({ t = 1, fase = 0, marco = true, conPrenda = true } = {}) {
        g.clearRect(0, 0, LADO, LADO);
        if (conPrenda) prenda(g);
        e.capas.forEach((capa, i) => pintarCapa(g, capa, i, t, fase));
        ctx.clearRect(0, 0, LADO, LADO);
        const mov = reproduciendo && conPrenda ? e.movimiento : 'quieta';
        if (mov === 'brisa' || mov === 'caminar') {
            const paso = 10;
            const rebote = mov === 'caminar' ? Math.abs(Math.sin(fase * 3)) * -14 : 0;
            for (let y = 0; y < LADO; y += paso) {
                const fuerza = (y / LADO) ** 2 * (mov === 'brisa' ? 26 : 16);
                ctx.drawImage(escena, 0, y, LADO, paso, Math.sin(fase * (mov === 'brisa' ? 2 : 3) + y / 110) * fuerza, y + rebote, LADO, paso + 1);
            }
        } else if (mov === 'giro') {
            const s = Math.cos(Math.sin(fase * .9) * 1.1);
            ctx.drawImage(escena, LADO / 2 * (1 - s), 0, LADO * s, LADO);
        } else ctx.drawImage(escena, 0, 0);
        const capa = marco && !reproduciendo && actual();
        if (capa) {
            const [w, h] = medidas(capa);
            ctx.save(); ctx.translate(capa.x, capa.y); ctx.rotate(capa.giro * Math.PI / 180);
            ctx.strokeStyle = '#39ff14'; ctx.lineWidth = 3; ctx.setLineDash([12, 8]);
            ctx.strokeRect(-w * capa.escala * capa.ancho / 2, -h * capa.escala / 2, w * capa.escala * capa.ancho, h * capa.escala);
            ctx.restore();
        }
    }

    function reproducir(si) {
        reproduciendo = si;
        cancelAnimationFrame(cuadro);
        if (!si) return pintar();
        inicio = performance.now();
        const paso = ahora => {
            if (!lienzo.isConnected) return;
            const seg = (ahora - inicio) / 1000;
            pintar({ t: Math.min(1, seg / 2), fase: seg });
            cuadro = requestAnimationFrame(paso);
        };
        cuadro = requestAnimationFrame(paso);
    }

    function panel() {
        const capa = actual();
        $$('[data-g]', raiz).forEach(x => x.value = e[x.dataset.g]);
        c('tela').value = e.tela;
        if (capa) Object.entries(capa).forEach(([k, v]) => { const x = c(k); if (x) x.value = v; });
        $('.capas', raiz).innerHTML = e.capas.map(x => `<button type="button" class="boton ${x.id === sel ? 'destacado' : ''}" data-capa="${x.id}">${esc(x.tipo === 'texto' ? x.texto : x.tipo === 'imagen' ? 'Imagen' : (ONDAS[x.forma] || FORMAS[x.forma]))}</button>`).reverse().join('') || '<em>Sin capas</em>';
    }
    const guardar = () => { try { localStorage.setItem('ss_editor', JSON.stringify(e)); } catch {} };
    let ultimo = JSON.stringify(e);
    function registrar() {
        const ahora = JSON.stringify(e);
        if (ahora === ultimo) return;
        pasado.push(ultimo); if (pasado.length > 40) pasado.shift();
        futuro = []; ultimo = ahora; guardar();
    }
    function cambiado() { registrar(); panel(); pintar(); }
    function viajar(desde, hacia) {
        if (!desde.length) return;
        hacia.push(ultimo); ultimo = desde.pop(); e = JSON.parse(ultimo);
        guardar(); panel(); pintar();
    }

    function agregar(datos) {
        if (e.capas.length >= 30) return aviso('Máximo 30 capas', 'warning');
        const capa = nueva(datos);
        e.capas.push(capa); sel = capa.id;
        return capa;
    }

    function plantillaShin() {
        e = { ...inicial(), tela: '#000000', movimiento: 'brisa', capas: [] };
        const blanco = { color1: '#ffffff', brillo: 14 };
        agregar({ tipo: 'onda', forma: 'arcos', y: 430, lineas: 4, grosor: 3, ...blanco, opacidad: .6 });
        agregar({ tipo: 'onda', forma: 'sonido', y: 575, giro: -9, escala: 1, amplitud: 34, frecuencia: 3, lineas: 5, grosor: 3, ...blanco });
        agregar({ tipo: 'texto', texto: 'ש', y: 430, escala: 1.7, giro: -9, relleno: 'lineal', color1: '#1e6bff', color2: '#9d4edd', brillo: 30, colorBrillo: '#7b5cff', borde: 2, colorBorde: '#ffffff' });
        agregar({ tipo: 'onda', forma: 'vibracion', y: 590, giro: -9, amplitud: 50, frecuencia: 5, lineas: 2, grosor: 2, ...blanco });
    }

    const png = (conPrenda, lado = LADO) => new Promise(listo => {
        reproducir(false);
        const salida = Object.assign(document.createElement('canvas'), { width: lado, height: lado });
        const k = salida.getContext('2d');
        nitidez = lado / LADO;
        k.scale(nitidez, nitidez);
        if (conPrenda) prenda(k);
        e.capas.forEach((capa, i) => pintarCapa(k, capa, i, 1, 0));
        nitidez = 1;
        salida.toBlob(listo, 'image/png');
    });

    async function video() {
        const tipo = ['video/mp4', 'video/webm'].find(t => window.MediaRecorder?.isTypeSupported(t));
        if (!tipo || !lienzo.captureStream) return aviso('Este navegador no puede guardar video', 'warning');
        const grabadora = new MediaRecorder(lienzo.captureStream(30), { mimeType: tipo, videoBitsPerSecond: 5_000_000 });
        const partes = [];
        grabadora.ondataavailable = ev => partes.push(ev.data);
        const fin = new Promise(listo => grabadora.onstop = listo);
        aviso('Grabando 5 segundos…');
        reproducir(true);
        grabadora.start();
        await new Promise(listo => setTimeout(listo, 5000));
        grabadora.stop(); await fin; reproducir(false);
        descargar(new Blob(partes, { type: tipo }), 'shield-sheep-animacion.' + tipo.split('/')[1]);
    }

    const resumen = () => e.prenda === 'nada' ? 'Logo' : `${e.prenda}, ${MATERIALES[e.material]}, color ${e.tela}`;

    // Un dedo mueve; dos dedos cambian tamaño e inclinación
    const dedos = new Map();
    let gesto = null;
    const punto = ev => { const r = lienzo.getBoundingClientRect(); return [(ev.clientX - r.left) * LADO / r.width, (ev.clientY - r.top) * LADO / r.height]; };
    const toca = (capa, x, y) => {
        const a = -capa.giro * Math.PI / 180, dx = x - capa.x, dy = y - capa.y, [w, h] = medidas(capa);
        return Math.abs(dx * Math.cos(a) - dy * Math.sin(a)) < w * capa.escala * capa.ancho / 2 + 15 && Math.abs(dx * Math.sin(a) + dy * Math.cos(a)) < h * capa.escala / 2 + 15;
    };
    function iniciarGesto() {
        const capa = actual(), p = [...dedos.values()];
        if (!capa || !p.length) return gesto = null;
        gesto = p.length > 1
            ? { d: Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]), a: Math.atan2(p[1][1] - p[0][1], p[1][0] - p[0][0]), escala: capa.escala, giro: capa.giro }
            : { dx: p[0][0] - capa.x, dy: p[0][1] - capa.y };
    }
    lienzo.addEventListener('pointerdown', ev => {
        reproducir(false);
        dedos.set(ev.pointerId, punto(ev));
        lienzo.setPointerCapture(ev.pointerId);
        if (dedos.size === 1) { const [x, y] = punto(ev); sel = [...e.capas].reverse().find(capa => toca(capa, x, y))?.id ?? null; panel(); pintar(); }
        iniciarGesto();
    });
    lienzo.addEventListener('pointermove', ev => {
        if (!dedos.has(ev.pointerId)) return;
        dedos.set(ev.pointerId, punto(ev));
        const capa = actual(), p = [...dedos.values()];
        if (!capa || !gesto) return;
        if (p.length > 1 && gesto.d) {
            capa.escala = Math.min(5, Math.max(.1, gesto.escala * Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]) / gesto.d));
            capa.giro = Math.round(gesto.giro + (Math.atan2(p[1][1] - p[0][1], p[1][0] - p[0][0]) - gesto.a) * 180 / Math.PI);
        } else if (p.length === 1 && gesto.dx !== undefined) { capa.x = p[0][0] - gesto.dx; capa.y = p[0][1] - gesto.dy; }
        pintar();
    });
    ['pointerup', 'pointercancel'].forEach(t => lienzo.addEventListener(t, ev => { dedos.delete(ev.pointerId); iniciarGesto(); if (!dedos.size) { registrar(); panel(); } }));

    function aplicar(campo, valor) {
        if (campo === 'tela') e.tela = valor;
        else {
            const capa = actual();
            if (!capa) return aviso('Toca primero un elemento del diseño', 'warning');
            capa[campo] = valor;
            if (campo === 'color2' && capa.relleno === 'solido') capa.relleno = 'lineal';
        }
    }
    const numericos = ['angulo','borde','brillo','sombra','eco','opacidad','escala','ancho','giro','amplitud','frecuencia','lineas','grosor'];
    raiz.addEventListener('input', ev => {
        const x = ev.target, campo = x.dataset.c;
        if (x.dataset.g) e[x.dataset.g] = x.value;
        else if (campo && !['imagen', 'nuevoTexto'].includes(campo)) aplicar(campo, numericos.includes(campo) ? +x.value : x.value);
        else return;
        if (campo === 'letra') document.fonts.load(`700 40px "${x.value}"`, actual()?.texto).then(() => pintar());
        if (!reproduciendo) pintar();
    });
    raiz.addEventListener('change', () => { registrar(); panel(); });
    c('imagen').addEventListener('change', async ev => {
        const archivo = ev.target.files[0];
        if (!archivo) return;
        try {
            const img = await createImageBitmap(archivo);
            const capa = nueva({ tipo: 'imagen' });
            imagenes.set(capa.id, img); e.capas.push(capa); sel = capa.id; cambiado();
        } catch { aviso('No se pudo abrir esa imagen', 'error'); }
        ev.target.value = '';
    });
    raiz.addEventListener('click', async ev => {
        const b = ev.target.closest('button');
        if (!b) return;
        const d = b.dataset;
        if (d.pestana) {
            $$('.hoja', raiz).forEach((h, i) => h.hidden = i !== +d.pestana);
            return $$('[data-pestana]', raiz).forEach(x => x === b ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
        }
        if (d.extra) {
            b.disabled = true;
            try { await acciones[+d.extra].hacer(await png(true), resumen()); }
            catch (err) { aviso(err.message, 'error'); }
            b.disabled = false;
            return;
        }
        if (d.simbolo) { agregar({ tipo: 'texto', texto: d.simbolo, letra: c('letra').value }); document.fonts.load('700 40px "Frank Ruhl Libre"', d.simbolo).then(() => pintar()); }
        else if (d.forma) agregar({ tipo: 'forma', forma: d.forma });
        else if (d.onda) agregar({ tipo: 'onda', forma: d.onda, y: 560, color1: '#ffffff' });
        else if (d.capa) sel = +d.capa;
        else if (d.degradado) { const [a, z] = d.degradado.split(','); if (!actual()) return aviso('Toca primero un elemento del diseño', 'warning'); Object.assign(actual(), { relleno: 'lineal', color1: a, color2: z }); }
        else if (d.campo) aplicar(d.campo, d.valor);
        const capa = actual();
        const a = d.a;
        if (a === 'texto') { const t = c('nuevoTexto').value.trim(); if (t) agregar({ tipo: 'texto', texto: t, escala: .7, letra: c('letra').value }); }
        if (a === 'plantilla') { plantillaShin(); document.fonts.load('700 40px "Frank Ruhl Libre"', 'ש').then(() => pintar()); }
        if (a === 'deshacer') return viajar(pasado, futuro);
        if (a === 'rehacer') return viajar(futuro, pasado);
        if (a === 'nuevo' && confirm('¿Borrar todo el diseño?')) { e = inicial(); sel = null; }
        if (a === 'ver') return reproducir(!reproduciendo);
        if (a === 'video') return video();
        if (a === 'png') return descargar(await png(true, 1600), 'shield-sheep-diseno.png');
        if (a === 'solo') return descargar(await png(false, 3000), 'shield-sheep-impresion.png');
        if (capa) {
            if (a === 'centrar') capa.x = 500;
            if (a === 'espejo') capa.espejo *= -1;
            if (a === 'duplicar') { const copia = agregar({ ...capa, id: Date.now() + Math.random(), x: capa.x + 30, y: capa.y + 30 }); if (copia && imagenes.has(capa.id)) imagenes.set(copia.id, imagenes.get(capa.id)); }
            if (a === 'quitar') { e.capas = e.capas.filter(x => x !== capa); sel = null; }
            if (a === 'subir' || a === 'bajar') {
                const i = e.capas.indexOf(capa), j = i + (a === 'subir' ? 1 : -1);
                if (e.capas[j]) [e.capas[i], e.capas[j]] = [e.capas[j], e.capas[i]];
            }
        }
        cambiado();
    });
    panel(); pintar();
    document.fonts.ready.then(() => pintar());
}
