// La imagen se queda en el dispositivo; al enviar se comparte o se descarga para adjuntarla.
async function enviarDiseno(blob, resumen) {
    const archivo = new File([blob], 'mi-diseno.png', { type: 'image/png' });
    if (navigator.canShare?.({ files: [archivo] })) {
        return navigator.share({ files: [archivo], text: `Hola Shield Sheep, este es mi diseño (${resumen}). Quiero cotizarlo.` }).catch(() => {});
    }
    descargar(blob, 'mi-diseno.png');
    whatsapp(`Hola Shield Sheep, quiero cotizar mi diseño (${resumen}). Adjunto la imagen mi-diseno.png.`);
}
crearEditor($('#editor'), [{ texto: 'Enviar por WhatsApp', hacer: enviarDiseno }]);
