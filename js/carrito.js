function renderizarCarrito() {
    // Protección de vista: si no está logueado, volver al login
    const usuarioGuardado = JSON.parse(sessionStorage.getItem('usuarioMillenium'));
    if (!usuarioGuardado || !usuarioGuardado.logueado) {
        window.location.href = './login.html';
        return;
    }

    const contenedor = document.getElementById('carrito-contenedor');
    if (!contenedor) return;

    const carrito = JSON.parse(sessionStorage.getItem('carritoMillenium')) || [];

    if (carrito.length === 0) {
        contenedor.innerHTML = `
            <div class="card p-5 text-center shadow-sm">
                <h3>Tu carrito está vacío 🛒</h3>
                <p class="my-3 text-muted">Explorá nuestras 5 categorías y agregá productos para comenzar tu compra.</p>
                <div>
                    <a href="../index.html" class="btn btn-success px-4">Ir a la tienda</a>
                </div>
            </div>
        `;
        return;
    }

    let totalGeneral = 0;

    const itemsHTML = carrito.map(item => {
        const subtotal = item.precio * item.cantidad;
        totalGeneral += subtotal;

        return `
            <div class="card mb-3 shadow-sm p-3">
                <div class="d-flex align-items-center justify-content-between flex-wrap gap-3">
                    <img src="../img/productos/${item.imagen}" alt="${item.titulo}" style="width: 70px; height: 70px; object-fit: contain;">
                    
                    <div class="flex-grow-1" style="min-width: 200px;">
                        <h5 class="mb-1">${item.titulo}</h5>
                        <p class="mb-0 text-muted small">Precio unitario: $${item.precio.toLocaleString('es-AR')} | Cantidad: <strong>${item.cantidad}</strong></p>
                    </div>

                    <div class="text-end" style="min-width: 140px;">
                        <p class="fw-bold fs-5 text-success mb-2">$${subtotal.toLocaleString('es-AR')}</p>
                        <button type="button" class="btn btn-danger btn-sm" onclick="eliminarDelCarrito(${item.id})">
                            🗑️ Eliminar
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    contenedor.innerHTML = `
        ${itemsHTML}
        <div class="p-4 rounded text-white d-flex justify-content-between align-items-center flex-wrap gap-3 mt-4" style="background-color: var(--color-principal);">
            <div>
                <span class="text-light small">Total a pagar:</span>
                <h2 class="text-white m-0">$${totalGeneral.toLocaleString('es-AR')}</h2>
            </div>
            <div class="d-flex gap-2">
                <button type="button" class="btn btn-outline-light" onclick="vaciarCarrito()">Vaciar carrito</button>
                <button type="button" class="btn btn-success fw-bold px-4" onclick="finalizarCompra()">Finalizar Compra</button>
            </div>
        </div>
    `;
}

function eliminarDelCarrito(productoId) {
    let carrito = JSON.parse(sessionStorage.getItem('carritoMillenium')) || [];
    carrito = carrito.filter(item => item.id !== productoId);
    sessionStorage.setItem('carritoMillenium', JSON.stringify(carrito));
    
    renderizarCarrito();
    if (typeof actualizarBadgeCarrito === 'function') actualizarBadgeCarrito();
}

function vaciarCarrito() {
    sessionStorage.removeItem('carritoMillenium');
    renderizarCarrito();
    if (typeof actualizarBadgeCarrito === 'function') actualizarBadgeCarrito();
}

function finalizarCompra() {
    alert('¡Gracias por tu compra en Millenium! Tu pedido ha sido procesado con éxito.');
    vaciarCarrito();
}

document.addEventListener('DOMContentLoaded', renderizarCarrito);