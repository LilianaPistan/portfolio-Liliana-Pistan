# Portafolio Profesional | Liliana Pistán

Portafolio web desarrollado con enfoque en **Backend, APIs REST, bases de datos relacionales y buenas prácticas de seguridad**, desplegado en GitHub Pages.

- **Sitio en vivo:** [lilianapistan.github.io/portafolio-Liliana-Pistan](https://lilianapistan.github.io/portafolio-Liliana-Pistan/)
- **LinkedIn:** [linkedin.com/in/liliana-pistan89](https://www.linkedin.com/in/liliana-pistan89)
- **GitHub:** [github.com/LilianaPistan](https://github.com/LilianaPistan)

---

## Proyectos Destacados

| Proyecto | Rol / Aporte | Stack Principal | Enlaces |
| :--- | :--- | :--- | :--- |
| **Petrok Academy — Cursos de Oil & Gas** | Full Stack, API REST v1, autenticación 2FA y deploy | Python, Flask, SQLite, Jinja2, Bootstrap 5, JS | [Demo en vivo](https://lilianapistan31.pythonanywhere.com/) · [Código](https://github.com/LilianaPistan/Petrok-Academy) |
| **Plataforma de Portfolios para Desarrolladores** | Proyecto en equipo — Modelos de backend, rutas REST, SQL y pruebas con Bruno | Python, SQL, API REST, Bruno, HTML5, CSS3, JS | [Código](https://github.com/LilianaPistan/proj-informatico-portfolio) |
| **App de Cuenta Corriente (Android & PHP)** | Proyecto en equipo — CRUD en PHP, integración de mapa y módulo Android (clientes y catálogo) | PHP, Java, Android Studio, Retrofit, Gson, OkHttp, MySQL | [Código](https://github.com/LilianaPistan/app_cuenta_corriente_android) |
| **Sistema de Recibos de Sueldos y Firma Digital** | Frontend modular con roles (RRHH / Empleado), firma en Canvas y persistencia local | HTML5, CSS3, JavaScript ES6+, SignaturePad, localStorage | [Demo en vivo](https://lilianapistan.github.io/sistema-recibos-sueldo/) · [Código](https://github.com/LilianaPistan/sistema-recibos-sueldo) |

---

## Características Técnicas del Portfolio

- **Arquitectura separada y liviana:** código dividido en `index.html`, `styles.css` (CSS puro con variables y soporte responsivo) y `app.js` (módulos desacoplados sin frameworks ni CDN de desarrollo).
- **Demos interactivas integradas:** cada tarjeta cuenta con diagrama de arquitectura en SVG y un modal con simulador de endpoints y consola HTTP/JSON en tiempo real.
- **Seguridad en frontend:** construcción del DOM 100% mediante nodos (cero `innerHTML` sobre datos dinámicos para prevenir XSS).
- **Formulario de contacto real:** integrado con **Web3Forms**, protegido con campo Honeypot, validación por expresiones regulares, sanitización y cooldown de 30 segundos entre envíos.
- **Accesibilidad y personalización:** navegación por teclado, respeto a `prefers-reduced-motion` y selector de tema oscuro (**Fucsia / Verde**) guardado en `localStorage`.

---

## Estructura del Repositorio

```text
portafolio-Liliana-Pistan/
├── index.html              # Estructura semántica y secciones principales
├── styles.css              # Estilos en CSS puro, variables de tema y diseño responsivo
├── app.js                  # Datos de proyectos, carrusel, modal de demos y Web3Forms
├── lilianaperfilfoto.jpg   # Foto de perfil
└── README.md               # Documentación del repositorio
