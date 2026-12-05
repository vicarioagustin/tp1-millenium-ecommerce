function cargarFooter() {
    const footerElement = document.querySelector('footer');
    if (!footerElement) return;

    const enPages = window.location.pathname.includes('/pages/');
    const prefijoRuta = enPages ? '../' : './';
    const prefijoPages = enPages ? './' : './pages/';

    footerElement.innerHTML = `
        <div class="footer-container">
            <div class="footer-col">
                <h3>¿Quiénes Somos?</h3>
                <p><strong>Millenium</strong> es una empresa familiar dedicada a equipar tu hogar con lo último en tecnología, electrodomésticos y herramientas. Nos caracteriza el trato cercano y el compromiso con cada familia de la región.</p>
            </div>

            <div class="footer-col">
                <h4>Newsletter</h4>
                <p>Recibí ofertas exclusivas en tu correo:</p>
                <form onsubmit="event.preventDefault(); alert('¡Gracias por suscribirte a las novedades de Millenium!'); this.reset();" class="d-flex gap-2 mt-2">
                    <label for="footer-newsletter" class="visually-hidden">Correo electrónico</label>
                    <input type="email" id="footer-newsletter" class="form-control form-control-sm" placeholder="Tu email..." required>
                    <button type="submit" class="btn btn-primary btn-sm">Enviar</button>
                </form>
            </div>

            <div class="footer-col">
                <h4>Contacto y Sucursal</h4>
                <p>📍 Corrientes 306, X5854 Almafuerte, Córdoba</p>
                <p>🕒 Lun a Vie: 8:30 a 12:30 y 16:30 a 20:30</p>
                <p>📧 contacto@millenium.com</p>
                <p>📞 +54 3571 123456</p>
            </div>

            <div class="footer-col">
                <h4>Seguinos</h4>
                <p>Sumate a nuestras redes para enterarte de todas las ofertas:</p>
                <ul class="redes-sociales">
                    <li><a href="https://facebook.com" target="_blank" rel="noopener">Facebook</a></li>
                    <li><a href="https://instagram.com" target="_blank" rel="noopener">Instagram</a></li>
                    <li><a href="https://whatsapp.com" target="_blank" rel="noopener">WhatsApp</a></li>
                </ul>
            </div>
        </div>

        <div class="footer-bottom">
            <p>&copy; 2026 Millenium Electrodomésticos - Empresa Familiar. Todos los derechos reservados.</p>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', cargarFooter);