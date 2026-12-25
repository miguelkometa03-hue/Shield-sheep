// ==================== RENDER PRODUCTOS ====================
function renderProducts(lista) {
    lista = lista || productos;
    const grid = document.getElementById('productsGrid');

    if (lista.length === 0) {
        grid.innerHTML = `<div class="empty-state">
            <i class="fas fa-inbox"></i>
            <p>No hay productos. ¡Crea uno!</p>
        </div>`;
        return;
    }

    grid.innerHTML = lista.map(p => `
        <div class="product-item">
            <img src="${p.image}" alt="${p.name}" class="product-img-admin"
                 onerror="this.onerror=null;this.src='https://via.placeholder.com/400x200/111/d4af37?text=Sin+Imagen'">
            <div class="product-details">
                <h3>${p.name}</h3>
                <div class="product-price-admin">$${p.price.toLocaleString('es-CO')}</div>
                <div class="product-meta">
                    <span>📦 Stock: <strong>${p.stock}</strong></span>
                    <span>🏷️ ${p.category}</span>
                </div>
                <div class="product-actions">
                    <button class="btn-edit" onclick="editProduct(${p.id})">
                        <i class="fas fa-edit"></i> Editar
                    </button>
                    <button class="btn-delete" onclick="confirmDelete(${p.id})">
                        <i class="fas fa-trash"></i> Borrar
                    </button>
                </div>
            </div>
        </div>`).join('');
}

// ✅ NUEVO: filtro de productos en admin
function filterAdminProducts() {
    const query    = document.getElementById('searchProducts').value.trim().toLowerCase();
    const category = document.getElementById('filterCategory').value;

    const filtered = productos.filter(p => {
        const matchQuery = !query ||
            p.name.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query);
        const matchCat = !category || p.category === category;
        return matchQuery && matchCat;
    });

    renderProducts(filtered);
}

// ==================== MODAL PRODUCTO ====================
function openProductModal() {
    document.getElementById('modalTitle').textContent     = 'Nuevo Producto';
    document.getElementById('productSaveBtn').textContent = 'Crear Producto';
    document.getElementById('editingProductId').value     = '';
    document.getElementById('productForm').reset();
    document.getElementById('productImagePreview').style.display = 'none';
    document.getElementById('imgRequired').style.display  = 'inline';
    document.getElementById('imgOptional').style.display  = 'none';
    document.getElementById('uploadText').textContent     = 'Selecciona una imagen (JPG, PNG — máx. 2MB)';
    document.getElementById('productModal').classList.add('active');
    setTimeout(() => document.getElementById('productName').focus(), 100);
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
    document.getElementById('productForm').reset();
    document.getElementById('productImagePreview').style.display = 'none';
}

function handleProductSubmit(e) {
    e.preventDefault();

    const editId      = document.getElementById('editingProductId').value;
    const name        = document.getElementById('productName').value.trim();
    const description = document.getElementById('productDescription').value.trim();
    const price       = parseInt(document.getElementById('productPrice').value);
    const stock       = parseInt(document.getElementById('productStock').value);
    const category    = document.getElementById('productCategory').value;
    const preview     = document.getElementById('productImagePreview');
    const imageSrc    = preview.style.display !== 'none' ? preview.src : '';

    if (!editId && !imageSrc) {
        showToast('⚠️ Debes subir una imagen para el producto', 'warning');
        return;
    }

    if (editId) {
        const idx = productos.findIndex(p => p.id == editId);
        if (idx !== -1) {
            productos[idx] = {
                ...productos[idx],
                name, description, price, stock, category,
                image: imageSrc || productos[idx].image
            };
            showToast('✅ Producto actualizado', 'success');
        }
    } else {
        const newId = productos.length > 0
            ? Math.max(...productos.map(p => p.id)) + 1
            : 1;
        productos.push({ id: newId, name, description, price, stock, category, image: imageSrc, rating: 5 });
        showToast('✅ Producto creado exitosamente', 'success');
    }

    saveProductos();
    renderProducts();
    renderPriceTable();
    renderImageProductSelect();
    updateDashboard();
    closeProductModal();
}

function editProduct(id) {
    const p = productos.find(x => x.id === id);
    if (!p) return;

    document.getElementById('modalTitle').textContent     = 'Editar Producto';
    document.getElementById('productSaveBtn').textContent = 'Guardar Cambios';
    document.getElementById('editingProductId').value     = id;
    document.getElementById('productName').value          = p.name;
    document.getElementById('productDescription').value   = p.description;
    document.getElementById('productPrice').value         = p.price;
    document.getElementById('productStock').value         = p.stock;
    document.getElementById('productCategory').value      = p.category;
    document.getElementById('productImage').value         = '';
    document.getElementById('imgRequired').style.display  = 'none';
    document.getElementById('imgOptional').style.display  = 'inline';
    document.getElementById('uploadText').textContent     = 'Cambiar imagen (opcional)';

    const preview = document.getElementById('productImagePreview');
    if (p.image) { preview.src = p.image; preview.style.display = 'block'; }
    else           { preview.style.display = 'none'; }

    document.getElementById('productModal').classList.add('active');
    setTimeout(() => document.getElementById('productName').focus(), 100);
}

// ✅ CORREGIDO: modal de confirmación en lugar de window.confirm
let pendingDeleteId = null;

function confirmDelete(id) {
    const p = productos.find(x => x.id === id);
    if (!p) return;
    pendingDeleteId = id;
    document.getElementById('confirmText').textContent =
        `¿Deseas eliminar "${p.name}"? Esta acción no se puede deshacer.`;
    document.getElementById('confirmModal').classList.add('active');
    document.getElementById('confirmDeleteBtn').onclick = () => deleteProduct(pendingDeleteId);
}

function closeConfirmModal() {
    document.getElementById('confirmModal').classList.remove('active');
    pendingDeleteId = null;
}

function deleteProduct(id) {
    productos = productos.filter(p => p.id !== id);
    saveProductos();
    renderProducts();
    renderPriceTable();
    renderImageProductSelect();
    updateDashboard();
    closeConfirmModal();
    showToast('🗑️ Producto eliminado', 'success');
}

function previewProductImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    // ✅ CORREGIDO: límite de 2MB para evitar saturar storage
    if (file.size > 2 * 1024 * 1024) {
        showToast('❌ La imagen no debe superar 2MB', 'error');
        e.target.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = ev => {
        const preview = document.getElementById('productImagePreview');
        preview.src   = ev.target.result;
        preview.style.display = 'block';
    };
    reader.readAsDataURL(file);
}
