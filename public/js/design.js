const OPCIONES = {
    prenda: ['Camiseta', 'Sudadera', 'Chaqueta', 'Gorra'],
    talla: [...TALLAS, '3XL', 'Única'],
    simbolo: ['א Aleph','ב Bet','ג Gimel','ד Dalet','ה He','ו Vav','ז Zayin','ח Jet','ט Tet','י Yod','כ Kaf','ל Lamed','מ Mem','נ Nun','ס Samej','ע Ayin','פ Pe','צ Tzadi','ק Qof','ר Resh','ש Shin','ת Tav','✡ Magen David'],
    color: ['#1a1a1a Negro','#ffffff Blanco','#1c3a6e Azul','#c0392b Rojo','#7f8c8d Gris','#1a6b3c Verde','#d4af37 Dorado']
};

function iniciarDiseno() {
    const eleccion = {};
    let paso = 0;
    $$('#asistente [data-campo]').forEach(caja => {
        const campo = caja.dataset.campo;
        caja.innerHTML = OPCIONES[campo].map(o => {
            const [a, ...b] = o.split(' ');
            if (campo === 'simbolo') return `<button type="button" class="opcion" data-valor="${o}"><b>${a}</b>${b.join(' ')}</button>`;
            if (campo === 'color') return `<button type="button" class="opcion" data-valor="${b}"><i style="background:${a}"></i>${b}</button>`;
            return `<button type="button" class="opcion" data-valor="${o}">${o}</button>`;
        }).join('');
        caja.addEventListener('click', e => {
            const btn = e.target.closest('.opcion');
            if (!btn) return;
            $$('.opcion', caja).forEach(x => x.classList.remove('elegida'));
            btn.classList.add('elegida'); eleccion[campo] = btn.dataset.valor;
        });
    });
    const mostrar = () => {
        $$('#asistente .paso').forEach((el, i) => el.classList.toggle('activo', i === paso));
        $('#progreso').style.width = ((paso + 1) / 3 * 100) + '%';
        $('#atras').style.visibility = paso ? 'visible' : 'hidden';
        $('#siguiente').textContent = paso === 2 ? 'Enviar por WhatsApp' : 'Siguiente';
        $('#nombre').required = paso === 2;
    };
    $('#atras').onclick = () => { paso--; mostrar(); };
    $('#asistente').addEventListener('submit', e => {
        e.preventDefault();
        const faltan = [['prenda', 'talla'], ['simbolo', 'color'], []][paso].filter(c => !eleccion[c]);
        if (faltan.length) return aviso('Falta elegir: ' + faltan.join(', '), 'warning');
        if (paso < 2) { paso++; return mostrar(); }
        registrarPedido({ tipo: 'personalizado', cliente: $('#nombre').value.slice(0, 80), detalle: `${eleccion.prenda} ${eleccion.talla}, ${eleccion.simbolo}, ${eleccion.color}. ${$('#idea').value}`.slice(0, 2000) });
        whatsapp(`Pedido personalizado\nNombre: ${$('#nombre').value}\nPrenda: ${eleccion.prenda}\nTalla: ${eleccion.talla}\nSímbolo: ${eleccion.simbolo}\nColor: ${eleccion.color}\nIdea: ${$('#idea').value || 'Sin notas'}`);
    });
    mostrar();
}

// Editor libre: la imagen se queda en el dispositivo; al enviar se comparte o se descarga para adjuntarla.
async function enviarDiseno(blob) {
    const archivo = new File([blob], 'mi-diseno.png', { type: 'image/png' });
    if (navigator.canShare?.({ files: [archivo] })) {
        return navigator.share({ files: [archivo], text: 'Hola Shield Sheep, este es mi diseño. Quiero cotizarlo.' }).catch(() => {});
    }
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'mi-diseno.png' });
    document.body.appendChild(a); a.click(); a.remove();
    whatsapp('Hola Shield Sheep, quiero cotizar mi diseño. Adjunto la imagen mi-diseno.png.');
}
