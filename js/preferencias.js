// ============================================================================
// PREFERENCIAS DE USUARIO PERSISTENTES EN LOCALSTORAGE
// Mantiene el modo claro/oscuro incluso al cerrar y reabrir el navegador
// ============================================================================
function aplicarTemaGuardado() {
    const temaGuardado = localStorage.getItem('temaMillenium') || 'claro';
    if (temaGuardado === 'oscuro') {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
    actualizarTextoBotonTema(temaGuardado);
}

function alternarTema() {
    const esOscuro = document.body.classList.toggle('dark-mode');
    const nuevoTema = esOscuro ? 'oscuro' : 'claro';
    localStorage.setItem('temaMillenium', nuevoTema);
    actualizarTextoBotonTema(nuevoTema);
}

function actualizarTextoBotonTema(tema) {
    const btnTema = document.getElementById('btn-tema');
    if (btnTema) {
        btnTema.innerHTML = tema === 'oscuro' ? '☀️ Claro' : '🌙 Oscuro';
    }
}

document.addEventListener('DOMContentLoaded', aplicarTemaGuardado);