// Reduce la foto en el dispositivo y la guarda en Supabase; el repositorio no crece.
async function subirFoto(archivo) {
    const imagen = await createImageBitmap(archivo);
    const escala = Math.min(1, 1200 / Math.max(imagen.width, imagen.height));
    const lienzo = document.createElement('canvas');
    lienzo.width = Math.round(imagen.width * escala);
    lienzo.height = Math.round(imagen.height * escala);
    lienzo.getContext('2d').drawImage(imagen, 0, 0, lienzo.width, lienzo.height);
    const blob = await new Promise(listo => lienzo.toBlob(listo, 'image/jpeg', .85));
    return guardarEnCubo(blob, 'jpg');
}

async function guardarEnCubo(blob, extension) {
    const nombre = `${Date.now()}.${extension}`;
    const r = await fetch(`${SUPABASE_URL}/storage/v1/object/fotos/${nombre}`, {
        method: 'POST',
        headers: { apikey: SUPABASE_KEY, authorization: `Bearer ${sesion.access_token}`, 'content-type': blob.type },
        body: blob,
    });
    if (!r.ok) throw new Error('No se pudo subir la foto');
    return `${SUPABASE_URL}/storage/v1/object/public/fotos/${nombre}`;
}

$('#f-foto').addEventListener('change', async e => {
    const archivo = e.target.files[0];
    if (!archivo) return;
    const guardar = $('#formulario .btn-submit');
    guardar.disabled = true;
    try {
        $('#f-imagen').value = await subirFoto(archivo);
        aviso('Foto subida. Ahora guarda el producto.');
    } catch (err) { aviso(err.message, 'error'); }
    guardar.disabled = false;
});
