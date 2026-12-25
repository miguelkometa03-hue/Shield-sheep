// Un solo carrito para portada y página de producto.
let carrito = JSON.parse(localStorage.getItem('ss_cart')) || [];

function guardarCarrito() {
    localStorage.setItem('ss_cart', JSON.stringify(carrito));
}
