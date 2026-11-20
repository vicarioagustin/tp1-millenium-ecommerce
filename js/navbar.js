const menuItems = [
    { titulo: 'Home', url: 'index.html' },
    { titulo: 'Celulares', url: 'pages/celulares.html' },
    { titulo: 'TV y Audio', url: 'pages/tv-audio.html' },
    { titulo: 'Electrodomésticos', url: 'pages/electrodomesticos.html' },
    { titulo: 'Herramientas', url: 'pages/herramientas.html' }
];

function obtenerCantidadCarrito() {
    const carrito = JSON.parse(localStorage.getItem('carritoMillenium')) || [];
    return carrito.reduce((total, item) => total + item.cantidad, 0);
}

function actualizarBadgeCarrito() {
    const badge = document.getElementById('carrito-contador');
    if (badge) {
        badge.innerText = obtenerCantidadCarrito();
    }
}

function cargarNavbar() {
    const headerElement = document.querySelector('header');
    if (!headerElement) return;

    const enPages = window.location.pathname.includes('/pages/');
    const prefijoRuta = enPages ? '../' : './';
    const prefijoPages = enPages ? './' : './pages/';

    // Obtener usuario de sessionStorage
    const usuarioGuardado = JSON.parse(sessionStorage.getItem('usuarioMillenium'));
    const saludoUsuario = usuarioGuardado 
        ? `<span style="color: #ecf0f1; font-size: 0.9rem; margin-right: 10px;">Hola, <strong>${usuarioGuardado.nombre}</strong></span>` 
        : '';

    const linksHTML = menuItems.map(item => {
        let rutaFinal = item.url.includes('pages/') 
            ? item.url.replace('pages/', prefijoPages) 
            : `${prefijoRuta}${item.url}`;
            
        return `<li><a href="${rutaFinal}">${item.titulo}</a></li>`;
    }).join('');

    headerElement.innerHTML = `
        <nav>
            <a href="${prefijoRuta}index.html" class="logo-container"> 
                <img src="${prefijoRuta}img/logo.png" alt="Logo Millenium" class="logo-img">
                <span class="logo-texto">Millenium</span>
            </a>

            <ul>
                ${linksHTML}
            </ul>

            <div class="user-actions" style="display: flex; align-items: center; gap: 12px;">
                ${saludoUsuario}
                <a href="${prefijoPages}carrito.html" style="background-color: var(--color-acento); color: white; padding: 6px 12px; border-radius: 5px; text-decoration: none; font-weight: bold;">
                    🛒 Carrito (<span id="carrito-contador">${obtenerCantidadCarrito()}</span>)
                </a>
                <button type="button" class="btn-logout" onclick="logout()">Cerrar Sesión</button>
            </div>
        </nav>
    `;
}

document.addEventListener('DOMContentLoaded', cargarNavbar);