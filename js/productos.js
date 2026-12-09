let catalogoGlobal = [];
// ============================================================================
// CONSUMO DE DATOS VÍA FETCH (JSON LOCAL) + ESTADOS DE CARGA/ERROR
// ============================================================================
async function cargarProductosDesdeJSON() {
    const enPages = window.location.pathname.includes('/pages/');
    const rutaJSON = enPages ? '../data/productos.json' : './data/productos.json';
    const estadoContenedor = document.getElementById('estado-carga');

    // Estado de carga (spinner Bootstrap)
    if (estadoContenedor) {
        estadoContenedor.innerHTML = `
            <div class="d-flex justify-content-center align-items-center my-4 gap-2">
                <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Cargando...</span>
                </div>
                <span>Cargando catálogo de productos...</span>
            </div>
        `;
    }

    try {
        const respuesta = await fetch(rutaJSON);
        if (!respuesta.ok) {
            throw new Error(`Error HTTP ${respuesta.status}: No se pudo obtener el catálogo.`);
        }
        
        catalogoGlobal = await respuesta.json();
        
        // Limpiar mensaje de carga si todo salió bien
        if (estadoContenedor) estadoContenedor.innerHTML = '';
        
        filtrarYRenderizar();
    } catch (error) {
        console.error('Error al obtener productos:', error);
        // Estado de error visible para el usuario
        if (estadoContenedor) {
            estadoContenedor.innerHTML = `
                <div class="alert alert-danger my-4" role="alert">
                    <strong>¡Ups! Ocurrió un problema al cargar los productos.</strong><br>
                    Verificá tu conexión o intentá recargar la página. (${error.message})
                </div>
            `;
        }
    }
}
// ============================================================================
// FILTRADO POR CATEGORÍA (5 RUBROS) Y RENDERIZADO EN GRID
// ============================================================================
function filtrarYRenderizar() {
    const ruta = window.location.pathname;
    let productosAMostrar = [];

    if (ruta.includes('celulares.html')) {
        productosAMostrar = catalogoGlobal.filter(p => p.categoria === 'celulares');
    } else if (ruta.includes('electrodomesticos.html')) {
        productosAMostrar = catalogoGlobal.filter(p => p.categoria === 'electrodomesticos');
    } else if (ruta.includes('herramientas.html')) {
        productosAMostrar = catalogoGlobal.filter(p => p.categoria === 'herramientas');
    } else if (ruta.includes('tv-audio.html')) {
        productosAMostrar = catalogoGlobal.filter(p => p.categoria === 'tv-audio');
    } else if (ruta.includes('informatica.html')) {
        productosAMostrar = catalogoGlobal.filter(p => p.categoria === 'informatica');
    } else if (!ruta.includes('/pages/')) {
        // En Home: 2 productos destacados por cada una de las 5 categorías
        const categorias = ['celulares', 'electrodomesticos', 'herramientas', 'tv-audio', 'informatica'];
        categorias.forEach(cat => {
            const itemsCat = catalogoGlobal.filter(p => p.categoria === cat).slice(0, 2);
            productosAMostrar.push(...itemsCat);
        });
    }

    renderizarProductos(productosAMostrar, '.productos-grid');
}

function renderizarProductos(listaProductos, contenedorSelector) {
    const contenedor = document.querySelector(contenedorSelector);
    if (!contenedor) return;

    const enPages = window.location.pathname.includes('/pages/');
    const rutaImagen = enPages ? '../img/productos/' : './img/productos/';

    contenedor.innerHTML = listaProductos.map(prod => `
        <article class="card-producto" id="prod-${prod.id}">
            <img src="${rutaImagen}${prod.imagen}" alt="${prod.titulo}">
            <h3 class="card-titulo">${prod.titulo}</h3>
            <p class="card-descripcion">${prod.descripcion}</p>
            <p class="card-precio">$${prod.precio.toLocaleString('es-AR')}</p>
            
            <div class="cantidad-container">
                <button type="button" class="btn-cantidad" aria-label="Disminuir cantidad" onclick="cambiarCantidad(${prod.id}, -1)">-</button>
                <span id="cant-${prod.id}" class="cantidad-num">1</span>
                <button type="button" class="btn-cantidad" aria-label="Aumentar cantidad" onclick="cambiarCantidad(${prod.id}, 1)">+</button>
            </div>

            <button type="button" class="btn-agregar" onclick="agregarAlCarrito(${prod.id})">Agregar al carrito</button>
        </article>
    `).join('');
}

function cambiarCantidad(productoId, cambio) {
    const spanCantidad = document.getElementById(`cant-${productoId}`);
    if (!spanCantidad) return;

    let cantidadActual = parseInt(spanCantidad.innerText);
    cantidadActual += cambio;
    if (cantidadActual < 1) cantidadActual = 1;

    spanCantidad.innerText = cantidadActual;
}
// ============================================================================
// CONTROL DE ACCESO AL CARRITO (SOLO USUARIOS LOGUEADOS)
// Persistencia del carrito en sessionStorage (solo dura mientras la sesión está activa)
// ============================================================================
function agregarAlCarrito(productoId) {
    // 1. Verificar si hay un usuario logueado en sessionStorage
    const usuarioGuardado = JSON.parse(sessionStorage.getItem('usuarioMillenium'));
    
    if (!usuarioGuardado || !usuarioGuardado.logueado) {
        mostrarToast('⚠️ Debés iniciar sesión para agregar productos al carrito. Redirigiendo...');
        const enPages = window.location.pathname.includes('/pages/');
        setTimeout(() => {
            window.location.href = enPages ? './login.html' : './pages/login.html';
        }, 1800);
        return;
    }

    // 2. Buscar producto y cantidad
    const cantidad = parseInt(document.getElementById(`cant-${productoId}`).innerText);
    const productoEncontrado = catalogoGlobal.find(p => p.id === productoId);
    if (!productoEncontrado) return;

    // 3. Guardar carrito en sessionStorage (persistencia durante la sesión activa)
    let carrito = JSON.parse(sessionStorage.getItem('carritoMillenium')) || [];

    const indiceExistente = carrito.findIndex(item => item.id === productoId);
    if (indiceExistente !== -1) {
        carrito[indiceExistente].cantidad += cantidad;
    } else {
        carrito.push({
            id: productoEncontrado.id,
            titulo: productoEncontrado.titulo,
            precio: productoEncontrado.precio,
            imagen: productoEncontrado.imagen,
            cantidad: cantidad
        });
    }

    sessionStorage.setItem('carritoMillenium', JSON.stringify(carrito));

    if (typeof actualizarBadgeCarrito === 'function') {
        actualizarBadgeCarrito();
    }

    mostrarToast(`✅ Se agregaron ${cantidad} unidad(es) de "${productoEncontrado.titulo}" al carrito.`);
}

function mostrarToast(mensaje) {
    const toast = document.getElementById('toast-notificacion');
    const toastMensaje = document.getElementById('toast-mensaje');

    if (toast && toastMensaje) {
        toastMensaje.innerText = mensaje;
        toast.classList.remove('toast-oculto');
        toast.classList.add('toast-visible');

        setTimeout(() => {
            toast.classList.remove('toast-visible');
            toast.classList.add('toast-oculto');
        }, 3000);
    } else {
        alert(mensaje);
    }
}

document.addEventListener('DOMContentLoaded', cargarProductosDesdeJSON);