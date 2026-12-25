// ==================== IMÁGENES ====================
function previewImage(e) {
    const file   = e.target.files[0];
    const info   = document.getElementById('imageSizeInfo');
    const preview = document.getElementById('imagePreview');

    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
        showToast('❌ La imagen no debe superar 2MB', 'error');
        e.target.value = '';
        info.textContent = '';
        return;
    }

    info.textContent = `Tamaño: ${(file.size / 1024).toFixed(1)} KB`;

    const reader = new FileReader();
    reader.onload = ev => {
        preview.src = ev.target.result;
        preview.style.display = 'block';
    };
    reader.readAsDataURL(file);
}

function handleImageUpload(e) {
    e.preventDefault();
    const productId  = document.getElementById('imageProductSelect').value;
    const preview    = document.getElementById('imagePreview');

    if (!productId) {
        showToast('⚠️ Selecciona un producto', 'warning');
        return;
    }

    if (!preview.src || !preview.src.startsWith('data:')) {
        showToast('⚠️ Selecciona una imagen válida', 'warning');
        return;
    }

    const p = productos.find(x => x.id == productId);
    if (!p) return;

    p.image = preview.src;
    saveProductos();
    renderProducts();
    showToast('✅ Imagen actualizada', 'success');
    resetImageForm();
}

function resetImageForm() {
    document.getElementById('imageInput').value         = '';
    document.getElementById('imagePreview').src         = '';
    document.getElementById('imagePreview').style.display = 'none';
    document.getElementById('imageProductSelect').value = '';
    document.getElementById('imageSizeInfo').textContent = '';
}

function renderImageProductSelect() {
    const select = document.getElementById('imageProductSelect');
    select.innerHTML = '<option value="">-- Elige un producto --</option>' +
        productos.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
}
