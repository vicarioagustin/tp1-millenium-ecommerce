const menuItems = [
    { titulo: 'Home', url: 'index.html' },
    { titulo: 'Celulares', url: 'pages/celulares.html' },
    { titulo: 'TV y Audio', url: 'pages/tv-audio.html' },
    { titulo: 'Electrodomésticos', url: 'pages/electrodomesticos.html' },
    { titulo: 'Herramientas', url: 'pages/herramientas.html' },
    { titulo: 'Informática', url: 'pages/informatica.html' }
];

function obtenerCantidadCarrito() {
    // Persistencia del carrito durante la sesión activa (sessionStorage)
    const carrito = JSON.parse(sessionStorage.getItem('carritoMillenium')) || [];
    return carrito.reduce((total, item) => total + item.cantidad, 0);
}

function actualizarBadgeCarrito() {
    const badge = document.getElementById('carrito-contador');
    if (badge) {
        badge.innerText = obtenerCantidadCarrito();
    }
}
// ============================================================================
// NAVBAR DINÁMICO + BADGE DE CARRITO + BOTÓN LOGIN/LOGOUT SEGÚN SESIÓN
// ============================================================================
function cargarNavbar() {
    const headerElement = document.querySelector('header');
    if (!headerElement) return;

    const enPages = window.location.pathname.includes('/pages/');
    const prefijoRuta = enPages ? '../' : './';
    const prefijoPages = enPages ? './' : './pages/';

    // Verificar sesión activa en sessionStorage
    const usuarioGuardado = JSON.parse(sessionStorage.getItem('usuarioMillenium'));
    const temaActual = localStorage.getItem('temaMillenium') || 'claro';
    const textoBotonTema = temaActual === 'oscuro' ? '☀️ Claro' : '🌙 Oscuro';

    const linksHTML = menuItems.map(item => {
        let rutaFinal = item.url.includes('pages/') 
            ? item.url.replace('pages/', prefijoPages) 
            : `${prefijoRuta}${item.url}`;
            
        return `<li><a href="${rutaFinal}">${item.titulo}</a></li>`;
    }).join('');

    // Renderizar acciones según si el usuario está logueado o no
    const accionesUsuarioHTML = usuarioGuardado 
        ? `
            <span class="text-light small me-1">Hola, <strong>${usuarioGuardado.nombre}</strong></span>
            <a href="${prefijoPages}carrito.html" class="btn btn-success btn-sm fw-bold">
                🛒 Carrito (<span id="carrito-contador">${obtenerCantidadCarrito()}</span>)
            </a>
            <button type="button" class="btn btn-outline-light btn-sm" onclick="logout()">Cerrar Sesión</button>
          `
        : `
            <a href="${prefijoPages}login.html" class="btn btn-outline-light btn-sm">Iniciar Sesión</a>
            <a href="${prefijoPages}registro.html" class="btn btn-primary btn-sm">Registrarse</a>
          `;

    headerElement.innerHTML = `
        <nav>
            <a href="${prefijoRuta}index.html" class="logo-container"> 
                <img src="${prefijoRuta}img/logo.png" alt="Logo Millenium" class="logo-img">
                <span class="logo-texto">Millenium</span>
            </a>

            <ul>
                ${linksHTML}
            </ul>

            <div class="user-actions d-flex align-items-center gap-2 flex-wrap">
                <button type="button" id="btn-tema" class="btn btn-secondary btn-sm" onclick="alternarTema()" title="Cambiar tema">
                    ${textoBotonTema}
                </button>
                ${accionesUsuarioHTML}
            </div>
        </nav>
    `;
}

document.addEventListener('DOMContentLoaded', cargarNavbar);