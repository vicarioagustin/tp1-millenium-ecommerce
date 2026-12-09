// ============================================================================
// SIMULACIÓN DE LOGIN Y REGISTRO CON SESSIONSTORAGE
// Guarda los datos del usuario logueado y redirige al Home
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    const ruta = window.location.pathname;

    if (form && ruta.includes('login.html')) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            
            // Capturar correo del usuario ingresado
            const emailInput = form.querySelector('input[type="email"]');
            const emailUsuario = emailInput ? emailInput.value : 'usuario@millenium.com';

            // Guardar datos de sesión en sessionStorage
            const datosUsuario = {
                email: emailUsuario,
                nombre: emailUsuario.split('@')[0], // Toma la parte antes del @ como nombre
                logueado: true
            };
            sessionStorage.setItem('usuarioMillenium', JSON.stringify(datosUsuario));

            window.location.href = '../index.html';
        });
    } else if (form && ruta.includes('registro.html')) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            alert('¡Cuenta creada con éxito! Ahora podés iniciar sesión.');
            window.location.href = './login.html';
        });
    }
});
// ============================================================================
// LOGOUT: LIMPIA SESIÓN Y CARRITO ACTIVO Y REDIRIGE AL LOGIN
// ============================================================================
function logout() {
    sessionStorage.removeItem('usuarioMillenium');
    sessionStorage.removeItem('carritoMillenium');
    
    const esRaiz = !window.location.pathname.includes('/pages/');
    window.location.href = esRaiz ? './pages/login.html' : './login.html';
}