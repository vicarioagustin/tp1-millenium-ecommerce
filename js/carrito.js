function renderizarCarrito() {
    const contenedor = document.getElementById('carrito-contenedor');
    if (!contenedor) return;

    const carrito = JSON.parse(localStorage.getItem('carritoMillenium')) || [];

    if (carrito.length === 0) {
        contenedor.innerHTML = `
            <div style="background: white; padding: 40px; border-radius: 8px; text-align: center; box-shadow: 0 2px 6px rgba(0,0,0,0.08);">
                <h3>Tu carrito está vacío 🛒</h3>
                <p style="margin: 15px 0;">Explorá nuestras categorías y agregá productos para comenzar tu compra.</p>
                <a href="../index.html" class="btn-agregar" style="display: inline-block; width: auto; padding: 10px 24px; text-decoration: none;">Ir a la tienda</a>
            </div>
        `;
        return;
    }

    let totalGeneral = 0;

    const itemsHTML = carrito.map(item => {
        const subtotal = item.precio * item.cantidad;
        totalGeneral += subtotal;

        return `
            <div style="display: flex; align-items: center; justify-content: space-between; background: white; padding: 15px 20px; margin-bottom: 12px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.06); gap: 15px; flex-wrap: wrap;">
                <img src="../img/productos/${item.imagen}" alt="${item.titulo}" style="width: 70px; height: 70px; object-fit: contain;">
                
                <div style="flex: 1; min-width: 200px;">
                    <h4 style="margin-bottom: 4px; color: var(--color-principal);">${item.titulo}</h4>
                    <p style="font-size: 0.9rem; color: #666;">Precio unitario: $${item.precio.toLocaleString('es-AR')} | Cantidad: <strong>${item.cantidad}</strong></p>
                </div>

                <div style="text-align: right; min-width: 130px;">
                    <p style="font-weight: bold; font-size: 1.1rem; color: var(--color-acento); margin-bottom: 8px;">$${subtotal.toLocaleString('es-AR')}</p>
                    <button type="button" onclick="eliminarDelCarrito(${item.id})" style="background-color: #e74c3c; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 0.85rem;">
                        🗑️ Eliminar
                    </button>
                </div>
            </div>
        `;
    }).join('');

    contenedor.innerHTML = `
        ${itemsHTML}
        <div style="background: var(--color-principal); color: white; padding: 20px; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; margin-top: 20px; flex-wrap: wrap; gap: 15px;">
            <div>
                <span style="font-size: 1rem; color: #bdc3c7;">Total a pagar:</span>
                <h2 style="color: white; margin: 0;">$${totalGeneral.toLocaleString('es-AR')}</h2>
            </div>
            <div style="display: flex; gap: 10px;">
                <button type="button" onclick="vaciarCarrito()" style="background: transparent; border: 1px solid #bdc3c7; color: white; padding: 10px 16px; border-radius: 6px; cursor: pointer;">Vaciar carrito</button>
                <button type="button" onclick="finalizarCompra()" style="background: var(--color-acento); border: none; color: white; padding: 10px 24px; border-radius: 6px; font-weight: bold; cursor: pointer;">Finalizar Compra</button>
            </div>
        </div>
    `;
}

function eliminarDelCarrito(productoId) {
    let carrito = JSON.parse(localStorage.getItem('carritoMillenium')) || [];
    carrito = carrito.filter(item => item.id !== productoId);
    localStorage.setItem('carritoMillenium', JSON.stringify(carrito));
    
    renderizarCarrito();
    if (typeof actualizarBadgeCarrito === 'function') actualizarBadgeCarrito();
}

function vaciarCarrito() {
    localStorage.removeItem('carritoMillenium');
    renderizarCarrito();
    if (typeof actualizarBadgeCarrito === 'function') actualizarBadgeCarrito();
}

function finalizarCompra() {
    alert('¡Gracias por tu compra en Millenium! Tu pedido ha sido procesado con éxito.');
    vaciarCarrito();
}

document.addEventListener('DOMContentLoaded', renderizarCarrito);