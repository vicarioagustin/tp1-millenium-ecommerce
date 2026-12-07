# Trabajo Práctico Integrador Final - Aplicaciones Web I

## Proyecto: E-Commerce "Millenium Electrodomésticos"

* **Alumno:** Agustín Vicario
* **Repositorio GitHub:** https://github.com/vicarioagustin/tp1-millenium-ecommerce
* **Sitio Publicado (GitHub Pages):** https://vicarioagustin.github.io/tp1-millenium-ecommerce/
* **Video Explicativo (Recorrido y Reflexión):** https://drive.google.com/file/d/1X0E9qUugkF_dcz6Xcmb7McR9-pdj6vFs/view?usp=drive_link

---

## 1. Roadmap de Desarrollo

El desarrollo del proyecto se organizó de manera iterativa e incremental en **5 etapas principales**, partiendo desde la maquetación estática hasta lograr un e-commerce 100% operacional con control de acceso y persistencia en el navegador:

1. **Etapa 1 — Estructura Semántica y Maquetación Base (HTML5):**
   * Definición de la arquitectura modular de carpetas (`index.html`, `pages/`, `img/`, `styles/`, `js/`, `data/`).
   * Creación de las vistas principales: Home, **5 categorías de productos** (*Celulares, TV y Audio, Electrodomésticos, Herramientas e Informática*), Carrito y formularios accesibles de acceso (*Login y Registro*).
   * Estructuración semántica utilizando etiquetas `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` y `<footer>`.
2. **Etapa 2 — Diseño Visual, Framework CSS y Responsividad:**
   * Combinación de **Bootstrap 5** (componentes, formularios, alertas, spinners y sistema de utilidades) con hoja de estilos personalizada (`styles/styles.css`) usando variables CSS (`--color-principal`, `--color-acento`).
   * Implementación de **CSS Grid** (`grid-template-columns: repeat(auto-fill, minmax(...))`) para las grillas de productos y **Flexbox** para la barra de navegación y el pie de página.
   * Integración de mapa interactivo de ubicación de la sucursal física en Almafuerte, Córdoba.
3. **Etapa 3 — Modularización y Componentes Dinámicos (JavaScript):**
   * Desarrollo de componentes reutilizables inyectados vía JavaScript: barra de navegación (`navbar.js`) y pie de página (`footer.js`) con resolución automática de rutas relativas.
   * Renderizado dinámico de tarjetas de productos con selector interactivo de cantidades (`+` / `-`) y simulación de autenticación (`auth.js`).
4. **Etapa 4 — Consumo Asíncrono con Fetch y Manejo de Estados:**
   * Centralización del catálogo de 20 productos (4 por cada una de las 5 categorías) en `data/productos.json`.
   * Consumo asíncrono mediante `fetch()` con `async/await` en `js/productos.js`, incorporando indicador visual de carga (*spinner*) y alerta de error ante fallos de red o HTTP.
5. **Etapa 5 (Examen Final) — Seguridad del Carrito, Preferencias y Accesibilidad:**
   * **Control de acceso al carrito:** Navegación libre para visitantes, restringiendo la acción de *Agregar al carrito* únicamente a usuarios logueados (con mensaje de aviso y redirección automática a `login.html`).
   * **Persistencia diferenciada en Web Storage:** Carrito y sesión activa almacenados en `sessionStorage`; preferencia de tema visual (*Modo Claro / Modo Oscuro*) persistida entre sesiones en `localStorage` (`preferencias.js`).
   * **Accesibilidad:** Asociación explícita de etiquetas `<label for="...">` en todos los formularios, atributos `alt` descriptivos en imágenes y navegación por teclado.

---

## 2. Tecnologías Utilizadas

* **HTML5 Semántico y Accesible:** Estructura clara, jerarquía de encabezados, formularios validados y etiquetas `<label>` vinculadas a cada `<input>`.
* **CSS3 (Grid + Flexbox) y Bootstrap 5:** Diseño responsivo híbrido que aprovecha los componentes de Bootstrap 5 junto con grillas CSS Grid personalizadas y soporte para tema oscuro (`body.dark-mode`).
* **JavaScript ES6+ Modular:** Arquitectura dividida en `navbar.js`, `footer.js`, `auth.js`, `productos.js`, `carrito.js` y `preferencias.js`.
* **JSON y Fetch API (`async / await`):** Desacoplamiento total entre datos (`data/productos.json`) y lógica de presentación, con manejo explícito de excepciones (`try / catch`).
* **Web Storage API (`sessionStorage` y `localStorage`):**
  * `sessionStorage`: Mantiene la sesión del usuario (`usuarioMillenium`) y el estado del carrito (`carritoMillenium`) exclusivamente mientras la sesión del navegador permanece activa.
  * `localStorage`: Conserva la preferencia de tema claro/oscuro (`temaMillenium`) de forma permanente entre sesiones.
* **Git y GitHub Pages:** Control de versiones con commits progresivos y despliegue continuo en producción.

---

## 3. Mejoras Significativas Implementadas

1. **Control de Acceso y Protección de Rutas:**
   * Los visitantes pueden explorar todo el catálogo libremente, pero al intentar agregar productos sin sesión activa el sistema bloquea la operación, notifica al usuario y lo redirige al inicio de sesión. Asimismo, el navbar adapta dinámicamente sus botones (*Iniciar Sesión / Registrarse* vs. *Saludo + Carrito + Cerrar Sesión*).
2. **Preferencias de Usuario Persistentes (Modo Claro / Oscuro):**
   * Se incorporó un selector de tema en el navbar (`preferencias.js`) que guarda la elección en `localStorage` y aplica estilos adaptados en tarjetas, fondos y textos de toda la tienda.
3. **Notificaciones Flotantes (Toast) y Badge en Tiempo Real:**
   * Reemplazo de alertas nativas por notificaciones flotantes no intrusivas y actualización instantánea del contador de unidades en el botón del carrito.
4. **Resolución Dinámica de Rutas Relativas:**
   * Los módulos `navbar.js`, `footer.js` y `productos.js` evalúan `window.location.pathname` para detectar si la vista actual está en la raíz (`index.html`) o dentro de `/pages/`, ajustando los prefijos (`./` o `../`) de enlaces, imágenes y del archivo `data/productos.json` para garantizar su funcionamiento en GitHub Pages.