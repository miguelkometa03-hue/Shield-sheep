// Acceso de inversores (solo validación en el navegador: no es seguridad real)
const INVESTOR_KEY = "SHIELD2026";
function authInvestor() {
    if (document.getElementById('investorKey').value === INVESTOR_KEY) {
        document.getElementById('investor-login').style.display = 'none';
        document.getElementById('investor-content').style.display = 'block';
        document.getElementById('investorInfoBox').innerText = localStorage.getItem('investorContactShield') || "WhatsApp: +57 350 5424345 | Email: inversores@shieldsheep.com";
        mostrarToast("Acceso concedido");
    } else { mostrarToast("Código incorrecto", "warning"); }
}
function logoutInvestor() {
    document.getElementById('investor-login').style.display = 'block';
    document.getElementById('investor-content').style.display = 'none';
}
