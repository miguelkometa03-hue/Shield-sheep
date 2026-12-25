// ==================== CONFIGURACIÓN ====================
function loadSettings() {
    document.getElementById('settingNombre').value     = storeSettings.nombre     || '';
    document.getElementById('settingEmail').value      = storeSettings.email      || '';
    document.getElementById('settingTelefono').value   = storeSettings.telefono   || '';
    document.getElementById('settingPais').value       = storeSettings.pais       || '';
    document.getElementById('settingDireccion').value  = storeSettings.direccion  || '';
    document.getElementById('settingDescripcion').value = storeSettings.descripcion || '';
}

async function handleSettingsSave(e) {
    e.preventDefault();

    // ✅ NUEVO: cambio de contraseña
    const newPass  = document.getElementById('newPassword').value;
    const confPass = document.getElementById('confirmPassword').value;

    if (newPass || confPass) {
        if (newPass.length < 8) {
            showToast('⚠️ La contraseña debe tener mínimo 8 caracteres', 'warning');
            return;
        }
        if (newPass !== confPass) {
            showToast('⚠️ Las contraseñas no coinciden', 'warning');
            return;
        }
        const newHash = await hashString(newPass + '@ShieldSheep');
        localStorage.setItem('ss_pass_hash', newHash);
        showToast('🔒 Contraseña actualizada', 'success');
    }

    storeSettings = {
        nombre:      document.getElementById('settingNombre').value.trim(),
        email:       document.getElementById('settingEmail').value.trim(),
        telefono:    document.getElementById('settingTelefono').value.trim(),
        pais:        document.getElementById('settingPais').value.trim(),
        direccion:   document.getElementById('settingDireccion').value.trim(),
        descripcion: document.getElementById('settingDescripcion').value.trim()
    };

    saveSettings();
    showToast('✅ Configuración guardada', 'success');

    document.getElementById('newPassword').value    = '';
    document.getElementById('confirmPassword').value = '';
}
