// ==================== DATOS PERSISTENTES ====================
// ✅ CORREGIDO: imágenes se guardan por referencia de URL, no base64 completo
// Para demo local se guarda el dataURL, pero en producción usar un servidor de archivos
let productos = cargarProductosDesdeAdmin();

let pedidos = JSON.parse(localStorage.getItem('ss_pedidos')) || [];

let storeSettings = JSON.parse(localStorage.getItem('ss_settings')) || {
    nombre: 'Shield Sheep',
    email: 'info@shieldsheep.com',
    telefono: '+573505424345',
    pais: 'Colombia',
    direccion: 'Bogotá, Colombia',
    descripcion: 'Especialistas en ropa personalizada de alta calidad.'
};

function saveProductos()  { localStorage.setItem('ss_productos', JSON.stringify(productos)); }
function savePedidos()    { localStorage.setItem('ss_pedidos',   JSON.stringify(pedidos));   }
function saveSettings()   { localStorage.setItem('ss_settings',  JSON.stringify(storeSettings)); }
