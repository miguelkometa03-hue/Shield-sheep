// Pedido personalizado (portada)
function handleCustomOrder(e) {
    e.preventDefault();
    const type = document.getElementById('customType').value;
    const idea = document.getElementById('customIdea').value;
    const mensaje = `¡Hola! Pedido personalizado:%0A👕 Prenda: ${type}%0A💡 Idea: ${idea}`;
    window.open(`https://wa.me/573505424345?text=${mensaje}`, '_blank');
    mostrarToast("Solicitud preparada");
}
