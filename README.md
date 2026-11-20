# Trabajo Práctico Integrador - Aplicaciones Web I
## Proyecto: E-Commerce "Millenium Electrodomésticos"

* **Alumno:** Agustín Vicario
* **Repositorio GitHub:** https://github.com/vicarioagustin/tp1-millenium-ecommerce
* **Sitio Publicado (GitHub Pages):** https://vicarioagustin.github.io/tp1-millenium-ecommerce/
* **Video Explicativo (Recorrido y Reflexión):** https://drive.google.com/file/d/1X0E9qUugkF_dcz6Xcmb7McR9-pdj6vFs/view?usp=drive_link

---

## 1. Roadmap de Desarrollo

El desarrollo del proyecto se organizó de manera iterativa e incremental en **4 etapas principales**, partiendo desde la maquetación estática hasta lograr una aplicación web dinámica con persistencia de datos en el navegador:

1. **Etapa 1 — Estructura Semántica y Maquetación Base (HTML5):**
   * Definición de la arquitectura de carpetas (`index.html`, `pages/`, `img/`, `styles/`).
   * Creación de las vistas principales: Home, categorías de productos (*Celulares, TV y Audio, Electrodomésticos, Herramientas*) y formularios de acceso (*Login y Registro*).
   * Estructuración semántica utilizando etiquetas `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` y `<footer>`.

2. **Etapa 2 — Diseño Visual, Identidad y Responsividad (CSS3):**
   * Aplicación de hoja de estilos centralizada (`styles/styles.css`) utilizando variables CSS (`--color-principal`, `--color-acento`) para mantener coherencia visual con la marca familiar *Millenium*.
   * Implementación de **CSS Grid** (`grid-template-columns: repeat(auto-fill, minmax(...))`) para las grillas de productos y **Flexbox** para la barra de navegación y el pie de página, garantizando adaptabilidad en dispositivos móviles y escritorio.
   * Integración de mapa interactivo de ubicación de la sucursal física.

3. **Etapa 3 — Modularización y Componentes Dinámicos (JavaScript):**
   * Creación de la carpeta `js/` para separar la lógica de la vista.
   * Desarrollo del componente dinámico de barra de navegación (`navbar.js`) capaz de resolver rutas relativas de forma automática según la ubicación del archivo HTML.
   * Implementación de renderizado dinámico de tarjetas de productos con selector interactivo de cantidades (`+` / `-`) y simulación de redirecciones de autenticación (`auth.js`).

4. **Etapa 4 — Persistencia de Datos, Consumo Asíncrono y Carrito Funcional:**
   * Migración del catálogo estático hacia una fuente de datos estructurada en formato **JSON** (`data/productos.json`).
   * Consumo asíncrono de datos mediante la API **`fetch()`** (`async/await`) con filtrado dinámico por categoría y visualización de productos destacados agrupados por rubro en el Home.
   * Gestión de sesión de usuario utilizando **`sessionStorage`** para personalizar la interfaz del usuario logueado.
   * Desarrollo completo del módulo de Carrito de Compras (`pages/carrito.html` y `js/carrito.js`) con persistencia en **`localStorage`**, cálculo de subtotales, total general, eliminación individual de ítems y vaciado de carrito.

---

## 2. Tecnologías Utilizadas

Además de los pilares fundamentales de la web (**HTML5**, **CSS3** y **JavaScript ES6+**), se incorporaron las siguientes tecnologías y APIs nativas del navegador:

* **JSON (JavaScript Object Notation):**
  * *Por qué se eligió:* Permite desacoplar los datos del catálogo de la lógica de programación, facilitando la escalabilidad y el mantenimiento de precios, descripciones e imágenes sin tocar el código fuente.
  * *Integración:* Se estructuró el archivo `data/productos.json` con atributos `id`, `categoria`, `titulo`, `descripcion`, `precio` e `imagen`.
* **Fetch API (`async / await`):**
  * *Por qué se eligió:* Es el estándar moderno de JavaScript para realizar peticiones HTTP asíncronas sin bloquear la carga de la interfaz.
  * *Integración:* En `js/productos.js` se consulta el archivo JSON y, una vez resuelta la promesa, se filtran y renderizan las tarjetas correspondientes a cada sección.
* **Web Storage API (`localStorage` y `sessionStorage`):**
  * *Por qué se eligió:* Permite almacenar información del lado del cliente sin necesidad de configurar un servidor backend o base de datos externa.
  * *Integración:* Se utilizó `sessionStorage` en `auth.js` y `navbar.js` para mantener los datos del usuario mientras dura la pestaña activa, y `localStorage` en `productos.js` y `carrito.js` para conservar los productos añadidos al carrito incluso si el usuario recarga la página o cambia de sección.
* **Git y GitHub Pages:**
  * *Por qué se eligió:* Para control de versiones incremental durante las 4 etapas y despliegue continuo en un entorno público accesible vía HTTPS.

---

## 3. Mejoras Significativas Implementadas

Respecto a las entregas parciales anteriores, se incorporaron las siguientes mejoras orientadas a la **Experiencia de Usuario (UX/UI)** y la **arquitectura del código**:

1. **Notificaciones Flotantes Personalizadas (Toast Notifications):**
   * Se reemplazaron las ventanas emergentes nativas del navegador (`alert()`) al agregar productos al carrito por notificaciones flotantes no intrusivas diseñadas con la paleta de colores institucional, que aparecen suavemente y se ocultan automáticamente a los 3 segundos.
2. **Contador Dinámico en Tiempo Real (Badge en Navbar):**
   * El botón del carrito en la barra de navegación calcula y actualiza al instante la sumatoria total de unidades agregadas, brindando retroalimentación visual inmediata desde cualquier página del sitio.
3. **Gestión Completa del Carrito de Compras:**
   * Se incorporó una vista dedicada (`carrito.html`) donde el usuario puede visualizar las miniaturas de sus productos, cantidades, subtotales, total a pagar, eliminar productos específicos o confirmar la compra.
4. **Resolución Inteligente de Rutas Relativas:**
   * Los scripts `navbar.js` y `productos.js` detectan automáticamente mediante `window.location.pathname` si el usuario se encuentra en la raíz (`index.html`) o dentro del subdirectorio `pages/`, ajustando los prefijos de enlaces e imágenes para evitar errores de carga en producción.
